// A kids' story book, in full screen: a cover, its pages with their words in a bubble, and The End.
// The picture above the Bible text opens here too, larger and by itself.
// Zoom with two fingers, a mouse wheel, a trackpad or the − and + buttons, and drag to look around.
import { storyBooks, storyChapter } from "../art/story-books.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { askAgain, isStill, openPage, showGentle, showPage } from "./story-picture.js";
import {
  changeLevel,
  readStory,
  readyStory,
  setStoryVoice,
  stopStory,
  storyLevel,
  storyVoice,
  whenReading,
} from "./story-voice.js";

const MOST = 3; // past this the paintings turn blurry
const POP = [
  { transform: "scale(.86)", opacity: 0 },
  { transform: "none", opacity: 1 },
]; // the bubble

let sheet = null;
let book = null;
let at = 0; // 0 is the cover, then the pages, and after the last page The End
let shown = ""; // the chapter whose picture is on the page
let coming = null; // the next chapter's pictures, made ready before the page turns to it: { key, art }
let leaving = false; // the full screen is ending because a book was closed
let aloud = false; // "Read it to me": every page is read as it opens
let zoom = 1;
let [panX, panY] = [0, 0];

const isOpen = () => Boolean(sheet?.open);
const picture = () => sheet.querySelector(".picture-book");

/* ---------- The pages ---------- */

// A chapter's pictures, not on the screen yet.
function artOf(key) {
  const made = document.createElement("template");
  made.innerHTML = storyChapter(key).svg;
  return made.content;
}

// Puts page `n`'s picture up. In the same chapter the page turns; another chapter is a new picture.
function draw(n) {
  const { key, page } = book.pages[n];
  if (shown === key) {
    showPage(picture(), page, "turn");
    return;
  }
  shown = key;
  $("#storyArt").replaceChildren(coming?.key === key ? coming.art : artOf(key));
  coming = null;
  if (openPage(picture()) >= 0) {
    showPage(picture(), page, "none");
    picture().querySelector(".pb-page.now + .pb-page")?.classList.add("next");
  }
  if (!isStill()) picture().animate({ opacity: [0, 1] }, 500);
}

// Asks for the next page's pictures early, so it opens whole on a slow connection too.
function readyNext() {
  const next = book.pages[at];
  if (!next) return;
  let art = $("#storyArt");
  if (next.key !== shown) {
    if (coming?.key !== next.key) coming = { key: next.key, art: artOf(next.key) };
    art = coming.art;
  }
  const page = [...art.querySelectorAll(".pb-page")].at(next.page);
  page?.querySelectorAll("img").forEach((img) => (new Image().src = img.getAttribute("src")));
}

// A speaker, with sound waves (on) and an ✕ (off). The styles show one or the other.
const speakerWith = (more) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.8L13 19V5L7.8 9.5z" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${more}</g></svg>`;
// A magnifying glass, for zoom, so it can't be taken for the sound.
const glass = (more) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>${more}</svg>`;
const WAVES = `<path class="sb-waves" d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2"/>`;
const SPEAKER = speakerWith(WAVES);
const ON_OFF = speakerWith(`${WAVES}<path class="sb-x" d="M16 9.2l5.6 5.6M21.6 9.2L16 14.8"/>`);

