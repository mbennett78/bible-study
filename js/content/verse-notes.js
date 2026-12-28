// Fuller verse-by-verse notes. Each book has its own file in js/verses, which loads with the
// book's other notes the first time it is opened. Every verse of a chapter is covered, in
// order. Written fresh for this app under docs/STUDY-GUIDELINES.md, from the passage itself and
// from commentaries old enough to be free for anyone to use. Nothing here comes from a study
// Bible still under copyright. Chapters without an entry show their usual study notes instead.
//
// Keep it light: at most three writers on a note and two on a view, short and gentle, always
// with a Baptist, Church of Christ or nondenominational voice where there is a real one.
//
//   v:     [first verse, last verse]
//   sides: where faithful writers differ. Each side comes in its own words, then where they agree
//          and where they differ, with no winner named:
//          { ask, share, differ, views: [{ say, why, src, today, old }] }.
//          `differ` says where the views part, plainly and not as a question. `say` is the whole view in one plain
//          sentence, clear enough to tell apart from the others without opening it, and `why` is
//          its reason. These same entries make up the chapter's Scholars and views.
//          src names today's scholars from the chapter's own source list in notes.js.
//   old:   what an older commentator said, [source key, text]. The text is our summary, except
//          for words inside quotation marks, which are the commentator's own.
//          `replaces: true` where these views take the place of the chapter's shorter ones.
//   agree: how most Christians read this part, in a sentence or two, following the line
//          "Most Christians understand this passage the same way:". Only where several writers from
//          different churches really say so. It opens the note in Scholars and views.
//   today: free teaching on another website, { who, say, url }, for a note or for one view. Always our own short summary and
//          a link, never their words: their sites say how their work may be used.
//
// OLD_BOOKS: the writers' books. `url` is a free copy to read; without one, the app offers a library search.
export const OLD_BOOKS = {
  spurgeon: { who: "Charles Spurgeon", text: "Charles H. Spurgeon, Morning and Evening (1865-1868), daily readings, and The Treasury of David (1869-1885) on the Psalms." },
  gill: { who: "John Gill", text: "John Gill, An Exposition of the New Testament (1746-1748) and An Exposition of the Old Testament (1748-1763).", url: "https://biblehub.com/commentaries/gill/" },
  rotherham: { who: "J. B. Rotherham", text: "Joseph Bryant Rotherham, Studies in the Psalms (1911)." },
  johnson: { who: "B. W. Johnson", text: "Barton W. Johnson, The People's New Testament (1891).", url: "https://biblehub.com/commentaries/pnt/" },
  mcgarvey: { who: "McGarvey & Pendleton", text: "J. W. McGarvey and Philip Y. Pendleton, Thessalonians, Corinthians, Galatians and Romans (1916)." },
  fourfold: { who: "McGarvey & Pendleton", text: "J. W. McGarvey and Philip Y. Pendleton, The Fourfold Gospel (1914)." },
  mcgserm: { who: "J. W. McGarvey", text: "J. W. McGarvey, \"Divine Providence: Joseph,\" a sermon preached August 20, 1893, in his Sermons (Standard Publishing Company)." },
  mcgacts: { who: "J. W. McGarvey", text: "J. W. McGarvey, A Commentary on Acts of Apostles (1863; seventh edition, 1872).", url: "https://www.ccel.org/ccel/mcgarvey/acts.html" },
  meyer: { who: "F. B. Meyer", text: "F. B. Meyer, Samuel the Prophet (1902), David: Shepherd, Psalmist, King (1895), and Elijah and the Secret of His Power (Fleming H. Revell)." },
  meyerjer: { who: "F. B. Meyer", text: "F. B. Meyer, Jeremiah: Priest and Prophet (Fleming H. Revell)." },
  truettq: { who: "George W. Truett", text: "George W. Truett, A Quest for Souls (1917), sermons.", url: "https://archive.org/details/questforsoulscom00true" },
  truettw: { who: "George W. Truett", text: "George W. Truett, We Would See Jesus and Other Sermons (1915).", url: "https://archive.org/details/wewouldseejesusa00trueuoft" },
  moody: { who: "D. L. Moody", text: "Dwight L. Moody, Notes from My Bible: From Genesis to Revelation (1895).", url: "https://archive.org/details/notesfrommybibl00moodgoog" },
  lard: { who: "Moses Lard", text: "Moses E. Lard, Commentary on Paul's Letter to Romans (1875)." },
  ironside: { who: "H. A. Ironside", text: "H. A. Ironside, Lectures on the Epistle to the Romans (1928)." },
  chrysostom: { who: "John Chrysostom", text: "John Chrysostom, Homilies on Romans (preached in the late 300s; English edition of 1889).", url: "https://www.ccel.org/ccel/schaff/npnf111.html" },
  luther: { who: "Martin Luther", text: "Martin Luther, Preface to Romans (1545 edition), translated by Bro. Andrew Thornton, OSB, for the Saint Anselm College Humanities Program, © 1983 Saint Anselm Abbey, used freely with attribution." },
  calvin: { who: "John Calvin", text: "John Calvin, Commentary on Romans (1540; English edition of 1849).", url: "https://www.ccel.org/ccel/calvin/calcom38.html" },
  wesley: { who: "John Wesley", text: "John Wesley, Explanatory Notes upon the New Testament (1755) and upon the Old Testament (1765).", url: "https://biblehub.com/commentaries/wes/" },
  haydock: { who: "Haydock's Bible notes", text: "George Leo Haydock, Catholic Bible Commentary (1811-1814), with notes by earlier teachers.", url: "https://biblehub.com/commentaries/haydock/" },
  clarke: { who: "Adam Clarke", text: "Adam Clarke, Commentary on the Bible (1810-1826).", url: "https://biblehub.com/commentaries/clarke/" },
  henry: { who: "Matthew Henry", text: "Matthew Henry's Concise Commentary on the Whole Bible (early 1700s; shortened edition).", url: "https://biblehub.com/commentaries/mhcw/" },
  mhenry: { who: "Matthew Henry", text: "Matthew Henry, An Exposition of the Old and New Testament (1708-1714), the full edition.", url: "https://biblehub.com/commentaries/mhcw/" },
  jfb: { who: "Jamieson, Fausset & Brown", text: "Robert Jamieson, A. R. Fausset and David Brown, A Commentary, Critical and Explanatory, on the Old and New Testaments (1871).", url: "https://biblehub.com/commentaries/jfb/" },
};

