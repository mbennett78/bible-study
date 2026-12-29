// The Teaching page: making an outline for a Bible class, a devotional or a sermon, and finding the ones
// made before. An outline is a stack of headings, passages and their own words, moved with ▲ and ▼.
// It's saved as a Bible class note (see outline.js), so it's also in My Notes, backs up, prints and
// locks like any other note. "Present" shows it on the whole screen (teaching-view.js).
import { $, esc } from "../core/dom.js";
import { picTag, plainText, richToText, textToRich } from "../core/richtext.js";
import { store } from "../core/store.js";
import { lineHtml, undoKeeper, wireDeleting } from "./delete-line.js";
import { loosePics, picHtml, quoteCardHtml } from "./entry-editor.js";
import { notesLocked, openEntries, unlockForm } from "./journal-lock.js";
import { KIND, NOTE_KINDS } from "./journal.js";
import { defaultHeading, renderNotesList, teachButton } from "./my-notes.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { fillVerses, nameOf, outlineParts, outlineText, typedKey, versesHtml } from "./outline.js";
import { showView } from "./navigation.js";
import { norm } from "./passage-picker.js";

// Headings to start from. Each can be renamed, moved or taken out.
const STARTS = {
  "Bible class": ["Opening", "Read together", "Main points", "Questions for the class", "To take home"],
  Devotional: ["Read", "A thought", "To think about", "Closing prayer"],
  Sermon: ["Introduction", "Scripture", "First point", "Second point", "Third point", "Closing"],
};

let open = null; // the outline being worked on: { id, title, parts, pics }
let search = "";
const undo = undoKeeper();
const page = () => $("#teachingPage");

