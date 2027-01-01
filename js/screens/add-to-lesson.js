// Adding to a lesson, from two sides:
//   - In a lesson, "Notes, videos and more" lists what there is for its passages.
//   - On a note, a devotional or a verse, "Add to a lesson" asks which lesson.
// Whatever is added is a copy. The note or devotional it came from is never changed or moved.
import { chapterOf, devotionalAt, loadDevotionals } from "../content/devotionals.js";
import { loadBookNotes } from "../content/notes.js";
import { SONGS } from "../content/songs.js";
import { LIBRARY, readVideos } from "../content/teachers.js";
import { BOOK_BY_ID } from "../core/books.js";
import { esc } from "../core/dom.js";
import { picTag, plainText } from "../core/richtext.js";
import { store } from "../core/store.js";
import { answersOn, keepAnswers } from "./devotional.js";
import { loosePics } from "./entry-editor.js";
import { journalLocked, notesLocked, openEntries, openLessons, unlockForm } from "./journal-lock.js";
import { KIND, NOTE_KINDS } from "./journal.js";
import { fromKey, lessonParts, lessonText, nameOf, typedKey } from "./lesson-parts.js";
import { defaultHeading } from "./my-notes.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { norm } from "./passage-picker.js";
import { notesFor } from "./reader.js";
import { songsFor } from "./songs.js";
import { editLesson, keepLesson } from "./teaching-page.js";

const sheet = document.createElement("dialog");
const heading = (text) => ({ kind: "heading", text });
const words = (text) => ({ kind: "words", text });

/* ---------- Copies, as parts of a lesson ---------- */

// A note: its title as a heading, its verse cards as passages, then its words. Its pictures are copied into
// "pics", the lesson's own, with new numbers so they never mix with the ones already there.
function fromNote(id, pics) {
  const e = store.entry(id);
  const [first, ...rest] = String(e.text || "").split(/(?=\n)/);
  const loose = loosePics({ ...e }).filter((p) => p.n != null);
  let text = [first, ...rest, ...loose.map((p) => `\n${picTag(p)}`)].join("");
  for (const p of e.pics || []) {
    if (p.n == null) continue;
    const used = pics.filter((x) => x.t === p.t).map((x) => Number(x.n) || 0);
    const copy = { ...p, n: 1 + Math.max(0, ...used) };
    pics.push(copy);
    text = text.replace(picTag(p), () => `\u0000${picTag(copy)}`); // marked, so it isn't changed twice
  }
  const verses = (e.quotes || []).flatMap((q) => {
    const [book, chapter, numbers = ""] = String(q.ref).split(".");
    const [verse, end = 0] = numbers.split("-").map(Number);
    return [
      { kind: "passage", key: `${book}.${Number(chapter)}.${verse || 0}.${end}` },
      ...(q.note ? [words(q.note)] : []),
    ];
  });
  const title = e.title || (NOTE_KINDS.includes(e.kind) ? defaultHeading(e) : "");
  return [...(title ? [heading(title)] : []), ...verses, ...lessonParts(text.replaceAll("\u0000", ""))];
}

