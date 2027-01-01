// Where a study stops to think. Someone on one of the four study paths reads a few chapters, then gets one set of
// questions on all of them, instead of questions after every chapter.
//
// ENDS lists the last chapter of each group, book by book. The breaks follow the story, so groups aren't all the
// same size: usually three or four chapters, and never more than five (tests/unit/groups.test.js checks), except Numbers 31 to 36, which are mostly lists. The laws in Leviticus, Numbers and Deuteronomy go in bigger groups than the stories do. A new part of a path always starts a new group too.
import { BOOK_BY_ID } from "../core/books.js";
import { pathChapters } from "../core/paths.js";

const ENDS = {
  GEN: [4, 9, 11, 14, 18, 22, 25, 28, 31, 36, 41, 45, 50],
  EXO: [4, 7, 11, 15, 18, 20, 24, 27, 31, 34, 37, 40],
  LEV: [3, 7, 10, 15, 20, 25, 27],
  NUM: [4, 9, 14, 19, 21, 25, 30, 36],
  DEU: [4, 7, 11, 16, 21, 26, 30, 34],
  JOS: [2, 5, 8, 12, 15, 19, 22, 24],
  JDG: [3, 5, 8, 12, 16, 21],
  RUT: [4],
  "1SA": [3, 7, 10, 15, 17, 20, 24, 27, 31],
  "2SA": [5, 7, 10, 12, 15, 19, 24],
  "1KI": [4, 8, 11, 14, 16, 19, 22],
  "2KI": [2, 5, 8, 12, 17, 20, 23, 25],
  "1CH": [5, 9, 12, 16, 21, 24, 27, 29],
  "2CH": [5, 7, 9, 12, 16, 20, 24, 28, 32, 36],
  EZR: [3, 6, 8, 10],
  NEH: [2, 4, 7, 10, 13],
  EST: [2, 4, 7, 10],
  JOB: [3, 7, 11, 14, 19, 24, 28, 31, 34, 37, 42],
  PSA: [4, 8, 12, 16, 19, 24, 28, 32, 37, 41, 45, 50, 54, 59, 64, 68, 72, 76, 80, 84, 89, 90, 94, 97, 100, 104, 107, 112, 115, 118, 119, 124, 129, 134, 139, 142, 145, 150],
  PRO: [4, 9, 12, 15, 18, 21, 24, 27, 31],
  ECC: [3, 6, 9, 12],
  SNG: [4, 8],
  ISA: [5, 9, 12, 14, 18, 23, 27, 31, 35, 39, 42, 45, 48, 52, 55, 59, 62, 66],
  JER: [3, 6, 10, 15, 20, 25, 29, 33, 36, 39, 42, 45, 49, 52],
  LAM: [2, 5],
  EZK: [3, 7, 11, 15, 18, 21, 24, 28, 32, 34, 37, 39, 43, 48],
  DAN: [3, 6, 9, 12],
  HOS: [3, 7, 11, 14],
  JOL: [3],
  AMO: [3, 6, 9],
  OBA: [1],
  JON: [4],
  MIC: [3, 5, 7],
  NAM: [3],
  HAB: [3],
  ZEP: [3],
  HAG: [2],
  ZEC: [4, 8, 11, 14],
  MAL: [4],
  MAT: [4, 7, 10, 13, 17, 20, 23, 25, 28],
  MRK: [3, 5, 8, 10, 13, 16],
  LUK: [2, 4, 6, 9, 12, 15, 18, 21, 24],
  JHN: [2, 4, 7, 10, 12, 14, 17, 19, 21],
  ACT: [2, 5, 7, 9, 12, 15, 18, 20, 23, 26, 28],
  ROM: [3, 5, 8, 11, 13, 16],
  "1CO": [4, 7, 10, 14, 16],
  "2CO": [3, 5, 7, 9, 13],
  GAL: [2, 4, 6],
  EPH: [3, 6],
  PHP: [4],
  COL: [4],
  "1TH": [3, 5],
  "2TH": [3],
  "1TI": [3, 6],
  "2TI": [4],
  TIT: [3],
  PHM: [1],
  HEB: [4, 7, 10, 13],
  JAS: [2, 5],
  "1PE": [2, 5],
  "2PE": [3],
  "1JN": [2, 5],
  "2JN": [1],
  "3JN": [1],
  JUD: [1],
  REV: [3, 5, 9, 14, 18, 22],
};

