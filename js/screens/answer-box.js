// The place to answer one question of a devotional or a Bible study: type in it, or write by hand with a
// finger or an Apple Pencil. It's always optional, and stays folded until they tap "Write my answer".
//
// An answer can be folded away again, and then only a small "Answered" shows. That's also how it looks whenever the
// page is opened, so nobody who picks up the device sees what was written. Nothing about the saved answer changes.
//
// An answer saves by itself, and shows in the journal of the study it belongs to (js/screens/study-journal.js).
// With the journal locked, the part they're on now still opens and changes as usual (js/core/study-sets.js). In an
// earlier part someone can still write something new, but what was saved before stays hidden, and the new words
// are added under it.
import { chapterOf } from "../content/devotionals.js";
import { esc } from "../core/dom.js";
import { PATH_BY_ID } from "../core/paths.js";
import { store } from "../core/store.js";
import { beginSet, hasAnswers, setOf, staysOpen } from "../core/study-sets.js";
import { undoLine } from "./delete-line.js";
import { answerId, filedUnder, keepAnswers, marksOn, saveSoon, setMarks } from "./devotional.js";
import { picHtml } from "./entry-editor.js";
import { openInk } from "./ink.js";
import { journalLocked, notesLocked, unlockForm } from "./journal-lock.js";
import { renderJournal, renderJournalList } from "./journal.js";
import { renderNotesList } from "./my-notes.js";
import { linkRefs } from "./scripture-links.js";

const NOTHING = { text: "", pics: [] };

// What's saved for a question: { text, pics }, both empty when there's nothing yet.
const savedIn = (id) => {
  const { text = "", pics = [] } = store.entry(id) || NOTHING;
  return { text, pics };
};

// Whether an answer has anything in it, typed or written by hand.
export const hasAnswer = (e) => Boolean(e?.text?.trim() || e?.pics?.length);

// Whether a question is in a part that's waiting for the passcode. One with nothing written in it never is.
function partLocked(ref, id) {
  const set = setOf(filedUnder(ref, id));
  return journalLocked() && !staysOpen(set) && hasAnswers(set);
}

/* ----- What it looks like ----- */

// "Saved ✓ in your study journal", with a way to open that journal.
const savedHtml = (id) => {
  const study = store.entry(id)?.study;
  return PATH_BY_ID[study]
    ? `Saved ✓ in your <button type="button" class="quiet-link" data-study-journal="${study}">study journal</button>`
    : "Saved ✓";
};

// One question. The box to write in stays away until they ask for it, and a skipped question shrinks to one line.
export function questionHtml(ref, { about, ask, blip }) {
  const id = answerId(ref, ask),
    locked = partLocked(ref, id),
    saved = savedIn(id),
    answered = hasAnswer(saved),
    readable = answered && !locked;
  if (!answered && marksOn(ref).skipped.includes(id))
    return `<section class="dv-q is-skipped" data-answer="${id}"><p class="dv-ask">${esc(ask)}</p><button type="button" data-dv-back>Bring back</button></section>`;
  return `<section class="dv-q" data-answer="${id}">
    ${about ? `<p class="dv-about">${esc(about)}</p>` : ""}
    ${blip ? `<p class="dv-blip">${esc(blip.text)} <a href="${esc(blip.url)}" target="_blank" rel="noopener">${esc(blip.from)} ↗</a> <small>${esc(blip.date)}</small></p>` : ""}
    <p class="dv-ask">${linkRefs(esc(ask), chapterOf(ref).split(".")[0])}</p>
    <p class="dv-kept"${answered && locked ? "" : " hidden"}>🔒 Your answer is saved. <button type="button" class="quiet-link" data-dv-unlock>Unlock to read it</button></p>
    <button type="button" class="dv-answered" data-dv-show${readable ? "" : " hidden"}><span class="dv-tick" aria-hidden="true">✓</span>Answered <span class="dv-show">Show</span></button>
    <div class="dv-acts"${readable ? " hidden" : ""}><button type="button" data-dv-write>＋ Write my answer</button><button type="button" data-dv-hand>✏️ By hand</button><button type="button" data-dv-skip aria-label="Skip this question"${answered ? " hidden" : ""}>✕ Skip</button></div>
    <div class="dv-write" hidden><textarea rows="3" aria-label="My answer: ${esc(ask)}" placeholder="Type here. A word or two is plenty…">${readable ? esc(saved.text) : ""}</textarea>
    <div class="dv-hand"></div>
    <p class="dv-status" role="status">${readable ? savedHtml(id) : "Saves by itself"}</p>
    <div class="dv-row"><button type="button" class="dv-tool dv-hide" data-dv-hide>▴ Hide my answer</button><button type="button" class="dv-tool" data-dv-hand>✏️ By hand</button>${locked ? "" : `<button type="button" class="dv-tool" data-dv-add aria-expanded="false">＋ Add to…</button>`}<button type="button" class="dv-trash" aria-expanded="false">🗑 Delete</button><button type="button" class="wr-gone" hidden>Yes, delete it</button></div>
    <div class="dv-copies" hidden><button type="button" class="dv-tool" data-dv-one="day">✎ My daily journal</button><button type="button" class="dv-tool" data-dv-one="note">📝 My notes</button></div></div>
  </section>`;
}