// A devotional: its questions and reading, with whatever they wrote under each question.
function fromDevotional(ref) {
  const d = devotionalAt(ref),
    mine = journalLocked() ? [] : answersOn(ref);
  const question = ({ about, ask }) => {
    const answer = mine.find((e) => e.title === ask)?.text;
    return words([about, `**${ask}**`, answer].filter(Boolean).join("\n"));
  };
  const { name } = keyRef(chapterOf(ref));
  return [
    heading(d.title),
    // A study path's own focus comes first, for a part that has it.
    ...(d.focus
      ? [
          heading(d.focus.title),
          ...lessonParts(`${keyRef(d.focus.at).name}:${d.focus.verses}`),
          words(d.focus.read),
          ...d.focus.asks.map(([about, ask]) => question({ about, ask })),
          ...(d.focus.outside
            ? [
                heading(d.focus.outside.title),
                words([d.focus.outside.read, d.focus.outside.more].filter(Boolean).join(" ")),
              ]
            : []),
          ...(d.focus.connect
            ? [
                heading(d.focus.connect.title),
                ...lessonParts(`${keyRef(d.focus.connect.at).name}:${d.focus.connect.verses}`),
                words(d.focus.connect.read),
                ...(d.focus.side ? [heading(d.focus.side.title), words(d.focus.side.read)] : []),
              ]
            : []),
        ]
      : []),
    ...d.think.map(question),
    ...lessonParts(`${name}:${d.verse}`),
    words(d.read),
    question({ ask: d.reflect }),
    // The fuller study, for one that has it. A study path's steps each name their own chapter.
    ...(d.parts || []).flatMap((p) => [
      heading(p.title),
      ...lessonParts(`${p.at ? keyRef(p.at).name : name}:${p.verses}`),
      words(p.read),
      ...p.asks.map((ask) => question({ ask })),
    ]),
    ...(d.then ? [heading(d.then.title), words(d.then.read)] : []),
    ...(d.today ? [heading(d.today.title), words(d.today.read), question({ ask: d.today.ask })] : []),
    ...(d.live ? [heading("Live it this week"), words(d.live.try), words(d.live.pray)] : []),
  ];
}

// The copy of anything that has an "Add to a lesson" button: "note:e12", "devotional:RUT.2" or
// "verse:JHN.3.16".
function copyOf(what, pics) {
  const [kind, id] = what.split(/:(.*)/);
  if (kind === "note") return fromNote(id, pics);
  if (kind === "devotional") return fromDevotional(id);
  return [{ kind: "passage", key: `${id}.0` }];
}

/* ---------- What there is to add, for a chapter ---------- */
// Each list is made of { title, about, copy(pics) }, or { group } for a heading between them.

const SHELVES = {
  notes: { name: "My notes", list: myNotes },
  devotional: { name: "Devotional", list: devotionals, chapter: true },
  study: { name: "Study notes", list: studyNotes, chapter: true },
  videos: { name: "Videos", list: videos, chapter: true },
  songs: { name: "Songs", list: songs, chapter: true },
};

// Everything they've written that isn't locked.
function myNotes() {
  return openEntries().map((e) => ({
    title: e.title || plainText(e.text).trim().split("\n")[0].slice(0, 80) || defaultHeading(e),
    about: [KIND[e.kind]?.label, e.ref && keyRef(e.ref).name, fmtDate(e.created)].filter(Boolean).join(" · "),
    find: `${e.passage || ""} ${plainText(e.text)}`,
    copy: (pics) => fromNote(e.id, pics),
  }));
}

async function devotionals(book, chapter) {
  await loadDevotionals(book);
  const ref = `${book}.${chapter}`,
    d = devotionalAt(ref);
  return d
    ? [{ title: d.title, about: "Questions, a reading and a verse", copy: () => fromDevotional(ref) }]
    : [];
}

// Background, verse by verse, and scholars' views. A copy says whose work it came from.
async function studyNotes(book, chapter) {
  await loadBookNotes(book);
  const n = notesFor(book, chapter);
  return (n?.sections || []).flatMap((section) => [
    { group: section.title },
    ...(section.items || [])
      .filter((x) => x.text)
      .map((x) => {
        const from = sourcesOf(x, n.sources || {});
        return {
          title: x.head,
          about: x.ref || x.who || "",
          copy: () => [
            words(
              [`**${x.head}**${x.ref ? ` (${x.ref})` : ""}`, x.text, from && `*From: ${from}*`]
                .filter(Boolean)
                .join("\n"),
            ),
          ],
        };
      }),
  ]);
}

