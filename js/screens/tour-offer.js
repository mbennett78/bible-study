// Once setup is finished, offers new people a short video, and then a tour of the app.
import { store } from "../core/store.js";
import { isKidsLook } from "./looks.js";
import { setupSet } from "./setup.js";
import { startTour } from "./tour.js";
import { playTourVideo } from "./video-tours.js";

// The video is offered once ever. The tour is asked about twice at most. Where they are is kept with their
// setup as `tour`:
//   nothing yet   not asked (or they set the app up before this existed, so they never are)
//   "next"        the video was offered; the tour question comes when it's over, or the next time the app opens
//   "later"       asked once, with no answer yet or "Later": ask one more time the next time the app opens
//   "done"        they said Yes or No, or it was asked twice: never ask again
const offer = document.createElement("dialog");
let whenClosed = null; // what comes next if they close the window instead of answering

// Shows one question. Each answer is [its words, what it does]; the first is the big button.
function ask(html, answers, closed = null) {
  whenClosed = null; // answering isn't closing
  if (offer.open) offer.close();
  offer.innerHTML = `${html}${answers
    .map(
      ([words, , name], i) =>
        `<button type="button" class="${i ? "wb-new" : "big-btn"}" data-${name}>${words}</button>`,
    )
    .join("")}`;
  answers.forEach(([, act, name]) =>
    offer.querySelector(`[data-${name}]`).addEventListener("click", () => {
      whenClosed = null;
      offer.close();
      act?.();
    }),
  );
  whenClosed = closed;
  offer.showModal();
}

// First, the video: the one that goes with the look they chose. Skip, ✕, or the end of the video all lead
// to the question about the tour.
function offerVideo() {
  const which = isKidsLook() ? "kids" : "main";
  setupSet({ tour: "next" });
  ask(
    `<h2>Watch a short video?</h2>
    <img class="offer-film" src="videos/${which}-small.jpg" alt="">
    <p>See your app in under two minutes.</p>`,
    [
      ["▶ Watch", () => playTourVideo(which, { whenDone: () => askAboutTour(false) }), "video-watch"],
      ["Skip", () => askAboutTour(false), "video-skip"],
    ],
    () => askAboutTour(false),
  );
}

// Then the tour. Closing the question counts as Later.
function askAboutTour(lastTime) {
  setupSet({ tour: lastTime ? "done" : "later" });
  const answered = () => setupSet({ tour: "done" });
  ask(
    `<h2>Would you like a quick tour?</h2>
    <p>It shows you around, one tap at a time.</p>`,
    [
      ["Yes, show me", () => [answered(), startTour()], "tour-yes"],
      ["No, thank you", answered, "tour-no"],
      ["Later", lastTime ? sayWhereItIs : null, "tour-later"],
    ],
  );
}

// After a second Later: where to find them, and nothing more.
function sayWhereItIs() {
  ask(
    `<h2>Whenever you're ready</h2>
    <p>The tour and the video are in Settings, under Help.</p>`,
    [["OK", null, "tour-ok"]],
  );
}

// Setup was just finished, for the first time. Without internet the video waits in Settings.
export function offerTour() {
  if (store.get("setup").tour) return;
  if (navigator.onLine === false) askAboutTour(false);
  else offerVideo();
}

// The app was just opened: carry on where they left off, unless something else is on the screen.
export function offerTourAgain() {
  const { tour } = store.get("setup");
  if (document.querySelector("dialog[open]")) return;
  if (tour === "next") askAboutTour(false);
  if (tour === "later") askAboutTour(true);
}

// Adds the window to the page. Runs once, when the app starts.
export function initTourOffer() {
  offer.id = "tourOffer";
  offer.className = "welcome-back";
  offer.setAttribute("aria-label", "Getting to know the app");
  document.body.append(offer);
  offer.addEventListener("close", () => {
    const next = whenClosed;
    if (offer.open) return; // the next question is already showing
    whenClosed = null;
    next?.();
  });
}
