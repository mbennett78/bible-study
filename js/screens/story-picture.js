// What the kids' pictures share on the Bible page (js/screens/story-pages.js) and in a story book
// (js/screens/story-book.js): opening one of a story's pages, the gentler pictures, and asking again
// for a picture that didn't load.
import { store } from "../core/store.js";
import { pictureMode } from "./looks.js";

export const isStill = () =>
  pictureMode() !== "full" || matchMedia("(prefers-reduced-motion: reduce)").matches;
export const pagesOf = (picture) => [...picture.querySelectorAll(".pb-page")];
export const openPage = (picture) => pagesOf(picture).findIndex((p) => p.classList.contains("now"));

// Opens page `to` of a picture. "turn" folds the old page over like paper, and "fade" lets the new
// one come up softly over it, and "none" just shows it.
export function showPage(picture, to, how) {
  const pages = pagesOf(picture);
  const at = openPage(picture);
  // A picture that moves by itself has no page marked as open, so there is nothing to turn.
  if (at < 0 || to < 0 || to >= pages.length || to === at) return false;
  pages.forEach((p) => p.classList.remove("over", "back", "under", "next"));
  pages[at].classList.remove("now");
  pages[to].classList.add("now");
  pages[to + 1]?.classList.add("next"); // kept ready
  if (how === "none" || isStill()) return true;
  const forward = to > at;
  const sheet = how === "fade" ? pages[to] : pages[forward ? at : to]; // going back, the earlier page folds in again
  if (how === "fade") pages[at].classList.add("under");
  else sheet.classList.add(forward ? "over" : "back");
  const done = () => (sheet.classList.remove("over", "back"), pages[at].classList.remove("under"));
  if (how === "fade") sheet.animate({ opacity: [0, 1] }, 700).finished.then(done, done);
  else sheet.addEventListener("animationend", (e) => e.target === sheet && done());
  return true;
}

// A page with blood or death can show a gentler picture. The choice, made in a story book, stays.
export const showGentle = (picture) =>
  picture.classList.toggle("gentler", Boolean(store.get("gentleStories")));

// The website sometimes misses a picture for a moment, and then someone would be missing from the
// story. So a picture that didn't load is asked for again, up to three times. ("error" doesn't
// bubble, so it's caught on the way down.)
export function askAgain(place) {
  place.addEventListener(
    "error",
    ({ target }) => {
      const tries = Number(target.dataset?.tries || 0);
      if (target.tagName !== "IMG" || tries >= 3) return;
      target.dataset.tries = tries + 1;
      setTimeout(() => (target.src = target.getAttribute("src")), 1500 * (tries + 1));
    },
    true,
  );
}
