// The My Notes page: search, sort, choose and print.
import { seaScene } from "../art/art.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { PATH_BY_ID } from "../core/paths.js";
import { store } from "../core/store.js";
import { onSwipeLeft } from "../core/swipe.js";
import { undoKeeper } from "./delete-line.js";
import { mascotSay } from "./celebrations.js";
import { setMargin } from "./drawers.js";
import { loosePics, openEntry, paraInk, picHtml, quoteCardHtml } from "./entry-editor.js";
import { quest } from "./games.js";
import {
  journalLocked,
  lockNowButton,
  notesLocked,
  openEntries,
  unlockForm,
  whatLocks,
} from "./journal-lock.js";
import {
  KIND,
  NOTE_FILTERS,
  NOTE_KINDS,
  NOTE_LABEL,
  dayLabel,
  dayOf,
  entryLabel,
  noteGroup,
  renderJournalList,
  stampNow,
  timeOf,
} from "./journal.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { showView } from "./navigation.js";
import {
  chaptersOf,
  drawPassagePick,
  isPicked,
  notePassage,
  passageOrder,
  pickedWords,
} from "./note-passages.js";
import { norm } from "./passage-picker.js";
import { printPages } from "./printing.js";
import { linkRefs, refButton, scanRefs } from "./scripture-links.js";

// What to call a note that has no title.
export function defaultHeading(e) {
  if (e.kind === "church") return "Notes";
  if (e.kind === "class") return "Bible class";
  if (e.kind === "study" && e.path && PATH_BY_ID[e.path])
    return `${PATH_BY_ID[e.path].name}${e.ref ? `: ${keyRef(e.ref).name}` : ""}`;
  if (e.ref) return `Notes on ${keyRef(e.ref).name}`;
  return e.created ? `Note, ${fmtDate(e.created)}` : "A short heading, like Sunday school outline";
}

let notesFilter = "all",
  notesBy = "date",
  tappedNote = null;
const undo = undoKeeper();
const notesPick = { book: "", chapter: 0 }; // only the notes on this book or chapter

// The passage to file a note under: the first it's about that fits the book or chapter picked.
const aboutPicked = (e) => chaptersOf(e).find((r) => isPicked(r, notesPick)) || null;

