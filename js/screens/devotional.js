// The Devotional: a few questions and a short reading, for one person or a group. Any question can be
// answered, skipped or just talked about; nothing has to be typed. It shows in three places: the card below
// Quick check, the split screen, and the Bible study page (js/screens/study-devotionals.js), which also has
// one for each part of a study. "ref" below is a chapter ("RUT.2") or one of those parts ("part:land").
//
// The card turns soft yellow once it's started and soft green when it's finished: every question
// answered or skipped, or "I've finished" tapped.
//
// Answers save by themselves as journal-style entries of their own kind ("devotion"), one for each
// question, so they back up and sync like everything else. The journal passcode covers them. They show in the
// journal of their study (study-journal.js), and in the Journal and Notes lists if someone adds a copy there.
// The box for one answer is in answer-box.js.
import {
  chapterOf,
  devotionalAt,
  devotionalFor,
  hasLoaded,
  loadDevotionals,
  loadParts,
  loadVoices,
  studyGuide,
} from "../content/devotionals.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { setOf } from "../core/study-sets.js";
import { copyTo, hasAnswer, hideJustWritten, questionHtml, wireAnswer } from "./answer-box.js";
import { undoLine } from "./delete-line.js";
import {
  drawGroup,
  drawLooks,
  groupCount,
  groupHere,
  groupStatus,
  lookHere,
  looksLine,
} from "./group-devotional.js";
import { entryLocked } from "./journal-lock.js";
import { unlockButton } from "./journal.js";
import { drawLockPart } from "./lock-part.js";
import { keyRef } from "./my-reading.js";
import { goPassage } from "./open-passages.js";
import { showBeside, showPassageBeside } from "./read-modes.js";

// The entry that holds the answer to one question. It's the same on every device, so two devices
// never end up with two answers to one question: "dv-RUT.2-1x9k3f".
export const answerId = (ref, ask) => {
  let h = 5381;
  for (const c of ask) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return `dv-${ref}-${h.toString(36)}`;
};

// Everything answered on one devotional, in the order it was first written. Answers kept with a saved study
// ("walk") belong to that study's page, not to this round.
export const answersOn = (ref) =>
  store
    .allEntries()
    .filter((e) => e.kind === "devotion" && !e.walk && (e.part || e.ref) === ref)
    .reverse();

// The ones that may be shown right now, and whether any are waiting for the passcode.
export const openAnswersOn = (ref) => answersOn(ref).filter((e) => !entryLocked(e));
export const someLocked = (ref) => answersOn(ref).some(entryLocked);

// What every saved answer says about where it belongs. An answer about a part of a study is also filed under
// the chapter its verse is from, so the lists of notes can name a passage. "study" is the study they were on
// when they first wrote it, so starting that one over leaves the answers of the other three alone.
export const filedUnder = (ref, id) => ({
  kind: "devotion",
  ref: chapterOf(ref),
  study: store.entry(id)?.study || store.get("activePath") || "",
  ...(/^(part|study):/.test(ref) ? { part: ref } : {}),
});

/* ----- Skipped, started, finished ----- */

// Which questions were skipped, and whether they tapped "I've finished" (true), or took that back (false).
// It's an entry with no words in it, so it syncs but never shows in a list.
const markId = (ref) => `dv-${ref}-marks`;
export const marksOn = (ref) => ({ skipped: [], done: null, ...store.entry(markId(ref)) });
export const setMarks = (ref, changes) => {
  const { skipped, done } = { ...marksOn(ref), ...changes };
  store.saveEntry(markId(ref), { ...filedUnder(ref, markId(ref)), skipped, done });
};

// Whether one question has been answered or skipped.
export const isHandled = (ref, ask) => {
  const id = answerId(ref, ask);
  return hasAnswer(store.entry(id)) || marksOn(ref).skipped.includes(id);
};

