// Several passages open at once, as tabs.
import { $, esc } from "../core/dom.js";
import { pathChapters } from "../core/paths.js";
import { store } from "../core/store.js";
import { showView } from "./navigation.js";
import { goToVerse, openPicker, setPickNewTab } from "./passage-picker.js";
import { goToPlace, savePlace, setPlaceVerse } from "./place.js";
import { split } from "./read-modes.js";
import { neighbors, openChapter, refName } from "./reader.js";
import { setRefDrawer } from "./resources.js";
import { pathIndex } from "./study-paths.js";

// Picking a passage from any menu, "Jump to another passage", cross-references and Find a verse
// all open it beside your place instead of replacing it. Small tabs in a row under the header, always in view, step back and forth, and each one
// remembers the verse you were on. Up to 6 at a time; the ✕ on a tab closes it.
const MAX_TABS = 6;

// The passages open now, and which one is showing.
export function passTabs() {
  const t = store.get("passTabs"),
    last = store.get("last");
  if (!Array.isArray(t?.list) || !t.list.length || !(t.at >= 0 && t.at < t.list.length)) {
    // John 1 is only where the app starts out: until they've read some of it, there's no place to keep.
    return {
      list: [
        { book: last.book, chapter: last.chapter, v: 1, fresh: last.book === "JHN" && last.chapter === 1 },
      ],
      at: 0,
    };
  }
  return t;
}

// The open tab follows along when the reader moves to another chapter.
export function tabFollows(book, chapter) {
  const t = passTabs(),
    cur = t.list[t.at];
  if (cur.book !== book || cur.chapter !== chapter) t.list[t.at] = { book, chapter, v: 1 };
  t.list[t.at].used = Date.now();
  store.set("passTabs", t);
  renderPassTabs();
}

// The open tab remembers the verse as you scroll, so it's right however you leave the passage.
export function tabVerse(book, chapter, v) {
  const t = passTabs(),
    cur = t.list[t.at];
  if (cur.book !== book || cur.chapter !== chapter || cur.v === v) return;
  cur.v = v;
  store.set("passTabs", t);
}

// Where a passage is in the tabs, or -1 when it isn't open.
export const tabFor = (t, book, chapter) => t.list.findIndex((x) => x.book === book && x.chapter === chapter);

export const isOpenPassage = ({ book, chapter }) => tabFor(passTabs(), book, chapter) >= 0;

// Makes this passage the open tab, adding it beside the others if it isn't there yet.
export function addTab(book, chapter, verse = 0) {
  const t = passTabs(),
    same = tabFor(t, book, chapter);
  if (same >= 0) {
    t.at = same;
    if (verse) t.list[same].v = verse;
  } else {
    t.at += 1;
    t.list.splice(t.at, 0, { book, chapter, v: verse || 1, used: Date.now() });
    // Full: the one that has gone the longest without being opened makes room.
    while (t.list.length > MAX_TABS) {
      const others = t.list.map((x, i) => i).filter((i) => i !== t.at);
      const drop = others.reduce((a, i) => ((t.list[i].used || 0) < (t.list[a].used || 0) ? i : a));
      t.list.splice(drop, 1);
      if (drop < t.at) t.at -= 1;
    }
  }
  store.set("passTabs", t);
  return t.list[t.at];
}

// Read further on another device: a different book opens beside this device's place.
export function keepOldTab(p) {
  const t = passTabs(),
    cur = t.list[t.at];
  if (tabFor(t, p.book, p.chapter) >= 0 || (cur.book !== p.book && !cur.fresh))
    addTab(p.book, p.chapter, p.v);
}

// Is Bible text on the screen?
export const readingNow = () =>
  !$("#view-read").hidden && $("#reader").querySelector("[data-number], .v, .verse-num");

// Opens a tab's chapter at the verse it was left on.
function openTabAt({ book, chapter, v }) {
  showView("read");
  const opened = openChapter(book, chapter);
  setPlaceVerse(v || 1);
  return opened;
}

// Opens a passage in a tab of its own, at a verse if one is given.
export async function openPassageTab(book, chapter, verse = 0) {
  setRefDrawer(false);
  savePlace();
  const x = addTab(book, chapter, verse);
  await openTabAt(verse ? { book, chapter, v: 1 } : x);
  if (verse > 1) setTimeout(() => goToVerse(verse), 300);
}

