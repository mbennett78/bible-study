import { test } from "node:test";
import assert from "node:assert/strict";
import { NEWS, recentNews } from "../../js/content/whatsnew.js";

test("Settings lists the update notes from the last 30 days only", () => {
  const top = new Date(`${NEWS[0].id}T12:00:00`);
  assert.ok(recentNews(top).includes(NEWS[0]));
  const later = new Date(top);
  later.setDate(later.getDate() + 31);
  assert.equal(recentNews(later).length, 0);
});
