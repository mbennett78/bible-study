// Quick check answers: the right one must not stand out just because it is the longest.
import { test } from "node:test";
import assert from "node:assert/strict";
import { BOOKS } from "../../js/core/books.js";

test("no right answer is far longer than every wrong one", async () => {
  const standsOut = [];
  for (const { id } of BOOKS) {
    const { default: chapters } = await import(`../../js/checks/${id.toLowerCase()}.js`);
    for (const [chapter, rows] of Object.entries(chapters)) {
      for (const row of rows) {
        // A plain string points to a question in the trivia bank
        if (typeof row === "string") continue;
        const [question, right, ...wrong] = row.slice(0, 5);
        const longestWrong = Math.max(...wrong.map((w) => w.length));
        if (right.length > 1.8 * longestWrong && right.length - longestWrong > 8)
          standsOut.push(`${id} ${chapter}: ${question}`);
      }
    }
  }
  assert.deepEqual(standsOut, []);
});
