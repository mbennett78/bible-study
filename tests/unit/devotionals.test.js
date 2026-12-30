// Every devotional has all its parts, stays short, and cites its sources.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { BOOK_BY_ID } from "../../js/core/books.js";
import { PATHS } from "../../js/core/paths.js";
import { PARTS, PART_ORDER } from "../../js/content/part-devotionals.js";
import {
  DEVOTIONAL_BOOKS,
  DEVOTIONAL_CHAPTERS,
  devotionalAt,
  devotionalFor,
  loadDevotionals,
  loadParts,
  partKey,
} from "../../js/content/devotionals.js";

const words = (t) => t.split(/\s+/).length;

test("the list of books matches the files", () => {
  const files = existsSync("js/devotionals")
    ? readdirSync("js/devotionals").map((f) => f.replace(".js", "").toUpperCase())
    : [];
  assert.deepEqual([...DEVOTIONAL_BOOKS].sort(), files.sort());
});

test("every devotional is complete, short and sourced", async () => {
  for (const book of DEVOTIONAL_BOOKS) {
    await loadDevotionals(book);
    const found = [];
    for (let ch = 1; ch <= BOOK_BY_ID[book].chapters; ch++) {
      const d = devotionalFor(book, ch),
        at = `${book} ${ch}`;
      if (!d) continue;
      found.push(ch);
      assert.equal(d.think.length, 2, `${at}: two thought questions`);
      assert.ok(d.extra.length <= 2, `${at}: at most two more`);
      const rows = [...d.think, ...d.extra],
        parts = d.parts || [],
        asks = [
          ...rows.map((x) => x.ask),
          d.reflect,
          ...parts.flatMap((p) => p.asks),
          ...(d.today ? [d.today.ask] : []),
        ];
      assert.equal(new Set(asks).size, asks.length, `${at}: the same question twice`);
      for (const ask of asks) {
        assert.ok(ask.includes("?"), `${at}: not a question: ${ask}`);
        assert.ok(words(ask) <= 40, `${at}: too long: ${ask}`);
      }
      assert.ok(d.title && /^\d+(-\d+)?$/.test(d.verse) && d.quote, `${at}: title, verse and quote`);
      assert.ok(words(d.read) <= 70, `${at}: the reading is too long`);
      // The fuller study: parts that follow the chapter in order, and life then and now with its sources.
      let last = 0;
      if (d.parts) assert.ok(parts.length >= 3 && parts.length <= 6, `${at}: three to six parts`);
      for (const p of parts) {
        const [from, to = from] = p.verses.split("-").map(Number);
        assert.ok(from > last && to >= from, `${at}: ${p.verses} is out of order`);
        last = to;
        assert.ok(
          p.title && p.quote && p.asks.length === 2,
          `${at}:${p.verses}: title, quote, two questions`,
        );
        assert.ok(words(p.read) <= 70, `${at}:${p.verses}: the reading is too long`);
      }
      if (d.today) {
        assert.ok(d.parts && d.today.title && words(d.today.read) <= 130, `${at}: then and now`);
        assert.ok(d.today.from.length, `${at}: then and now needs its sources`);
        for (const f of d.today.from) assert.ok(f.who && f.url.startsWith("https://"), `${at}: a source`);
      }
      for (const { blip } of [...rows, ...parts])
        if (blip) {
          assert.ok(blip.from && /\d{4}|BC/.test(blip.date), `${at}: a blip needs its source and date`);
          assert.ok(blip.url.startsWith("https://"), `${at}: a blip needs its link`);
          assert.ok(words(blip.text) <= 50, `${at}: too long: ${blip.text}`);
        }
      for (const m of d.more || [])
        assert.ok(m.who && m.what && m.url.startsWith("https://"), `${at}: a link is missing a part`);
    }
    assert.deepEqual(DEVOTIONAL_CHAPTERS[book], found, `${book}: its list of chapters`);
  }
});

// Every book has at least one now, so this uses a made-up book, and a chapter that is still without one.
test("a book or a chapter without a devotional has none, and doesn't break", async () => {
  await loadDevotionals("XYZ");
  assert.equal(devotionalFor("XYZ", 1), null);
  await loadDevotionals("LEV");
  const without = [...Array(BOOK_BY_ID.LEV.chapters).keys()]
    .map((i) => i + 1)
    .find((ch) => !DEVOTIONAL_CHAPTERS.LEV.includes(ch));
  if (without) assert.equal(devotionalFor("LEV", without), null);
});

test("every part of every study has a devotional, and none is left over", async () => {
  await loadParts();
  const used = new Set();
  for (const path of PATHS) {
    assert.equal(PART_ORDER[path.id].length, path.stages.length, `${path.id}: one for each part`);
    path.stages.forEach((stage, i) => {
      const key = partKey(path.id, i),
        d = devotionalAt(key),
        at = `${path.name}, ${stage.title}`;
      used.add(key.slice(5));
      assert.ok(d, `${at}: missing`);
      assert.equal(d.think.length, 2, `${at}: two thought questions`);
      for (const ask of [...d.think.map((x) => x.ask), d.reflect]) {
        assert.ok(ask.includes("?"), `${at}: not a question: ${ask}`);
        assert.ok(words(ask) <= 40, `${at}: too long: ${ask}`);
      }
      assert.ok(words(d.read) <= 70, `${at}: the reading is too long`);
      const [book, chapter] = d.at.split(".");
      assert.ok(Number(chapter) <= BOOK_BY_ID[book].chapters, `${at}: its verse has no chapter`);
    });
  }
  assert.deepEqual([...used].sort(), Object.keys(PARTS).sort());
});
