// The welcome tour.
import { $ } from "../core/dom.js";
import { TALK_ICON } from "../core/icons.js";
import { isKidsLook } from "./looks.js";
import { goBackTo, railMode, showView, whereNow } from "./navigation.js";
import { showStudyBible } from "./read-modes.js";
import { checkRefSide } from "./resources.js";
import { revealSetting } from "./settings-layout.js";

// It never opens by itself: only when someone taps "Take the tour" in Settings or ❓, or says yes when
// asked after setup (tour-offer.js).
// "Skip" ends it any time.
// Short on purpose: six stops. Everything else is in ❓ help on each screen.
const TOUR = [
  {
    view: "home",
    at: ".tabbar",
    icon: "🧭",
    title: "Getting around",
    get text() {
      return `These buttons ${railMode() ? "down the side" : "at the bottom"} take you anywhere. Home brings you back to the start.`;
    },
  },
  {
    view: "path",
    at: ".path-cards.four, .path-switch",
    icon: "📖",
    title: "Your studies",
    text: "Traditional Study reads straight through, Genesis to Revelation. The other three go through the whole Bible a different way. Each keeps your place.",
  },
  {
    view: "read",
    at: "#reader",
    icon: "👆",
    title: "Read and tap",
    text: "Bible only shows just the words. Tap Study Bible, above the text, and you can tap any word to see what it means.",
  },
  {
    view: "read",
    get at() {
      return checkRefSide() ? "#refTab" : "#refEdge";
    },
    icon: "🔎",
    title: "Reference & Resources",
    get text() {
      return isKidsLook()
        ? "Pull out this tab for songs, cartoons, maps and the story behind each chapter."
        : "In Study Bible, pull out this tab for study helps on each chapter: the history and culture, the main views scholars hold, maps and more, like a study Bible.";
    },
  },
  {
    view: "read",
    at: "#partnerBox",
    icon: TALK_ICON,
    title: "Ask anything",
    text: "Your Bible helper answers questions about any chapter, right here. Or tap your little friend on the side.",
  },
  {
    view: "home",
    at: "#helpBtn",
    icon: "❓",
    title: "Help any time",
    text: "Not sure about something? Tap ❓ at the top of any screen for help with that screen, or to take this tour again.",
  },
];

export let tourAt = -1;
let tourFrom = null; // where they were when they started it
let readTheirWay = () => {}; // puts back Bible only, if that's how they read
const tourEl = document.createElement("div");

// The thing on the page this step points at, if it's showing.
function tourTarget(step) {
  if (!step.at) return null;
  let el = document.querySelector(step.at);
  if (el && step.wrap) el = el.closest(step.wrap) || el;
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return r.width && r.height && getComputedStyle(el).visibility !== "hidden" ? el : null;
}

// Puts the ring around it, and the card where it doesn't cover it.
function placeTour() {
  if (tourAt < 0) return;
  const el = tourTarget(TOUR[tourAt]);
  const ring = tourEl.querySelector(".tour-ring"),
    card = tourEl.querySelector(".tour-card");
  tourEl.classList.toggle("no-spot", !el);
  if (!el) {
    card.style.top = "";
    card.style.bottom = "";
    return;
  }
  const r = el.getBoundingClientRect(),
    pad = 6,
    vh = window.innerHeight;
  const top = Math.max(r.top - pad, 4),
    bottom = Math.min(r.bottom + pad, vh - 4);
  Object.assign(ring.style, {
    top: `${top}px`,
    left: `${Math.max(r.left - pad, 4)}px`,
    width: `${Math.min(r.width + pad * 2, window.innerWidth - 8)}px`,
    height: `${Math.max(bottom - top, 24)}px`,
  });
  // Put the card on whichever side of the highlighted spot has more room.
  if (top > vh * 0.45) {
    card.style.top = "max(12px, env(safe-area-inset-top))";
    card.style.bottom = "auto";
  } else {
    card.style.top = "auto";
    card.style.bottom = "calc(12px + env(safe-area-inset-bottom))";
  }
}

