// Content integrity: every book, path, intro, daily verse and glossary entry is complete
// and points at real chapters and verses.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { BOOKS, BOOK_BY_ID, TOTAL_CHAPTERS } from "../../js/core/books.js";
import { PATHS, PATH_ORDER, pathChapters, checkPaths } from "../../js/core/paths.js";
import { INTROS } from "../../js/content/intros.js";
import { DAILY_VERSES, DEVOTIONS, dailyToday } from "../../js/content/daily.js";
import { GLOSSARY, glossFor } from "../../js/content/glossary.js";
import { NOTES, EVIDENCE } from "../../js/content/notes.js";
import { FULL_BOOKS, OLD_BOOKS, VERSE_NOTES, loadVerseNotes } from "../../js/content/verse-notes.js";

const verseExists = (book, chapter, verse) => {
  const f = new URL(`../../data/strongs/${book}.${chapter}.json`, import.meta.url);
  if (!existsSync(f)) return false;
  return JSON.parse(readFileSync(f, "utf8")).some((row) => row[5].includes(verse));
};

test("the Bible has 66 books and 1,189 chapters", () => {
  assert.equal(BOOKS.length, 66);
  assert.equal(TOTAL_CHAPTERS, 1189);
});

test("every study path covers every chapter exactly once", () => {
  assert.deepEqual(PATH_ORDER.slice().sort(), PATHS.map((p) => p.id).sort());
  for (const id of PATH_ORDER) {
    const list = pathChapters(id);
    assert.equal(list.length, TOTAL_CHAPTERS, id);
    assert.equal(new Set(list.map((c) => `${c.book}.${c.chapter}`)).size, TOTAL_CHAPTERS, id);
  }
  const problems = checkPaths();
  assert.ok(!problems || problems.length === 0 || problems === true, String(problems));
});

test("every book has a complete introduction", () => {
  for (const b of BOOKS) {
    const i = INTROS[b.id];
    assert.ok(i, `missing intro for ${b.id}`);
    for (const field of ["who", "when", "to", "setting", "about", "key"])
      assert.ok(i[field]?.trim(), `${b.id}.${field}`);
  }
  assert.equal(Object.keys(INTROS).length, 66);
});

test("every verse of the day is a real verse", () => {
  for (const [book, chapter, verse] of DAILY_VERSES) {
    assert.ok(BOOK_BY_ID[book], book);
    assert.ok(verseExists(book, chapter, verse), `${book} ${chapter}:${verse}`);
  }
});

test("today's readings are valid on every day of a leap year", () => {
  for (let d = new Date(2028, 0, 1); d.getFullYear() === 2028; d.setDate(d.getDate() + 1)) {
    const t = dailyToday(new Date(d));
    assert.ok(t.psalm >= 1 && t.psalm <= 150);
    assert.ok(t.proverb >= 1 && t.proverb <= 31);
    assert.ok(t.verse.book && t.devotion[0] && t.devotion[1]);
  }
  assert.equal(DEVOTIONS.length, 31);
});

test("glossary finds simple word forms", () => {
  assert.ok(glossFor("Baptized"));
  assert.equal(glossFor("sins").term, "sin");
  assert.equal(glossFor("covenants").term, "covenant");
  assert.equal(glossFor("Pharisees").term, "pharisees");
  assert.equal(glossFor("table"), null);
  for (const [k, v] of Object.entries(GLOSSARY)) {
    assert.equal(k, k.toLowerCase());
    assert.ok(v.length > 10, k);
  }
});

