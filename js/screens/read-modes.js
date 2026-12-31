// The three ways to read: Bible only, Study Bible and Split screen.
import { devotionalFor } from "../content/devotionals.js";
import { bookNotesReady } from "../content/notes.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { getChapter, reportFums } from "../core/text.js";
import { versionList } from "./bible-versions.js";
import { drawBeside, groupEndingAt } from "./devotional.js";
import { keepingVerse, setMargin } from "./drawers.js";
import { updateFollow } from "./follow-along.js";
import { keyRef } from "./my-reading.js";
import { railMode } from "./navigation.js";
import { addTab, passTabs, tabFor } from "./open-passages.js";
import { goToVerse, openPicker } from "./passage-picker.js";
import { goToPlace } from "./place.js";
import {
  creditHtml,
  fullNotes,
  notesFor,
  readMoreHtml,
  refName,
  readingMode,
  sanitize,
  setReadMode,
  showReadMode,
} from "./reader.js";
import { checkRefSide, setRefDrawer } from "./resources.js";
import { leaveSplitWriting, drawWriting } from "./split-writing.js";
import { createSplit, splitContent, viewsContent } from "./split.js";

let beforeSplit = "study"; // where ✕ goes back to

// The split screen opens on Verse by verse. It can show Scholars and views, the same chapter in another
// version, the devotional, somewhere to write, or another open passage, so two passages can be read
// together: splitWith is that passage, and splitWords its text.
export let splitWith = null,
  splitWords = null,
  splitPick = false;
let splitShows = ""; // "" for Verse by verse, or one of SPLIT_PAGES
const SPLIT_PAGES = ["views", "versions", "devotional", "notes", "journal"];

// Are these the same chapter?
export const samePlace = (a, b) => Boolean(a && b && a.book === b.book && a.chapter === b.chapter);

// Going to the passage that's in the split screen trades places with the one being read.
export function splitSwap(book, chapter) {
  const from = store.get("last");
  if (samePlace(splitWith, { book, chapter }))
    splitWith = samePlace(from, splitWith) ? null : { book: from.book, chapter: from.chapter };
}