// "done", "started", or "" for a devotional. The questions behind "More questions" aren't needed to finish.
// A part of a study with its own focus is finished with that study's questions, or with the three short ones
// it had before, so a part someone already finished stays finished.
export function statusOf(ref) {
  const d = devotionalAt(ref);
  const { skipped, done } = marksOn(ref),
    answered = answersOn(ref).map((e) => e.id);
  if (done) return "done";
  const handled = (ask) => [...answered, ...skipped].includes(answerId(ref, ask));
  const short = [...d.think.map((x) => x.ask), d.reflect],
    focus = d.focus?.asks.map(([, ask]) => ask);
  // "was" holds the questions a study had before it was rewritten: whoever finished those stays finished.
  if (done !== false && [short, focus, d.focus?.was].some((asks) => asks?.every(handled))) return "done";
  return answered.length || skipped.length ? "started" : "";
}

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

// A Bible quote in quotation marks. Someone speaking inside it gets single ones, as in print.
const quoted = (text) => `“${esc(text.replaceAll("“", "‘").replaceAll("”", "’"))}”`;

// One step of a fuller study, folded to a line: a little to read, then its questions. "open" is where
// to offer to take them, such as "GEN.12.1".
function studyRow({ name, title, open, quote, read, blip, from = [], asks = [] }, show) {
  const link = (url, words) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(words)} ↗</a>`;
  return `<details class="dv-part"><summary><span><small>${esc(name)}</small>${esc(title)}</span></summary>
    ${open ? `<button type="button" class="small" data-dv-open="${esc(open)}">📖 Open ${esc(keyRef(open).name)}</button>` : ""}
    ${quote ? `<blockquote>${quoted(quote)}</blockquote>` : ""}
    ${read
      .split("\n")
      .map((p) => `<p>${esc(p)}</p>`)
      .join("")}
    ${blip ? `<p class="dv-blip">${esc(blip.text)} ${link(blip.url, blip.from)} <small>${esc(blip.date)}</small></p>` : ""}
    ${from.length ? `<p class="dv-from">From: ${from.map((f) => link(f.url, f.who)).join(" · ")}</p>` : ""}
    ${asks.map((ask) => show({ ask })).join("")}</details>`;
}

// The rows of a fuller study: what to read, then the world back then and life today. A study path's passages
// each name their own chapter, and offer to open it.
const rangeOf = (ref, p) => `${keyRef(p.at || ref).name}:${p.verses.replace("-", "–")}`;
const passageRows = (ref, d, show) => {
  const path = ref.startsWith("part:");
  return `${(d.parts || []).map((p) => studyRow({ ...p, name: `${path ? "Read " : ""}${rangeOf(ref, p)}`, open: p.at && `${p.at}.${parseInt(p.verses)}` }, show)).join("")}
    ${d.then ? studyRow({ ...d.then, name: "Back then" }, show) : ""}
    ${d.today ? studyRow({ ...d.today, name: "Then and now", asks: [d.today.ask] }, show) : ""}`;
};
const weekRow = ({ live }, show) =>
  live
    ? studyRow(
        {
          name: "Live it this week",
          title: "One thing to try, one to pray",
          read: `${live.try}\n${live.pray}`,
        },
        show,
      )
    : "";
const besideButton = `<button type="button" class="small" data-dv="beside">◫ Keep it beside the Bible</button>`;

// The fuller study, for a devotional that has one. A chapter's goes part by part, then to life today. One for
// part of a study path goes step by step: passages to read, the world back then, life today, and something to
// try. In the card it also offers the split screen, to read and think at the same time.
function studyHtml(ref, d, show, card) {
  if (!d.parts) return "";
  const path = ref.startsWith("part:");
  return `<section class="dv-study"><h3>Study it ${path ? "step by step" : "part by part"}</h3>
    <p class="muted dv-say">${path ? "One step at a time, in a week or a month. Skip any you like, and come back whenever you want." : "Open any part. Read a little, think a little, and come back whenever you like."}</p>
    ${card ? besideButton : ""}
    ${passageRows(ref, d, show)}${weekRow(d, show)}</section>`;
}

// The top of a devotional: two thought questions, a short reading and one to reflect on.
const shortHtml = (ref, d, show) => `${d.think.map(show).join("")}
    <div class="dv-read"><h3>${esc(d.title)}</h3>
      <blockquote>${quoted(d.quote)} <cite>${esc(keyRef(chapterOf(ref)).name)}:${esc(d.verse)}, BSB</cite></blockquote>
      <p>${esc(d.read)}</p></div>
    ${show({ about: "To reflect on", ask: d.reflect })}`;

// A text with a line break between its paragraphs.
const paragraphs = (text) =>
  text
    .split("\n")
    .map((p) => `<p>${esc(p)}</p>`)
    .join("");

// The outside piece of a study: who said it, what it says in our own short words, and where to read it.
export const outsideHtml = ({
  title,
  read,
  more,
  by,
  from,
  kind = "Another voice",
}) => `<aside class="dv-voice"><p class="dv-about">${esc(kind)}</p><h4>${esc(title)}</h4>
    ${paragraphs(read)}${more ? paragraphs(more) : ""}${by ? `<p class="dv-by">${esc(by)}</p>` : ""}<p class="dv-from">From: ${from.map(({ who, url }) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(who)} ↗</a>`).join(" · ")}</p></aside>`;

// Another passage to put next to this one: a short summary for whoever doesn't read it all, and a button that
// opens it beside the page.
const connectHtml = ({ at, verses, title, read }) => `<aside class="dv-connect">
    <p class="dv-about">Making connections</p><h4>${esc(title)}</h4>
    <p>Read ${esc(rangeOf(at, { verses }))}. Here is what happens there.</p>${paragraphs(read)}
    <button type="button" class="small" data-dv-beside="${esc(`${at}.${parseInt(verses)}`)}">◫ Open ${esc(keyRef(at).name)} in split screen</button></aside>`;

// What the two passages show when they're put side by side, said plainly once the reader has compared them.
const sideHtml = ({ title, read }) => `<aside class="dv-connect dv-side">
    <p class="dv-about">Side by side</p><h4>${esc(title)}</h4>${paragraphs(read)}</aside>`;

// One study with its path's own focus ("Inside the scene"), written to be followed from top to bottom: what
// these chapters are about, then one question at a time. An article or some research, and another passage to
// compare and what the two show together, each come just before the question that builds on them ("before"). A question may have a line or two
// that leads into it. An older one, not rewritten yet, has its quote first and no passage to compare.
export function guideHtml(f, show) {
  const comesFirst = (x, i) => x?.before === i + 1;
  const question = ([about, ask, lead], i) =>
    `${comesFirst(f.outside, i) ? outsideHtml(f.outside) : ""}${comesFirst(f.connect, i) ? connectHtml(f.connect) : ""}${comesFirst(f.side, i) ? sideHtml(f.side) : ""}
    ${lead ? `<p class="dv-lead">${esc(lead)}</p>` : ""}${show({ about, ask })}`;
  const quote = `<blockquote>${quoted(f.quote)} <cite>${esc(rangeOf(f.at, f))}, BSB</cite></blockquote>`,
    read = paragraphs(f.read);
  return `<p class="dv-about">${esc(f.heading)}</p>
    <div class="dv-read"><h3>${esc(f.title)}</h3>${f.connect ? read + quote : quote + read}</div>
    <button type="button" class="small" data-dv-open="${esc(`${f.at}.${parseInt(f.verses)}`)}">📖 Open ${esc(keyRef(f.at).name)}</button>
    ${f.asks.map(question).join("")}
    ${weekRow(f, show)}`;
}

// A part of a study path that has its own focus. It is one sitting, so everything else the part has is folded below.
const focusHtml = (ref, d, show) => `<section class="dv-study dv-focus">${guideHtml(d.focus, show)}</section>
    <details class="dv-extra"><summary>More to explore</summary>${shortHtml(ref, d, show)}${passageRows(ref, d, show)}${weekRow(d, show)}</details>`;

// Every question on a devotional, in the order of the page.
const allAsks = (d) => [
  ...(d.focus?.asks || []).map(([, ask]) => ask),
  ...d.think.map((x) => x.ask),
  d.reflect,
  ...(d.parts || []).flatMap((p) => p.asks),
  ...(d.today ? [d.today.ask] : []),
  ...(d.extra || []).map((x) => x.ask),
];

// The end of the page: finishing, and what can be done with the answers. Everything is always there, and
// showEnding hides what doesn't apply.
const ENDING = `<p class="dv-done" role="status" hidden><b>✓ Finished</b><button type="button" data-dv-undone>↩ Undo</button></p>
    <button type="button" class="dv-finish" data-dv-done>✓ I've finished this one</button>
    <div data-lock-line></div>
    <details class="dv-keep" hidden><summary>All my answers here: copy or delete</summary>
      <button type="button" data-dv-copy="day">✎ Add to my Journal</button><button type="button" data-dv-copy="note">📝 Add to my Notes</button><button type="button" class="dv-trash" data-dv-clear>🗑 Delete them all</button><button type="button" class="wr-gone" data-dv-clear-yes hidden>Yes, delete them all</button><p role="status" class="dv-copied"></p></details>`;

// Brings the end of the page up to date without drawing it again. Leaving a box to tap a button saves the
// answer first, and a button replaced in the middle of that tap would never hear it.
function showEnding(host, ref) {
  const end = host.querySelector(".dv-end");
  if (!end) return; // a session of a short Bible study has its own ending
  const done = statusOf(ref) === "done";
  end.querySelector(".dv-done").hidden = !done;
  end.querySelector(".dv-finish").hidden = done;
  end.querySelector(".dv-keep").hidden = someLocked(ref) || !answersOn(ref).length;
  // A chapter inside a group isn't a whole part of the study, so the question waits for the end of the group.
  const set = setOf(answersOn(ref)[0] || filedUnder(ref)),
    whole = ref.startsWith("part:") || set.study === "other";
  drawLockPart(end.querySelector("[data-lock-line]"), whole ? [set] : [], {
    finished: done,
    changed: renderDevotional,
  });
}

// The whole devotional for one chapter. "close" adds a row on top with Quick check and an ✕, for the card
// under the chapter; the split screen has its own.
function devotionalHtml(ref, d, { close }) {
  const asks = allAsks(d).map((ask) => answerId(ref, ask));
  // A question that has been changed since they answered it: their answer still shows, with the old words.
  const earlier = openAnswersOn(ref).filter((e) => !asks.includes(e.id));
  const show = (x) => questionHtml(ref, x);
  return `${
    close
      ? `<div class="dv-top"><div class="dv-pick" role="group" aria-label="What to do with this chapter">
      <button type="button" aria-pressed="true">Devotional</button><button type="button" aria-pressed="false" data-dv="check">Quick check</button></div>
      <button type="button" class="ws-close" data-dv="close" aria-label="Close the devotional">✕</button></div>`
      : ""
  }
    <p class="muted dv-say">On your own or with others. Think it over, talk about it, or write. Skip any you like.</p>
    ${someLocked(ref) ? `<div data-dv-lock></div>` : ""}
    ${d.focus ? focusHtml(ref, d, show) : `${shortHtml(ref, d, show)}${studyHtml(ref, d, show, close)}`}
    ${earlier.length ? `<h3>Your earlier answers</h3>${earlier.map((e) => show({ ask: e.title })).join("")}` : ""}
    <details class="dv-extra"><summary>${d.extra ? "More questions, if you'd like them" : "Go further"}</summary>${(d.extra || []).map(show).join("")}
      <p class="dv-more">${d.extra ? "<b>Go further:</b> " : ""}${[...(d.more || []), studyGuide(keyRef(chapterOf(ref)).book)].map((m) => `<a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.who)}: ${esc(m.what)} ↗</a>`).join(" · ")}</p>
      <p class="dv-bible">Bible quotes are from the <a href="https://berean.bible" target="_blank" rel="noopener">Berean Standard Bible</a>.</p></details>
    <button type="button" class="small dv-lesson" data-add-lesson="devotional:${esc(ref)}">＋ Add to a lesson</button>
    <div class="dv-end">${ENDING}</div>`;
}

