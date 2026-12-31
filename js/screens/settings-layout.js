// How the Settings page is laid out: a short list of color buttons (groups) under four headings.
// Each button opens a page of its own with Done and ✕ at the top, and a few parts that open with a
// tap. Each part's title bar shows its current choice. A box at the top finds a setting, or a place in the app, by name.
// The settings themselves are wired up in settings.js.
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { PLACES } from "../content/app-places.js";
import { openPlace, placeFits } from "./app-places.js";
import { whatLocks } from "./journal-lock.js";
import { buddyName } from "./buddy-visits.js";
import { showSavedLook } from "./settings.js";
import { toolbarNow } from "./toolbar.js";

/* ---------- The groups ---------- */
// Each group's icon, and the line under its name saying what's inside.
const GROUP_HINTS = {
  "sg-look": ["🎨", "Looks, text size, light or dark"],
  "sg-reading": ["📖", "Bible version, read aloud"],
  "sg-toolbar": ["🧰", "Create lessons, choose buttons"],
  "sg-you": ["👤", "Password, email, your name"],
  "sg-privacy": ["🔒", "Lock your journal or notes"],
  "sg-family": ["👪", "For running the family"],
  "sg-buddy": ["🙂", "Name, size, quiet or hide"],
  "sg-help": ["⭐", "Guides, the tour, what's new"],
  "sg-device": ["📱", "Home screen, backup, set up"],
  "sg-about": ["ℹ️", "Credits and privacy"],
};

// Close every open group except this one, so the page stays short.
function foldOthers(box) {
  document.querySelectorAll("#view-settings details.set-group[open]").forEach((d) => {
    if (d !== box) d.open = false;
  });
}

// Turn one heading, and the parts after it, into a color button that opens.
function foldGroup(heading, i) {
  // 1. Collect the parts that belong to this heading.
  const parts = [];
  for (
    let n = heading.nextElementSibling;
    n && !n.matches("h2.settings-group, h2.set-kind");
    n = n.nextElementSibling
  )
    parts.push(n);

  // 2. Make the button. The tone picks one of the look's four study colors.
  const [icon, hint] = GROUP_HINTS[heading.id];
  const box = Object.assign(document.createElement("details"), { className: "set-group" });
  box.dataset.group = heading.id;
  box.dataset.tone = (i % 4) + 1;
  const button = document.createElement("summary");
  heading.before(box);
  button.innerHTML = `<span class="sg-icon" aria-hidden="true">${icon}</span><span class="sg-words"><small>${esc(hint)}</small></span>`;
  button.lastElementChild.prepend(heading);
  // The empty space at the end lets the bar with ✕ stay in view to the very bottom of the page.
  const end = Object.assign(document.createElement("div"), { className: "set-end" });
  box.append(button, ...parts, end);

  // 3. The bar at the top of the open page: its name, Done, and ✕ in the right corner, like every window.
  const bar = Object.assign(document.createElement("div"), { className: "set-bar" });
  bar.innerHTML = `<strong>${esc(heading.textContent)}</strong><button type="button" class="set-done-btn">✓ Done</button><button type="button" class="set-x" aria-label="Close ${esc(heading.textContent)}">✕<span> Close</span></button>`;
  button.after(bar);
  bar.querySelector(".set-x").addEventListener("click", () => leaveGroup(box));
  bar.querySelector(".set-done-btn").addEventListener("click", () => closeGroup(box, "Saved ✓"));

  // 4. When it opens, close the others and start at its top.
  box.addEventListener("toggle", () => {
    if (!box.open) return;
    foldOthers(box);
    if (box.dataset.group === "sg-look") lookBefore = lookNow();
    showChoices();
    const inside = [...box.children].filter((n) => n.matches(".set-part") && !n.hidden);
    if (inside.length === 1) inside[0].open = true;
    if (box.dataset.sought)
      delete box.dataset.sought; // a link is taking them to one spot in it
    else window.scrollTo(0, 0);
  });
}

