// The Lessons page: lessons for a Bible class, a devotional or a sermon. A lesson is a stack of headings,
// passages, their own words, videos and songs, moved with ▲ and ▼.
//
// Lessons are a kind of entry of their own ("lesson"), kept apart from someone's notes and journal. Anything
// added from a note, a devotional or the study notes is a copy (add-to-lesson.js), so nothing done here ever
// changes the original. "Present" shows a lesson on the whole screen (teaching-view.js).
import { $, esc } from "../core/dom.js";
import { videoUrl } from "../content/teachers.js";
import { plainText, richToText, textToRich } from "../core/richtext.js";
import { store } from "../core/store.js";
import { chooseContent } from "./add-to-lesson.js";
import { lineHtml, undoKeeper, wireDeleting } from "./delete-line.js";
import { picHtml } from "./entry-editor.js";
import { notesLocked, openLessons, unlockForm } from "./journal-lock.js";
import { fmtDate } from "./my-reading.js";
import { fillVerses, nameOf, lessonParts, lessonText, typedKey, versesHtml } from "./lesson-parts.js";
import { showView } from "./navigation.js";
import { norm } from "./passage-picker.js";
import { openTeacherVideo } from "./sermon-player.js";

// What a lesson can be for, with headings to start from. Each can be renamed, moved or taken out.
const STARTS = {
  "Bible class": ["Opening", "Read together", "Main points", "Questions for the class", "To take home"],
  Devotional: ["Read", "A thought", "To think about", "Closing prayer"],
  Sermon: ["Introduction", "Scripture", "First point", "Second point", "Third point", "Closing"],
};

let open = null; // the lesson being worked on: { id, title, parts, pics }
let search = "";
const undo = undoKeeper();
const page = () => $("#teachingPage");

