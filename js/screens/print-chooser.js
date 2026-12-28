// Choose what to print: notes, the journal or both, from everything, from any mix of books and
// chapters, or one by one. Opened by any button with data-print-choose="notes", "journal" or "both".
import { BOOKS } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import {
  BOOK_TITLES,
  DESIGNS,
  LETTERS,
  bookDesign,
  bookLetters,
  isNote,
  lockedWords,
  printBook,
  writtenEntries,
} from "./journal-book.js";
import { unlockForm } from "./journal-lock.js";
import { dayLabel, dayOf, entryLabel } from "./journal.js";
import { defaultHeading } from "./my-notes.js";
import { printEntries } from "./note-paper.js";
import { chaptersOf } from "./note-passages.js";
import { groupOf, tileName } from "./passage-picker.js";

const sheet = document.createElement("dialog");

// The order to start with: a journal by date, notes by book and chapter.
const USUAL_ORDER = { journal: "date", notes: "book", both: "usual" };

// What is chosen just now.
//   what:  "notes", "journal" or "both"
//   from:  "all", "books", "each", or one of the PARTS below
//   order: "date", "book" or "usual" (the journal by date, then notes by book and chapter)
//   books: each book picked, with its chapters; an empty set means the whole book
//   each:  the entries ticked one by one
//   look:  "olive" or "trad" (the book, in one of its designs) or "plain" (closer together, saves paper)
//   letters: "hand" or "typed", for the book
// "asBook" is for someone already looking at the book, who wants the same pages on paper.
const start = (what, asBook = what !== "notes") => ({
  what,
  from: "all",
  order: USUAL_ORDER[what],
  look: asBook ? bookDesign() : "plain",
  letters: bookLetters(),
  books: new Map(),
  each: new Set(),
});
let choice = start("notes");

const TITLES = { notes: "My Notes", journal: "My Journal", both: "My Notes and Journal" };

// The parts of a journal that can be printed by themselves, for anyone who has written some.
const PARTS = [
  ["prayer", "Prayers", "My Prayers"],
  ["gratitude", "Thankful for", "Thankful"],
  ["resolution", "Resolutions", "My Resolution"],
];
const partOf = (id) => PARTS.find(([part]) => part === id);

// Only the prayers, only the thanks, or only the resolutions, out of everything written.
const onlyPart = (list, part) =>
  list
    .filter((e) => e.kind === part || e[part]?.trim?.())
    .map((e) =>
      e.kind === part
        ? e
        : { ...e, text: "", prayer: "", gratitude: "", quotes: [], pics: [], [part]: e[part] },
    );

// Everything of the kind chosen, oldest first, with the chapters each one is about.
const entriesToPrint = () => writtenEntries(choice.what).map((e) => ({ e, chapters: chaptersOf(e) }));

// Is this chapter one of those picked?
const isChosen = ({ book, chapter }) => {
  const chapters = choice.books.get(book);
  return Boolean(chapters) && (!chapters.size || chapters.has(chapter));
};

// The entries that will print, each with the passage it goes under.
function chosenEntries(all) {
  if (choice.from === "each") return all.filter((it) => choice.each.has(it.e.id));
  if (choice.from === "books") return all.filter((it) => it.chapters.some(isChosen));
  if (partOf(choice.from))
    return onlyPart(
      all.map((it) => it.e),
      choice.from,
    ).map((e) => ({ e, chapters: chaptersOf(e) }));
  return all;
}

// The passages picked, in the Bible's order: "Genesis 12, 15 · Romans".
const passagesPicked = () =>
  BOOKS.filter((b) => choice.books.has(b.id))
    .map((b) => `${b.name} ${[...choice.books.get(b.id)].sort((x, y) => x - y).join(", ")}`.trim())
    .join(" · ");

// A row of buttons where one is always pressed.
const buttonRow = (name, label, options) =>
  `<p class="pc-label" id="pc-${name}">${label}</p><div class="pc-row" role="group" aria-labelledby="pc-${name}">${options
    .map(
      ([value, words]) =>
        `<button type="button" data-choice="${name}" data-value="${value}" aria-pressed="${choice[name] === value}">${words}</button>`,
    )
    .join("")}</div>`;