// Draws the My Notes page. Step by step:
//   0. If the notes are locked, show only the number pad.
//   1. Find the notes that match the search and the filter.
//   2. Put them in order: by date, by Bible study or by passage.
//   3. Draw each one in full, the way it looks printed.
//   4. Connect the buttons for changing, deleting, printing and choosing.
export function renderNotesList(justSaved = null) {
  const el = $("#notesList");
  if (!el) return;
  const locked = notesLocked();
  $("#view-notes").classList.toggle("is-locked", locked); // puts the search and buttons away
  $("#notesLockSlot").replaceChildren(...(whatLocks().includes("notes") && !locked ? [lockNowButton()] : []));
  if (locked) {
    $("#notesEditor").innerHTML = "";
    $("#notesRange").textContent = "";
    el.replaceChildren(unlockForm("notes"));
    return;
  }
  const all = openEntries().filter((e) => NOTE_KINDS.includes(e.kind));
  const list = shownNotes();

  $("#notesFilter").innerHTML = [["all", "All"], ...NOTE_FILTERS.map((k) => [k, NOTE_LABEL[k]])]
    .map(
      ([v, l]) =>
        `<button type="button" data-nf="${v}" aria-pressed="${notesFilter === v}">${esc(l)}${v === "all" ? "" : ` <span class="muted">${all.filter((e) => noteGroup(e.kind) === v).length}</span>`}</button>`,
    )
    .join("");
  $("#notesRange").textContent = list.length
    ? `${list.length} note${list.length === 1 ? "" : "s"} · ${noteRange(list)}${notesFilter === "study" ? studyPathsLine(list) : ""}`
    : "";
  $("#notesFilter")
    .querySelectorAll("[data-nf]")
    .forEach((b) =>
      b.addEventListener("click", () => {
        notesFilter = b.dataset.nf;
        renderNotesList();
      }),
    );
  // After Undo, every list shows the note again.
  const redraw = () => {
    renderNotesList();
    renderJournalList();
  };
  drawPassagePick($("#notesPick"), all.map(chaptersOf), notesPick, () => renderNotesList());
  if (!list.length) {
    el.innerHTML = `<p class="empty">${all.length ? "No notes match." : "No notes yet. Tap one of the buttons above to start one. Every note is dated, and you can give it a heading so it's easy to find."}</p>`;
    undo.showIn(el, redraw);
    return;
  }
  let lastDay = "";
  // Show by date (newest first), by Bible study, or by passage (in Bible order).
  const by = notesBy;
  // Each note in full, as it looks printed: the words with their formatting, verses and pictures.
  const para = (t) =>
    linkRefs(esc(t))
      .split(/\n{2,}/)
      .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
      .join("");
  const groupOf = (e) =>
    by === "study"
      ? e.kind === "study" && PATH_BY_ID[e.path]
        ? `${PATH_BY_ID[e.path].name} study`
        : NOTE_LABEL[noteGroup(e.kind)] || NOTE_LABEL[e.kind] || "Notes"
      : by === "passage"
        ? aboutPicked(e)?.name || "No passage named"
        : dayLabel(dayOf(e.created));
  const order = (e) => passageOrder(aboutPicked(e));
  if (by === "study")
    list.sort(
      (a, b) => groupOf(a).localeCompare(groupOf(b)) || String(b.created).localeCompare(String(a.created)),
    );
  if (by === "passage")
    list.sort((a, b) => order(a) - order(b) || String(b.created).localeCompare(String(a.created)));
  el.innerHTML = list
    .map((e) => {
      const d = groupOf(e);
      const head =
        d !== lastDay
          ? `<h3 class="nl-day">${by === "passage" ? "📖 " : by === "study" ? "🧭 " : ""}${esc(d)}</h3>`
          : "";
      lastDay = d;
      const k = KIND[e.kind];
      const body = e.text?.trim() ? paraInk(e.text, e.pics, para) : "";
      const open = e.id === tappedNote;
      const refs = scanRefs(`${e.passage || ""}`).concat(
        e.ref && e.kind !== "church" && e.kind !== "class"
          ? [{ ...keyRef(e.ref), verse: 0, end: 0, name: keyRef(e.ref).name }]
          : [],
      );
      return `${head}<article class="note-card np-entry nk-${e.kind}${e.id === justSaved ? " just-saved" : ""}${open ? " tapped" : ""}" data-entry-id="${e.id}">
      ${choosing ? `<label class="nc-pick"><input type="checkbox" data-pick="${e.id}" ${picked.has(e.id) ? "checked" : ""}> Print this one</label>` : ""}
      <button type="button" class="wr-trash np-bin" data-bin="${e.id}" aria-label="Delete ${esc(e.title || defaultHeading(e))}">🗑</button><button type="button" class="nc-open" data-note="${e.id}" aria-expanded="${open}"><span class="nc-kind">${k.icon} ${esc(NOTE_LABEL[e.kind])} · ${esc(timeOf(e.created))}${e.kind === "study" && PATH_BY_ID[e.path] ? `<small class="nc-path">${esc(PATH_BY_ID[e.path].name)} path</small>` : ""}</span><strong class="nc-title">${esc(e.title || defaultHeading(e))}</strong>${e.speaker ? `<span class="nc-sub">${esc(e.speaker)}</span>` : ""}</button>${e.id === justSaved ? `<p class="np-saved" role="status">Saved ✓</p>` : ""}
      ${refs.length ? `<p class="nc-refs">${refs.map((r) => refButton(r)).join(" ")}</p>` : ""}
      ${(e.quotes || []).map((q, i) => quoteCardHtml(q, i, false)).join("")}
      ${body ? `<div class="nc-snip nf-${esc(e.font || "classic")}">${body}</div>` : ""}
      ${
        loosePics(e).length
          ? `<div class="ee-pics">${loosePics(e)
              .map((pc, i) => picHtml(pc, i, false))
              .join("")}</div>`
          : ""
      }
      <div class="np-acts" ${open ? "" : "hidden"}><button type="button" data-change="${e.id}">✏️ Change</button><button type="button" class="np-del" data-del="${e.id}">🗑 Delete</button><button type="button" data-print1="${e.id}">🖨 Print</button></div>
    </article>`;
    })
    .join("");
  // Tap a note to pick it: it lights up with Change, Delete and Print. Tap it again to put them away.
  const pick = (id) => {
    tappedNote = tappedNote === id ? null : id;
    el.querySelectorAll(".np-entry").forEach((a) => {
      const on = a.dataset.entryId === tappedNote;
      a.classList.toggle("tapped", on);
      a.querySelector(".np-acts").hidden = !on;
      a.querySelector("[data-note]").setAttribute("aria-expanded", String(on));
      const d = a.querySelector("[data-del]");
      d.dataset.sure = "";
      d.textContent = "🗑 Delete";
    });
  };
  el.querySelectorAll("[data-note]").forEach((b) => b.addEventListener("click", () => pick(b.dataset.note)));
  el.querySelectorAll(".np-entry").forEach((a) =>
    a.addEventListener("click", (ev) => {
      if (!ev.target.closest("button, a, input, label, .ref-link, .np-edit")) pick(a.dataset.entryId);
    }),
  );
  // The 🗑 on a note, or a swipe to the left: its buttons come out with Delete ready, one tap from gone.
  const readyToDelete = (a) => {
    if (tappedNote !== a.dataset.entryId) pick(a.dataset.entryId);
    const del = a.querySelector("[data-del]");
    if (del.dataset.sure !== "1") del.click(); // a second swipe never deletes by itself
  };
  el.querySelectorAll(".np-entry").forEach((a) => {
    onSwipeLeft(a, () => readyToDelete(a));
    a.querySelector("[data-bin]").addEventListener("click", () => readyToDelete(a));
  });
  // ✏️ Change opens the note right there on the page, in its place.
  el.querySelectorAll("[data-change]").forEach((b) =>
    b.addEventListener("click", () => {
      const art = b.closest(".np-entry");
      el.querySelectorAll(".np-edit").forEach((x) => x.remove());
      el.querySelectorAll(".np-entry[hidden]").forEach((x) => {
        x.hidden = false;
      });
      $("#notesEditor").innerHTML = "";
      const host = document.createElement("div");
      host.className = "entry-host np-edit";
      host.id = "notesEditHere";
      art.after(host);
      art.hidden = true;
      tappedNote = null;
      $("#notesPage")?.classList.add("writing");
      openEntry({ id: b.dataset.change }, host);
    }),
  );
  el.querySelectorAll("[data-del]").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.sure !== "1") {
        b.dataset.sure = "1";
        b.textContent = "Tap again to delete";
        return;
      }
      undo.set(store.removeWritten("entries", b.dataset.del));
      tappedNote = null;
      renderNotesList();
      renderJournalList();
    }),
  );
  el.querySelectorAll("[data-print1]").forEach((b) =>
    b.addEventListener("click", () => {
      const x = store.entry(b.dataset.print1);
      if (x) printNotesBook([{ id: b.dataset.print1, ...x }]);
    }),
  );
  if (justSaved) el.querySelector(".just-saved")?.scrollIntoView({ block: "center", behavior: "smooth" });
  el.querySelectorAll("[data-pick]").forEach((c) =>
    c.addEventListener("change", () => {
      if (c.checked) picked.add(c.dataset.pick);
      else picked.delete(c.dataset.pick);
      syncPrintButtons();
    }),
  );
  syncPrintButtons();
  undo.showIn(el, redraw);
}

