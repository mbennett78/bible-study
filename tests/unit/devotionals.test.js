// Every devotional has all its parts, stays short, and cites its sources.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { BOOK_BY_ID } from "../../js/core/books.js";
import { PATHS, pathChapters } from "../../js/core/paths.js";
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
import { checkGuide } from "./guide.js";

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
      const steps = d.parts || [];
      const asks = [
        ...d.think.map((x) => x.ask),
        d.reflect,
        ...steps.flatMap((p) => p.asks),
        ...(d.focus?.asks || []).map(([, ask]) => ask),
        ...(d.today ? [d.today.ask] : []),
      ];
      assert.equal(new Set(asks).size, asks.length, `${at}: the same question twice`);
      for (const ask of asks) {
        assert.ok(ask.includes("?"), `${at}: not a question: ${ask}`);
        assert.ok(words(ask) <= 40, `${at}: too long: ${ask}`);
      }
      assert.ok(words(d.read) <= 70, `${at}: the reading is too long`);
      // The fuller study: passages from this part of the path, the world back then, life now, and living it.
      const here = new Set(
        pathChapters(path.id)
          .filter((c) => c.stage === i)
          .map((c) => `${c.book}.${c.chapter}`),
      );
      for (const p of steps) {
        assert.ok(here.has(p.at), `${at}: ${p.at} isn't in this part`);
        assert.ok(/^\d+-\d+$/.test(p.verses) && p.title && p.quote, `${at}: ${p.at}: verses, title, quote`);
        assert.equal(p.asks.length, 2, `${at}: ${p.at}: two questions`);
        assert.ok(words(p.read) <= 70, `${at}: ${p.at}: the reading is too long`);
      }
      // That path's own focus, such as "Inside the scene": one passage and three or four questions.
      if (d.focus) {
        const f = d.focus;
        assert.ok(
          here.has(f.at) && f.heading && f.title && f.quote && /^\d+-\d+$/.test(f.verses),
          `${at}: focus`,
        );
        if (f.connect) checkGuide(f, at);
        else {
          assert.ok(f.asks.length >= 3 && f.asks.length <= 4, `${at}: focus: three or four questions`);
          assert.ok(words(f.read) <= 80, `${at}: focus: the reading is too long`);
          assert.ok(f.live.try && f.live.pray, `${at}: focus: one thing to try, one to pray`);
          if (f.outside) {
            assert.ok(
              f.outside.before <= f.asks.length && f.outside.title,
              `${at}: focus: which question it is for`,
            );
            assert.ok(
              words(f.outside.read) <= 70 && f.outside.from.length,
              `${at}: focus: short, with its source`,
            );
            if (f.outside.more)
              assert.ok(
                words(f.outside.more) <= 85 && f.outside.by && words(f.outside.by) <= 25,
                `${at}: focus: more from the source, and who they are`,
              );
            for (const x of f.outside.from)
              assert.ok(x.who && x.url.startsWith("https://"), `${at}: focus: a source`);
          }
        }
      }
      if (d.parts) {
        assert.ok(steps.length >= 3 && steps.length <= 4, `${at}: three or four passages`);
        assert.ok(d.live.try && d.live.pray, `${at}: one thing to try, one to pray`);
        for (const x of [d.then, d.today]) {
          assert.ok(x.title && words(x.read) <= 130, `${at}: too long: ${x.title}`);
          assert.ok(x.from.length, `${at}: needs its sources: ${x.title}`);
          for (const f of x.from) assert.ok(f.who && f.url.startsWith("https://"), `${at}: a source`);
        }
      }
      const [book, chapter] = d.at.split(".");
      assert.ok(Number(chapter) <= BOOK_BY_ID[book].chapters, `${at}: its verse has no chapter`);
    });
  }
  assert.deepEqual([...used].sort(), Object.keys(PARTS).sort());
});

// Words without the marks around them, so a quote may end early or start with a small letter.
const plain = (t) =>
  t
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

test("every quote is word for word what the app's own Berean Bible says", async () => {
  for (const book of DEVOTIONAL_BOOKS) {
    const bible = JSON.parse(readFileSync(`data/bsb/${book}.json`, "utf8"));
    await loadDevotionals(book);
    for (const ch of DEVOTIONAL_CHAPTERS[book]) {
      const d = devotionalFor(book, ch);
      for (const [verses, quote] of [
        [d.verse, d.quote],
        ...(d.parts || []).map((p) => [p.verses, p.quote]),
      ]) {
        const [from, to = from] = verses.split("-").map(Number);
        const said = Object.entries(bible[ch]).filter(([v]) => Number(v) >= from && Number(v) <= to);
        const text = plain(said.map(([, words]) => words).join(" "));
        assert.ok(` ${text} `.includes(` ${plain(quote)} `), `${book} ${ch}:${verses}: “${quote}”`);
      }
    }
  }
});
