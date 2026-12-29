// A lesson's words are kept as plain text, like a note's:
//
//   ## A heading
//   John 10:11-16                                (a line that is only a passage)
//   [▶ Amazing Grace](https://www.youtube.com/watch?v=...)    (a video or a song)
//   Anything else is their own words.
//
// This file takes that text apart into those pieces, puts it back together, and fills in the verses.
// Only the reference is ever saved with a lesson: the verses come from the version the person reads,
// each time it's opened.
import { BOOK_BY_ID } from "../core/books.js";
import { videoUrl } from "../content/teachers.js";
import { esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { getChapter, reportFums } from "../core/text.js";
import { versionList } from "./bible-versions.js";
import { verseFromHtml } from "./home.js";
import { findRefs } from "./passage-picker.js";
import { scanRefs } from "./scripture-links.js";

const MOST_VERSES = 30; // a longer passage shows this many, with the rest a tap away

/* ---------- Passages, as short keys ---------- */

// { book: "JHN", chapter: 10, verse: 1, end: 18 } becomes "JHN.10.1.18", and back again. A whole
// chapter is "JHN.10.0.0".
export const keyOf = (r) => `${r.book}.${r.chapter}.${r.verse || 0}.${r.end || 0}`;
export function fromKey(key) {
  const [book, ...numbers] = key.split(".");
  const [chapter, verse, end] = numbers.map(Number);
  return { book, chapter, verse, end };
}
export function nameOf(key) {
  const { book, chapter, verse, end } = fromKey(key);
  const name = book === "PSA" ? "Psalm" : BOOK_BY_ID[book].name;
  return `${name} ${chapter}${verse ? `:${verse}` : ""}${end ? `-${end}` : ""}`;
}

// What someone typed, such as "john 10:11-16", as a key. Null when it isn't a passage.
export function typedKey(typed) {
  const found = findRefs(typed)[0];
  if (!found) return null;
  const end = Number(typed.match(/:\s*\d+\s*[-–]\s*(\d+)/)?.[1] || 0);
  return keyOf({ ...found, chapter: found.chapter || 1, end: end > found.verse ? end : 0 });
}

/* ---------- Text into parts, and back ---------- */

// The passage a line is about, when the line is nothing but a passage.
function passageOn(line) {
  const refs = scanRefs(line);
  return refs.length === 1 && refs[0].match === line.trim() ? keyOf(refs[0]) : null;
}

const VIDEO_LINE = /^\[▶ (.+)\]\(https:\/\/www\.youtube\.com\/watch\?v=([\w-]+)\)$/;

// What a line is, when it's something other than their own words.
function specialLine(line) {
  if (line.startsWith("## ")) return { kind: "heading", text: line.slice(3).trim() };
  const [, name, code] = line.match(VIDEO_LINE) || [];
  if (code) return { kind: "video", name, code };
  const key = passageOn(line);
  return key ? { kind: "passage", key } : null;
}

// The text as a list of { kind: "heading" or "words", text }, { kind: "passage", key } and
// { kind: "video", name, code }.
export function lessonParts(text) {
  const parts = [];
  let words = [];
  const endWords = () => {
    const said = words.join("\n").replace(/^\s*\n|\s+$/g, "");
    if (said) parts.push({ kind: "words", text: said });
    words = [];
  };
  for (const line of String(text || "").split("\n")) {
    const part = specialLine(line);
    if (!part) words.push(line);
    else {
      endWords();
      parts.push(part);
    }
  }
  endWords();
  return parts;
}

// One part as the text it's saved as. Empty ones aren't saved.
function partText({ kind, text = "", key, name, code }) {
  if (kind === "passage") return key ? nameOf(key) : "";
  if (kind === "video") return `[▶ ${name}](${videoUrl(code)})`;
  if (kind === "heading") return text.trim() && `## ${text.trim()}`;
  return text.trim();
}
export const lessonText = (parts) => parts.map(partText).filter(Boolean).join("\n\n");

/* ---------- The verses ---------- */

// Chapters fetched since the app was opened, so a class goes on if the internet drops.
const fetched = new Map();
export async function chapterFor(book, chapter) {
  const version = store.get("version"),
    id = `${version} ${book}.${chapter}`;
  if (!fetched.has(id)) {
    const found = await getChapter(version, book, chapter);
    if (!found.offline) reportFums(found.fums);
    fetched.set(id, found);
  }
  return fetched.get(id);
}

// The name of the version being read, such as "NASB".
const versionName = () => (versionList().find(([v]) => v === store.get("version")) || ["", "NASB"])[1];

// A passage's spot on the page: its reference as a button, with room for its verses.
export const versesHtml = (key) =>
  `<div class="ls-verses" data-verses="${key}"><button type="button" class="ref-link" data-peek="${key}">📖 ${esc(nameOf(key))}</button><p class="ls-words"></p></div>`;

// Puts the words into every passage inside "root". A whole chapter stays a button.
export const fillVerses = (root) =>
  Promise.all(
    [...root.querySelectorAll("[data-verses]")].map(async (spot) => {
      const { book, chapter, verse, end } = fromKey(spot.dataset.verses);
      const words = spot.querySelector(".ls-words");
      if (!verse) {
        words.textContent = "The whole chapter. Tap its name to read it.";
        return;
      }
      try {
        const { html } = await chapterFor(book, chapter);
        const last = Math.min(end || verse, verse + MOST_VERSES - 1);
        const said = [];
        for (let v = verse; v <= last; v += 1) {
          const t = verseFromHtml(html, v);
          if (t) said.push(`<sup>${v}</sup>${esc(t)}`);
        }
        words.innerHTML = said.length
          ? `${said.join(" ")}${last < end ? " …" : ""} <small>${esc(versionName())}</small>`
          : "That verse wasn't found in this chapter.";
      } catch {
        words.textContent = "The verses will show here when there's internet.";
      }
    }),
  );