/* ---------- Leaving a group: Done and ✕ ---------- */
// Everything under Appearance, and how it all was when Appearance was opened. A change shows right
// away so people can see it; ✕ can still put it back.
const LOOK_KEYS = [
  "style",
  "lookPicked", // after style on purpose: putting a style back marks it as picked
  "graphics",
  "buttonColor",
  "textSize",
  "uiScale",
  "contrast",
  "theme",
  "pageWidth",
  "focusRead",
];
let lookBefore = null;
const lookNow = () => Object.fromEntries(LOOK_KEYS.map((k) => [k, store.get(k)]));

// Did they change anything under Appearance since they opened it?
const lookChanged = () => Boolean(lookBefore) && LOOK_KEYS.some((k) => lookBefore[k] !== store.get(k));

// Back to the list of settings, with a short note if there is something to say.
function closeGroup(box, note) {
  box.open = false;
  lookBefore = null;
  if (note) savedNote(note);
  const button = box.querySelector("summary");
  button.scrollIntoView({ block: "center" });
  button.focus({ preventScroll: true });
}

// ✕: closes quietly, unless something under Appearance was changed. Then it asks first.
function leaveGroup(box) {
  if (box.dataset.group !== "sg-look" || !lookChanged()) return closeGroup(box);
  const sheet = $("#saveLook");
  sheet.querySelector("[data-keep]").onclick = () => {
    sheet.close();
    closeGroup(box, "Saved ✓");
  };
  sheet.querySelector("[data-put-back]").onclick = () => {
    sheet.close();
    for (const k of LOOK_KEYS) store.set(k, lookBefore[k]);
    showSavedLook();
    closeGroup(box, "Put back how it was");
  };
  sheet.showModal(); // its own ✕ goes back to Appearance
}

// Leaving Settings by another button keeps what they chose, and next time starts at the list.
export function closeSettingsGroups() {
  foldOthers(null);
  lookBefore = null;
  $("#setFind").value = "";
  $("#setFound").innerHTML = "";
}

/* ---------- Find a setting, or a place in the app ---------- */
// Words that only hold a question together, so they aren't looked for.
const FILLER = new Set(
  "a an the my is are was do does did can could i t s it to of in on for how where what find get see show open go me please want need change".split(
    " ",
  ),
);

// Lists the places in the app with the typed words in their name, then the parts of Settings that
// have them in their title, hint or choices, titles first.
// Whole questions work too: "where are my notes?" looks for "notes".
function findSettings() {
  const typed =
    $("#setFind")
      .value.toLowerCase()
      .match(/[\p{L}\p{N}]+/gu) || [];
  const real = typed.filter((w) => !FILLER.has(w));
  const words = real.length ? real : typed;
  const has = (text) => words.every((w) => text.toLowerCase().includes(w));
  const places = !words.length
    ? []
    : PLACES.filter((p) => placeFits(p) && has(`${p.name} ${p.words}`))
        .slice(0, 4)
        .map((place) => ({ place, name: place.name, where: place.where }));
  const found = !words.length
    ? []
    : [...document.querySelectorAll("#view-settings .set-part")]
        .filter((part) => !part.hidden && !part.parentElement.closest("[hidden]"))
        .map((part) => {
          const title = part.querySelector("summary h2");
          const labels = [...part.querySelectorAll("label.field, .switch-row, button")].filter(
            (n) => n.closest(".set-part") === part,
          );
          const top = `${title.textContent} ${title.dataset.find || ""} ${part.querySelector("summary small").textContent}`;
          const all = `${top} ${labels.map((n) => n.textContent).join(" ")}`;
          const where = part.closest(".set-group").querySelector(".settings-group").textContent;
          return {
            part,
            where: `Settings, ${where}`,
            name: title.textContent,
            rank: has(top) ? 0 : has(all) ? 1 : 2,
          };
        })
        .filter((f) => f.rank < 2)
        .sort((a, b) => a.rank - b.rank)
        .slice(0, 6);
  found.unshift(...places);
  const out = $("#setFound");
  out.innerHTML = found.length
    ? found
        .map(
          (f) =>
            `<button type="button"><strong>${esc(f.name)}</strong><small>${esc(f.where)}</small></button>`,
        )
        .join("")
    : words.length
      ? `<p class="muted">Nothing by that name. Try another word, or look below.</p>`
      : "";
  out.querySelectorAll("button").forEach((b, i) =>
    b.addEventListener("click", () => {
      $("#setFind").value = "";
      out.innerHTML = "";
      if (found[i].place) return openPlace(found[i].place);
      revealSetting(found[i].part);
      setTimeout(() => found[i].part.scrollIntoView({ block: "start" }), 60); // once the page is open
    }),
  );
}