test("study notes use known evidence labels and sources", () => {
  for (const [key, n] of Object.entries(NOTES)) {
    const [book] = key.split(".");
    assert.ok(BOOK_BY_ID[book], key);
    const json = JSON.stringify(n);
    for (const m of json.matchAll(/"ev":"(\w+)"/g))
      assert.ok(EVIDENCE[m[1]], `${key}: unknown evidence label ${m[1]}`);
    // Every note cites sources that are listed, and every listed source can be looked up.
    for (const sec of n.sections)
      for (const it of sec.items)
        for (const id of it.src || []) assert.ok(n.sources[id], `${key}: missing source ${id}`);
    for (const s of Object.values(n.sources))
      assert.ok(
        (typeof s === "string" ? s : s.text).length > 10 &&
          (typeof s === "string" || /^https:\/\//.test(s.url)),
        key,
      );
  }
});

test("every one-chapter book is asked for by its whole verse range in the ESV", async () => {
  globalThis.localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };
  const { esvQuery } = await import("../../js/core/text.js");
  const { BOOKS } = await import("../../js/core/books.js");
  for (const b of BOOKS.filter((x) => x.chapters === 1)) assert.match(esvQuery(b.id, 1), /1:1-\d+$/, b.id);
  assert.equal(esvQuery("JHN", 3), "John 3");
  assert.equal(esvQuery("SNG", 2), "Song of Solomon 2");
});

test("every trivia question points at real chapters and has four different choices", async () => {
  const { TRIVIA } = await import("../../js/games/trivia-bank.js");
  const { BOOK_BY_ID } = await import("../../js/core/books.js");
  const ids = new Set();
  for (const q of TRIVIA) {
    assert.ok(!ids.has(q.id), `duplicate id ${q.id}`);
    ids.add(q.id);
    for (const r of q.refs) {
      const [b, c] = r.split(".");
      assert.ok(BOOK_BY_ID[b] && Number(c) >= 1 && Number(c) <= BOOK_BY_ID[b].chapters, `${q.id}: ${r}`);
    }
    assert.equal(new Set(q.choices).size, q.choices.length, `${q.id}: repeated choice`);
    assert.ok(q.a >= 0 && q.a < q.choices.length && q.why, q.id);
  }
});

test("study notes have no science tab and don't say which churches hold which view", () => {
  for (const [key, n] of Object.entries(NOTES)) {
    assert.ok(!n.sections.some((s) => s.id === "science"), `${key}: science section`);
    const views = JSON.stringify(n.sections.filter((s) => s.id === "views"));
    assert.doesNotMatch(
      views,
      /(?<!John the )Baptist|Church(es)? of Christ|Catholic|Methodist|Presbyterian|Lutheran|Pentecostal|Restoration Movement/,
      key,
    );
  }
});

test("the topic finder points at real chapters and finds stories by what they're about", async () => {
  const { TOPICS, STORIES, findTopics } = await import("../../js/content/topics.js");
  const { OUTLINES } = await import("../../js/content/outlines.js");
  const keys = [
    ...STORIES.map(([, r]) => r[0]),
    ...Object.values(TOPICS).flatMap((t) => t.refs.map((r) => r[0])),
  ];
  for (const k of keys) {
    const [b, c, v] = k.split(".");
    assert.ok(BOOK_BY_ID[b] && Number(c) <= BOOK_BY_ID[b].chapters && /^\d+(-\d+)?$/.test(v), k);
  }
  assert.equal(findTopics("the one about the lost sheep")[0].title, "The lost sheep");
  assert.ok(findTopics("baptism")[0].refs.length >= 10);
  for (const [b, list] of Object.entries(OUTLINES))
    for (const [r] of list) assert.ok(Number(r.split("-").pop()) <= BOOK_BY_ID[b].chapters, `${b} ${r}`);
});

test("debated and unknown audiences explain why, with at least two sources", async () => {
  const { AUDIENCE_NOTES, PATH_BY_ID } = await import("../../js/core/paths.js");
  const onPath = new Set(PATH_BY_ID.audience.stages.flatMap((st) => st.readings.map((r) => r.split(" ")[0])));
  for (const [b, a] of Object.entries(AUDIENCE_NOTES)) {
    assert.ok(
      onPath.has(b) && ["debated", "unknown"].includes(a.status) && a.text.length > 120 && a.src.length >= 2,
      b,
    );
  }
});

