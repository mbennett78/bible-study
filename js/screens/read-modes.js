// The three ways to read: Bible only, Study Bible and Split screen.
import { ABOUT, bookNotesReady } from "../content/notes.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { getChapter, reportFums } from "../core/text.js";
import { keepingVerse, setMargin } from "./drawers.js";
import { updateFollow } from "./follow-along.js";
import { keyRef } from "./my-reading.js";
import { railMode } from "./navigation.js";
import { passTabs, tabFor } from "./open-passages.js";
import { openPicker } from "./passage-picker.js";
import { goToPlace } from "./place.js";
import { fullNotes, notesFor, readMoreHtml, refName, sanitize, setReadMode } from "./reader.js";
import { setRefDrawer } from "./resources.js";
import { createSplit, splitContent, viewsContent } from "./split.js";

let beforeSplit = "study"; // where ✕ goes back to

// The split screen opens on Verse by verse. It can show Scholars and views, or another open passage, so two
// passages can be read together: splitWith is that passage, and splitWords its text.
export let splitWith = null,
  splitWords = null,
  splitPick = false;
let splitViews = false; // showing Scholars and views

// Are these the same chapter?
export const samePlace = (a, b) => Boolean(a && b && a.book === b.book && a.chapter === b.chapter);

// Going to the passage that's in the split screen trades places with the one being read.
export function splitSwap(book, chapter) {
  const from = store.get("last");
  if (samePlace(splitWith, { book, chapter }))
    splitWith = samePlace(from, splitWith) ? null : { book: from.book, chapter: from.chapter };
}

// The other passage in the split screen, loading its words if needed.
function splitPassage() {
  const { book, chapter } = splitWith,
    version = store.get("version"),
    key = `${version}.${book}.${chapter}`;
  if (splitWords?.key !== key) {
    const mine = (splitWords = { key, html: "" });
    getChapter(version, book, chapter)
      .then(
        (r) => {
          mine.html = sanitize(r.html);
          if (!r.offline) reportFums(r.fums);
        },
        (e) => {
          mine.html = `<p class="muted">${esc(e.message || "This passage couldn't load.")}</p>`;
          mine.failed = true;
        },
      )
      .then(() => {
        if (splitWords === mine) {
          split.render();
          if (mine.failed) splitWords = null;
        }
      });
  }
  const t = passTabs();
  return {
    key,
    words: splitWords.html,
    at: t.list[tabFor(t, book, chapter)]?.v || 1,
    value: `${book}.${chapter}`,
  };
}

// What the split screen can show: notes, an open passage, or another one.
function splitChoices() {
  const t = passTabs(),
    last = store.get("last");
  return [
    ["", "Verse by verse"],
    ["views", "Scholars and views"],
    ...t.list.filter((x) => !samePlace(x, last)).map((x) => [`${x.book}.${x.chapter}`, refName(x)]),
    ["+", "Another passage…"],
  ];
}

// Someone picked what to show in the split screen.
export function splitChoose(v) {
  if (v === "+") {
    split.render(); // the list keeps saying what's showing until a passage is picked
    openPicker();
    splitPick = true;
    $("#pickerTitle").textContent = "Read another passage beside this one";
    $("#pickerTitle").dataset.jump = "1";
    return;
  }
  splitViews = v === "views";
  splitWith = v && !splitViews ? keyRef(v) : null;
  split.render();
}

export let split;

// Changes how they read, keeping the place in the text.
function pickReadMode(mode) {
  const was = store.get("readMode");
  if (mode === was) return;
  if (mode === "split") {
    beforeSplit = was === "plain" ? "plain" : "study";
    splitWith = null;
    splitViews = false;
    setRefDrawer(false);
    if (!$("#margin").hidden && window.innerWidth < 1000) setMargin(false); // beside the text, it comes back with ✕
  }
  keepingVerse(() => {
    setReadMode(mode);
    split.setOpen(mode === "split");
  });
  updateFollow();
}

// The Split screen button in the row under the header, in reach from anywhere in a chapter.
//   While reading: opens the split screen, or closes it again.
//   On a Bible study page: goes back to the chapter being read, with the split screen open.
function tapSplit() {
  const reading = !$("#view-read").hidden,
    on = store.get("readMode") === "split";
  if (reading) return pickReadMode(on ? beforeSplit : "split");
  if (!on) pickReadMode("split");
  goToPlace();
}

// The next passage chosen goes beside this one.
export const setSplitPick = (value) => {
  splitPick = value;
};

// Builds the split screen and connects its buttons. Runs once, when the app starts.
export function initReadModes() {
  split = createSplit({
    reader: () => $("#reader"),
    top: () => $(".topbar").getBoundingClientRect().bottom,
    left: () => (railMode() ? $(".tabbar").getBoundingClientRect().right : 0),
    size: (v) => {
      if (v) store.set("splitSize", v);
      return store.get("splitSize");
    },
    spot: (v) => {
      if (v) store.set("splitSpots", v);
      return store.get("splitSpots");
    },
    onClose: () => pickReadMode(beforeSplit),
    choose: splitChoose,
    onPlace: (v) => {
      // the other passage keeps its place too
      const t = passTabs(),
        x = splitWith && t.list[tabFor(t, splitWith.book, splitWith.chapter)];
      if (x && x.v !== v) {
        x.v = v;
        store.set("passTabs", t);
      }
    },
    choices: splitChoices,
    content: () => {
      if (
        splitWith &&
        (samePlace(splitWith, store.get("last")) || tabFor(passTabs(), splitWith.book, splitWith.chapter) < 0)
      )
        splitWith = null; // closed, or it's the one being read
      if (splitWith) return splitPassage();
      const { book, chapter } = store.get("last"),
        title = `Notes on ${refName({ book, chapter })}`,
        full = fullNotes(book, chapter);
      if (splitViews) {
        const n = bookNotesReady(book) && notesFor(book, chapter);
        return n
          ? {
              ...viewsContent({
                section: n.sections.find((x) => x.id === "views"),
                intro: ABOUT.views,
                more: (ids) => readMoreHtml(ids, n.sources),
              }),
              value: "views",
            }
          : null;
      }
      if (full) return { ...full, title };
      return bookNotesReady(book)
        ? splitContent({
            title,
            chapter,
            usual: notesFor(book, chapter)?.sections?.find((x) => x.id === "verses")?.items,
          })
        : null;
    },
  });
  document
    .querySelectorAll("[data-readmode]")
    .forEach((b) => b.addEventListener("click", () => pickReadMode(b.dataset.readmode)));
  $("#splitBtn").addEventListener("click", tapSplit);
  setReadMode(["plain", "split"].includes(store.get("readMode")) ? store.get("readMode") : "study");
  split.setOpen(store.get("readMode") === "split");
}
