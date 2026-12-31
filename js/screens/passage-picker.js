// Choosing a book, chapter and verse, by tapping or by typing.
import { INTROS } from "../content/intros.js";
import { BOOKS, BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { addTab, goPassage, openPassageTab, passTabs, renderPassTabs, tabFor } from "./open-passages.js";
import { samePlace, setSplitPick, splitChoose, splitPick } from "./read-modes.js";
import { neighbors, openChapter } from "./reader.js";
import { loadStrongs } from "./strongs.js";

/* ---------- Book & chapter picker ---------- */
const picker = $("#picker");

// Names the window, with or without the way back beside it. A long name on a small phone, such as
// "1 Thessalonians", gets a line of its own under the two buttons.
function nameWindow(name, { back }) {
  $("#pickerTitle").textContent = name;
  $("#pickerBack").hidden = !back;
  giveNameRoom();
}

// Measures the name, and moves it down if it wraps or is cut off beside the buttons.
function giveNameRoom() {
  const title = $("#pickerTitle"),
    row = title.parentElement;
  row.classList.remove("long-name");
  const oneLine = parseFloat(getComputedStyle(title).fontSize) * 2;
  row.classList.toggle("long-name", title.scrollWidth > title.clientWidth || title.offsetHeight > oneLine);
}

// The book picker works like a study Bible app: square tiles for every book, colored by
// section, Old Testament then New. Tap a book for its introduction and chapters, then a
// chapter for its verses. Typing is optional.
const BOOK_GROUPS = [
  ["law", "Law", "GEN", "DEU"],
  ["hist", "History", "JOS", "EST"],
  ["poet", "Poetry and Wisdom", "JOB", "SNG"],
  ["major", "Major Prophets", "ISA", "DAN"],
  ["minor", "Minor Prophets", "HOS", "MAL"],
  ["gosp", "Gospels", "MAT", "JHN"],
  ["acts", "Acts", "ACT", "ACT"],
  ["paul", "Paul's Letters", "ROM", "PHM"],
  ["gen", "General Letters", "HEB", "JUD"],
  ["rev", "Revelation", "REV", "REV"],
];

// Where a book comes in the Bible: Genesis is 0.
export const bookIndex = (id) => BOOKS.findIndex((b) => b.id === id);

// The group a book belongs to, such as the Gospels.
export const groupOf = (id) =>
  BOOK_GROUPS.find(([, , a, z]) => bookIndex(id) >= bookIndex(a) && bookIndex(id) <= bookIndex(z));

const SHORT_NAMES = {
  "Song of Songs": "Song",
  Lamentations: "Lament&shy;ations",
  Ecclesiastes: "Eccle&shy;siastes",
  Deuteronomy: "Deuter&shy;onomy",
  Thessalonians: "Thess",
  Chronicles: "Chron&shy;icles",
  Nehemiah: "Nehe&shy;miah",
  Habakkuk: "Habak&shy;kuk",
  Zephaniah: "Zepha&shy;niah",
  Zechariah: "Zecha&shy;riah",
  Corinthians: "Corin&shy;thians",
  Ephesians: "Ephe&shy;sians",
  Philippians: "Philip&shy;pians",
  Colossians: "Colos&shy;sians",
  Revelation: "Reve&shy;lation",
};

// A book's name, shortened to fit on its tile.
export function tileName(name) {
  const m = name.match(/^(\d) (.+)$/);
  if (m) return `${m[1]} ${SHORT_NAMES[m[2]] || esc(m[2])}`;
  return SHORT_NAMES[name] || esc(name);
}

let pickerBookOpen = null; // the book whose chapters are showing, so Back from verses returns there

// Step 1 of the picker: every book, as tiles.
function pickerBooks() {
  pickerBookOpen = null;
  nameWindow("Books", { back: false });
  const here = store.get("last").book;
  const section = (t, label) =>
    `<p class="testament-title">${label}</p><div class="book-tiles">${BOOKS.filter((b) => b.testament === t)
      .map((b) => {
        const g = groupOf(b.id);
        const read = store.readCount(b.id);
        return `<button class="book-tile g-${g[0]}${b.id === here ? " is-here" : ""}" data-book="${b.id}" aria-label="${esc(b.name)}${read ? `, ${read} of ${b.chapters} chapters read` : ""}"><span class="bt-name">${tileName(b.name)}</span>${read ? `<small>${read}/${b.chapters}</small>` : ""}</button>`;
      })
      .join("")}</div>`;
  const key = BOOK_GROUPS.map(([g, label]) => `<span class="bk-key g-${g}">${esc(label)}</span>`).join("");
  $("#pickerBody").innerHTML =
    section("OT", "Old Testament") + section("NT", "New Testament") + `<div class="book-key">${key}</div>`;
  $("#pickerBody")
    .querySelectorAll("[data-book]")
    .forEach((btn) => btn.addEventListener("click", () => pickerChapters(btn.dataset.book)));
  $("#pickerBody").scrollTop = 0;
}

// Step 2: the chapters of the chosen book.
function pickerChapters(bookId) {
  const b = BOOK_BY_ID[bookId],
    intro = INTROS[bookId];
  nameWindow(b.name, { back: true });
  $("#pickerBody").innerHTML = `${
    intro
      ? `<details class="picker-intro" open><summary>About ${esc(b.name)}</summary>
      <p>${esc(intro.about)}</p><p class="muted small-print"><strong>Written by:</strong> ${esc(intro.who)} <strong>When:</strong> ${esc(intro.when)}</p></details>`
      : ""
  }
    <button type="button" class="big-btn" id="pickStart">Start reading ${esc(b.name)} 1</button>
    <p class="testament-title">Choose a chapter</p>
    <div class="chapter-grid">${chapterButtons(b)}</div>`;
  $("#pickStart").addEventListener("click", () => pickerGo(b.id, 1));
  $("#pickerBody")
    .querySelectorAll("[data-ch]")
    .forEach((btn) => btn.addEventListener("click", () => pickerVerses(b.id, Number(btn.dataset.ch))));
  $("#pickerBody").scrollTop = 0;
}

// Step 3: the verses of the chosen chapter, or the whole chapter.
async function pickerVerses(bookId, chapter) {
  const b = BOOK_BY_ID[bookId];
  pickerBookOpen = bookId;
  nameWindow(`${b.name} ${chapter}`, { back: true });
  $("#pickerBody").innerHTML =
    `<button type="button" class="big-btn" id="pickWhole">Read all of chapter ${chapter}</button>
    <p class="testament-title">Or go to a verse</p><div class="chapter-grid" id="verseGrid"><p class="muted small-print">Loading verses…</p></div>`;
  const go = (v) => pickerGo(b.id, chapter, v);
  $("#pickWhole").addEventListener("click", () => go(0));
  // Verse count from the word list for this chapter (every verse has words).
  const rows = await loadStrongs(bookId, chapter);
  const grid = $("#verseGrid");
  if (!grid || !grid.isConnected) return;
  const n = rows ? Math.max(0, ...rows.flatMap((r) => r[5])) : 0;
  if (!n) {
    grid.innerHTML = `<p class="muted small-print">Verse numbers couldn't load. Tap "Read all of chapter ${chapter}".</p>`;
    return;
  }
  grid.innerHTML = Array.from(
    { length: n },
    (_, i) => `<button data-v="${i + 1}" aria-label="Verse ${i + 1}">${i + 1}</button>`,
  ).join("");
  grid
    .querySelectorAll("[data-v]")
    .forEach((btn) => btn.addEventListener("click", () => go(Number(btn.dataset.v))));
}

// Scroll to a verse in the open chapter and flash it so it's easy to spot.
// The first verse number showing at the top of the screen (1 if none).
export function verseInView() {
  const top = ($(".topbar")?.getBoundingClientRect().bottom || 0) + 8;
  const marks = [...$("#reader").querySelectorAll(".v, .verse-num, .chapter-num, [data-number]")];
  const m = marks.find((x) => x.getBoundingClientRect().top >= top);
  return m
    ? m.classList.contains("chapter-num")
      ? 1
      : parseInt(m.dataset.number || m.textContent, 10) || 1
    : 1;
}

// Scrolls to a verse and lights it up for a moment.
export function goToVerse(v) {
  const mark = [...$("#reader").querySelectorAll(".v, .verse-num, .chapter-num, [data-number]")].find(
    (m) => (m.classList.contains("chapter-num") ? 1 : parseInt(m.dataset.number || m.textContent, 10)) === v,
  );
  if (!mark) return;
  mark.scrollIntoView({ block: "center" });
  mark.classList.add("verse-flash");
  setTimeout(() => mark.classList.remove("verse-flash"), 2600);
}

// Chapter numbers to tap, showing which are read and which one is open.
export function chapterButtons(b) {
  const here = store.get("last");
  return Array.from({ length: b.chapters }, (_, i) => i + 1)
    .map((ch) => {
      const cls = [
        store.isRead(b.id, ch) && "is-read",
        here.book === b.id && here.chapter === ch && "is-here",
      ]
        .filter(Boolean)
        .join(" ");
      return `<button data-ch="${ch}" class="${cls}" aria-label="${esc(b.name)} ${ch}${store.isRead(b.id, ch) ? ", read" : ""}">${ch}</button>`;
    })
    .join("");
}

/* ---------- Finding a passage by typing ---------- */
export const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]/g, "");