test("chapter notes load for every listed book, cite listed sources and are cached offline", async () => {
  const {
    CHAPTER_BOOKS,
    loadBookNotes,
    NOTES: ALL,
    EVIDENCE: EV,
  } = await import("../../js/content/notes.js");
  const { readFileSync, existsSync } = await import("node:fs");
  const sw = readFileSync(new URL("../../sw.js", import.meta.url), "utf8");
  for (const b of CHAPTER_BOOKS) {
    assert.ok(existsSync(new URL(`../../js/chapters/${b.toLowerCase()}.js`, import.meta.url)), b);
    assert.ok(sw.includes(`"${b.toLowerCase()}"`), `${b} is not in the offline list in sw.js`);
    const mod = await import(`../../js/chapters/${b.toLowerCase()}.js`);
    await loadBookNotes(b);
    for (const [ch, n] of Object.entries(mod.default)) {
      const key = `${b}.${ch}`;
      assert.ok(Number(ch) >= 1 && Number(ch) <= BOOK_BY_ID[b].chapters, key);
      assert.ok(ALL[key], `${key} did not load`);
      assert.ok(n.intro && n.intro.length > 60, `${key}: intro`);
      for (const sec of n.sections)
        for (const it of sec.items) {
          for (const id of it.src) assert.ok(n.sources[id], `${key}: missing source ${id}`);
          if (it.ev) assert.ok(EV[it.ev], `${key}: label ${it.ev}`);
          if (it.ref)
            assert.equal(
              Number(String(it.ref).split(":")[0]),
              Number(ch),
              `${key}: verse ${it.ref} is in another chapter`,
            );
        }
      for (const [k] of n.crossRefs || []) {
        const [rb, rc] = k.split(".");
        assert.ok(BOOK_BY_ID[rb] && Number(rc) <= BOOK_BY_ID[rb].chapters, `${key}: cross-reference ${k}`);
      }
      const views = JSON.stringify(n.sections.filter((s) => s.id === "views"));
      assert.doesNotMatch(
        views,
        /(?<!John the )Baptist|Church(es)? of Christ|Catholic|Methodist|Presbyterian|Lutheran|Pentecostal|Restoration Movement/,
        key,
      );
    }
  }
});

test("deeper notes add to the most-read chapters without repeating a verse note", async () => {
  const { loadBookNotes, NOTES: ALL } = await import("../../js/content/notes.js");
  for (const f of ["ot", "nt"]) {
    const { existsSync } = await import("node:fs");
    if (!existsSync(new URL(`../../js/chapters/deeper-${f}.js`, import.meta.url))) continue;
    const d = (await import(`../../js/chapters/deeper-${f}.js`)).default;
    for (const [key, x] of Object.entries(d.chapters)) {
      const [b] = key.split(".");
      for (const src of [
        ...(x.v || []).map((r) => r[4]),
        ...(x.bg || []).map((r) => r[3]),
        ...(x.w || []).map((r) => r[5]),
      ])
        for (const id of src || []) assert.ok(d.sources[id], `${key}: unknown source ${id}`);
      const book = (await import(`../../js/chapters/${b.toLowerCase()}.js`)).default;
      const usedHere = new Set(
        [...(x.v || []).map((r) => r[4]), ...(x.bg || []).map((r) => r[3]), ...(x.w || []).map((r) => r[5])]
          .flat()
          .filter(Boolean)
          .concat(
            x.v?.some((r) => !r[4]) || x.bg?.some((r) => !r[3]) || x.w?.some((r) => !r[5]) ? d.use : [],
          ),
      );
      for (const id of usedHere) {
        const text = d.sources[id];
        if (Object.values(book).some((c) => c.sources[id] && c.sources[id] !== text))
          assert.fail(`${key}: source key ${id} means a different book here than in ${b}`);
      }
      await loadBookNotes(b);
      const n = ALL[key];
      assert.ok(n && n.deeper, `${key} was not deepened`);
      const refs = n.sections.find((s) => s.id === "verses")?.items.map((i) => i.ref) || [];
      const nums = refs.map((r) => Number(String(r).split(":")[1]));
      assert.deepEqual(
        nums,
        [...nums].sort((a, c) => a - c),
        `${key}: verse notes out of order`,
      );
      for (const r of x.v || [])
        assert.equal(refs.filter((q) => q === r[0]).length, 1, `${key}: ${r[0]} is noted twice`);
    }
  }
});

