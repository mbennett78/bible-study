// The journal as a little book: "See my journal" opens it on the screen, a page at a time, and
// Print makes the same pages on paper. Two designs: Olive Grove, with olive trees and crosses, and
// Traditional, with an old Greek key border and a scroll. Either can be handwritten or typed.
// Journal pages go by date, one for each day. Notes go by book and chapter. Printing can change that.
import { oliveSprig } from "../art/art.js";
import { dailyToday } from "../content/daily.js";
import { BOOK_BY_ID } from "../core/books.js";
import { esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { getChapter } from "../core/text.js";
import { mascotSay } from "./celebrations.js";
import { loosePics, paraInk, picHtml, quoteCardHtml } from "./entry-editor.js";
import { verseFromHtml } from "./home.js";
import { journalLocked, notesLocked, openEntries, unlockForm } from "./journal-lock.js";
import { KIND, NOTE_KINDS, dayLabel, dayOf, entryLabel, onDay, timeOf } from "./journal.js";
import { loadMapShapes } from "./maps.js";
import { defaultHeading } from "./my-notes.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { notePassage, passageOrder } from "./note-passages.js";
import { printPages } from "./printing.js";

export const isNote = (e) => NOTE_KINDS.includes(e.kind);

// Journal pages from before entries existed (a day's page, a chapter's page), in the shape of an entry.
const olderPages = () => [
  ...store.allDiary().map((d) => ({
    ...d,
    id: `day-${d.day}`,
    kind: "day",
    created: onDay(d.day, d.created || `${d.day}T12:00:00`),
  })),
  ...store.allJournal().map((j) => ({
    ...j,
    id: `chapter-${j.key}`,
    kind: "day",
    title: `Thoughts on ${keyRef(j.key).name}`,
    ref: j.key,
    created: j.created || j.updated,
  })),
];

// Every entry of "notes", "journal" or "both", oldest first. Whatever is locked is left out.
export function writtenEntries(what) {
  const written = openEntries();
  const notes = what === "journal" ? [] : written.filter(isNote);
  const journal =
    what === "notes" || journalLocked()
      ? []
      : [...written.filter((e) => !isNote(e) && !KIND[e.kind]?.notesOnly), ...olderPages()];
  return [...notes, ...journal].sort((a, b) => String(a.created).localeCompare(String(b.created)));
}

// What is locked and wanted, such as "journal", or "" when nothing is.
export const lockedWords = (what) =>
  [what !== "notes" && journalLocked() && "journal", what !== "journal" && notesLocked() && "notes"]
    .filter(Boolean)
    .join(" and ");

/* ---------- The pages ---------- */

// Words as paragraphs. Bold, highlights and pictures look the way they do in the entry.
const paragraphs = (t) =>
  esc(t)
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
    .join("");

// One entry on its page. "under" is the page's own heading, so it isn't said twice.
function entryHtml(e, under) {
  const heading = e.title || (isNote(e) ? defaultHeading(e) : entryLabel(e));
  const about = [e.speaker, e.passage, e.ref ? keyRef(e.ref).name : ""].filter(
    (words) => words && words !== under && !heading.includes(words),
  );
  const pictures = loosePics(e);
  const box = (label, text) =>
    text?.trim() ? `<h4>${label}</h4><div class="jb-lines">${paragraphs(text)}</div>` : "";
  const when = under === dayLabel(dayOf(e.created)) ? timeOf(e.created) : fmtDate(e.created);
  return `<section class="jb-entry">
      <h3>${heading === under ? "" : esc(heading)}<small>${esc(when)}</small></h3>
      ${about.length ? `<p class="jb-about">${about.map(esc).join(" · ")}</p>` : ""}
      ${(e.quotes || []).map((q, i) => quoteCardHtml(q, i, false)).join("")}
      ${e.text ? `<div class="jb-lines">${paraInk(e.text, e.pics, paragraphs)}</div>` : ""}
      ${pictures.length ? `<div class="ee-pics">${pictures.map((p, i) => picHtml(p, i, false)).join("")}</div>` : ""}
      ${box("Prayer", e.prayer)}${box("Thankful for", e.gratitude)}
      ${e.answered ? `<p class="jb-about">Answered ✓ ${esc(fmtDate(e.answered))}</p>` : ""}
    </section>`;
}

const art = (name, words) => `<img class="jb-art" src="img/journal/${name}.svg" alt="${words}">`;

// The first page: its picture, the title, whose it is and the dates it covers.
function coverHtml(list, title, trad) {
  const name = (store.get("name") || "").trim();
  const first = dayLabel(dayOf(list[0].created)),
    last = dayLabel(dayOf(list[list.length - 1].created));
  return `<section class="jb-page jb-cover">
      ${trad ? art("scroll", "An open scroll") : art("cover", "Three crosses on a hill between two olive trees")}
      <h1>${esc(title)}</h1>${name ? `<p class="jb-by">by ${esc(name)}</p>` : ""}
      <p class="jb-dates">${first === last ? esc(first) : `${esc(first)}<br>to ${esc(last)}`}</p>
      <blockquote>“His compassions fail not. They are new every morning: great is thy faithfulness.”<cite>Lamentations 3:22-23, KJV</cite></blockquote>
    </section>`;
}

// The page an entry goes on: its day, or its chapter of the Bible.
//   order: "date", "book", or "usual" (the journal by date, then notes by book and chapter)
function pageFor(e, order, about) {
  if (order === "date" || (order === "usual" && !isNote(e))) {
    const day = dayOf(e.created);
    return { sort: `0 ${day}`, label: dayLabel(day), day };
  }
  const passage = about(e);
  return {
    sort: `1 ${String(passageOrder(passage)).padStart(12, "0")}`,
    label: passage?.name || (isNote(e) ? "Other notes" : "Other pages"),
  };
}

// The whole book, as a list of { label, html() }, so only the page that's open gets drawn. Step by step:
//   1. Sort the entries onto pages, each kept in the order it was written.
//   2. Put the pages in order.
//   3. Lay each one out, with ruled lines left for writing by hand, and the design's picture at the foot.
function bookPages(list, title, { order, design, about = notePassage }) {
  const trad = design === "trad";
  const pages = new Map();
  for (const e of list) {
    const page = pageFor(e, order, about);
    if (!pages.has(page.sort)) pages.set(page.sort, { ...page, entries: [] });
    pages.get(page.sort).entries.push(e);
  }
  const inOrder = [...pages.values()].sort((a, b) => a.sort.localeCompare(b.sort));
  return [
    { label: "Cover", html: () => coverHtml(list, title, trad) },
    ...inOrder.map(({ label, day, entries }) => ({
      label,
      html: () => `<article class="jb-page">
        <header class="jb-head">${trad ? "" : oliveSprig}<h2>${esc(label)}</h2></header>
        ${entries.map((e) => entryHtml(e, label)).join("")}
        <div class="jb-blank" aria-hidden="true"></div>
        <footer>${day ? `<p class="jb-verse" data-verse-day="${day}"></p>` : ""}${art(trad ? "rule" : "grove", "")}</footer>
      </article>`,
    })),
  ];
}

// Fills in the verse of the day at the foot of each day's page, in their own version when it can
// be fetched, or what the verse is about when it can't.
const fillVerses = (root) =>
  Promise.all(
    [...root.querySelectorAll("[data-verse-day]")].map(async (el) => {
      const v = dailyToday(new Date(`${el.dataset.verseDay}T12:00:00`)).verse;
      let words = "";
      try {
        words = verseFromHtml((await getChapter(store.get("version"), v.book, v.chapter)).html, v.verse);
      } catch {
        /* no signal: what it's about will do */
      }
      el.innerHTML = `<q>${esc(words || v.theme)}</q><cite>${esc(BOOK_BY_ID[v.book].name)} ${v.chapter}:${v.verse}</cite>`;
    }),
  );

/* ---------- On paper ---------- */

// Prints these entries as a book, a page for each day or chapter.
//   choices: { order, about, design: "olive" or "trad", letters: "hand" or "typed" }
export async function printBook(list, title, choices) {
  if (!list.length) {
    mascotSay("There's nothing of that kind to print yet.");
    return;
  }
  await loadMapShapes();
  const pages = bookPages(list, title, choices);
  const box = document.createElement("div");
  // One entry by itself doesn't need a cover.
  box.innerHTML = `<div class="jb jb-${choices.design} jb-${choices.letters}">${(list.length === 1 ? pages.slice(1) : pages).map((p) => p.html()).join("")}</div>`;
  await fillVerses(box);
  printPages(box.innerHTML, "journal", title);
}

/* ---------- See my journal ---------- */

const viewer = document.createElement("dialog");
export const BOOK_TITLES = { journal: "My Journey", notes: "My Notes", both: "My Journey and Notes" };
let what = "journal", // or "notes" or "both"
  at = 0, // the page that's open
  pages = [];

// The design and lettering last chosen. Until someone chooses the lettering, Olive Grove is
// handwritten and Traditional is typed.
export const bookDesign = () => store.get("journalDesign") || "olive";
export const bookLetters = (design = bookDesign()) =>
  store.get("journalLetters") || (design === "trad" ? "typed" : "hand");
export const DESIGNS = [
  ["olive", "🌿 Olive Grove"],
  ["trad", "📜 Traditional"],
];
export const LETTERS = [
  ["hand", "✍ Handwritten"],
  ["typed", "Aa Typed"],
];

// A row of buttons where one is always pressed.
const toggle = (name, label, options, now) =>
  `<div class="jv-row" role="group" aria-label="${label}">${options
    .map(
      ([value, words]) =>
        `<button type="button" data-${name}="${value}" aria-pressed="${value === now}">${words}</button>`,
    )
    .join("")}</div>`;

// A small menu for one choice.
const menu = (name, label, options, now) =>
  `<select data-set="${name}" aria-label="${label}">${options
    .map(([value, words]) => `<option value="${value}"${value === now ? " selected" : ""}>${words}</option>`)
    .join("")}</select>`;

// Draws the window: the choices along the top, the open page, and the buttons for turning pages.
function draw() {
  const design = bookDesign(),
    letters = bookLetters();
  const shut = lockedWords(what);
  const list = shut ? [] : writtenEntries(what);
  pages = list.length ? bookPages(list, BOOK_TITLES[what], { order: "usual", design }) : [];
  at = Math.min(at, Math.max(0, pages.length - 1));
  viewer.innerHTML = `<div class="ws-head"><h2>📖 My journal</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <div class="jv-choices">${toggle(
      "what",
      "What to see",
      [
        ["journal", "Journal"],
        ["notes", "Notes"],
        ["both", "Both"],
      ],
      what,
    )}<div class="jv-row">${menu("design", "Design", DESIGNS, design)}${menu("letters", "Lettering", LETTERS, letters)}</div></div>
    <div class="jv-stage jb jb-${design} jb-${letters}" tabindex="0" role="region" aria-label="The open page"></div>
    ${
      pages.length
        ? `<div class="jv-turn"><button type="button" data-page="-1">‹ Back</button>
      <label><span class="sr-only">Go to a page</span><select id="jvGo">${pages.map((p, i) => `<option value="${i}">${esc(p.label)}</option>`).join("")}</select></label>
      <button type="button" data-page="1">Next ›</button>
      <button type="button" class="jv-print" data-print-choose="${what}" data-print-look="book">🖨 Print</button></div>`
        : ""
    }`;
  const stage = viewer.querySelector(".jv-stage");
  if (shut) stage.append(unlockForm(shut, draw));
  else if (!pages.length)
    stage.innerHTML = `<p class="empty">${what === "notes" ? "No notes yet." : "Nothing written yet."} What you write will show here.</p>`;
  else showPage();
}

// Opens page `at`, from its top.
function showPage() {
  const stage = viewer.querySelector(".jv-stage");
  stage.innerHTML = pages[at].html();
  stage.scrollTop = 0;
  fillVerses(stage);
  viewer.querySelector("#jvGo").value = String(at);
  viewer.querySelector('[data-page="-1"]').disabled = at === 0;
  viewer.querySelector('[data-page="1"]').disabled = at === pages.length - 1;
}

// Turns forward (1) or back (-1), when there is a page there.
function turn(by) {
  if (!pages[at + by]) return;
  at += by;
  showPage();
}

function onTap(event) {
  if (event.target.closest(".ws-close")) return viewer.close();
  const button = event.target.closest("button");
  if (!button) return;
  const { page } = button.dataset;
  const kind = button.dataset.what;
  if (page) return turn(Number(page));
  if (!kind) return;
  what = kind;
  at = 0;
  draw();
  // The window was drawn again, so put the keyboard's place back on the same button.
  viewer.querySelector(`[data-what="${kind}"]`).focus({ preventScroll: true });
}

// Sliding a finger across the page turns it. Mostly up and down is scrolling.
function wireSwipe() {
  let from = null;
  viewer.addEventListener(
    "touchstart",
    (e) => {
      const one = e.touches.length === 1 && e.target.closest(".jb-page");
      from = one ? e.touches[0] : null;
    },
    { passive: true },
  );
  viewer.addEventListener("touchend", (e) => {
    if (!from) return;
    const x = e.changedTouches[0].clientX - from.clientX,
      y = e.changedTouches[0].clientY - from.clientY;
    from = null;
    if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y) * 2) turn(x < 0 ? 1 : -1);
  });
}

// Connects the window and every button that opens it. Runs once, when the app starts.
export function initJournalBook() {
  viewer.className = "word-sheet journal-viewer";
  viewer.setAttribute("aria-label", "My journal");
  document.body.append(viewer);
  viewer.addEventListener("click", onTap);
  viewer.addEventListener("change", (e) => {
    const { set } = e.target.dataset;
    if (set) {
      store.set(set === "design" ? "journalDesign" : "journalLetters", e.target.value);
      draw();
      viewer.querySelector(`[data-set="${set}"]`).focus({ preventScroll: true });
      return;
    }
    if (e.target.id !== "jvGo") return;
    at = Number(e.target.value);
    showPage();
  });
  viewer.addEventListener("keydown", (e) => {
    if (e.target.matches("select")) return;
    if (e.key === "ArrowRight") turn(1);
    if (e.key === "ArrowLeft") turn(-1);
  });
  // Nothing private stays in the page once it's closed.
  viewer.addEventListener("close", () => (viewer.innerHTML = ""));
  wireSwipe();
  document.addEventListener("click", async (e) => {
    if (!e.target.closest?.("[data-see-journal]")) return;
    what = "journal";
    at = 0;
    await loadMapShapes();
    draw();
    viewer.showModal();
  });
}
