// The Kids' Bible for a while. Someone with a grown-up look picks it in the Adult or Kids menu, between
// the book's name and the Bible version, hands the device to a child, and picks Adult Bible there to come
// back to their own look, place and way of reading. Someone whose own look is For kids never sees the menu.
//
// What stands in for their own things meanwhile is in js/core/store.js. It stays on this device: it
// lasts if the app closes, and ends after an hour with nobody using it, or when they sign out.
import { $ } from "../core/dom.js";
import { store } from "../core/store.js";
import { applyAppearance } from "./appearance.js";
import { lockNow } from "./journal-lock.js";
import { isKidsLook } from "./looks.js";
import { goBackTo, setTrail, showView, whereNow } from "./navigation.js";
import { savePlace, setPlaceVerse } from "./place.js";
import { turnOff } from "./read-aloud.js";
import { openChapter } from "./reader.js";

let before = null; // where they were in their own Bible, for as long as the app stays open

// Changes the whole app over. Anything being written is saved first, and what a passcode locks is
// locked again, so neither the child nor whoever is there when it changes back finds it open.
function change(start) {
  turnOff();
  savePlace();
  lockNow();
  document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  if (start) store.startKidsVisit();
  else store.endKidsVisit();
  document.body.classList.toggle("kids-visit", start);
  applyAppearance();
}

// Opens the chapter that Bible was left on, at its verse.
function openTheirChapter() {
  const { book, chapter } = store.get("last"),
    place = store.get("place");
  openChapter(book, chapter);
  if (place?.book === book && place.chapter === chapter) setPlaceVerse(place.v || 1);
}

// To the Kids' Bible, at the chapter they're on.
export function goToKidsBible() {
  if (store.kidsVisit()) return;
  before = whereNow();
  change(true);
  setTrail();
  showView("read");
  setTrail();
  openTheirChapter();
}

// Back to their own Bible, just as they left it.
export function goToMyBible() {
  if (!leaveKidsBible()) return;
  const { trail = [], here } = before || {};
  if (here && here.name !== "read") goBackTo(before);
  else {
    showView("read");
    setTrail(trail);
  }
  before = null;
}

// The same, staying on whatever page is showing. True if there was a Kids' Bible to leave.
export function leaveKidsBible() {
  if (!store.kidsVisit()) return false;
  change(false);
  openTheirChapter();
  return true;
}

// Shows which Bible this is in the Adult or Kids menu.
function showType() {
  const el = $(".type-switch"),
    visiting = store.kidsVisit();
  el.hidden = isKidsLook() && !visiting;
  el.querySelector(".pick-now").textContent = visiting ? "Kids" : "Adult";
  el.querySelector("select").value = visiting ? "kids" : "adult";
}

// Runs once, when the app starts.
export function initKidsVisit() {
  $(".type-switch select").addEventListener("change", (e) =>
    e.target.value === "kids" ? goToKidsBible() : goToMyBible(),
  );
  document.addEventListener("look-changed", showType);
  showType();
  document.body.classList.toggle("kids-visit", store.kidsVisit());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") store.touchKidsVisit();
  });
}
