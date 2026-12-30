// A phone keeps a picture in memory for every part of a story's page that moves. Too many of them the
// size of the whole scene can freeze it, so small things (a drop of water) must have small ones.
import assert from "node:assert/strict";
import test from "node:test";

globalThis.document ??= { documentElement: { dataset: {} }, querySelector() {} };
const { storyBooks, storyChapter } = await import("../../js/art/story-books.js");
const { space } = await import("../../js/art/picture-book.js");

const MOST = 20; // whole scenes on one page

test("no page of a story is too heavy for a phone", () => {
  const heavy = [];
  for (const key of new Set(storyBooks().flatMap(({ pages }) => pages.map((page) => page.key)))) {
    const pages = storyChapter(key)
      .svg.split(/(?=<div class="pb-page)/)
      .slice(1);
    pages.forEach((page, i) => {
      const scenes = [...page.matchAll(/class="pb-part [^"]*" style="([^"]*)"/g)].reduce((sum, [, style]) => {
        const [wide, high] = ["width", "height"].map((side) =>
          Number(style.match(new RegExp(`${side}:([\\d.]+)%`))?.[1] ?? 100),
        );
        return sum + (wide * high) / 10000;
      }, 0);
      if (scenes > MOST) heavy.push(`${key} page ${i + 1}: ${scenes.toFixed(1)}`);
    });
  }
  assert.deepEqual(heavy, []);
});

test("the space a drawing needs is read from its shapes", () => {
  assert.deepEqual(space('<circle cx="50" cy="60" r="5"/>'), [44, 54, 12, 12]);
  assert.deepEqual(space('<path d="M10 20 l 30 0 v 10" stroke-width="2"/>'), [8, 18, 34, 14]);
  assert.deepEqual(space('<image href="img/kids/x.webp"/>'), [0, 0, 360, 200]); // can't be read: the whole scene
});
