import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const json = (path) => JSON.parse(readFileSync(new URL(`../../${path}`, import.meta.url), "utf8"));

const bible = {};
const verse = (book, chapter, number) => (bible[book] ??= json(`data/bsb/${book}.json`))[chapter]?.[number];

// "JHN.3.16", "JHN.3.16-18" or "COL.3.25-4:1"
function ends(link) {
  const [, book, chapter, from, toChapter, to] = link.match(/^(\w{3})\.(\d+)\.(\d+)(?:-(?:(\d+):)?(\d+))?$/);
  return [
    [book, chapter, from],
    [book, toChapter ?? chapter, to ?? from],
  ];
}

test("Every cross-reference names a real verse, and never its own", () => {
  const wrong = [];
  for (const file of readdirSync(new URL("../../data/xref", import.meta.url))) {
    const chapter = file.replace(".json", "");
    for (const [number, links] of Object.entries(json(`data/xref/${file}`))) {
      const here = `${chapter}.${number}`;
      if (links.length > 6 || new Set(links).size !== links.length) wrong.push(`${here}: list`);
      for (const link of links) {
        if (link === here || !ends(link).every((end) => verse(...end))) wrong.push(`${here}: ${link}`);
      }
    }
  }
  assert.deepEqual(wrong, []);
});
