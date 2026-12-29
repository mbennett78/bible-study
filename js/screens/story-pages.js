// The kids' pictures above the Bible text. Each one belongs to its own few verses, and changes by
// itself when the reader gets to them. The same pictures with their words, as little books to page
// through, are in the story library (js/screens/story-list.js).
import { $ } from "../core/dom.js";
import { store } from "../core/store.js";
import { pictureMode } from "./looks.js";
import { setMargin } from "./drawers.js";
import { setLastY } from "./navigation.js";
import { artBeside, holdLine } from "./place.js";
import { foldForStory } from "./resources.js";
import { initStoryList } from "./story-list.js";
import { openPicture } from "./story-book.js";
import { askAgain, openPage, pagesOf, showGentle, showPage } from "./story-picture.js";
import { markNum, verseMarkEls } from "./verse-tools.js";

const story = () => $("#passageArt:not([hidden]) .turning");
// In the corner of the picture. It opens the same picture on the whole screen (js/screens/story-book.js).
export const enlargeButton = `<div class="story-corner"><button type="button" class="story-expand" aria-label="Make the picture larger"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button></div>`;

// On a short screen the story scrolls away with the page (styles/picture-book.css).
const stays = () => getComputedStyle($("#passageArt")).position === "sticky";
const pageFor = (el, verse) => pagesOf(el).findIndex((p) => verse >= p.dataset.from && verse <= p.dataset.to);

// A story opens with its picture and verses in view, right under the top bar. The study buttons are
// just above it.
export function openAtStory() {
  const art = $("#passageArt.pinned:not([hidden])");
  if (!art || !verseMarkEls().length || pictureMode() === "none" || window.scrollY > 4) return;
  if (document.body.classList.contains("split-on")) return;
  window.scrollBy(
    0,
    art.getBoundingClientRect().top - Math.max(0, $(".topbar").getBoundingClientRect().bottom),
  );
  setLastY(window.scrollY); // the app moved the page, not the reader: keep the menus showing
}

// Someone came back to a verse: open its picture.
export function storyAtVerse(verse) {
  const el = story();
  if (el) showPage(el, pageFor(el, verse), "fade");
}

// Beside the text, the last verses never reach the top, so the end of the chapter opens the last one.
const atTheEnd = () =>
  artBeside() &&
  $(".story-row").getBoundingClientRect().bottom - holdLine() - $("#passageArt").offsetHeight < 4;

// The picture for the first verse showing under it, or beside it. Where one verse has several
// pictures, they follow one another while the reader moves through it.
function follow() {
  const el = story();
  if (!el || !stays()) return;
  const pages = pagesOf(el);
  if (atTheEnd()) {
    showPage(el, pages.length - 1, "fade");
    return;
  }
  const line = holdLine() + 56;
  const marks = verseMarkEls();
  const at = marks.findLastIndex((m) => m.getBoundingClientRect().top < line);
  const verse = at < 0 ? 1 : markNum(marks[at]) || 1;
  let to = pageFor(el, verse);
  const { from } = pages[to]?.dataset || {};
  const same = pages.filter((p) => p.dataset.from === from);
  if (same.length > 1 && at >= 0 && verse === Number(from)) {
    const top = marks[at].getBoundingClientRect().top;
    const end = (marks[at + 1] || $("#studyNotes")).getBoundingClientRect().top;
    const through = Math.min(0.99, (line - top) / Math.max(1, end - top));
    to = pages.indexOf(same[Math.floor(through * same.length)]);
  }
  showPage(el, to, "fade");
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
  const el = story();
  if (!el) return;
  showGentle(el);
  pagesOf(el)[openPage(el) + 1]?.classList.add("next"); // kept ready
}

export function initStoryPages() {
  initStoryList();
  const art = $("#passageArt");
  askAgain(art);
  art.addEventListener("click", (e) => {
    if (!e.target.closest(".story-expand")) return;
    const { book, chapter } = store.get("last");
    openPicture(`${book}.${chapter}`, openPage(art.querySelector(".picture-book")));
  });
  wide.addEventListener("change", makeRoom);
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
