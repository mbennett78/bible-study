// The Devotional under each chapter: two thought questions that tie the passage to life today, a short
// reading, and one question to reflect on. Two more questions wait behind a tap. Each book has its own
// file in js/devotionals, which loads only when that book is opened.
//
// A chapter looks like this:
//   {
//     think: [{ about, ask, blip }]     thought questions. `about` is a label, such as "At work".
//                                       `blip` is optional: a line or two from the news, a magazine or
//                                       history, { text, from, date, url }
//     title, verse, quote, read         the short reading. `verse` is "27"; `quote` is that verse, or
//                                       part of it, word for word from the Berean Standard Bible
//     reflect: ask                      the question to end on
//     extra: [{ about, ask, blip }]     the ones behind "More questions"
//     more: [{ who, what, url }]        optional: other free studies to go further with. Links only: their
//                                       words are not ours to copy. Every chapter also gets studyGuide()
//     parts: [{ verses, title, quote,   optional, for a fuller study: the chapter in three to six parts, each
//       read, blip, asks }]             folded to one line. `quote` is from those verses; two `asks` in each
//     today: { title, read, from, ask } optional: how the passage meets later history, art, work or life now.
//                                       `from` is [{ who, url }], the pages it came from;
//                                       a "\n" in `read` starts a new paragraph
//   }
// Bible-time customs, places and finds belong in the chapter's History notes (js/chapters), not here.
// Keep it light, for one person or a group. The questions are our own, and never hint at a right answer
// or take a side. A blip is our own short summary of a page we have read, with its date and a link.
// Skip politics and tragedies, and replace a news blip once it feels old (tests/unit/devotionals.test.js
// checks the rest).

import { STUDY_BY_ID } from "./bible-studies.js";
import { BOOK_BY_ID } from "../core/books.js";

// The chapters that have a devotional, so a page can list them without loading every book.
export const DEVOTIONAL_CHAPTERS = {
  GEN: [
    1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 35, 37, 39, 40, 41, 42, 43, 44,
    45, 46, 47, 48, 49, 50,
  ],
  EXO: [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 17, 18, 19, 20, 24, 25, 28, 31, 32, 33, 34, 35, 36, 40],
  LEV: [1, 5, 7, 10, 14, 16, 19, 20, 25, 26],
  NUM: [1, 4, 6, 9, 10, 11, 12, 13, 14, 17, 20, 21, 22, 23, 24, 27, 32, 35, 36],
  DEU: [4, 5, 6, 7, 8, 9, 10, 11, 15, 17, 20, 21, 24, 26, 29, 30, 31, 32, 33, 34],
  JOS: [1, 2, 3, 4, 5, 6, 9, 14, 17, 20, 21, 22, 23, 24],
  JDG: [2, 4, 5, 6, 7, 8, 9, 11, 13, 14, 15, 16, 17, 19, 21],
  RUT: [1, 2, 3, 4],
  "1SA": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31],
  "2SA": [1, 2, 5, 6, 7, 9, 10, 12, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24],
  "1KI": [1, 2, 3, 4, 5, 8, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22],
  "2KI": [2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 16, 17, 18, 19, 20, 22, 23, 25],
  "1CH": [4, 9, 12, 16, 17, 22, 25, 28, 29],
  "2CH": [1, 6, 7, 9, 12, 15, 20, 24, 26, 30, 32, 33, 34],
  EZR: [1, 3, 4, 5, 6, 7, 8, 10],
  NEH: [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13],
  EST: [2, 3, 4, 5, 6, 7, 8],
  JOB: [1, 2, 3, 4, 9, 14, 19, 23, 28, 31, 33, 37, 38, 42],
  PSA: [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
    41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 54, 55, 56, 57, 61, 62, 63, 64, 65, 66, 67, 69, 70, 71, 72, 73, 74, 77, 80, 81, 82, 84, 85, 86,
    87, 88, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 107, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121,
    122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150,
  ],
  PRO: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31],
  ECC: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  SNG: [2, 3, 8],
  ISA: [
    1, 2, 6, 9, 11, 12, 14, 17, 19, 25, 26, 30, 32, 33, 35, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 48, 49, 50, 51, 52, 53, 54, 55, 57, 58, 59, 60,
    61, 62, 63, 64, 65, 66,
  ],
  JER: [1, 6, 9, 15, 17, 18, 20, 23, 29, 31, 32, 33, 36, 38, 42, 45, 48, 51],
  LAM: [1, 3, 5],
  EZK: [3, 4, 11, 12, 18, 20, 22, 28, 31, 34, 36, 37, 39, 43, 47],
  DAN: [1, 2, 3, 4, 5, 6, 7, 9, 10, 12],
  HOS: [1, 2, 3, 6, 10, 11, 14],
  JOL: [2, 3],
  AMO: [2, 5, 7, 9],
  OBA: [1],
  JON: [1, 2, 3, 4],
  MIC: [2, 3, 4, 6, 7],
  NAM: [1],
  HAB: [1, 2, 3],
  ZEP: [2, 3],
  HAG: [1, 2],
  ZEC: [2, 3, 4, 7, 9, 10, 14],
  MAL: [1, 2, 3, 4],
  MAT: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28],
  MRK: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  LUK: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
  JHN: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
  ACT: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28],
  ROM: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16],
  "1CO": [1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  "2CO": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  GAL: [1, 2, 3, 4, 5, 6],
  EPH: [1, 2, 3, 4, 5, 6],
  PHP: [1, 2, 3, 4],
  COL: [1, 2, 3, 4],
  "1TH": [1, 2, 3, 4, 5],
  "2TH": [1, 2, 3],
  "1TI": [1, 3, 4, 5, 6],
  "2TI": [1, 2, 3, 4],
  TIT: [1, 2, 3],
  PHM: [1],
  HEB: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  JAS: [1, 2, 3, 4, 5],
  "1PE": [1, 2, 3, 4, 5],
  "2PE": [1, 3],
  "1JN": [1, 2, 3, 4, 5],
  "2JN": [1],
  "3JN": [1],
  JUD: [1],
  REV: [1, 2, 3, 4, 5, 7, 8, 11, 14, 15, 19, 21, 22],
};
export const DEVOTIONAL_BOOKS = new Set(Object.keys(DEVOTIONAL_CHAPTERS));