// The books with something written about them, as tiles. Each one picked then shows its chapters.
function booksHtml(all) {
  const chapters = all.flatMap((it) => it.chapters);
  const books = BOOKS.filter((b) => chapters.some((r) => r.book === b.id));
  if (!books.length)
    return `<p class="empty">Nothing here names a book of the Bible yet. Choose Everything to print it all.</p>`;
  const tile = (b) =>
    `<button type="button" class="book-tile g-${groupOf(b.id)[0]}" data-book="${b.id}" aria-pressed="${choice.books.has(b.id)}" aria-label="${esc(b.name)}"><span class="bt-name">${tileName(b.name)}</span></button>`;
  const chapterRow = (b) => {
    const picked = choice.books.get(b.id);
    const numbers = [...new Set(chapters.filter((r) => r.book === b.id).map((r) => r.chapter))];
    return `<div class="pc-book" role="group" aria-label="${esc(b.name)}"><strong>${esc(b.name)}</strong>
      <button type="button" data-in="${b.id}" data-chapter="0" aria-pressed="${!picked.size}">Whole book</button>${numbers
        .sort((x, y) => x - y)
        .map(
          (n) =>
            `<button type="button" data-in="${b.id}" data-chapter="${n}" aria-pressed="${picked.has(n)}" aria-label="Chapter ${n}">${n}</button>`,
        )
        .join("")}</div>`;
  };
  return `<p class="pc-help">Tap as many books as you like. Then keep the whole book, or tap just the chapters you want.</p>
    <div class="book-tiles">${books.map(tile).join("")}</div>
    ${books
      .filter((b) => choice.books.has(b.id))
      .map(chapterRow)
      .join("")}`;
}

// Every entry with a box to tick, newest first.
const eachHtml = (all) =>
  [...all]
    .reverse()
    .map(({ e }) => {
      const title = e.title || (isNote(e) ? defaultHeading(e) : entryLabel(e));
      return `<label class="pc-each"><input type="checkbox" data-each="${esc(e.id)}"${choice.each.has(e.id) ? " checked" : ""}><span><b>${esc(title)}</b><small>${esc(dayLabel(dayOf(e.created)))}</small></span></label>`;
    })
    .join("");

const headHtml = (title) =>
  `<div class="ws-head"><h2>${title}</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>`;

// Draws the window again after each tap, staying where they had scrolled to.
function draw() {
  const scroll = sheet.scrollTop;
  const all = entriesToPrint();
  const count = chosenEntries(all).length;
  const parts =
    choice.what === "journal"
      ? PARTS.filter(
          ([part]) =>
            onlyPart(
              all.map((it) => it.e),
              part,
            ).length,
        )
      : [];
  const shut = lockedWords(choice.what);
  sheet.innerHTML = `${headHtml("Choose what to print")}
    ${buttonRow("what", "Print", [
      ["notes", "📝 Notes"],
      ["journal", "✎ Journal"],
      ["both", "Both"],
    ])}
    ${shut ? `<button type="button" class="wr-locked" data-unlock>🔒 Your ${shut} ${shut === "journal" ? "is" : "are"} locked. Tap to unlock and print from there too.</button>` : ""}
    ${buttonRow("from", "Which ones", [
      ["all", "Everything"],
      ["books", "Books and chapters"],
      ["each", "One by one"],
      ...parts.map(([part, words]) => [part, words]),
    ])}
    ${choice.from === "books" ? booksHtml(all) : choice.from === "each" ? eachHtml(all) : ""}
    ${buttonRow("look", "Design", [...DESIGNS, ["plain", "Plain, uses less paper"]])}
    ${choice.look === "plain" ? "" : buttonRow("letters", "Lettering", LETTERS)}
    ${buttonRow("order", "In order", [
      ...(choice.what === "both" ? [["usual", "Journal by date, notes by book"]] : []),
      ["date", "By date"],
      ["book", "By book and chapter"],
    ])}
    <div class="pc-go"><button type="button" class="ee-save" data-go ${count ? "" : "disabled"}>${count ? `🖨 Print ${count === 1 ? "this one" : `these ${count}`}` : choice.from === "books" ? "Tap a book to print" : choice.from === "each" ? "Tick the ones to print" : "Nothing to print yet"}</button></div>`;
  sheet.scrollTop = scroll;
}

