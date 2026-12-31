// What a missed Quick check question shows: the right verse, never a guess.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CHECK_BOOKS, CHECKS, loadChecks } from "../../js/games/checks.js";
import { chapterDescribedBy, clearUpLine, passageOf, wordsToShow } from "../../js/games/missed.js";

test("a question's passage and its extra words are read from its explanation", () => {
  const q = { why: "Genesis 2:7. God breathed life into him." };
  assert.deepEqual(passageOf(q), { book: "GEN", chapter: 2, verses: [7], name: "Genesis 2:7" });
  assert.equal(clearUpLine(q), "God breathed life into him.");
  assert.deepEqual(passageOf({ why: "Exodus 21:15, 17" }).verses, [15, 17]);
  assert.deepEqual(passageOf({ why: "Song of Solomon 2:1–3" }).verses, [1, 2, 3]);
  assert.equal(passageOf({ why: "Psalm 90 heading" }), null);
  for (const why of ["Job 33:1; see 32:6", "Matthew 5-7.", "Psalm 90 heading"])
    assert.equal(clearUpLine({ why }), "", why);
});

test("a long passage is cut down to the verse closest to the answer", () => {
  const long = "word ".repeat(60);
  const place = { verses: [1, 2, 3], name: "Ruth 1:1-3" };
  const shown = wordsToShow(place, { 1: long, 2: `${long} Bethlehem`, 3: long }, "To Bethlehem");
  assert.equal(shown.name, "Ruth 1:2");
  assert.equal(wordsToShow(place, null, "x"), null);
});

test("every verse a Quick check question names is really in the Berean Standard Bible", async () => {
  await Promise.all([...CHECK_BOOKS].map(loadChecks));
  const bible = {};
  for (const [ref, set] of Object.entries(CHECKS))
    for (const q of set) {
      const place = passageOf(q);
      if (!place) continue;
      bible[place.book] ??= JSON.parse(
        readFileSync(new URL(`../../data/bsb/${place.book}.json`, import.meta.url), "utf8"),
      );
      assert.ok(wordsToShow(place, bible[place.book][place.chapter], q.choices[q.a]), `${ref}: ${q.why}`);
    }
  assert.equal(chapterDescribedBy("Cain is angry and kills his brother Abel", "GEN.1"), "Genesis 4");
});
