// Every devotional has all its parts, stays short, and cites its sources.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { BOOK_BY_ID } from "../../js/core/books.js";
import {
  DEVOTIONAL_BOOKS,
  DEVOTIONAL_CHAPTERS,
  devotionalFor,
  loadDevotionals,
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
        asks = [...rows.map((x) => x.ask), d.reflect];
      assert.equal(new Set(asks).size, asks.length, `${at}: the same question twice`);
      for (const ask of asks) {
        assert.ok(ask.includes("?"), `${at}: not a question: ${ask}`);
        assert.ok(words(ask) <= 40, `${at}: too long: ${ask}`);
      }
      assert.ok(d.title && /^\d+(-\d+)?$/.test(d.verse) && d.quote, `${at}: title, verse and quote`);
      assert.ok(words(d.read) <= 70, `${at}: the reading is too long`);
      for (const { blip } of rows)
        if (blip) {
          assert.ok(blip.from && /\d{4}/.test(blip.date), `${at}: a blip needs its source and date`);
          assert.ok(blip.url.startsWith("https://"), `${at}: a blip needs its link`);
          assert.ok(words(blip.text) <= 50, `${at}: too long: ${blip.text}`);
        }
      for (const m of d.more || [])
        assert.ok(m.who && m.what && m.url.startsWith("https://"), `${at}: a link is missing a part`);
    }
    assert.deepEqual(DEVOTIONAL_CHAPTERS[book], found, `${book}: its list of chapters`);
  }
});

test("a book without devotionals has none, and doesn't break", async () => {
  await loadDevotionals("OBA");
  assert.equal(devotionalFor("OBA", 1), null);
});
