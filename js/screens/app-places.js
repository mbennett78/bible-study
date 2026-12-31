// Takes people to a place in the app that the Find box in Settings found (js/content/app-places.js).
import { $ } from "../core/dom.js";
import { store } from "../core/store.js";
import { pageFits } from "./kids-look.js";
import { goToKidsBible, goToMyBible } from "./kids-visit.js";
import { isKidsLook } from "./looks.js";
import { showView } from "./navigation.js";
import { goToPlace } from "./place.js";
import { showRefPage } from "./resources.js";
import { isPrivatePage } from "./toolbar.js";

// Is this place in the look being used? The For kids look leaves some out, and only it has story books.
// The Kids' Bible is offered from the grown-up looks, and the way back only while visiting it.
export const placeFits = ({ go, kids }) =>
  (go !== "bible:kids" || !isKidsLook()) &&
  (go !== "bible:adult" || store.kidsVisit()) &&
  !(store.kidsVisit() && isPrivatePage(go)) &&
  (!kids || isKidsLook()) &&
  (!go.startsWith("ref:") || pageFits(go.slice(4)));

// Opens it: a page, a part of Reference & Resources beside the chapter, or whatever a button opens.
export function openPlace({ go }) {
  const [kind, what] = go.split(/:(.*)/);
  if (kind === "tap") $(what).click();
  else if (kind === "bible") what === "kids" ? goToKidsBible() : goToMyBible();
  else if (kind === "ref" || go === "read") {
    goToPlace();
    if (what) showRefPage(what);
  } else showView(go);
}
