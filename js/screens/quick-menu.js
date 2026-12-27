// The quick menu, and the features each person can show or hide.
import { $, esc } from "../core/dom.js";
import { canSpeak } from "../core/speech.js";
import { store } from "../core/store.js";
import { applyAppearance } from "./appearance.js";
import { chatSheet } from "./buddy-chat.js";
import { buddy, buddyName } from "./buddy-visits.js";
import { setMargin } from "./drawers.js";
import { quest } from "./games.js";
import { showView } from "./navigation.js";
import { goToPlace } from "./place.js";

export const FEATURES = [
  { id: "listen", label: "Read-aloud bar", hint: "Play, speed and drive mode at the top of each chapter" },
  {
    id: "notes",
    label: "Study section",
    hint: "Strong's concordance, word search, maps, history and scholars under each chapter",
  },
  { id: "trivia", label: "Quick check", hint: "A few questions after each chapter" },
  {
    id: "devotional",
    label: "Devotional",
    hint: "A few questions to think about and a short reading, under each chapter that has one",
  },
  { id: "games", label: "Bible games", hint: "Quiz yourself or play together, on Home and in this menu" },
  { id: "journal", label: "Chapter journal", hint: "Thoughts, prayers and gratitude under each chapter" },
  {
    id: "diary",
    label: "Daily life journal",
    hint: "A dated page for each day, and the keepsake journal book, in Journal",
  },
  {
    id: "buddy",
    label: "Study buddy",
    hint: "The little stick-figure friend at the side. Tap him to ask anything. Drag him anywhere you like",
  },
  {
    id: "buddyvisits",
    label: "Study buddy says hi now and then",
    hint: "Off unless you turn it on. He waves, does little tricks, and asks if you're wondering anything, a few times a day at most",
    off: true,
  },
  { id: "mascot", label: "Corner friend", hint: "The lamb or donkey in the For kids look" },
  { id: "vines", label: "Olive branches on the edges", hint: "The branches down both sides" },
  {
    id: "pathmargin",
    label: "My Bible tab",
    hint: "The pull-out list of Bible books and what you've read, and its ☰ button",
  },
  {
    id: "visits",
    label: "My visits to a chapter",
    hint: "How often and when you've opened each chapter, under the chapter title",
  },
];

const QM_GROUPS = [
  ["reading", "Under each chapter", ["listen", "notes", "trivia", "devotional", "journal", "visits"]],
  ["journal", "Journal and games", ["diary", "games"]],
  ["friends", "Buddy and decorations", ["buddy", "buddyvisits", "mascot", "vines", "pathmargin"]],
];

// Draws the switches for showing or hiding features.
function renderQuickMenu() {
  const shown = store.get("show") || {};
  const featOn = (f) => (f.off ? shown[f.id] === true : shown[f.id] !== false);
  // Three short folded groups instead of one long list of switches.
  const row = (f) =>
    `<label class="switch-row"><span>${esc(f.label)}<small>${esc(f.hint)}</small></span><input type="checkbox" role="switch" data-qm-feat="${f.id}" ${featOn(f) ? "checked" : ""}></label>`;
  const open = new Set(
    [...document.querySelectorAll("#qmToggles details[open]")].map((d) => d.dataset.qmGroup),
  );
  $("#qmToggles").innerHTML = QM_GROUPS.map(([id, title, ids]) => {
    const fs = FEATURES.filter((f) => ids.includes(f.id));
    const on = fs.filter(featOn).length;
    return `<details class="qm-group" data-qm-group="${id}" ${open.has(id) ? "open" : ""}><summary>${esc(title)}<small>${on} of ${fs.length} showing</small></summary>${fs.map(row).join("")}</details>`;
  }).join("");
  $("#qmToggles")
    .querySelectorAll("[data-qm-feat]")
    .forEach((i) =>
      i.addEventListener("change", () => {
        store.set("show", { ...(store.get("show") || {}), [i.dataset.qmFeat]: i.checked });
        applyAppearance();
        const d = i.closest("details"),
          all = d.querySelectorAll("[data-qm-feat]");
        d.querySelector("summary small").textContent =
          `${[...all].filter((x) => x.checked).length} of ${all.length} showing`;
        if (i.dataset.qmFeat === "pathmargin" && !i.checked) setMargin(false);
      }),
    );
}

