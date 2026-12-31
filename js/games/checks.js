// Quick check questions written chapter by chapter. Each book has its own file in js/checks,
// which loads only when a Quick check needs it, so the app itself stays light. A chapter with a
// set here uses that set alone; other chapters use the questions in trivia-bank.js.
//
// A chapter is a list of either:
//   "job1a"                                  a question already in trivia-bank.js, by its id
//   [question, right, wrong, wrong, wrong, verse]
//                                            verse is "7" or "3-5"; the game shuffles the choices.
//                                            An optional seventh piece is one short line that clears
//                                            up the mix-up, shown to anyone who misses the question
// Every question is about the chapter itself, with one right answer. Quotes follow the Berean
// Standard Bible, and none is on a point where churches differ. At least six to a chapter, so
// two rounds in a row are always different (tests/unit/trivia.test.js). Each set ends with one
// question on what the whole chapter is about; its wrong answers describe other chapters.
import { TRIVIA } from "./trivia-bank.js";
import { BOOK_BY_ID } from "../core/books.js";

export const CHECK_BOOKS = new Set([
  "1CH",
  "1CO",
  "1JN",
  "1KI",
  "1PE",
  "1SA",
  "1TH",
  "1TI",
  "2CH",
  "2CO",
  "2JN",
  "2KI",
  "2PE",
  "2SA",
  "2TH",
  "2TI",
  "3JN",
  "ACT",
  "AMO",
  "COL",
  "DAN",
  "DEU",
  "ECC",
  "EPH",
  "EST",
  "EXO",
  "EZK",
  "EZR",
  "GAL",
  "GEN",
  "HAB",
  "HAG",
  "HEB",
  "HOS",
  "ISA",
  "JAS",
  "JDG",
  "JER",
  "JHN",
  "JOB",
  "JOL",
  "JON",
  "JOS",
  "JUD",
  "LAM",
  "LEV",
  "LUK",
  "MAL",
  "MAT",
  "MIC",
  "MRK",
  "NAM",
  "NEH",
  "NUM",
  "OBA",
  "PHM",
  "PHP",
  "PRO",
  "PSA",
  "REV",
  "ROM",
  "RUT",
  "SNG",
  "TIT",
  "ZEC",
  "ZEP",
]);
export const CHECKS = {}; // "JOB.3" -> its questions, once the book is loaded

// A question keeps its id for as long as its wording stays the same, wherever it sits in the list.
const idFor = (ref, text) => {
  let h = 5381;
  for (const c of text) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return `${ref}-${h.toString(36)}`;
};
const inBank = new Map(TRIVIA.map((q) => [q.id, q]));

function readChecks(book, chapters) {
  const out = {};
  const name = book === "PSA" ? "Psalm" : BOOK_BY_ID[book].name;
  for (const [ch, rows] of Object.entries(chapters)) {
    const ref = `${book}.${ch}`;
    out[ref] = rows.map((row) => {
      if (typeof row === "string") return inBank.get(row);
      const [q, right, w1, w2, w3, verse, clearUp] = row;
      return {
        id: idFor(ref, q),
        refs: [ref],
        from: `${name} ${ch}`,
        kind: "fact",
        q,
        choices: [right, w1, w2, w3],
        a: 0,
        why: `${name} ${ch}:${verse}${clearUp ? `. ${clearUp}` : ""}`,
      };
    });
  }
  return out;
}

// Offline before the book was ever opened: the older questions still work.
export const loadChecks = (book) =>
  !CHECK_BOOKS.has(book) || CHECKS[`${book}.1`]
    ? Promise.resolve()
    : import(`../checks/${book.toLowerCase()}.js`).then(
        (m) => {
          Object.assign(CHECKS, readChecks(book, m.default));
        },
        () => {},
      );
