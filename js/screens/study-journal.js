// A journal for each Bible study, on the Journal page beside the daily one. It reads like a workbook that has
// been filled in: which chapters, what they were about, then each question with the answer under it. Nobody has
// to add anything to it. It gathers the answers written under the questions (js/screens/answer-box.js).
import { crossesScene, oliveSprig } from "../art/art.js";
import { STUDY_BY_ID } from "../content/bible-studies.js";
import { devotionalAt, loadParts, loadVoices, partKey, sceneFor } from "../content/devotionals.js";
import { $, esc } from "../core/dom.js";
import { PATHS, PATH_BY_ID, PATH_ORDER, pathChapters } from "../core/paths.js";
import { store } from "../core/store.js";
import { findFirstSet, groupOf, setOf } from "../core/study-sets.js";
import { answerHtml, hasAnswer } from "./answer-box.js";
import { answerId, drawQuestions, keepAnswers, renderDevotional } from "./devotional.js";
import { guideFor } from "./group-devotional.js";
import { entryLocked, journalLocked, openEntries, unlockForm } from "./journal-lock.js";
import { drawLockPart } from "./lock-part.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { printPages } from "./printing.js";

// Besides the four studies there are two more, shown only once something is in them.
const SHORT = "short", // the short Bible studies
  OTHER = "other"; // answers written while not on a study
const TITLES = { [SHORT]: "Short Bible studies", [OTHER]: "Other chapters" };
const titleOf = (id) => PATH_BY_ID[id]?.title || TITLES[id];

/* ----- Which journal an answer goes in, and where in it ----- */

// Every answer that may be shown right now. While the journal is locked, that's the part of each study they're on
// and any they chose to leave open.
const answers = () => openEntries().filter((e) => e.kind === "devotion" && hasAnswer(e));

// The ones waiting for the passcode.
const lockedAnswers = () => store.allEntries().filter((e) => e.kind === "devotion" && entryLocked(e));

// The journal an answer belongs in. Answers from before Dec 30, 2026 don't say which study they were for, so
// those go by the part they answer, or by the study that chapter is checked off in. The one they're on comes first.
function journalOf(e) {
  const round = e.walk?.replace(/-\d+$/, "");
  if (e.part?.startsWith("study:") || round?.startsWith("study-")) return SHORT;
  if (PATH_BY_ID[round]) return round;
  if (PATH_BY_ID[e.study]) return e.study;
  const reads = store.get("pathRead") || {};
  const fits = (path) =>
    e.part
      ? path.stages.some((_, stage) => partKey(path.id, stage) === e.part)
      : Boolean(reads[path.id]?.[e.ref]);
  const active = PATH_BY_ID[store.get("activePath")];
  return [active, ...PATHS].find((path) => path && fits(path))?.id || OTHER;
}

// The page of a journal an answer goes on: { key, order, name, title, about }. In a study that's the group of chapters
// its question came after, such as Genesis 1–4, with where those chapters are in the story.
function pageOf(id, e) {
  if (id === SHORT) {
    const [study, n] = (e.part || "").slice(6).split("."),
      s = STUDY_BY_ID[study],
      order = Object.keys(STUDY_BY_ID).indexOf(study) * 100 + Number(n);
    return s
      ? { key: e.part, order, name: `${s.title}: session ${n}`, about: s.sessions[n - 1]?.title || "" }
      : { key: "", order: 1e6, name: "Earlier answers", about: "" };
  }
  const at = keyRef(e.ref);
  if (id === OTHER) return { key: e.ref, order: 0, name: at.name, about: devotionalAt(e.ref)?.title || "" };
  const group = groupOf(id, e),
    guide = guideFor(group);
  return {
    key: `${group.book}.${group.last}`,
    order: pathChapters(id).findIndex((c) => c.book === group.book && c.chapter === group.last),
    name: group.name,
    title: guide?.title || "",
    about: guide?.read.split("\n")[0] || sceneFor(group)?.scene || "", // its first paragraph says what they cover
  };
}

