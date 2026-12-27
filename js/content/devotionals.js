// The Devotional under each chapter: a few thought questions that tie the passage to everyday life,
// a short reading, and two questions to reflect on. Each book has its own file in js/devotionals,
// which loads only when that book is opened.
//
// A chapter looks like this:
//   {
//     think: [{ about, ask, fact }]     thought questions. `about` is a label, such as "At work".
//                                       `fact` is optional: { text, from, url }, always with its source
//     title, verse, quote, read         the short reading. `verse` is "27"; `quote` is that verse, or
//                                       part of it, word for word from the Berean Standard Bible
//     reflect: [ask, ask]               questions to end on
//     more: [{ who, what, url }]        free studies to go further with. Links only: their words are
//                                       not ours to copy
//   }
// The questions are our own. They never hint at a right answer, take a side, or name a news story,
// which would go out of date (tests/unit/devotionals.test.js checks the rest).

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