// Who reads: a woman with long hair, or a man with a beard.
const HEAD = `<circle cx="24" cy="23" r="12.5" fill="#f0c096"/>`;
const SMILE = `<circle cx="19.5" cy="22.5" r="1.8" fill="#3a2a12"/><circle cx="28.5" cy="22.5" r="1.8" fill="#3a2a12"/><path d="M20 28.2q4 3.6 8 0" fill="none" stroke="#9c3f2c" stroke-width="2" stroke-linecap="round"/>`;
const faceOf = (body) => `<svg class="sb-face" viewBox="0 0 48 48" aria-hidden="true">${body}</svg>`;
const FACES = {
  female: faceOf(
    `<path d="M24 5C12 5 7.5 14 8 25c.3 7-1.5 11-3 14 5 3 9 2 11 0h16c2 2 6 3 11 0-1.5-3-3.3-7-3-14C40.5 14 36 5 24 5z" fill="#6b3f22"/><path d="M12 47c1-8 6-10 12-10s11 2 12 10z" fill="#b5476b"/>${HEAD}<path d="M11.5 22C12 12 18 9.5 27 10c-3 5-8 8-15.5 12zM27 10c6 1 9 5 9.5 12-5-2-8-6-9.5-12z" fill="#6b3f22"/>${SMILE}`,
  ),
  male: faceOf(
    `<path d="M9 47c1-8 7-10 15-10s14 2 15 10z" fill="#2c6f7b"/>${HEAD}<path d="M11 21C10 11 16 6 24 6s14 5 13 15c-2-1-3-3-3.5-5-6 1.5-13 1.5-19 0-.5 2-1.5 4-3.5 5z" fill="#5a3b25"/><path d="M11.6 25c.4 9 6 13.5 12.4 13.5S36 34 36.4 25c-2 3-4 3-6 2.2-4-1.3-9-1.3-13 0-2 .8-3.800.8-5.800-2.2z" fill="#7a5236"/><path d="M19 28q5-2.5 10 0-1 4-5 4t-5-4z" fill="#f0c096"/>${SMILE}`,
  ),
};
const listenButton = (voice, name) =>
  `<button type="button" class="sb-listen" data-listen="${voice}">${FACES[voice]}${name}</button>`;

const coverWords = () =>
  `<h2>${esc(book.title)}</h2><p>Covering ${esc(book.place)}</p><button type="button" class="sb-main" data-turn="1">Open the book ›</button><p class="sb-who" id="storyWho">${SPEAKER}Read it to me</p><div class="sb-voices" role="group" aria-labelledby="storyWho">${listenButton("female", "Female")}${listenButton("male", "Male")}</div>`;
const endWords = () =>
  `<h2>The End</h2><p>${esc(book.title)}<br>${esc(book.place)}</p><button type="button" class="sb-main" data-stories>📖 All stories</button><button type="button" data-again>Read it again</button>`;

function show() {
  const last = book.pages.length;
  const [cover, end] = [at === 0, at > last];
  sheet.dataset.at = cover ? "cover" : end ? "end" : "page";
  draw(cover ? book.cover : Math.min(at, last) - 1);
  $("#storySide").innerHTML = cover ? coverWords() : end ? endWords() : "";
  const words = $("#storyWords");
  words.textContent = cover || end ? "" : book.pages[at - 1].words;
  if (!cover && !end && !isStill())
    words.animate(POP, { duration: 320, easing: "cubic-bezier(.3, 1.5, .5, 1)" });
  $("#storyPage").textContent = `Page ${Math.min(at, last)} of ${last}`;
  $("#storyQuote").hidden = !/“/.test(words.textContent);
  gentler();
  wholePicture();
  readyNext();
}

function goTo(to) {
  if (to < 0 || to > book.pages.length + 1) return;
  at = to;
  show();
  sound(aloud);
  // The button that was pressed may be gone: the keyboard goes on from the one that takes its place.
  if (!sheet.contains(document.activeElement) || !document.activeElement.offsetParent)
    [...sheet.querySelectorAll('.sb-main, .sb-turn [data-turn="1"]')].find((b) => b.offsetParent)?.focus();
}

/* ---------- Reading out loud ---------- */

// Reads the page that's open, and gets the next one ready.
function readPage(first = []) {
  const last = book.pages.length;
  if (at === 0) {
    stopStory();
    return;
  }
  readStory([...first, at > last ? "The End." : book.pages[at - 1].words]);
  if (at < last) readyStory(book.pages[at].words);
}

// The speaker button turns the sound on or off. On, it reads this page and every page after it.
function sound(on) {
  aloud = on;
  if (on) readPage();
  else stopStory();
  showSound();
}

// The speaker shows whether the sound is on, and the bars how loud it is.
function showSound() {
  const button = $("#storySpeak");
  button.classList.toggle("on", aloud);
  button.setAttribute("aria-pressed", aloud);
  const { now, most } = storyLevel();
  sheet.querySelector("[data-louder='-1']").disabled = now === 1;
  sheet.querySelector("[data-louder='1']").disabled = now === most && aloud;
  const bars = $("#storyBars");
  bars.innerHTML = Array.from({ length: most }, (_, i) => `<i class="${i < now ? "lit" : ""}"></i>`).join("");
  bars.setAttribute("aria-label", `Sound ${now} of ${most}`);
}

