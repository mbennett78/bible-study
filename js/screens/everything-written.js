// "Everything I've written": one list of journal entries and notes, by date or by book of the Bible.
// The ＋ Note tab beside the Bible text opens the same list with a box to type a new note on top.
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { plainText } from "../core/richtext.js";
import { store } from "../core/store.js";
import { lineHtml, undoLine, wireDeleting } from "./delete-line.js";
import { entryHost, loosePics, openEntry, paraInk, picHtml, quoteCardHtml } from "./entry-editor.js";
import { journalLocked, notesLocked, openEntries, unlockForm } from "./journal-lock.js";
import {
  KIND,
  NOTE_FONTS,
  NOTE_KINDS,
  NOTE_LABEL,
  dayLabel,
  dayOf,
  editing,
  entryLabel,
  onDay,
  renderJournal,
  renderJournalList,
  setEditing,
  stampNow,
} from "./journal.js";
import { defaultHeading, renderNotesList } from "./my-notes.js";
import { printEntries } from "./note-paper.js";
import { chaptersOf, drawPassagePick, isPicked, passageOrder, pickedWords } from "./note-passages.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { goPassage, passTabs } from "./open-passages.js";
import { norm } from "./passage-picker.js";
import { showRef } from "./resources.js";
import { linkRefs } from "./scripture-links.js";

/* ---------- Everything I've written: like a table of contents ----------
   One list of journal entries and notes by month, opened from the Journal and Notes pages. Tap a
   line to read it in full, then change, print or delete it. Whatever is locked (the journal, the
   notes or both) is left out until the passcode is typed. Delete asks first, and Undo stays until they close it. */
const writtenSheet = document.createElement("dialog");

// How the list looks just now. "compose" is the note being typed on top, when there is one:
// { id, text, ref }, with ref "" when it isn't about a chapter. "saved" is the one just finished.
// "pick" shows only one book or chapter, such as { book: "1SA", chapter: 13 }.
const start = (changes = {}) => ({
  q: "",
  show: "all",
  order: "new",
  pick: { book: "", chapter: 0 },
  undo: null,
  compose: null,
  saved: null,
  ...changes,
});
let written = start();

// Every kind of thing they've written, in one shape: { where, key } says where it's kept.
function writtenItems() {
  const firstLine = (t) =>
    plainText(t || "")
      .split("\n")
      .map((x) => x.trim())
      .find(Boolean) || "";
  const short = (t) => (t.length > 70 ? `${t.slice(0, 68).trim()}…` : t);
  const items = openEntries().map((e) => {
    const note = NOTE_KINDS.includes(e.kind);
    return {
      where: "entries",
      key: e.id,
      at: e.created,
      note,
      icon: KIND[e.kind]?.icon || "✎",
      kind: note ? NOTE_LABEL[e.kind] : KIND[e.kind]?.label || "Journal",
      title: short(
        e.title ||
          firstLine(e.text) ||
          firstLine(e.prayer) ||
          firstLine(e.gratitude) ||
          (note ? defaultHeading(e) : entryLabel(e)),
      ),
      e,
    };
  });
  if (!journalLocked()) {
    for (const d of store.allDiary())
      items.push({
        where: "diary",
        key: d.day,
        at: onDay(d.day, d.created || `${d.day}T12:00:00`),
        icon: "✎",
        kind: "Journal",
        title: short(firstLine(d.text) || firstLine(d.prayer) || firstLine(d.gratitude) || "My day"),
        e: d,
      });
    for (const j of store.allJournal())
      items.push({
        where: "journal",
        key: j.key,
        at: j.created || j.updated,
        icon: "📖",
        kind: keyRef(j.key).name,
        title: short(
          firstLine(j.text) || firstLine(j.prayer) || firstLine(j.gratitude) || keyRef(j.key).name,
        ),
        e: j,
      });
  }
  return items;
}

// Opens the list, starting with everything and the newest first.
function openWritten() {
  written = start();
  drawWrittenList();
  if (!writtenSheet.open) writtenSheet.showModal();
}

