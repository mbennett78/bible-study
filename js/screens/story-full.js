// A kids' story in full screen, with zoom. The story itself moves into the window and back, so its
// buttons, words and pages work the same in both places (js/screens/story-pages.js). Zoom with two
// fingers, a mouse wheel, a trackpad or the − and + buttons, and drag to look around.
import { $ } from "../core/dom.js";
import { storiesButton } from "./story-list.js";

const MOST = 3; // past this the paintings turn blurry
const PICTURE = "#passageArt > :is(.picture-book, .moving-story, svg.storybook)";
const EXPAND = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>`;

// For the corner of the story's picture on the page.
export const fullButton = `<div class="story-corner"><button type="button" class="story-expand" data-story-full aria-label="Full screen">${EXPAND}<span>Full screen</span></button>${storiesButton}</div>`;

let sheet = null;
let gap = null; // keeps the story's place on the page while it is away
let whenClosed = () => {};
let zoom = 1;
let [panX, panY] = [0, 0];

export const isFull = () => Boolean(sheet?.open);
export const closeFull = () => isFull() && sheet.close();

// Shows the zoom, never letting the picture be dragged off the screen.
function show() {
  const el = $(PICTURE);
  if (!el) return;
  const [w, h] = [el.offsetWidth || el.clientWidth, el.offsetHeight || el.clientHeight];
  const [farX, farY] = [(w * (zoom - 1)) / 2, (h * (zoom - 1)) / 2];
  panX = Math.max(-farX, Math.min(farX, panX));
  panY = Math.max(-farY, Math.min(farY, panY));
  el.style.transform = zoom > 1 ? `translate(${panX}px, ${panY}px) scale(${zoom})` : "";
  sheet.classList.toggle("zoomed", zoom > 1);
  $("[data-zoom=out]").disabled = zoom <= 1;
  $("[data-zoom=in]").disabled = zoom >= MOST;
}

// Zooms to `to`, keeping the spot at (x, y) under the finger or the mouse.
function zoomTo(to, x, y) {
  const el = $(PICTURE);
  if (!el) return;
  to = Math.max(1, Math.min(MOST, to));
  const r = el.getBoundingClientRect();
  const [fromX, fromY] = [
    (x ?? innerWidth / 2) - r.left - r.width / 2,
    (y ?? innerHeight / 2) - r.top - r.height / 2,
  ];
  panX -= fromX * (to / zoom - 1);
  panY -= fromY * (to / zoom - 1);
  zoom = to;
  show();
}

// A new page or a new story starts with the whole picture.
export function wholePicture() {
  zoom = 1;
  if (isFull()) show();
}

function build() {
  sheet = document.createElement("dialog");
  sheet.className = "story-full";
  sheet.setAttribute("aria-label", "Story in full screen");
  sheet.innerHTML = `<div class="sf-tools"><button type="button" data-zoom="out" aria-label="Zoom out">−</button><button type="button" data-zoom="in" aria-label="Zoom in">+</button><button type="button" class="ws-close" data-full-close>✕ Close</button></div>`;
  document.body.append(sheet);
  sheet.addEventListener("close", putBack);
  sheet.addEventListener("click", (e) => {
    if (e.target.closest("[data-full-close]")) sheet.close();
    const step = e.target.closest("[data-zoom]")?.dataset.zoom;
    if (step) zoomTo(step === "in" ? zoom + 0.5 : zoom - 0.5);
  });
  sheet.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft")
      sheet.querySelector(`[data-turn="${e.key === "ArrowRight" ? 1 : -1}"]:not([hidden])`)?.click();
    if (e.key === "+" || e.key === "=") zoomTo(zoom + 0.5);
    if (e.key === "-") zoomTo(zoom - 0.5);
  });
  // A wheel or a trackpad. A trackpad's pinch arrives as a wheel with ctrlKey, in small steps.
  sheet.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      zoomTo(zoom * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002)), e.clientX, e.clientY);
    },
    { passive: false },
  );
  fingers();
  // Leaving the computer's own full screen (Escape) closes the story's window too.
  document.addEventListener(
    "fullscreenchange",
    () => !document.fullscreenElement && isFull() && sheet.close(),
  );
  window.addEventListener("resize", () => isFull() && show());
}

// One finger or the mouse drags a zoomed picture; two fingers zoom.
function fingers() {
  const down = new Map();
  let far = 0;
  let dragged = false;
  const spread = () => {
    const [a, b] = [...down.values()];
    return { far: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  };
  sheet.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a")) return;
    if (!down.size) dragged = false;
    down.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (down.size === 2) far = spread().far;
  });
  sheet.addEventListener("pointermove", (e) => {
    const last = down.get(e.pointerId);
    if (!last) return;
    const middle = down.size === 2 && spread();
    down.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (down.size === 1 && zoom === 1) return;
    if (Math.hypot(e.clientX - last.x, e.clientY - last.y) > 2 || middle) dragged = true;
    if (middle) {
      const now = spread();
      panX += now.x - middle.x;
      panY += now.y - middle.y;
      if (far) zoomTo((zoom * now.far) / far, now.x, now.y);
      far = now.far;
      return;
    }
    if (down.size > 1) return;
    panX += e.clientX - last.x;
    panY += e.clientY - last.y;
    show();
  });
  const up = (e) => down.delete(e.pointerId);
  ["pointerup", "pointercancel", "pointerleave"].forEach((t) => sheet.addEventListener(t, up));
  // The end of a drag isn't a tap on someone in the picture.
  sheet.addEventListener(
    "click",
    (e) => {
      if (dragged && !e.target.closest("button, a")) e.stopPropagation();
      dragged = false;
    },
    true,
  );
}

async function open() {
  if (isFull() || !$(PICTURE)) return;
  if (!sheet) build();
  // A computer gives the story its whole screen. A phone or an iPad fills the app instead: an iPhone
  // has no full screen for pages, and on an iPad a finger dragging down would leave it.
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !document.fullscreenElement)
    await document.documentElement.requestFullscreen?.().catch(() => {});
  const art = $("#passageArt");
  gap = document.createElement("div");
  gap.className = "story-gap pinned";
  gap.style.height = `${art.offsetHeight}px`;
  art.before(gap);
  sheet.append(art);
  sheet.showModal();
  sheet
    .querySelector(
      '[data-turn="1"]:not([hidden], :disabled), .story-on:not([hidden]) button, [data-full-close]',
    )
    ?.focus();
  wholePicture();
}

function putBack() {
  const art = $("#passageArt");
  const picture = $(PICTURE);
  if (picture) picture.style.transform = "";
  gap.replaceWith(art);
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  whenClosed();
  art.querySelector("[data-story-full]")?.focus({ preventScroll: true });
}

// `closed` runs when the story is back on the page.
export function initStoryFull(closed) {
  whenClosed = closed;
  document.addEventListener("click", (e) => e.target.closest?.("[data-story-full]") && open());
  // Two fingers, or a trackpad's pinch, on the picture on the page open it in full screen.
  document.addEventListener("touchstart", (e) => {
    if (e.touches.length === 2 && e.target.closest?.(PICTURE)) open();
  });
  document.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey || isFull() || !e.target.closest?.(PICTURE)) return;
      e.preventDefault();
      open();
    },
    { passive: false },
  );
}
