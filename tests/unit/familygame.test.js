// The levels, the scoreboard and the confetti for games between people on their own devices.
import assert from "node:assert/strict";
import { test } from "node:test";
import { confettiFor } from "../../js/games/confetti.js";
import { closingTime, isDecided, standings } from "../../js/games/family-game.js";
import { roundQuestions } from "../../js/games/quest.js";
import { gameSeasonOf } from "../../js/games/seasons.js";
import { TRIVIA } from "../../js/games/trivia-bank.js";
import { LEVELS, levelOfQuestion, levelOfRound } from "../../js/games/trivia-levels.js";
import { readFileSync } from "node:fs";

test("every id in the level lists is a real question, and none is in both", () => {
  const source = readFileSync(new URL("../../js/games/trivia-levels.js", import.meta.url), "utf8");
  const [easy, hard] = [...source.matchAll(/new Set\(\s*`([^`]+)`/g)].map((m) => m[1].match(/\S+/g));
  const bank = new Set(TRIVIA.map((q) => q.id));
  assert.deepEqual(
    [...easy, ...hard].filter((id) => !bank.has(id)),
    [],
  );
  assert.deepEqual(
    easy.filter((id) => hard.includes(id)),
    [],
  );
  assert.equal(bank.size, TRIVIA.length, "every id is used once");
});

test("each level is a mix, starting with an easy one, with no answer twice", () => {
  for (const level of LEVELS)
    for (let i = 0; i < 40; i++) {
      const ids = roundQuestions(level.id);
      assert.equal(new Set(ids).size, 10);
      assert.equal(levelOfRound(ids).id, level.id);
      assert.equal(levelOfQuestion(ids[0]), "easy");
      const answers = ids
        .map((id) => TRIVIA.find((q) => q.id === id))
        .map((q) => q.choices[q.a].toLowerCase());
      assert.equal(new Set(answers).size, 10);
    }
});

test("questions from the last few rounds wait their turn", () => {
  let seen = [];
  for (let i = 0; i < 8; i++) {
    const ids = roundQuestions("hard", { seen });
    assert.deepEqual(
      ids.filter((id) => seen.includes(id)),
      [],
    );
    seen = [...ids, ...seen];
  }
});

const player = (name, marks, score) => ({ name, marks, score });
const game = (players, open = true) => ({ questions: ["a", "b", "c"], open, players });

test("the scoreboard: more right wins, then quicker answers, and ties share a place", () => {
  const list = standings(
    game([
      player("Slow", "110", 21),
      player("Quick", "110", 38),
      player("Best", "111", 31),
      player("Twin", "110", 21),
    ]),
  );
  assert.deepEqual(
    list.map((p) => [p.name, p.place]),
    [
      ["Best", 1],
      ["Quick", 2],
      ["Slow", 3],
      ["Twin", 3],
    ],
  );
});

test("there's a winner once everyone has finished or the game is closed", () => {
  const done = player("A", "111", 40),
    partway = player("B", "1", 12);
  assert.equal(isDecided(game([done, partway])), false, "someone is still playing");
  assert.equal(isDecided(game([done])), false, "nobody to beat yet");
  assert.equal(isDecided(game([done, player("B", "000", 0)])), true);
  assert.equal(isDecided(game([done, partway], false)), true);
  assert.equal(isDecided(game([player("A", "", 0)], false)), false, "nobody played");
});

test("closing time says today or tomorrow", () => {
  const now = new Date(2027, 0, 2, 18, 30);
  assert.match(closingTime(new Date(2027, 0, 3, 18, 30), now), /^tomorrow at 6:30/);
  assert.match(closingTime(new Date(2027, 0, 2, 23, 0), now), /^today at 11:00/);
});

test("the confetti changes through the year", () => {
  const on = (m, d) => {
    const date = new Date(2027, m - 1, d);
    return confettiFor(date, gameSeasonOf(date));
  };
  assert.deepEqual(on(1, 10), on(3, 5), "snowflakes in winter");
  assert.notDeepEqual(on(2, 10), on(1, 10), "hearts before Valentine's Day");
  assert.deepEqual(on(3, 17), on(3, 12), "shamrocks near St. Patrick's Day");
  assert.notDeepEqual(on(3, 17), on(3, 28), "then Easter");
  assert.equal(on(5, 10), null, "the look's own colors in spring");
  assert.ok(on(7, 4), "stars on July 4");
  assert.deepEqual(on(10, 15), on(9, 25), "leaves in the fall");
  assert.equal(on(12, 25).shapes.length, 4, "lights, stars and snowflakes at Christmas");
});
