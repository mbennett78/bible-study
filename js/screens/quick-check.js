// Quick check: a few questions on the chapter just read.
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { bereanWords } from "../core/text.js";
import { CHECK_BOOKS, loadChecks } from "../games/checks.js";
import { confetti } from "../games/confetti.js";
import { chapterDescribedBy, clearUpLine, isMainIdea, passageOf, wordsToShow } from "../games/missed.js";
import { knowledgeRating, planRound } from "../games/trivia.js";
import { quietCheck } from "./celebrations.js";
import { lively, lookColors } from "./games.js";
import { isKidsLook } from "./looks.js";
import { makeMovable } from "./movable-window.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { findRefs, jumpTo } from "./passage-picker.js";
import { refButton } from "./scripture-links.js";

const triviaDlg = $("#trivia");
let holdPage = () => {}; // keeps the page behind still while the window is open
const DONE_MARK = `<span class="trivia-mark" aria-hidden="true">✓</span>`;

// Is this someone who chose Still pictures, or whose device asks for less motion?
const wantsStill = () => !lively() || matchMedia("(prefers-reduced-motion: reduce)").matches;

// Every question they've been asked, newest first.
const askedBefore = () => {
  const t = store.get("trivia");
  return [...new Set([...t.recent, ...Object.keys(t.seen || {})])];
};

// The last round someone finished on a chapter, if they keep a record of their scores.
const lastRound = (book, chapter) =>
  store.get("trivia").sessions.find((s) => s.label === `${BOOK_BY_ID[book].name} ${chapter}`);

// Has the Quick check on this chapter been done? Without a record of scores, it goes by the questions asked: a
// round has four from the chapter itself.
function checkDone(book, chapter) {
  const asked = Object.keys(store.get("trivia").seen || {}).filter((id) =>
    id.startsWith(`${book}.${chapter}-`),
  );
  return Boolean(lastRound(book, chapter)) || asked.length >= 4;
}

// Brings the Quick check box up to date. It shows only when this chapter has questions.
export function updateTriviaHint() {
  const { book, chapter } = store.get("last"),
    box = $("#triviaBox"),
    done = checkDone(book, chapter),
    last = lastRound(book, chapter);
  box.dataset.status = done ? "done" : "";
  // Folded on a new chapter. For kids it's always open: one tap less.
  const here = `${book}.${chapter}`;
  if (box.dataset.chapter !== here) box.open = false;
  box.dataset.chapter = here;
  if (isKidsLook()) box.open = true;
  $("#triviaAbout").textContent = last
    ? `Last time you got ${last.score} of ${last.total}, on ${fmtDate(last.at)}.`
    : `A few questions on ${BOOK_BY_ID[book].name} ${chapter}. If you miss one, it shows you the verse.`;
  $("#triviaBtn").textContent = done ? "Do another Quick check" : "Start the Quick check";
  const ready = CHECK_BOOKS.has(book) || planRound({ isRead: isReadKey, current: { book, chapter } }).total;
  $("#triviaHint").textContent = done
    ? "Completed ✓"
    : store.get("activePath")
      ? "Checks what you remember, after every chapter"
      : "A few questions on what you just read";
  // No questions on this chapter yet: leave the card out rather than promise it.
  box.classList.toggle("no-check", !ready);
}

// Has this chapter ("JHN.3") been read?
function isReadKey(k) {
  const [b, c] = k.split(".");
  return store.isRead(b, Number(c));
}

