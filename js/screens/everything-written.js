// "Everything I've written": one dated list of journal entries and notes.
import { $, esc } from "../core/dom.js";
import { plainText } from "../core/richtext.js";
import { store } from "../core/store.js";
import { entryHost, loosePics, openEntry, paraInk, picHtml, quoteCardHtml } from "./entry-editor.js";
import { journalLocked, notesLocked, openEntries, unlockForm } from "./journal-lock.js";
import {
  KIND,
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
import { defaultHeading, printNotesBook, renderNotesList, setNotesFilter } from "./my-notes.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { showView } from "./navigation.js";
import { goPassage } from "./open-passages.js";
import { norm } from "./passage-picker.js";
import { showRef } from "./resources.js";
import { linkRefs } from "./scripture-links.js";

/* ---------- Everything I've written: like a table of contents ----------
   One list of journal entries and notes by month, opened from the Journal and Notes pages. Tap a
   line to read it in full, then change, print or delete it. Whatever is locked (the journal, the
   notes or both) is left out until the passcode is typed. Delete asks first, and Undo stays until they close it. */
const writtenSheet = document.createElement("dialog");
let written = { q: "", show: "all", order: "new", undo: null };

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
  written = { q: "", show: "all", order: "new", undo: null };
  drawWrittenList();
  if (!writtenSheet.open) writtenSheet.showModal();
}

// The window's title and its Close button.
const writtenHead = (title) =>
  `<div class="ws-head"><h2>${title}</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>`;

// Connects that Close button.
const wireWrittenClose = () =>
  writtenSheet.querySelector(".ws-close").addEventListener("click", () => writtenSheet.close());

// Draws the list, with its search box, filter and order. After a delete it offers Undo.
function drawWrittenList() {
  const shut = [journalLocked() && "journal", notesLocked() && "notes"].filter(Boolean).join(" and ");
  writtenSheet.innerHTML = `${writtenHead("Everything I've written")}
    ${written.undo ? `<p class="wr-undo" role="status"><span>Deleted.</span><button type="button" data-undo>↩ Undo</button><button type="button" data-undo-x aria-label="Close this message">✕</button></p>` : ""}
    <label class="notes-find"><span class="sr-only">Search everything I've written</span><input type="search" id="wrFind" placeholder="🔍 Search" autocomplete="off" value="${esc(written.q)}"></label>
    <div class="wr-sort"><label>Show <select id="wrShow"><option value="all">everything</option><option value="journal">journal</option><option value="notes">notes</option></select></label>
      <label>Sort <select id="wrOrder"><option value="new">newest first</option><option value="old">oldest first</option></select></label></div>
    ${shut ? `<button type="button" class="wr-locked" data-unlock>🔒 Your ${shut} ${shut === "journal" ? "is" : "are"} locked. Tap to unlock and see everything.</button>` : ""}
    <div id="wrList"></div>`;
  wireWrittenClose();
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
  writtenSheet.querySelector("[data-undo]")?.addEventListener("click", () => {
    written.undo();
    written.undo = null;
    renderJournalList();
    renderNotesList();
    renderJournal();
    drawWrittenList();
  });
  writtenSheet.querySelector("[data-undo-x]")?.addEventListener("click", () => {
    written.undo = null;
    drawWrittenList();
  });
  writtenSheet.querySelector("[data-unlock]")?.addEventListener("click", () => {
    writtenSheet.innerHTML = writtenHead(`Unlock my ${shut}`);
    wireWrittenClose();
    writtenSheet.append(unlockForm(shut, drawWrittenList));
  });
  // Only the rows change while someone searches, so the search box keeps the cursor.
  function drawRows() {
    const words = written.q.split(/\s+/).map(norm).filter(Boolean);
    const has = (it) => {
      const t = norm(
        `${it.kind} ${dayLabel(dayOf(it.at))} ${it.e.ref ? keyRef(it.e.ref).name : ""} ${JSON.stringify(Object.values(it.e).filter((v) => typeof v === "string"))} ${(it.e.quotes || []).map((x) => x.text).join(" ")}`,
      );
      return words.every((w) => t.includes(w));
    };
    const list = writtenItems()
      .filter((it) => (written.show === "all" || Boolean(it.note) === (written.show === "notes")) && has(it))
      .sort((a, b) => String(a.at).localeCompare(String(b.at)) * (written.order === "old" ? 1 : -1));
    let month = "";
    $("#wrList").innerHTML =
      list
        .map((it) => {
          const d = new Date(it.at),
            m = d.toLocaleDateString(undefined, { month: "long", year: "numeric" });
          const head = m !== month ? `<h3 class="wr-month">${esc(m)}</h3>` : "";
          month = m;
          return `${head}<button type="button" class="wr-row" data-where="${it.where}" data-key="${esc(it.key)}"><span class="wr-date"><b>${d.getDate()}</b>${esc(d.toLocaleDateString(undefined, { weekday: "short" }))}</span><span class="wr-what"><b>${esc(it.title)}</b><small>${it.icon} ${esc(it.kind)}</small></span></button>`;
        })
        .join("") ||
      `<p class="empty">${words.length ? "Nothing matches that search." : shut ? "Nothing to show until you unlock." : "Nothing here yet. What you write in Journal and Notes will be listed here by date."}</p>`;
    $("#wrList")
      .querySelectorAll(".wr-row")
      .forEach((b) => b.addEventListener("click", () => readWritten(b.dataset.where, b.dataset.key)));
  }
  drawRows();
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
    yes: () => {
      if (editing?.id === key) {
        setEditing(null);
        if (entryHost) entryHost.innerHTML = "";
      }
      written.undo = store.removeWritten(where, key);
      renderJournalList();
      renderNotesList();
      renderJournal();
      drawWrittenList();
    },
    print: () => {
      writtenSheet.close();
      printNotesBook([e], it.note ? "My Notes" : "My Journal");
    },
    change: () => {
      writtenSheet.close();
      if (where === "journal") {
        const r = keyRef(key);
        goPassage(r.book, r.chapter);
        $("#journalBox").open = true;
        showRef();
        return;
      }
      if (!it.note) {
        showView("journal");
        openEntry({ id: key });
        $("#entryEditor").scrollIntoView({ block: "start" });
        return;
      }
      setNotesFilter("all");
      if ($("#notesSearch")) $("#notesSearch").value = "";
      showView("notes");
      renderNotesList();
      $("#notesList").querySelector(`[data-change="${key}"]`)?.click();
      $("#notesEditHere")?.scrollIntoView({ block: "start" });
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
  writtenSheet.addEventListener("click", (e) => {
    if (e.target === writtenSheet) writtenSheet.close();
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest?.("[data-written]")) openWritten();
  });
}