// Choosing which notes to print: tick the ones you want, then print them (or save as a PDF).
let choosing = false;
const picked = new Set();

// The Print button says how many notes it will print.
function syncPrintButtons() {
  const all = shownNotes();
  const pb = $("#printNotes"),
    cb = $("#chooseNotes");
  if (!pb || !cb) return;
  pb.hidden = !all.length;
  cb.hidden = !all.length;
  const n = [...picked].filter((id) => all.some((e) => e.id === id)).length;
  pb.textContent = choosing
    ? n
      ? `🖨 Print the ${n} I picked`
      : "Tick the notes to print"
    : all.length === openEntries().filter((e) => NOTE_KINDS.includes(e.kind)).length
      ? "🖨 Print all my notes"
      : `🖨 Print these ${all.length}`;
  pb.disabled = choosing && !n;
  cb.textContent = choosing ? "Done choosing" : "☑ Choose which to print";
}

// The dates these notes cover, such as "Nov 2 – Dec 25, 2026".
const noteRange = (list) => {
  const d = list.map((e) => dayOf(e.created)).sort();
  const f = (x) =>
    new Date(`${x}T12:00:00`).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  return d[0] === d[d.length - 1] ? f(d[0]) : `${f(d[0])} to ${f(d[d.length - 1])}`;
};