/* ---------- The current choice on each part ---------- */
const picked = (sel) => $(sel)?.selectedOptions?.[0]?.textContent.trim() || "";
const pressed = (sel) => $(sel)?.querySelector('[aria-pressed="true"]')?.textContent.trim() || "";
const isOn = (sel) => Boolean($(sel)?.checked);
const howMany = (...sels) => `${sels.filter(isOn).length} of ${sels.length} on`;

// One line for each data-now name in index.html. An empty answer keeps the line written there.
const CHOICES = {
  look: () => picked("#lookSelect"),
  words: () => `Size ${$("#textSize").value}${isOn("#contrastHigh") ? ", high contrast" : ""}`,
  screen: () => `${picked("#theme")}, ${picked("#pageWidth").split(" (")[0].toLowerCase()} page`,
  pictures: () => pressed("#lookGraphics"),
  buttons: () => pressed("#lookButtons"),
  toolbar: toolbarNow,
  version: () => picked("#myVersion"),
  aloud: () => `${store.get("bibleVoice") === "female" ? "Female" : "Male"} voice`,
  helps: () => howMany("#wordTap", "#studyWords", "#followNotes"),
  progress: () => howMany("#modePace", "#knowledgeRecord"),
  you: () => store.get("name"),
  lock: () => {
    const what = whatLocks();
    return what ? `Locks your ${what}` : "Off";
  },
  buddy: () => `${buddyName()}${isOn('[data-buddy-feat="buddy"]') ? "" : ", hidden"}`,
  answers: () => picked("#helperStyle"),
  setup: () => {
    const left = document.querySelectorAll("#setupCard .st.none").length;
    return left ? `${left} step${left === 1 ? "" : "s"} left` : "All set";
  },
};

// Write each part's current choice in its title bar.
function showChoices() {
  document.querySelectorAll("#view-settings [data-now]").forEach((line) => {
    line.dataset.first ??= line.textContent;
    line.textContent = CHOICES[line.dataset.now]() || line.dataset.first;
  });
}

/* ---------- Finding a setting, and the "Saved" note ---------- */
// Open the group and the part that hold this spot (for links that take you to a setting).
export function revealSetting(el) {
  for (let d = el?.closest?.("#view-settings details"); d; d = d.parentElement.closest("details")) {
    if (d.open) continue;
    if (d.matches(".set-group")) {
      foldOthers(d);
      d.dataset.sought = "1";
    }
    d.open = true;
  }
  return el;
}

// "Saved ✓": a short note each time a setting changes, so it feels done.
export function savedNote(text = "Saved ✓", ms = 1600) {
  let el = document.querySelector(".saved-note");
  if (!el) {
    el = Object.assign(document.createElement("div"), { className: "saved-note" });
    el.setAttribute("role", "status");
    document.body.append(el);
  }
  el.textContent = text;
  el.classList.remove("show");
  void el.offsetWidth; // lets the fade start over when two changes come close together
  el.classList.add("show");
  clearTimeout(savedNote.t);
  savedNote.t = setTimeout(() => el.classList.remove("show"), ms);
}

// Set up the page: make the buttons, then keep the title bars and "Saved" note up to date.
export function initSettingsLayout() {
  const page = $("#view-settings");
  page.querySelectorAll("h2.settings-group").forEach(foldGroup);
  const list = Object.assign(document.createElement("div"), { className: "set-list" });
  page.querySelector("h2.set-kind").before(list);
  list.append(...page.querySelectorAll(":scope > h2.set-kind, :scope > details.set-group"));
  $("#setFind").addEventListener("input", findSettings);
  page.addEventListener("change", (e) => {
    // Appearance is saved with Done, so it doesn't say Saved at every change.
    if (e.target.closest('#setFind, [data-group="sg-look"]')) return showChoices();
    if (e.target.matches("input:not([type=file]):not([type=password]), select, textarea")) savedNote();
    showChoices();
  });
  // Some choices are buttons. Wait a moment, so the button's own work is finished first.
  page.addEventListener("click", () => setTimeout(showChoices));
}
