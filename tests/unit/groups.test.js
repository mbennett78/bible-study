// The groups of chapters a study path stops after: every chapter is in one, and every written study has a place.
import assert from "node:assert/strict";
import test from "node:test";
import { DEVOTIONAL_CHAPTERS } from "../../js/content/devotionals.js";
import { CLOSER } from "../../js/content/closer-looks.js";
import { GROUP_SCENES } from "../../js/content/group-scenes.js";
import { GROUP_VOICES } from "../../js/content/group-voices.js";
import { PARTS, PART_ORDER } from "../../js/content/part-devotionals.js";
import { GROUP_ENDS, GROUP_STUDIES, groupAt, hasCloserLook } from "../../js/content/reading-groups.js";
import { BOOKS } from "../../js/core/books.js";
import { PATH_ORDER, pathChapters } from "../../js/core/paths.js";
import { checkGuide } from "./guide.js";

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
      const most = g.name === "Numbers 31–36" ? 6 : 5; // mostly lists
      assert.ok(g.chapters.length <= most, `${id} ${g.name} is a long way to read before the questions`);
      if (g.chapters.length > 2)
        assert.ok(
          g.study || g.chapters.some((c) => DEVOTIONAL_CHAPTERS[book]?.includes(c)),
          `${id} ${g.name} has no questions`,
        );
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

test("every outside voice ends a group without a study, is short, and names a linked, dated source", () => {
  const words = (text) => text.split(/\s+/).length;
  for (const [id, voices] of Object.entries(GROUP_VOICES))
    for (const [key, { at = key, outside, asks, live, guide }] of Object.entries(voices)) {
      const [book, last] = key.split("."),
        group = groupAt(id, book, Number(last)),
        name = `${id} ${key}`;
      assert.equal(group.last, Number(last), `${name} isn't the end of a group`);
      assert.equal(group.study, "", `${name} already has a study`);
      // Its answers open from "My answers in this study", so they need a chapter that has a devotional.
      const kept = Number(at.split(".")[1]);
      assert.ok(group.chapters.includes(kept) && DEVOTIONAL_CHAPTERS[book].includes(kept), `${name}: ${at}`);
      if (guide) {
        checkGuide(guide, name);
        const [gb, gc] = guide.at.split(".");
        assert.ok(gb === book && group.chapters.includes(Number(gc)), `${name}: its passage is in the group`);
        continue;
      }
      const own = group.chapters.filter((c) => DEVOTIONAL_CHAPTERS[book].includes(c)).length,
        count = Math.min(4, own * 2) > own ? Math.min(4, own * 2) : own;
      assert.ok(
        count + asks.length >= 3 && count + asks.length <= 8,
        `${name}: ${count + asks.length} questions`,
      );
      assert.ok(outside.title && live && asks.every(([about, ask]) => about && ask), name);
      assert.ok(words(outside.read) <= 70, `${name}: read is ${words(outside.read)} words`);
      assert.ok(words(outside.more) <= 85, `${name}: more is ${words(outside.more)} words`);
      assert.ok(words(outside.by || "") <= 25, `${name}: by`);
      for (const { who, url } of outside.from)
        assert.ok(/\d{4}/.test(who) && url.startsWith("https://"), `${name}: source`);
      for (const [, ask] of asks) assert.ok(words(ask) <= 45, `${name}: ${ask}`);
    }
});

test("every short devotional is listed, and is a whole study about a passage in its own chapter", () => {
  for (const [id, chapters] of Object.entries(CLOSER))
    for (const [ref, looks] of Object.entries(chapters)) {
      const [book, chapter] = ref.split("."),
        { last } = groupAt(id, book, Number(chapter)),
        voice = GROUP_VOICES[id]?.[`${book}.${last}`];
      assert.ok(hasCloserLook(id, ref), `${id} ${ref} isn't in CLOSER_LOOKS`);
      assert.ok(DEVOTIONAL_CHAPTERS[book].includes(Number(chapter)), `${id} ${ref}: nowhere to keep answers`);
      assert.equal(new Set(looks.map((x) => x.id)).size, looks.length, `${id} ${ref}: an id used twice`);
      for (const look of looks) {
        assert.ok(look.id && look.name && look.at === ref, `${id} ${ref}: its id, name and chapter`);
        checkGuide(look, `${id} ${ref} ${look.id}`);
      }
      // The same words asked twice would share one answer.
      const asks = [...looks.flatMap((x) => x.asks), ...(voice?.guide?.asks || voice?.asks || [])].map(
        (x) => x[1],
      );
      assert.equal(new Set(asks).size, asks.length, `${id} ${ref}: asked twice`);
    }
});

test("every scene and story belongs to a group, is short, and a story names a linked, dated source", () => {
  const words = (text) => text.split(/\s+/).length;
  for (const [key, { scene, story }] of Object.entries(GROUP_SCENES)) {
    const [book, last] = key.split(".");
    assert.equal(
      groupAt("general", book, Number(last)).last,
      Number(last),
      `${key} isn't the end of a group`,
    );
    assert.ok(words(scene) <= 65, `${key}: scene is ${words(scene)} words`);
    if (!story) continue;
    assert.ok(story.kind && story.title && story.talk, key);
    assert.ok(words(story.read) <= 75, `${key}: read is ${words(story.read)} words`);
    assert.ok(words(story.more) <= 105, `${key}: more is ${words(story.more)} words`);
    for (const { who, url } of story.from)
      assert.ok(/\d{4}/.test(who) && url.startsWith("https://"), `${key}: source`);
  }
});
