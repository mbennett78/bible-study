// Bible Spin rules: every wedge of the wheel has questions, jewels take two right answers,
// solo ends at three misses, coins reward speed, and Buddy plays fair (beatable, not perfect).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CATEGORIES,
  NEED_PER_JEWEL,
  HEARTS,
  MAX_ROUNDS,
  BUDDY_LEVELS,
  LAMP_FULL,
  STREAK_REWARDS,
  BONUS_EVERY,
  questionsFor,
  pickQuestion,
  coinsFor,
  buddyTurn,
  newPlayer,
  answer,
  jewelCount,
  leader,
  missingJewels,
  bonusDue,
} from "../../js/games/quest.js";

test("every wedge of the wheel has plenty of questions, each with one right answer", () => {
  for (const c of CATEGORIES) {
    const qs = questionsFor(c.id);
    assert.ok(qs.length >= 15, `${c.name} has only ${qs.length}`);
    for (const q of qs) assert.ok(q.choices[q.a] !== undefined, q.id);
  }
});

test("questions don't repeat until the wedge's questions are used up", () => {
  const all = questionsFor("people"),
    seen = all.slice(1).map((q) => q.id);
  assert.equal(pickQuestion("people", seen).id, all[0].id);
  assert.ok(
    pickQuestion(
      "people",
      all.map((q) => q.id),
    ),
  );
});

test("a jewel takes two right answers in its wedge, and every jewel wins", () => {
  const game = { mode: "family", players: [] },
    p = newPlayer("Anna");
  let r = answer(game, p, "people", true, 10);
  assert.equal(r.jewel, false);
  r = answer(game, p, "people", true, 10);
  assert.equal(r.jewel, true);
  assert.equal(NEED_PER_JEWEL, 2);
  assert.equal(p.coins, 45); // 10 + 10 + 25 for the jewel
  for (const c of CATEGORIES.slice(1)) {
    answer(game, p, c.id, true);
    r = answer(game, p, c.id, true);
  }
  assert.equal(jewelCount(p), CATEGORIES.length);
  assert.equal(r.won, true);
  assert.equal(r.over, true);
});

test("solo: three misses end the game; a family game always ends", () => {
  const solo = { mode: "solo" },
    p = newPlayer("Me");
  let r;
  for (let i = 0; i < HEARTS; i++) r = answer(solo, p, "books", false);
  assert.equal(r.out, true);
  const fam = { mode: "family" },
    a = newPlayer("A");
  for (let i = 0; i < MAX_ROUNDS; i++) r = answer(fam, a, "books", false);
  assert.equal(r.over, true);
});

test("coins: more for answering quickly and for a streak", () => {
  assert.equal(coinsFor(20000, 20000, 1), 20);
  assert.equal(coinsFor(0, 20000, 1), 10);
  assert.ok(coinsFor(10000, 20000, 5) > coinsFor(10000, 20000, 1));
});

test("Buddy plays fair: about his level's share right, and he takes time to think", () => {
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const [id, , p] of BUDDY_LEVELS) {
    let right = 0;
    for (let i = 0; i < 4000; i++) {
      const t = buddyTurn(id, rand);
      if (t.right) right++;
      assert.ok(t.ms >= 2500 && t.ms <= 9000);
    }
    assert.ok(Math.abs(right / 4000 - p) < 0.04, `${id}: ${right / 4000}`);
    assert.ok(p < 0.85, "Buddy is never close to perfect");
  }
});

test("the leader has the most jewels, then the most right answers", () => {
  const a = newPlayer("A"),
    b = newPlayer("B");
  a.jewels = { people: true };
  b.jewels = { people: true, places: true };
  assert.equal(leader([a, b]).name, "B");
  b.jewels = { people: true };
  a.right = 5;
  b.right = 3;
  assert.equal(leader([a, b]).name, "A");
});

test("the lamp: three right answers fill it, and a jewel try wins the jewel in one", () => {
  const game = { mode: "solo" },
    p = newPlayer("Me");
  answer(game, p, "people", true);
  answer(game, p, "places", false);
  answer(game, p, "arts", true);
  assert.equal(p.lamp, 2, "a wrong answer doesn't drain the lamp");
  answer(game, p, "books", true);
  assert.equal(p.lamp, LAMP_FULL);
  answer(game, p, "books", true);
  assert.equal(p.lamp, LAMP_FULL, "the lamp never overfills");
  const r = answer(game, p, "history", true, 0, { jewelTry: true });
  assert.equal(r.jewel, true);
  assert.equal(p.jewels.history, true);
  assert.equal(p.lamp, 0);
  assert.ok(!missingJewels(p).some((c) => c.id === "history"));
  p.lamp = LAMP_FULL;
  const miss = answer(game, p, "stem", false, 0, { jewelTry: true });
  assert.equal(miss.jewel, false);
  assert.equal(p.lamp, 0, "a missed jewel try empties the lamp");
});