// The words of a chapter for the split screen, loading them if needed. Empty until they arrive.
function splitText(version, book, chapter) {
  const key = `${version}.${book}.${chapter}`;
  if (splitWords?.key !== key) {
    const mine = (splitWords = { key, html: "" });
    getChapter(version, book, chapter)
      .then(
        (r) => {
          mine.html = `${sanitize(r.html)}<p class="copyright">${creditHtml(version, r.copyright)}</p>`;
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
  return { key, words: splitWords.html };
}

// The other passage in the split screen.
function splitPassage() {
  const { book, chapter } = splitWith,
    t = passTabs();
  return {
    ...splitText(store.get("version"), book, chapter),
    at: t.list[tabFor(t, book, chapter)]?.v || 1,
    value: `${book}.${chapter}`,
  };
}

// The chapter being read, in a second version: the one they compared with last, or the NIV, or the
// King James. If that's the version they are already reading, the next of those.
function splitVersions() {
  const { book, chapter } = store.get("last"),
    versions = versionList().filter(([v]) => v !== store.get("version")),
    [version] =
      versions.find(([v]) => v === store.get("splitVersion")) ||
      versions.find(([, label]) => /^NIV|^New International/i.test(label)) ||
      versions.find(([, label]) => /^KJV|^King James/i.test(label)) ||
      versions[0];
  // "NASB 2020" is just "NASB" here, unless another version would then look the same.
  const short = (label) => label.replace(/\s*\(?(19|20)\d\d\)?$/, "") || label,
    alike = (label) => versionList().filter(([, l]) => short(l) === short(label)).length > 1,
    named = versions.map(([v, label]) => [v, alike(label) ? label : short(label)]);
  return {
    ...splitText(version, book, chapter),
    value: "versions",
    together: true,
    versions: named,
    version,
  };
}

// What the split screen can show: notes, an open passage, or another one.
function splitChoices() {
  const t = passTabs(),
    last = store.get("last");
  return [
    ["", "Verse by verse"],
    ["views", "Scholars and views"],
    ...(versionList().length > 1 ? [["versions", "Two versions"]] : []),
    // Stays on the list while it's showing, even on a chapter that has none yet.
    ...(devotionalFor(last.book, last.chapter) ||
    groupEndingAt(last.book, last.chapter) ||
    splitShows === "devotional"
      ? [["devotional", "Devotional"]]
      : []),
    ...($("#triviaBtn").classList.contains("no-check") ? [] : [["check", "Quick check"]]),
    ["notes", "My notes"],
    ["journal", "My journal"],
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
  if (v === "check") {
    split.render(); // Quick check opens over the page; the split screen stays as it was
    $("#triviaBtn").click();
    return;
  }
  splitShows = SPLIT_PAGES.includes(v) ? v : "";
  splitWith = v && !splitShows ? keyRef(v) : null;
  split.render();
}

export let split;

// Changes how they read, keeping the place in the text.
function pickReadMode(mode) {
  const was = readingMode();
  store.set("startedPlain", false); // from here on, it's their choice
  if (mode === was && mode === store.get("readMode")) return;
  if (mode === "split") {
    beforeSplit = was === "plain" ? "plain" : "study";
    splitWith = null;
    splitShows = "";
    setRefDrawer(false);
    if (!$("#margin").hidden && window.innerWidth < 1000) setMargin(false); // beside the text, it comes back with ✕
  }
  keepingVerse(() => {
    setReadMode(mode);
    split.setOpen(mode === "split");
    checkRefSide();
  });
  updateFollow();
}

// Opens the split screen on one of its pages, with the chapter beside it from the first verse.
export function showBeside(page) {
  pickReadMode("split");
  splitChoose(page);
  goToVerse(1);
}

// Opens another passage in the split screen, next to the chapter being read. "back" is called once, when they
// close it.
let afterSplit = null;
export function showPassageBeside(book, chapter, verse, back) {
  addTab(book, chapter, verse);
  pickReadMode("split");
  splitChoose(`${book}.${chapter}`);
  goToVerse(1);
  afterSplit = { from: `${store.get("last").book}.${store.get("last").chapter}`, back };
}

// ✕ on the split screen. If a question sent them there and they're still on its chapter, they go back to it.
function closeSplit() {
  const { from, back } = afterSplit || {},
    { book, chapter } = store.get("last");
  afterSplit = null;
  pickReadMode(beforeSplit);
  if (from === `${book}.${chapter}`) setTimeout(back, 300);
}

// Someone new, who has read nothing yet, starts on Bible only, so the first page isn't too much at once.
// Study Bible is one tap away.
export function startSimply() {
  const { book, chapter } = store.get("last"); // the app itself opens one chapter, ready to read
  if (store.totalRead() || Object.keys(store.get("visits")).some((k) => k !== `${book}.${chapter}`)) return;
  store.set("startedPlain", true);
  setReadMode("plain");
  checkRefSide();
}

// The tour points at study helps, so it shows Study Bible. Returns what puts their own way back.
export function showStudyBible() {
  const was = store.get("readMode"),
    started = store.get("startedPlain");
  if (was !== "plain") return () => {};
  setReadMode("study");
  checkRefSide();
  return () => {
    store.set("startedPlain", started);
    setReadMode(was);
    checkRefSide();
  };
}

// One of the three choices under the header was tapped: Bible only, Study Bible or Split screen.
//   While reading: changes to it, at the same verse.
//   On a Bible study page: goes back to the chapter being read, that way.
function tapReadMode(mode) {
  pickReadMode(mode);
  if ($("#view-read").hidden) goToPlace({ fresh: true });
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
    onClose: closeSplit,
    choose: splitChoose,
    chooseVersion: (v) => {
      store.set("splitVersion", v);
      split.render();
    },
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
    leaving: leaveSplitWriting,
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
      const ref = `${book}.${chapter}`;
      if (splitShows === "versions" && versionList().length > 1) return splitVersions();
      if (splitShows === "devotional")
        return {
          key: `devotional.${ref}`,
          value: "devotional",
          draw: (el) => drawBeside(el, book, chapter),
        };
      if (splitShows === "notes" || splitShows === "journal")
        return {
          key: `${splitShows}.${ref}`,
          value: splitShows,
          draw: (el) => drawWriting(el, splitShows === "notes" ? "note" : "day", ref),
        };
      if (splitShows === "views") {
        const n = bookNotesReady(book) && notesFor(book, chapter);
        return n
          ? {
              ...viewsContent({
                section: n.sections.find((x) => x.id === "views"),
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
    .forEach((b) => b.addEventListener("click", () => tapReadMode(b.dataset.readmode)));
  setReadMode(["plain", "split"].includes(store.get("readMode")) ? store.get("readMode") : "study");
  split.setOpen(readingMode() === "split");
  document.addEventListener("look-changed", () => {
    showReadMode();
    split.setOpen(readingMode() === "split");
    checkRefSide();
  });
}
