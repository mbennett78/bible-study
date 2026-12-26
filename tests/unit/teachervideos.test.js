// The video library's list: every entry can be read, and points at a real chapter.
import { test } from "node:test";
import assert from "node:assert/strict";
import { BOOKS } from "../../js/core/books.js";
import { APOLOGETICS, LIBRARY, readVideos } from "../../js/content/teachers.js";
import { VIDEOS } from "../../js/content/teacher-videos.js";

const people = LIBRARY.flatMap((shelf) => shelf.people);

test("every teacher in the list of videos is on a shelf", () => {
  const ids = new Set(people.map((p) => p.id));
  assert.deepEqual(
    Object.keys(VIDEOS).filter((id) => !ids.has(id)),
    [],
  );
});

test("every video has a real chapter and a YouTube address", () => {
  const chapters = Object.fromEntries(BOOKS.map((b) => [b.id.toLowerCase(), b.chapters]));
  for (const [who, books] of Object.entries(VIDEOS))
    for (const [book, line] of Object.entries(books))
      for (const v of readVideos(line)) {
        const at = `${who} ${book} ${v.verses}`;
        assert.ok(v.from >= 1 && v.from <= v.to && v.to <= chapters[book], at);
        assert.match(v.code, /^[\w-]{11}$/, at);
      }
});

test("verses are read as the right chapters", () => {
  const [a, b, c, d] = readVideos("5:31-32 p2=x|4:21-5:1=x|all 1-11=x|3=x=A topic");
  assert.deepEqual([a.from, a.to, a.part], [5, 5, "2"]);
  assert.deepEqual([b.from, b.to], [4, 5]);
  assert.deepEqual([c.from, c.to, c.overview], [1, 11, true]);
  assert.deepEqual([d.from, d.to, d.topic], [3, 3, "A topic"]);
});

test("the apologetics classes each have a YouTube address and a topic", () => {
  for (const { name, videos } of APOLOGETICS) {
    assert.equal(new Set(videos.map(([code]) => code)).size, videos.length, name);
    for (const [code, topic] of videos) assert.ok(/^[\w-]{11}$/.test(code) && topic, name);
  }
});
