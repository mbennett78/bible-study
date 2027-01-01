// The journal page and the kinds of entries it holds.
import { stickerSvg } from "../art/stickers.js";
import { $, esc } from "../core/dom.js";
import { plainText } from "../core/richtext.js";
import { store } from "../core/store.js";
import { lineHtml, undoKeeper, wireDeleting } from "./delete-line.js";
import { renderDevotional } from "./devotional.js";
import { entryHost, openEntry } from "./entry-editor.js";
import { refKeyName } from "./find-verse.js";
import { onThisDay } from "./heart.js";
import {
  journalLocked,
  lockNowButton,
  notesLocked,
  openEntries,
  unlockForm,
  whatLocks,
} from "./journal-lock.js";
import { renderNotesList } from "./my-notes.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { showView } from "./navigation.js";
import { goPassage } from "./open-passages.js";
import { refName } from "./reader.js";
import { renderResolution } from "./resolution.js";
import { notesTab, showRef } from "./resources.js";
import { renderSplitWriting } from "./split-writing.js";
import { drawStudyJournals } from "./study-journal.js";
import { showMyNotesHere } from "./verse-tools.js";

export const JOURNAL_BOXES = [
  {
    field: "text",
    label: "Thoughts",
    icon: "✎",
    ph: (ref) => `What is ${ref} saying to you today? How does it make you feel?`,
  },
  { field: "prayer", label: "Prayers", icon: "🙏", ph: () => "Who and what are you praying for?" },
  { field: "gratitude", label: "Gratitude", icon: "❀", ph: () => "What are you thankful for today?" },
];

