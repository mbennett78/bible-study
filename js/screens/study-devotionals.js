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
import { answersOn, drawDevotional, keepAnswers, renderDevotional, statusOf } from "./devotional.js";
import { journalLocked } from "./journal-lock.js";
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

// Every devotional in this study with something written on it, in the study's order: [{ key, name, stage }].
function answeredIn(pathId) {
  const written = new Set(
    store
      .allEntries()
      .filter((e) => e.kind === "devotion" && e.text)
      .map((e) => e.part || e.ref),
  );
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

// Brings "My answers in this study" up to date. It stays away until there is one, and while they're locked.
function showAnswers(view) {
  const box = view?.querySelector("#myAnswers");
  if (!box) return;
  const list = journalLocked() ? [] : answeredIn(box.dataset.path),
    count = list.reduce((n, x) => n + answersOn(x.key).length, 0);
  box.hidden = !count;
  box.querySelector(".count").textContent = count;
  box.querySelector(".ma-list").innerHTML = list
    .map(
      ({ key, stage, name }) => `<section><h3>${esc(name)}</h3>
      ${answersOn(key)
        .map((e) => `<p class="ma-ask">${esc(e.title)}</p><p class="ma-text">${esc(e.text)}</p>`)
        .join("")}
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
  row.open = true;
  row.scrollIntoView({ block: "start" });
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
