// Notes and journal entries on paper: a heading with the three crosses and olive branches, then each entry.
import { crossesScene, oliveSprig } from "../art/art.js";
import { BOOK_BY_ID } from "../core/books.js";
import { esc } from "../core/dom.js";
import { PATH_BY_ID } from "../core/paths.js";
import { store } from "../core/store.js";
import { mascotSay } from "./celebrations.js";
import { loosePics, paraInk, picHtml, quoteCardHtml } from "./entry-editor.js";
import { KIND, NOTE_KINDS, NOTE_LABEL, dayLabel, dayOf, entryLabel, stampNow } from "./journal.js";
import { defaultHeading } from "./my-notes.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { notePassage, passageOrder } from "./note-passages.js";
import { printPages } from "./printing.js";
import { scanRefs } from "./scripture-links.js";

// An entry longer than this may run onto the next page. A shorter one always stays in one piece.
const LONG_ENTRY = 1800;

// Words as paragraphs. Bold, highlights and pictures print the way they look on screen.
const paragraphs = (t) =>
  esc(t)
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
    .join("");

// One entry on paper: its date, heading, passage, verses, words and pictures. "under" is the chapter
// name printed above it, if any, so the same name isn't repeated.
function entryOnPaper(e, under = "") {
  const isNote = NOTE_KINDS.includes(e.kind);
  const taught = e.kind === "church" || e.kind === "class"; // these name their own passage
  const about = [e.speaker, e.passage, e.ref && !taught ? keyRef(e.ref).name : ""].filter(
    (words) => words && words !== under,
  );
  const verses = scanRefs(`${e.passage || ""} ${e.text || ""}`);
  const pictures = loosePics(e);
  const words = [e.text, e.prayer, e.gratitude].join("");
  const box = (heading, text) =>
    text?.trim() ? `<h4 class="note-h">${heading}</h4><div class="pb-lines">${paragraphs(text)}</div>` : "";
  return `<section class="pn-note nk-${e.kind}${words.length > LONG_ENTRY ? " is-long" : ""}">
      <p class="pn-meta">${esc(NOTE_LABEL[e.kind] || KIND[e.kind]?.label || "Note")} · ${esc(stampNow(new Date(e.created)))}</p>
      <h2>${esc(e.title || (isNote ? defaultHeading(e) : entryLabel(e)))}</h2>
      ${e.kind === "study" && PATH_BY_ID[e.path] ? `<p class="pn-path">Bible study: ${esc(PATH_BY_ID[e.path].title)}</p>` : ""}
      ${about.length ? `<p class="pn-sub">${about.map(esc).join(" · ")}</p>` : ""}
      ${(e.quotes || []).map((q, i) => quoteCardHtml(q, i, false)).join("")}
      ${e.text ? `<div class="pb-lines nf-${esc(e.font || "classic")}">${paraInk(e.text, e.pics, paragraphs)}</div>` : ""}
      ${pictures.length ? `<div class="ee-pics">${pictures.map((p, i) => picHtml(p, i, false)).join("")}</div>` : ""}
      ${box("🙏 Prayer", e.prayer)}${box("❀ Thankful for", e.gratitude)}
      ${e.answered ? `<p class="pb-answered">Answered ✓ ${esc(fmtDate(e.answered))}</p>` : ""}
      ${verses.length ? `<p class="pn-verses">Verses: ${verses.map((r) => esc(r.name)).join(" · ")}</p>` : ""}
    </section>`;
}

// The line under the title, such as "Mary · 5 notes · Nov 2 to Dec 25".
function summaryLine(list) {
  const days = [...new Set(list.map((e) => dayOf(e.created)))].sort();
  const things = list.every((e) => NOTE_KINDS.includes(e.kind)) ? "notes" : "entries";
  const first = dayLabel(days[0]),
    last = dayLabel(days[days.length - 1]);
  return [
    (store.get("name") || "").trim(),
    `${list.length} ${things}`,
    days.length > 1 ? `${first} to ${last}` : first,
  ]
    .filter(Boolean)
    .join(" · ");
}

// Prints notes and journal entries. Step by step:
//   1. Put them in order: first written to last or, with "byBook", in the Bible's order. With
//      "journalFirst", the journal comes first, by date, and only the notes go by book.
//   2. By book, put the book's name above its first entry, and the chapter above each chapter's first.
//   3. Add the title, and open the Print or Send window.
// "about" says which passage an entry goes under. "on" is a line naming the passages picked.
export function printEntries(
  list,
  title = "My Notes",
  { byBook = false, journalFirst = false, about = notePassage, on = "" } = {},
) {
  if (!list.length) {
    mascotSay("There are no notes to print here yet.");
    return;
  }
  const inJournal = (e) => journalFirst && !NOTE_KINDS.includes(e.kind);
  const passage = new Map(list.map((e) => [e, byBook && !inJournal(e) ? about(e) : null]));
  const inOrder = [...list].sort(
    (a, b) =>
      inJournal(b) - inJournal(a) ||
      passageOrder(passage.get(a)) - passageOrder(passage.get(b)) ||
      String(a.created).localeCompare(String(b.created)),
  );
  const bookOf = (e) =>
    inJournal(e) ? "My journal" : passage.get(e) ? BOOK_BY_ID[passage.get(e).book].name : "Other notes";
  const chapterOf = (e) => passage.get(e)?.name || "";
  // Whatever headings go above this entry
  const headings = (e, i) => {
    const before = inOrder[i - 1];
    const newBook = !before || bookOf(e) !== bookOf(before);
    const newChapter = chapterOf(e) && (!before || chapterOf(e) !== chapterOf(before));
    return `${newBook ? `<h2 class="pn-book-name">${esc(bookOf(e))}</h2>` : ""}${newChapter ? `<h3 class="pn-chapter-name">${esc(chapterOf(e))}</h3>` : ""}`;
  };
  const picture = `<div class="paper-scene">${oliveSprig}${crossesScene()}${oliveSprig}</div>`;
  const html =
    list.length === 1
      ? `<header class="pn-head">${picture}</header><article class="pn-book">${entryOnPaper(list[0])}</article>`
      : `<header class="pn-head">${picture}<h1>${esc(title)}</h1>${on ? `<p class="pn-on">${esc(on)}</p>` : ""}<p class="pb-range">${esc(summaryLine(list))}</p></header>
      <article class="pn-book">${inOrder.map((e, i) => (byBook ? headings(e, i) : "") + entryOnPaper(e, chapterOf(e))).join("")}</article>`;
  printPages(html, "notes", title);
}
