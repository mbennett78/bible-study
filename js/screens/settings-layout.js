// How the Settings page is laid out: seven color buttons (groups), and inside each one a few
// parts that open with a tap. Each part's title bar shows its current choice.
// The settings themselves are wired up in settings.js.
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { whatLocks } from "./journal-lock.js";
import { buddyName } from "./buddy-visits.js";

/* ---------- The seven groups ---------- */
// Each group's icon, and the line under its name saying what's inside.
const GROUP_HINTS = {
  "sg-look": ["🎨", "Looks, text size, light or dark"],
  "sg-you": ["👤", "Password, email, passcode"],
  "sg-buddy": ["🙂", "Rename, quiet or hide him"],
  "sg-reading": ["📖", "Bible version, read aloud"],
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
  for (let n = heading.nextElementSibling; n && !n.matches("h2.settings-group"); n = n.nextElementSibling)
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
  box.append(button, ...parts);

  // 3. Add Done at the end, so changes feel finished (they are kept as they're made).
  box.insertAdjacentHTML(
    "beforeend",
    `<div class="set-done"><button type="button" class="big-btn set-done-btn">✓ Done</button><small>Changes are saved the moment you make them.</small></div>`,
  );
  box.querySelector(".set-done-btn").addEventListener("click", () => {
    box.open = false;
    savedNote("All changes saved ✓");
    button.scrollIntoView({ block: "nearest" });
    button.focus?.();
  });

  // 4. When it opens, close the others and start at its top.
  box.addEventListener("toggle", () => {
    if (!box.open) return;
    foldOthers(box);
    showChoices();
    if (box.dataset.sought) {
      delete box.dataset.sought;
      return; // a link is taking them to one spot in it
    }
    if (box.getBoundingClientRect().top < 60) box.scrollIntoView({ block: "start" });
  });
}

/* ---------- The current choice on each part ---------- */
const picked = (sel) => $(sel)?.selectedOptions?.[0]?.textContent.trim() || "";
const pressed = (sel) => $(sel)?.querySelector('[aria-pressed="true"]')?.textContent.trim() || "";
const isOn = (sel) => Boolean($(sel)?.checked);
const howMany = (...sels) => `${sels.filter(isOn).length} of ${sels.length} on`;

// One line for each data-now name in index.html. An empty answer keeps the line written there.
const CHOICES = {
  look: () => picked("#lookSelect"),
  words: () => `Text size ${$("#textSize").value}${isOn("#contrastHigh") ? ", high contrast" : ""}`,
  screen: () => `${picked("#theme")}, ${picked("#pageWidth").split(" (")[0].toLowerCase()} page`,
  pictures: () => pressed("#lookGraphics"),
  buttons: () => pressed("#lookButtons"),
  version: () => picked("#myVersion"),
  aloud: () => `Voice: ${picked("#view-settings .voice-select")}`,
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
export function showChoices() {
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

// Set up the page: fold the groups, then keep the title bars and "Saved" note up to date.
export function initSettingsLayout() {
  const page = $("#view-settings");
  page.querySelectorAll("h2.settings-group").forEach(foldGroup);
  page.addEventListener("change", (e) => {
    if (e.target.matches("input:not([type=file]):not([type=password]), select, textarea")) savedNote();
    showChoices();
  });
  // Some choices are buttons. Wait a moment, so the button's own work is finished first.
  page.addEventListener("click", () => setTimeout(showChoices));
}