// The Bible studies these notes belong to.
const studyPathsLine = (list) => {
  const p = [...new Set(list.map((e) => PATH_BY_ID[e.path]?.name).filter(Boolean))];
  return p.length ? ` · ${p.join(", ")} path${p.length > 1 ? "s" : ""}` : "";
};

// Notes on paper: each note with its heading, date, passage, verses, tables and pictures. They print
// from the first written to the last or, with "byBook", in the Bible's order under each book's name.
// "about" says which passage a note goes under.
export function printNotesBook(list, title = "My Notes", { byBook = false, about = notePassage } = {}) {
  if (!list.length) {
    mascotSay("There are no notes to print here yet.");
    return;
  }
  const name = (store.get("name") || "").trim();
  const days = [...new Set(list.map((e) => dayOf(e.created)))].sort();
  // Bold, highlights and pictures print the way they look on screen.
  const para = (t) =>
    esc(t)
      .split(/\n{2,}/)
      .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
      .join("");
  const passage = new Map(list.map((e) => [e, byBook ? about(e) : null]));
  const inOrder = [...list].sort(
    (a, b) =>
      passageOrder(passage.get(a)) - passageOrder(passage.get(b)) || a.created.localeCompare(b.created),
  );
  // The book's name, above the first note about it
  const bookHead = (e, i) => {
    const name = (x) => (passage.get(x) ? BOOK_BY_ID[passage.get(x).book].name : "Other notes");
    return byBook && (!i || name(e) !== name(inOrder[i - 1]))
      ? `<h2 class="pn-book-name">${esc(name(e))}</h2>`
      : "";
  };
  // One note on paper
  const one = (e) => `<section class="pn-note nk-${e.kind}">
      <p class="pn-meta">${esc(NOTE_LABEL[e.kind] || KIND[e.kind]?.label || "Note")} · ${esc(stampNow(new Date(e.created)))}</p>
      <h2>${esc(NOTE_KINDS.includes(e.kind) ? e.title || defaultHeading(e) : e.title || entryLabel(e))}</h2>
      ${e.kind === "study" && PATH_BY_ID[e.path] ? `<p class="pn-path">${esc(PATH_BY_ID[e.path].name)} path</p>` : ""}
      ${e.speaker || e.passage || (e.ref && e.kind !== "church" && e.kind !== "class") ? `<p class="pn-sub">${[e.speaker, e.passage, e.ref && e.kind !== "church" && e.kind !== "class" ? keyRef(e.ref).name : ""].filter(Boolean).map(esc).join(" · ")}</p>` : ""}
      ${(e.quotes || []).map((q, i) => quoteCardHtml(q, i, false)).join("")}
      ${e.text ? `<div class="pb-lines nf-${esc(e.font || "classic")}">${paraInk(e.text, e.pics, para)}</div>` : ""}
      ${
        loosePics(e).length
          ? `<div class="ee-pics">${loosePics(e)
              .map((pc, i) => picHtml(pc, i, false))
              .join("")}</div>`
          : ""
      }
      ${e.prayer?.trim() ? `<h4 class="note-h">🙏 Prayer</h4><div class="pb-lines">${para(e.prayer)}</div>` : ""}${e.gratitude?.trim() ? `<h4 class="note-h">❀ Thankful for</h4><div class="pb-lines">${para(e.gratitude)}</div>` : ""}
      ${
        scanRefs(`${e.passage || ""} ${e.text || ""}`).length
          ? `<p class="pn-verses">Verses: ${scanRefs(`${e.passage || ""} ${e.text || ""}`)
              .map((r) => esc(r.name))
              .join(" · ")}</p>`
          : ""
      }
    </section>`;
  const html =
    list.length === 1
      ? `<article class="pn-book">${one(list[0])}</article>`
      : `<section class="pn-cover"><div class="pb-art">${seaScene(store.get("style"), { height: 120 })}</div><p class="pb-orn" aria-hidden="true">❦</p><h1>${esc(title)}</h1>
      ${list.every((e) => e.kind === "study") && studyPathsLine(list) ? `<p class="pn-path">${esc(studyPathsLine(list).slice(3))}</p>` : ""}
      <p class="pb-by">${name ? esc(name) : ""}</p><p class="pb-range">${list.length} note${list.length === 1 ? "" : "s"} · ${days.length > 1 ? `${esc(dayLabel(days[0]))} to ${esc(dayLabel(days[days.length - 1]))}` : esc(dayLabel(days[0]))}</p></section>
      <article class="pn-book">${inOrder.map((e, i) => bookHead(e, i) + one(e)).join("")}</article>`;
  printPages(html, "notes", title);
}