// Answers sorted onto pages, in the study's order. On a page they go in the order they were first written.
function pagesOf(id, list) {
  const pages = new Map();
  for (const e of [...list].sort((a, b) => String(a.created).localeCompare(String(b.created)))) {
    const page = pageOf(id, e);
    if (!pages.has(page.key)) pages.set(page.key, { ...page, answers: [] });
    pages.get(page.key).answers.push(e);
  }
  return [...pages.values()].sort((a, b) => a.order - b.order);
}

// A journal's answers, this time through first, then each round that was saved: [{ name, pages }].
function roundsOf(id) {
  const mine = answers().filter((e) => journalOf(e) === id),
    walks = [...new Set(mine.map((e) => e.walk || ""))].sort().reverse();
  const when = (walk) => Number(walk.split("-").at(-1));
  return ["", ...walks.filter(Boolean).sort((a, b) => when(b) - when(a))]
    .map((walk) => ({
      name: walk && `Saved ${fmtDate(new Date(when(walk)))}`,
      pages: pagesOf(
        id,
        mine.filter((e) => (e.walk || "") === walk),
      ),
    }))
    .filter((round) => round.pages.length);
}

/* ----- What it looks like ----- */

// The small line under an answer: what the question was about, and the day it was written.
const whenHtml = (e, page) => {
  const about = e.part
    ? devotionalAt(e.part)?.focus?.title || devotionalAt(e.part)?.title
    : keyRef(e.ref).name;
  return `<small>${[![page.name, page.title, page.about].includes(about) && about, fmtDate(e.created)].filter(Boolean).map(esc).join(" · ")}</small>`;
};

// Whether an answer can be changed right here: it's from this time through, and not from a saved round.
const canChange = (e) => !e.walk && e.id === answerId(e.part || e.ref, e.title);

const pageHtml = (id, page, paper) => `<section class="sj-page">
    <p class="sj-study">${esc(titleOf(id))}</p><h3>${esc(page.name)}</h3>
    ${page.title ? `<p class="sj-title">${esc(page.title)}</p>` : ""}${page.about ? `<p class="sj-about">${esc(page.about)}</p>` : ""}
    <ol>${page.answers
      .map(
        (e) =>
          `<li data-sj="${esc(e.id)}">${answerHtml(e)}<div class="sj-foot">${whenHtml(e, page)}${!paper && canChange(e) ? `<button type="button" class="quiet-link" data-sj-change aria-label="Change my answer: ${esc(e.title)}">✎ Change</button>` : ""}</div></li>`,
      )
      .join("")}</ol>${paper ? "" : "<div data-sj-lock></div>"}</section>`;

const roundsHtml = (id, rounds, paper) =>
  rounds
    .map(
      ({ name, pages }) =>
        `${name ? `<h3 class="sj-round">${esc(name)}</h3>` : ""}${pages.map((page) => pageHtml(id, page, paper)).join("")}`,
    )
    .join("");

/* ----- The window ----- */

const sheet = document.createElement("dialog");
let showing = ""; // the journal that's open

function draw() {
  const id = showing,
    rounds = roundsOf(id),
    locked = lockedAnswers().some((e) => journalOf(e) === id);
  sheet.innerHTML = `<div class="ws-head"><h2>📓 ${esc(titleOf(id))}</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    ${rounds.length ? `<p class="muted">Your answers, in the order of the study.</p><button type="button" class="wr-print" data-sj-print>🖨 Print this journal</button>` : ""}
    <div class="sj-pages"${PATH_BY_ID[id] ? ` data-study="${id}"` : ""}>${roundsHtml(id, rounds)}</div>`;
  sheet.querySelectorAll(".sj-page").forEach(drawLockLine);
  if (locked && rounds.length) sheet.querySelector(".sj-pages").after(earlierLocked());
  else if (locked) sheet.append(unlockForm("journal", draw));
  else if (!rounds.length)
    sheet.querySelector(".sj-pages").innerHTML =
      `<p class="empty">Nothing here yet. In this study, tap ＋ Write my answer under any question, and it's kept here for you.</p>`;
}