// A note may end on a verse that the oldest copies leave out, such as Matthew 17:21.
// Chapters whose last verses the word data leaves out, with the verse the chapter really ends on.
const LONGER = { "3JN.1": 15, "JHN.7": 53, "MRK.16": 20, "ROM.16": 27, "2CO.13": 14 };
test("fuller notes cover every verse in order, stay short, and name the books they use", async () => {
  for (const b of FULL_BOOKS) await loadVerseNotes(b);
  const { readFileSync } = await import("node:fs");
  const saved = /inFolder\("js\/verses", \[([^\]]*)\]/.exec(
    readFileSync(new URL("../../sw.js", import.meta.url), "utf8"),
  )[1];
  assert.deepEqual(
    saved
      .match(/\w+/g)
      .map((b) => b.toUpperCase())
      .sort(),
    [...FULL_BOOKS].sort(),
    "the offline list of verse notes in sw.js",
  );
  assert.ok(VERSE_NOTES["ROM.8"]);
  for (const [key, notes] of Object.entries(VERSE_NOTES)) {
    const [book, chapter] = key.split(".");
    let next = 1;
    for (const n of notes) {
      assert.equal(n.v[0], next, `${key}: a gap before ${n.v[0]}`);
      assert.ok(
        n.v[1] >= n.v[0] &&
          (verseExists(book, Number(chapter), n.v[1]) ||
            verseExists(book, Number(chapter), n.v[1] + 1) ||
            n.v[1] <= LONGER[key]),
        `${key}:${n.v[1]}`,
      );
      assert.ok(n.head && n.text, `${key}:${n.v[0]}`);
      // "Most Christians understand this passage the same way" needs more than one person behind it
      if (n.agree)
        assert.ok(
          new Set([...(n.old || []).map(([k]) => k), ...(n.today || []).map((x) => x.who)]).size > 1,
          `${key}:${n.v[0]} agree`,
        );
      if (n.sides)
        assert.ok(
          n.sides.ask &&
            n.sides.share &&
            n.sides.differ &&
            !n.sides.differ.includes("?") && // says where they part, and doesn't ask
            n.sides.views.length > 1 &&
            n.sides.views.every((w) => w.say && w.why),
          `${key}:${n.v[0]} sides`,
        );
      // A book named behind a view has to be in the chapter's own list of sources, or the page can't open
      for (const k of (n.sides?.views || []).flatMap((w) => w.src || []))
        assert.ok(NOTES[key]?.sources[k], `${key}:${n.v[0]} source ${k}`);
      for (const [k, t] of [...(n.sides?.views || []).flatMap((w) => w.old), ...(n.old || [])])
        assert.ok(OLD_BOOKS[k] && t, `${key}:${n.v[0]} ${k}`);
      assert.ok(
        (n.old || []).length <= 3 &&
          (n.today || []).length <= 2 &&
          (n.sides?.views || []).every((w) => w.old.length <= 2 && (w.today || []).length <= 1),
        `${key}:${n.v[0]} has too many voices`,
      );
      for (const x of [...(n.today || []), ...(n.sides?.views || []).flatMap((w) => w.today || [])])
        assert.ok(x.who && x.say && x.url.startsWith("https://"), `${key}:${n.v[0]} today`);
      next = n.v[1] + 1;
    }
    assert.ok(
      LONGER[key] ? next === LONGER[key] + 1 : !verseExists(book, Number(chapter), next),
      `${key}: verse ${next} has no note`,
    );
  }
});

