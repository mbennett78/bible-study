// Small extra motion in Lively pictures, and tap surprises in the kids' pictures.
import { flock } from "../art/art.js";
import { pictureMode } from "./looks.js";

/* ---------- Lively pictures: now and then, a little more ---------- */
// Something small is always moving; every half minute or so a flock of birds passes over the
// picture on screen, so the motion varies instead of running constantly at full strength.
function passingFlock() {
  if (
    pictureMode() !== "full" ||
    document.visibilityState !== "visible" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const sc = [...document.querySelectorAll("svg.scene")].find((el) => {
    const r = el.getBoundingClientRect();
    return r.width && r.bottom > 0 && r.top < innerHeight;
  });
  if (!sc || sc.querySelector(".m-flock")) return;
  // Indoor pictures mark their window as the sky, so birds fly past outside, never over the walls.
  (sc.querySelector(".scene-sky") || sc).insertAdjacentHTML(
    "beforeend",
    flock(18 + Math.round(Math.random() * 20)),
  );
  setTimeout(() => sc.querySelector(".m-flock")?.remove(), 9500);
}

/* ---------- Pictures rest when nobody can see them ---------- */
// Every kind of picture that can move. The same list is in styles/looks.css, "Resting pictures".
const MOVING_ART = ".scene, .fish-strip, .flourish, .corner-sprig, .moving-story, .picture-book, #vines";

// Pauses pictures that are scrolled out of sight or behind an open window, so the phone's effort
// goes to the Bible text. They carry on from the same spot when they're seen again.
//   1. Watch each picture: out of sight means it rests.
//   2. When the page changes, watch the pictures that were just drawn.
//   3. When a window opens on top, everything behind it rests.
function restUnseenPictures() {
  if (!window.IntersectionObserver) return; // very old browsers: pictures simply keep moving
  const inSight = new IntersectionObserver(
    (seen) => seen.forEach((s) => s.target.classList.toggle("resting", !s.isIntersecting)),
    { rootMargin: "60px" },
  );
  let watched = new Set(),
    waiting = false;
  const look = () => {
    waiting = false;
    const now = new Set(document.querySelectorAll(MOVING_ART));
    watched.forEach((el) => now.has(el) || inSight.unobserve(el));
    now.forEach((el) => watched.has(el) || inSight.observe(el));
    watched = now;
    document.documentElement.classList.toggle("covered", Boolean(document.querySelector("dialog:modal")));
  };
  const lookSoon = () => {
    if (waiting) return;
    waiting = true;
    setTimeout(look, 100); // once per burst of changes
  };
  new MutationObserver(lookSoon).observe(document.body, {
    childList: true,
    subtree: true,
    attributeFilter: ["open"],
  });
  look();
}

/* ---------- Kids' storybook: tap surprises ---------- */

// Starts the extra motion. Runs once, when the app starts.
const giveHop = (el) => {
  if (el.classList.contains("sb-hop")) return;
  el.classList.add("sb-hop");
  el.addEventListener("animationend", (e) => e.target === el && el.classList.remove("sb-hop"));
};

// Sad, frightening and prayerful pages stay calm: nobody hops there.
const SOLEMN =
  /_(sad|weak|grief|sorrow|solemn|chained|imprisoned|cross|prayer|weeping|mourning|grieving|worried|troubled|afraid|frightened|kneeling|praying|carrying|fierce|angry)/;

// In a picture book (js/art/picture-book.js), whoever is nearest the finger on the page that is
// showing gives the hop.
function hopInBook(book, x, y) {
  const page = [...book.querySelectorAll(".pb-page")].findLast((el) => {
    const look = getComputedStyle(el);
    return look.visibility !== "hidden" && look.opacity > 0.5;
  });
  if (!page || [...page.querySelectorAll("img")].some((img) => SOLEMN.test(img.getAttribute("src")))) return;
  let near = null,
    best = Infinity;
  page.querySelectorAll(".pb-look").forEach((el) => {
    const r = el.getBoundingClientRect();
    const far = Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2);
    if (far < r.height * 0.6 && far < best) [near, best] = [el, far];
  });
  if (near) giveHop(near);
  const box = book.getBoundingClientRect();
  const star = document.createElement("span");
  star.className = "pb-tapstar";
  const zoom = box.width / book.offsetWidth || 1; // zoomed in a story book (js/screens/story-book.js)
  star.style.cssText = `left:${(x - box.left) / zoom}px;top:${(y - box.top) / zoom}px`;
  book.append(star);
  setTimeout(() => star.remove(), 900);
}

export function initLively() {
  restUnseenPictures();
  (function flockLater() {
    setTimeout(
      () => {
        passingFlock();
        flockLater();
      },
      25000 + Math.random() * 25000,
    );
  })();

  // Tap someone or something in a story picture and it gives a little hop, with a twinkle where
  // you tapped. Only with Lively pictures and when motion is welcome; otherwise pictures stay still.
  document.addEventListener("click", (e) => {
    const svg = e.target.closest?.("svg.storybook"),
      book = e.target.closest?.(".picture-book");
    if (!(svg || book) || pictureMode() !== "full" || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    if (book) {
      hopInBook(book, e.clientX, e.clientY);
      return;
    }
    const root = svg.querySelector("g[clip-path]");
    if (!root) return;
    const vb = svg.viewBox.baseVal,
      box = svg.getBoundingClientRect();
    // The thing tapped: the outermost drawn group under the finger that is small enough to hop.
    let hop = null;
    for (let el = e.target; el && el !== root; el = el.parentNode) {
      if (el.tagName === "g") {
        const r = el.getBoundingClientRect();
        if (r.width < box.width * 0.45 && r.height < box.height * 0.8) hop = el;
      }
    }
    if (hop) giveHop(hop);
    // A twinkle where the finger landed (the picture is scaled to fill its box).
    const k = Math.max(box.width / vb.width, box.height / vb.height);
    const x = (e.clientX - box.left - (box.width - vb.width * k) / 2) / k,
      y = (e.clientY - box.top - (box.height - vb.height * k) / 2) / k;
    const star = document.createElementNS("http://www.w3.org/2000/svg", "path");
    star.setAttribute(
      "d",
      `M${x} ${y - 9} L ${x + 2.4} ${y - 2.4} L ${x + 9} ${y} L ${x + 2.4} ${y + 2.4} L ${x} ${y + 9} L ${x - 2.4} ${y + 2.4} L ${x - 9} ${y} L ${x - 2.4} ${y - 2.4} Z`,
    );
    star.setAttribute("fill", "#ffe680");
    star.setAttribute("stroke", "#3a2a1f");
    star.setAttribute("stroke-width", "1.2");
    star.setAttribute("class", "sb-tapstar");
    root.append(star);
    setTimeout(() => star.remove(), 900);
  });
}