// The people behind a study note: the sources it lists, or the writers named in its fuller version.
function sourcesOf(item, sources) {
  const listed = (item.src || []).map((k) => sources[k]).filter(Boolean);
  if (listed.length)
    return listed
      .map((s) => (typeof s === "string" ? s : s.text).split(/ \(|, (?=\d)/)[0].replace(/\.$/, ""))
      .join("; ");
  const box = document.createElement("template");
  box.innerHTML = item.html || "";
  const names = [...box.content.querySelectorAll("p > b")]
    .map((b) => b.textContent.trim())
    .filter((t) => t.endsWith(":"))
    .map((t) => t.slice(0, -1));
  return [...new Set(names)].join("; ");
}

async function videos(book, chapter) {
  const { VIDEOS } = await import("../content/teacher-videos.js");
  const list = LIBRARY.flatMap((shelf) => shelf.people).flatMap(({ id, name }) =>
    readVideos(VIDEOS[id]?.[book.toLowerCase()])
      .filter((v) => v.from <= chapter && v.to >= chapter)
      .map((v) => {
        const on = `${BOOK_BY_ID[book].name} ${v.verses}${v.part ? `, part ${v.part}` : ""}`;
        return { code: v.code, title: `${name}: ${v.topic || on}`, about: v.topic ? on : "" };
      }),
  );
  return [...new Map(list.map((v) => [v.code, v])).values()].map((v) => ({
    ...v,
    copy: () => [{ kind: "video", name: v.title, code: v.code }],
  }));
}

// The chapter's songs. Searching looks through all of them.
function songs(book, chapter, search) {
  return (search ? SONGS : songsFor(book, chapter))
    .filter((s) => s.listen.length)
    .map((s) => ({
      title: s.title,
      about: s.listen[0][1],
      find: `${s.by || ""} ${s.topics?.join(" ") || ""}`,
      copy: () => [{ kind: "video", name: `${s.title}: ${s.listen[0][1]}`, code: s.listen[0][0] }],
    }));
}

/* ---------- In a lesson: choosing what to add ---------- */

const head = (title) =>
  `<div class="ws-head"><h2>${title}</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>`;

// Opens the list. It stays open, so several things can be added one after another.
//   lesson   the one being worked on, whose passages come first
//   onAdd    is given the new parts
export function chooseContent(lesson, onAdd) {
  const passage = lesson.parts.find((p) => p.key)?.key;
  let { book, chapter } = passage ? fromKey(passage) : store.get("last");
  let shelf = "notes",
    items = [];
  sheet.innerHTML = `${head("Add to this lesson")}
    <div class="as-tabs" role="group" aria-label="What to add">${Object.entries(SHELVES)
      .map(([id, { name }]) => `<button type="button" data-shelf="${id}">${name}</button>`)
      .join("")}</div>
    <label class="as-on">For <input type="text" data-chapter autocomplete="off" enterkeyhint="go" value="${esc(nameOf(`${book}.${chapter}`))}"></label>
    <label class="notes-find"><span class="sr-only">Search this list</span><input type="search" data-search placeholder="🔍 Search" autocomplete="off"></label>
    <div class="as-list"></div>`;
  const find = (sel) => sheet.querySelector(sel);

  // Draws the shelf that's open. "asked" makes sure a slow one never lands on top of the next.
  let asked = 0;
  const draw = async () => {
    const mine = (asked += 1);
    sheet
      .querySelectorAll("[data-shelf]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.shelf === shelf)));
    find(".as-on").hidden = !SHELVES[shelf].chapter;
    const search = find("[data-search]").value.split(/\s+/).map(norm).filter(Boolean);
    let list = null;
    try {
      list = await SHELVES[shelf].list(book, chapter, search.length > 0);
    } catch {
      /* no signal: said below */
    }
    if (mine !== asked) return;
    items = (list || []).filter(
      (x) =>
        !search.length ||
        (!x.group && search.every((w) => norm(`${x.title} ${x.about} ${x.find || ""}`).includes(w))),
    );
    find(".as-list").innerHTML =
      items
        .map((x, i) =>
          x.group
            ? `<h3 class="wr-month">${esc(x.group)}</h3>`
            : `<button type="button" class="wr-row" data-item="${i}"><span class="wr-what"><b>${esc(x.title)}</b><small>${esc(x.about)}</small></span><span class="as-add">＋ Add</span></button>`,
        )
        .join("") ||
      `<p class="empty">${!list ? "This couldn't load just now. Check the internet connection." : search.length ? "Nothing matches that search." : shelf === "notes" ? "No notes yet." : "Nothing for this chapter yet. Try another one."}</p>`;
  };

  sheet.onclick = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    if (button.matches(".ws-close")) sheet.close();
    else if (button.dataset.shelf) {
      ({ shelf } = button.dataset);
      find("[data-search]").value = "";
      draw();
    } else if (button.dataset.item) {
      onAdd(items[button.dataset.item].copy(lesson.pics));
      button.classList.add("is-added");
      button.querySelector(".as-add").textContent = "✓ Added";
    }
  };
  find("[data-search]").addEventListener("input", draw);
  find("[data-chapter]").addEventListener("change", (e) => {
    const key = typedKey(e.target.value);
    if (key) ({ book, chapter } = fromKey(key));
    e.target.value = nameOf(`${book}.${chapter}`);
    draw();
  });
  draw();
  sheet.showModal();
}

/* ---------- Anywhere else: choosing which lesson ---------- */

function chooseLesson(what) {
  keepAnswers(); // whatever was just typed under a question comes along
  keepLesson();
  if (notesLocked()) {
    sheet.innerHTML = head("Add to a lesson");
    sheet.append(unlockForm("notes", () => chooseLesson(what)));
  } else
    sheet.innerHTML = `${head("Add to a lesson")}<p class="muted">A copy goes in the lesson. This stays as it is.</p>
      <button type="button" class="wr-add" data-to="">＋ New lesson</button>
      ${openLessons()
        .map(
          (e) =>
            `<button type="button" class="wr-row" data-to="${esc(e.id)}"><span class="wr-what"><b>${esc(e.title || "My lesson")}</b><small>${esc([e.purpose, fmtDate(e.updated)].filter(Boolean).join(" · "))}</small></span></button>`,
        )
        .join("")}`;
  sheet.onclick = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    if (button.matches(".ws-close")) sheet.close();
    else if (button.dataset.to !== undefined) addTo(button.dataset.to, what);
    else if (button.dataset.openLesson) {
      document.querySelectorAll("dialog[open]").forEach((d) => d.close());
      editLesson(button.dataset.openLesson);
    }
  };
  if (!sheet.open) sheet.showModal();
}

// Adds the copy at the end of a lesson, or starts a new one with it.
function addTo(id, what) {
  const e = store.entry(id) || { title: "", text: "", pics: [] };
  const pics = [...(e.pics || [])];
  const parts = copyOf(what, pics);
  const to = id || `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  store.saveEntry(to, {
    kind: "lesson",
    title: e.title,
    text: lessonText([...lessonParts(e.text), ...parts]),
    pics,
  });
  sheet.innerHTML = `${head("Added ✓")}<p>It's at the end of ${esc(e.title || "your new lesson")}.</p>
    <button type="button" class="wr-add" data-open-lesson="${esc(to)}">Open the lesson</button>`;
}

// Connects every "Add to a lesson" button. Runs once, when the app starts.
export function initAddToLesson() {
  sheet.className = "word-sheet add-sheet";
  sheet.setAttribute("aria-label", "Add to a lesson");
  document.body.append(sheet);
  sheet.addEventListener("close", () => (sheet.innerHTML = ""));
  document.addEventListener("click", (e) => {
    const button = e.target.closest?.("[data-add-lesson]");
    if (button) chooseLesson(button.dataset.addLesson);
  });
}
