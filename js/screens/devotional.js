// The Devotional under each chapter: thought questions, a short reading and questions to reflect on,
// each with a place to write. It shows in two places: the card below Quick check, and the split screen.
//
// Answers save by themselves as journal-style entries of their own kind ("devotion"), one for each
// question, so they back up and sync like everything else. The journal passcode covers them. They stay
// out of the Journal and Notes lists unless someone adds a copy there.
import { devotionalFor, loadDevotionals } from "../content/devotionals.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { undoLine } from "./delete-line.js";
import { journalLocked, notesLocked } from "./journal-lock.js";
import { renderJournal, renderJournalList, unlockButton } from "./journal.js";
import { renderNotesList } from "./my-notes.js";
import { keyRef } from "./my-reading.js";

// The entry that holds the answer to one question. It's the same on every device, so two devices
// never end up with two answers to one question: "dv-RUT.2-1x9k3f".
const answerId = (ref, ask) => {
  let h = 5381;
  for (const c of ask) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return `dv-${ref}-${h.toString(36)}`;
};

// Everything answered on one chapter, in the order it was first written.
const answersOn = (ref) =>
  store
    .allEntries()
    .filter((e) => e.kind === "devotion" && e.ref === ref)
    .reverse();

/* ----- Saving as they type ----- */
let waiting = null; // { timer, save } while something typed hasn't been saved yet

// Saves whatever was typed a moment ago, right now.
export function keepAnswers() {
  if (!waiting) return;
  clearTimeout(waiting.timer);
  const { save } = waiting;
  waiting = null;
  save();
}

// Saves shortly after the last key, instead of on every one.
export function saveSoon(save) {
  clearTimeout(waiting?.timer);
  waiting = { save, timer: setTimeout(keepAnswers, 400) };
}

/* ----- What it looks like ----- */

// One question, and the box to answer it in.
function questionHtml(ref, { about, ask, fact }, locked) {
  const id = answerId(ref, ask),
    text = locked ? "" : store.entry(id)?.text || "";
  return `<section class="dv-q" data-answer="${id}">
    ${about ? `<p class="dv-about">${esc(about)}</p>` : ""}
    ${fact ? `<p class="dv-fact">${esc(fact.text)} <a href="${esc(fact.url)}" target="_blank" rel="noopener">${esc(fact.from)} ↗</a></p>` : ""}
    <p class="dv-ask" id="${id}-ask">${esc(ask)}</p>
    ${
      locked
        ? ""
        : `<textarea rows="2" aria-label="My answer: ${esc(ask)}" placeholder="Write your answer…">${esc(text)}</textarea>
    <div class="dv-row"${text ? "" : " hidden"}><span role="status">Saved ✓</span><button type="button" class="dv-trash" aria-expanded="false">🗑 Delete</button><button type="button" class="wr-gone" hidden>Yes, delete it</button></div>`
    }
  </section>`;
}

// The whole devotional for one chapter. "close" adds a row on top with Quick check and an ✕, for the card
// under the chapter; the split screen has its own.
function devotionalHtml(ref, d, { close, locked }) {
  const asks = [...d.think, ...d.reflect.map((ask) => ({ ask }))].map((x) => answerId(ref, x.ask));
  // A question that has been reworded since they answered it: their answer still shows, with the old words.
  const earlier = locked ? [] : answersOn(ref).filter((e) => !asks.includes(e.id));
  const show = (x) => questionHtml(ref, x, locked);
  return `${
    close
      ? `<div class="dv-top"><div class="dv-pick" role="group" aria-label="What to do with this chapter">
      <button type="button" aria-pressed="true">Devotional</button><button type="button" aria-pressed="false" data-dv="check">Quick check</button></div>
      <button type="button" class="ws-close" data-dv="close" aria-label="Close the devotional">✕</button></div>`
      : ""
  }
    <h3>Thought questions</h3>
    <p class="muted dv-say">There are no wrong answers here. ${locked ? "" : "Write a little or a lot. It saves by itself with this chapter."}</p>
    ${locked ? `<div data-dv-lock></div>` : ""}
    ${d.think.map(show).join("")}
    <div class="dv-read"><p class="dv-about">Devotional</p><h3>${esc(d.title)}</h3>
      <blockquote>“${esc(d.quote)}” <cite>${esc(keyRef(ref).name)}:${esc(d.verse)}, BSB</cite></blockquote>
      <p>${esc(d.read)}</p></div>
    ${d.reflect.map((ask) => show({ ask })).join("")}
    ${earlier.length ? `<h3>Your earlier answers</h3>${earlier.map((e) => show({ ask: e.title }, false)).join("")}` : ""}
    ${
      locked
        ? ""
        : `<div class="dv-keep"${answersOn(ref).length ? "" : " hidden"}><p>Want a copy of your answers somewhere else too?</p>
      <button type="button" data-dv-copy="day">✎ Add to my Journal</button><button type="button" data-dv-copy="note">📝 Add to my Notes</button><p role="status" class="dv-copied"></p></div>`
    }
    <p class="dv-more"><b>Go further:</b> ${d.more.map((m) => `<a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.who)}: ${esc(m.what)} ↗</a>`).join(" · ")}</p>
    <p class="dv-bible">Bible quotes are from the <a href="https://berean.bible" target="_blank" rel="noopener">Berean Standard Bible</a>.</p>`;
}

/* ----- Making it work ----- */

