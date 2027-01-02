// Finds Bible references in what someone writes and turns them into links.
import { BOOKS, BOOK_BY_ID } from "../core/books.js";
import { esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { getChapter, reportFums } from "../core/text.js";
import { versionList } from "./bible-versions.js";
import { verseFromHtml } from "./home.js";
import { openPassageTab } from "./open-passages.js";
import { norm } from "./passage-picker.js";

// Scripture references written in plain text ("John 3:16", "1 Cor 13:4-7", "Ps 23") are found
// so they can open the passage right there.
const REF_ABBR = {
  gen: "GEN",
  ex: "EXO",
  exod: "EXO",
  lev: "LEV",
  num: "NUM",
  deut: "DEU",
  dt: "DEU",
  josh: "JOS",
  judg: "JDG",
  sam: "SA",
  kgs: "KI",
  kings: "KI",
  chr: "CH",
  chron: "CH",
  neh: "NEH",
  esth: "EST",
  ps: "PSA",
  psa: "PSA",
  psalm: "PSA",
  psalms: "PSA",
  prov: "PRO",
  pr: "PRO",
  eccl: "ECC",
  eccles: "ECC",
  song: "SNG",
  isa: "ISA",
  jer: "JER",
  lam: "LAM",
  ezek: "EZK",
  dan: "DAN",
  hos: "HOS",
  obad: "OBA",
  mic: "MIC",
  nah: "NAM",
  hab: "HAB",
  zeph: "ZEP",
  hag: "HAG",
  zech: "ZEC",
  mal: "MAL",
  matt: "MAT",
  mt: "MAT",
  mk: "MRK",
  lk: "LUK",
  luk: "LUK",
  jn: "JHN",
  jhn: "JHN",
  rom: "ROM",
  ro: "ROM",
  cor: "CO",
  gal: "GAL",
  eph: "EPH",
  phil: "PHP",
  php: "PHP",
  col: "COL",
  thess: "TH",
  thes: "TH",
  tim: "TI",
  tit: "TIT",
  phlm: "PHM",
  heb: "HEB",
  jas: "JAS",
  pet: "PE",
  pt: "PE",
  jud: "JUD",
  rev: "REV",
  revelation: "REV",
  revelations: "REV",
};

// In "Read 1 Kings 8" the 1 belongs to Kings, so "Read 1" is passed over.
const REF_RE =
  /\b([123](?:st|nd|rd)?\s?)?([A-Z][a-z]+(?:\sof\s[A-Z][a-z]+)?)\.?\s(?![123]\s(?:Samuel|Kings|Chronicles|Corinthians|Thessalonians|Timothy|Peter|John)\s\d)(\d{1,3})(?:\s?:\s?(\d{1,3})(?:\s?[-–]\s?(\d{1,3})(?![\d:]))?)?/g;
// "3:17–19" with no book in front of it.
const BARE = /\b(\d{1,3}):(\d{1,3})(?:\s?[-–]\s?(\d{1,3})(?![\d:]))?/;

// Finds the book from how someone typed it, such as "1 cor" or "Jn".
function refBook(num, word) {
  const n = num ? num.trim()[0] : "";
  const w = norm(word);
  const byName = BOOKS.find((b) => norm(b.name) === `${n}${w}`);
  if (byName) return byName;
  const a = REF_ABBR[w];
  if (!a) return null;
  const id = a.length === 2 ? `${n}${a}` : a;
  return a.length === 2 && !n ? null : BOOK_BY_ID[id] || null;
}

// Every Bible reference in some writing, each one once.
export function scanRefs(text) {
  const out = [],
    seen = new Set();
  for (const m of String(text || "").matchAll(REF_RE)) {
    const b = refBook(m[1], m[2]);
    const ch = Number(m[3]);
    if (!b || ch < 1 || ch > b.chapters) continue;
    const r = { book: b.id, chapter: ch, verse: Number(m[4] || 0), end: Number(m[5] || 0) };
    r.name = `${b.name} ${ch}${r.verse ? `:${r.verse}` : ""}${r.end ? `-${r.end}` : ""}`;
    r.match = m[0];
    if (!seen.has(r.name)) {
      seen.add(r.name);
      out.push(r);
    }
  }
  return out;
}

// Pasted Scripture: one reference plus the verse's words, in either order ("John 3:16 For God…"
// or "“For God…” John 3:16 (NASB)"). Returns a verse card with the words exactly as pasted.
const VERSION_TAGS =
  /\(?\b(NASB(?:1995|2020)?|NASB95|LSB|ESV|KJV|NKJV|NIV|CSB|HCSB|NLT|NRSV|RSV|ASV|AMP|MSG|NET|WEB)\b\)?/;

// If the pasted words are one verse with its reference, takes them apart. Otherwise null.
export function scriptureFromPaste(text) {
  const t = String(text || "").trim();
  if (t.length < 20 || t.length > 2500) return null;
  const refs = scanRefs(t).filter((r) => r.verse);
  if (refs.length !== 1) return null;
  const r = refs[0];
  const ver = (t.match(VERSION_TAGS) || [])[1] || "";
  let words = t.replace(r.match, " ").replace(VERSION_TAGS, " ").replace(/\s+/g, " ").trim();
  words = words
    .replace(/^[\s\-–—:,(]+|[\s\-–—,(]+$/g, "")
    .replace(/\(\s*\)/g, "")
    .trim()
    .replace(/^["“”']+|["“”']+$/g, "")
    .trim();
  if (words.split(/\s+/).length < 4) return null;
  return { ref: `${r.book}.${r.chapter}.${r.verse}${r.end ? `-${r.end}` : ""}`, text: words, ver };
}

// A reference as a button that opens the passage.
// With `back`, such as "Back to my question", the window only closes, and that is what its button says.
export const refButton = (r, text = `📖 ${r.name}`, back = "") =>
  `<button type="button" class="ref-link" data-peek="${r.book}.${r.chapter}.${r.verse}.${r.end}"${back ? ` data-back="${esc(back)}"` : ""}>${esc(text)}</button>`;

// Turns references in already-escaped text into buttons. With "home", a book's id, a reference without a book
// counts too ("Read Genesis 2:15 and then 3:17–19"): it's in the last book named, or else in that one.
export function linkRefs(html, home = "") {
  let book = BOOK_BY_ID[home];
  const button = (b, words, ch, v, end) =>
    b && Number(ch) >= 1 && Number(ch) <= b.chapters
      ? refButton({ book: b.id, chapter: Number(ch), verse: Number(v || 0), end: Number(end || 0) }, words)
      : words;
  const bare = (words) => words.replace(BARE, (whole, ch, v, end) => button(book, whole, ch, v, end));
  const finder = home ? new RegExp(`${REF_RE.source}|${BARE.source}`, "g") : REF_RE;
  return html.replace(finder, (whole, num, word, ch, v, end) => {
    if (home && !word) return bare(whole);
    const named = refBook(num, word);
    if (!named) return home ? bare(whole) : whole; // "In 8:18"
    if (home) book = named;
    return button(named, whole, ch, v, end);
  });
}

// Plain writing as paragraphs, made safe, with every reference in it a button.
export const linkedParagraphs = (text) =>
  linkRefs(esc(text))
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
    .join("");

// The words of a passage in the reader's own version, with its name and its publisher's line. No verse means the
// whole chapter. Throws when the chapter can't load.
export async function passageHtml({ book, chapter, verse, end }) {
  const res = await getChapter(store.get("version"), book, chapter),
    version = (versionList().find(([x]) => x === store.get("version")) || ["", "NASB"])[1],
    numbers = [...res.html.matchAll(/(?:data-number="|class="verse-num[^>]*>)(\d+)/g)].map((m) =>
      Number(m[1]),
    ),
    from = verse || 1,
    to = verse ? Math.max(end, verse) : Math.max(...numbers, 1);
  const words = [];
  for (let n = from; n <= to; n += 1) {
    const text = verseFromHtml(res.html, n);
    if (text) words.push(`<sup>${n}</sup>${esc(text)}`);
  }
  if (!words.length) return `<p class="muted small-print">Those verses weren't found in this version.</p>`;
  if (!res.offline) reportFums(res.fums);
  return `<p class="peek-words">${words.join(" ")}</p><p class="muted small-print">${esc(version)}${res.copyright ? `. ${esc(res.copyright)}` : ""}</p>`;
}

// A small window with the passage, so a note (or a class) can stay open underneath.
const peekSheet = document.createElement("dialog");

// Shows a passage in a small window, without leaving the page.
async function refPeek(key, back) {
  const [book, c, v, end] = key.split(".");
  const chapter = Number(c),
    verse = Number(v);
  const name = `${BOOK_BY_ID[book].name} ${chapter}${verse ? `:${verse}${Number(end) ? `-${end}` : ""}` : ""}`;
  peekSheet.innerHTML = `<div class="ws-head"><h2>${esc(name)}</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <div class="peek-text"><p class="muted small-print">Loading…</p></div>
    <div class="ee-acts">${back ? "" : `<button type="button" class="small" data-peek-go>Open in the Bible</button>`}<button type="button" class="small" data-peek-close>${esc(back || "Close")}</button></div>`;
  peekSheet
    .querySelectorAll(".ws-close, [data-peek-close]")
    .forEach((b) => b.addEventListener("click", () => peekSheet.close()));
  peekSheet.querySelector("[data-peek-go]")?.addEventListener("click", () => {
    peekSheet.close();
    openPassageTab(book, chapter, verse);
  });
  if (!peekSheet.isConnected) document.body.append(peekSheet);
  if (!peekSheet.open) peekSheet.showModal();
  const box = peekSheet.querySelector(".peek-text");
  try {
    box.innerHTML = await passageHtml({ book, chapter, verse, end: Number(end) });
  } catch {
    box.innerHTML = `<p class="muted small-print">The passage couldn't load just now. Check your connection, ${back ? "then try again" : "or tap Open in the Bible"}.</p>`;
  }
}

// Any reference button in the app opens that window. Runs once, when the app starts.
export function initScriptureLinks() {
  peekSheet.className = "word-sheet peek-sheet";
  peekSheet.setAttribute("aria-label", "Passage");
  peekSheet.addEventListener("click", (e) => {
    if (e.target === peekSheet) peekSheet.close();
  });
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.("[data-peek]");
      if (!b || b.closest(".teach-sheet")) return; // while teaching, passages open right there (teaching-view.js)
      e.preventDefault();
      e.stopPropagation();
      refPeek(b.dataset.peek, b.dataset.back);
    },
    true,
  );
}
