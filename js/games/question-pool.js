// Every question the games can ask. The bank (trivia-bank.js) is ready at once. The Quick check
// questions, chapter by chapter in js/checks, join in once a game window has loaded them.
import { TRIVIA } from "./trivia-bank.js";
import { CHECKS, CHECK_BOOKS, loadChecks } from "./checks.js";

// Words that only make sense just after reading the chapter: "What happens at the end?" The
// "best sums up" question that closes every chapter's set belongs to Quick check too.
const NEEDS_THE_PAGE =
  /\b(sums up|chapter|verse|at first|at the (start|end)|next|here|then|again|this|that day)\b/i;

// "What did he say?" needs a name somewhere in the question to say who "he" is.
const PRONOUN = /\b(he|she|they|it|his|her|their|its|him|them)\b/i;
const NAME = /\s(?!God|LORD|Lord|He|His|Him|I|My|Me|You|Your)[A-Z][a-z]+/;

// The saddest parts of the Bible belong in reading and study, not in a cheerful game.
const TOO_SOMBER =
  /\b(bod(y|ies)|Tamar|Molech|concubines?|killed|kill|slain|hanged|beheaded|murder(ed)?|corpses?|harlot|prostitutes?|adulter(y|er|ess))\b/i;

// Is this chapter question fair in a game, away from its page? A right answer much longer than
// the others is left out too, because it gives itself away.
export function suitsGames(q) {
  if (NEEDS_THE_PAGE.test(q.q)) return false;
  if (PRONOUN.test(q.q) && !NAME.test(q.q)) return false;
  if (TOO_SOMBER.test(`${q.q} ${q.choices.join(" ")}`)) return false;
  const right = q.choices[q.a].length;
  const longestWrong = Math.max(...q.choices.filter((_, i) => i !== q.a).map((c) => c.length));
  return right <= 1.8 * longestWrong || right - longestWrong <= 8;
}

let pool = TRIVIA;
let loading = null;

// The questions ready to play right now.
export const gameQuestions = () => pool;

// Brings in every book's questions, once. Offline, whatever was opened before still joins in,
// and the rest are tried again the next time a game opens.
export function loadGameQuestions() {
  loading ||= Promise.all([...CHECK_BOOKS].map(loadChecks)).then(() => {
    const asked = new Set(TRIVIA.map((q) => q.q));
    // `from` marks a question written for one chapter; the others are in the bank already.
    const more = Object.values(CHECKS)
      .flat()
      .filter((q) => q.from && !asked.has(q.q) && suitsGames(q));
    pool = [...TRIVIA, ...more];
    if ([...CHECK_BOOKS].some((book) => !CHECKS[`${book}.1`])) loading = null;
  });
  return loading;
}