// Picks a book, or puts it back.
function toggleBook(id) {
  if (!choice.books.delete(id)) choice.books.set(id, new Set());
}

// Picks a chapter of a book, or puts it back. Chapter 0 is the whole book.
function toggleChapter(id, chapter) {
  const chapters = choice.books.get(id);
  if (!chapter) chapters.clear();
  else if (!chapters.delete(chapter)) chapters.add(chapter);
}

// Closes this window and prints what was chosen.
function printChosen() {
  const list = chosenEntries(entriesToPrint()).map((it) => it.e);
  const some = choice.from === "books";
  sheet.close();
  const title = partOf(choice.from)?.[2] || (choice.look === "plain" ? TITLES : BOOK_TITLES)[choice.what];
  const passage = (e) => chaptersOf(e).find((r) => !some || isChosen(r)) || null;
  if (choice.look !== "plain")
    printBook(list, title, {
      order: choice.order,
      about: passage,
      design: choice.look,
      letters: choice.letters,
    });
  else
    printEntries(list, title, {
      byBook: choice.order !== "date",
      about: passage,
      journalFirst: choice.order === "usual",
      on: some ? passagesPicked() : "",
    });
}

// Shows the number pad, then comes back here.
function unlock() {
  const shut = lockedWords(choice.what);
  sheet.innerHTML = headHtml(`Unlock my ${shut}`);
  sheet.append(unlockForm(shut, draw));
}

// Everything that can be tapped in the window.
function onTap(event) {
  if (event.target === sheet || event.target.closest(".ws-close")) return sheet.close();
  const button = event.target.closest("button");
  if (!button) return;
  const { choice: name, value, book, in: inBook, chapter } = button.dataset;
  if ("go" in button.dataset) return printChosen();
  if ("unlock" in button.dataset) return unlock();
  if (name) {
    choice[name] = value;
    // Until they choose the lettering themselves, each design brings its own.
    if (name === "look" && value !== "plain") choice.letters = bookLetters(value);
    if (name === "what") {
      choice.look = start(value).look;
      if (partOf(choice.from)) choice.from = "all";
    }
    // Someone picking books most likely wants them in the Bible's order. They can still change it.
    if (name === "what" || name === "from")
      choice.order = choice.from === "books" ? "book" : USUAL_ORDER[choice.what];
  } else if (book) toggleBook(book);
  else if (inBook) toggleChapter(inBook, Number(chapter));
  else return;
  draw();
  // The window was drawn again, so put the keyboard's place back on the same button.
  const same = Object.entries(button.dataset)
    .map(([k, v]) => `[data-${k}="${v}"]`)
    .join("");
  $(`.print-chooser button${same}`)?.focus({ preventScroll: true });
}

// Connects the window and every button that opens it. Runs once, when the app starts.
export function initPrintChooser() {
  sheet.className = "word-sheet print-chooser";
  sheet.setAttribute("aria-label", "Choose what to print");
  document.body.append(sheet);
  sheet.addEventListener("click", onTap);
  sheet.addEventListener("change", (e) => {
    const id = e.target.dataset.each;
    if (!id) return;
    if (e.target.checked) choice.each.add(id);
    else choice.each.delete(id);
    draw();
    $(`.print-chooser [data-each="${CSS.escape(id)}"]`)?.focus({ preventScroll: true });
  });
  document.addEventListener("click", (e) => {
    const opener = e.target.closest?.("[data-print-choose]");
    if (!opener) return;
    choice = start(opener.dataset.printChoose, opener.dataset.printLook === "book" || undefined);
    draw();
    sheet.showModal();
  });
}
