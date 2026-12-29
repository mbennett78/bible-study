// Remembers exactly how a page was left, so coming back to it finds everything where it was: how far
// down it was, which parts were unfolded, and which tab of My history was open.
import { $ } from "../core/dom.js";
import { store } from "../core/store.js";
import { segment, setSegment } from "./my-reading.js";

const pageEl = (name) => $(`#view-${name === "journal" ? "books" : name}`);
const folds = (name) => [...pageEl(name).querySelectorAll("details")];

// Everything saved that these pages show. If none of it changed, the page can be shown again as it was.
const SHOWN = [
  "activePath",
  "pathRead",
  "read",
  "favorites",
  "songs",
  "highlights",
  "entries",
  "journal",
  "diary",
];
const SHOWN_TOO = ["trivia", "archives", "journalLock", "lockJournal", "lockNotes", "style", "yearPace"];
const whatItShows = () => JSON.stringify([...SHOWN, ...SHOWN_TOO].map((key) => store.get(key)));

// How a page is right now, for backTo.
export function spotOn(name) {
  const spot = { name, y: window.scrollY };
  if (name === "read") return { ...spot, passage: { ...store.get("last") } };
  return { ...spot, segment, open: folds(name).map((d) => d.open), saw: whatItShows() };
}

// Nothing on it has changed since then? With a passcode it's always drawn again, in case it has locked.
export const sameAsLeft = (spot) =>
  !store.get("journalLock") && spot.saw === whatItShows() && spot.segment === segment;

// Chooses the tab of My history that was open, before the page is drawn.
export const chooseSegment = (spot) => {
  if (spot.name === "books") setSegment(spot.segment);
};

// Unfolds what was unfolded and scrolls to where they were. Twice, because some parts fill in just after
// they open; the second time only if nobody has touched the page since.
export function settleAt(spot, { y } = spot) {
  let touched = false;
  const settle = () => {
    if (touched || pageEl(spot.name).hidden) return;
    const all = folds(spot.name);
    if (all.length === spot.open.length)
      all.forEach((d, i) => d.open !== spot.open[i] && (d.open = spot.open[i]));
    window.scrollTo(0, y);
  };
  ["pointerdown", "wheel", "keydown"].forEach((type) =>
    window.addEventListener(type, () => (touched = true), { once: true, passive: true, capture: true }),
  );
  settle();
  [60, 400].forEach((ms) => setTimeout(settle, ms));
}
