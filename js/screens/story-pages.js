// The kids' storybooks that turn page by page (turningBook in js/art/picture-book.js). Each page has
// its own few verses: Next turns the picture and brings those verses up under it, and scrolling
// through the text turns the pages too.
import { nextStory } from "../art/art.js";
import { BOOK_BY_ID, BOOKS } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { pictureMode } from "./looks.js";
import { setMargin } from "./drawers.js";
import { setLastY } from "./navigation.js";
import { artBeside, holdLine } from "./place.js";
import { openChapter } from "./reader.js";
import { foldForStory } from "./resources.js";
import { initStoryList, storiesButton } from "./story-list.js";
import { closeFull, initStoryFull, isFull, wholePicture } from "./story-full.js";
import { markNum, verseMarkEls, verseTextNodes } from "./verse-tools.js";

const book = () => $("#passageArt:not([hidden]) .turning");
const pagesOf = (el) => [...el.querySelectorAll(".pb-page")];
const isStill = () => pictureMode() !== "full" || matchMedia("(prefers-reduced-motion: reduce)").matches;
// On a short screen the story scrolls away with the page (styles/picture-book.css).
const stays = () => getComputedStyle($("#passageArt")).position === "sticky";
const POP = [
  { transform: "scale(.86)", opacity: 0 },
  { transform: "none", opacity: 1 },
]; // the bubble
let holding = 0; // until when a tapped page stays, while the text is still moving to it
let settling = 0;

// The chapter after this one in the Bible, whether or not it has a story.
function nextChapter(book, chapter) {
  if (chapter < BOOK_BY_ID[book].chapters) return { book, chapter: chapter + 1 };
  const after = BOOKS[BOOKS.findIndex(({ id }) => id === book) + 1];
  return after && { book: after.id, chapter: 1 };
}

// Two ways on, side by side, each naming where it goes: the next story, or the next chapter of the Bible.
const onButton = (what, name, to) =>
  to
    ? `<button type="button" class="story-${what}" data-${what}="${to.book}.${to.chapter}">${name} ›<small>${esc(BOOK_BY_ID[to.book].name)} ${to.chapter}</small></button>`
    : "";
const onButtons = (book, chapter) =>
  `${onButton("story", "Next story", nextStory(book, chapter))}${onButton("chapter", "Next chapter", nextChapter(book, chapter))}`;

// Under a chapter with one picture. The list of stories is here too, where the picture has no corner for it.
export const waysOn = (book, chapter) =>
  `<div class="story-turn"><div class="story-on">${onButtons(book, chapter)}</div>${storiesButton}</div>`;

// The line of words and the buttons, for under the picture. The last page has the ways on.
export const turnButtons = (
  words,
  book,
  chapter,
) => `<p class="passage-caption story-words" aria-live="polite">${esc(words)}</p>
  <div class="story-turn"><button type="button" data-turn="-1" disabled>‹ Back</button><span class="story-page"></span><button type="button" data-turn="1">Next ›</button><div class="story-on" hidden>${onButtons(book, chapter)}</div></div>
  <button type="button" class="story-gentle" data-gentle hidden></button>`;

// Opens page `to`, turning the old page over like paper.
function turnTo(el, to) {
  const pages = pagesOf(el);
  const at = pages.findIndex((p) => p.classList.contains("now"));
  if (to < 0 || to >= pages.length || to === at) return;
  pages.forEach((p) => p.classList.remove("over", "back", "next"));
  pages[at].classList.remove("now");
  pages[to].classList.add("now");
  if (!isStill()) {
    const sheet = pages[to > at ? at : to]; // going back, the earlier page folds in again
    sheet.classList.add(to > at ? "over" : "back");
    sheet.addEventListener(
      "animationend",
      (e) => e.target === sheet && sheet.classList.remove("over", "back"),
    );
  }
  label(el);
  wholePicture();
  if (!isStill()) $(".story-words").animate(POP, { duration: 320, easing: "cubic-bezier(.3, 1.5, .5, 1)" });
}

