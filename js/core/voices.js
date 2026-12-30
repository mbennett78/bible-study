// The natural voices, male and female: chapters of the Berean Standard Bible, recorded ahead of time.
// The sound files are too many for one website, so they have three websites of their own.
const SITES = {
  "bible-voices":
    "GEN EXO PSA PRO MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV",
  "bible-voices-2": "LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI JOB ISA DAN",
  "bible-voices-3": "1CH 2CH EZR NEH EST ECC SNG JER LAM EZK HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL",
};

// Which website has each book. A book that isn't here has no recording.
const siteOf = new Map(
  Object.entries(SITES).flatMap(([site, books]) => books.split(" ").map((book) => [book, site])),
);

// The voices to choose from: what the app calls each one, and its folder.
const VOICES = { male: "am_michael", female: "af_heart" };

// The version these voices read. It's in the public domain, so an app may record it.
export const BEREAN = "BSB";

export const isRecorded = (book) => siteOf.has(book);

// The recording of a chapter, in the male or the female voice.
export const recordingUrl = (voice, book, chapter) =>
  `https://mbennett78.github.io/${siteOf.get(book)}/audio/${VOICES[voice] || VOICES.male}/${book}.${chapter}.m4a`;

// When each verse starts in that recording, in seconds: { "1": 2.4, "2": 9.7 }. Null if it can't be had.
export async function verseStarts(voice, book, chapter) {
  try {
    const res = await fetch(recordingUrl(voice, book, chapter).replace(/m4a$/, "json"));
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}