const ALIASES = {
  psalm: "PSA",
  ps: "PSA",
  song: "SNG",
  songofsolomon: "SNG",
  canticles: "SNG",
  jn: "JHN",
  mt: "MAT",
  mk: "MRK",
  lk: "LUK",
  rev: "REV",
  revelations: "REV",
  phil: "PHP",
  philemon: "PHM",
};

// "rom 8", "1 john 3", "psalm 23", "gen" -> matching books, with the chapter if one was typed.
export function findRefs(text) {
  const m = text.trim().match(/^(.*?)(?:\s+(\d+))?(?:\s*:\s*(\d+).*)?$/);
  if (!m || !m[1].trim()) return [];
  const q = norm(m[1]);
  const ch = m[2] ? Number(m[2]) : null;
  let books = BOOKS.filter((b) => norm(b.name).startsWith(q) || b.id.toLowerCase() === q);
  if (ALIASES[q]) books = [BOOK_BY_ID[ALIASES[q]], ...books.filter((b) => b.id !== ALIASES[q])];
  if (!books.length && q.length >= 3) books = BOOKS.filter((b) => norm(b.name).includes(q));
  const verse = m[3] ? Number(m[3]) : 0;
  return books.slice(0, 6).map((b) => ({
    book: b.id,
    chapter: ch ? Math.min(Math.max(ch, 1), b.chapters) : null,
    verse,
    name: b.name,
  }));
}