// The words, the page number, the buttons, and the page after this one kept ready.
function label(el) {
  const pages = pagesOf(el);
  const at = pages.findIndex((p) => p.classList.contains("now"));
  pages[at + 1]?.classList.add("next");
  $(".story-words").textContent = pages[at].dataset.words;
  $(".story-page").textContent = `${at + 1} of ${pages.length}`;
  $('.story-turn [data-turn="-1"]').disabled = at === 0;
  const last = at === pages.length - 1;
  $('.story-turn [data-turn="1"]').hidden = last;
  $(".story-on").hidden = !last;
  gentler(el, pages[at]);
  fadeOthers(pages[at]);
}

// On a page with blood or death, a small button changes to a gentler picture. The choice stays.
function gentler(el, page) {
  const on = store.get("gentleStories");
  const button = $(".story-gentle");
  el.classList.toggle("gentler", on);
  button.hidden = !page.querySelector(".pb-gentle");
  button.textContent = on ? "Show the first picture" : "Show a gentler picture";
}

// The verses of the other pages turn softer, still easy to read, so a child sees which ones go
// with the picture.
function fadeOthers(page) {
  if (!window.Highlight || !CSS.highlights) return;
  const [from, to] = [Number(page.dataset.from), Number(page.dataset.to)];
  const rest = new Highlight();
  for (const [verse, nodes] of verseTextNodes($("#reader")))
    if (verse < from || verse > to)
      nodes.forEach((n) => {
        const range = new Range();
        range.selectNodeContents(n);
        rest.add(range);
      });
  CSS.highlights.set("story-rest", rest);
}

// Where the story scrolls away, Next keeps it in view instead of going down to the verses.
function showStory() {
  const gap =
    $("#passageArt").getBoundingClientRect().top - Math.max(0, $(".topbar").getBoundingClientRect().bottom);
  if (Math.abs(gap) > 4) window.scrollBy({ top: gap, behavior: isStill() ? "auto" : "smooth" });
}

// A story opens with its picture, words, buttons and verses in view, right under the top bar. The
// study buttons are just above it.
export function openAtStory() {
  const art = $("#passageArt.pinned:not([hidden])");
  if (isFull() || !art || !verseMarkEls().length || pictureMode() === "none" || window.scrollY > 4) return;
  if (document.body.classList.contains("split-on")) return;
  window.scrollBy(
    0,
    art.getBoundingClientRect().top - Math.max(0, $(".topbar").getBoundingClientRect().bottom),
  );
  setLastY(window.scrollY); // the app moved the page, not the reader: keep the menus showing
}

// Someone came back to a verse: open its page.
export function storyAtVerse(verse) {
  const el = book();
  if (!el) return;
  holding = Date.now() + 1200;
  turnTo(el, pageFor(el, verse));
}

// How far the page can move before a picture beside the text is pushed up by the end of the chapter.
function roomLeft() {
  if (!artBeside()) return Infinity;
  return $(".story-row").getBoundingClientRect().bottom - holdLine() - $("#passageArt").offsetHeight;
}

function goTo(el, to) {
  turnTo(el, to);
  if (isFull()) return; // the page catches up when the story closes
  bringVerses(el, to);
}

// Moves the text to the verses of page `to`.
function bringVerses(el, to) {
  holding = Date.now() + 1200;
  const from = Number(pagesOf(el)[to]?.dataset.from);
  const mark = from && verseMarkEls().find((m) => markNum(m) === from);
  if (stays() && !mark) return;
  // The menus slide in and out while the page moves, so look again until it has settled.
  const move = (looks) => {
    holding = Date.now() + 1200;
    clearTimeout(settling);
    if (looks) settling = setTimeout(move, 700, looks - 1);
    if (!stays()) return showStory();
    const gap = Math.min(
      to ? mark.getBoundingClientRect().top - holdLine() - 10 : -window.scrollY,
      roomLeft(),
    );
    if (Math.abs(gap) > 4) window.scrollBy({ top: gap, behavior: isStill() ? "auto" : "smooth" });
  };
  move(2);
}

const pageFor = (el, verse) => pagesOf(el).findIndex((p) => verse >= p.dataset.from && verse <= p.dataset.to);