// Puts a chapter's devotional ("RUT.2") inside an element, and connects it.
export function drawDevotional(host, ref, { close = false } = {}) {
  const { book, chapter } = keyRef(ref),
    d = devotionalFor(book, chapter);
  host.classList.add("devotional");
  host.dataset.devotional = ref;
  if (!d) {
    host.innerHTML = `<p class="muted dv-say">There isn't a devotional for ${esc(keyRef(ref).name)} yet. You can still write about it: pick My notes or My journal in the list above.</p>`;
    return;
  }
  const locked = journalLocked();
  host.innerHTML = devotionalHtml(ref, d, { close, locked });
  host.querySelector("[data-dv-lock]")?.replaceWith(unlockButton("journal"));
  host.querySelector('[data-dv="check"]')?.addEventListener("click", () => $("#triviaBtn").click());
  host.querySelector('[data-dv="close"]')?.addEventListener("click", closeCard);
  host.querySelectorAll(".dv-q").forEach((q) => wireAnswer(host, ref, q));
  host
    .querySelectorAll("[data-dv-copy]")
    .forEach((b) => b.addEventListener("click", () => copyAnswers(host, ref, b.dataset.dvCopy)));
}

// Connects one answer: saving, and deleting with Undo.
function wireAnswer(host, ref, q) {
  const box = q.querySelector("textarea");
  if (!box) return;
  const id = q.dataset.answer,
    ask = q.querySelector(".dv-ask").textContent,
    row = q.querySelector(".dv-row"),
    trash = q.querySelector(".dv-trash"),
    gone = q.querySelector(".wr-gone");
  // The red Delete shows only after 🗑 is tapped.
  const sure = (on) => {
    gone.hidden = !on;
    trash.setAttribute("aria-expanded", String(on));
  };
  const refresh = () => {
    row.hidden = !box.value.trim();
    sure(false);
    host.querySelector(".dv-keep").hidden = !answersOn(ref).length;
    showHint();
  };
  box.addEventListener("input", () => {
    q.querySelector(".wr-undo")?.remove();
    row.querySelector("[role=status]").textContent = "Saving…";
    row.hidden = false;
    saveSoon(() => {
      const text = box.value.trim();
      if (text) store.saveEntry(id, { kind: "devotion", ref, title: ask, text });
      else if (store.entry(id)) store.deleteEntry(id);
      row.querySelector("[role=status]").textContent = "Saved ✓";
      refresh();
    });
  });
  box.addEventListener("change", keepAnswers); // left the box: save now
  trash.addEventListener("click", () => sure(gone.hidden));
  gone.addEventListener("click", () => {
    keepAnswers();
    const back = store.removeWritten("entries", id);
    box.value = "";
    refresh();
    const undo = undoLine(
      () => {
        back();
        box.value = store.entry(id)?.text || "";
        undo.remove();
        refresh();
      },
      () => undo.remove(),
    );
    box.after(undo);
  });
}

// Puts a copy of all the answers in the Journal ("day") or Notes ("note"), as one entry. Adding again
// after writing more updates that copy, unless they've changed the copy themselves; then it's a new one.
function copyAnswers(host, ref, kind) {
  keepAnswers();
  const say = host.querySelector(".dv-copied");
  if (kind === "note" ? notesLocked() : journalLocked()) {
    say.textContent = "Those are locked. Unlock them first, then tap this again.";
    return;
  }
  // In the order of the page, with each question in bold above its answer.
  const order = [...host.querySelectorAll(".dv-q")].map((q) => q.dataset.answer);
  const text = answersOn(ref)
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
    .map((e) => `**${e.title}**\n${e.text}`)
    .join("\n\n");
  let id = `dv-copy-${kind}-${ref}`;
  const was = store.entry(id);
  if (was && was.text !== was.copied) id += `-${Date.now().toString(36)}`;
  store.saveEntry(id, {
    kind,
    ref,
    title: `${keyRef(ref).name} devotional`,
    text,
    copied: text,
    ...(kind === "day" ? { opener: "My Reflection" } : {}),
  });
  renderJournalList();
  renderNotesList();
  renderJournal();
  // Drawing the page again replaced that line, so look for it afresh.
  host.querySelector(".dv-copied").textContent =
    `${was?.text === text ? "Already in" : "Added to"} your ${kind === "note" ? "Notes" : "Journal"} ✓`;
}

/* ----- The card below Quick check ----- */

// The line under the card's title: what's inside, or how much they've written.
function showHint() {
  const { book, chapter } = store.get("last"),
    n = journalLocked() ? 0 : answersOn(`${book}.${chapter}`).length;
  $("#devotionHint").textContent = n
    ? `${n} answer${n === 1 ? "" : "s"} saved. Tap to read or add more.`
    : "Thought questions, a short reading and a place to write";
}

// ✕ folds the card away and leaves it in view.
function closeCard() {
  keepAnswers();
  $("#devotionBox").open = false;
  $("#devotionBox").scrollIntoView({ block: "center" });
}

// Draws the card for the chapter being read, and the split screen's copy when that is showing. Called
// whenever the chapter changes, or something they've written does.
export function renderDevotional() {
  keepAnswers();
  const { book, chapter } = store.get("last"),
    ref = `${book}.${chapter}`,
    ready = Boolean(devotionalFor(book, chapter));
  $("#devotionBox").hidden = !ready;
  if ($("#devotionInner").dataset.devotional !== ref) $("#devotionBox").open = false;
  if (ready) drawDevotional($("#devotionInner"), ref, { close: true });
  document
    .querySelectorAll(".split-pane [data-devotional]")
    .forEach((host) => drawDevotional(host, host.dataset.devotional));
  showHint();
  // The first chapter opened in a book: its devotionals are still on their way.
  if (!ready)
    loadDevotionals(book).then(() => {
      const now = store.get("last");
      if (now.book === book && devotionalFor(now.book, now.chapter)) renderDevotional();
    });
}

// Nothing typed is lost when the app is put away. Runs once, when the app starts.
export function initDevotional() {
  window.addEventListener("pagehide", keepAnswers);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") keepAnswers();
  });
}
