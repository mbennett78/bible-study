// Confetti, and the friendly animal on the Home page.
import {
  THEME_LOOKS,
  classicFlourish,
  edgeVines,
  fishFlourish,
  fishStrip,
  friend,
  headerScene,
} from "../art/art.js";
import { $, pick } from "../core/dom.js";
import { store } from "../core/store.js";
import { dropConfetti } from "../games/confetti.js";
import { shownLook } from "./appearance.js";
import { buddy } from "./buddy-visits.js";
import { renderHome } from "./home.js";
import { isStill, pictureMode, wantsCalm } from "./looks.js";
import { renderPassageArt } from "./reader.js";
import { storyReady } from "./story-pages.js";

/* ---------- Celebrations ---------- */
// Lively pictures get confetti. Still pictures and the Classic look get a quiet gold check instead.
export function celebrate(size = "big") {
  if (wantsCalm() || isStill() || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    quietCheck();
    return;
  }
  dropConfetti(
    $("#confetti"),
    ["#46604f", "#c8a55a", "#c9826b", "#9cc0a8", "#f4f1e8"],
    size === "small" ? 50 : 120,
  );
}

// A simple check mark, for people who have turned the animations off. `host` is the open window, if there is
// one, because nothing outside it can be seen.
export function quietCheck(host = document.body) {
  const el = Object.assign(document.createElement("div"), { className: "quiet-check", textContent: "✓" });
  host.append(el);
  setTimeout(() => el.remove(), 1400);
}

/* ---------- Friendly lamb (Animated style) ---------- */
let mascotTimer;
export let friendWhich = "lamb";

// Shows or hides the friendly animal in the corner, to match the look and settings.
export function updateMascot() {
  $("#mascot").hidden =
    store.get("style") !== "animated" ||
    pictureMode() !== "full" ||
    (store.get("show") || {}).mascot === false;
  buddy.place(); // keeps the study buddy away from the corner friend
  if (store.get("last")) {
    renderPassageArt(store.get("last").book, store.get("last").chapter);
    storyReady();
  }
  $("#friendSlot").innerHTML = friend(friendWhich);
  $("#flourish").innerHTML =
    isStill() || THEME_LOOKS.includes(store.get("style")) ? classicFlourish() : fishFlourish();
  $("#studyScene").innerHTML = headerScene(shownLook());
  $("#vines").innerHTML = edgeVines();
  document.querySelectorAll(".art-slot").forEach((el) => {
    el.innerHTML = el.dataset.art === "scene" ? headerScene(shownLook()) : fishStrip(store.get("style"));
  });
  if (!$("#view-home").hidden) renderHome();
}

// The lamb and donkey only talk when tapped, or to answer something just tapped (like "nothing to print yet").
export function mascotSay(text) {
  if (store.get("style") !== "animated" || !text) return;
  $("#mascotSay").textContent = text;
  clearTimeout(mascotTimer);
  mascotTimer = setTimeout(() => {
    $("#mascotSay").textContent = "";
  }, 6000);
}

// Switches between the lamb and the donkey.
export const setFriendWhich = (value) => {
  friendWhich = value;
};

// Tapping the animal gets a cheerful line.
export function initCelebrations() {
  $("#mascot").addEventListener("click", () =>
    mascotSay(
      friendWhich === "donkey"
        ? pick([
            "Hee-haw! Keep going!",
            "Jesus rode a donkey into Jerusalem (John 12:14).",
            "Slow and steady wins the race.",
          ])
        : pick([
            "Baa! You're doing great.",
            "Sheep know their shepherd's voice (John 10:4).",
            "Tap the trivia card when you finish a chapter!",
          ]),
    ),
  );
}