// A fresh, empty note about a chapter ("1SA.13"), or about none ("").
const freshNote = (ref) => ({
  id: `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
  text: "",
  ref,
  font: store.get("noteFont") || "classic",
});

// The chapter being read, such as "1SA.13".
const chapterNow = () => {
  const { book, chapter } = store.get("last");
  return `${book}.${chapter}`;
};

// Opens My notes over whatever is on the screen, so closing it is right back where they were.
//   write: ready to type a new note. here: only the notes about the chapter being read.
export function openMyNotes({ write = false, here = false, ref = chapterNow() } = {}) {
  written = start({ show: here ? "all" : "notes", compose: write ? freshNote(ref) : null });
  if (here) written.pick = { ...store.get("last") };
  drawWrittenList();
  if (!writtenSheet.open) writtenSheet.showModal();
  writtenSheet.scrollTop = 0;
  if (write) $("#wrText")?.focus();
}

// Every page that lists notes shows the change.
function redrawLists() {
  renderJournalList();
  renderNotesList();
  renderJournal();
}

// Keeps what's typed in the box so far. An emptied note is taken out again.
let keepTimer = 0;
function keepDraft() {
  clearTimeout(keepTimer);
  const c = written.compose;
  if (!c || notesLocked()) return false;
  if (c.text.trim()) {
    store.saveEntry(c.id, { kind: "note", text: c.text.trim(), ref: c.ref, font: c.font });
    return true;
  }
  if (store.entry(c.id)) store.deleteEntry(c.id);
  return false;
}

// Closed: whatever was being typed or changed is kept, like everywhere else in the app.
function whenClosed() {
  writtenSheet.querySelector("#entryCancel")?.click();
  if (keepDraft()) redrawLists();
  written = start();
}

// The window's title and its Close button.
const writtenHead = (title) =>
  `<div class="ws-head"><h2>${title}</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>`;

// Connects that Close button.
const wireWrittenClose = () =>
  writtenSheet.querySelector(".ws-close").addEventListener("click", () => writtenSheet.close());

// The box for a new note: which chapter it's about, room to type, and Save.
function composeHtml() {
  const c = written.compose;
  const refs = [...new Set([c.ref, chapterNow(), ...passTabs().list.map((x) => `${x.book}.${x.chapter}`)])];
  const choices = refs.filter(Boolean).map((r) => [r, keyRef(r).name]);
  return `<form class="wr-new"><label class="wr-about">New note on <select id="wrRef">${[...choices, ["", "no chapter"]].map(([v, l]) => `<option value="${v}"${v === c.ref ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></label>
    <textarea id="wrText" class="nf-${esc(c.font)}" rows="4" aria-label="Your note" placeholder="Start typing your note…">${esc(c.text)}</textarea>
    <div class="wr-new-row"><button type="submit" class="wr-save">Save note</button><label class="wr-about">Font <select id="wrFont">${NOTE_FONTS.map(([v, l]) => `<option value="${v}"${v === c.font ? " selected" : ""}>${l}</option>`).join("")}</select></label><span class="muted small-print" id="wrMsg" role="status">${written.saved ? "Saved ✓ It's in your list below." : "Kept as you type."}</span></div></form>`;
}

// Connects the box for a new note.
function wireCompose() {
  const c = written.compose,
    box = $("#wrText");
  box.addEventListener("input", () => {
    c.text = box.value;
    $("#wrMsg").textContent = "Kept as you type.";
    clearTimeout(keepTimer);
    keepTimer = setTimeout(keepDraft, 500);
  });
  $("#wrRef").addEventListener("change", (e) => {
    c.ref = e.target.value;
    keepDraft();
  });
  $("#wrFont").addEventListener("change", (e) => {
    c.font = e.target.value;
    store.set("noteFont", c.font);
    box.className = `nf-${c.font}`;
    keepDraft();
  });
  writtenSheet.querySelector(".wr-new").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!keepDraft()) {
      $("#wrMsg").textContent = "Type something first, then tap Save.";
      box.focus();
      return;
    }
    written.saved = c.id;
    written.compose = freshNote(c.ref);
    // Make sure the new note shows, whatever the list was showing.
    Object.assign(written, { q: "", show: "notes", pick: { book: "", chapter: 0 } });
    box.blur(); // puts the keyboard away, so the list can be seen
    redrawLists();
    drawWrittenList();
  });
}

// Every chapter something is about. The oldest chapter notes are kept under the chapter itself.
const chaptersIn = (it) =>
  it.where === "journal" ? [keyRef(it.key)] : it.where === "entries" ? chaptersOf(it.e) : [];

