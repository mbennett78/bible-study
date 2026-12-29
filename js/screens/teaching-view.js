// Present: an outline, a note or a devotional, big and clear, for someone leading a Bible class,
// a devotional or a sermon.
//
// It fills the screen, with one row of buttons on top: the notes, then every passage they name. Tapping a
// passage opens the whole chapter at that verse in a split screen: below the notes, or beside them when the
// screen is wide. (On a very small phone it covers them.) Closing it leaves the notes on the very same line. The screen stays on, and if the device
// drops the app in the middle of a class, opening it again comes straight back to the same line.
import { chapterOf, devotionalAt } from "../content/devotionals.js";
import { esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { signedInUser } from "./account.js";
import { answersOn, keepAnswers } from "./devotional.js";
import { loosePics, paraInk, picHtml, quoteCardHtml } from "./entry-editor.js";
import { journalLocked, notesLocked, unlockForm } from "./journal-lock.js";
import { loadMapShapes } from "./maps.js";
import { defaultHeading } from "./my-notes.js";
import { keyRef } from "./my-reading.js";
import {
  chapterFor,
  fillVerses,
  fromKey,
  keyOf,
  nameOf,
  outlineParts,
  typedKey,
  versesHtml,
} from "./outline.js";
import { sanitize } from "./reader.js";
import { linkedParagraphs, scanRefs } from "./scripture-links.js";
import { editOutline, keepOutline } from "./teaching-page.js";

const SAVED = "bible-study:teaching"; // stays on this device
const CLASS_TIME = 3 * 60 * 60e3; // after this long, the same notes start from the top again
const SIZES = { least: 18, most: 48, step: 3 };

const sheet = document.createElement("dialog");

// The class going on now:
//   from     { entry: "e12" } for an outline or note, or { devotional: "RUT.2" }
//   tab      "notes", or the passage that's open, such as "JHN.10.1.18"
//   added    passages typed in during the class
//   places   where each one is scrolled to: { notes: { block: 12, part: 0.4 } }
let now = null;
let lesson = null; // { title, html, passages }, made from the note or devotional
let touched = 0; // when the screen was last used

/* ---------- What is being taught ---------- */

// The words of a note. A line that is only a passage shows its verses right there.
const wordsHtml = (e) =>
  outlineParts(e.text)
    .map((part) => {
      if (part.kind === "passage") return versesHtml(part.key);
      return paraInk(part.kind === "heading" ? `## ${part.text}` : part.text, e.pics, linkedParagraphs);
    })
    .join("");

// A saved note: its verse cards, words and pictures, and every passage named anywhere in it.
function lessonFromNote(id) {
  const e = store.entry(id);
  if (!e) return null;
  const pictures = loosePics(e);
  const inPictures = (e.pics || []).map((p) => p.text || (p.rows || []).flat().join(" ; ")).join(" ; ");
  const cards = (e.quotes || []).map((q) => {
    const [book, chapter, verses = ""] = String(q.ref).split(".");
    const [verse, end] = verses.split("-").map(Number);
    return { book, chapter: Number(chapter), verse, end };
  });
  const filedUnder = e.ref && !e.passage ? [keyRef(e.ref)] : [];
  return {
    outline: e.kind === "class",
    title: e.title || defaultHeading(e),
    html: `${(e.quotes || []).map((q, i) => quoteCardHtml(q, i, false)).join("")}
      <div class="nf-${esc(e.font || "classic")}">${wordsHtml(e)}</div>
      ${pictures.length ? `<div class="ee-pics">${pictures.map((p, i) => picHtml(p, i, false)).join("")}</div>` : ""}`,
    passages: [
      ...scanRefs(e.passage),
      ...filedUnder,
      ...cards,
      ...scanRefs(`${e.title || ""} ; ${e.text || ""} ; ${inPictures}`),
    ],
  };
}

// A devotional: its questions and reading, with whatever they wrote under each question.
function lessonFromDevotional(ref) {
  const d = devotionalAt(ref);
  if (!d) return null;
  const chapter = keyRef(chapterOf(ref));
  const [verse, end] = String(d.verse).split("-").map(Number);
  const mine = journalLocked() ? [] : answersOn(ref);
  const question = ({ about, ask }) => {
    const answer = mine.find((e) => e.title === ask)?.text;
    return `${about ? `<p class="tc-about">${esc(about)}</p>` : ""}<p class="tc-ask">${esc(ask)}</p>${answer ? `<div class="tc-mine">${linkedParagraphs(answer)}</div>` : ""}`;
  };
  const part = (heading, html) => (html ? `<h4 class="note-h">${heading}</h4>${html}` : "");
  return {
    title: d.title,
    html: `${part("Think about it", d.think.map(question).join(""))}
      ${part("Read", `<blockquote>“${esc(d.quote)}” <cite>${esc(chapter.name)}:${esc(d.verse)}, BSB</cite></blockquote>${linkedParagraphs(d.read)}`)}
      ${part("To reflect on", question({ ask: d.reflect }))}
      ${part("More questions", (d.extra || []).map(question).join(""))}`,
    passages: [{ ...chapter, verse, end }, ...scanRefs(d.read)],
  };
}

/* ---------- Keeping the place ---------- */

const stage = () => sheet.querySelector(".tc-stage"); // where the notes scroll
const passage = () => sheet.querySelector(".tc-passage"); // where an open chapter scrolls
const blocksIn = (box) => [...box.querySelectorAll("p, h3, h4, li, blockquote, .ee-pics")];

// Notes which paragraph is at the top of the notes ("notes") or of a passage, and how far into it. That
// holds true at any text size, and after the device is turned.
function notePlace(tab, box) {
  const top = box.getBoundingClientRect().top;
  const all = blocksIn(box);
  const block = all.findIndex((b) => b.getBoundingClientRect().bottom > top + 1);
  if (block < 0) return;
  const at = all[block].getBoundingClientRect();
  now.places[tab] = { block, part: (top - at.top) / (at.height || 1) };
}

// Scrolls back to the place that was noted.
function backToPlace(tab, box) {
  const place = now.places[tab];
  const block = place && blocksIn(box)[place.block];
  if (!block) return;
  const at = block.getBoundingClientRect();
  box.scrollTop += at.top + at.height * place.part - box.getBoundingClientRect().top;
}

// Both sides, after the words change size or the device is turned.
function backToPlaces() {
  if (!lesson) return;
  backToPlace("notes", stage());
  if (now.tab !== "notes") backToPlace(now.tab, passage());
}

// Puts something at the top of the side it's in.
function toTop(box, el, gap) {
  box.scrollTop += el.getBoundingClientRect().top - box.getBoundingClientRect().top - gap;
}

// Remembers the class on this device, in case the app is closed in the middle of it.
let saveTimer = 0;
function remember(open = true) {
  clearTimeout(saveTimer);
  try {
    localStorage.setItem(
      SAVED,
      JSON.stringify({ ...now, open, at: Date.now(), who: signedInUser?.id || "" }),
    );
  } catch {
    /* no room: the class goes on, it just can't be picked up again */
  }
}

// The class this person was teaching within the last few hours, or null.
function remembered() {
  try {
    const was = JSON.parse(localStorage.getItem(SAVED));
    return was && Date.now() - was.at < CLASS_TIME && was.who === (signedInUser?.id || "") ? was : null;
  } catch {
    return null;
  }
}

/* ---------- Keeping the screen on ---------- */

let awake = null;
async function stayAwake(on) {
  try {
    await awake?.release();
    awake = null;
    if (on && "wakeLock" in navigator) awake = await navigator.wakeLock.request("screen");
    if (!sheet.open) awake?.release(); // closed while it was asking
  } catch {
    /* not every device can */
  }
}

// Is a class going on? Someone may talk for an hour without touching the screen, so the app mustn't go
// back to Home by itself. Left open and forgotten, it stops counting.
export const teachingNow = () => sheet.open && Date.now() - touched < CLASS_TIME;

/* ---------- What it looks like ---------- */

const topHtml = (title, edit = false) =>
  `<div class="ws-head tc-top"><h2>${esc(title)}</h2>${edit ? `<button type="button" class="tc-size" data-edit>✏️ Edit</button>` : ""}<button type="button" class="tc-size" data-size="-1" aria-label="Smaller words">A−</button><button type="button" class="tc-size" data-size="1" aria-label="Bigger words">A+</button><button type="button" class="ws-close" aria-label="Close">✕</button></div>`;

// Draws everything: the title and text size, the row of buttons, the notes, and room for a passage.
function draw() {
  if (now.from.entry && notesLocked()) {
    sheet.innerHTML = `${topHtml("My notes")}<div class="tc-stage"></div>`;
    stage().append(unlockForm("notes", draw));
    return;
  }
  lesson = now.from.entry ? lessonFromNote(now.from.entry) : lessonFromDevotional(now.from.devotional);
  if (!lesson) {
    sheet.close();
    return;
  }
  sheet.innerHTML = `${topHtml(lesson.title, lesson.outline)}
    <nav class="tc-tabs" aria-label="My notes and passages"></nav>
    <form class="tc-find" hidden><input type="text" aria-label="Another passage" placeholder="Like Romans 8:28" autocomplete="off" enterkeyhint="go"><button type="submit">Open</button><p role="status"></p></form>
    <div class="tc-body">
      <section class="tc-side"><div class="tc-stage" tabindex="0" role="region" aria-label="My notes"><div class="tc-page tc-notes">${lesson.html}</div></div>${outlineHtml()}</section>
      <section class="tc-side tc-open" hidden><div class="tc-bar"><h3></h3><button type="button" class="tc-shut" data-tab="notes">✕ Close passage</button></div><div class="tc-passage" tabindex="0" role="region" aria-label="Passage"></div></section>
    </div>`;
  setSize(store.get("teachSize"));
  stage().addEventListener("scroll", () => onScroll("notes", stage()), { passive: true });
  passage().addEventListener("scroll", () => onScroll(now.tab, passage()), { passive: true });
  sheet.querySelector(".tc-find").addEventListener("submit", openTyped);
  backToPlaces();
  show(now.tab);
  fillVerses(stage()).then(() => sheet.open && backToPlaces());
}

// Notes with headings get a menu for jumping between them.
function outlineHtml() {
  const box = document.createElement("div");
  box.innerHTML = lesson.html;
  const headings = [...box.querySelectorAll(".note-h")];
  if (headings.length < 2) return "";
  return `<div class="tc-foot"><label>Outline <select data-heading><option value="">Go to a part…</option>${headings.map((h, i) => `<option value="${i}">${esc(h.textContent)}</option>`).join("")}</select></label></div>`;
}

// Every passage button, each one once: those in the notes, then any typed in.
const passageKeys = () => [...new Set([...lesson.passages.map(keyOf), ...now.added])];

function drawTabs() {
  const tab = (key, words) =>
    `<button type="button" data-tab="${key}"${key === now.tab ? ` aria-current="page"` : ""}>${esc(words)}</button>`;
  const row = sheet.querySelector(".tc-tabs");
  row.innerHTML = `${tab("notes", "📝 My notes")}${passageKeys()
    .map((key) => tab(key, nameOf(key)))
    .join("")}<button type="button" data-find aria-expanded="false">＋ Passage</button>`;
  const on = row.querySelector("[aria-current]");
  row.scrollLeft = on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
}

// Opens a passage, or, for "notes", closes the one that's open. A passage opens at its verse the first
// time, and after that wherever it was left. "atVerse" always goes to the verse.
async function show(tab, { atVerse = false } = {}) {
  now.tab = tab;
  if (atVerse) delete now.places[tab];
  drawTabs();
  toggleFind(false);
  sheet.querySelector(".tc-open").hidden = tab === "notes";
  sheet.querySelector(".tc-body").classList.toggle("is-split", tab !== "notes");
  backToPlace("notes", stage()); // the notes have more room now, or less
  remember();
  if (tab === "notes") {
    passage().innerHTML = "";
    stage().focus({ preventScroll: true });
    return;
  }
  sheet.querySelector(".tc-bar h3").textContent = nameOf(tab.split(".").slice(0, 2).join("."));
  await fillPassage(tab);
  if (now?.tab !== tab) return; // something else was tapped while it loaded
  passage().scrollTop = 0;
  if (now.places[tab]) backToPlace(tab, passage());
  markVerses(fromKey(tab), !now.places[tab]);
}

// The whole chapter.
async function fillPassage(tab) {
  const { book, chapter } = fromKey(tab);
  const page = (html) => {
    if (now?.tab === tab) passage().innerHTML = `<div class="tc-page tc-bible">${html}</div>`;
  };
  page(`<p class="muted">Loading…</p>`);
  try {
    const found = await chapterFor(book, chapter);
    page(
      `<div class="reader">${sanitize(found.html)}</div><p class="tc-credit">${esc(found.copyright || "")}</p>`,
    );
  } catch {
    page(
      `<p>This passage couldn't load just now. Check the internet connection, then tap its button again.</p>`,
    );
  }
}

// Marks the numbers of the verses that were asked for, and goes to the first one.
function markVerses({ verse, end }, go) {
  if (!verse) return;
  const numberOn = (m) => parseInt(m.dataset.number || m.textContent, 10);
  const wanted = [...passage().querySelectorAll(".v, .verse-num, [data-number]")].filter(
    (m) => numberOn(m) >= verse && numberOn(m) <= (end || verse),
  );
  wanted.forEach((m) => m.classList.add("tc-wanted"));
  if (go && wanted.length && verse > 1) toTop(passage(), wanted[0], 14);
}

// The words' size, kept for next time. The same line stays at the top.
function setSize(size) {
  const px = Math.min(SIZES.most, Math.max(SIZES.least, size));
  if (px !== store.get("teachSize")) store.set("teachSize", px);
  sheet.style.setProperty("--teach-size", `${px}px`);
  sheet.querySelector('[data-size="-1"]').disabled = px === SIZES.least;
  sheet.querySelector('[data-size="1"]').disabled = px === SIZES.most;
  backToPlaces();
}

// The box for typing another passage.
function toggleFind(open) {
  const form = sheet.querySelector(".tc-find");
  form.hidden = !open;
  form.querySelector("[role=status]").textContent = "";
  sheet.querySelector("[data-find]").setAttribute("aria-expanded", String(open));
  if (open) form.querySelector("input").focus();
}

// Someone typed a passage, such as "Romans 8:28-30".
function openTyped(event) {
  event.preventDefault();
  const box = event.target.querySelector("input");
  const key = typedKey(box.value);
  if (!key) {
    event.target.querySelector("[role=status]").textContent = "Type a book and chapter, like Romans 8.";
    return;
  }
  box.value = "";
  box.blur(); // puts the keyboard away
  openPassage(key);
}

function openPassage(key) {
  if (!passageKeys().includes(key)) now.added.push(key);
  show(key, { atVerse: true });
}

/* ---------- Making it work ---------- */

function onScroll(tab, box) {
  if (!now) return;
  touched = Date.now();
  notePlace(tab, box);
  clearTimeout(saveTimer);
  saveTimer = setTimeout(remember, 300);
}

function onTap(event) {
  touched = Date.now();
  const button = event.target.closest("button");
  if (!button) return;
  const { tab, size, peek } = button.dataset;
  if (button.matches(".ws-close")) sheet.close();
  else if (button.matches("[data-edit]")) {
    const { entry } = now.from;
    sheet.close();
    editOutline(entry);
  } else if (tab) {
    if (tab !== now.tab) show(tab);
  } else if (size) setSize(store.get("teachSize") + Number(size) * SIZES.step);
  else if (button.matches("[data-find]")) toggleFind(sheet.querySelector(".tc-find").hidden);
  else if (peek) openPassage(peek); // elsewhere in the app these open a small window
}

// Fetches the passages ahead of time, one after another, so they open at once, and with no signal.
async function readyPassages() {
  for (const key of passageKeys()) {
    const { book, chapter } = fromKey(key);
    if (!sheet.open) return;
    try {
      await chapterFor(book, chapter);
    } catch {
      /* it's asked for again when it's tapped */
    }
  }
}

// Opens an outline, a note or a devotional for teaching. In the middle of a class, it opens where it was left.
async function teach(from) {
  keepOutline(); // whatever was just typed comes along
  keepAnswers();
  const was = remembered();
  now =
    was && JSON.stringify(was.from) === JSON.stringify(from)
      ? { from, tab: was.tab, added: was.added, places: was.places }
      : { from, tab: "notes", added: [], places: {} };
  touched = Date.now();
  await loadMapShapes();
  if (!sheet.open) sheet.showModal();
  draw();
  if (!sheet.open) return;
  stage().focus({ preventScroll: true }); // so arrow keys and a presenter's clicker scroll the words
  stayAwake(true);
  if (lesson) readyPassages();
}

// The app was closed or restarted during a class: go straight back to it.
export function resumeTeaching() {
  const was = remembered();
  if (!was?.open || document.querySelector("dialog[open]")) return;
  if (was.from.entry && store.entry(was.from.entry)) teach(was.from);
}

// Connects the window and every "Present" button. Runs once, when the app starts.
export function initTeachingView() {
  sheet.className = "word-sheet teach-sheet";
  sheet.setAttribute("aria-label", "Teach from my notes");
  document.body.append(sheet);
  sheet.addEventListener("click", onTap);
  sheet.addEventListener("change", (e) => {
    if (!e.target.matches("[data-heading]") || !e.target.value) return;
    toTop(stage(), stage().querySelectorAll(".note-h")[e.target.value], 10);
    e.target.value = "";
  });
  sheet.addEventListener("close", () => {
    remember(false);
    stayAwake(false);
    sheet.innerHTML = ""; // nothing private stays in the page once it's closed
    now = null;
    lesson = null;
  });
  window.addEventListener("resize", backToPlaces);
  document.addEventListener("visibilitychange", () => {
    // The device lets the screen sleep again whenever the app is put away.
    if (sheet.open && document.visibilityState === "visible") stayAwake(true);
  });
  document.addEventListener("click", (e) => {
    const { teach: entry, teachDevotional: devotional } =
      e.target.closest?.("[data-teach], [data-teach-devotional]")?.dataset || {};
    if (entry || devotional) teach(entry ? { entry } : { devotional });
  });
}