// An answer to read, under its question. The drawings are shown too.
export const answerHtml = (e) =>
  `<p class="ma-ask">${esc(e.title)}</p>${e.text ? `<p class="ma-text">${esc(e.text)}</p>` : ""}${(e.pics || []).map((p, i) => picHtml(p, i, false)).join("")}`;

/* ----- Folding answers away ----- */

// How to fold away each answer that is open now.
const openNow = new Set();

// Folds them all, so the next person to pick up the device can't read them. Called when they go to another page,
// close the devotional, or put the app away.
export function hideAnswers() {
  keepAnswers();
  openNow.forEach((fold) => fold());
  openNow.clear();
}

// Drawing a page of questions again (after a skip, say) leaves the answers that were open as they were. Call it
// before, and what it returns after.
export function keepingOpen(host) {
  const ids = [...host.querySelectorAll(".dv-q")]
    .filter((q) => q.querySelector(".dv-write:not([hidden])"))
    .map((q) => q.dataset.answer);
  return () =>
    ids.forEach((id) => host.querySelector(`[data-answer="${id}"] [data-dv-show]:not([hidden])`)?.click());
}

/* ----- Making it work ----- */

// Connects one question: writing, drawing, skipping, copying, and deleting with Undo. "redraw" draws the whole
// page of questions again, and "changed" is told after something is saved.
export function wireAnswer(ref, q, redraw, changed) {
  const id = q.dataset.answer,
    locked = partLocked(ref, id),
    find = (sel) => q.querySelector(sel);
  const skip = (on) => () => {
    keepAnswers();
    const others = marksOn(ref).skipped.filter((x) => x !== id);
    setMarks(ref, { skipped: on ? [...others, id] : others });
    redraw();
  };
  find("[data-dv-skip]")?.addEventListener("click", skip(true));
  find("[data-dv-back]")?.addEventListener("click", skip(false));
  const box = find("textarea");
  if (!box) return;
  const ask = find(".dv-ask").textContent,
    say = find(".dv-status"),
    trash = find(".dv-trash"),
    gone = find(".wr-gone"),
    copies = find(".dv-copies"),
    add = find("[data-dv-add]");
  // Locked: "before" is what was saved already. It isn't shown, and what they write now goes under it.
  let before = locked ? savedIn(id) : NOTHING,
    pics = locked ? [] : [...savedIn(id).pics];

  const showCopies = (on) => {
    copies.hidden = !on;
    add?.setAttribute("aria-expanded", String(on));
  };
  // The red Delete shows only after 🗑 is tapped.
  const sure = (on) => {
    gone.hidden = !on;
    trash.setAttribute("aria-expanded", String(on));
  };
  // Opens the box to write in, or puts it away. An answer that may be read leaves its "Answered" behind.
  const writing = (on) => {
    const answered = !locked && hasAnswer(savedIn(id));
    find(".dv-acts").hidden = on || answered;
    find(".dv-answered").hidden = on || !answered;
    find(".dv-write").hidden = !on;
    if (on) openNow.add(fold);
    else openNow.delete(fold);
  };
  // Folds the answer away. In a locked part, the words leave the page too.
  const fold = () => {
    if (!locked) return writing(false);
    before = savedIn(id);
    box.value = "";
    pics = [];
    drawPics();
    writing(false);
    find(".dv-kept")?.toggleAttribute("hidden", !hasAnswer(before));
    find("[data-dv-skip]").hidden = hasAnswer(before);
  };
  // Saves the box and the drawings. Nothing is drawn again while they type, so the keyboard stays where it is.
  const save = () => {
    const now = {
      text: [before.text, box.value.trim()].filter(Boolean).join("\n\n"),
      pics: [...before.pics, ...pics],
    };
    const had = store.entry(id);
    if (hasAnswer(now)) {
      const filed = filedUnder(ref, id);
      beginSet(setOf(filed));
      store.saveEntry(id, { ...filed, title: ask, ...now });
    } else if (had) store.deleteEntry(id);
    say.innerHTML = hasAnswer(now) ? savedHtml(id) : "Saves by itself";
    sure(false);
    changed();
  };

  // The drawings, each with Change and an ✕. Pictures of other kinds, added on the Notes page, only show.
  function drawPics() {
    const host = find(".dv-hand");
    host.innerHTML = pics.map((p, i) => picHtml(p, i, p.t === "ink")).join("");
    host
      .querySelectorAll("[data-iedit]")
      .forEach((b) => b.addEventListener("click", () => draw(Number(b.dataset.iedit))));
    host.querySelectorAll("[data-px]").forEach((b) =>
      b.addEventListener("click", () => {
        pics = pics.filter((_, i) => i !== Number(b.dataset.px));
        drawPics();
        save();
      }),
    );
  }
  // Opens the full-screen page for writing by hand: a new one, or one to change.
  async function draw(at = pics.length) {
    keepAnswers();
    const n = 1 + Math.max(0, ...[...before.pics, ...pics].map((p) => Number(p.n) || 0));
    const pic = await openInk(pics[at] || { t: "ink", bg: "lines", n });
    if (!pic) return;
    pics[at] = pic;
    pics = pics.filter((p) => p.t !== "ink" || p.s.length); // wiped clean means taken out
    drawPics();
    writing(Boolean(pics.length || box.value.trim()));
    save();
    if (!q.isConnected) redraw(); // the page was drawn again while they were writing
  }
  drawPics();

  find("[data-dv-write]").addEventListener("click", () => {
    writing(true);
    box.focus();
  });
  find("[data-dv-show]").addEventListener("click", () => writing(true));
  find("[data-dv-hide]").addEventListener("click", () => {
    keepAnswers();
    fold();
    q.querySelector(
      "button:is(.dv-answered, [data-dv-unlock], [data-dv-write]):not([hidden], [hidden] *)",
    )?.focus();
  });
  // The passcode was typed to read this answer, so it opens.
  find("[data-dv-unlock]").addEventListener("click", () => {
    keepAnswers();
    const page = q.parentElement;
    const show = () => {
      redraw();
      page.querySelector(`[data-answer="${id}"] [data-dv-show]`)?.click();
    };
    find(".dv-kept").replaceWith(unlockForm("journal", show));
  });
  q.querySelectorAll("[data-dv-hand]").forEach((b) => b.addEventListener("click", () => draw()));
  box.addEventListener("input", () => {
    say.textContent = "Saving…";
    saveSoon(save);
  });
  box.addEventListener("change", keepAnswers); // left the box: save now

  add?.addEventListener("click", () => showCopies(copies.hidden));
  copies.querySelectorAll("[data-dv-one]").forEach((b) =>
    b.addEventListener("click", () => {
      keepAnswers();
      const entry = store.entry(id);
      say.textContent = hasAnswer(entry)
        ? copyTo(b.dataset.dvOne, { key: id, ref: entry.ref, title: ask, answers: [entry], only: true })
        : "Write something first, then add it.";
      showCopies(false);
    }),
  );

  trash.addEventListener("click", () => sure(gone.hidden));
  gone.addEventListener("click", () => {
    keepAnswers();
    // Locked: only what was just written goes. The answer from before stays.
    const back = locked ? null : store.removeWritten("entries", id);
    const had = Boolean(box.value.trim() || pics.length);
    box.value = "";
    pics = [];
    drawPics();
    writing(false);
    save();
    if (!had || locked) return; // an empty box was only put away
    const undo = undoLine(
      () => {
        back();
        box.value = savedIn(id).text;
        pics = [...savedIn(id).pics];
        drawPics();
        undo.remove();
        writing(true);
        save();
      },
      () => undo.remove(),
    );
    q.append(undo);
  });
}

