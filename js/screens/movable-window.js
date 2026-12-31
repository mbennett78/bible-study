// Lets someone move a window up the screen and leave it there, the way sheets move on an iPhone.
// It opens in its usual place, never goes lower than that, and starts there again next time.
//
//   Finger: drag up anywhere on the window. Once it reaches the top, the same drag scrolls the words.
//           Pull down from the top of the words to bring it back.
//   Mouse:  drag the window by its title or picture.
//   Tap:    the small bar at the top (the handle) sends it to the top, and back again.
//
// The page behind never moves: while the window is open, a swipe or a wheel turn that the window has no
// use for is stopped. (Hiding the page's own scrolling in the styles instead would let its words jump
// when something above them finishes loading.) Call the function this returns each time it opens.

const START = 4; // pixels a finger goes before it counts as a drag, not a tap
const NEAR = 10; // pixels from the top, or from its usual place, that count as there
const FLICK = 0.5; // pixels per millisecond that count as a flick
const GLIDE = 260; // milliseconds; the same as the glide in styles/games.css

// `grips` is what a mouse can drag. `still` says whether to skip the glide.
export function makeMovable(win, { handle, grips, still = () => false }) {
  let drag = null; // the drag going on now
  let dragged = false; // did the last press move the window? Then it wasn't a tap.
  let screen = innerHeight;
  let gliding = 0;

  const moved = () => win.classList.contains("is-moved");
  const topNow = () => win.getBoundingClientRect().top;

  // Puts the window's top edge this far down the screen. The styles keep it below the clock.
  const put = (y) => {
    win.style.setProperty("--put", `${y}px`);
    win.classList.add("is-moved");
  };
  // Back to where the window opens by itself.
  const putBack = () => {
    win.classList.remove("is-moved");
    win.style.removeProperty("--put");
  };
  // The highest and lowest places it may go: just under the clock, and where it opens. Both are
  // measured by trying them, before the screen is drawn, so nothing is seen to move.
  function limits() {
    const at = moved() ? topNow() : null,
      scrolled = win.scrollTop;
    putBack();
    const home = topNow();
    put(0);
    const highest = Math.min(topNow(), home);
    if (at === null) putBack();
    else put(at);
    win.scrollTop = scrolled;
    return { home, highest };
  }
  const nameHandle = (isUp) =>
    handle.setAttribute("aria-label", isUp ? "Move back down" : "Move to the top of the screen");

  // Leaves the window where it was let go, or back in its usual place if it's nearly there.
  function settle(y, { home, highest }) {
    if (y >= home - NEAR) putBack();
    else put(y <= highest + NEAR ? highest : y);
    nameHandle(moved() && y <= highest + NEAR);
  }
  // Slides the window to a place.
  function glideTo(y, edges) {
    clearTimeout(gliding);
    if (still()) return settle(y, edges);
    put(topNow());
    win.getBoundingClientRect(); // start the slide from here
    win.classList.add("is-gliding");
    put(y);
    gliding = setTimeout(() => {
      stopGlide();
      settle(y, edges);
    }, GLIDE);
  }
  function stopGlide() {
    clearTimeout(gliding);
    win.classList.remove("is-gliding");
  }

  function begin(x, y, onGrip) {
    stopGlide();
    dragged = false;
    drag = { x, y, onGrip, on: false, edges: limits(), top: topNow(), scrolled: win.scrollTop, trail: [] };
  }
  // Follows the finger or mouse. True when the window is what's moving, false for ordinary scrolling.
  function follow(x, y, time) {
    if (!drag) return false;
    const by = y - drag.y;
    if (!drag.on) {
      if (Math.max(Math.abs(by), Math.abs(x - drag.x)) < START) return false;
      const { home, highest } = drag.edges;
      const canMove =
        by < 0 ? drag.top > highest + 1 : drag.top < home - 1 && (drag.onGrip || win.scrollTop <= 0);
      if (Math.abs(x - drag.x) > Math.abs(by) || !canMove) {
        drag = null;
        return false;
      }
      drag.on = dragged = true;
    }
    const want = drag.top + by;
    const top = Math.min(Math.max(want, drag.edges.highest), drag.edges.home);
    put(top);
    // Past the top, the rest of the same drag scrolls the words.
    win.scrollTop = drag.scrolled + Math.max(0, top - want);
    drag.trail = [...drag.trail.filter((t) => time - t.time < 100), { y, time }];
    return true;
  }
  // Let go: stay here, or finish the trip after a quick flick.
  function end() {
    if (drag?.on) {
      const first = drag.trail[0],
        last = drag.trail.at(-1);
      const speed = (last.y - first.y) / Math.max(1, last.time - first.time);
      const { home, highest } = drag.edges;
      if (Math.abs(speed) > FLICK) glideTo(speed < 0 ? highest : home, drag.edges);
      else settle(topNow(), drag.edges);
    }
    drag = null;
  }

  // Fingers, anywhere on the window. Two fingers are left alone, for zooming in.
  const onGrip = (e) => grips.some((g) => g.contains(e.target));
  win.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length > 1) end();
      else begin(e.touches[0].clientX, e.touches[0].clientY, onGrip(e));
    },
    { passive: true },
  );
  win.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length > 1) return;
      const t = e.touches[0];
      if (follow(t.clientX, t.clientY, e.timeStamp) && e.cancelable) e.preventDefault();
    },
    { passive: false },
  );
  win.addEventListener("touchend", end);
  win.addEventListener("touchcancel", end);

  // A mouse, by the title or picture.
  win.addEventListener("pointerdown", (e) => {
    dragged = false;
    if (e.pointerType !== "mouse" || e.button || !onGrip(e)) return;
    e.preventDefault(); // don't select the title's words
    begin(e.clientX, e.clientY, true);
    const move = (m) => follow(m.clientX, m.clientY, m.timeStamp);
    const stop = () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", stop);
      removeEventListener("pointercancel", stop);
      end();
    };
    addEventListener("pointermove", move);
    addEventListener("pointerup", stop);
    addEventListener("pointercancel", stop);
  });

  // Letting go over a button at the end of a drag doesn't press it.
  win.addEventListener(
    "click",
    (e) => {
      if (!dragged || !e.detail) return; // a key press has no detail, and always counts
      dragged = false;
      e.preventDefault();
      e.stopPropagation();
    },
    true,
  );
  handle.addEventListener("click", () => {
    const edges = limits();
    glideTo(moved() && topNow() <= edges.highest + NEAR ? edges.home : edges.highest, edges);
  });

  // Turning or folding the device keeps the window about as far up the new screen.
  addEventListener("resize", () => {
    if (win.open && moved()) {
      stopGlide();
      drag = null;
      const y = (topNow() * innerHeight) / screen;
      const edges = limits();
      settle(Math.max(y, edges.highest), edges);
    }
    screen = innerHeight;
  });
  win.addEventListener("close", () => {
    stopGlide();
    drag = null;
    putBack();
    nameHandle(false);
  });
  nameHandle(false);

  // The page behind: these listen only while the window is open, so ordinary reading stays quick.
  let from = { clientX: 0, clientY: 0 }; // where the finger went down
  const onPage = ({ clientX: x, clientY: y }) => {
    const r = win.getBoundingClientRect();
    return x < r.left || x > r.right || y < r.top || y > r.bottom;
  };
  // Can the words in the window scroll this way? (More than 0 is toward the end.)
  const canScroll = (way) =>
    way > 0 ? win.scrollTop + win.clientHeight < win.scrollHeight - 1 : win.scrollTop > 0;
  // A window opened on top of this one looks after itself.
  const elsewhere = (e) => (e.target.closest?.("dialog") ?? win) !== win;
  const touched = (e) => (from = e.touches[0]);
  const swiped = (e) => {
    if (e.touches.length > 1 || elsewhere(e) || !e.cancelable) return;
    const by = e.touches[0].clientY - from.clientY;
    if (Math.abs(by) >= START && (onPage(from) || !canScroll(-by))) e.preventDefault();
  };
  const wheeled = (e) => {
    if (!e.ctrlKey && !elsewhere(e) && (onPage(e) || !canScroll(e.deltaY))) e.preventDefault();
  };
  const listening = [
    ["touchstart", touched, { passive: true, capture: true }],
    ["touchmove", swiped, { passive: false }],
    ["wheel", wheeled, { passive: false }],
  ];
  win.addEventListener("close", () => listening.forEach((l) => document.removeEventListener(...l)));
  return () => listening.forEach((l) => document.addEventListener(...l));
}
