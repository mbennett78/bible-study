// Which buttons are on the toolbar (the bar along the bottom, or down the side on wide screens). Home, Read
// and Settings always stay, so there is always a way back. "Create lessons" is an extra that starts off; the
// others start on. Taking a button off only hides it, and nothing anyone wrote is touched. A page whose button is off can still be found
// with the Find box in Settings.
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";

const BUTTONS = [
  ["teaching", "Create lessons", "An extra: plan and present a Bible class, devotional or sermon"],
  ["journal", "Journal", "Your days, prayers and thanks"],
  ["path", "Bible study", "The four studies, and My history"],
  ["notes", "Notes", "Everything you write as you study"],
  ["sermons", "Sermons", "Watch church from home"],
  ["games", "Games", "Bible Spin and quizzes"],
];
// Has this button been taken off? By its page's name, or "games".
export const isOff = (id) => (store.get("toolbarOff") || []).includes(id);
// Private writing steps aside while a child may be holding the device (js/screens/kids-visit.js).
const PRIVATE = ["journal", "notes", "teaching"];
export const isPrivatePage = (id) => PRIVATE.includes(id);
const buttonFor = (id) =>
  $(id === "games" ? ".tabbar [data-open-games]" : `.tabbar button[data-view="${id}"]`);

// Shows or hides each button, and matches the switches in Settings.
export function applyToolbar() {
  for (const [id] of BUTTONS) {
    buttonFor(id).hidden = isOff(id) || (store.kidsVisit() && isPrivatePage(id));
    const box = $(`[data-toolbar="${id}"]`);
    if (box) box.checked = !isOff(id);
  }
}

// "Journal, Bible study, Notes…": what's on, for the title bar in Settings.
export const toolbarNow = () => `${BUTTONS.filter(([id]) => !isOff(id)).length} of ${BUTTONS.length} on`;

// Draws the switches in Settings. Runs once, when the app starts.
export function initToolbar() {
  const el = $("#toolbarSwitches");
  el.innerHTML = BUTTONS.map(
    ([id, name, about]) =>
      `<label class="switch-row"><span>${esc(name)}<small>${esc(about)}</small></span><input type="checkbox" role="switch" data-toolbar="${id}"></label>`,
  ).join("");
  el.addEventListener("change", (e) => {
    const { toolbar: id } = e.target.dataset;
    const others = (store.get("toolbarOff") || []).filter((x) => x !== id);
    store.set("toolbarOff", e.target.checked ? others : [...others, id]);
    applyToolbar();
  });
  applyToolbar();
}
