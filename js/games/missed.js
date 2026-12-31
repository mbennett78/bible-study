// What a missed Quick check question can say to clear things up (no screen code). Everything here
// comes from the question itself or from the Bible's own words, never a guess.
import { BOOKS } from "../core/books.js";
import { CHECKS } from "./checks.js";

const LONG = 420; // letters. A longer passage is cut down to its closest verse.
const BOOK_NAMED = new Map([
  ...BOOKS.map((b) => [b.name, b.id]),
  ["Psalm", "PSA"],
  ["Song of Solomon", "SNG"],
]);

// The passage a question comes from, read from its explanation: "Genesis 2:7. Formed from dust"
// becomes { book: "GEN", chapter: 2, verses: [7], name: "Genesis 2:7" }. Null when no verse is named.
export function passageOf(q) {
  const m = (q.why || "").match(/^((?:[1-3] )?[A-Z][a-z]+(?: of [A-Z][a-z]+)?) (\d+):(\d[\d\s,–-]*)/);
  const book = m && BOOK_NAMED.get(m[1]);
  if (!book) return null;
  const verses = [];
  for (const part of m[3].split(",")) {
    const [from, to = from] = part.split(/[–-]/).map((n) => Number(n) || undefined);
    for (let v = from; v && v <= to; v++) verses.push(v);
  }
  const numbers = m[3].replace(/[\s,–-]+$/, "");
  return { book, chapter: Number(m[2]), verses, name: `${m[1]} ${m[2]}:${numbers}` };
}

// The verses to show. `chapter` is { "7": "Then the LORD God formed..." }. A long passage shows the one
// verse closest to the answer. Returns { words, name }, or null when the words aren't there.
export function wordsToShow(place, chapter, answer) {
  const there = place.verses.filter((v) => chapter?.[v]);
  if (!there.length) return null;
  const all = there.map((v) => chapter[v]).join(" ");
  if (there.length === 1 || all.length <= LONG) return { words: all, name: place.name };
  // Compare the beginnings of longer words, so "sheep's" and "sheep" count as the same.
  const stems = (text) => new Set((text.toLowerCase().match(/[a-z]{4,}/g) || []).map((w) => w.slice(0, 5)));
  const wanted = [...stems(answer)];
  const shared = (v) => {
    const has = stems(chapter[v]);
    return wanted.filter((w) => has.has(w)).length;
  };
  const best = there.reduce((a, b) => (shared(b) > shared(a) ? b : a));
  return { words: chapter[best], name: `${place.name.split(":")[0]}:${best}` };
}

export const isMainIdea = (q) => /^Which line best sums up/.test(q.q);

// For a "Which line best sums up..." question: the chapter that the line they picked really
// describes, such as "Esther 2". The wrong lines all come from other chapters. Null when that chapter's
// book isn't loaded, or when two chapters share the line.
export function chapterDescribedBy(line, not) {
  const found = Object.entries(CHECKS)
    .filter(([ref, set]) => ref !== not && set.some((q) => isMainIdea(q) && q.choices[q.a] === line))
    .map(([ref]) => {
      const [book, chapter] = ref.split(".");
      return `${book === "PSA" ? "Psalm" : BOOKS.find((b) => b.id === book).name} ${chapter}`;
    });
  return found.length === 1 ? found[0] : null;
}

// What a question's explanation says beyond its reference: "Genesis 2:7. Formed from dust." gives
// "Formed from dust." Empty when it is only a reference.
export function clearUpLine(q) {
  const place = passageOf(q);
  const said = place ? q.why.slice(place.name.length).replace(/^[\s.;:,–-]+/, "") : q.why;
  // Leave out bits that aren't a sentence, such as "see 32:6" or "Matthew 5-7."
  const words = said.replace(/(?:[1-3] )?[A-Z][a-z]+ \d[\d:;,\s–-]*/g, "");
  return /^["“(]?[A-Z]/.test(said) && /[a-z]{2}.*[.?!)"”]$/.test(words) ? said : "";
}
