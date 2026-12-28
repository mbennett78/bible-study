// The kids' story library: every story as a little book, with a name, the chapters it covers and its
// pages. A story that runs on through several chapters is one book (js/content/story-books.js), and
// any other chapter with enough pages is a book by itself, so new stories join the library on their own.
import { STORY_BOOKS } from "../content/story-books.js";
import { BOOK_BY_ID } from "../core/books.js";
import { passageStrip, storyChapters, storyTitle } from "./art.js";

const FEWEST = 5; // with fewer pages it doesn't feel like a story

// The picture of one chapter's story, as it is on the Bible page, and the words of each of its pages.
export function storyChapter(key) {
  const [book, chapter] = key.split(".");
  const { svg, caption } = passageStrip(book, Number(chapter), "animated");
  const words = [...svg.matchAll(/data-words="([^"]*)"/g)].map((m) => m[1]);
  const sentence = /[.!?”]$/.test(caption) ? caption : `${caption}.`;
  return { svg, words: words.length ? words : [sentence] };
}

// "GEN 37, GEN 40-41" → [["GEN", 37, 37], ["GEN", 40, 41]]
const spansOf = (chapters) =>
  chapters.split(", ").map((span) => {
    const [book, range] = span.split(" ");
    const [from, to = from] = range.split("-").map(Number);
    return [book, from, to];
  });

// The same, for people: "Genesis 37, 40–41".
const placeName = (spans) =>
  spans
    .map(([book, from, to], i) => {
      const name = i && spans[i - 1][0] === book ? "" : `${BOOK_BY_ID[book].name} `;
      return `${name}${from}${to > from ? `–${to}` : ""}`;
    })
    .join(", ");

function makeBook(title, spans, cover = 1) {
  const pages = [];
  const told = new Set();
  for (const [book, from, to] of spans)
    for (let chapter = from; chapter <= to; chapter++) {
      const key = `${book}.${chapter}`;
      if (!storyTitle(key)) continue;
      // Some neighbors share one picture; a book shows it once.
      storyChapter(key).words.forEach((words, page) => {
        if (!told.has(words)) pages.push({ key, page, words });
        told.add(words);
      });
    }
  const [book, chapter] = spans[0];
  return { id: `${book}.${chapter}`, book, title, place: placeName(spans), spans, pages, cover: cover - 1 };
}

let books = null;

// Every book, in Bible order.
export function storyBooks() {
  if (books) return books;
  const taken = new Set();
  const starts = new Map();
  for (const [title, chapters, cover] of STORY_BOOKS) {
    const spans = spansOf(chapters);
    const [book, chapter] = spans[0];
    starts.set(`${book}.${chapter}`, [title, spans, cover]);
    for (const [id, from, to] of spans) for (let c = from; c <= to; c++) taken.add(`${id}.${c}`);
  }
  books = storyChapters()
    .filter((key) => starts.has(key) || !taken.has(key))
    .map((key) => {
      const [book, chapter] = key.split(".");
      return makeBook(...(starts.get(key) || [storyTitle(key), [[book, Number(chapter), Number(chapter)]]]));
    })
    .filter(({ pages }) => pages.length >= FEWEST);
  return books;
}
