// Every devotional has all its parts, stays short, and cites its sources.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { BOOK_BY_ID } from "../../js/core/books.js";
import { DEVOTIONAL_BOOKS, devotionalFor, loadDevotionals } from "../../js/content/devotionals.js";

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
    let found = 0;
    for (let ch = 1; ch <= BOOK_BY_ID[book].chapters; ch++) {
      const d = devotionalFor(book, ch),
        at = `${book} ${ch}`;
      if (!d) continue;
      found++;
      assert.ok(d.think.length >= 1 && d.think.length <= 4, `${at}: 1 to 4 thought questions`);
      assert.ok(d.reflect.length >= 1 && d.reflect.length <= 2, `${at}: 1 or 2 to reflect on`);
      const asks = [...d.think.map((x) => x.ask), ...d.reflect];
      assert.equal(new Set(asks).size, asks.length, `${at}: the same question twice`);
      for (const ask of asks) {
        assert.ok(ask.includes("?"), `${at}: not a question: ${ask}`);
        assert.ok(words(ask) <= 50, `${at}: too long: ${ask}`);
      }
      assert.ok(d.title && /^\d+(-\d+)?$/.test(d.verse) && d.quote, `${at}: title, verse and quote`);
      assert.ok(words(d.read) <= 80, `${at}: the reading is too long`);
      for (const { fact } of d.think)
        if (fact)
          assert.ok(
            fact.text && fact.from && fact.url.startsWith("https://"),
            `${at}: a fact needs its source`,
          );
      for (const m of d.more)
        assert.ok(m.who && m.what && m.url.startsWith("https://"), `${at}: a link is missing a part`);
    }
    assert.ok(found, `${book}: its file has no chapters`);
  }
});

test("a book without devotionals has none, and doesn't break", async () => {
  await loadDevotionals("OBA");
  assert.equal(devotionalFor("OBA", 1), null);
});