/* ----- Making it work ----- */

const drawnWith = new WeakMap(); // each place one is showing -> how it was asked for, to draw it again

// Puts a devotional ("RUT.2" or "part:land") inside an element, and connects it. "onChange" is told when
// something is answered, skipped, finished or deleted.
export function drawDevotional(host, ref, { close = false, onChange = () => {} } = {}) {
  const d = devotionalAt(ref);
  drawnWith.set(host, { close, onChange });
  host.classList.add("devotional");
  const sameOne = host.dataset.devotional === ref;
  host.dataset.devotional = ref;
  if (!d) {
    host.innerHTML = `<p class="muted dv-say">There isn't a devotional for ${esc(keyRef(ref).name)} yet. You can still write about it: pick My notes or My journal in the list above.</p>`;
    return;
  }
  // Drawing it again (after a skip, say) leaves everything that was unfolded as it was.
  const folds = () => [...host.querySelectorAll("details")],
    wasOpen = folds().map((x) => x.open);
  host.innerHTML = devotionalHtml(ref, d, { close });
  if (sameOne) folds().forEach((x, i) => (x.open = Boolean(wasOpen[i])));
  host.querySelector("[data-dv-lock]")?.replaceWith(unlockButton("journal"));
  host.querySelector('[data-dv="check"]')?.addEventListener("click", () => $("#triviaBtn").click());
  host.querySelector('[data-dv="close"]')?.addEventListener("click", closeCard);
  host.querySelector('[data-dv="beside"]')?.addEventListener("click", () => {
    keepAnswers();
    showBeside("devotional");
  });
  wirePassages(host);
  // "redraw" shows a skip, a finish or a delete everywhere the devotional is showing.
  const redraw = () => {
    drawDevotional(host, ref, { close, onChange });
    changed();
  };
  const changed = () => {
    showHint();
    onChange();
  };
  const saved = () => {
    showEnding(host, ref);
    changed();
  };
  host.querySelectorAll(".dv-q").forEach((q) => wireAnswer(ref, q, redraw, saved));
  wireEnding(host, ref, redraw);
  showEnding(host, ref);
}