// The same two buddy switches, in Settings.
export function setBuddyName(v) {
  store.set(
    "buddyName",
    String(v || "")
      .trim()
      .slice(0, 16),
  );
  const n = buddyName();
  chatSheet.querySelector("h2").firstChild.textContent = `Ask ${n} anything!`;
  buddy.el.setAttribute("aria-label", `Talk to ${n}, your study buddy`);
  if ($("#buddyNameInput") && document.activeElement !== $("#buddyNameInput")) $("#buddyNameInput").value = n;
}

// How big he can be. The sizes themselves are in styles/buddy.css.
const BUDDY_SIZES = [
  ["small", "Smaller"],
  ["", "Regular"],
  ["big", "Bigger"],
];

// The study buddy's own switches, in Settings.
function renderBuddyToggles() {
  const shown = store.get("show") || {};
  const on = (id) =>
    id === "buddyvoice" || id === "buddyvisits" || id === "buddysleepy"
      ? shown[id] === true
      : shown[id] !== false;
  $("#buddyToggles").innerHTML =
    `<label class="field buddy-name-field">His name<input id="buddyNameInput" type="text" autocomplete="off" maxlength="16" value="${esc(buddyName())}"></label>` +
    `<label class="field">His size<select id="buddySize">${BUDDY_SIZES.map(([v, l]) => `<option value="${v}" ${v === (store.get("buddySize") || "") ? "selected" : ""}>${l}</option>`).join("")}</select></label>` +
    [
      ["buddy", "Show him on the screen"],
      ["buddyvisits", "He says hi, does tricks and celebrates holidays now and then"],
      ["buddysleepy", "Keep him quieter: he naps more and plays less"],
      ...(canSpeak ? [["buddyvoice", "He talks out loud (uses the read-aloud voice)"]] : []),
    ]
      .map(
        ([id, l]) =>
          `<label class="switch-row"><span>${l}</span><input type="checkbox" role="switch" data-buddy-feat="${id}" ${on(id) ? "checked" : ""}></label>`,
      )
      .join("");
  $("#buddySize").addEventListener("change", (e) => {
    store.set("buddySize", e.target.value);
    applyAppearance();
    buddy.place(); // he may need to move over to fit
  });
  $("#buddyNameInput").addEventListener("input", (e) => setBuddyName(e.target.value));
  $("#buddyToggles")
    .querySelectorAll("[data-buddy-feat]")
    .forEach((i) =>
      i.addEventListener("change", () => {
        store.set("show", { ...(store.get("show") || {}), [i.dataset.buddyFeat]: i.checked });
        applyAppearance();
      }),
    );
}

// Connects the ⋮ menu. Runs once, when the app starts.
export function initQuickMenu() {
  renderBuddyToggles();
  $("#menuBtn").addEventListener("click", () => {
    renderQuickMenu();
    $("#quickMenu").showModal();
  });
  $("#menuClose").addEventListener("click", () => $("#quickMenu").close());
  $("#qmGames").addEventListener("click", () => {
    $("#quickMenu").close();
    quest.open();
  });
  $("#quickMenu").addEventListener("click", (e) => {
    if (e.target.id === "quickMenu") $("#quickMenu").close();
  });
  document.querySelectorAll("[data-go-view]").forEach((b) =>
    b.addEventListener("click", () => {
      $("#quickMenu").close();
      if (b.dataset.goView === "read") goToPlace();
      else showView(b.dataset.goView);
    }),
  );
}
