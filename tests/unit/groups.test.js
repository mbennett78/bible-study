// The groups of chapters a study path stops after: every chapter is in one, and every written study has a place.
import assert from "node:assert/strict";
import test from "node:test";
import { PARTS, PART_ORDER } from "../../js/content/part-devotionals.js";
import { GROUP_ENDS, GROUP_STUDIES, groupAt } from "../../js/content/reading-groups.js";
import { BOOKS } from "../../js/core/books.js";
import { PATH_ORDER, pathChapters } from "../../js/core/paths.js";

test("the breaks in every book go up, and end with its last chapter", () => {
  for (const b of BOOKS) {
    const ends = GROUP_ENDS[b.id];
    assert.equal(ends.at(-1), b.chapters, b.name);
    assert.ok(
      ends.every((x, i) => !i || x > ends[i - 1]),
      b.name,
    );
  }
});

test("every chapter of every path is in a group with its neighbors, in one part", () => {
  for (const id of PATH_ORDER)
    for (const { book, chapter, stage } of pathChapters(id)) {
      const g = groupAt(id, book, chapter);
      assert.equal(g.stage, stage);
      assert.ok(g.chapters.includes(chapter));
      assert.equal(g.last - g.chapters[0] + 1, g.chapters.length, `${id} ${g.name}`);
    }
});

test("every written study comes after the group its passage is in, and nowhere else", () => {
  for (const id of PATH_ORDER) {
    const expected = {};
    for (const part of PART_ORDER[id]) {
      if (!PARTS[part].focus) continue;
      const [book, chapter] = PARTS[part].focus.at.split(".");
      const key = `${book}.${groupAt(id, book, Number(chapter)).last}`;
      assert.ok(!expected[key], `two studies after ${key}`);
      expected[key] = `part:${part}`;
    }
    assert.deepEqual(GROUP_STUDIES[id], expected, id);
  }
});