// Opens Quick check on a chapter: the one being read, unless another is named.
// mode: "new" questions on this chapter, "others" from other chapters, or the same ones "again".
export async function startTrivia(mode = "new", { book, chapter } = store.get("last")) {
  const current = { book, chapter };
  const where = `${BOOK_BY_ID[book].name} ${chapter}`;
  $("#triviaTitle").textContent = "Quick check";
  if (!triviaDlg.open) {
    $("#triviaBody").innerHTML = `<p class="trivia-empty">Getting your questions...</p>`;
    triviaDlg.showModal();
    holdPage();
  }
  await loadChecks(book);
  if (mode === "others")
    await Promise.all(
      [...CHECK_BOOKS]
        .filter((b) => b !== book && store.readCount(b))
        .sort(() => Math.random() - 0.5)
        .slice(0, 4)
        .map(loadChecks),
    );
  if (!triviaDlg.open) return;
  const plan = (m) => planRound({ isRead: isReadKey, current, asked: askedBefore(), mode: m });
  const { qs, total } = plan(mode);
  const results = [];
  let i = 0;
  const body = $("#triviaBody");
  const kindLabel = {
    fact: "From your reading",
    connection: "Connecting passages",
    geography: "Places then and now",
    history: "History",
  };
  // A question about another chapter says so, right in front of the question.
  const lookingBack = (q) =>
    q.refs.includes(`${book}.${chapter}`)
      ? ""
      : `<span class="trivia-from">Looking back at ${q.refs.map((r) => esc(keyRef(r).name)).join(" and ")}:</span> `;
  // Shows one question, or the score when there are no more.
  function showQ() {
    if (!qs.length) {
      body.innerHTML = total
        ? `<div class="trivia-score"><h3 class="trivia-done" tabindex="-1">${DONE_MARK}You've answered them all</h3><p>There are no more new questions on ${esc(where)} right now. Nice work!</p>${nextButtons()}</div>`
        : `<div class="trivia-score"><p class="trivia-empty">Questions for ${esc(where)} aren't written yet. More are being added, book by book.</p>${nextButtons()}</div>`;
      wireNext();
      return;
    }
    if (i >= qs.length) return showScore();
    const q = qs[i];
    body.innerHTML = `<div class="trivia-progress">${qs.map((_, k) => `<span class="${results[k] ? (results[k].right ? "right" : "wrong") : ""}"></span>`).join("")}</div>
      <p class="trivia-kind">${q.review ? "🔁 Review · " : ""}${kindLabel[q.kind] || ""} · ${q.refs.map((r) => esc(keyRef(r).name)).join(" + ")}</p>
      <p class="trivia-q" tabindex="-1">${lookingBack(q)}${esc(q.q)}</p>
      <div class="trivia-choices">${q.choices.map((c, k) => `<button data-k="${k}">${esc(c)}</button>`).join("")}</div>
      <div class="trivia-why" role="status"></div>`;
    getWords(q); // ready before it's needed
    body
      .querySelectorAll("[data-k]")
      .forEach((btn) => btn.addEventListener("click", () => answer(Number(btn.dataset.k))));
  }
  // The choice at the end: more questions, or close. New questions are offered while there are any,
  // never the same ones unasked.
  function nextButtons() {
    const more = plan("new").qs.length > 0;
    const others = !more && plan("others").qs.length > 0;
    const round = more
      ? ["new", "More questions"]
      : others
        ? ["others", "Questions from other chapters"]
        : total
          ? ["again", `Go over ${esc(where)} again`]
          : null;
    return `${round ? `<p class="trivia-ask">Would you like more, or are you ready to close?</p>` : ""}
      <div class="trivia-choice">
        ${round ? `<button type="button" class="trivia-next" data-round="${round[0]}">${round[1]}</button>` : ""}
        <button type="button" class="trivia-close">Close</button>
      </div>
      ${others && total ? `<button type="button" class="small quiet-link trivia-again" data-round="again">Go over ${esc(where)} again</button>` : ""}`;
  }
  // Connects the buttons that start another round or close the window.
  function wireNext() {
    body.querySelector(".trivia-close").addEventListener("click", () => triviaDlg.close());
    body
      .querySelectorAll("[data-round]")
      .forEach((b) => b.addEventListener("click", () => startTrivia(b.dataset.round, current)));
  }
  // Marks the answer, explains it, and offers the next question.
  function answer(k) {
    const q = qs[i];
    const right = k === q.a;
    store.askedQuestion(q.id); // kept right away, so closing partway doesn't bring it back as new
    results.push({ id: q.id, right });
    body.querySelectorAll("[data-k]").forEach((btn) => {
      btn.disabled = true;
      if (Number(btn.dataset.k) === q.a) btn.classList.add("right");
      else if (Number(btn.dataset.k) === k) btn.classList.add("wrong");
    });
    const why = body.querySelector(".trivia-why");
    if (right) {
      const place = esc(q.why.replace(/\.$/, ""));
      why.innerHTML = `<p><strong>Yes!</strong> ${whyIsRef(q.why) ? `<span class="trivia-ref">${place}</span>` : esc(q.why)}</p>`;
    } else {
      why.innerHTML = oopsHtml(q, q.choices[k]);
    }
    results[results.length - 1].q = q;
    body.querySelectorAll(".trivia-progress span")[i].className = right ? "right" : "wrong";
    const next = Object.assign(document.createElement("button"), {
      className: "trivia-next",
      textContent: i + 1 < qs.length ? "Next question" : "Finish and see my score",
    });
    next.addEventListener("click", () => {
      i += 1;
      showQ();
      focusWords();
    });
    body.append(next);
    bringIntoView(why.querySelector(".oops"), next);
    if (!right)
      showWords(why.querySelector(".oops-words"), q, () => bringIntoView(why.querySelector(".oops"), next));
  }
  // On a small phone the Next button can land below the edge; bring it into view. When the box about a
  // missed question is too tall for both, start at the top of the box, so it's read first.
  function bringIntoView(oops, next) {
    const room = triviaDlg.clientHeight - triviaDlg.querySelector(".picker-head").offsetHeight;
    const tall = oops && next.getBoundingClientRect().bottom - oops.getBoundingClientRect().top > room;
    (tall ? oops : next).scrollIntoView({
      block: tall ? "start" : "nearest",
      behavior: wantsStill() ? "auto" : "smooth",
    });
  }
  // The finish: it says the Quick check is completed, then the score, what to do next, and what to
  // read again. The choice comes before the list, so nobody has to scroll to find it.
  function showScore() {
    // Start the score at the top, so the header picture isn't half scrolled away.
    requestAnimationFrame(() => {
      for (let el = body; el; el = el.parentElement) {
        if (el.scrollTop) el.scrollTop = 0;
        if (el.tagName === "DIALOG") break;
      }
    });
    const keepRec = keepingRecord();
    store.recordTrivia(results, where, keepRec);
    const score = results.filter((r) => r.right).length;
    const r = knowledgeRating(store.get("trivia"));
    const great = score / results.length >= 0.8;
    const done = total && !plan("new").qs.length;
    body.innerHTML = `<div class="trivia-score">
      <h3 class="trivia-done" tabindex="-1">${DONE_MARK}Quick check completed!</h3>
      <p class="big">${score}/${results.length}</p>
      <p>${score === results.length ? "Perfect! You got every one." : great ? "Wonderful! You know this well." : score ? "Good work. Every round helps it stick." : "Good for you for finishing. That's how we learn."}</p>
      ${done ? `<p>You've now answered every question on ${esc(where)}, so there are no new ones here for now.</p>` : ""}
      ${nextButtons()}
      ${missedHtml(results)}
      ${keepRec ? `<p class="muted small-print">Your Bible knowledge: <strong>${esc(r.level)}</strong> · ${r.pct}% correct over ${r.answered} questions. See how you're growing in Bible study, under My study path, My history.</p>` : `<p class="muted small-print">No record is kept, as you chose. You can turn it on in Settings.</p>`}</div>`;
    wireNext();
    body.querySelectorAll("[data-read]").forEach((b) =>
      b.addEventListener("click", () => {
        triviaDlg.close();
        jumpTo(JSON.parse(b.dataset.read));
      }),
    );
    if (score === results.length) celebratePerfect();
  }
  // Start on the question or the finish, not the Close button.
  const focusWords = () => body.querySelector(".trivia-q, .trivia-done")?.focus();
  showQ();
  focusWords();
}

// Every answer right: confetti over the score, in the season's colors during a season. People who chose Still
// pictures, or whose device asks for less motion, get a quiet gold check instead.
function celebratePerfect() {
  if (wantsStill()) quietCheck(triviaDlg);
  else confetti(triviaDlg, lookColors());
}

// The Berean words of a question's chapter, asked for once.
const wordsOf = new Map();
async function getWords(q) {
  const place = passageOf(q);
  if (!place || isMainIdea(q)) return null;
  const key = `${place.book}.${place.chapter}`;
  if (!wordsOf.has(key)) wordsOf.set(key, bereanWords(place.book, place.chapter));
  const chapter = await wordsOf.get(key);
  if (!chapter) wordsOf.delete(key); // it couldn't load: try again next time
  return wordsToShow(place, chapter, q.choices[q.a]);
}

// Puts the verse in the box. Without a connection the box does without it.
async function showWords(box, q, then) {
  const verse = await getWords(q);
  if (!verse) return;
  box.innerHTML = `“${esc(verse.words)}” <cite>${esc(verse.name)}, Berean Standard Bible</cite>`;
  box.hidden = false;
  then();
}

// The box after a missed question: the right answer, a line that clears up the mix-up when there is
// one, the verse it comes from, and a button to read the passage without losing their place.
function oopsHtml(q, picked) {
  const place = passageOf(q);
  let clearUp = esc(clearUpLine(q));
  if (isMainIdea(q)) {
    const real = chapterDescribedBy(picked, q.refs[0]);
    clearUp = `The line you picked is about ${real ? esc(real) : "a different chapter"}.`;
  }
  const last = place?.verses.at(-1);
  const spot = place && { ...place, verse: place.verses[0], end: last > place.verses[0] ? last : 0 };
  return `<div class="oops">
      <p><strong>Oops, you missed that one.</strong> That's how we learn.</p>
      <p>The answer is <strong>${esc(q.choices[q.a])}</strong>.</p>
      ${clearUp ? `<p>${clearUp}</p>` : ""}
      <blockquote class="oops-words" hidden></blockquote>
      ${spot ? refButton(spot, `📖 Read ${place.name}`, "Back to my question") : ""}
    </div>`;
}

// "Genesis 1:3–5" or "John 1:29; Isaiah 53:7" with nothing else: a reference, not an explanation.
const WHY_REF = /((?:[1-3] )?[A-Z][a-z]+(?: of [A-Z][a-z]+)?) (\d+)(?::(\d+))?/;

// Is the explanation only a verse reference?
function whyIsRef(why = "") {
  return /^[\s\d:;,.–-]*$/.test(why.replace(new RegExp(WHY_REF.source, "g"), ""));
}

// The first verse mentioned in some words, so it can be opened.
function refIn(text = "") {
  const m = text.match(WHY_REF);
  const r = m && findRefs(`${m[1]} ${m[2]}${m[3] ? `:${m[3]}` : ""}`)[0];
  return r && r.chapter ? { book: r.book, chapter: r.chapter, verse: r.verse, label: m[0] } : null;
}

// After a round: the questions they missed, with the right answer and a tap to read the verse.
function missedHtml(results) {
  const missed = results.filter((r) => !r.right && r.q);
  if (!missed.length) return "";
  return `<div class="trivia-missed"><h3>To read again</h3><ul>${missed
    .map(({ q }) => {
      const r =
        refIn(q.why) ||
        (q.refs?.[0] &&
          (() => {
            const k = keyRef(q.refs[0]);
            return k ? { book: k.book, chapter: k.chapter, verse: 0, label: k.name } : null;
          })());
      return `<li><span>${esc(q.q)}</span><strong>${esc(q.choices[q.a])}</strong>${r ? `<button type="button" class="small quiet-link" data-read='${esc(JSON.stringify({ book: r.book, chapter: r.chapter, verse: r.verse }))}'>📖 Read ${esc(r.label)}</button>` : ""}</li>`;
    })
    .join("")}</ul></div>`;
}

// Has this person chosen to keep a record of their scores?
export const keepingRecord = () => store.get("knowledgeRecord") !== false;

// How someone is growing: their last rounds as small bars, and this month against last month.
function growthHtml(t) {
  const rounds = t.sessions.slice(0, 12).reverse();
  if (rounds.length < 2) return "";
  const month = (d) => d.slice(0, 7),
    now = new Date();
  const thisM = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastM = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, "0")}`;
  const pctIn = (m) => {
    const s = t.sessions.filter((x) => month(x.at) === m);
    const a = s.reduce((n, x) => n + x.total, 0);
    return a ? Math.round((s.reduce((n, x) => n + x.score, 0) / a) * 100) : null;
  };
  const a = pctIn(thisM),
    b = pctIn(lastM);
  return `<div class="growth" aria-label="Your last ${rounds.length} rounds">${rounds.map((x) => `<span class="gbar" style="height:${Math.max(8, Math.round((x.score / x.total) * 100))}%" title="${esc(x.label || "")}: ${x.score} of ${x.total}"></span>`).join("")}</div>
    <small class="growth-note">Your last ${rounds.length} rounds${a !== null ? ` · this month ${a}%` : ""}${b !== null ? ` · last month ${b}%` : ""}${a !== null && b !== null && a > b ? " · growing! 🌱" : ""}</small>`;
}

// The "Bible knowledge" card on My history.
export function renderKnowledge() {
  const t = store.get("trivia");
  $("#knowledge").hidden = !keepingRecord();
  if (!keepingRecord()) {
    $("#knowledge").innerHTML = "";
    return;
  }
  const r = knowledgeRating(t);
  const last = t.sessions[0];
  const C = 2 * Math.PI * 22;
  $("#knowledge").innerHTML = `<svg class="ring" viewBox="0 0 54 54" aria-hidden="true">
      <circle cx="27" cy="27" r="22" fill="none" stroke="var(--line)" stroke-width="6"/>
      <circle cx="27" cy="27" r="22" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(r.pct / 100) * C} ${C}" transform="rotate(-90 27 27)"/>
    </svg>
    <strong>Bible knowledge: ${esc(r.level)}</strong>
    <small>${t.answered ? `${r.pct}% correct over ${t.answered} trivia questions${last ? ` · last round ${last.score}/${last.total} on ${fmtDate(last.at)}` : ""}` : "Take a quick check after reading to see your rating grow."}</small>
    ${growthHtml(t)}`;
}

// Connects the Quick check buttons. Runs once, when the app starts.
export function initQuickCheck() {
  $("#triviaBtn").addEventListener("click", () => startTrivia());
  $("#triviaClose").addEventListener("click", () => triviaDlg.close());
  triviaDlg.addEventListener("close", updateTriviaHint);
  holdPage = makeMovable(triviaDlg, {
    handle: $("#triviaLift"),
    grips: [triviaDlg.querySelector(".picker-head"), triviaDlg.querySelector(".trivia-art")],
    still: wantsStill,
  });
}
