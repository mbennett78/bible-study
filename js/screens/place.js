// Remembers the chapter and verse someone was reading, and returns to it.
import { $ } from "../core/dom.js";
import { store } from "../core/store.js";
import { buddy } from "./buddy-visits.js";
import { railMode, setBarsAway, setLastY, showView } from "./navigation.js";
import { keepOldTab, readingNow, tabVerse } from "./open-passages.js";
import { openChapter } from "./reader.js";
import { openAtStory, storyAtVerse } from "./story-pages.js";
import { markNum, verseMarkEls } from "./verse-tools.js";

// Saved as you scroll, and shared between a person's devices (the newest one wins), so Read
// opens right where you left off, even after closing the app.
let placeSeen = ""; // the place this device last saved or opened, so an old one never counts as new
let placeVerse = 0; // a verse to scroll to once the chapter's text is here

// A place as one short word, so two can be compared.
const placeKey = (p) => `${p.book}.${p.chapter}.${p.v || 1}`;

// Saves the place, unless it's the one already saved.
function setPlace(book, chapter, v) {
  const p = { book, chapter, v, at: new Date().toISOString() };
  if (placeKey(p) === placeSeen) return;
  placeSeen = placeKey(p);
  store.set("place", p);
}

// A chapter was just opened. If it's the saved one, get ready to go back to the verse.
export function placeOpened(book, chapter) {
  const p = store.get("place");
  if (p && p.book === book && p.chapter === chapter) {
    placeSeen = placeKey(p);
    return;
  }
  placeVerse = 0;
  setPlace(book, chapter, 1);
}

// Saves the first verse showing at the top of the screen.
export function savePlace() {
  clearTimeout(placeTimer);
  if (placeVerse || !readingNow()) return;
  const top = holdLine() - 4,
    marks = verseMarkEls();
  const m = marks.find((x) => x.getBoundingClientRect().top >= top) || marks.at(-1); // past the last verse, in the notes: the last verse
  const { book, chapter } = store.get("last");
  if (m) {
    setPlace(book, chapter, markNum(m) || 1);
    tabVerse(book, chapter, markNum(m) || 1);
  }
}

let placeTimer = 0;

// The Read button, and every "keep reading": back to the chapter and verse. `fresh` is explained at showView.
export function goToPlace({ fresh = false } = {}) {
  if (!$("#view-read").hidden) {
    setBarsAway(false);
    return;
  } // already reading: stay put
  const last = store.get("last"),
    p = store.get("place") || last;
  showView("read", { fresh });
  placeVerse = p.v || 1;
  if (p.book !== last.book || p.chapter !== last.chapter) {
    keepOldTab(p);
    openChapter(p.book, p.chapter);
    return;
  }
  placeSeen = placeKey(p);
  restorePlace();
}

// Goes back to the saved verse, once the text is on the page. A kids' story read from the start opens
// at its picture.
export function restorePlace() {
  if (!readingNow()) return;
  const v = placeVerse;
  placeVerse = 0;
  const m = v > 1 && verseMarkEls().find((x) => markNum(x) === v);
  if (!m) {
    openAtStory();
    return;
  }
  storyAtVerse(v); // first, because longer words make the story taller
  window.scrollTo(
    0,
    window.scrollY + m.getBoundingClientRect().top - ($(".topbar")?.offsetHeight || 0) - pinned() - 12,
  );
  setLastY(window.scrollY); // the app moved the page, not the reader: keep the menus showing
}

// Opening or closing a folding phone, or turning any device, re-wraps every line, so the same
// scroll position lands on different verses. Remember what was at the top of the screen, and
// put it back there once the page has its new width.
let holdSpot = null,
  holdWidth = window.innerWidth,
  holdTimer = 0,
  settleTimer = 0;

// The line just under the top bar, where reading starts.
export const holdLine = () => Math.max(0, $(".topbar")?.getBoundingClientRect().bottom || 0) + pinned();

// How much room is taken by what stays at the top under the header: the kids' story picture
// (styles/picture-book.css), and Read aloud's buttons while it's on (styles/listen.css).
function pinned() {
  const art = $("#passageArt"),
    bar = $("#listenBar"),
    stays = (el) => el && getComputedStyle(el).position === "sticky";
  return (stays(art) && !artBeside() ? art.offsetHeight : 0) + (stays(bar) ? bar.offsetHeight : 0);
}

// On a wide screen the story picture is beside the text instead of above it.
export const artBeside = () => getComputedStyle($(".story-row")).display === "grid";

// Remembers exactly what is at the top of the screen, in case the page changes size.
function noteSpot() {
  clearTimeout(holdTimer);
  if (window.innerWidth !== holdWidth) return; // the page is changing size: this isn't where they were
  holdSpot = null;
  if (!readingNow() || window.scrollY < 80) return;
  const line = holdLine();
  // A verse in the text or, past the last verse, a paragraph of the study notes.
  const el = [
    ...verseMarkEls(),
    ...document.querySelectorAll("#studyNotes :is(h2, h3, h4, p, li, summary)"),
  ].find((x) => {
    const r = x.getBoundingClientRect();
    return r.width && r.top >= line - 4;
  });
  if (el) holdSpot = { el, gap: Math.min(el.getBoundingClientRect().top - line, window.innerHeight / 2) };
}

// The page changed size, such as when an iPad is turned: put the same words back at the top.
function backToSpot() {
  if (railMode()) setBarsAway(false); // the side menu never slides away
  if (!holdSpot?.el.isConnected || !readingNow()) return;
  const r = holdSpot.el.getBoundingClientRect();
  if (!r.width) return;
  window.scrollTo(0, window.scrollY + r.top - holdLine() - holdSpot.gap);
  setLastY(window.scrollY); // the app moved the page, not the reader
}

// The verse to return to when the text arrives.
export const setPlaceVerse = (value) => {
  placeVerse = value;
};

// Watches scrolling and turning, to keep the place. Runs once, when the app starts.
export function initPlace() {
  window.addEventListener(
    "scroll",
    () => {
      clearTimeout(placeTimer);
      placeTimer = setTimeout(savePlace, 700);
    },
    { passive: true },
  );
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") savePlace();
  });
  window.addEventListener(
    "scroll",
    () => {
      clearTimeout(holdTimer);
      holdTimer = setTimeout(noteSpot, 120);
    },
    { passive: true },
  );
  window.addEventListener("resize", () => {
    if (window.innerWidth === holdWidth) return; // the keyboard or the address bar, not a new shape
    clearTimeout(settleTimer);
    backToSpot();
    settleTimer = setTimeout(() => {
      backToSpot();
      holdWidth = window.innerWidth;
      noteSpot();
      buddy?.place();
    }, 350); // once more when the menus have finished moving
  });
}