// Goes to a step: opens its page, then points.
function showTourStep(i) {
  tourAt = Math.max(0, Math.min(i, TOUR.length - 1));
  const step = TOUR[tourAt];
  if ($("#quickMenu").classList.contains("tour-shown") && !step.before) {
    $("#quickMenu").classList.remove("tour-shown");
    $("#quickMenu").close();
  }
  if (step.view && document.body.dataset.view !== step.view) showView(step.view);
  step.before?.();
  $("#tourIcon").innerHTML = step.icon;
  $("#tourTitle").textContent = step.title;
  $("#tourText").textContent = step.text;
  $("#tourCount").textContent = `${tourAt + 1} of ${TOUR.length}`;
  $("#tourDots").innerHTML = TOUR.map((_, n) => `<span class="${n === tourAt ? "on" : ""}"></span>`).join("");
  $("#tourBack").hidden = tourAt === 0;
  $("#tourNext").textContent =
    tourAt === TOUR.length - 1 ? "Done" : tourAt === 0 ? "Start the tour ›" : "Next ›";
  $("#tourSkip").hidden = tourAt === TOUR.length - 1;
  const el = tourTarget(step);
  if (el) {
    const r = el.getBoundingClientRect();
    // Tall things: bring their top into view under the top bar, with the tour card below.
    if (r.height > window.innerHeight * 0.4) {
      if (r.top < 70 || r.top > window.innerHeight * 0.3) {
        el.scrollIntoView({ block: "start" });
        window.scrollBy(0, -(($(".topbar")?.offsetHeight || 62) + 18));
      }
    } else if (r.top < 70 || r.bottom > window.innerHeight - 120) el.scrollIntoView({ block: "center" });
  }
  placeTour();
  requestAnimationFrame(placeTour);
  setTimeout(placeTour, 350);
  $("#tourNext").focus({ preventScroll: true });
}

// Starts the tour from the beginning.
export function startTour() {
  document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  tourFrom = { ...whereNow(), setting: document.querySelector("#view-settings .set-group[open]") };
  readTheirWay = showStudyBible();
  tourEl.hidden = false;
  document.documentElement.classList.add("touring");
  showTourStep(0);
}

// Ends the tour, and goes back to where it was started from.
function endTour() {
  if (tourAt < 0) return;
  tourAt = -1;
  if ($("#quickMenu").classList.contains("tour-shown")) {
    $("#quickMenu").classList.remove("tour-shown");
    $("#quickMenu").close();
  }
  tourEl.hidden = true;
  document.documentElement.classList.remove("touring");
  readTheirWay();
  if (tourFrom.setting) revealSetting(tourFrom.setting.querySelector(".set-part"));
  goBackTo(tourFrom);
}

// Builds the tour's card and buttons. Runs once, when the app starts.
export function initTour() {
  tourEl.className = "tour";
  tourEl.hidden = true;
  tourEl.innerHTML = `<div class="tour-ring" aria-hidden="true"></div>
  <div class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tourTitle">
    <div class="tour-top"><span class="tour-icon" id="tourIcon" aria-hidden="true"></span><span class="tour-count" id="tourCount"></span><button type="button" class="tour-skip" id="tourSkip">✕ Skip tour</button></div>
    <h2 id="tourTitle"></h2>
    <p id="tourText"></p>
    <div class="tour-dots" id="tourDots" aria-hidden="true"></div>
    <div class="tour-btns"><button type="button" class="tour-back" id="tourBack">‹ Back</button><button type="button" class="tour-next" id="tourNext">Next ›</button></div>
  </div>`;
  document.body.append(tourEl);
  $("#tourNext").addEventListener("click", () =>
    tourAt >= TOUR.length - 1 ? endTour() : showTourStep(tourAt + 1),
  );
  $("#tourBack").addEventListener("click", () => showTourStep(tourAt - 1));
  $("#tourSkip").addEventListener("click", endTour);
  document.addEventListener("keydown", (e) => {
    if (tourAt < 0) return;
    if (e.key === "Escape") endTour();
    if (e.key === "ArrowRight") $("#tourNext").click();
    if (e.key === "ArrowLeft" && tourAt > 0) showTourStep(tourAt - 1);
  });
  window.addEventListener("resize", placeTour);
  window.addEventListener("scroll", placeTour, { passive: true });
  document.querySelectorAll("[data-tour]").forEach((b) =>
    b.addEventListener("click", () => {
      $("#quickMenu").open && $("#quickMenu").close();
      startTour();
    }),
  );
}
