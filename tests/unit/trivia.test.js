// Quick checks: each round brings questions on the chapter that haven't been asked, plus one or
// two to look back on. When a chapter has no more, the round is empty and the app says so.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { planRound } from "../../js/games/trivia.js";
import { TRIVIA } from "../../js/games/trivia-bank.js";
import { BOOKS } from "../../js/core/books.js";
import { CHECK_BOOKS, CHECKS, loadChecks } from "../../js/games/checks.js";

const none = () => false;
const readBooks = new Set(["GEN", "JHN"]);
const isRead = (k) => readBooks.has(k.split(".")[0]);
const current = { book: "JOB", chapter: 2 };
await loadChecks("JOB");

test("asking for new questions never brings back the same ones", () => {
  let asked = [],
    rounds = 0;
  for (;;) {
    const { qs } = planRound({ current, isRead: none, asked });
    if (!qs.length) break;
    assert.ok(
      qs.every((q) => !asked.includes(q.id)),
      "a question came back",
    );
    asked = [...qs.map((q) => q.id), ...asked];
    rounds += 1;
  }
  assert.ok(rounds >= 2, `rounds on Job 2: ${rounds}`);
  assert.equal(asked.length, CHECKS["JOB.2"].length);
});

test("a round is mostly the chapter just read, with one or two to look back on", () => {
  const { qs } = planRound({ current, isRead });
  assert.ok(qs.length >= 2 && qs.length <= 5);
  const back = qs.filter((q) => !q.refs.includes("JOB.2"));
  assert.ok(back.length === 1 || back.length === 2);
  assert.ok(back.every((q) => q.refs.every(isRead)));
});

test("other chapters come from what's been read, or from earlier in the book", () => {
  const read = planRound({ current, isRead, mode: "others" }).qs;
  assert.ok(read.length && read.every((q) => q.refs.every(isRead)));
  const earlier = planRound({ current, isRead: none, mode: "others" }).qs;
  assert.ok(earlier.length && earlier.every((q) => q.refs[0] === "JOB.1"));
});

test("going over a chapter again starts with the ones asked longest ago", () => {
  const ids = CHECKS["JOB.2"].map((q) => q.id);
  const { qs } = planRound({ current, isRead: none, asked: ids, mode: "again" });
  assert.deepEqual(new Set(qs.map((q) => q.id)), new Set(ids.slice(-5)));
});

test("the right answer still matches after shuffling", () => {
  const all = [...TRIVIA, ...Object.values(CHECKS).flat()];
  for (const q of planRound({ current, isRead }).qs) {
    const orig = all.find((x) => x.id === q.id);
    assert.equal(q.choices[q.a], orig.choices[orig.a]);
  }
});

test("every finished book has at least six different questions on every chapter", async () => {
  assert.deepEqual(
    readdirSync(new URL("../../js/checks", import.meta.url))
      .map((f) => f.replace(".js", "").toUpperCase())
      .sort(),
    [...CHECK_BOOKS].sort(),
  );
  const ids = new Set();
  for (const id of CHECK_BOOKS) {
    await loadChecks(id);
    const book = BOOKS.find((b) => b.id === id);
    const raw = (await import(`../../js/checks/${id.toLowerCase()}.js`)).default;
    assert.deepEqual(
      Object.keys(raw).map(Number),
      Array.from({ length: book.chapters }, (_, i) => i + 1),
      id,
    );
    for (const [ch, rows] of Object.entries(raw)) {
      const at = `${id} ${ch}`;
      assert.ok(rows.length >= 6, `${at}: only ${rows.length}`);
      for (const r of rows)
        if (typeof r !== "string") {
          assert.ok(r.length === 6 || (r.length === 7 && /[.?!"]$/.test(r[6])), `${at}: ${r[0]}`);
          assert.match(r[5], /^\d+(-\d+)?(, \d+(-\d+)?)*(; see \d+:\d+)?$/, `${at}: ${r[0]}`);
        }
      for (const q of CHECKS[`${id}.${ch}`]) {
        assert.ok(q, `${at}: an id that isn't in the question bank`);
        assert.ok(!ids.has(q.id), `${at}: twice: ${q.q}`);
        ids.add(q.id);
        assert.deepEqual(q.refs, [`${id}.${ch}`], at);
        assert.equal(new Set(q.choices).size, 4, `${at}: repeated choice: ${q.q}`);
      }
    }
  }
});

test("every chapter ends its set with a question on what the whole chapter is about", async () => {
  await Promise.all([...CHECK_BOOKS].map(loadChecks));
  for (const [ref, questions] of Object.entries(CHECKS)) {
    const [book, ch] = ref.split(".");
    if (book === "PRO" && ch >= 10 && ch <= 29) continue; // short sayings: asks what one means
    assert.match(questions.at(-1).q, /^Which line best sums up /, ref);
  }
});

test("the finished books' files are not part of the app's first download", () => {
  assert.doesNotMatch(readFileSync(new URL("../../sw.js", import.meta.url), "utf8"), /js\/checks\//);
});