// Connects the buttons that open a passage: in its own place, or beside what they're doing.
function wirePassages(host) {
  const on = (attr, go) =>
    host.querySelectorAll(`[${attr}]`).forEach((b) =>
      b.addEventListener("click", () => {
        keepAnswers();
        const [book, chapter, verse] = b.getAttribute(attr).split(".");
        go(book, Number(chapter), Number(verse), b);
      }),
    );
  on("data-dv-open", (book, chapter, verse) => goPassage(book, chapter, verse));
  // Under the chapter being read, the passage opens in the split screen, next to that chapter.
  // Anywhere else there is no room beside them, so it opens as usual.
  on("data-dv-beside", (book, chapter, verse, b) => {
    if (!b.closest("#devotionInner")) return goPassage(book, chapter, verse);
    // Closing the split screen brings them back to this spot.
    showPassageBeside(book, chapter, verse, () => {
      $("#devotionBox").open = true;
      $(`#devotionInner [data-dv-beside="${book}.${chapter}.${verse}"]`)?.scrollIntoView({ block: "center" });
    });
  });
}

// One study to follow from top to bottom, for a group of chapters that isn't the main one of its part.
export const drawGuide = (host, ref, guide, onChange) =>
  drawAsks(host, ref, (show) => guideHtml(guide, show), onChange);

