// The games through the year: the right season on the right days, and sound season questions.
import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { GAME_SEASONS, gameSeasonOf } from "../../js/games/seasons.js";
import { readRow, loadSeasonQuestions, pickSeasonQuestions } from "../../js/games/season-questions.js";
import {
  TOPICS,
  SCOPES,
  dealQuestions,
  goldenForSeason,
  questionsIn,
  topicsNow,
} from "../../js/games/game.js";
import { gameQuestions } from "../../js/games/question-pool.js";
import { BOOKS } from "../../js/core/books.js";

afterEach(() => delete globalThis.__today);
const isGolden = (turn) => turn % 4 === 3; // every fourth question of a game
const rowsOf = async (id) => (await import(`../../js/games/seasons/${id}.js`)).default;

test("each season starts and ends on the right day, also when its holiday moves", () => {
  const want = {
    "2026-11-26": "thanksgiving",
    "2026-11-27": undefined,
    "2026-12-01": "christmas",
    "2027-01-06": "christmas",
    "2027-01-07": undefined,
    "2027-01-17": undefined,
    "2027-01-18": "love", // Martin Luther King Jr. Day 2027
    "2027-02-14": "love",
    "2027-02-15": undefined,
    "2027-03-13": undefined,
    "2027-03-14": "easter", // Easter 2027 is March 28
    "2027-04-04": "easter",
    "2027-04-05": undefined,
    "2027-06-14": undefined,
    "2027-06-15": "freedom",
    "2027-07-04": "freedom",
    "2027-07-05": undefined,
    "2027-10-31": undefined,
    "2027-11-25": "thanksgiving",
    "2027-11-26": undefined,
    "2028-01-17": "love",
    "2028-04-16": "easter",
  };
  for (const [day, id] of Object.entries(want))
    for (const hour of ["00:00:01", "23:59:59"])
      assert.equal(gameSeasonOf(new Date(`${day}T${hour}`))?.id, id, `${day} ${hour}`);
});

test("season questions are complete, never repeat, and don't give the answer away", async () => {
  const kinds = new Set(TOPICS.map(([id]) => id));
  const books = new Set(BOOKS.map((b) => b.id));
  for (const { id } of GAME_SEASONS) {
    assert.ok(!kinds.has(id), `${id} would clash with a kind of question`);
    const questions = (await rowsOf(id)).map((row) => readRow(id, row));
    assert.ok(questions.length >= 40, `${id} has only ${questions.length}`);
    assert.equal(new Set(questions.map((q) => q.id)).size, questions.length, `${id} repeats one`);
    for (const { q, choices, a, why, refs, source } of questions) {
      assert.equal(new Set(choices).size, 4, q);
      assert.ok(why, q);
      if (source) assert.match(source[1], /^https:\/\//, q);
      else assert.ok(refs.length && refs.every((r) => books.has(r.split(".")[0])), q);
      const longestWrong = Math.max(...choices.filter((_, i) => i !== a).map((c) => c.length));
      assert.ok(choices[a].length <= 1.8 * longestWrong || choices[a].length - longestWrong <= 8, q);
    }
  }
});

test("the games use the season while it lasts, and go back to normal after", async () => {
  globalThis.__today = "2027-02-01T12:00:00";
  await loadSeasonQuestions();
  assert.equal(topicsNow()[0][0], "love");
  assert.ok(questionsIn("all", "love").length >= 40);
  for (const [scope] of SCOPES) questionsIn(scope, "love"); // never fails, however few there are
  const deck = goldenForSeason(dealQuestions("all", 12));
  deck.forEach((q, turn) => assert.equal(q.id.startsWith("love-"), isGolden(turn)));
  assert.equal(new Set(pickSeasonQuestions(10, []).map((q) => q.id)).size, 10);

  globalThis.__today = "2027-02-15T12:00:00";
  assert.equal(topicsNow(), TOPICS);
  assert.equal(pickSeasonQuestions(3, []).length, 0);
  const plain = new Set(gameQuestions().map((q) => q.id));
  assert.ok(goldenForSeason(dealQuestions("all", 12)).every((q) => plain.has(q.id)));
});
