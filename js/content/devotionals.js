// The Devotional under each chapter: two thought questions that tie the passage to life today, a short
// reading, and one question to reflect on. Two more questions wait behind a tap. Each book has its own
// file in js/devotionals, which loads only when that book is opened.
//
// A chapter looks like this:
//   {
//     think: [{ about, ask, blip }]     thought questions. `about` is a label, such as "At work".
//                                       `blip` is optional: a line or two from the news, a magazine or
//                                       history, { text, from, date, url }
//     title, verse, quote, read         the short reading. `verse` is "27"; `quote` is that verse, or
//                                       part of it, word for word from the Berean Standard Bible
//     reflect: ask                      the question to end on
//     extra: [{ about, ask, blip }]     the ones behind "More questions"
//     more: [{ who, what, url }]        free studies to go further with. Links only: their words are
//                                       not ours to copy
//   }
// Keep it light, for one person or a group. The questions are our own, and never hint at a right answer
// or take a side. A blip is our own short summary of a page we have read, with its date and a link.
// Skip politics and tragedies, and replace a news blip once it feels old (tests/unit/devotionals.test.js
// checks the rest).

// The books that have at least one devotional.
export const DEVOTIONAL_BOOKS = new Set(["GEN", "RUT", "PSA", "DAN", "LUK", "PHP"]);

const loaded = {}; // "RUT" -> its chapters, once the file has loaded

// One chapter's devotional, or null when there is none or its book hasn't loaded yet.
export const devotionalFor = (book, chapter) => loaded[book]?.[chapter] || null;

// Loads a book's devotionals. Offline before the book was ever opened, there are simply none to show.
export const loadDevotionals = (book) =>
  !DEVOTIONAL_BOOKS.has(book) || loaded[book]
    ? Promise.resolve()
    : import(`../devotionals/${book.toLowerCase()}.js`).then(
        (m) => {
          loaded[book] = m.default;
        },
        () => {},
      );