// Just some questions ({ ask, blip }), for a page that has its own layout, such as a session of a short Bible study.
export const drawQuestions = (host, ref, questions, onChange) =>
  drawAsks(host, ref, (show) => questions.map(show).join(""), onChange);

// Draws questions and connects them. "html" is given what turns one question into its card.
function drawAsks(host, ref, html, onChange = () => {}) {
  const draw = () => {
    const wasOpen = [...host.querySelectorAll("details")].map((x) => x.open);
    host.innerHTML = html((q) => questionHtml(ref, q));
    host.querySelectorAll("details").forEach((x, i) => (x.open = Boolean(wasOpen[i])));
    wirePassages(host);
    host.querySelectorAll(".dv-q").forEach((q) => wireAnswer(ref, q, redraw, onChange));
  };
  const redraw = () => {
    draw();
    onChange();
  };
  draw();
}

// Whether they've tapped Done on something, and changing that.
export const isFinished = (ref) => marksOn(ref).done === true;
export const setFinished = (ref, done) => setMarks(ref, { done });

// Connects the end of the page: finishing, copying, and deleting every answer at once.
function wireEnding(host, ref, redraw) {
  const end = host.querySelector(".dv-end"),
    on = (sel, act) => end.querySelector(sel)?.addEventListener("click", act);
  const finish = (done) => () => {
    keepAnswers();
    setMarks(ref, { done });
    redraw();
  };
  on("[data-dv-done]", finish(true));
  on("[data-dv-undone]", finish(false));
  end
    .querySelectorAll("[data-dv-copy]")
    .forEach((b) => b.addEventListener("click", () => copyAnswers(host, ref, b.dataset.dvCopy)));
  on("[data-dv-clear]", () => {
    const yes = end.querySelector("[data-dv-clear-yes]");
    yes.hidden = !yes.hidden;
  });
  on("[data-dv-clear-yes]", () => {
    keepAnswers();
    const back = [...answersOn(ref).map((e) => e.id), markId(ref)].map((id) =>
      store.removeWritten("entries", id),
    );
    redraw();
    const undo = undoLine(
      () => {
        back.forEach((put) => put());
        redraw();
      },
      () => undo.remove(),
    );
    host.querySelector(".dv-end").prepend(undo);
  });
}