// Books with a file in js/verses, and the chapters loaded so far ("ROM.8").
export const FULL_BOOKS = new Set(["GEN", "EXO", "LEV", "NUM", "DEU", "JOS", "JDG", "RUT", "1SA", "2SA", "1KI", "2KI", "1CH", "2CH", "EZR", "NEH", "EST", "JOB", "PSA", "PRO", "ECC", "SNG", "ISA", "JER", "LAM", "EZK", "DAN", "HOS", "JOL", "AMO", "OBA", "JON", "MIC", "NAM", "HAB", "ZEP", "HAG", "ZEC", "MAL", "MAT", "MRK", "LUK", "JHN", "ACT", "ROM", "1CO", "2CO", "GAL", "EPH", "PHP", "COL", "1TH", "2TH", "1TI", "2TI", "TIT", "PHM", "HEB", "JAS", "1PE", "2PE", "1JN", "2JN", "3JN", "JUD", "REV"]);
export const VERSE_NOTES = {};

// Loads a book's verse-by-verse notes with `fetchNotes` (see notes.js). Answers false if they couldn't be had.
export const verseNotesReady = (book) => !FULL_BOOKS.has(book) || Boolean(VERSE_NOTES[`${book}.1`]);
export const loadVerseNotes = (book, fetchNotes) => (verseNotesReady(book) ? Promise.resolve(true)
  : fetchNotes(`../verses/${book.toLowerCase()}.js`).then((m) => {
    for (const [ch, rows] of Object.entries(m.default)) VERSE_NOTES[`${book}.${ch}`] = rows;
    return true;
  }, () => false));
