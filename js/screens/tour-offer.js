// Once setup is finished, offers new people two short videos, and then a tour of the app. People who were here
// before get one "Welcome back!" instead.
import { soon } from "../core/auth.js";
import { store } from "../core/store.js";
import { setupSet, setupState } from "./setup.js";
import { startTour } from "./tour.js";
import { playTourVideo } from "./video-tours.js";

// The videos are offered once ever. The tour is asked about twice at most. Where they are is kept with their
// setup as `tour`:
//   nothing yet   not asked (or they set the app up before this existed, so they never are)
//   "next"        the videos were offered; the tour question comes after them, or the next time the app opens
//   "later"       asked once, with no answer yet or "Later": ask one more time the next time the app opens
//   "done"        they said Yes, No or "Skip all and start", or it was asked twice: never ask again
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

// The two videos, in the order they're offered.
const VIDEOS = [
  { film: "main", title: "Watch a short video?", about: "See your app in under two minutes." },
  { film: "kids", title: "See the kids' Bible too?", about: "A short video of the animated stories." },
];

// First, the videos, one question each. Skip, ✕, or the end of a video leads to the next one, and then
// to the question about the tour. "Skip all and start" goes straight into the app and counts as No.
function offerVideo(at = 0) {
  setupSet({ tour: "next" });
  const { film, title, about } = VIDEOS[at];
  const next = () => (at + 1 < VIDEOS.length ? offerVideo(at + 1) : askAboutTour(false));
  const answers = [
    ["▶ Watch", () => playTourVideo(film, { whenDone: next }), "video-watch"],
    ["Skip", next, "video-skip"],
  ];
  if (!at) answers.push(["Skip all and start", () => setupSet({ tour: "done" }), "skip-all"]);
  ask(
    `<h2>${title}</h2>
    <img class="offer-film" src="videos/${film}-small.jpg" alt="">
    <p>${about}</p>`,
    answers,
    next,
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
    <p>The tour and the videos are in Settings, under Help.</p>`,
    [["OK", null, "tour-ok"]],
  );
}

// Setup was just finished, for the first time. Without internet the videos wait in Settings.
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

// Once, for people who set the app up before the videos and the new tour existed: a look at what's new.
// Any answer, or ✕, and it never comes back, on any of their devices. Someone new gets the offers after
// setup instead, and nobody gets both.
const NEW_SINCE = new Date(2026, 11, 29); // tests set __today
export async function welcomeBack(synced) {
  const waiting = () =>
    setupState() === "done" &&
    !store.get("setup").tour &&
    !store.get("welcomedBack") &&
    new Date(globalThis.__today || Date.now()) >= NEW_SINCE;
  if (!waiting()) return;
  await soon(synced, 3000); // it may have been answered on another device
  const busy = document.body.dataset.view !== "home" || document.querySelector("dialog[open]");
  if (!waiting() || busy) return; // already doing something: the next time the app opens is soon enough
  const answered = () => {
    store.set("welcomedBack", true);
    setupSet({ tour: "done" });
  };
  ask(
    `<h2>Welcome back!</h2>
    <p>There are new features. Would you like to see them?</p>`,
    [
      ["▶ Watch the demo", () => [answered(), playTourVideo("main")], "back-watch"],
      ["Take the quick tour", () => [answered(), startTour()], "back-tour"],
      ["No, thank you", answered, "back-no"],
    ],
    answered,
  );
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