// Every menu and list that opens a passage comes through here. Going on to the next chapter
// just turns the page; anywhere else opens beside your place, so an impulsive tap never loses it.
export function goPassage(book, chapter, verse = 0) {
  const t = passTabs(),
    cur = t.list[t.at],
    path = store.get("activePath");
  const isNext = (n) => n && n.book === book && n.chapter === chapter;
  const at = path ? pathIndex(path, cur.book, cur.chapter) : -1;
  const turning =
    isNext(neighbors(cur.book, cur.chapter).next) || (at >= 0 && isNext(pathChapters(path)[at + 1]));
  if (tabFor(t, book, chapter) >= 0 || !(turning || (cur.fresh && cur.v < 2)))
    return openPassageTab(book, chapter, verse);
  showView("read");
  return openChapter(book, chapter).then(() => {
    if (verse > 1) goToVerse(verse);
  });
}

// Changes to another open passage, keeping the place in this one.
async function switchPassageTab(i) {
  savePlace();
  const t = passTabs();
  if (!t.list[i]) return;
  if (i === t.at) {
    if ($("#view-read").hidden) goToPlace({ fresh: true }); // from a Bible study page: back to the reading
    return;
  }
  t.at = i;
  store.set("passTabs", t);
  await openTabAt(t.list[i]);
}

// Closes a tab. The last one always stays.
function closePassageTab(i) {
  const t = passTabs();
  if (t.list.length < 2) return;
  t.list.splice(i, 1);
  if (i < t.at) t.at -= 1;
  else if (i === t.at) {
    t.at = Math.max(0, i - 1);
    store.set("passTabs", t);
    t.at = -1; // switch to it as if from another tab
    const to = Math.max(0, i - 1);
    store.set("passTabs", { ...t, at: Math.min(to, t.list.length - 1) });
    const x = t.list[Math.min(to, t.list.length - 1)];
    openTabAt(x);
    return;
  }
  store.set("passTabs", t);
  renderPassTabs();
  split.render();
}

// Draws the row of open passages.
export function renderPassTabs() {
  const el = $("#passTabs");
  if (!el) return;
  const t = passTabs();
  el.innerHTML = `${t.list.map((x, i) => `<span class="pt${i === t.at ? " is-on" : ""}"><button type="button" class="pt-go" data-pt="${i}"${i === t.at ? ` aria-current="page"` : ""}>${esc(refName(x))}${i !== t.at && x.v > 1 ? `:${x.v}` : ""}</button>${t.list.length > 1 ? `<button type="button" class="pt-x" data-ptx="${i}" aria-label="Close ${esc(refName(x))}">✕</button>` : ""}</span>`).join("")}`;
  el.querySelectorAll("[data-pt]").forEach((b) =>
    b.addEventListener("click", () => switchPassageTab(Number(b.dataset.pt))),
  );
  el.querySelectorAll("[data-ptx]").forEach((b) =>
    b.addEventListener("click", () => closePassageTab(Number(b.dataset.ptx))),
  );
  showOpenTab();
}

// The row slides sideways when it's full: keep the one being read in view.
function showOpenTab() {
  const el = $("#passTabs"),
    on = el.querySelector(".is-on");
  if (on && el.clientWidth)
    el.scrollLeft = on.offsetLeft - Math.max(0, (el.clientWidth - on.offsetWidth) / 2);
  fadeRowEnds();
}

// Where more passages wait past an end of the row, that end fades out, so it reads as "slide me" and not as cut off.
function fadeRowEnds() {
  const el = $("#passTabs");
  el.classList.toggle("more-before", el.scrollLeft > 2);
  el.classList.toggle("more-after", el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
}

// Connects the Jump button. Runs once, when the app starts.
export function initOpenPassages() {
  if ("ResizeObserver" in window) new ResizeObserver(showOpenTab).observe($("#passTabs"));
  $("#passTabs").addEventListener("scroll", fadeRowEnds, { passive: true });
  $("#jumpBtn")?.addEventListener("click", () => {
    setPickNewTab(true);
    openPicker();
    setPickNewTab(true);
    $("#pickerTitle").textContent = "Jump to another passage";
    $("#pickerTitle").dataset.jump = "1";
  });
}