const newId = () => `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const outlines = () => openEntries().filter((e) => e.kind === "class");

/* ---------- Saving ---------- */

let saveTimer = 0;
const saveSoon = () => {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(keepOutline, 400);
};

// Saves the outline being worked on. One with nothing in it isn't kept.
export function keepOutline() {
  if (!saveTimer) return;
  clearTimeout(saveTimer);
  saveTimer = 0;
  if (!open || notesLocked()) return;
  const text = outlineText(open.parts);
  if (text || open.title.trim() || open.quotes.length)
    store.saveEntry(open.id, { kind: "class", title: open.title.trim(), text, pics: open.pics });
  else if (store.entry(open.id)) store.deleteEntry(open.id);
}

/* ---------- The list of outlines ---------- */

// Draws the page: the number pad if notes are locked, the outline being worked on, or the list.
export function renderTeaching() {
  keepOutline();
  if (notesLocked()) {
    page().replaceChildren(unlockForm("notes", renderTeaching));
    return;
  }
  if (open && !store.entry(open.id)) open = null; // deleted somewhere else
  if (open) openOutline(open.id);
  else drawList();
}

function drawList() {
  open = null;
  const all = outlines();
  page().innerHTML = `<button type="button" class="wr-add" data-new-outline>＋ New outline</button>
    ${all.length ? "" : `<p class="empty">Plan a Bible class, a devotional or a sermon, then present it right from this screen.</p>`}
    ${all.length > 4 ? `<label class="notes-find"><span class="sr-only">Search my outlines</span><input type="search" id="outlineSearch" placeholder="🔍 Search my outlines" autocomplete="off" value="${esc(search)}"></label>` : ""}
    <div id="outlineList"></div>`;
  $("#outlineSearch")?.addEventListener("input", (e) => {
    search = e.target.value;
    drawRows();
  });
  drawRows();
}

function drawRows() {
  const words = search.split(/\s+/).map(norm).filter(Boolean);
  const list = outlines().filter((e) => {
    const all = norm(`${e.title} ${e.passage || ""} ${plainText(e.text)}`);
    return words.every((w) => all.includes(w));
  });
  const el = $("#outlineList");
  el.innerHTML = list
    .map((e) => {
      const title = e.title || defaultHeading(e);
      const passages = outlineParts(e.text).filter((p) => p.kind === "passage");
      const about = [
        fmtDate(e.updated || e.created),
        ...passages.slice(0, 2).map((p) => nameOf(p.key)),
        passages.length > 2 && `${passages.length - 2} more`,
      ].filter(Boolean);
      const row = `<button type="button" class="wr-row" data-outline="${esc(e.id)}"><span class="wr-what"><b>${esc(title)}</b><small>${about.map(esc).join(" · ")}</small></span></button>`;
      return `<div class="ol-card">${lineHtml(row, title)}${teachButton(e.id)}</div>`;
    })
    .join("");
  if (!list.length && words.length) el.innerHTML = `<p class="empty">Nothing matches that search.</p>`;
  el.querySelectorAll("[data-outline]").forEach((b) =>
    b.addEventListener("click", () => openOutline(b.dataset.outline)),
  );
  wireDeleting(el, (row) => {
    undo.set(store.removeWritten("entries", row.dataset.outline));
    changed();
    drawList();
  });
  undo.showIn(el, () => {
    changed();
    drawList();
  });
}

// My Notes lists outlines too.
const changed = () => renderNotesList();

/* ---------- Working on one ---------- */

// Opens an outline here from anywhere in the app, such as Edit while presenting it.
export function editOutline(id) {
  keepOutline();
  open = { id };
  showView("teaching");
}

// Opens a saved outline.
function openOutline(id) {
  const e = store.entry(id);
  open = {
    id,
    title: e?.title || "",
    parts: outlineParts(e?.text),
    pics: [...(e?.pics || [])],
    quotes: e?.quotes || [],
    about: [e?.speaker, e?.passage].filter(Boolean).join(" · "),
  };
  drawOutline();
}

function newOutline() {
  open = { id: newId(), title: "", parts: [], pics: [], quotes: [], about: "" };
  drawOutline();
  $("#outlineTitle").focus();
}

const NAMES = { heading: "Heading", passage: "Passage", words: "My words" };

// One part: what it is, buttons to move it or take it out, and its box.
function partHtml(part, i) {
  const button = (act, sign, words, off) =>
    `<button type="button" data-${act}="${i}" aria-label="${words}"${off ? " disabled" : ""}>${sign}</button>`;
  const box = {
    heading: () =>
      `<input type="text" data-heading-box="${i}" aria-label="Heading" placeholder="A heading" autocomplete="off" value="${esc(part.text || "")}">`,
    passage: () =>
      `<input type="text" data-passage-box="${i}" aria-label="Passage" placeholder="Like John 10:11-16" autocomplete="off" value="${part.key ? esc(nameOf(part.key)) : ""}"><div data-passage-words="${i}">${part.key ? versesHtml(part.key) : ""}</div>`,
    words: () =>
      `<div class="ee-rich ol-rich" data-words-box="${i}" contenteditable="true" role="textbox" aria-multiline="true" aria-label="My words" data-ph="Type your notes here">${textToRich(part.text, open.pics, (p) => picHtml(p, 0, false))}</div>`,
  }[part.kind]();
  return `<section class="ol-part is-${part.kind}"><div class="ol-tools"><span>${NAMES[part.kind]}</span>${button("up", "▲", "Move up", i === 0)}${button("down", "▼", "Move down", i === open.parts.length - 1)}${button("out", "✕", "Take this out")}</div>${box}</section>`;
}

function drawOutline() {
  page().innerHTML = `<div class="ol-top"><button type="button" class="wr-back" data-all-outlines>‹ All my outlines</button>${teachButton(open.id)}</div>
    <input type="text" id="outlineTitle" aria-label="Title" placeholder="Title, like The Good Shepherd" autocomplete="off" value="${esc(open.title)}">
    ${open.about ? `<p class="muted">${esc(open.about)}</p>` : ""}
    ${open.quotes.map((q, i) => quoteCardHtml(q, i, false)).join("")}
    <div id="outlineParts"></div>
    <div class="ol-starts" id="outlineStarts" role="group" aria-label="Start with ready-made headings"><span>Start with headings for a:</span>${Object.keys(
      STARTS,
    )
      .map((name) => `<button type="button" data-start="${name}">${name}</button>`)
      .join("")}</div>
    <div class="ol-add" role="group" aria-label="Add to this outline"><button type="button" data-add-part="heading">＋ Heading</button><button type="button" data-add-part="passage">＋ Passage</button><button type="button" data-add-part="words">＋ My words</button><button type="button" data-from-notes>＋ From my notes</button></div>
    <p class="muted small-print">Saves by itself.</p>`;
  $("#outlineTitle").addEventListener("input", (e) => {
    open.title = e.target.value;
    saveSoon();
  });
  drawParts();
}

function drawParts() {
  const el = $("#outlineParts");
  el.innerHTML = open.parts.map(partHtml).join("");
  $("#outlineStarts").hidden = open.parts.length > 0;
  el.querySelectorAll("[data-words-box]").forEach(showIfEmpty);
  fillVerses(el);
}

// An empty writing box shows its hint.
const showIfEmpty = (box) =>
  box.classList.toggle("is-empty", !box.textContent.trim() && !box.querySelector(".ee-inl"));

// Something was typed in one of the boxes.
function onType(event) {
  const { headingBox, wordsBox } = event.target.dataset;
  if (headingBox) open.parts[headingBox].text = event.target.value;
  else if (wordsBox) {
    open.parts[wordsBox].text = richToText(event.target);
    showIfEmpty(event.target);
  } else return;
  saveSoon();
}

// A passage was typed: tidy its name ("jn 3:16" becomes "John 3:16") and show its verses.
function onPassage(event) {
  const i = event.target.dataset.passageBox;
  if (!i) return;
  const typed = event.target.value.trim();
  const key = typed ? typedKey(typed) : null;
  open.parts[i].key = key;
  const spot = page().querySelector(`[data-passage-words="${i}"]`);
  spot.innerHTML = key
    ? versesHtml(key)
    : typed
      ? `<p>Type a book, chapter and verse, like John 10:11-16.</p>`
      : "";
  if (key) event.target.value = nameOf(key);
  fillVerses(spot);
  saveSoon();
}

// Adds parts at the end, and gets ready to type in the first one's box.
function addParts(parts, focus = true) {
  const first = open.parts.length;
  open.parts.push(...parts);
  drawParts();
  saveSoon();
  const box = page().querySelectorAll(".ol-part")[first];
  box?.scrollIntoView({ block: "center" });
  if (focus) box?.querySelector("input, [contenteditable]").focus();
}

function movePart(i, by) {
  const [part] = open.parts.splice(i, 1);
  open.parts.splice(i + by, 0, part);
  drawParts();
  saveSoon();
  // The same button, on the part that moved, so it can be tapped again.
  const again = page().querySelector(`[data-${by < 0 ? "up" : "down"}="${i + by}"]`);
  (again.disabled ? again.parentElement.querySelector("button:enabled") : again).focus();
}

// Takes a part out, and offers it back.
function takeOut(i) {
  const [part] = open.parts.splice(i, 1);
  drawParts();
  saveSoon();
  if (!part.key && !(part.text || "").trim()) return;
  const line = document.createElement("p");
  line.className = "ol-undo";
  line.setAttribute("role", "status");
  line.innerHTML = `Taken out. <button type="button">↩ Undo</button>`;
  line.querySelector("button").addEventListener("click", () => {
    open.parts.splice(i, 0, part);
    drawParts();
    saveSoon();
  });
  const next = $("#outlineParts").children[i];
  if (next) next.before(line);
  else $("#outlineParts").append(line);
}

/* ---------- From my notes ---------- */

const picker = document.createElement("dialog");

// Every note, journal entry and devotional answer that isn't locked, but not this outline.
const addable = () => openEntries().filter((e) => e.id !== open.id && e.kind !== "resolution");

// A note's contents as parts: its title as a heading, its verse cards as passages, then its words. Its
// pictures get new numbers, so they never mix with the ones already here.
function partsFromNote(e) {
  let text = e.text || "";
  for (const p of loosePics(e)) text += `\n${p.n == null ? "" : picTag(p)}`;
  for (const p of e.pics || []) {
    if (p.n == null) continue;
    const copy = {
      ...p,
      n: 1 + Math.max(0, ...open.pics.filter((x) => x.t === p.t).map((x) => Number(x.n) || 0)),
    };
    open.pics.push(copy);
    text = text.replace(`${picTag(p)}`, () => `\u0000${picTag(copy)}`);
  }
  const quotes = (e.quotes || []).flatMap((q) => {
    const [book, chapter, verses = ""] = String(q.ref).split(".");
    const [verse, end = 0] = verses.split("-").map(Number);
    return [
      { kind: "passage", key: `${book}.${Number(chapter)}.${verse || 0}.${end}` },
      ...(q.note ? [{ kind: "words", text: q.note }] : []),
    ];
  });
  const title = e.title || (NOTE_KINDS.includes(e.kind) ? defaultHeading(e) : "");
  return [
    ...(title ? [{ kind: "heading", text: title }] : []),
    ...quotes,
    ...outlineParts(text.replaceAll("\u0000", "")),
  ];
}

function openPicker() {
  const all = addable();
  picker.innerHTML = `<div class="ws-head"><h2>Add from my notes</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <p class="muted" id="fromSaid" role="status">Tap a note to copy it into this outline. The note itself stays as it is.</p>
    ${all.length > 5 ? `<label class="notes-find"><span class="sr-only">Search</span><input type="search" id="fromSearch" placeholder="🔍 Search" autocomplete="off"></label>` : ""}
    <div id="fromList"></div>`;
  const draw = () => {
    const words = ($("#fromSearch")?.value || "").split(/\s+/).map(norm).filter(Boolean);
    const list = all.filter((e) => {
      const has = norm(
        `${e.title || ""} ${e.passage || ""} ${e.ref ? keyRef(e.ref).name : ""} ${plainText(e.text)}`,
      );
      return words.every((w) => has.includes(w));
    });
    $("#fromList").innerHTML =
      list
        .map((e) => {
          const said = plainText(e.text).trim().split("\n")[0].slice(0, 80);
          const title = e.title || said || defaultHeading(e);
          return `<button type="button" class="wr-row" data-from="${esc(e.id)}"><span class="wr-what"><b>${esc(title)}</b><small>${KIND[e.kind]?.icon || ""} ${[KIND[e.kind]?.label, e.ref && keyRef(e.ref).name, fmtDate(e.created)].filter(Boolean).map(esc).join(" · ")}</small></span></button>`;
        })
        .join("") || `<p class="empty">${all.length ? "Nothing matches that search." : "No notes yet."}</p>`;
  };
  draw();
  $("#fromSearch")?.addEventListener("input", draw);
  picker.showModal();
}

function onPick(event) {
  if (event.target.closest(".ws-close")) return picker.close();
  const button = event.target.closest("[data-from]");
  if (!button) return;
  const parts = partsFromNote({ id: button.dataset.from, ...store.entry(button.dataset.from) });
  picker.close();
  addParts(parts, false);
}

/* ---------- Making it work ---------- */

function onTap(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const { up, down, out, addPart, start } = button.dataset;
  if (button.matches("[data-new-outline]")) newOutline();
  else if (button.matches("[data-all-outlines]")) {
    keepOutline();
    changed();
    drawList();
    window.scrollTo(0, 0);
  } else if (button.matches("[data-from-notes]")) openPicker();
  else if (up) movePart(Number(up), -1);
  else if (down) movePart(Number(down), 1);
  else if (out) takeOut(Number(out));
  else if (addPart) addParts([{ kind: addPart, text: "" }]);
  else if (start)
    addParts(
      STARTS[start].map((text) => ({ kind: "heading", text })),
      false,
    );
}

// Connects the page. Runs once, when the app starts.
export function initTeachingPage() {
  picker.className = "word-sheet from-notes";
  picker.setAttribute("aria-label", "Add from my notes");
  document.body.append(picker);
  picker.addEventListener("click", onPick);
  const el = page();
  el.addEventListener("click", onTap);
  el.addEventListener("input", onType);
  el.addEventListener("change", onPassage);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("input")) e.target.blur(); // done: puts the keyboard away
  });
  // Pasted words come in plain, without a website's fonts and colors.
  el.addEventListener("paste", (e) => {
    const words = e.target.closest("[data-words-box]") && e.clipboardData?.getData("text/plain");
    if (!words) return;
    e.preventDefault();
    document.execCommand("insertText", false, words);
  });
  document.addEventListener("visibilitychange", keepOutline);
}
