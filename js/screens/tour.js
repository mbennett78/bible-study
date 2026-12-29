// The welcome tour.
import { $ } from "../core/dom.js";
import { isKidsLook } from "./looks.js";
import { goBackTo, railMode, showView, whereNow } from "./navigation.js";
import { showStudyBible } from "./read-modes.js";
import { checkRefSide } from "./resources.js";
import { closeSettingsGroups, revealSetting } from "./settings-layout.js";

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
    view: "home",
    at: "#homeBooks",
    icon: "📖",
    title: "Just read your Bible",
    text: "At church or any time, tap here to pick a book and chapter. Bible only shows just the words.",
    inView: true,
  },
  {
    view: "path",
    at: ".path-cards.four, .path-switch",
    icon: "🛤️",
    title: "Or follow a study path",
    text: "Bible study has four ways through the whole Bible. Pick one, and it keeps your place.",
  },
  {
    view: "read",
    get at() {
      return checkRefSide() ? "#refTab" : "#refEdge";
    },
    icon: "🔎",
    title: "Go deeper",
    get text() {
      return isKidsLook()
        ? "Pull out Reference & Resources for songs, cartoons, maps and the story behind each chapter."
        : "In Study Bible, pull out Reference & Resources for history, maps and scholars' views. Tap any word for its meaning.";
    },
  },
  {
    view: "settings",
    before: () => revealSetting($("#toolbarSwitches")),
    at: '[data-toolbar="teaching"]',
    wrap: "label",
    inView: true,
    icon: "🎛️",
    title: "Choose your buttons",
    text: "Take buttons off or put them back. Turn on Create lessons to teach a class. It's in Settings, under Lessons and toolbar.",
  },
  {
    view: "home",
    at: "#helpBtn",
    icon: "❓",
    title: "Help any time",
    text: "Tap ❓ on any screen for help, or to take this tour again. Your little friend answers questions too.",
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
  // Put the card on whichever side of the highlighted spot has more room. A small spot goes where the
  // card hides less of it.
  const hiddenBelow = bottom - (vh - card.offsetHeight - 12),
    hiddenAbove = card.offsetHeight + 12 - top;
  const small = bottom - top < vh * 0.4;
  if (small ? hiddenBelow > 0 && hiddenAbove < hiddenBelow : top > vh * 0.45) {
    card.style.top = "max(12px, env(safe-area-inset-top))";
    card.style.bottom = "auto";
  } else {
    card.style.top = "auto";
    card.style.bottom = "calc(12px + env(safe-area-inset-bottom))";
  }
}

// Moves the page so the thing pointed at sits between the top bar and the tour card.
function bringAboveCard({ top, bottom }) {
  const from = $(".topbar").offsetHeight,
    to = window.innerHeight - tourEl.querySelector(".tour-card").offsetHeight - 24;
  const middle = (top + bottom) / 2 - (from + to) / 2,
    justClear = bottom - to; // on a small screen, touching the card is as good as it gets
  window.scrollBy({ top: Math.max(middle, justClear), behavior: "instant" });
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
    if (step.inView) bringAboveCard(r);
    // Tall things: bring their top into view under the top bar, with the tour card below.
    else if (r.height > window.innerHeight * 0.4) {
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
  closeSettingsGroups(); // the tour opens one
  $("#toolbarSwitches").closest(".set-part").open = false;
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
