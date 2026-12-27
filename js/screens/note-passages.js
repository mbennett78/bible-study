// Which passages a note is about: for sorting notes by book and chapter, and for showing only
// the ones on a certain book or chapter.
import { BOOKS, BOOK_BY_ID } from "../core/books.js";
import { esc } from "../core/dom.js";
import { keyRef } from "./my-reading.js";
import { bookIndex } from "./passage-picker.js";
import { scanRefs } from "./scripture-links.js";

// { book: "1SA", chapter: 13 } becomes the same with its name, "1 Samuel 13".
const named = ({ book, chapter }) => ({ book, chapter, name: `${BOOK_BY_ID[book].name} ${chapter}` });

// Every chapter an entry is about: the one it was written on, then any it names or quotes.
export function chaptersOf(e) {
  const found = [
    ...(e.ref ? [keyRef(e.ref)] : []),
    ...scanRefs(`${e.passage || ""} ${e.text || ""}`),
    ...(e.quotes || []).map((q) => {
      const [book, chapter] = String(q.ref).split(".");
      return { book, chapter: Number(chapter) };
    }),
  ].filter((r) => r && BOOK_BY_ID[r.book] && r.chapter);
  const once = new Map(found.map((r) => [`${r.book}.${r.chapter}`, r]));
  return [...once.values()].map(named);
}

// The one passage an entry is filed under, or null: the chapter it was written on, or the first it names.
export const notePassage = (e) => chaptersOf(e)[0] || null;

// Where a passage falls in the Bible, for sorting. Notes about no passage come last.
export const passageOrder = (r) => (r ? bookIndex(r.book) * 1000 + r.chapter : 1e9);

// Is this entry about this chapter?
export const aboutChapter = (e, book, chapter) =>
  chaptersOf(e).some((r) => r.book === book && r.chapter === chapter);

// Does a chapter match what was picked, such as { book: "1SA", chapter: 0 } for all of 1 Samuel?
export const isPicked = (r, pick) =>
  !pick.book || (r.book === pick.book && (!pick.chapter || r.chapter === pick.chapter));

// Two menus, "every book" and "every chapter", offering only the books and chapters that have
// something written about them. "lists" is the chapters of each entry; "pick" is changed as they choose.
export function drawPassagePick(el, lists, pick, onPick) {
  const all = lists.flat();
  const books = BOOKS.filter((b) => b.id === pick.book || all.some((r) => r.book === b.id));
  const chapters = new Set(all.filter((r) => r.book === pick.book).map((r) => r.chapter));
  if (pick.chapter) chapters.add(pick.chapter);
  const option = (value, label, on) =>
    `<option value="${value}"${on ? " selected" : ""}>${esc(label)}</option>`;
  el.innerHTML = `<select data-pick-book aria-label="Which book of the Bible">${option("", "every book", !pick.book)}${books.map((b) => option(b.id, b.name, b.id === pick.book)).join("")}</select>${
    pick.book
      ? ` <select data-pick-chapter aria-label="Which chapter">${option(0, "every chapter", !pick.chapter)}${[
          ...chapters,
        ]
          .sort((a, b) => a - b)
          .map((n) => option(n, `chapter ${n}`, n === pick.chapter))
          .join("")}</select>`
      : ""
  }`;
  el.querySelector("[data-pick-book]").addEventListener("change", (e) => {
    Object.assign(pick, { book: e.target.value, chapter: 0 });
    drawPassagePick(el, lists, pick, onPick);
    onPick();
  });
  el.querySelector("[data-pick-chapter]")?.addEventListener("change", (e) => {
    pick.chapter = Number(e.target.value);
    onPick();
  });
}

// " on 1 Samuel 13", " on 1 Samuel", or "" when nothing is picked. For titles.
export const pickedWords = (pick) =>
  pick.book ? ` on ${BOOK_BY_ID[pick.book].name}${pick.chapter ? ` ${pick.chapter}` : ""}` : "";
