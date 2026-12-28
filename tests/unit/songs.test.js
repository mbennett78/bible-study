// Songs and radio: every song points at a real passage and a video, and only old hymns show words.
import { test } from "node:test";
import assert from "node:assert/strict";
import { BOOK_BY_ID } from "../../js/core/books.js";
import { SONGS, STATIONS, TOPICS } from "../../js/content/songs.js";
import { WORDS } from "../../js/content/song-words.js";

test("every song has its own id, a note, a topic and a video", () => {
  const topics = new Set(TOPICS.map(([id]) => id));
  assert.equal(new Set(SONGS.map((s) => s.id)).size, SONGS.length);
  for (const s of SONGS) {
    assert.ok(s.title && s.note.length <= 170, s.id);
    assert.ok(s.topics.length && s.topics.every((t) => topics.has(t)), s.id);
    assert.ok(s.listen.length && s.listen.every(([code, who]) => /^[\w-]{11}$/.test(code) && who), s.id);
  }
  for (const [id] of TOPICS) assert.ok(SONGS.filter((s) => s.topics.includes(id)).length >= 3, id);
});

test("every song points at a real chapter", () => {
  for (const s of SONGS)
    for (const at of s.at) {
      const [book, chapter, verse] = at.split(".");
      assert.ok(BOOK_BY_ID[book] && chapter >= 1 && chapter <= BOOK_BY_ID[book].chapters, `${s.id} ${at}`);
      assert.ok(verse === undefined || verse >= 1, `${s.id} ${at}`);
    }
});

test("words are shown only for hymns printed before 1931", () => {
  assert.deepEqual(
    Object.keys(WORDS).sort(),
    SONGS.filter((s) => s.words)
      .map((s) => s.id)
      .sort(),
  );
  for (const s of SONGS.filter((s) => s.words)) assert.ok(s.year && s.year < 1931, s.id);
});

test("every radio station has a safe address", () => {
  for (const { name, plays, url } of STATIONS) assert.ok(name && plays && url.startsWith("https://"), name);
});