test("streaks of 3, 5 and 10 earn bonus coins once each", () => {
  const game = { mode: "family" },
    p = newPlayer("A");
  const got = [];
  for (let i = 0; i < 10; i++) {
    const r = answer(game, p, CATEGORIES[i % CATEGORIES.length].id, true);
    if (r.streak) got.push([p.streak, r.streak.coins]);
  }
  assert.deepEqual(
    got,
    STREAK_REWARDS.map(([n, , c]) => [n, c]),
  );
});

test("a bonus round comes after every sixth question, for people only", () => {
  const game = { mode: "buddy" },
    me = newPlayer("Me"),
    bud = newPlayer("Buddy", "buddy");
  for (let i = 0; i < BONUS_EVERY; i++) {
    answer(game, me, "people", i % 2 === 0);
    answer(game, bud, "people", true);
  }
  assert.equal(bonusDue(me), true);
  assert.equal(bonusDue(bud), false);
  answer(game, me, "people", true);
  assert.equal(bonusDue(me), false);
});

test("finish-the-verse questions go to Books & Verses in Bible Spin", async () => {
  const { categoryOf } = await import("../../js/games/quest.js");
  assert.equal(
    categoryOf({ q: '"With the Lord one day is like a ___ years."', choices: ["Thousand", "Hundred"], a: 0 })
      .id,
    "books",
  );
  assert.equal(
    categoryOf({ q: "Which angel told Mary she would have a son?", choices: ["Gabriel", "Michael"], a: 0 })
      .id,
    "stories",
  );
});

test("no question appears twice in the bank", async () => {
  const { TRIVIA } = await import("../../js/games/trivia-bank.js");
  assert.equal(new Set(TRIVIA.map((q) => q.q)).size, TRIVIA.length);
});

test("levels, daily missions, the chest and reported questions", async () => {
  const {
    levelOf,
    missionsFor,
    chestCoins,
    MISSIONS,
    pickQuestion: pick,
    questionsFor: qf,
  } = await import("../../js/games/quest.js");
  assert.deepEqual([levelOf(0).n, levelOf(9).n, levelOf(10).n, levelOf(30).n], [1, 1, 2, 3]);
  const L = levelOf(12);
  assert.equal(L.into, 2);
  assert.equal(L.need, 20);
  assert.equal(levelOf(9999).title, "Wise elder");
  const a = missionsFor("2026-12-01"),
    b = missionsFor("2026-12-01");
  assert.deepEqual(a, b);
  assert.equal(new Set(a.map((m) => m.id)).size, 3);
  assert.ok(a.every((m) => MISSIONS.some((x) => x.id === m.id) && m.have === 0));
  assert.notDeepEqual(
    missionsFor("2026-12-02").map((m) => m.id),
    missionsFor("2026-12-05").map((m) => m.id),
  );
  assert.equal(
    chestCoins(1, () => 0),
    30,
  );
  assert.equal(
    chestCoins(30, () => 0.99),
    120,
  );
  const all = qf("people"),
    skip = all.slice(0, all.length - 1).map((q) => q.id);
  assert.equal(pick("people", [], () => 0, skip).id, all.at(-1).id);
});

test("family duels: fair questions, points and who won", async () => {
  const {
    roundQuestions,
    duelPoints,
    duelView,
    DUEL_QS,
    categoryOf: cat,
  } = await import("../../js/games/quest.js");
  const { TRIVIA } = await import("../../js/games/trivia-bank.js");
  let s = 1;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const ids = roundQuestions("medium", { rand });
  assert.equal(ids.length, DUEL_QS);
  assert.equal(new Set(ids).size, DUEL_QS);
  const cats = new Set(ids.map((id) => cat(TRIVIA.find((q) => q.id === id)).id));
  assert.ok(cats.size >= 6, "from all over the Bible");
  assert.ok(
    !roundQuestions("medium", { rand, reported: [ids[0]] }).includes(ids[0]),
    "a reported question is left out",
  );
  assert.equal(duelPoints(false, 9000, 20000), 0);
  assert.equal(duelPoints(true, 20000, 20000), 20);
  assert.equal(duelPoints(true, 0, 20000), 10);
  const d = {
    id: "x",
    from_id: "a",
    to_id: "b",
    from_name: "Dad",
    to_name: "Mary",
    from_score: 120,
    from_marks: "1111110000",
    to_score: null,
  };
  assert.equal(duelView(d, "b").state, "play");
  assert.equal(duelView(d, "a").state, "waiting");
  assert.equal(duelView(d, "b").them, "Dad");
  const done = { ...d, to_score: 125, to_marks: "1111110000" };
  assert.equal(duelView(done, "b").result, "win");
  assert.equal(duelView(done, "a").result, "lose");
  assert.equal(duelView(done, "a").myRight, 6);
  assert.equal(duelView({ ...done, to_score: 120 }, "a").result, "tie");
  const slow = { ...done, from_score: 78, from_marks: "1111111000" };
  assert.equal(duelView(slow, "a").result, "win", "more right beats quicker");
});
