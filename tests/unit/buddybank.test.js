// Buddy's saved answers, for when the AI helper can't be reached.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { bankAnswer, careFirst, freshStart } from "../../js/buddy/buddybank.js";
import { COMMON_QUESTIONS } from "../../js/buddy/common-questions.js";
import { loadBookNotes, notesFor } from "../../js/content/notes.js";
import { BOOK_BY_ID } from "../../js/core/books.js";

const places = JSON.parse(readFileSync("data/places.json", "utf8")).places;
const ask = (q, { refs = [], here = { book: "GEN", chapter: 1 } } = {}) =>
  bankAnswer(q, {
    here,
    refs,
    notesFor: async (book, chapter) => {
      await loadBookNotes(book);
      return notesFor(book, chapter);
    },
    loadPlaces: async () => places,
  });

test("the fresh start is the 1st of next month, in the same time zone as the limit", () => {
  assert.equal(freshStart(new Date("2026-12-27T20:00:00Z")), "January 1");
  assert.equal(freshStart(new Date("2027-01-31T23:59:00Z")), "February 1");
  assert.equal(freshStart(new Date("2027-02-01T00:00:00Z")), "March 1");
});

test("every common question finds its own answer, and its passages exist", async () => {
  for (const [ways, answer, refs] of COMMON_QUESTIONS) {
    for (const way of ways) assert.equal((await ask(`${way}?`))?.say, answer, way);
    for (const key of refs || []) {
      const [book, chapter, verses] = key.split(".");
      assert.ok(BOOK_BY_ID[book]?.chapters >= Number(chapter), key);
      assert.match(verses, /^\d+(-\d+)?$/, key);
    }
  }
});

test("punctuation, capitals and 'tell me about' don't matter", async () => {
  assert.match((await ask("Who was Moses' brother?")).say, /^Aaron/);
  assert.match((await ask("Who was Jesus’ mother")).say, /^Mary/);
  assert.match((await ask("Tell me about Moses")).say, /led Israel out of slavery/);
});

test("he answers from the study notes, with their sources", async () => {
  const verse = await ask("What does John 3:16 mean?", { refs: [{ book: "JHN", chapter: 3, verse: 16 }] });
  assert.match(verse.say, /On John 3:16:/);
  assert.match(verse.say, /From: .*Carson/);
  assert.match((await ask("What's the main point of this chapter?")).say, /^Genesis 1 tells/);
  assert.match((await ask("Who wrote Romans?")).say, /Paul/);
  assert.match((await ask("What does covenant mean?")).say, /binding agreement/);
  assert.match((await ask("Where is Capernaum?")).say, /Israel/);
  assert.match((await ask("How long did it rain in the flood?")).say, /Forty days/);
});

test("where Christians differ he gives passages or names every view, and never names churches", async () => {
  for (const q of ["What is baptism?", "Do I have to be baptized to be saved?", "Is hell real?"]) {
    const a = await ask(q);
    assert.ok(a.refs.length >= 3, q);
    assert.doesNotMatch(a.say, /baptists?\b|churches? of christ|catholic/i, q);
  }
  const views = (await ask("What do scholars say about this chapter?")).say;
  assert.ok(views.match(/•/g).length >= 3, views);
});

test("comments on a passage are never listed as differing views", async () => {
  const about = (items) =>
    bankAnswer("What do scholars say about this chapter?", {
      here: { book: "GEN", chapter: 24 },
      notesFor: async () => ({ sections: [{ id: "views", items }], sources: {} }),
      loadPlaces: async () => [],
    });
  const comment = { ref: "24:1-9", head: "The oath", voice: true, agree: "God keeps His promise." };
  const both = await about([{ head: "One view", text: "It says this." }, comment]);
  assert.match(both.say, /• One view/);
  assert.doesNotMatch(both.say, /The oath/);
  assert.match((await about([comment])).say, /most Christians agree[^]*24:1-9, The oath: God keeps/);
  assert.equal(await about([{ ...comment, agree: "" }]), null);
});

test("when nothing saved fits he has no answer, rather than a wrong one", async () => {
  for (const q of [
    "how do I bake bread?",
    "my phone doesn't work",
    "what is 7 times 8",
    "who is the president",
    "who shot Abraham Lincoln",
    "can I take medicine with bread",
    "Did Noah take dinosaurs?",
    "what is the capital of France?",
    "tell me a joke",
    "?",
  ])
    assert.equal(await ask(q), null, q);
});

test("someone hurting is cared for first", async () => {
  for (const q of ["I want to die", "my uncle hits me", "I don't feel safe at home"])
    assert.match((await ask(q)).say, /988/, q);
  assert.equal(careFirst("Why did Jesus die?"), null);
  const sad = await ask("my grandpa died");
  assert.match(sad.say, /I'm sorry/);
  assert.ok(sad.refs.length);
});