const newId = () => `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const TITLE = "My lesson"; // until it's given one
const presentButton = (id) =>
  `<button type="button" class="teach-go" data-present="${esc(id)}">▶ Present</button>`;

/* ---------- Saving ---------- */

let saveTimer = 0;
const saveSoon = () => {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(keepLesson, 400);
};

// Saves the lesson being worked on. One with nothing in it isn't kept.
export function keepLesson() {
  if (!saveTimer) return;
  clearTimeout(saveTimer);
  saveTimer = 0;
  if (!open || notesLocked()) return;
  const text = lessonText(open.parts);
  if (text || open.title.trim())
    store.saveEntry(open.id, {
      kind: "lesson",
      title: open.title.trim(),
      purpose: open.purpose,
      text,
      pics: open.pics,
    });
  else if (store.entry(open.id)) store.deleteEntry(open.id);
}

/* ---------- The list of lessons ---------- */

// Draws the page: the number pad if notes are locked, the lesson being worked on, or the list.
export function renderTeaching() {
  keepLesson();
  if (notesLocked()) {
    page().replaceChildren(unlockForm("notes", renderTeaching));
    return;
  }
  if (open && !store.entry(open.id)) open = null; // deleted somewhere else
  if (open) openLesson(open.id);
  else drawList();
}

function drawList() {
  open = null;
  const all = openLessons();
  page().innerHTML = `<button type="button" class="wr-add" data-new-lesson>＋ New lesson</button>
    ${all.length ? "" : `<p class="empty">Plan a Bible class, a devotional or a sermon, then present it right from this screen.</p>`}
    ${all.length > 4 ? `<label class="notes-find"><span class="sr-only">Search my lessons</span><input type="search" id="lessonSearch" placeholder="🔍 Search my lessons" autocomplete="off" value="${esc(search)}"></label>` : ""}
    <div id="lessonList"></div>`;
  $("#lessonSearch")?.addEventListener("input", (e) => {
    search = e.target.value;
    drawRows();
  });
  drawRows();
}

function drawRows() {
  const words = search.split(/\s+/).map(norm).filter(Boolean);
  const list = openLessons().filter((e) => {
    const all = norm(`${e.title} ${e.purpose || ""} ${plainText(e.text)}`);
    return words.every((w) => all.includes(w));
  });
  const el = $("#lessonList");
  el.innerHTML = list
    .map((e) => {
      const title = e.title || TITLE;
      const passages = lessonParts(e.text).filter((p) => p.kind === "passage");
      const about = [
        e.purpose,
        fmtDate(e.updated || e.created),
        ...passages.slice(0, 2).map((p) => nameOf(p.key)),
        passages.length > 2 && `${passages.length - 2} more`,
      ].filter(Boolean);
      const row = `<button type="button" class="wr-row" data-lesson="${esc(e.id)}"><span class="wr-what"><b>${esc(title)}</b><small>${about.map(esc).join(" · ")}</small></span></button>`;
      return `<div class="ls-card">${lineHtml(row, title)}${presentButton(e.id)}</div>`;
    })
    .join("");
  if (!list.length && words.length) el.innerHTML = `<p class="empty">Nothing matches that search.</p>`;
  el.querySelectorAll("[data-lesson]").forEach((b) =>
    b.addEventListener("click", () => openLesson(b.dataset.lesson)),
  );
  wireDeleting(el, (row) => {
    undo.set(store.removeWritten("entries", row.dataset.lesson));
    drawList();
  });
  undo.showIn(el, () => {
    drawList();
  });
}

/* ---------- Working on one ---------- */

// Opens a lesson here from anywhere in the app, such as Edit while presenting it.
export function editLesson(id) {
  keepLesson();
  open = { id };
  showView("teaching");
}

// Opens a saved lesson.
function openLesson(id) {
  const e = store.entry(id);
  open = {
    id,
    title: e?.title || "",
    purpose: e?.purpose || "",
    parts: lessonParts(e?.text),
    pics: [...(e?.pics || [])],
  };
  drawLesson();
}

function newLesson() {
  open = { id: newId(), title: "", purpose: "", parts: [], pics: [] };
  drawLesson();
  $("#lessonTitle").focus();
}

const NAMES = { heading: "Heading", passage: "Passage", words: "My words", video: "Video or song" };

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
      `<div class="ee-rich ls-rich" data-words-box="${i}" contenteditable="true" role="textbox" aria-multiline="true" aria-label="My words" data-ph="Type your notes here">${textToRich(part.text, open.pics, (p) => picHtml(p, 0, false))}</div>`,
    video: () =>
      `<p class="ls-video"><a href="${esc(videoUrl(part.code))}" data-lesson-video="${i}" target="_blank" rel="noopener">▶ ${esc(part.name)}</a></p>`,
  }[part.kind]();
  return `<section class="ls-part is-${part.kind}"><div class="ls-tools"><span>${NAMES[part.kind]}</span>${button("up", "▲", "Move up", i === 0)}${button("down", "▼", "Move down", i === open.parts.length - 1)}${button("out", "✕", "Take this out")}</div>${box}</section>`;
}

function drawLesson() {
  page().innerHTML = `<div class="ls-top"><button type="button" class="wr-back" data-all-lessons>‹ All my lessons</button>${presentButton(open.id)}</div>
    <input type="text" id="lessonTitle" aria-label="Title" placeholder="Title, like The Good Shepherd" autocomplete="off" value="${esc(open.title)}">
    <div id="lessonParts"></div>
    <div class="ls-starts" id="lessonStarts" role="group" aria-label="What this lesson is for"><span>This lesson is for a:</span>${Object.keys(
      STARTS,
    )
      .map((name) => `<button type="button" data-start="${name}">${name}</button>`)
      .join("")}</div>
    <div class="ls-add" role="group" aria-label="Add to this lesson"><button type="button" data-add-part="heading">＋ Heading</button><button type="button" data-add-part="passage">＋ Passage</button><button type="button" data-add-part="words">＋ My words</button><button type="button" data-add-content>＋ Notes, videos and more</button></div>
    <p class="muted small-print">Saves by itself.</p>`;
  $("#lessonTitle").addEventListener("input", (e) => {
    open.title = e.target.value;
    saveSoon();
  });
  drawParts();
}

function drawParts() {
  const el = $("#lessonParts");
  el.innerHTML = open.parts.map(partHtml).join("");
  $("#lessonStarts").hidden = open.parts.length > 0;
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
  const box = page().querySelectorAll(".ls-part")[first];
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
  if (!part.key && !part.code && !(part.text || "").trim()) return;
  const line = document.createElement("p");
  line.className = "ls-undo";
  line.setAttribute("role", "status");
  line.innerHTML = `Taken out. <button type="button">↩ Undo</button>`;
  line.querySelector("button").addEventListener("click", () => {
    open.parts.splice(i, 0, part);
    drawParts();
    saveSoon();
  });
  const next = $("#lessonParts").children[i];
  if (next) next.before(line);
  else $("#lessonParts").append(line);
}

/* ---------- Making it work ---------- */

function onTap(event) {
  // A video plays in the app's own small window, with the lesson still there to work on.
  const video = event.target.closest("[data-lesson-video]");
  if (video) {
    event.preventDefault();
    const { name, code } = open.parts[video.dataset.lessonVideo];
    openTeacherVideo({ name, code, link: video.href });
    return;
  }
  const button = event.target.closest("button");
  if (!button) return;
  const { up, down, out, addPart, start } = button.dataset;
  if (button.matches("[data-new-lesson]")) newLesson();
  else if (button.matches("[data-all-lessons]")) {
    keepLesson();
    drawList();
    window.scrollTo(0, 0);
  } else if (button.matches("[data-add-content]")) chooseContent(open, (parts) => addParts(parts, false));
  else if (up) movePart(Number(up), -1);
  else if (down) movePart(Number(down), 1);
  else if (out) takeOut(Number(out));
  else if (addPart) addParts([{ kind: addPart, text: "" }]);
  else if (start) {
    open.purpose = start;
    addParts(
      STARTS[start].map((text) => ({ kind: "heading", text })),
      false,
    );
  }
}

// Connects the page. Runs once, when the app starts.
export function initTeachingPage() {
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
  document.addEventListener("visibilitychange", keepLesson);
}
