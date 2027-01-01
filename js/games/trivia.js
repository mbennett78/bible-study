// Trivia game logic (no screen code): choosing questions and working out ratings.
import { TRIVIA } from "./trivia-bank.js";
import { CHECKS } from "./checks.js";

// Puts a list in a random, fair order.
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Every question there is: a chapter with its own set (js/checks) uses that set alone.
const allQuestions = () => [
  ...TRIVIA.filter((q) => !(q.refs.length === 1 && CHECKS[q.refs[0]])),
  ...Object.values(CHECKS).flat(),
];

// How many questions a round takes from the chapter: all of them up to four, otherwise shared
// out so the last round isn't left with just one.
const share = (n) => (n <= 4 ? n : n <= 8 ? Math.ceil(n / 2) : 4);

// Chooses a Quick check round. Nothing comes back without the reader asking for it:
//   "new"    questions on this chapter they haven't had, plus one or two to look back on from
//            chapters they've read. Empty when every question here has been asked.
//   "others" questions they haven't had from other chapters they've read, or from earlier in
//            this book when no others are marked as read.
//   "again"  this chapter's questions once more, longest ago first.
// `asked` lists the ids already asked, newest first. `left` is how many of this chapter's
// questions will still be new after this round, and `others` how many are waiting elsewhere.
export function planRound({ current, isRead, asked = [], mode = "new" }) {
  const key = `${current.book}.${current.chapter}`;
  const had = new Set(asked);
  const known = (r) => r === key || isRead(r);
  const earlier = (r) => {
    const [b, c] = r.split(".");
    return r === key || (b === current.book && Number(c) < current.chapter);
  };
  const all = allQuestions();
  const here = all.filter((q) => q.refs.includes(key) && q.refs.every(known));
  const fresh = shuffle(here.filter((q) => !had.has(q.id)));
  const elsewhere = (ok) =>
    shuffle(all.filter((q) => !q.refs.includes(key) && !had.has(q.id) && q.refs.every(ok)));
  const read = elsewhere(known);
  const others = read.length ? read : elsewhere(earlier);
  let picks;
  if (mode === "others") picks = others.slice(0, 5);
  else if (mode === "again") {
    const when = (q) => {
      const i = asked.indexOf(q.id);
      return i < 0 ? Infinity : i;
    };
    picks = shuffle(here)
      .sort((a, b) => when(b) - when(a) || 0)
      .slice(0, 5);
  } else {
    picks = fresh.slice(0, share(fresh.length));
    if (picks.length) picks.push(...read.slice(0, picks.length > 3 ? 1 : 2)); // five at most
  }
  const taken = new Set(picks.map((q) => q.id));
  return {
    qs: picks.map((q) => {
      // Shuffle the choices so the answer moves every time.
      const order = shuffle(q.choices.map((_, i) => i));
      return { ...q, review: had.has(q.id), choices: order.map((i) => q.choices[i]), a: order.indexOf(q.a) };
    }),
    total: here.length,
    left: fresh.filter((q) => !taken.has(q.id)).length,
    others: others.filter((q) => !taken.has(q.id)).length,
  };
}

// Overall rating from every answer given. Levels are gentle on purpose.
export function knowledgeRating({ answered, correct }) {
  const pct = answered ? Math.round((correct / answered) * 100) : 0;
  const levels = [
    { min: 90, name: "Cedar of Lebanon" },
    { min: 75, name: "Olive tree" },
    { min: 60, name: "Fruitful vine" },
    { min: 0, name: "Growing sprout" },
  ];
  const level = answered < 10 ? { name: "Mustard seed" } : levels.find((l) => pct >= l.min);
  return { pct, level: level.name, answered };
}