// Draws the list, with its search box, filter and order. After a delete it offers Undo.
function drawWrittenList() {
  // Locked notes can't be added to either: ask for the passcode first.
  if (written.compose && notesLocked()) {
    writtenSheet.innerHTML = writtenHead("My notes");
    wireWrittenClose();
    writtenSheet.append(unlockForm("notes", drawWrittenList));
    return;
  }
  const shut = [journalLocked() && "journal", notesLocked() && "notes"].filter(Boolean).join(" and ");
  const notesOnly = written.show === "notes" || Boolean(written.pick.book);
  const title = notesOnly ? `My notes${pickedWords(written.pick)}` : "Everything I've written";
  writtenSheet.innerHTML = `${writtenHead(esc(title))}
    ${written.compose ? composeHtml() : notesOnly ? `<button type="button" class="wr-add" data-wr-add>＋ New note</button>` : ""}
    <label class="notes-find"><span class="sr-only">Search everything I've written</span><input type="search" id="wrFind" placeholder="🔍 Search" autocomplete="off" value="${esc(written.q)}"></label>
    <div class="wr-sort"><label>Show <select id="wrShow"><option value="all">everything</option><option value="journal">journal</option><option value="notes">notes</option></select></label>
      <label>Sort <select id="wrOrder"><option value="new">newest first</option><option value="old">oldest first</option><option value="book">by book and chapter</option></select></label>
      <span class="wr-pick">On <span id="wrPick"></span></span>
      <button type="button" class="wr-print" id="wrPrint">🖨 Print</button><button type="button" class="wr-print" data-print-choose="both">☑ Choose what to print</button></div>
    ${shut ? `<button type="button" class="wr-locked" data-unlock>🔒 Your ${shut} ${shut === "journal" ? "is" : "are"} locked. Tap to unlock and see everything.</button>` : ""}
    <div id="wrList"></div>`;
  wireWrittenClose();
  if (written.compose) wireCompose();
  writtenSheet.querySelector("[data-wr-add]")?.addEventListener("click", () => {
    written.compose = freshNote(chapterNow());
    drawWrittenList();
    writtenSheet.scrollTop = 0;
    $("#wrText")?.focus();
  });
  $("#wrShow").value = written.show;
  $("#wrOrder").value = written.order;
  $("#wrShow").onchange = (e) => {
    written.show = e.target.value;
    drawRows();
  };
  $("#wrOrder").onchange = (e) => {
    written.order = e.target.value;
    drawRows();
  };
  $("#wrFind").oninput = (e) => {
    written.q = e.target.value;
    drawRows();
  };
  if (written.undo)
    writtenSheet.querySelector(".ws-head").after(
      undoLine(
        () => {
          written.undo();
          written.undo = null;
          redrawLists();
          drawWrittenList();
        },
        () => {
          written.undo = null;
          drawWrittenList();
        },
      ),
    );
  writtenSheet.querySelector("[data-unlock]")?.addEventListener("click", () => {
    writtenSheet.innerHTML = writtenHead(`Unlock my ${shut}`);
    wireWrittenClose();
    writtenSheet.append(unlockForm(shut, drawWrittenList));
  });
  const items = writtenItems()
    .filter((it) => it.key !== written.compose?.id)
    .map((it) => ({ ...it, chapters: chaptersIn(it) }));
  writtenSheet.classList.toggle("is-empty", !items.length && !shut); // nothing to search or sort yet
  drawPassagePick(
    $("#wrPick"),
    items.map((it) => it.chapters),
    written.pick,
    () => {
      writtenSheet.querySelector("h2").textContent =
        written.pick.book || written.show === "notes"
          ? `My notes${pickedWords(written.pick)}`
          : "Everything I've written";
      drawRows();
    },
  );
  // Only the rows change while someone searches, so the search box keeps the cursor.
  function drawRows() {
    const words = written.q.split(/\s+/).map(norm).filter(Boolean);
    const has = (it) => {
      const t = norm(
        `${it.kind} ${dayLabel(dayOf(it.at))} ${it.e.ref ? keyRef(it.e.ref).name : ""} ${JSON.stringify(Object.values(it.e).filter((v) => typeof v === "string"))} ${(it.e.quotes || []).map((x) => x.text).join(" ")}`,
      );
      return words.every((w) => t.includes(w));
    };
    const shown = (it) => written.show === "all" || Boolean(it.note) === (written.show === "notes");
    const byBook = written.order === "book",
      byDate = (a, b) => String(a.at).localeCompare(String(b.at));
    const list = items
      .map((it) => ({ ...it, about: it.chapters.find((r) => isPicked(r, written.pick)) || null }))
      .filter((it) => shown(it) && has(it) && (it.about || !written.pick.book))
      .sort((a, b) =>
        byBook
          ? passageOrder(a.about) - passageOrder(b.about) || byDate(a, b)
          : byDate(a, b) * (written.order === "old" ? 1 : -1),
      );
    // Print what's on the list, in book order or from the first written to the last.
    const paper = new Map(list.filter((it) => it.where === "entries").map((it) => [it.e, it.about]));
    $("#wrPrint").hidden = !paper.size;
    $("#wrPrint").textContent = `🖨 Print ${paper.size === 1 ? "this one" : `these ${paper.size}`}`;
    $("#wrPrint").onclick = () => {
      const notes = [...paper.keys()];
      const what = notes.every((e) => NOTE_KINDS.includes(e.kind)) ? "My Notes" : "My Notes and Journal";
      const onWhat = pickedWords(written.pick);
      writtenSheet.close();
      printEntries(notes, `${what}${onWhat}`, { byBook, about: (e) => paper.get(e) });
    };
    let month = "";
    $("#wrList").innerHTML =
      list
        .map((it) => {
          const d = new Date(it.at),
            m = byBook
              ? it.about
                ? BOOK_BY_ID[it.about.book].name
                : "No passage named"
              : d.toLocaleDateString(undefined, { month: "long", year: "numeric" });
          const head = m !== month ? `<h3 class="wr-month">${esc(m)}</h3>` : "";
          month = m;
          // By date, the day leads and the passage follows. By book, it's the other way around.
          const lead = byBook
            ? `<span class="wr-date"><b>${it.about?.chapter ?? "–"}</b>${it.about ? "chapter" : ""}</span>`
            : `<span class="wr-date"><b>${d.getDate()}</b>${esc(d.toLocaleDateString(undefined, { weekday: "short" }))}</span>`;
          const extra = byBook ? fmtDate(it.at) : it.where === "entries" ? it.about?.name : "";
          const row = `<button type="button" class="wr-row" data-where="${it.where}" data-key="${esc(it.key)}">${lead}<span class="wr-what"><b>${esc(it.title)}</b><small>${it.icon} ${esc(it.kind)}${extra ? ` · ${esc(extra)}` : ""}</small></span></button>`;
          return head + lineHtml(row, it.title, it.key === written.saved ? "just-saved" : "");
        })
        .join("") ||
      `<p class="empty">${words.length ? "Nothing matches that search." : shut ? "Nothing to show until you unlock." : "Nothing here yet. What you write in Journal and Notes will be listed here by date."}</p>`;
    $("#wrList")
      .querySelectorAll(".wr-row")
      .forEach((b) => b.addEventListener("click", () => readWritten(b.dataset.where, b.dataset.key)));
    wireDeleting($("#wrList"), (row) => {
      const scroll = writtenSheet.scrollTop;
      deleteWritten(row.dataset.where, row.dataset.key);
      writtenSheet.scrollTop = scroll;
    });
  }
  drawRows();
}