// The face in the corner shows who is reading. A tap changes to the other voice, which reads this page.
function showVoice() {
  const [now, other] = storyVoice() === "male" ? ["male", "female"] : ["female", "male"];
  const button = $("#storyVoice");
  button.innerHTML = FACES[now];
  button.dataset.voice = other;
  button.setAttribute("aria-label", `A ${now} voice reads. Change to the ${other} voice`);
}

function changeVoice(to) {
  setStoryVoice(to);
  showVoice();
}

// Quieter or louder. Asking for louder while the sound is off turns it on.
function louder(by) {
  changeLevel(by);
  if (by > 0 && !aloud) sound(true);
  else showSound();
}

// On a page with blood or death, a small button changes to a gentler picture.
function gentler() {
  showGentle(picture());
  const button = $("#storyGentle");
  button.hidden = sheet.dataset.at !== "page" || !picture().querySelector(".pb-page.now .pb-gentle");
  button.textContent = store.get("gentleStories") ? "Show the first picture" : "Show a gentler picture";
}

/* ---------- Zoom ---------- */

// Shows the zoom, never letting the picture be dragged off the screen.
function place() {
  const el = $("#storyArt");
  const [farX, farY] = [(el.offsetWidth * (zoom - 1)) / 2, (el.offsetHeight * (zoom - 1)) / 2];
  panX = Math.max(-farX, Math.min(farX, panX));
  panY = Math.max(-farY, Math.min(farY, panY));
  el.style.transform = zoom > 1 ? `translate(${panX}px, ${panY}px) scale(${zoom})` : "";
  sheet.classList.toggle("zoomed", zoom > 1);
  sheet.querySelector("[data-zoom=out]").disabled = zoom <= 1;
  sheet.querySelector("[data-zoom=in]").disabled = zoom >= MOST;
}

// Zooms to `to`, keeping the spot at (x, y) under the finger or the mouse.
function zoomTo(to, x, y) {
  if (!/page|look/.test(sheet.dataset.at)) return;
  to = Math.max(1, Math.min(MOST, to));
  const r = $("#storyArt").getBoundingClientRect();
  const [fromX, fromY] = [
    (x ?? innerWidth / 2) - r.left - r.width / 2,
    (y ?? innerHeight / 2) - r.top - r.height / 2,
  ];
  panX -= fromX * (to / zoom - 1);
  panY -= fromY * (to / zoom - 1);
  zoom = to;
  place();
}

// Every page starts with the whole picture.
function wholePicture() {
  zoom = 1;
  place();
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
    place();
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

/* ---------- Opening and closing ---------- */

function taps(e) {
  const button = e.target.closest("button");
  if (!button) return;
  const { turn, zoom: step } = button.dataset;
  if (turn) {
    if (!at) aloud = false; // "Open the book": they read it themselves
    goTo(at + Number(turn));
  }
  if (button.id === "storySpeak") sound(!aloud);
  if (button.dataset.louder) louder(Number(button.dataset.louder));
  if (button.id === "storyVoice") {
    changeVoice(button.dataset.voice);
    sound(true);
  }
  if (button.dataset.listen) {
    changeVoice(button.dataset.listen);
    aloud = false;
    goTo(1);
    aloud = true;
    showSound();
    readPage([`${book.title}.`]);
  }
  if (step) zoomTo(step === "in" ? zoom + 0.5 : zoom - 0.5);
  if ("again" in button.dataset) goTo(1);
  if (button.id === "storyGentle") {
    store.set("gentleStories", !store.get("gentleStories"));
    gentler();
  }
  if (button.matches(".ws-close, [data-stories]")) sheet.close(); // the library is behind it
}

// A finger on a button is answered the moment it lifts, without waiting for the "click" a phone sends
// later: a busy page can hold that back or drop it, and Next, Back and Close must always work.
function answerFingers() {
  let pressed = null;
  sheet.addEventListener(
    "touchstart",
    (e) => (pressed = e.touches.length === 1 ? e.target.closest("button") : null),
    { passive: true },
  );
  sheet.addEventListener("touchcancel", () => (pressed = null));
  sheet.addEventListener("touchend", (e) => {
    const button = pressed;
    pressed = null;
    if (!button || button.disabled || e.touches.length) return;
    const { clientX: x, clientY: y } = e.changedTouches[0];
    const r = button.getBoundingClientRect();
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) return; // it slid off: they changed their mind
    e.preventDefault(); // no click follows, so nothing is pressed twice
    taps({ target: button });
  });
}

