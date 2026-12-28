// The games' question pool: the bank first, then the chapter questions that suit a game.
import { test } from "node:test";
import assert from "node:assert/strict";
import { TRIVIA } from "../../js/games/trivia-bank.js";
import { gameQuestions, loadGameQuestions, suitsGames } from "../../js/games/question-pool.js";
import { questionsIn, dealQuestions, SCOPES } from "../../js/games/game.js";
import { CATEGORIES, questionsFor, pickQuestion, roundQuestions } from "../../js/games/quest.js";

const ask = (q, choices = ["One", "Two", "Four", "Ten"]) => ({ q, choices, a: 0 });

test("a question that needs its page, or gives itself away, stays out of the games", () => {
  assert.ok(suitsGames(ask("How many spies did Joshua send?")));
  assert.ok(suitsGames(ask("What did Job say about his friends?")));
  assert.ok(!suitsGames(ask("What did he say?")), "nobody knows who he is");
  assert.ok(!suitsGames(ask("What is this chapter about?")));
  assert.ok(!suitsGames(ask("Who killed Abner?")), "too sad for a game");
  assert.ok(!suitsGames(ask("Who went?", ["Everyone who was still in the city", "Paul", "Amos", "Ruth"])));
});

test("the games start with the bank and grow to thousands of questions", async () => {
  assert.equal(gameQuestions().length, TRIVIA.length);
  await loadGameQuestions();
  const all = gameQuestions();
  assert.ok(all.length > 5000, `only ${all.length}`);
  assert.equal(new Set(all.map((q) => q.id)).size, all.length, "every id is used once");
  for (const [scope] of SCOPES) assert.ok(questionsIn(scope).length >= 100, `${scope} has too few`);
  for (const c of CATEGORIES) assert.ok(questionsFor(c.id).length >= 79, `${c.id} has too few`);
});

test("games mix the bank with chapter questions, and never repeat one in a game", async () => {
  await loadGameQuestions();
  const deck = dealQuestions("all", 20);
  assert.equal(new Set(deck.map((q) => q.id)).size, 20);
  assert.equal(deck.filter((q) => q.from).length, 10);
  assert.ok(!pickQuestion("people", [], () => 0.1).from);
  assert.ok(pickQuestion("people", [], () => 0.9).from);
});

test("family duels use only the bank, which every device has", async () => {
  await loadGameQuestions();
  const bank = new Set(TRIVIA.map((q) => q.id));
  for (let i = 0; i < 20; i++) assert.ok(roundQuestions("hard").every((id) => bank.has(id)));
});