// Under each page: whether it locks or stays open, and the button to change that. A saved round has none.
function drawLockLine(page) {
  const list = [...page.querySelectorAll("[data-sj]")].map((li) => store.entry(li.dataset.sj));
  if (list.some((e) => e.walk)) return;
  const sets = [...new Map(list.map(setOf).map((set) => [`${set.study} ${set.at}`, set])).values()];
  drawLockPart(page.querySelector("[data-sj-lock]"), sets, { finished: true, changed: draw });
}

// The button that stands in for the parts waiting for the passcode. Typing it once opens them all.
function earlierLocked() {
  const b = Object.assign(document.createElement("button"), {
    type: "button",
    className: "wr-locked",
    textContent: "🔒 Your other answers in this study are locked. Tap to unlock them all.",
  });
  b.addEventListener("click", () => {
    const pad = unlockForm("journal", draw);
    b.replaceWith(pad);
    pad.scrollIntoView({ block: "center" });
  });
  return b;
}

async function open(id) {
  if (!titleOf(id)) return;
  keepAnswers();
  await Promise.all([loadParts(), loadVoices()]); // what the chapters were about
  showing = id;
  draw();
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
}

// Changing an answer right here, in the same box it was written in.
function change(line) {
  const e = store.entry(line.dataset.sj);
  const host = Object.assign(document.createElement("div"), { className: "devotional" });
  line.replaceChildren(host);
  drawQuestions(host, e.part || e.ref, [{ ask: e.title }]);
  host.querySelector("[data-dv-show]:not([hidden])")?.click();
  host.querySelector("textarea")?.focus();
}

function print() {
  keepAnswers();
  const id = showing,
    name = (store.get("name") || "").trim(),
    title = titleOf(id),
    picture = `<div class="paper-scene">${oliveSprig}${crossesScene()}${oliveSprig}</div>`;
  const html = `<header class="pn-head">${picture}<h1>${esc(title)}</h1><p class="pb-range">My Bible study journal${name ? ` · ${esc(name)}` : ""}</p></header>
    <article class="sj-paper">${roundsHtml(id, roundsOf(id), true)}</article>`;
  sheet.close();
  printPages(html, "notes", title);
}

/* ----- On the Journal page ----- */

// The row of study journals, each in its study's color, with how much is in it. While the journal is locked, only
// the ones with something open to read are there.
export async function drawStudyJournals() {
  await loadParts();
  const host = $("#studyJournals");
  if (!host) return;
  const count = {};
  for (const e of answers()) count[journalOf(e)] = (count[journalOf(e)] || 0) + 1;
  const shut = journalLocked(),
    ids = [...PATH_ORDER, SHORT, OTHER].filter((id) => count[id] || (!shut && PATH_BY_ID[id]));
  host.hidden = !ids.length;
  const how = (n) => (n ? `${n} answer${n === 1 ? "" : "s"}` : "Nothing yet");
  host.innerHTML = `<h2>My Bible study journals</h2>
    <div class="sj-list">${ids
      .map(
        (id) =>
          `<button type="button" data-study-journal="${id}"${PATH_BY_ID[id] ? ` data-study="${id}"` : ""}><strong>${esc(titleOf(id))}</strong><small>${how(count[id])}</small></button>`,
      )
      .join("")}</div>`;
}

// Adds the window to the page, and connects every button that opens a study's journal. Runs once, at the start.
export function initStudyJournals() {
  findFirstSet();
  sheet.className = "word-sheet written-sheet study-journal";
  sheet.setAttribute("aria-label", "Bible study journal");
  document.body.append(sheet);
  sheet.addEventListener("click", (e) => {
    if (e.target === sheet || e.target.closest(".ws-close")) sheet.close();
    else if (e.target.closest("[data-sj-print]")) print();
    else if (e.target.closest("[data-sj-change]")) change(e.target.closest("[data-sj]"));
  });
  // Nothing private stays in the page once it's closed, and the pages behind it show what was changed.
  sheet.addEventListener("close", () => {
    keepAnswers();
    sheet.innerHTML = "";
    renderDevotional();
    drawStudyJournals();
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest?.("[data-study-journal]");
    if (b) open(b.dataset.studyJournal);
  });
}
