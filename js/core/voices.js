// The natural voices, male and female: chapters of the Berean Standard Bible, recorded ahead of time.
// The sound files are too many for this website, so they have a website of their own.
export const VOICES_SITE = "https://mbennett78.github.io/bible-voices";

// The voices to choose from: what the app calls each one, and its folder.
const VOICES = { male: "am_michael", female: "af_heart" };

// The books that are recorded in both voices.
const RECORDED = new Set(
  "GEN EXO PSA PRO MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split(
    " ",
  ),
);

// The version these voices read. It's in the public domain, so an app may record it.
export const BEREAN = "BSB";

export const isRecorded = (book) => RECORDED.has(book);

// The recording of a chapter, in the male or the female voice.
export const recordingUrl = (voice, book, chapter) =>
  `${VOICES_SITE}/audio/${VOICES[voice] || VOICES.male}/${book}.${chapter}.m4a`;

// When each verse starts in that recording, in seconds: { "1": 2.4, "2": 9.7 }. Null if it can't be had.
export async function verseStarts(voice, book, chapter) {
  try {
    const res = await fetch(recordingUrl(voice, book, chapter).replace(/m4a$/, "json"));
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}