function keys(e) {
  if (book && e.key === "ArrowRight") goTo(at + 1);
  if (book && e.key === "ArrowLeft") goTo(at - 1);
  if (e.key === "+" || e.key === "=") zoomTo(zoom + 0.5);
  if (e.key === "-") zoomTo(zoom - 0.5);
}

function build() {
  sheet = document.createElement("dialog");
  sheet.className = "story-book";
  sheet.innerHTML = `<div class="sb-top"><p id="storyName"></p><button type="button" id="storyVoice"></button><button type="button" data-zoom="out" aria-label="Zoom out">${glass(`<path d="M7.5 10.5h6"/>`)}</button><button type="button" data-zoom="in" aria-label="Zoom in">${glass(`<path d="M7.5 10.5h6M10.5 7.5v6"/>`)}</button><button type="button" class="ws-close">✕ Close</button></div>
    <div class="sb-stage"><div class="sb-card"><div id="storyArt"></div><div class="sb-side" id="storySide"></div></div>
    <p class="sb-words" id="storyWords" aria-live="polite"></p>
    <div class="sb-turn"><button type="button" data-turn="-1">‹ Back</button><span class="sb-middle"><span class="sb-sound"><button type="button" data-louder="-1" aria-label="Quieter">${speakerWith(`<path d="M16.5 12h6"/>`)}</button><button type="button" class="sb-speak" id="storySpeak" aria-label="Read to me">${ON_OFF}</button><button type="button" data-louder="1" aria-label="Louder">${speakerWith(`<path d="M16.5 12h6M19.5 9v6"/>`)}</button></span><span class="sb-bars" id="storyBars" role="img"></span><span id="storyPage"></span></span><button type="button" data-turn="1">Next ›</button></div>
    <button type="button" class="sb-gentle" id="storyGentle" hidden></button>
    <p class="sb-quote" id="storyQuote" hidden>Bible quotes are from the <a href="https://berean.bible" target="_blank" rel="noopener">Berean Standard Bible</a>.</p></div>`;
  document.body.append(sheet);
  askAgain(sheet);
  sheet.addEventListener("click", taps);
  answerFingers();
  sheet.addEventListener("keydown", keys);
  whenReading(
    (on) => sheet.classList.toggle("reading", on),
    () => {
      aloud = false; // a phone call, or they left the app: one tap starts it again
      showSound();
    },
  );
  sheet.addEventListener("close", () => {
    aloud = false;
    stopStory();
    $("#storyArt").innerHTML = ""; // nothing keeps moving behind the Bible
    coming = null;
    shown = "";
    if (document.fullscreenElement) {
      leaving = true;
      document.exitFullscreen().catch(() => (leaving = false));
    }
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
  // Leaving the computer's own full screen (Escape) closes the book too. It takes a moment to end after
  // a book is closed, and by then another one may be open: that one stays.
  document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) return;
    if (!leaving && isOpen()) sheet.close();
    leaving = false;
  });
  window.addEventListener("resize", () => isOpen() && place());
}

// Opens a book by its id, the first chapter it covers ("JON.1").
export function openBook(id) {
  book = storyBooks().find((b) => b.id === id);
  if (!book) return;
  if (!sheet) build();
  sheet.setAttribute("aria-label", book.title);
  $("#storyName").textContent = book.title;
  at = 0;
  aloud = false;
  showSound();
  showVoice();
  sheet.showModal();
  show();
  sheet.querySelector(".sb-main").focus();
  // A computer gives the book its whole screen. A phone or an iPad fills the app instead: an iPhone
  // has no full screen for pages, and on an iPad a finger dragging down would leave it.
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !document.fullscreenElement)
    document.documentElement.requestFullscreen?.().catch(() => {});
}

// Opens one picture by itself: page `page` of the story of chapter `key` ("JON.1"). The Bible page
// stays where it was behind it.
export function openPicture(key, page) {
  if (!sheet) build();
  book = null;
  sheet.setAttribute("aria-label", "The picture, larger");
  sheet.dataset.at = "look";
  shown = key;
  $("#storyArt").innerHTML = storyChapter(key).svg;
  showPage(picture(), page, "none");
  showGentle(picture());
  sheet.showModal();
  wholePicture();
}