// Opens the picker at the list of books.
export function openPicker() {
  $("#pickerSearch").value = "";
  pickerBooks();
  if (!picker.open) picker.showModal();
  giveNameRoom(); // it can only be measured once the window is open
}

// Straight to a chapter (and verse, like "Romans 8:28"), from any screen: quick for following a sermon.
export async function jumpTo(r) {
  if (pickNewTab || splitPick) return pickerGo(r.book, r.chapter || 1, r.verse);
  picker.close();
  return goPassage(r.book, r.chapter || 1, r.verse);
}

// The picker always keeps your place (see goPassage). From "Jump to another passage" it opens a
// new tab even for the very next chapter.
let pickNewTab = false;

// A passage was chosen: open it here, in a new tab or beside this one.
function pickerGo(book, chapter, verse = 0) {
  const newTab = pickNewTab,
    beside = splitPick;
  pickNewTab = setSplitPick(false);
  picker.close();
  if (beside) {
    if (samePlace(store.get("last"), { book, chapter })) return undefined;
    const now = store.get("last");
    addTab(book, chapter, verse);
    const t = passTabs();
    store.set("passTabs", { ...t, at: Math.max(0, tabFor(t, now.book, now.chapter)) }); // still reading the same one
    renderPassTabs();
    splitChoose(`${book}.${chapter}`);
    return undefined;
  }
  return (newTab ? openPassageTab : goPassage)(book, chapter, verse);
}

// The next passage chosen opens in a tab of its own.
export const setPickNewTab = (value) => {
  pickNewTab = value;
};

// Connects the picker's buttons and its search box. Runs once, when the app starts.
export function initPassagePicker() {
  $("#refButton").addEventListener("click", openPicker);
  $("#pickerBack").addEventListener("click", () => {
    $("#pickerSearch").value = "";
    if (pickerBookOpen) {
      const b = pickerBookOpen;
      pickerChapters(b);
      pickerBookOpen = null;
    } else pickerBooks();
  });
  $("#pickerClose").addEventListener("click", () => picker.close());
  picker.addEventListener("click", (e) => {
    if (e.target === picker) picker.close();
  });
  // Typing a passage, such as "john 3 16"
  $("#pickerSearch").addEventListener("input", () => {
    const v = $("#pickerSearch").value.trim();
    if (!v) {
      pickerBooks();
      return;
    }
    const refs = findRefs(v);
    nameWindow("Find", { back: true });
    $("#pickerBody").innerHTML = refs.length
      ? `<div class="picker-books">${refs.map((r, i) => `<button data-i="${i}">${esc(r.name)}${r.chapter ? ` ${r.chapter}${r.verse ? `:${r.verse}` : ""}` : ""}<small>${r.chapter ? "Open" : `${BOOK_BY_ID[r.book].chapters} chapters`}</small></button>`).join("")}</div>`
      : `<p class="muted">No book matches that yet.</p>`;
    $("#pickerBody")
      .querySelectorAll("[data-i]")
      .forEach((b) =>
        b.addEventListener("click", () => {
          const r = refs[Number(b.dataset.i)];
          if (r.chapter || BOOK_BY_ID[r.book].chapters === 1) jumpTo(r);
          else pickerChapters(r.book);
        }),
      );
  });
  $("#pickerSearch").addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const r = findRefs($("#pickerSearch").value)[0];
    if (!r) return;
    e.preventDefault();
    if (r.chapter || BOOK_BY_ID[r.book].chapters === 1) jumpTo(r);
    else pickerChapters(r.book);
  });
  picker.addEventListener("close", () => {
    pickNewTab = setSplitPick(false);
    $("#pickerTitle").dataset.jump = "";
  });
  // The arrows at the top: the chapter before, and the chapter after
  $("#topPrev").addEventListener("click", () => {
    const { book, chapter } = store.get("last");
    const p = neighbors(book, chapter).prev;
    if (p) openChapter(p.book, p.chapter);
  });
  $("#topNext").addEventListener("click", () => {
    const { book, chapter } = store.get("last");
    const n = neighbors(book, chapter).next;
    if (n) openChapter(n.book, n.chapter);
  });
}
