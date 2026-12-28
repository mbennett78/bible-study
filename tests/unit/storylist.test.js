// The All stories list: every chapter with a story is in it once, with a name (js/art/art.js).
import test from "node:test";
import assert from "node:assert/strict";
import { storyList } from "../../js/art/art.js";
import { MOVING_STORIES } from "../../js/art/moving-stories.js";

test("every chapter with a story is in the list once, with a short name", () => {
  const listed = [];
  for (const { id, stories } of storyList())
    for (const { from, to, title } of stories) {
      assert.ok(title && title.length <= 40, `${id} ${from} needs a short name: ${title}`);
      for (let chapter = from; chapter <= to; chapter++) listed.push(`${id}.${chapter}`);
    }
  assert.equal(new Set(listed).size, listed.length);
  const missing = Object.keys(MOVING_STORIES).filter(
    (key) => /^\w{3}\.\d+$/.test(key) && !listed.includes(key),
  );
  assert.deepEqual(missing, []);
});