// "Tuesday, Nov 24, 2026 · 8:15 PM": the date and time stamp for journal entries.
export const stampNow = (d = new Date()) =>
  `${d.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric", year: "numeric" })} · ${d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;

// "Started Dec 1 · last saved ...", or a reminder that writing saves by itself.
const whenSaved = (e) =>
  e
    ? `Started ${fmtDate(e.created)} · last saved ${stampNow(new Date(e.updated))}`
    : "Saves by itself as you type";

// The journal under each chapter: the same "Add entry" buttons, with the chapter attached,
// and this chapter's entries listed underneath. Older three-box notes stay readable and editable.
// "answers" false leaves the devotional's boxes alone, because someone is writing in one.
export function renderJournal({ answers = true } = {}) {
  const { book, chapter } = store.get("last");
  const key = `${book}.${chapter}`;
  const inner = $("#journalInner");
  showMyNotesHere(book, chapter);
  if (answers) renderDevotional();
  renderSplitWriting();
  const locked = notesLocked();
  // The oldest chapter notes also hold prayers and thanks, so either lock keeps them in.
  const entry = locked || journalLocked() ? null : store.journalEntry(book, chapter);
  const mine = openEntries().filter((e) => e.ref === key && NOTE_KINDS.includes(e.kind));
  const oldFilled = entry ? JOURNAL_BOXES.filter((b) => (entry[b.field] || "").trim()) : [];
  const count = mine.length + (oldFilled.length ? 1 : 0);
  const mineTile = $('.ref-tile[data-tab="mine"] .rt-sub');
  if (mineTile)
    mineTile.textContent = locked ? "Locked" : count ? `${count} note${count === 1 ? "" : "s"}` : "Write one";
  $("#journalHint").textContent = locked
    ? "Locked. Tap to open with your passcode."
    : count
      ? `${count} note${count === 1 ? "" : "s"} on this chapter. Tap to read or add more.`
      : "Study comments, research and verse cards";
  inner.innerHTML = "";
  if (locked) {
    // The empty spot is where "Add to notes" on a verse asks for the passcode.
    const spot = Object.assign(document.createElement("div"), {
      className: "entry-host",
      id: "chapterEntryHost",
    });
    inner.append(unlockButton("notes"), spot);
    return;
  }
  // Notes are for study. Personal reflections (the Journal) live in the side menu.
  const top = document.createElement("div");
  top.innerHTML = `<div class="add-entries"><button class="add-entry ae-note" data-add="note"><span aria-hidden="true">📝</span><b>＋ A note on ${esc(refName({ book, chapter }))}</b></button></div>
    <div class="entry-host" id="chapterEntryHost"></div>
    ${mine.length ? `<div class="chapter-entries">${mine.map((e) => `<button class="log-row entry-row er-${e.kind}" data-entry="${e.id}"><strong>${KIND[e.kind]?.icon || ""} ${esc(e.title || KIND[e.kind]?.label || "")}${e.answered ? " · answered ✓" : ""}</strong><small>${esc(stampNow(new Date(e.created)))}</small><span class="log-dates">${entrySnippet(e)}</span></button>`).join("")}</div>` : ""}
    <p class="muted small-print">Prayers and personal thoughts go in your <button type="button" class="quiet-link" data-to-journal>✎ Journal</button>.</p>`;
  inner.append(top);
  top.querySelector("[data-to-journal]")?.addEventListener("click", () => showView("journal"));
  top
    .querySelectorAll("[data-add]")
    .forEach((b) =>
      b.addEventListener("click", () => openEntry({ kind: b.dataset.add, ref: key }, $("#chapterEntryHost"))),
    );
  top
    .querySelectorAll("[data-entry]")
    .forEach((b) =>
      b.addEventListener("click", () => openEntry({ id: b.dataset.entry }, $("#chapterEntryHost"))),
    );
  if (!oldFilled.length) return;
  // Notes written before entries existed: still here, still editable.
  const old = Object.assign(document.createElement("details"), { className: "old-notes" });
  old.innerHTML = `<summary>Earlier notes on this chapter</summary>`;
  const saved = Object.assign(document.createElement("p"), {
    className: "saved",
    textContent: whenSaved(entry),
  });
  for (const box of oldFilled) {
    const wrap = Object.assign(document.createElement("label"), { className: `journal-box jb-${box.field}` });
    wrap.innerHTML = `<span class="jb-label"><span aria-hidden="true">${box.icon}</span> ${box.label}</span>`;
    const ta = Object.assign(document.createElement("textarea"), { rows: 3, value: entry[box.field] || "" });
    ta.id = box.field === "text" ? "journalText" : `journal-${box.field}`;
    let t;
    ta.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        store.setJournalField(book, chapter, box.field, ta.value);
        saved.textContent = `Saved ✓ ${stampNow()}`;
      }, 500);
    });
    wrap.append(ta);
    old.append(wrap);
  }
  old.append(saved);
  inner.append(old);
}

// Today as "2026-12-25", in this device's own time zone.
export const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

// "2026-12-25" becomes "Friday, December 25, 2026".
export const dayLabel = (day) =>
  new Date(`${day}T12:00:00`).toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

const DIARY_BOXES = [
  {
    field: "text",
    label: "My day",
    icon: "✎",
    ph: "What's going on in your life today? What would you want your family to know someday?",
  },
  { field: "prayer", label: "Prayers", icon: "🙏", ph: "Who and what are you praying for?" },
  { field: "gratitude", label: "Gratitude", icon: "❀", ph: "What are you thankful for today?" },
];
/* ---------- My Journey: the journal ----------
   A notes-style journal: tap "Add" for Journal or Notes. Each entry is dated and timed, saved with a big
   Save button, and listed below to read again. "See my journal" opens them all as a book
   titled "My Journey" (journal-book.js). */

// "past" kinds no longer have an Add button (Dec 25, 2026). Entries people already wrote with
// them still open, change, search and print like any other.
const ENTRY_KINDS = [
  {
    kind: "day",
    label: "Journal",
    add: "Journal",
    icon: "✎",
    ph: "What's going on in your life today? What would you want your family to know someday?",
  },
  {
    kind: "prayer",
    label: "Prayer",
    add: "A prayer",
    icon: "🙏",
    ph: "Who and what are you praying for?",
    past: true,
  },
  {
    kind: "gratitude",
    label: "Gratitude",
    add: "Thankful for",
    icon: "❀",
    ph: "What are you thankful for today?",
    past: true,
  },
  {
    kind: "bible",
    label: "Bible thoughts",
    add: "Bible thoughts",
    icon: "📖",
    ph: "What is this chapter saying to you? How does it make you feel?",
    past: true,
  },
  // Added from its own quiet line, only around New Year's (see resolution.js).
  {
    kind: "resolution",
    label: "My resolution",
    add: "My resolution",
    icon: "🌱",
    ph: "What would you like to do, or grow in, this year?",
    past: true,
  },
  // Called Church notes until Dec 25, 2026; the saved kind keeps its old name.
  {
    kind: "church",
    label: "Notes",
    add: "Notes",
    icon: "📝",
    ph: "Anything you want to remember: main points, verses, ideas. Type a verse like John 3:16 and it becomes a link.",
  },
  {
    kind: "class",
    label: "Bible Class Notes",
    add: "Bible Class Notes",
    icon: "🏫",
    ph: "Your outline or notes for the class: main points, verses to read, questions to ask. Type a verse like John 3:16 and it becomes a link.",
    notesOnly: true,
  },
  {
    kind: "study",
    label: "My Study Path",
    add: "My Study Path",
    icon: "🧭",
    ph: "What you're learning on this study path. Type a verse like John 3:16 and it becomes a link.",
    notesOnly: true,
  },
  {
    kind: "note",
    label: "Notes",
    add: "Notes",
    icon: "📝",
    ph: "Anything you want to keep: a class outline, a list, ideas. Type a verse like Romans 8:28 and it becomes a link.",
    notesOnly: true,
  },
  // Answers to a devotional (js/screens/devotional.js). They live under their question, in their study's
  // journal and in Everything I've written, and aren't listed among the daily entries.
  {
    kind: "devotion",
    label: "Devotional",
    icon: "💭",
    ph: "Your answer",
    notesOnly: true,
  },
];

// Notes (from the Journal page, reading, study path and general) live on their own page and are always open.
// These kinds are notes; every other kind is a journal entry. The passcode can lock either one.
export const NOTE_KINDS = ["class", "church", "note", "study", "bible"];

export const NOTE_LABEL = {
  class: "Bible Class Notes",
  church: "Notes",
  note: "Notes",
  bible: "Notes",
  study: "My Study Path",
};

export const NOTE_FILTERS = ["note", "class", "study"];
export const noteGroup = (k) => (k === "bible" || k === "church" ? "note" : k); // notes on a chapter, or from the Journal page, are all just Notes

export const BOX_TONES = [
  ["key", "🔑", "Key point"],
  ["remember", "💡", "Remember"],
  ["question", "❓", "Question"],
  ["prayer", "🙏", "Prayer"],
];

export const NOTE_FONTS = [
  ["classic", "Schoolbook"],
  ["georgia", "Georgia"],
  ["times", "Times"],
  ["clean", "Clean"],
  ["hand", "Handwritten"],
  ["big", "Big print"],
];

export const KIND = Object.fromEntries(ENTRY_KINDS.map((k) => [k.kind, k]));

// Journaling guides that Bible journalers use. Picking one adds its headings to the entry.
export const GUIDES = {
  soap: {
    name: "SOAP",
    about: "Scripture, Observation, Application, Prayer",
    text: "Scripture: \n\nObservation (what does it say?): \n\nApplication (what does it mean for me?): \n\nPrayer: \n",
  },
  acts: {
    name: "ACTS prayer",
    about: "Adoration, Confession, Thanksgiving, Supplication",
    text: "Adoration (praise God for who He is): \n\nConfession: \n\nThanksgiving: \n\nSupplication (ask for others and for me): \n",
  },
  three: {
    name: "Three good things",
    about: "Three things from today to thank God for",
    text: "Three good things today:\n1. \n2. \n3. \n",
  },
  week: {
    name: "Looking back on my week",
    about: "Highs, lows, and where I saw God",
    text: "A high point: \n\nA hard moment: \n\nWhere I saw God at work: \n\nWhat I'm praying for next week: \n",
  },
};

// The journaling guides that fit this kind of entry.
export const guidesFor = (kind) =>
  (
    ({ bible: ["soap"], prayer: ["acts"], gratitude: ["three"] })[kind] || ["soap", "acts", "three", "week"]
  ).map((id) => [id, GUIDES[id].name, GUIDES[id].about]);

// How a journal entry starts. They pick one each time.
export const OPENERS = ["Today", "My Day", "This Week", "My Reflection", "Lately"];

// How a daily entry begins, such as "My Day". Other kinds have none.
const openerOf = (e) => (e?.kind === "day" ? e.opener || "My Day" : "");

// What to call an entry in a list.
export const entryLabel = (e) =>
  e.kind === "resolution" && e.about
    ? `My ${e.about} resolution`
    : openerOf(e) || KIND[e.kind]?.label || "Journal";

// The date an entry is filed under: the day they chose, at the time it was written.
export const onDay = (day, from = new Date()) => {
  const d = new Date(from);
  const [y, m, dd] = day.split("-").map(Number);
  d.setFullYear(y, m - 1, dd);
  return d.toISOString();
};

// The day a saved time belongs to, as "2026-12-25".
export const dayOf = (iso) => {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

// The time of day, such as "8:15 PM".
export const timeOf = (iso) => new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
export let editing = null; // { id, kind, ref, about } while the editor is open
let journalFilter = "all";
const undo = undoKeeper();

// The card at the top of the Journal page, for starting today's entry.
export function renderDiaryToday() {
  const el = $("#diaryToday");
  if (!el) return;
  el.innerHTML = "";
  if (journalLocked()) {
    el.innerHTML = `<div id="studyJournals" hidden></div>`;
    drawStudyJournals();
    return;
  }
  const name = (store.get("name") || "").trim();
  const card = Object.assign(document.createElement("div"), { className: "diary-card journey" });
  card.innerHTML = `<p class="diary-date">${esc(dayLabel(todayKey()))}</p>
    <h1>My Journey</h1>${name ? `<p class="muted small-print">A journal by ${esc(name)}.</p>` : ""}
    <div class="add-entries">${ENTRY_KINDS.filter((k) => !k.notesOnly && !k.past)
      .map(
        (k) =>
          `<button class="add-entry ae-${k.kind}" data-add="${k.kind}"><span aria-hidden="true">${k.icon}</span><b>＋ ${esc(k.add)}</b></button>`,
      )
      .join("")}</div>
    <button type="button" class="written-go" data-see-journal>📖 See my journal</button>
    <div id="studyJournals"></div>
    <button type="button" class="written-go" data-written>📑 Everything I've written</button>
    <div id="resolutionSpot"></div>
    <div id="entryEditor"></div>`;
  card
    .querySelectorAll("[data-add]")
    .forEach((b) => b.addEventListener("click", () => openEntry({ kind: b.dataset.add })));
  el.append(card);
  drawStudyJournals();
  if (editing && (!entryHost || entryHost.id === "entryEditor")) openEntry(editing);
}

// "Your notes are locked": one button that opens the number pad in its place.
export function unlockButton(what, onDone) {
  const b = Object.assign(document.createElement("button"), {
    type: "button",
    className: "wr-locked",
    textContent: `🔒 Your ${what} ${what === "journal" ? "is" : "are"} locked. Tap to unlock.`,
  });
  b.addEventListener("click", () => b.replaceWith(unlockForm(what, onDone)));
  return b;
}

// A short line for an entry in a list: its words, or its first verse, plus what's attached.
function entrySnippet(e) {
  const t =
    (e.title ? `${e.title}${e.speaker ? ` (${e.speaker})` : ""}. ` : "") +
    (plainText(e.text) || (e.quotes?.[0] ? `“${e.quotes[0].text}” ${refKeyName(e.quotes[0].ref)}` : ""));
  const extras = [
    e.quotes?.length && `📖 ${e.quotes.length}`,
    e.pics?.filter((p) => p.t === "photo").length && `📷 ${e.pics.filter((p) => p.t === "photo").length}`,
    e.pics?.some((p) => p.t === "sticker") &&
      e.pics
        .filter((p) => p.t === "sticker")
        .slice(0, 4)
        .map((p) => stickerSvg(p.id, "mini-sticker"))
        .join(""),
    e.pics?.some((p) => p.t === "map") && "🗺️",
    e.pics?.some((p) => p.t === "chart") && "📊",
    e.pics?.some((p) => p.t === "ink") && "✏️",
  ].filter(Boolean);
  return `${esc(t.slice(0, 160))}${t.length > 160 ? "…" : ""}${extras.length ? `<span class="entry-extras">${extras.join(" ")}</span>` : ""}`;
}

// Opens one of the older daily pages to read.
function showDiaryDay(day) {
  const d = store.diaryEntry(day);
  if (!d) return;
  const para = (t) => esc(t).replace(/\n/g, "<br>");
  $("#diaryToday").innerHTML =
    `<div class="diary-card"><p class="diary-date">${esc(dayLabel(day))}</p><h2>My day</h2>
    ${DIARY_BOXES.filter((b) => (d[b.field] || "").trim())
      .map((b) => `<p class="jb-label">${b.icon} ${b.label}</p><p class="diary-read">${para(d[b.field])}</p>`)
      .join("")}
    <button class="small" id="backToday">Back to my journal</button></div>`;
  $("#backToday").addEventListener("click", renderDiaryToday);
  $("#diaryToday").scrollIntoView({ block: "start" });
}

// Everything they've written, newest first, to read again. Tap an entry to open it.
export function renderJournalList(justSaved = null) {
  const el = $("#journalList");
  if (!el) return;
  renderResolution();
  const keep = document.querySelector(".keepsake-row"),
    find = document.querySelector(".journal-find");
  if (keep) keep.hidden = journalLocked();
  if (find) find.hidden = journalLocked();
  // Search: every word typed must appear somewhere in the entry (its writing, prayer, thanks, verses).
  const lc = (t) =>
    String(t)
      .toLowerCase()
      .replace(/[’']/g, "")
      .replace(/[^a-z0-9]+/g, " ");
  const words = lc($("#journalSearch")?.value || "")
    .split(" ")
    .filter(Boolean);
  const textOf = (o) =>
    lc(JSON.stringify(Object.values(o).filter((v) => typeof v === "string" || Array.isArray(v))));
  const found = (it) =>
    !words.length ||
    ((t) => words.every((w) => t.includes(w)))(
      `${textOf(it.e || it.d || it.j)} ${it.j ? lc(keyRef(it.j.key).name) : it.e?.ref ? lc(keyRef(it.e.ref).name) : ""}`,
    );
  // Locked: show the keypad instead of the entries.
  if (journalLocked()) {
    el.innerHTML = "";
    el.append(unlockForm("journal"));
    return;
  }
  const lockRow = notesLocked() ? unlockButton("notes") : whatLocks() ? lockNowButton() : null;
  // Gather entries, older daily pages and chapter journals into one list.
  const snip = (t) => `${esc(t.slice(0, 160))}${t.length > 160 ? "…" : ""}`;
  const everything = [
    ...openEntries()
      .filter((e) => !KIND[e.kind]?.notesOnly)
      .map((e) => ({
        type: "entry",
        at: e.created,
        kinds: [
          e.kind,
          ...(e.prayer?.trim() ? ["prayer"] : []),
          ...(e.gratitude?.trim() ? ["gratitude"] : []),
        ],
        e,
      })),
    ...store.allDiary().map((d) => ({
      type: "diary",
      at: d.updated,
      kinds: ["day", ...(d.prayer?.trim() ? ["prayer"] : []), ...(d.gratitude?.trim() ? ["gratitude"] : [])],
      d,
    })),
    ...store.allJournal().map((j) => ({
      type: "chapter",
      at: j.updated,
      kinds: [
        "bible",
        ...(j.prayer?.trim() ? ["prayer"] : []),
        ...(j.gratitude?.trim() ? ["gratitude"] : []),
      ],
      j,
    })),
  ];
  // Before the first entry, only the buttons for writing show (styles/journal.css).
  $("#view-books").classList.toggle("nothing-written", !everything.length && !openEntries().length);
  // Prayer, Gratitude and Bible thoughts are offered only to someone who has written some.
  const written = new Set(everything.flatMap((it) => it.kinds));
  const kinds = ENTRY_KINDS.filter((k) => !k.notesOnly && (!k.past || written.has(k.kind)));
  if (journalFilter !== "all" && !kinds.some((k) => k.kind === journalFilter)) journalFilter = "all";
  const items = everything
    .filter((it) => (journalFilter === "all" || it.kinds.includes(journalFilter)) && found(it))
    .sort((a, b) => String(b.at).localeCompare(String(a.at)));
  const filters = [["all", "All"], ...kinds.map((k) => [k.kind, k.label])];
  // One row in the list. The three kinds look slightly different.
  const row = (it) => {
    if (it.type === "entry") {
      const e = it.e,
        k = KIND[e.kind] || KIND.day;
      return `<button class="log-row entry-row er-${e.kind}${e.id === justSaved ? " just-saved" : ""}" data-entry="${e.id}"><strong>${k.icon} ${esc(entryLabel(e))}${e.ref ? ` · ${esc(keyRef(e.ref).name)}` : ""}${e.answered ? " · answered ✓" : ""}${e.kind === "day" && e.about ? " · 🌱 my resolution" : ""}</strong><small>${esc(stampNow(new Date(e.created)))}</small><span class="log-dates">${entrySnippet(e)}</span>${e.prayer?.trim() ? `<span class="log-dates"><em>Prayer:</em> ${snip(e.prayer)}</span>` : ""}${e.gratitude?.trim() ? `<span class="log-dates"><em>Thankful for:</em> ${snip(e.gratitude)}</span>` : ""}</button>`;
    }
    if (it.type === "diary")
      return `<button class="log-row is-daily" data-day="${it.d.day}"><strong>✎ My day</strong><small>${esc(dayLabel(it.d.day))}</small>${DIARY_BOXES.filter(
        (b) => (it.d[b.field] || "").trim(),
      )
        .map((b) => `<span class="log-dates"><em>${b.label}:</em> ${snip(it.d[b.field])}</span>`)
        .join("")}</button>`;
    const j = it.j;
    return `<button class="log-row" data-key="${j.key}"><strong>📖 ${esc(keyRef(j.key).name)}</strong><small>${fmtDate(j.created || j.updated)}</small>${JOURNAL_BOXES.filter(
      (b) => (j[b.field] || "").trim(),
    )
      .map((b) => `<span class="log-dates"><em>${b.label}:</em> ${snip(j[b.field])}</span>`)
      .join("")}</button>`;
  };
  // On this day: what you wrote on this date in earlier years (like a keepsake journal's memories).
  const past =
    journalFilter === "all" && !words.length
      ? onThisDay(items, (it) => (it.type === "diary" ? it.d.day : it.at))
      : [];
  el.innerHTML =
    (past.length
      ? `<div class="on-this-day"><h3 class="journal-list-head">🕰️ On this day</h3><p class="muted small-print">What you wrote on ${esc(new Date().toLocaleDateString(undefined, { month: "long", day: "numeric" }))} in years before.</p>${past.map((p) => row(p.item).replace("<small>", `<small>${p.years === 1 ? "1 year ago" : `${p.years} years ago`} · `)).join("")}</div>`
      : "") +
    `<h3 class="journal-list-head">My entries</h3><div class="journal-filter">${filters.map(([v, l]) => `<button data-jf="${v}" aria-pressed="${journalFilter === v}">${esc(l)}</button>`).join("")}</div>` +
    (items.length
      ? items.map((it) => lineHtml(row(it), it.type === "entry" ? entryLabel(it.e) : "this page")).join("")
      : `<p class="empty">${words.length ? "Nothing matches that search." : journalFilter === "all" ? "Nothing written yet. Tap one of the buttons above to write your first entry." : "Nothing here yet."}</p>`);
  // Connect the rows and the filter buttons.
  el.querySelectorAll("[data-entry]").forEach((b) =>
    b.addEventListener("click", () => openEntry({ id: b.dataset.entry })),
  );
  el.querySelectorAll("[data-day]").forEach((b) =>
    b.addEventListener("click", () => showDiaryDay(b.dataset.day)),
  );
  el.querySelectorAll("[data-jf]").forEach((b) =>
    b.addEventListener("click", () => {
      journalFilter = b.dataset.jf;
      renderJournalList();
    }),
  );
  el.querySelectorAll("[data-key]").forEach((b) =>
    b.addEventListener("click", () => {
      const r = keyRef(b.dataset.key);
      goPassage(r.book, r.chapter);
      $("#journalBox").open = true;
      if (notesTab === "mine") showRef();
    }),
  );
  // Each entry's 🗑, and Undo once one is deleted.
  wireDeleting(el, (b) => {
    const { entry, day, key } = b.dataset;
    if (editing?.id === entry && entryHost) {
      setEditing(null); // it was open for writing: put that away, or it would save itself again
      entryHost.innerHTML = "";
    }
    undo.set(store.removeWritten(entry ? "entries" : day ? "diary" : "journal", entry || day || key));
    redraw();
  });
  const redraw = () => {
    renderJournalList();
    renderNotesList();
    renderJournal();
  };
  undo.showIn(el, redraw);
  if (lockRow) el.prepend(lockRow);
}

// Remembers which entry is open for writing.
export const setEditing = (value) => {
  editing = value;
};
