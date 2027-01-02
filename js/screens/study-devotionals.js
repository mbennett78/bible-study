// The devotionals on the Bible study page. Open a part of a study ("Into the land") and below its books and
// Quick check is a devotional on that whole part, then any of its chapters that have one of their own. People
// answer right there, and "My answers in this study" gathers what they've written.
import {
  DEVOTIONAL_CHAPTERS,
  devotionalAt,
  loadDevotionals,
  loadParts,
  partKey,
} from "../content/devotionals.js";
import { esc } from "../core/dom.js";
import { PATH_BY_ID, pathChapters } from "../core/paths.js";
import { store } from "../core/store.js";
import { answerHtml, hasAnswer } from "./answer-box.js";
import { drawDevotional, keepAnswers, openAnswersOn, renderDevotional, statusOf } from "./devotional.js";
import { entryLocked, journalLocked } from "./journal-lock.js";
import { keyRef } from "./my-reading.js";
import { goPassage } from "./open-passages.js";

const STATUS = { done: "Finished ✓", started: "Started", "": "" };

// The chapters in one part of a study that have a devotional of their own: ["GEN.1", "GEN.3"].
const chaptersWithOne = (pathId, stage) =>
  pathChapters(pathId)
    .filter((c) => c.stage === stage && DEVOTIONAL_CHAPTERS[c.book]?.includes(c.chapter))
    .map((c) => `${c.book}.${c.chapter}`);

// One devotional, folded to a line with its title. It's drawn when someone opens it.
const rowHtml = (key, name) =>
  `<details class="sd-row" data-devotion="${esc(key)}"><summary><span class="sd-name"><strong>${esc(name)}</strong><small>${esc(devotionalAt(key).title)}</small></span><span class="count"></span></summary><div class="sd-page"></div></details>`;

// Fills in the devotionals of one part, the first time it's opened.
async function fillPart(box) {
  if (box.dataset.ready) return;
  box.dataset.ready = "1";
  const { path, stage } = box.dataset,
    chapters = chaptersWithOne(path, Number(stage));
  const books = new Set(chapters.map((k) => k.split(".")[0]));
  await Promise.all([loadParts(), ...[...books].map(loadDevotionals)]);
  const key = partKey(path, stage),
    ready = chapters.filter(devotionalAt);
  if (!key) {
    // Offline before these were ever opened: nothing to show, and the next try starts fresh.
    delete box.dataset.ready;
    return;
  }
  box.innerHTML = `${rowHtml(key, "💭 Devotional")}
    ${ready.length ? `<details class="sd-more"><summary><strong>Chapter devotionals</strong><span class="count">${ready.length}</span></summary>${ready.map((k) => rowHtml(k, keyRef(k).name)).join("")}</details>` : ""}`;
  box.querySelectorAll(".sd-row").forEach((row) => {
    showStatus(row);
    row.addEventListener("toggle", () => {
      if (row.open) openRow(row);
    });
  });
}

// Draws one devotional inside its row. A chapter's also has a way to the chapter itself.
function openRow(row) {
  const key = row.dataset.devotion,
    page = row.querySelector(".sd-page"),
    at = key.startsWith("part:") ? null : keyRef(key);
  page.innerHTML = `${at ? `<button type="button" class="sd-read">📖 Read ${esc(at.name)}</button>` : ""}<div class="sd-host"></div><button type="button" class="sd-close">✕ Close</button>`;
  page.querySelector(".sd-read")?.addEventListener("click", () => goPassage(at.book, at.chapter));
  page.querySelector(".sd-close").addEventListener("click", () => {
    keepAnswers();
    row.open = false;
    row.scrollIntoView({ block: "center" });
  });
  const host = page.querySelector(".sd-host");
  drawDevotional(host, key, {
    onChange: () => {
      showStatus(row);
      showAnswers(row.closest("#pathView"));
      renderDevotional({ except: host }); // the same devotional under its chapter
    },
  });
}

// The words at the end of a row, and its color: started or finished.
function showStatus(row) {
  const status = statusOf(row.dataset.devotion);
  row.dataset.status = status;
  row.querySelector(".count").textContent = STATUS[status];
}

/* ----- My answers in this study ----- */

const answersNow = () => store.allEntries().filter((e) => e.kind === "devotion" && !e.walk && hasAnswer(e));

// Every devotional in this study with something written on it, in the study's order: [{ key, name, stage }].
// It looks among this round's answers, or among the ones it's given.
function answeredIn(pathId, answers = answersNow()) {
  const written = new Set(answers.map((e) => e.part || e.ref));
  const chapters = pathChapters(pathId);
  return PATH_BY_ID[pathId].stages
    .flatMap((s, stage) => [
      ...[partKey(pathId, stage)].map((key) => ({ key, stage, name: `Part ${stage + 1}: ${s.title}` })),
      ...chapters
        .filter((c) => c.stage === stage)
        .map((c) => ({ key: `${c.book}.${c.chapter}`, stage, name: keyRef(`${c.book}.${c.chapter}`).name })),
    ])
    .filter((x) => written.has(x.key));
}