// Groups that were longer once, and were cut in two on December 31, 2026. The first half's last chapter, and the
// last chapter of the group it came from: whoever had finished the whole has finished this half.
export const CUT_FROM = {
  "EXO.27": 31,
  "EXO.37": 40,
  "LEV.3": 7,
  "JOS.15": 19,
  "1CH.5": 9,
  "1CH.24": 27,
  "JOB.34": 37,
  "PSA.97": 100,
  "PSA.115": 118,
  "PSA.142": 145,
  "ISA.14": 18,
  "JER.42": 45,
  "EZK.21": 24,
};
export const CUT_ON = "2027-01-01T02:00:00.000Z";

// The groups that have a study written for them: a part's study in js/content/part-devotionals.js comes after the
// group its passage is in, kept here under that group's last chapter. Every other group gathers a question or two
// from each of its chapters. tests/unit/groups.test.js checks this list against the studies.
export const GROUP_STUDIES = {
  themes: {
    "GEN.4": "part:new-creation",
    "ROM.8": "part:freedom",
    "HEB.10": "part:holiness",
    "DEU.11": "part:wilderness",
    "RUT.4": "part:faithful-love",
    "1SA.17": "part:king",
    "PRO.15": "part:wisdom",
    "JOB.3": "part:suffering",
    "LUK.12": "part:justice",
  },
  chronological: {
    "GEN.14": "part:beginnings",
    "EXO.18": "part:rescue",
    "JOS.5": "part:land",
    "2SA.7": "part:saul-david",
    "1KI.8": "part:solomon",
    "1KI.14": "part:divided",
    "2KI.20": "part:last-kings",
    "DAN.3": "part:exile",
    "EZR.3": "part:return",
    "LUK.21": "part:jesus",
  },
  audience: {
    "GEN.4": "part:formed",
    "1SA.3": "part:israel-land",
    "PSA.76": "part:worshipers",
    "AMO.9": "part:northern",
    "JHN.19": "part:anyone",
  },
  general: {
    "GEN.18": "part:law",
    "1SA.17": "part:history",
    "JOB.3": "part:poetry",
    "JER.29": "part:major-prophets",
    "LUK.21": "part:jesus",
  },
};

// The chapters with a devotional on just one passage, on each path: js/content/closer-looks.js.
const CLOSER_LOOKS = { themes: ["MAT.5"] };
export const hasCloserLook = (pathId, ref) => Boolean(CLOSER_LOOKS[pathId]?.includes(ref));

const made = {}; // each path's groups, once worked out: "GEN.2" -> its group

// Works out one path's groups: { path, book, chapters: [1, 2, 3, 4], last: 4, name: "Genesis 1–4", study }.
function groupsOf(pathId) {
  const groups = {};
  let group = null;
  for (const { book, chapter, stage } of pathChapters(pathId)) {
    const before = group?.chapters.at(-1);
    if (!group || group.book !== book || group.stage !== stage || ENDS[book].includes(before))
      group = { path: pathId, book, stage, chapters: [] };
    group.chapters.push(chapter);
    groups[`${book}.${chapter}`] = group;
  }
  for (const g of new Set(Object.values(groups))) {
    const [first, last] = [g.chapters[0], g.chapters.at(-1)];
    const { name, chapters } = BOOK_BY_ID[g.book];
    g.last = last;
    g.name = chapters === 1 ? name : `${name} ${first}${last > first ? `–${last}` : ""}`;
    g.study = GROUP_STUDIES[pathId][`${g.book}.${last}`] || "";
  }
  return groups;
}

// The group a chapter is read in, on one of the four paths.
export const groupAt = (pathId, book, chapter) =>
  (made[pathId] ||= groupsOf(pathId))[`${book}.${chapter}`];

export const GROUP_ENDS = ENDS;
