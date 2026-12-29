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
//   }
// Keep it light, for one person or a group. The questions are our own, and never hint at a right answer
// or take a side. A blip is our own short summary of a page we have read, with its date and a link.
// Skip politics and tragedies, and replace a news blip once it feels old (tests/unit/devotionals.test.js
// checks the rest).

import { BOOK_BY_ID } from "../core/books.js";

// The chapters that have a devotional, so a page can list them without loading every book.
export const DEVOTIONAL_CHAPTERS = {
  GEN: [1, 2, 3, 4, 6, 9, 11, 12, 13, 16, 18, 21, 22, 24, 27, 28, 29, 32, 33, 37, 39, 41, 42, 43, 44, 45, 48, 50],
  EXO: [1, 2, 3, 4, 12, 14, 15, 16, 17, 18, 20, 32, 33, 34],
  LEV: [19],
  NUM: [6, 13, 14],
  DEU: [6, 8, 30, 31],
  JOS: [1, 2, 3, 4, 6, 14, 24],
  JDG: [4, 6, 7],
  RUT: [1, 2, 3, 4],
  "1SA": [1, 2, 3, 16, 17, 18, 20, 24, 25],
  "2SA": [7, 9, 12],
  "1KI": [3, 8, 17, 18, 19],
  "2KI": [4, 5, 6, 20, 25],
  "1CH": [29],
  "2CH": [7, 20],
  EZR: [1, 3],
  NEH: [2, 4, 8],
  EST: [4, 7],
  JOB: [2, 19, 28, 38, 42],
  PSA: [
    1, 8, 16, 19, 22, 23, 24, 27, 32, 34, 37, 40, 42, 46, 51, 62, 73, 84, 90, 91, 96, 100, 103, 104, 107, 118, 119, 121, 126, 127, 130, 133, 139, 145,
  ],
  PRO: [3, 4, 15, 16, 17, 22, 27, 31],
  ECC: [3, 4, 12],
  SNG: [2],
  ISA: [6, 9, 11, 40, 43, 53, 55, 58, 61],
  JER: [1, 17, 18, 29, 31],
  LAM: [3],
  EZK: [37],
  DAN: [3, 5, 6],
  HOS: [11],
  JOL: [2],
  AMO: [5],
  JON: [1, 4],
  MIC: [6],
  NAM: [1],
  HAB: [3],
  ZEP: [3],
  HAG: [1],
  ZEC: [4],
  MAL: [3],
  MAT: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 17, 18, 19, 20, 21, 24, 25, 26, 27, 28],
  MRK: [1, 2, 4, 5, 6, 8, 9, 10, 12, 14, 16],
  LUK: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24],
  JHN: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
  ACT: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 20, 27],
  ROM: [1, 3, 4, 5, 6, 8, 10, 12, 14, 15],
  "1CO": [1, 3, 9, 12, 13, 15],
  "2CO": [1, 3, 4, 5, 8, 9, 12],
  GAL: [3, 4, 5, 6],
  EPH: [1, 2, 3, 4, 5, 6],
  PHP: [1, 2, 3, 4],
  COL: [1, 2, 3, 4],
  "1TH": [1, 2, 4, 5],
  "2TH": [1, 3],
  "1TI": [1, 4, 6],
  "2TI": [1, 2, 3, 4],
  TIT: [2, 3],
  PHM: [1],
  HEB: [1, 2, 4, 6, 10, 11, 12, 13],
  JAS: [1, 2, 3, 4, 5],
  "1PE": [1, 2, 3, 4, 5],
  "2PE": [1, 3],
  "1JN": [1, 2, 3, 4, 5],
  "2JN": [1],
  "3JN": [1],
  JUD: [1],
  REV: [1, 2, 3, 4, 5, 7, 19, 21, 22],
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

// Where a part's devotional and its answers are kept, such as "part:land". Null until they've loaded.
export const partKey = (pathId, stage) => (parts ? `part:${parts.PART_ORDER[pathId][stage]}` : null);

// The devotional kept under a key: a chapter ("RUT.2") or a part of a study ("part:land").
export function devotionalAt(key) {
  if (key.startsWith("part:")) return parts?.PARTS[key.slice(5)] || null;
  const [book, chapter] = key.split(".");
  return devotionalFor(book, Number(chapter));
}

// The chapter a devotional's verse comes from. For a chapter's own devotional, that's the chapter.
export const chapterOf = (key) => (key.startsWith("part:") ? devotionalAt(key).at : key);