// Brings "My answers in this study" up to date. It stays away until there is one that may be shown.
function showAnswers(view) {
  const box = view?.querySelector("#myAnswers");
  if (!box) return;
  const open = answersNow().filter((e) => !entryLocked(e)),
    list = answeredIn(box.dataset.path, open),
    count = list.reduce((n, x) => n + openAnswersOn(x.key).length, 0);
  box.hidden = !count;
  box.querySelector(".count").textContent = count;
  box.querySelector(".ma-list").innerHTML = list
    .map(
      ({ key, stage, name }) => `<section><h3>${esc(name)}</h3>
      ${openAnswersOn(key).map(answerHtml).join("")}
      <button type="button" class="small" data-answer-go="${esc(key)}" data-stage="${stage}">Open or change</button></section>`,
    )
    .join("");
}

// Goes from an answer to its devotional: opens its part, then the row, and brings it into view. An answer on
// a chapter without a devotional any more opens that chapter instead.
async function goToAnswer(view, key, stage) {
  const part = view.querySelectorAll("#stageList .stage")[stage],
    box = part.querySelector(".part-devotions");
  part.open = true;
  await fillPart(box);
  const row = [...box.querySelectorAll(".sd-row")].find((r) => r.dataset.devotion === key);
  if (!row) {
    const { book, chapter } = keyRef(key);
    goPassage(book, chapter);
    return;
  }
  const more = row.closest(".sd-more");
  if (more) more.open = true;
  // They asked for what they wrote, so those answers are unfolded once the row is drawn.
  const unfold = () => row.querySelectorAll("[data-dv-show]:not([hidden])").forEach((mark) => mark.click());
  if (row.open) unfold();
  else row.addEventListener("toggle", unfold, { once: true });
  row.open = true;
  row.scrollIntoView({ block: "start" });
}

/* ----- Saving a study and starting it over ----- */

// Which devotional entries belong to this time through a study: every answer, skip and finish on its parts,
// and the ones on chapters that were written while on this study. Answers from before Dec 30, 2026 don't say
// which study that was, so those go by whether the chapter is checked off in it.
function writtenIn(pathId) {
  const reads = store.get("pathRead")[pathId] || {},
    parts = new Set(PATH_BY_ID[pathId].stages.map((_, stage) => partKey(pathId, stage)));
  return Object.entries(store.get("entries") || {})
    .filter(([, e]) => e.kind === "devotion" && !e.deleted && !e.walk)
    .filter(([, e]) => (e.part ? parts.has(e.part) : e.study ? e.study === pathId : reads[e.ref]))
    .map(([id]) => id);
}

// Saves a study with everything answered in it, and starts it from the beginning.
export async function startOver(pathId) {
  keepAnswers();
  await loadParts();
  store.archivePath(pathId, writtenIn(pathId));
  renderDevotional(); // the chapter left open on the Read page is blank again too
}

// The answers that go with one saved study. A study saved before answers were kept with it shows the ones
// written during it, which are still in the study too.
function answersFrom(saved) {
  const all = store.allEntries().filter((e) => e.kind === "devotion" && hasAnswer(e));
  if (saved.answersKept) return all.filter((e) => e.walk === saved.id);
  const during = (e) => e.updated >= saved.started && e.updated <= saved.ended;
  return all.filter((e) => !e.walk && during(e) && (e.part || saved.reads[e.ref]));
}

// Those answers for the saved study's page, each under its question, in the study's order. The journal
// passcode covers them.
export async function savedAnswersHtml(saved) {
  await loadParts();
  const answers = answersFrom(saved).reverse(),
    places = answeredIn(saved.pathId, answers);
  if (!places.length) return `<p class="muted">No devotional answers were written in this one.</p>`;
  if (journalLocked()) return `<div data-saved-lock></div>`;
  return `<details class="my-answers" id="savedAnswers"><summary><strong>💭 My answers in this study</strong><span class="count">${answers.length}</span></summary><div class="ma-list">${places
    .map(
      ({ key, name }) =>
        `<section><h3>${esc(name)}</h3>${answers
          .filter((e) => (e.part || e.ref) === key)
          .map(answerHtml)
          .join("")}</section>`,
    )
    .join("")}</div></details>`;
}

/* ----- On the page ----- */

// The fold with everything written in this study. Empty here; showAnswers fills it in.
export const myAnswersHtml = (pathId) =>
  `<details class="my-answers" id="myAnswers" data-path="${pathId}" hidden><summary><strong>💭 My answers in this study</strong><span class="count"></span></summary><div class="ma-list"></div></details>`;

// Where one part's devotionals go, below its books and Quick check.
export const partDevotionsHtml = (pathId, stage) =>
  `<div class="part-devotions" data-path="${pathId}" data-stage="${stage}"></div>`;

// Connects the page after it's drawn.
export function wireStudyDevotionals(view) {
  view.querySelectorAll("#stageList .stage").forEach((part) => {
    const fill = () => part.open && fillPart(part.querySelector(".part-devotions"));
    part.addEventListener("toggle", fill);
    fill();
  });
  view.querySelector("#myAnswers").addEventListener("click", (e) => {
    const b = e.target.closest("[data-answer-go]");
    if (b) goToAnswer(view, b.dataset.answerGo, Number(b.dataset.stage));
  });
  loadParts().then(() => showAnswers(view));
}
