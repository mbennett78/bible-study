// Coming back after a break, and quiet updates that never interrupt.
import { $ } from "../core/dom.js";
import { reader } from "./read-aloud.js";
import { tourAt } from "./tour.js";

/* ---------- Coming back after a break ---------- */
// No "Welcome back" message on purpose: it got in the way. People stay right where they were, and
// Read opens their place. After 15 minutes away, a waiting update slips in. Never while reading aloud.
const AWAY_MS = 15 * 60 * 1000,
  ACTIVE_KEY = "bible-study:last-active";
let updateReady = false; // a new version is installed and waiting for a quiet moment (see Updates, below)
let lastActive = Number(localStorage.getItem(ACTIVE_KEY)) || 0;
function markActive() {
  const now = Date.now();
  if (now - lastActive < 15000) return;
  lastActive = now;
  try {
    localStorage.setItem(ACTIVE_KEY, String(now));
  } catch {
    /* private mode */
  }
}

export function cameBack() {
  const away = Date.now() - lastActive;
  const writing = document.activeElement?.matches?.("input, textarea, select, [contenteditable]");
  if (
    !lastActive ||
    away < AWAY_MS ||
    reader.playing ||
    tourAt >= 0 ||
    !$("#gate").hidden ||
    document.querySelector("dialog[open]") ||
    writing
  ) {
    markActive();
    return;
  }
  // A new version is waiting and nobody is in the middle of anything: switch to it now. The
  // reloaded app opens on Home with "Pick up where you left off", just as a fresh open would.
  if (updateReady) {
    updateReady = false;
    location.reload();
    return;
  }
  markActive();
}

export const setUpdateReady = (value) => {
  updateReady = value;
};

// Sets up this part of the page when the app opens. app.js calls these in order.
export function initUpdates() {
  ["pointerdown", "keydown", "touchstart", "wheel"].forEach((t) =>
    window.addEventListener(t, markActive, { passive: true }),
  );
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") cameBack();
    else if (!reader.playing) {
      lastActive = Date.now();
      try {
        localStorage.setItem(ACTIVE_KEY, String(lastActive));
      } catch {
        /* */
      }
    }
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) cameBack();
  });
  // The same check while the app sits open and untouched for 15 minutes.
  setInterval(() => {
    if (
      document.visibilityState === "visible" &&
      lastActive &&
      Date.now() - lastActive >= AWAY_MS &&
      !reader.playing
    )
      cameBack();
  }, 60000);
}