// Puts a copy of all the answers in the Journal ("day") or Notes ("note"), as one entry.
function copyAnswers(host, ref, kind) {
  keepAnswers();
  // In the order of the page, with each question in bold above its answer.
  const order = [...host.querySelectorAll(".dv-q")].map((q) => q.dataset.answer);
  host.querySelector(".dv-copied").textContent = copyTo(kind, {
    key: ref,
    ref: chapterOf(ref),
    title: ref.startsWith("part:")
      ? `${devotionalAt(ref).title} (devotional)`
      : `${keyRef(ref).name} devotional`,
    answers: answersOn(ref).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)),
  });
}

/* ----- The card below Quick check ----- */

// The card's color and the line under its title: finished, started, or what's inside.
function showHint() {
  const { book, chapter } = store.get("last"),
    ref = `${book}.${chapter}`,
    d = devotionalFor(book, chapter);
  if (!d) return;
  const status = statusOf(ref),
    n = openAnswersOn(ref).length,
    saved = n ? ` · ${n} answer${n === 1 ? "" : "s"} saved` : "";
  $("#devotionBox").dataset.status = status;
  $("#devotionHint").textContent = {
    done: `Finished ✓${saved}`,
    started: `Started${saved}`,
    "": "A few questions to think about, alone or together",
  }[status];
}

// ✕ folds the card away and leaves it in view.
function closeCard() {
  keepAnswers();
  $("#devotionBox").open = false;
  $("#devotionBox").scrollIntoView({ block: "center" });
}

// What a study's devotional is for.
const CONNECTS = "It connects these chapters to the rest of the Bible and to your life.";

// The quiet line for someone on a study path, until the group's last chapter: when the devotional comes.
function showGroupLine(group, chapter) {
  const line = $("#groupLine");
  line.hidden = !group || chapter === group.last;
  if (!line.hidden)
    line.innerHTML = `<span class="tool-icon" aria-hidden="true">💭</span><span><strong>${lookHere(group.book, chapter) ? "Next devotional" : "Devotional"}</strong><small>Comes after chapter ${group.last}. ${CONNECTS}</small></span>`;
}

// The group whose questions come after this chapter, or null.
export const groupEndingAt = (book, chapter) => {
  const group = groupHere(book, chapter);
  return group?.last === chapter ? group : null;
};

// The devotional for the split screen: the group's questions after its last chapter, or the chapter's own.
export async function drawBeside(el, book, chapter) {
  await loadDevotionals(book);
  const group = groupEndingAt(book, chapter),
    look = lookHere(book, chapter);
  if (!group && look) {
    await loadVoices();
    el.classList.add("devotional");
    drawLooks(el, look, `${book}.${chapter}`, { onChange: () => renderDevotional({ except: el }) });
    return;
  }
  if (!group) {
    drawDevotional(el, `${book}.${chapter}`);
    if (outsideNoteDue()) el.prepend(Object.assign(document.createElement("p"), OUTSIDE_NOTE));
    return;
  }
  await Promise.all([loadVoices(), group.study && loadParts()]);
  drawGroup(el, group, { card: false, onChange: () => renderDevotional({ except: el }) });
}

// The card at the end of a group of chapters.
async function showGroup(inner, group) {
  const box = $("#devotionBox"),
    { showing } = inner.dataset;
  box.hidden = false;
  box.dataset.study = group.path; // the study's own color; a chapter's own devotional stays plain
  await Promise.all([loadVoices(), group.study && loadParts()]);
  if (inner.dataset.showing !== showing) return; // they moved on while it loaded
  const hint = () => {
    const status = groupStatus(group);
    box.dataset.status = status;
    $("#devotionHint").textContent =
      { done: "Finished ✓", started: "Started" }[status] || `${groupCount(group)} questions. ${CONNECTS}`;
  };
  delete inner.dataset.devotional;
  drawGroup(inner, group, { onChange: hint, onCheck: () => $("#triviaBtn").click(), onClose: closeCard });
  hint();
}