// The notes that match the search box and the filter.
function shownNotes() {
  const q = norm($("#notesSearch")?.value || "");
  return openEntries().filter(
    (e) =>
      NOTE_KINDS.includes(e.kind) &&
      (notesFilter === "all" || noteGroup(e.kind) === notesFilter) &&
      (!notesPick.book || aboutPicked(e)) &&
      (!q ||
        norm(
          `${e.title || ""} ${e.text || ""} ${e.speaker || ""} ${e.passage || ""} ${e.ref ? keyRef(e.ref).name : ""} ${(e.quotes || []).map((x) => x.text).join(" ")} ${(
            e.pics || []
          )
            .filter((p) => p.t === "table")
            .map((p) => p.rows.flat().join(" "))
            .join(" ")}`,
        ).includes(q)),
  );
}

// Connects the buttons on the My Notes page. Runs once, when the app starts.
export function initMyNotes() {
  $("#notesBy")
    ?.querySelectorAll("[data-by]")
    .forEach((b) =>
      b.addEventListener("click", () => {
        notesBy = b.dataset.by;
        $("#notesBy")
          .querySelectorAll("[data-by]")
          .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        renderNotesList();
      }),
    );
  // While a note is being written on the page, the others fade back and "Today" sits above it.
  {
    const page = $("#notesPage"),
      host = $("#notesEditor");
    if (page && host)
      new MutationObserver(() => {
        const writing = Boolean(
          page.querySelector("#notesEditor .entry-editor, #notesEditor #entryText, .np-edit #entryText"),
        );
        page.classList.toggle("writing", writing);
        if (!page.querySelector(".np-edit #entryText"))
          page.querySelectorAll(".np-edit").forEach((x) => {
            if (!x.querySelector(".ee-saved")) x.remove();
          });
        host.dataset.today = `Today, ${new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}`;
      }).observe(page, { childList: true, subtree: true });
  }
  $("#printNotes")?.addEventListener("click", () => {
    let list = shownNotes().filter((e) => !choosing || picked.has(e.id));
    // With "Include my journal entries", the journal comes along too (when it isn't locked).
    const withJournal = $("#printWithJournal")?.checked;
    if (withJournal && journalLocked()) {
      mascotSay("Unlock your journal first, then print again to include it.");
      return;
    }
    if (withJournal)
      list = [
        ...list,
        ...openEntries().filter(
          (e) =>
            !NOTE_KINDS.includes(e.kind) && !KIND[e.kind]?.notesOnly && (!notesPick.book || aboutPicked(e)),
        ),
      ].sort((a, b) => String(a.created).localeCompare(String(b.created)));
    printNotesBook(
      list,
      `${withJournal ? "My Notes and Journal" : notesFilter === "all" ? "My Notes" : NOTE_LABEL[notesFilter]}${pickedWords(notesPick)}`,
      { byBook: notesBy === "passage", about: aboutPicked },
    );
  });
  $("#chooseNotes")?.addEventListener("click", () => {
    choosing = !choosing;
    if (!choosing) picked.clear();
    renderNotesList();
  });
  document.querySelectorAll("[data-new-note]").forEach((b) =>
    b.addEventListener("click", () => {
      if ($("#notesList .np-edit")) renderNotesList(); // only one note open for writing at a time
      openEntry({ kind: b.dataset.newNote }, $("#notesEditor"));
    }),
  );
  $("#notesSearch")?.addEventListener("input", () => renderNotesList());
  $("#journalSearch")?.addEventListener("input", () => renderJournalList());
  document
    .querySelectorAll("[data-open-games]")
    .forEach((b) => b.addEventListener("click", () => quest.open()));
  // Quick links at the top of the side margin: notes, journal and games one tap away.
  document.querySelectorAll("[data-margin-go]").forEach((b) =>
    b.addEventListener("click", () => {
      if (window.innerWidth < 1000) setMargin(false);
      if (b.dataset.marginGo) showView(b.dataset.marginGo);
    }),
  );
}
