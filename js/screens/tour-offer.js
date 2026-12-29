// Asks new people, once setup is finished, whether they'd like a tour of the app.
import { store } from "../core/store.js";
import { setupSet } from "./setup.js";
import { startTour } from "./tour.js";

// They're asked twice at most, and what they've said is kept with their setup as `tour`:
//   nothing yet   not asked (or they set the app up before this question existed, so they never are)
//   "later"       asked once, with no answer yet or "Later": ask one more time the next time the app opens
//   "done"        they said Yes or No, or it was asked twice: never ask again
const offer = document.createElement("dialog");

// Asks the question. Closing it any other way counts as Later.
function askAboutTour(lastTime) {
  setupSet({ tour: lastTime ? "done" : "later" });
  offer.innerHTML = `<h2>Would you like a quick tour?</h2>
    <p>It takes about a minute.</p>
    <button type="button" class="big-btn" data-tour-yes>Yes, show me</button>
    <button type="button" class="wb-new" data-tour-no>No, thank you</button>
    <button type="button" class="wb-new" data-tour-later>Later</button>`;
  offer.querySelector("[data-tour-yes]").addEventListener("click", () => {
    setupSet({ tour: "done" });
    offer.close();
    startTour();
  });
  offer.querySelector("[data-tour-no]").addEventListener("click", () => {
    setupSet({ tour: "done" });
    offer.close();
  });
  offer
    .querySelector("[data-tour-later]")
    .addEventListener("click", () => (lastTime ? sayWhereItIs() : offer.close()));
  if (!offer.open) offer.showModal();
}

// After a second Later: where to find the tour, and nothing more.
function sayWhereItIs() {
  offer.innerHTML = `<h2>Whenever you're ready</h2>
    <p>You can take the tour any time. It's in Settings, under Help.</p>
    <button type="button" class="big-btn" data-tour-ok>OK</button>`;
  offer.querySelector("[data-tour-ok]").addEventListener("click", () => offer.close());
}

// Setup was just finished, for the first time.
export function offerTour() {
  if (!store.get("setup").tour) askAboutTour(false);
}

// The app was just opened: ask someone who said Later one last time, unless something else is on screen.
export function offerTourAgain() {
  if (store.get("setup").tour === "later" && !document.querySelector("dialog[open]")) askAboutTour(true);
}

// Adds the window to the page. Runs once, when the app starts.
export function initTourOffer() {
  offer.id = "tourOffer";
  offer.className = "welcome-back";
  offer.setAttribute("aria-label", "A tour of the app");
  document.body.append(offer);
}