// The page for the first verse showing under the picture.
function follow() {
  const el = book();
  if (!el || isFull() || Date.now() < holding || !stays()) return;
  const line = holdLine();
  const mark = verseMarkEls().findLast((m) => m.getBoundingClientRect().top < line + 56);
  const verse = (mark && markNum(mark)) || 1;
  const pages = pagesOf(el);
  // Beside the text, the last verses never reach the top: the end of the chapter opens the last page.
  const ended = roomLeft() < 4;
  const to = ended ? pages.length - 1 : pageFor(el, verse);
  // Where one verse has several pages, the open one stays.
  const open = pages.find((p) => p.classList.contains("now"));
  if (open?.dataset.from !== pages[to]?.dataset.from) turnTo(el, to);
}

// On a wide screen a story puts My Bible and Reference & Resources away, so the picture is large and
// the Bible fits beside it. They come back as they were with the next chapter that has no story.
const wide = matchMedia("(orientation: landscape) and (min-width: 1000px) and (min-height: 560.02px)");
let madeRoom = false;
export const storyHasRoom = () => madeRoom;
function makeRoom() {
  const room = wide.matches && Boolean($("#passageArt.pinned:not([hidden])"));
  if (room === madeRoom) return;
  madeRoom = room;
  foldForStory(room);
  if (room) setMargin(false, { save: false });
  else if (store.get("margin") && window.innerWidth >= 1000) setMargin(true);
}

// A new chapter's text is on the page.
export function storyReady() {
  makeRoom();
  CSS.highlights?.delete("story-rest");
  const el = book();
  if (el) label(el);
}

// Back from full screen: the text comes to the page the story is on.
function backOnPage() {
  const el = book();
  const at = el ? pagesOf(el).findIndex((p) => p.classList.contains("now")) : 0;
  if (at > 0) {
    bringVerses(el, at);
    return;
  }
  window.scrollTo(0, 0);
  openAtStory();
}

// The website sometimes misses a picture for a moment, and then someone would be missing from the
// story. So a picture that didn't load is asked for again, up to three times.
function tryAgain(e) {
  const picture = e.target;
  const tries = Number(picture.dataset.tries || 0);
  if (picture.tagName !== "IMG" || tries >= 3) return;
  picture.dataset.tries = tries + 1;
  setTimeout(() => (picture.src = picture.getAttribute("src")), 1500 * (tries + 1));
}

export function initStoryPages() {
  initStoryFull(backOnPage);
  initStoryList();
  // Marking a word or a verse rewrites the text, so the pale verses are worked out again.
  let fading = 0;
  new MutationObserver(() => {
    if (!book()) return;
    cancelAnimationFrame(fading);
    fading = requestAnimationFrame(() => {
      const page = book()?.querySelector(".pb-page.now");
      if (page) fadeOthers(page);
    });
  }).observe($("#reader"), { childList: true, subtree: true });
  // "error" doesn't bubble, so it's caught on the way down.
  $("#passageArt").addEventListener("error", tryAgain, true);
  wide.addEventListener("change", makeRoom);
  document.addEventListener("click", (e) => {
    const more = e.target.closest?.("[data-story]");
    if (more) {
      const [id, chapter] = more.dataset.story.split(".");
      openChapter(id, Number(chapter)).then(() => (isFull() ? wholePicture() : showStory()));
      return;
    }
    const on = e.target.closest?.("[data-chapter]")?.dataset.chapter;
    if (on && e.target.closest(".story-on")) {
      closeFull(); // reading on, so the Bible text is wanted
      const [id, chapter] = on.split(".");
      openChapter(id, Number(chapter));
      return;
    }
    const turn = e.target.closest?.("[data-turn]");
    const el = turn && book();
    if (e.target.closest?.("[data-gentle]")) {
      store.set("gentleStories", !store.get("gentleStories"));
      label(book());
    }
    if (el) goTo(el, pagesOf(el).findIndex((p) => p.classList.contains("now")) + Number(turn.dataset.turn));
  });
  let waiting = 0;
  window.addEventListener(
    "scroll",
    () => {
      waiting ||= requestAnimationFrame(() => {
        waiting = 0;
        follow();
      });
    },
    { passive: true },
  );
}
