// Quick check: a few questions on the chapter just read.
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { CHECK_BOOKS, loadChecks } from "../games/checks.js";
import { confetti } from "../games/game.js";
import { knowledgeRating, planRound } from "../games/trivia.js";
import { quietCheck } from "./celebrations.js";
import { lively, lookColors } from "./games.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { findRefs, jumpTo } from "./passage-picker.js";

const triviaDlg = $("#trivia");

// Every question they've been asked, newest first.
const askedBefore = () => {
  const t = store.get("trivia");
  return [...new Set([...t.recent, ...Object.keys(t.seen || {})])];
};

// Shows the Quick check card only when this chapter has questions.
export function updateTriviaHint() {
  const { book, chapter } = store.get("last");
  $("#triviaBtn").classList.remove("glow");
  const ready = CHECK_BOOKS.has(book) || planRound({ isRead: isReadKey, current: { book, chapter } }).total;
  $("#triviaHint").textContent = "A few questions on what you just read";
  // No questions on this chapter yet: leave the card out rather than promise it.
  $("#triviaBtn").classList.toggle("no-check", !ready);
}

// Has this chapter ("JHN.3") been read?
function isReadKey(k) {
  const [b, c] = k.split(".");
  return store.isRead(b, Number(c));
}

// mode: "new" questions on this chapter, "others" from other chapters, or the same ones "again".
async function startTrivia(mode = "new") {
  const { book, chapter } = store.get("last"),
    current = { book, chapter };
  const where = `${BOOK_BY_ID[book].name} ${chapter}`;
  $("#triviaTitle").textContent = "Quick check";
  if (!triviaDlg.open) {
    $("#triviaBody").innerHTML = `<p class="trivia-empty">Getting your questions...</p>`;
    triviaDlg.showModal();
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
  // Shows one question, or the score when there are no more.
  function showQ() {
    if (!qs.length) {
      body.innerHTML = total
        ? `<div class="trivia-score"><h3>You've answered them all</h3><p>There are no more new questions on ${esc(where)} right now. Nice work!</p>${nextButtons()}</div>`
        : `<div class="trivia-score"><p class="trivia-empty">Questions for ${esc(where)} aren't written yet. More are being added, book by book.</p>${nextButtons()}</div>`;
      wireNext();
      return;
    }
    if (i >= qs.length) return showScore();
    const q = qs[i];
    body.innerHTML = `<div class="trivia-progress">${qs.map((_, k) => `<span class="${results[k] ? (results[k].right ? "right" : "wrong") : ""}"></span>`).join("")}</div>
      <p class="trivia-kind">${q.review ? "🔁 Review · " : ""}${kindLabel[q.kind] || ""} · ${q.refs.map((r) => esc(keyRef(r).name)).join(" + ")}</p>
      <p class="trivia-q" tabindex="-1">${esc(q.q)}</p>
      <div class="trivia-choices">${q.choices.map((c, k) => `<button data-k="${k}">${esc(c)}</button>`).join("")}</div>
      <p class="trivia-why" hidden></p>`;
    body
      .querySelectorAll("[data-k]")
      .forEach((btn) => btn.addEventListener("click", () => answer(Number(btn.dataset.k))));
  }
  // What they can do next: new questions while there are any, never the same ones unasked.
  function nextButtons() {
    const more = plan("new").qs.length > 0;
    const primary = more
      ? ["new", "New questions"]
      : plan("others").qs.length
        ? ["others", "Questions from other chapters"]
        : null;
    return `${primary ? `<button type="button" class="trivia-next" data-round="${primary[0]}">${primary[1]}</button>` : ""}
      ${!more && total ? `<button type="button" class="${primary ? "small trivia-again" : "trivia-next"}" data-round="again">Go over ${esc(where)} again</button>` : ""}`;
  }
  // Connects the buttons that start another round.
  function wireNext() {
    body
      .querySelectorAll("[data-round]")
      .forEach((b) => b.addEventListener("click", () => startTrivia(b.dataset.round)));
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
    why.hidden = false;
    // Many explanations are just the verse reference: then say the answer in words too.
    const refOnly = whyIsRef(q.why);
    why.innerHTML = `<strong>${right ? "Yes!" : "Not quite."}</strong> ${right ? "" : `The answer is <strong>${esc(q.choices[q.a])}</strong>. `}${refOnly ? `<span class="trivia-ref">${esc(q.why.replace(/\.$/, ""))}</span>` : esc(q.why)}`;
    results[results.length - 1].q = q;
    body.querySelectorAll(".trivia-progress span")[i].className = right ? "right" : "wrong";
    const next = Object.assign(document.createElement("button"), {
      className: "trivia-next",
      textContent: i + 1 < qs.length ? "Next question" : "See my score",
    });
    next.addEventListener("click", () => {
      i += 1;
      showQ();
      body.querySelector(".trivia-q")?.focus();
    });
    body.append(next);
    // On a small phone the Next button can land below the edge; bring it into view.
    next.scrollIntoView({
      block: "nearest",
      behavior:
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.dataset.graphics !== "full"
          ? "auto"
          : "smooth",
    });
  }
  // The score, what to read again, and what to do next.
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
      <p class="big">${score}/${results.length}</p>
      <p>${score === results.length ? "Perfect! You got every one." : great ? "Wonderful! You know this well." : score ? "Good work. Every round helps it stick." : "That's how we learn. Try another round."}</p>
      ${done ? `<p>You've now answered every question on ${esc(where)}.</p>` : ""}
      ${keepRec ? `<p class="muted small-print">Your Bible knowledge: <strong>${esc(r.level)}</strong> · ${r.pct}% correct over ${r.answered} questions. See how you're growing in Bible study, under My reading.</p>` : `<p class="muted small-print">No record is kept, as you chose. You can turn it on in Settings.</p>`}
      ${missedHtml(results)}
      ${nextButtons()}</div>`;
    wireNext();
    body.querySelectorAll("[data-read]").forEach((b) =>
      b.addEventListener("click", () => {
        triviaDlg.close();
        jumpTo(JSON.parse(b.dataset.read));
      }),
    );
    if (score === results.length) celebratePerfect();
  }
  showQ();
  body.querySelector(".trivia-q")?.focus(); // start on the question, not the Close button
}

// Did they turn moving pictures off themselves? A look that only starts out Still doesn't count.
const choseStill = () => !lively() && store.get("graphicsPicked") !== false;

// Every answer right: confetti over the score, in the season's colors during a season. People who chose Still
// pictures, or whose device asks for less motion, get a quiet gold check instead.
function celebratePerfect() {
  if (choseStill() || matchMedia("(prefers-reduced-motion: reduce)").matches) quietCheck(triviaDlg);
  else confetti(triviaDlg, lookColors());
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

// The "Bible knowledge" card on My reading.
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
}