// A free study guide for one book of the Bible, to read or print, for one person or a group. Protos has one
// for all 66 books, shows the main views where Christians differ, and allows linking and printing.
export const studyGuide = (book) => ({
  who: "Protos",
  what: `${BOOK_BY_ID[book].name} study guide`,
  url: `https://protos-app.com/study-guides/${BOOK_BY_ID[book].name.toLowerCase().replaceAll(" ", "-")}`,
});

const loaded = {}; // "RUT" -> its chapters, once the file has loaded

// One chapter's devotional, or null when there is none or its book hasn't loaded yet.
export const devotionalFor = (book, chapter) => loaded[book]?.[chapter] || null;

// Whether a book's devotionals have loaded, or it never had any.
export const hasLoaded = (book) => !DEVOTIONAL_BOOKS.has(book) || Boolean(loaded[book]);

// Loads a book's devotionals. Offline before the book was ever opened, there are simply none to show.
export const loadDevotionals = (book) =>
  !DEVOTIONAL_BOOKS.has(book) || loaded[book]
    ? Promise.resolve()
    : import(`../devotionals/${book.toLowerCase()}.js`).then(
        (m) => {
          loaded[book] = m.default;
        },
        () => {},
      );

/* ----- One for each session of a short Bible study (js/content/bible-studies.js): "study:mindset.1" ----- */

const studySession = (key) => {
  const [id, n] = key.slice(6).split(".");
  return STUDY_BY_ID[id]?.sessions[n - 1] || null;
};

/* ----- One for each part of a study path ----- */

let parts = null; // js/content/part-devotionals.js, once it has loaded

// Loads the devotionals for the parts of the four studies.
export const loadParts = () =>
  parts
    ? Promise.resolve()
    : import("./part-devotionals.js").then(
        (m) => {
          parts = m;
        },
        () => {},
      );

let voices = null, // js/content/group-voices.js, once it has loaded
  scenes = null, // and js/content/group-scenes.js
  closer = null; // and js/content/closer-looks.js

// Loads what comes at the end of a group of chapters: where we are in the story, and an outside voice.
export const loadVoices = () =>
  voices
    ? Promise.resolve()
    : Promise.all([import("./group-voices.js"), import("./group-scenes.js"), import("./closer-looks.js")]).then(
        ([v, s, c]) => {
          voices = v.GROUP_VOICES;
          scenes = s.GROUP_SCENES;
          closer = c.CLOSER;
        },
        () => {},
      );

// The outside voice for a group of chapters on a study path, or null when it has none or they haven't loaded.
export const voiceFor = ({ path, book, last }) => voices?.[path]?.[`${book}.${last}`] || null;

// The short devotionals on one passage each in a chapter, on a study path.
export const closerLooks = (path, ref) => closer?.[path]?.[ref] || [];

// Where a group of chapters is in the story, and a story to go with it: the same in all four studies, or null.
export const sceneFor = ({ book, last }) => scenes?.[`${book}.${last}`] || null;

// Where a part's devotional and its answers are kept, such as "part:land". Null until they've loaded.
export const partKey = (pathId, stage) => (parts ? `part:${parts.PART_ORDER[pathId][stage]}` : null);

// The devotional kept under a key: a chapter ("RUT.2") or a part of a study ("part:land").
export function devotionalAt(key) {
  if (key.startsWith("study:")) return studySession(key);
  if (key.startsWith("part:")) return parts?.PARTS[key.slice(5)] || null;
  const [book, chapter] = key.split(".");
  return devotionalFor(book, Number(chapter));
}

// The chapter a devotional's verse comes from. For a chapter's own devotional, that's the chapter.
export const chapterOf = (key) => (/^(part|study):/.test(key) ? devotionalAt(key).at : key);
