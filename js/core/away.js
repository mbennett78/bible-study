// Notices when nobody has used the app for a while. Tapping, scrolling, typing or talking to
// the microphone starts the clock again. A chapter being read aloud counts as use too.
export const UPDATE_AFTER = 15 * 60e3; // quiet long enough for a waiting update to slip in
export const HOME_AFTER = 60 * 60e3; // quiet long enough to go back to Home

// inUse(): true while the app is busy for someone who isn't touching it.
// onQuiet(): asked again each minute from 15 minutes on. onHome(): once for each quiet hour.
export function watchAway({ inUse, onQuiet, onHome }) {
  let last = Date.now();
  const used = () => {
    last = Date.now();
  };
  const look = () => {
    if (inUse()) {
      used();
      return;
    }
    const quiet = Date.now() - last;
    if (quiet >= HOME_AFTER) {
      used();
      onHome();
    } else if (quiet >= UPDATE_AFTER) onQuiet();
  };
  // "input" is there for the microphone, which fills in words without a key or a tap.
  ["pointerdown", "touchstart", "wheel", "keydown", "input"].forEach((t) =>
    window.addEventListener(t, used, { passive: true, capture: true }),
  );
  // Phones stop timers while the app is put away, so look again the moment it's back on screen.
  const back = () => {
    look();
    used();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") back();
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) back();
  });
  setInterval(() => {
    if (inUse()) used();
    else if (document.visibilityState === "visible") look();
  }, 60e3);
}
