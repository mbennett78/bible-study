// Swiping a row in a list to the left, the way iPhone lists do.

// Calls `onSwipe` when a finger slides this element to the left. The row follows the finger a
// little, so it's clear something is there. Scrolling up and down is left alone, and a swipe never
// counts as a tap on what's under the finger. Pass the `moving` part if only some of it should slide.
export function onSwipeLeft(el, onSwipe, moving = el) {
  const FAR = 45; // how far a finger must go, in pixels
  let start = null,
    by = 0,
    swiped = false;
  el.style.touchAction = "pan-y";
  el.addEventListener("pointerdown", (e) => {
    swiped = false;
    by = 0;
    start =
      e.isPrimary && !e.target.closest("input, textarea, select") ? { x: e.clientX, y: e.clientY } : null;
  });
  el.addEventListener("pointermove", (e) => {
    if (!start) return;
    const x = e.clientX - start.x,
      y = e.clientY - start.y;
    // Mostly up and down: that's scrolling, not a swipe.
    if (Math.abs(y) > 12 && Math.abs(y) > Math.abs(x)) {
      start = null;
      moving.style.translate = "";
      return;
    }
    by = x;
    if (x < -8) moving.style.translate = `${Math.max(x, -FAR * 2)}px 0`;
  });
  // The finger lifted, or the browser took over to scroll.
  const end = (counts) => {
    if (!start) return;
    start = null;
    moving.style.translate = "";
    swiped = counts && by < -FAR;
    if (swiped) onSwipe();
  };
  el.addEventListener("pointerup", () => end(true));
  el.addEventListener("pointercancel", () => end(false));
  el.addEventListener("pointerleave", () => end(true));
  el.addEventListener(
    "click",
    (e) => {
      if (!swiped) return;
      swiped = false;
      e.preventDefault();
      e.stopPropagation();
    },
    true,
  );
}
