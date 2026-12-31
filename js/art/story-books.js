// The kids' story library: every story as a little book, with a name, the chapters it covers and its
// pages. A story that runs on through several chapters is one book (js/content/story-books.js), and
// any other chapter with enough pages is a book by itself, so new stories join the library on their own.
// The big stories take their pages from many chapters (js/content/big-stories.js), and come first.
import { BIG_STORIES } from "../content/big-stories.js";
import { STORY_BOOKS } from "../content/story-books.js";
import { BOOK_BY_ID } from "../core/books.js";
import { passageStrip, storyChapters, storyTitle } from "./art.js";
import { ownPages } from "./pages-big-stories.js";
import { drawOnly } from "./picture-book.js";

const FEWEST = 5; // with fewer pages it doesn't feel like a story

// The picture of one chapter's story, as it is on the Bible page, and the words of each of its pages.
export function storyChapter(key) {
  const [book, chapter] = key.split(".");
  const { svg, caption = "" } = book === "OWN" ? { svg: ownPages() } : passageStrip(book, Number(chapter), "animated");
  const words = [...svg.matchAll(/data-words="([^"]*)"/g)].map((m) => m[1]);
  const verses = [...svg.matchAll(/data-from="(\d+)"/g)].map((m) => Number(m[1]));
  const sentence = /[.!?”]$/.test(caption) ? caption : `${caption}.`;
  return { svg, verses, words: words.length ? words : [sentence] };
}

// Only its words, or only one of its pages drawn: much quicker, for the library.
const wordsOf = (key) => drawOnly(null, () => storyChapter(key));
export const storyPage = (key, page) => drawOnly(page, () => storyChapter(key)).svg;

// "GEN 37, GEN 40-41, DEU 10:5-12" → [["GEN", 37, 37], ["GEN", 40, 41], ["DEU", 10, 10, [5, 12]]]
const spansOf = (chapters) =>
  chapters.split(", ").map((span) => {
    const [book, place] = span.split(" ");
    const [chapters, verses] = place.split(":").map((range) => range.split("-").map(Number));
    const [from, to = from] = chapters;
    return verses ? [book, from, from, [verses[0], verses.at(-1)]] : [book, from, to];
  });

// Chapters that follow each other become one range.
const joined = (spans) =>
  spans.reduce((all, [book, from, to]) => {
    const before = all.at(-1);
    if (before?.[0] === book && from <= before[2] + 1) before[2] = to;
    else all.push([book, from, to]);
    return all;
  }, []);

// The same, for people: "Genesis 37, 40–41".
const placeName = (spans) =>
  joined(spans)
    .map(([book, from, to], i, all) => {
      const name = i && all[i - 1][0] === book ? "" : `${BOOK_BY_ID[book].name} `;
      return `${name}${from}${to > from ? `–${to}` : ""}`;
    })
    .join(", ");

function makeBook(id, [title, spans, cover = 1]) {
  const pages = [];
  const told = new Set();
  for (const [book, from, to, [first, last] = [1, 999]] of spans)
    for (let chapter = from; chapter <= to; chapter++) {
      const key = `${book}.${chapter}`;
      if (!storyTitle(key)) continue;
      // Some neighbors share one picture; a book shows it once.
      const { words: lines, verses } = wordsOf(key);
      lines.forEach((words, page) => {
        const verse = verses[page] || 1;
        if (verse < first || verse > last) return;
        if (!told.has(words)) pages.push({ key, page, words });
        told.add(words);
      });
    }
  const [book] = spans[0];
  return { id, book, title, place: placeName(spans), spans, pages, cover: cover - 1 };
}

// "MAT 28:2#2" → { key: "MAT.28", page: 2 }, the second page that starts at that verse.
function pageAt(where, chapters) {
  const [, key, verse, nth = 1, from] = where.match(/^(\w+ \d+):(\d+)(?:#(\d))?(?: (\w+))?$/);
  const id = key.replace(" ", ".");
  if (!chapters.has(id)) chapters.set(id, wordsOf(id));
  const { verses, words } = chapters.get(id);
  const starts = verses.length ? verses : [1]; // a chapter with one picture
  const page = starts.flatMap((start, i) => (start === Number(verse) ? [i] : []))[nth - 1];
  return { key: id, page, words: words[page], from: from || id.split(".")[0] };
}
// "Luke, Matthew and Acts": the parts of the Bible a big story comes from, in the order it tells them.
function comesFrom(pages) {
  const names = [...new Set(pages.map(({ from }) => BOOK_BY_ID[from]?.name).filter(Boolean))];
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0];
}
function bigBooks() {
  const chapters = new Map();
  return BIG_STORIES.map(({ id, title, theme, cover, pages: plan }) => {
    const pages = plan.map((entry) => {
      const [where, words] = [entry].flat();
      const page = pageAt(where, chapters);
      return { ...page, words: words || page.words };
    });
    return { id: `BIG.${id}`, book: "BIG", title, theme, place: comesFrom(pages), spans: [], pages, cover: cover - 1 };
  });
}

let books = null;

// Every book: the big stories, and then the others in Bible order.
export function storyBooks() {
  if (books) return books;
  const taken = new Set();
  const starts = new Map();
  for (const [title, chapters, cover] of STORY_BOOKS) {
    const spans = spansOf(chapters);
    const [book, chapter] = spans[0];
    const key = `${book}.${chapter}`;
    starts.set(key, [...(starts.get(key) || []), [title, spans, cover]]);
    for (const [id, from, to, verses] of spans) for (let c = from; c <= to && !verses; c++) taken.add(`${id}.${c}`);
  }
  const small = storyChapters()
    .filter((key) => starts.has(key) || !taken.has(key))
    .flatMap((key) => {
      const [book, chapter] = key.split(".");
      return (starts.get(key) || [[storyTitle(key), [[book, Number(chapter), Number(chapter)]]]]).map((plan, i) =>
        // A second story in the same chapter is known by the verse it starts at too.
        makeBook(i ? `${key}.${plan[1][0][3][0]}` : key, plan),
      );
    })
    .filter(({ pages }) => pages.length >= FEWEST);
  books = [...bigBooks(), ...small];
  return books;
}