// The card in the middle of a group, when a passage in this chapter has a devotional of its own.
async function showLooks(inner, path, ref) {
  const box = $("#devotionBox"),
    { showing } = inner.dataset;
  box.hidden = false;
  box.dataset.study = path;
  await loadVoices();
  if (inner.dataset.showing !== showing) return; // they moved on while it loaded
  const hint = () => {
    const { status, line } = looksLine(path, ref);
    box.dataset.status = status;
    $("#devotionHint").textContent = line;
  };
  delete inner.dataset.devotional;
  inner.classList.add("devotional");
  inner.innerHTML = `<div class="dv-top"><div class="dv-pick" role="group" aria-label="What to do now">
      <button type="button" aria-pressed="true">Devotional</button><button type="button" aria-pressed="false" data-dv="check">Quick check</button></div>
      <button type="button" class="ws-close" aria-label="Close the devotional">✕</button></div><div></div>`;
  inner.querySelector("[data-dv=check]").addEventListener("click", () => $("#triviaBtn").click());
  inner.querySelector(".ws-close").addEventListener("click", closeCard);
  drawLooks(inner.lastElementChild, path, ref, { onChange: hint });
  hint();
}

// Draws the card for the chapter being read, and every other copy that is showing. Called whenever the chapter
// changes, or something they've written does. "except" is a copy to leave alone, because they're writing in it.
export function renderDevotional({ except } = {}) {
  keepAnswers();
  const { book, chapter } = store.get("last"),
    ref = `${book}.${chapter}`,
    ready = Boolean(devotionalFor(book, chapter));
  const inner = $("#devotionInner"),
    group = groupHere(book, chapter),
    look = lookHere(book, chapter),
    showing = groupEndingAt(book, chapter) ? `group:${ref}` : look ? `look:${ref}` : ref;
  showGroupLine(group, chapter);
  if (inner.dataset.showing !== showing) $("#devotionBox").open = false;
  inner.dataset.showing = showing;
  if (showing.startsWith("group:")) showGroup(inner, group);
  else if (look) showLooks(inner, look, ref);
  else {
    // In the middle of a group a chapter's own card stays away, unless they've already begun it.
    $("#devotionBox").hidden = !ready || Boolean(group && !statusOf(ref));
    delete $("#devotionBox").dataset.study;
    if (ready) drawDevotional(inner, ref, { close: true });
    showHint();
  }
  document.querySelectorAll(":is(.split-pane, #pathView) [data-devotional]").forEach((host) => {
    if (host !== except && !except?.contains(host))
      drawDevotional(host, host.dataset.devotional, drawnWith.get(host));
  });
  // The first chapter opened in a book: its devotionals are still on their way. A chapter without one of its
  // own needs them too, because the questions for its whole group may come after it.
  if (!hasLoaded(book))
    loadDevotionals(book).then(() => {
      if (hasLoaded(book) && store.get("last").book === book) renderDevotional();
    });
}

// The first time someone opens a devotional without being on a Bible study, it says so. Only once, and it stays
// until they close that devotional.
const OUTSIDE_NOTE = {
  className: "dv-outside",
  textContent:
    "These questions go with this one chapter. They aren't part of a Bible study. To follow a study, tap Bible study in the menu.",
};
function outsideNoteDue() {
  if (store.get("activePath") || store.get("outsideNote")) return false;
  store.set("outsideNote", true);
  return true;
}

// Nothing typed is lost when the app is put away. Runs once, when the app starts.
export function initDevotional() {
  const box = $("#devotionBox"),
    note = $("#outsideNote");
  note.textContent = OUTSIDE_NOTE.textContent;
  box.addEventListener("toggle", () => {
    note.hidden = !(box.open && outsideNoteDue());
  });
  window.addEventListener("pagehide", keepAnswers);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "hidden") return;
    keepAnswers();
    hideJustWritten();
  });
}
