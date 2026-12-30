// Short Bible studies, on the Bible study page: a list of studies, one study with its sessions, and one session.
// Each step is a page of its own with one clear way back. A session opens with a devotional that stands on its
// own; the world behind the passage, and more questions, are folded under "Go deeper".
// The words are in js/content/bible-studies.js. Answers save like a devotional's (js/screens/devotional.js).
import { STUDIES, STUDY_BY_ID } from "../content/bible-studies.js";
import { headerScene } from "../art/art.js";
import { BOOK_BY_ID } from "../core/books.js";
import { esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { shownLook } from "./appearance.js";
import { answersOn, drawQuestions, isFinished, keepAnswers, setFinished } from "./devotional.js";
import { journalLocked, unlockForm } from "./journal-lock.js";
import { fmtDate } from "./my-reading.js";
import { goPassage } from "./open-passages.js";
import { renderPath } from "./study-paths.js";

let reading = null; // { id, n } while they've gone to read a session's passage, so coming back finds it

const refOf = (id, n) => `study:${id}.${n}`;
const passageOf = ({ at, verses }) => {
  const [book, chapter] = at.split(".");
  return {
    book,
    chapter: Number(chapter),
    name: `${BOOK_BY_ID[book].name.replace("Psalms", "Psalm")} ${chapter}:${verses.replace("-", "–")}`,
  };
};
const doneIn = (s) => s.sessions.filter((_, i) => isFinished(refOf(s.id, i + 1))).length;
const nextIn = (s) => s.sessions.findIndex((_, i) => !isFinished(refOf(s.id, i + 1))) + 1;
const howFar = (s) => {
  const done = doneIn(s);
  return !done
    ? `${s.sessions.length} sessions`
    : done === s.sessions.length
      ? "Finished ✓"
      : `${done} of ${s.sessions.length} done`;
};
const paragraphs = (words) =>
  words
    .split("\n")
    .map((p) => `<p>${esc(p)}</p>`)
    .join("");

/* ----- The way in, on the Bible study page ----- */

// With one study so far, its name is on the button and one tap opens it. With more, the button opens the list.
const only = STUDIES.length === 1 ? STUDIES[0] : null;

export const shortStudiesCardHtml = () =>
  `<button type="button" class="short-studies" id="toShortStudies"><span aria-hidden="true">🌿</span><span><strong>${only ? `Short study: ${esc(only.title)}` : "Short Bible studies"}</strong><small>${only ? howFar(only) : "One topic, a few sessions, real life"}</small></span></button>`;

export const wireShortStudiesCard = (view) =>
  view
    .querySelector("#toShortStudies")
    .addEventListener("click", () => (only ? drawStudy(view, only.id) : drawList(view)));

// Back from reading a session's passage: shows that session again. Answers whether it did.
export function backToShortStudy(view) {
  if (!reading) return false;
  const { id, n } = reading;
  reading = null;
  drawSession(view, id, n);
  return true;
}

/* ----- The three pages ----- */

// Draws one of the pages, with its way back on top.
function drawPage(view, { back, onBack, html }) {
  keepAnswers();
  view.innerHTML = `${headerScene(shownLook())}<div class="bs-page"><button type="button" class="small bs-back">‹ ${esc(back)}</button>${html}</div>`;
  view.querySelector(".bs-back").addEventListener("click", () => {
    keepAnswers();
    onBack();
  });
  window.scrollTo(0, 0);
}

function drawList(view) {
  drawPage(view, {
    back: "Bible study",
    onBack: () => renderPath(),
    html: `<h1>Short Bible studies</h1><p class="muted">Pick one. On your own or with others, at your own pace.</p>
      ${STUDIES.map(
        (s) =>
          `<button type="button" class="bs-card" data-study-open="${s.id}"><span aria-hidden="true">${s.icon}</span><span><strong>${esc(s.title)}</strong><small>${esc(s.about)}</small><em>${howFar(s)}</em></span></button>`,
      ).join("")}`,
  });
  view
    .querySelectorAll("[data-study-open]")
    .forEach((b) => b.addEventListener("click", () => drawStudy(view, b.dataset.studyOpen)));
}

function drawStudy(view, id) {
  const s = STUDY_BY_ID[id],
    next = nextIn(s);
  drawPage(view, {
    back: only ? "Bible study" : "Short Bible studies",
    onBack: () => (only ? renderPath() : drawList(view)),
    html: `<h1>${esc(s.title)}</h1><p>${esc(s.about)}</p>
      ${next ? `<button type="button" class="continue-btn" data-session="${next}">${doneIn(s) ? "Continue" : "Start"}: Session ${next}<small>${esc(s.sessions[next - 1].title)}</small></button>` : `<p class="sn-done">You've finished this study. 🎉</p>`}
      <h2 class="study-h">The ${s.sessions.length} sessions</h2>
      <div class="bs-list">${s.sessions
        .map((x, i) => {
          const done = isFinished(refOf(id, i + 1));
          return `<button type="button" data-session="${i + 1}"${done ? ' class="is-done"' : ""}><span class="stage-n" aria-hidden="true">${done ? "✓" : i + 1}</span><span><strong>${esc(x.title)}</strong><small>${esc(passageOf(x).name)}</small></span></button>`;
        })
        .join("")}</div>
      ${answersHtml(s, "💭 My answers in this study")}
      ${savedRounds(id)
        .map((walk) => answersHtml(s, `🗂️ Saved ${fmtDate(new Date(Number(walk.split("-").at(-1))))}`, walk))
        .join("")}
      <p class="bs-care">${esc(s.care)}</p>
      ${entriesOf(id).length ? `<div class="walk-again"><button type="button" class="small" data-bs-again>Save this study and start over</button></div><div data-bs-sure></div>` : ""}`,
  });
  view.querySelector("[data-bs-again]")?.addEventListener("click", () => {
    const box = view.querySelector("[data-bs-sure]");
    box.innerHTML = `<div class="confirm-box">Your answers stay on this page, saved with today's date. Then the study starts from the beginning, with blank questions.
      <div class="row"><button type="button" class="continue-btn" data-bs-yes>Save it and start over</button><button type="button" class="quiet-link" data-bs-no>Keep going instead</button></div></div>`;
    box.querySelector("[data-bs-yes]").addEventListener("click", () => {
      store.archiveAnswers(`study-${id}`, entriesOf(id));
      drawStudy(view, id);
    });
    box.querySelector("[data-bs-no]").addEventListener("click", () => (box.innerHTML = ""));
  });
  view
    .querySelectorAll("[data-session]")
    .forEach((b) => b.addEventListener("click", () => drawSession(view, id, Number(b.dataset.session))));
}

// The entries of this round: every answer, skip and finished session.
const entriesOf = (id) =>
  Object.entries(store.get("entries") || {})
    .filter(([, e]) => !e.deleted && !e.walk && e.part?.startsWith(`study:${id}.`))
    .map(([key]) => key);

// The rounds that were saved, newest first: ["study-mindset-1798600000000"].
const savedRounds = (id) =>
  [...new Set(store.allEntries().map((e) => e.walk))]
    .filter((walk) => walk?.startsWith(`study-${id}-`))
    .sort()
    .reverse();

// Everything written in this round, or in a saved one ("walk"), each under its question. The journal passcode
// covers it.
function answersHtml(s, title, walk) {
  if (journalLocked()) return "";
  const kept = walk ? store.allEntries().filter((e) => e.walk === walk) : [];
  const written = s.sessions
    .map((x, i) => {
      const ref = refOf(s.id, i + 1);
      return {
        name: `Session ${i + 1}: ${x.title}`,
        answers: walk ? kept.filter((e) => e.part === ref).reverse() : answersOn(ref),
      };
    })
    .filter((x) => x.answers.length);
  if (!written.length) return "";
  return `<details class="my-answers"><summary><strong>${esc(title)}</strong><span class="count">${written.reduce((n, x) => n + x.answers.length, 0)}</span></summary><div class="ma-list">${written
    .map(
      (x) =>
        `<section><h3>${esc(x.name)}</h3>${x.answers.map((e) => `<p class="ma-ask">${esc(e.title)}</p><p class="ma-text">${esc(e.text)}</p>`).join("")}</section>`,
    )
    .join("")}</div></details>`;
}

function drawSession(view, id, n) {
  const s = STUDY_BY_ID[id],
    x = s.sessions[n - 1],
    ref = refOf(id, n),
    passage = passageOf(x),
    done = isFinished(ref);
  drawPage(view, {
    back: s.title,
    onBack: () => drawStudy(view, id),
    html: `<div class="devotional bs-session">
      <p class="bs-count">Session ${n} of ${s.sessions.length}</p><h1>${esc(x.title)}</h1>
      <button type="button" class="sd-read" data-bs-read>📖 Read ${esc(passage.name)}</button>
      <div class="dv-read"><blockquote>“${esc(x.quote)}” <cite>${esc(passage.name.split(":")[0])}:${x.verse}, BSB</cite></blockquote>${paragraphs(x.read)}</div>
      <div data-bs-ask></div>
      <p class="bs-line"><b>🙏 Pray</b>${esc(x.prayer)}</p>
      <p class="bs-line"><b>👣 Try this</b>${esc(x.step)}</p>
      <details class="dv-part bs-deeper"><summary><span>Go deeper<small>Back then, and ${x.deeper.length} more questions</small></span></summary>
        <h3>Back then</h3>${paragraphs(x.then)}
        <h3>Think it through</h3>
        ${x.deeper.map((q, i) => `${q.read ? `<button type="button" class="sd-read" data-bs-also="${i}">📖 Read ${esc(passageOf(q.read).name)}</button>` : ""}<div data-bs-deeper="${i}"></div>`).join("")}</details>
      <button type="button" class="continue-btn" data-bs-done>${done ? "✓ Done. Back to the sessions" : "Done with this session"}</button></div>`,
  });
  drawQuestions(view.querySelector("[data-bs-ask]"), ref, [{ ask: x.ask }]);
  view
    .querySelectorAll("[data-bs-deeper]")
    .forEach((host) => drawQuestions(host, ref, [x.deeper[host.dataset.bsDeeper]]));
  if (journalLocked())
    view.querySelector("[data-bs-ask]").append(unlockForm("journal", () => drawSession(view, id, n)));
  // Reading a passage, and coming back to this session.
  const goRead = ({ at, verses }) => {
    const { book, chapter } = passageOf({ at, verses });
    keepAnswers();
    reading = { id, n };
    goPassage(book, chapter, Number(verses.split("-")[0]));
  };
  view.querySelector("[data-bs-read]").addEventListener("click", () => goRead(x));
  view
    .querySelectorAll("[data-bs-also]")
    .forEach((b) => b.addEventListener("click", () => goRead(x.deeper[b.dataset.bsAlso].read)));
  view.querySelector("[data-bs-done]").addEventListener("click", () => {
    keepAnswers();
    if (!done) setFinished(ref, true);
    drawStudy(view, id);
  });
}
