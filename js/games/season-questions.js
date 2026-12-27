// The seasonal questions, one file per season in js/games/seasons. Only the season going on now is
// loaded. A row is one of two kinds:
//   [chapter, verses, question, right, wrong, wrong, wrong, note, topic]
//        ["LUK.2", "7", "Where did Mary lay the baby Jesus?", "In a manger", ...]
//   [[source, link], question, right, wrong, wrong, wrong, note, topic]
//        for history and hymns: the source is shown, with its link, after the answer
// The note and the topic can be left out. Bible quotes are the exact words of the Berean Standard
// Bible. Every question has one right answer, found in the verses or at the link.
import { BOOK_BY_ID } from "../core/books.js";
import { gameSeason } from "./seasons.js";

// A question keeps its id for as long as its wording stays the same.
const idFor = (season, text) => {
  let h = 5381;
  for (const c of text) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return `${season}-${h.toString(36)}`;
};

// Turns one row into a question the games can ask.
export function readRow(season, row) {
  const cited = Array.isArray(row[0]);
  const [q, right, w1, w2, w3, note = "", topic] = row.slice(cited ? 1 : 2);
  const question = { id: idFor(season, q), kind: "fact", q, choices: [right, w1, w2, w3], a: 0 };
  if (topic || cited) question.topic = topic || "history";
  if (cited) return { ...question, refs: [], why: note, source: row[0] };
  const [book, chapter] = row[0].split(".");
  const name = book === "PSA" ? "Psalm" : BOOK_BY_ID[book].name;
  const verse = `${name} ${chapter}:${row[1]}`;
  return { ...question, refs: [row[0]], why: note ? `${verse}. ${note}` : verse };
}

let loaded = { id: null, questions: [] };

// Brings in the questions for the season going on now, if there is one.
export async function loadSeasonQuestions() {
  const season = gameSeason();
  if (!season || loaded.id === season.id) return seasonQuestions();
  try {
    const { default: rows } = await import(`./seasons/${season.id}.js`);
    loaded = { id: season.id, questions: rows.map((row) => readRow(season.id, row)) };
  } catch {
    /* offline before this season was ever opened: the games play as usual */
  }
  return seasonQuestions();
}

// This season's questions, once they're loaded. None outside a season.
export const seasonQuestions = () => (gameSeason()?.id === loaded.id ? loaded.questions : []);

// Picks some of this season's questions: ones not seen yet, then the ones seen longest ago.
export function pickSeasonQuestions(count, seen = [], reported = []) {
  const order = new Map(
    seasonQuestions().map((q) => [q, seen.includes(q.id) ? 1 + seen.lastIndexOf(q.id) : Math.random()]),
  );
  return [...order.keys()]
    .filter((q) => !reported.includes(q.id))
    .sort((a, b) => order.get(a) - order.get(b))
    .slice(0, count);
}

// Where a history or hymn answer comes from, as a link.
export const sourceLink = (q, esc) =>
  q.source
    ? ` <a class="g-source" href="${esc(q.source[1])}" target="_blank" rel="noopener">Source: ${esc(q.source[0])}</a>`
    : "";
