// Writing in the split screen: My notes or My journal beside the Bible text. A box to type in on top,
// and what they've already written underneath: this chapter's notes, or the newest journal entries.
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { lineHtml, undoKeeper, wireDeleting } from "./delete-line.js";
import { keepAnswers, saveSoon } from "./devotional.js";
import { openEntry } from "./entry-editor.js";
import { kindLocked, openEntries } from "./journal-lock.js";
import {
  KIND,
  NOTE_KINDS,
  entryLabel,
  renderJournal,
  renderJournalList,
  stampNow,
  unlockButton,
} from "./journal.js";
import { defaultHeading, renderNotesList } from "./my-notes.js";
import { keyRef } from "./my-reading.js";
import { aboutChapter } from "./note-passages.js";

const MOST = 10; // journal entries listed; the Journal page has them all

// What is being typed: { id, kind, ref, text }. It's kept while they turn pages or look at something else.
let draft = null;
const undo = undoKeeper();

// A new, empty note or journal entry about a chapter.
const fresh = (kind, ref) => ({
  id: `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
  kind,
  ref,
  text: "",
});

// Saves what's in the box. An emptied one is taken out again.
function keepDraft(d) {
  if (d.text.trim()) store.saveEntry(d.id, { kind: d.kind, text: d.text.trim(), ref: d.ref });
  else if (store.entry(d.id)) store.deleteEntry(d.id);
}

// What goes under the box: notes on this chapter, or the newest journal entries.
function listFor(kind, { book, chapter }) {
  const all = openEntries().filter((e) => e.id !== draft?.id);
  return kind === "note"
    ? all.filter((e) => NOTE_KINDS.includes(e.kind) && aboutChapter(e, book, chapter))
    : all.filter((e) => !KIND[e.kind]?.notesOnly).slice(0, MOST);
}

// Draws the notes ("note") or the journal ("day") for a chapter ("RUT.2") inside an element.
export function drawWriting(host, kind, ref) {
  host.classList.add("sp-write");
  Object.assign(host.dataset, { writing: kind, ref });
  const what = kind === "note" ? "notes" : "journal",
    place = keyRef(ref);
  if (kindLocked(kind)) {
    host.replaceChildren(unlockButton(what));
    return;
  }
  // A half-written one stays with the chapter it was started on. An empty box moves to the new chapter.
  if (draft?.kind !== kind || !draft.text.trim()) draft = fresh(kind, ref);
  const list = listFor(kind, place);
  host.innerHTML = `<label class="sp-write-about" for="spText">${kind === "note" ? `New note on ${esc(keyRef(draft.ref).name)}` : "New journal entry"}</label>
    <textarea id="spText" rows="4" placeholder="${kind === "note" ? "Start typing your note…" : "What's on your heart today?"}">${esc(draft.text)}</textarea>
    <div class="wr-new-row"><button type="button" class="wr-save">Save</button><span class="muted small-print" role="status">Saves as you type.</span></div>
    <h3>${kind === "note" ? `My notes on ${esc(place.name)}` : "My newest journal entries"}</h3>
    <div class="sp-written">${
      list
        .map((e) => {
          const title =
            e.title ||
            (e.text || "").split("\n").find((l) => l.trim()) ||
            (kind === "note" ? defaultHeading(e) : entryLabel(e));
          return lineHtml(
            `<button type="button" class="wr-row" data-key="${esc(e.id)}"><span class="wr-what"><b>${esc(title.slice(0, 90))}</b><small>${esc(stampNow(new Date(e.created)))}</small></span></button>`,
            title.slice(0, 90),
          );
        })
        .join("") || `<p class="muted">Nothing here yet.</p>`
    }</div>`;
  const box = host.querySelector("#spText"),
    say = host.querySelector("[role=status]"),
    mine = draft;
  box.addEventListener("input", () => {
    mine.text = box.value;
    say.textContent = "Saving…";
    saveSoon(() => {
      keepDraft(mine);
      say.textContent = "Saved ✓";
    });
  });
  box.addEventListener("change", keepAnswers);
  // Save: it joins the list, and the box is empty for another.
  host.querySelector(".wr-save").addEventListener("click", () => {
    keepAnswers();
    if (!mine.text.trim()) {
      say.textContent = "Type something first, then tap Save.";
      box.focus();
      return;
    }
    draft = null;
    redrawAll();
    host.querySelector("[role=status]").textContent = "Saved ✓ It's in the list below.";
  });
  // Tap one to change it right here, with all the writing tools.
  host.querySelectorAll(".wr-row").forEach((b) =>
    b.addEventListener("click", () => {
      keepAnswers();
      host.innerHTML = `<div class="entry-host" id="splitEntryHost"></div>`;
      openEntry({ id: b.dataset.key }, $("#splitEntryHost"), () => drawWriting(host, kind, ref));
    }),
  );
  const lines = host.querySelector(".sp-written");
  wireDeleting(lines, (b) => {
    undo.set(store.removeWritten("entries", b.dataset.key));
    redrawAll();
  });
  undo.showIn(lines, redrawAll);
}

// Every page that lists notes and journal entries shows the change, this one included.
function redrawAll() {
  renderJournalList();
  renderNotesList();
  renderJournal();
}

// Draws it again after something they've written changes somewhere else. Not while an entry is open for
// changing here, or while they're typing.
export function renderSplitWriting() {
  const host = document.querySelector(".split-pane [data-writing]");
  if (!host) return;
  const { writing, ref } = host.dataset;
  if (!kindLocked(writing) && (host.querySelector("#entryText") || document.activeElement?.id === "spText"))
    return;
  drawWriting(host, writing, ref);
}

// Puts away an entry that is open for changing here, keeping what was typed. For when the split
// screen closes or shows something else.
export function leaveSplitWriting() {
  keepAnswers();
  document.querySelector("#splitEntryHost #entryCancel")?.click();
}
