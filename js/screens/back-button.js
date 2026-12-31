// The browser's Back button (and Android's Back) goes back one step inside the app: it closes the
// window on top, or leaves the page for the one before. At Home, with nothing open, it leaves the app
// as usual.
//
// The app is one web page, so the browser has nothing to go back to by itself. Whenever there is
// somewhere to go back to, one extra step is added to the browser's history. Back uses it up, and
// this file does what ✕ Close would have done.
import { topWindow } from "./popups.js";

const STEP = "bible-study-step";
let ready = false; // the extra step is there

// Is something open over the page? The tour, or a pull-out drawer (it dims the page behind it).
const cover = () =>
  document.documentElement.matches(".touring") ||
  [...document.querySelectorAll(".margin-scrim")].some((dimmed) => dimmed.getClientRects().length);
const openSetting = () => document.querySelector("#view-settings .set-group[open] .set-x");
const signingIn = () => document.documentElement.matches(".auth-wait");
const somewhereToGo = () =>
  !signingIn() && Boolean(topWindow() || cover() || document.body.dataset.view !== "home");

// Adds the extra step if it's needed and isn't there yet.
function getReady() {
  if (ready || !somewhereToGo()) return;
  history.pushState(STEP, "");
  ready = true;
}

// Goes back one step: the window on top first, then a drawer or the tour, then a page of Settings,
// then the page itself. `closePage` is what ✕ Close does.
function stepBack(closePage) {
  const open = topWindow();
  if (open) {
    // The same as Escape, so a quiz in progress asks first and a drawing is kept.
    if (open.dispatchEvent(new Event("cancel", { cancelable: true })) && open.open) open.close();
  } else if (cover()) document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
  else if (document.body.dataset.view === "settings" && openSetting()) openSetting().click();
  else closePage();
}

// Runs once, when the app starts. An iPhone or iPad app on the Home Screen has no Back button, so
// nothing changes there.
export function initBackButton(closePage) {
  if (navigator.standalone) return;
  history.scrollRestoration = "manual"; // the app puts each page back where it was by itself
  ready = history.state === STEP; // still there after the page was reloaded
  addEventListener("popstate", () => {
    if (history.state === STEP) return; // Forward was pressed
    ready = false;
    if (!somewhereToGo()) {
      history.back(); // nothing left to close: really leave
      return;
    }
    stepBack(closePage);
    setTimeout(getReady);
  });
  // Windows and pages open after a tap or a key, some of them a moment later.
  ["click", "keyup"].forEach((t) =>
    addEventListener(t, () => [0, 600].forEach((ms) => setTimeout(getReady, ms)), true),
  );
}