test("every chapter has Verse by verse, Scholars and views, and Background notes, so no study button opens empty", async () => {
  const { loadBookNotes, notesFor } = await import("../../js/content/notes.js");
  const { VERSE_NOTES } = await import("../../js/content/verse-notes.js");
  for (const b of BOOKS) {
    await loadBookNotes(b.id);
    for (let c = 1; c <= b.chapters; c++) {
      for (const id of ["verses", "history"])
        assert.ok(notesFor(b.id, c)?.sections.find((s) => s.id === id)?.items.length, `${b.id}.${c}: ${id}`);
      // Scholars and views: the chapter's own, a question in the verse notes, or what the writers there say.
      assert.ok(
        notesFor(b.id, c).sections.some((s) => s.id === "views") ||
          VERSE_NOTES[`${b.id}.${c}`].some((r) => r.sides || r.old?.length || r.today?.length),
        `${b.id}.${c}: views`,
      );
    }
  }
});

// Jesus' own words are quoted in the Gospel stories, and psalms and letters are told in their own words,
// all from the Berean Standard Bible.
const mayQuote = (chapter) => /^(MAT|MRK|LUK|JHN|PSA|ISA|PHP|1JN|JOB)\./.test(chapter);

test("the kids' one-scene stories are complete: a real chapter, every picture, short words", async () => {
  const { existsSync } = await import("node:fs");
  const { SHORT_STORIES } = await import("../../js/art/pages-short-stories.js");
  for (const [chapter, story] of Object.entries(SHORT_STORIES)) {
    const [book, number] = chapter.split(".");
    assert.ok(Number(number) >= 1 && Number(number) <= BOOK_BY_ID[book]?.chapters, chapter);
    assert.ok(
      story.caption.length > 40 && story.caption.length < 220,
      `${chapter}: ${story.caption.length} letters`,
    );
    assert.ok(!/["&<]/.test(story.caption), `${chapter}: only curly quotation marks`);
    assert.ok(mayQuote(chapter) || !/“/.test(story.caption), `${chapter}: the words are our own`);
    for (const [, file] of story.draw(chapter).matchAll(/src="([^"]+)"/g))
      assert.ok(existsSync(file), `${chapter}: ${file}`);
  }
});

test("the kids' full storybooks are complete: pages in verse order, every picture, short words", async () => {
  const { existsSync } = await import("node:fs");
  const { FULL_STORIES } = await import("../../js/art/pages-full-stories.js");
  const { SHORT_STORIES } = await import("../../js/art/pages-short-stories.js");
  const { WHOLE_PASSAGES } = await import("../../js/art/pages-whole-passages.js");
  const { PSALMS_AND_LETTERS } = await import("../../js/art/pages-psalms-and-letters.js");
  for (const [chapter, story] of Object.entries(FULL_STORIES)) {
    const whole = chapter in WHOLE_PASSAGES || chapter in PSALMS_AND_LETTERS; // in the Bible's own words, so a long verse has several pages
    const [book, number] = chapter.split(".");
    assert.ok(Number(number) >= 1 && Number(number) <= BOOK_BY_ID[book]?.chapters, chapter);
    assert.ok(!SHORT_STORIES[chapter], `${chapter}: told only once`);
    assert.ok(story.pages.length >= 3, `${chapter}: ${story.pages.length} pages`);
    story.pages.forEach(({ from, words }, i) => {
      const before = i ? story.pages[i - 1].from : 0;
      assert.ok(whole ? from >= before : from > before, `${chapter}: page ${i + 1} is in order`);
      assert.ok(
        words.length > (whole ? 10 : 30) && words.length < 220,
        `${chapter}: ${words.length} letters`,
      );
      assert.ok(!/["&<]/.test(words), `${chapter}: only curly quotation marks`);
      assert.ok(whole || mayQuote(chapter) || !/“/.test(words), `${chapter}: the words are our own`);
    });
    for (const [, file] of story.draw(chapter).matchAll(/src="([^"]+)"/g))
      assert.ok(existsSync(file), `${chapter}: ${file}`);
  }
});