/* ----- A copy for the daily journal or the notes ----- */

// Puts a copy of some answers in the Journal ("day") or Notes ("note") as one entry, and returns the words to say.
// Adding again after writing more updates that copy, unless they've changed the copy themselves; then it's a new one.
//   key: what the copy is of. only: one answer, so its question is the title and isn't said twice.
export function copyTo(kind, { key, ref, title, answers, only = false }) {
  if (journalLocked() || (kind === "note" && notesLocked()))
    return "Those are locked. Unlock them first, then tap this again.";
  const text = answers.map((e) => (only ? e.text : `**${e.title}**\n${e.text}`)).join("\n\n");
  const pics = answers.flatMap((e) => e.pics || []).map((p, i) => ({ ...p, n: i + 1 }));
  let id = `dv-copy-${kind}-${key}`;
  const was = store.entry(id);
  if (was && was.text !== was.copied) id += `-${Date.now().toString(36)}`;
  store.saveEntry(id, {
    kind,
    ref,
    title,
    text,
    copied: text,
    ...(pics.length || was?.pics ? { pics } : {}),
    ...(kind === "day" ? { opener: "My Reflection" } : {}),
  });
  renderJournalList();
  renderNotesList();
  renderJournal({ answers: false });
  const same = was?.text === text && (was.pics?.length || 0) === pics.length;
  return `${same ? "Already in" : "Added to"} your ${kind === "note" ? "Notes" : "Journal"} ✓`;
}
