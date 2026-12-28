// Videos for kids: every one has a real video code, a name, and chapters that exist, in Bible order.
import { test } from "node:test";
import assert from "node:assert/strict";
import { BOOKS, BOOK_BY_ID } from "../../js/core/books.js";
import { KIDS_VIDEOS } from "../../js/content/kids-videos.js";

const all = KIDS_VIDEOS.flatMap(({ videos }) => videos);

test("every video has its own code, a name and a length", () => {
  assert.equal(new Set(all.map(([code]) => code)).size, all.length);
  for (const [code, title, , minutes] of all)
    assert.ok(/^[\w-]{11}$/.test(code) && title && minutes >= 1, title);
});

test("every video is on chapters that are in the Bible", () => {
  for (const [, title, at] of all)
    for (const part of at.split(",")) {
      const [, book, from, to = from] = part.match(/^(\w{3})\.(\d+)(?:-(\d+))?$/) || [];
      assert.ok(BOOK_BY_ID[book], `${title}: ${at}`);
      assert.ok(+from >= 1 && +from <= +to && +to <= BOOK_BY_ID[book].chapters, `${title}: ${at}`);
    }
});

test("makers are A to Z, and their videos are in Bible order", () => {
  const names = KIDS_VIDEOS.map(({ name }) => name);
  assert.deepEqual(names, [...names].sort());
  const place = (at) => BOOKS.findIndex(({ id }) => id === at.slice(0, 3)) * 1000 + parseInt(at.slice(4), 10);
  for (const { name, videos } of KIDS_VIDEOS) {
    const places = videos.map(([, , at]) => place(at));
    assert.deepEqual(
      places,
      [...places].sort((a, b) => a - b),
      name,
    );
  }
});
