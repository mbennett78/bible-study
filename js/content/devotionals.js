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
  GEN: [1, 3, 12, 50],
  EXO: [3, 14, 20],
  JOS: [1],
  RUT: [2],
  "1SA": [17],
  "1KI": [19],
  NEH: [2],
  EST: [4],
  PSA: [1, 23, 51, 121, 139],
  PRO: [3],
  ECC: [3],
  ISA: [40, 53],
  JER: [29],
  DAN: [6],
  JON: [4],
  MAT: [5, 6],
  LUK: [10],
  JHN: [3, 15],
  ACT: [2],
  ROM: [8, 12],
  "1CO": [13],
  EPH: [4],
  PHP: [4],
  HEB: [11],
  JAS: [1],
  REV: [21],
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
