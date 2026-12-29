// The kids' story library: every book is whole, and its name and list hold together (js/art/story-books.js).
import test from "node:test";
import assert from "node:assert/strict";
import { storyChapters, storyTitle } from "../../js/art/art.js";
import { storyBooks } from "../../js/art/story-books.js";
import { FAVORITES, STORY_BOOKS } from "../../js/content/story-books.js";
import { BOOKS } from "../../js/core/books.js";

const books = storyBooks();

test("every story book has a short name, enough pages, and words on each page", () => {
  assert.ok(books.length > 150, String(books.length));
  for (const { id, title, place, pages, cover } of books) {
    assert.ok(title && title.length <= 50, `${id} needs a short name: ${title}`);
    assert.ok(place, `${id} says where it is in the Bible`);
    assert.ok(pages.length >= 5 && pages.length <= 30, `${id}: ${pages.length} pages`);
    assert.ok(pages[cover], `${id}: its cover is one of its pages`);
    for (const { words } of pages) assert.ok(words.length > 10 && words.length < 240, `${id}: ${words}`);
  }
});

test("the library is in Bible order, and no whole chapter is in two books", () => {
  const order = books.map(({ id }) => {
    const [book, chapter] = id.split(".");
    return BOOKS.findIndex((b) => b.id === book) * 1000 + Number(chapter);
  });
  assert.deepEqual(
    order,
    [...order].sort((a, b) => a - b),
  );
  const seen = new Set();
  for (const { title, spans } of books)
    for (const [book, from, to, verses] of spans)
      // A few verses that finish a story may be in the chapter's own book too.
      for (let c = from; c <= to && !verses; c++) {
        assert.ok(!seen.has(`${book}.${c}`), `${title}: ${book} ${c} is in another book too`);
        seen.add(`${book}.${c}`);
      }
});

test("every planned book and every favorite is in the library", () => {
  const titles = new Set(books.map((b) => b.title));
  for (const [title] of STORY_BOOKS) assert.ok(titles.has(title), title);
  for (const id of FAVORITES)
    assert.ok(
      books.some((b) => b.id === id),
      id,
    );
});

test("every chapter with a story has a name", () => {
  for (const key of storyChapters()) assert.ok(storyTitle(key), key);
});