// Deletes one, and offers Undo at the top of the list.
function deleteWritten(where, key) {
  // If it's also open for writing on a page behind this one, put that away, or it would save itself again.
  if (editing?.id === key) {
    setEditing(null);
    if (entryHost) entryHost.innerHTML = "";
  }
  written.undo = store.removeWritten(where, key);
  redrawLists();
  drawWrittenList();
}

// Changing something they wrote, right here in the same window, with all the writing tools.
function changeWritten(key) {
  writtenSheet.innerHTML = `${writtenHead("Change")}<div class="entry-host" id="writtenEditor"></div>`;
  wireWrittenClose();
  openEntry({ id: key }, $("#writtenEditor"), () => {
    written.saved = key;
    drawWrittenList();
  });
  writtenSheet.scrollTop = 0;
}

// One entry in full, easy to read.
function readWritten(where, key) {
  const it = writtenItems().find((x) => x.where === where && x.key === key);
  if (!it) {
    drawWrittenList();
    return;
  }
  const e = it.e,
    scroll = writtenSheet.scrollTop;
  const para = (t) =>
    linkRefs(esc(t))
      .split(/\n{2,}/)
      .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
      .join("");
  const part = (label, t) => (t?.trim() ? `<h4 class="note-h">${label}</h4>${para(t)}` : "");
  const sub = [
    e.speaker,
    e.passage,
    e.ref && e.kind !== "church" && e.kind !== "class" ? keyRef(e.ref).name : "",
  ].filter(Boolean);
  writtenSheet.innerHTML = `<div class="ws-head"><button type="button" class="wr-back">‹ Back to the list</button><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <article class="wr-read"><p class="muted small-print">${it.icon} ${esc(it.kind)} · ${esc(where === "diary" ? dayLabel(key) : stampNow(new Date(it.at)))}</p>
      <h2>${esc(e.title || (it.note ? defaultHeading(e) : where === "entries" ? entryLabel(e) : where === "diary" ? "My day" : keyRef(key).name))}</h2>
      ${sub.length ? `<p class="muted">${sub.map(esc).join(" · ")}</p>` : ""}
      ${(e.quotes || []).map((q, i) => quoteCardHtml(q, i, false)).join("")}
      ${e.text ? `<div class="nf-${esc(e.font || "classic")}">${paraInk(e.text, e.pics, para)}</div>` : ""}
      ${
        loosePics(e).length
          ? `<div class="ee-pics">${loosePics(e)
              .map((pc, i) => picHtml(pc, i, false))
              .join("")}</div>`
          : ""
      }
      ${part("🙏 Prayer", e.prayer)}${part("❀ Thankful for", e.gratitude)}
      ${e.answered ? `<p class="muted">Answered ✓ ${esc(fmtDate(e.answered))}</p>` : ""}</article>
    <div class="np-acts">${where === "diary" ? "" : `<button type="button" data-wr="change">✏️ Change</button>`}${where === "entries" ? `<button type="button" data-wr="print">🖨 Print</button>` : ""}<button type="button" class="np-del" data-wr="delete">🗑 Delete</button></div>
    <div class="wr-sure" role="group" aria-label="Are you sure?" hidden><p><b>Delete this?</b></p><div class="np-acts"><button type="button" data-wr="keep">Keep it</button><button type="button" class="np-del" data-sure="1" data-wr="yes">Yes, delete it</button></div></div>`;
  writtenSheet.scrollTop = 0;
  wireWrittenClose();
  writtenSheet.querySelector(".wr-back").addEventListener("click", () => {
    drawWrittenList();
    writtenSheet.scrollTop = scroll;
  });
  // Delete asks "Are you sure?" first.
  const sure = writtenSheet.querySelector(".wr-sure"),
    acts = writtenSheet.querySelector(".np-acts");
  const ask = (on) => {
    sure.hidden = !on;
    acts.hidden = on;
    if (on) sure.scrollIntoView({ block: "nearest" });
  };
  // What each button does
  const doIt = {
    delete: () => ask(true),
    keep: () => ask(false),
    yes: () => deleteWritten(where, key),
    print: () => {
      writtenSheet.close();
      printEntries([e], it.note ? "My Notes" : "My Journal");
    },
    change: () => {
      if (where === "journal") {
        writtenSheet.close();
        const r = keyRef(key);
        goPassage(r.book, r.chapter);
        $("#journalBox").open = true;
        showRef();
        return;
      }
      changeWritten(key);
    },
  };
  writtenSheet
    .querySelectorAll("[data-wr]")
    .forEach((b) => b.addEventListener("click", () => doIt[b.dataset.wr]()));
}

// Adds the window to the page. Runs once, when the app starts.
export function initEverythingWritten() {
  writtenSheet.className = "word-sheet written-sheet";
  writtenSheet.setAttribute("aria-label", "Everything I've written");
  document.body.append(writtenSheet);
  writtenSheet.addEventListener("close", whenClosed);
  writtenSheet.addEventListener("click", (e) => {
    if (e.target === writtenSheet) writtenSheet.close();
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest?.("[data-written]")) openWritten();
    if (e.target.closest?.("[data-note-here]")) openMyNotes({ write: true });
    // From the Notes page a new note starts without a chapter; beside the Bible, with the one being read.
    if (e.target.closest?.("[data-quick-note]")) openMyNotes({ write: true, ref: "" });
  });
}
