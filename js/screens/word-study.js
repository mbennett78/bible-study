// Tap a word in the Bible text: plain meaning first, then the Hebrew or Greek.
import { glossFor, stem } from "../content/glossary.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { isKidsLook } from "./looks.js";
import { loadToken } from "./reader.js";
import { loadLex, loadStrongs, strongsGroup } from "./strongs.js";

// Only on a tap (never on hover), and only when "Tap a word for its meaning" is on in Settings.
const wordSheet = document.createElement("dialog");

// The word under someone's finger.
function wordAt(x, y) {
  const at = letterAt(x, y);
  if (!at) return null;
  const { node, offset } = at;
  const t = node.textContent,
    isW = (c) => /[A-Za-z’'-]/.test(c);
  let a = offset,
    b = offset;
  while (a > 0 && isW(t[a - 1])) a--;
  while (b < t.length && isW(t[b])) b++;
  const word = t.slice(a, b).replace(/^[’'-]+|[’'-]+$/g, "");
  return word.length > 1 ? { word, node } : null;
}

// The place in the text nearest to a point on the screen.
function letterAt(x, y) {
  let node, offset;
  if (document.caretPositionFromPoint) {
    const p = document.caretPositionFromPoint(x, y);
    if (p) {
      node = p.offsetNode;
      offset = p.offset;
    }
  } else if (document.caretRangeFromPoint) {
    const r = document.caretRangeFromPoint(x, y);
    if (r) {
      node = r.startContainer;
      offset = r.startOffset;
    }
  }
  return node?.nodeType === 3 ? { node, offset } : null;
}

// The number of the verse at a point on the screen, or 0 if there isn't one.
export function verseAt(x, y) {
  const at = letterAt(x, y);
  return at && $("#reader").contains(at.node) ? verseOf(at.node) : 0;
}

// A light dotted line under the words worth looking up (names of God and the chapter's key
// words), so readers know they can tap them for the Hebrew or Greek in the concordance.
// Only where the English word clearly matches the original word in that verse.
export async function markStudyWords(readerEl, book, chapter, token) {
  const rows = await loadStrongs(book, chapter);
  if (!rows || token !== loadToken || !readerEl.isConnected) return;
  const byVerse = new Map();
  for (const r of rows) {
    const g = strongsGroup(r);
    if (g !== "god" && g !== "key") continue;
    const toks = String(r[3])
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((t) => t.length >= 3 && !SMALL_GLOSS.has(t))
      .map(stem);
    for (const v of r[5]) {
      if (!byVerse.has(v)) byVerse.set(v, new Map());
      for (const t of toks) if (!byVerse.get(v).has(t)) byVerse.get(v).set(t, r[0]);
    }
  }
  const walker = document.createTreeWalker(readerEl, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode: (n) =>
      n.nodeType === 1 && n.matches(".offline-note, .word-tip, .footnotes, sup")
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });
  let verse = 1;
  const work = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.nodeType === 1) {
      if (n.matches(".v, .verse-num, [data-number]")) {
        const num = parseInt(n.dataset.number || n.textContent, 10);
        if (num) verse = num;
      } else if (n.matches(".chapter-num")) verse = 1;
      continue;
    }
    if (n.parentElement.closest(".v, .verse-num, .chapter-num")) continue;
    const want = byVerse.get(verse);
    if (want && /[A-Za-z]/.test(n.textContent)) work.push([n, want]);
  }
  // The same word, or the same word with a different ending ("created" for "to create").
  const match = (want, word) => {
    const w = stem(word);
    if (want.has(w)) return want.get(w);
    if (w.length < 5) return null;
    for (const [t, n] of want) if (t.length >= 5 && t.slice(0, 5) === w.slice(0, 5)) return n;
    return null;
  };
  for (const [node, want] of work) {
    const parts = node.textContent.split(/([A-Za-z][A-Za-z’']*)/);
    if (!parts.some((w, i) => i % 2 && match(want, w))) continue;
    const frag = document.createDocumentFragment();
    parts.forEach((w, i) => {
      const n = i % 2 ? match(want, w) : null;
      if (n)
        frag.append(
          Object.assign(document.createElement("span"), {
            className: "sw",
            textContent: w,
            title: `Tap to look up (${n})`,
          }),
        );
      else if (w) frag.append(w);
    });
    node.replaceWith(frag);
  }
}

const SMALL_GLOSS = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "that",
  "this",
  "who",
  "which",
  "not",
  "but",
  "obj",
  "one",
  "out",
  "upon",
  "into",
  "unto",
]);

// The verse a piece of text belongs to.
function verseOf(node) {
  // Walk backwards through the text to the nearest verse number.
  const marks = [...$("#reader").querySelectorAll(".v, .verse-num, .chapter-num, [data-number]")];
  let verse = 1;
  for (const m of marks) {
    if (m.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING || m.contains(node)) {
      const n = m.classList.contains("chapter-num") ? 1 : parseInt(m.dataset.number || m.textContent, 10);
      if (n) verse = n;
    } else break;
  }
  return verse;
}

// The Hebrew or Greek words that best match an English one, best first.
function originalMatches(rows, word, verse) {
  const inVerse = rows.filter((r) => r[5].includes(verse));
  const w = stem(word);
  const score = (r) => {
    const toks = String(r[3])
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter(Boolean)
      .map(stem);
    if (toks.includes(w)) return 3;
    if (
      w.length >= 4 &&
      toks.some((t) => t.length >= 4 && (t.startsWith(w.slice(0, 4)) || w.startsWith(t.slice(0, 4))))
    )
      return 2;
    return 0;
  };
  const ranked = inVerse
    .map((r) => [score(r), r])
    .filter(([n, r]) => n && !(r[6] && n < 3))
    .sort((a, b) => b[0] - a[0])
    .map(([, r]) => r);
  return { best: ranked.slice(0, 2), others: inVerse.filter((r) => !ranked.includes(r) && !r[6]) };
}

// When no short gloss matches (NASB "overcome" vs gloss "to grasp"), look through how the
// King James translators rendered each word in the verse, which lists many more English words.
async function deepMatches(rows, word, verse) {
  const m = originalMatches(rows, word, verse);
  if (m.best.length) return m;
  const w = stem(word);
  if (w.length < 3) return m;
  const hits = [];
  for (const r of m.others) {
    const e = await loadLex(r[0]);
    const toks = String(e?.kjv || "")
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter(Boolean)
      .map(stem);
    if (toks.includes(w)) hits.push(r);
  }
  return { best: hits.slice(0, 2), others: m.others.filter((r) => !hits.slice(0, 2).includes(r)) };
}

// One original word: how it's written, how to say it and what it means.
export function origCard(r, open = false) {
  const heb = r[0][0] === "H";
  return `<details class="ws-orig"${open ? " open" : ""} data-n="${r[0]}"><summary>
    <span class="orig" lang="${heb ? "he" : "el"}" dir="${heb ? "rtl" : "ltr"}">${esc(r[1])}</span>
    <span class="ws-say">${esc(r[2])}</span><span class="ws-means">“${esc(r[3])}”</span>
    <span class="ws-meta">${heb ? "Hebrew" : "Greek"} · Strong's ${r[0]} · used ${r[4].toLocaleString()} time${r[4] === 1 ? "" : "s"}</span></summary>
    <div class="ws-def">Loading…</div></details>`;
}

// Opening a word loads its dictionary entry.
export function wireOrig(root) {
  root.querySelectorAll(".ws-orig").forEach((d) => {
    const fill = async () => {
      if (!d.open || d.dataset.loaded) return;
      const e = await loadLex(d.dataset.n);
      const box = d.querySelector(".ws-def");
      if (!e) {
        box.textContent = "This word's dictionary entry couldn't load. Check your connection.";
        return;
      }
      d.dataset.loaded = "1";
      box.innerHTML = `${e.def ? `<p><strong>Meaning (Strong's):</strong> ${esc(e.def)}</p>` : ""}${e.kjv ? `<p><strong>Also translated:</strong> ${esc(e.kjv)}</p>` : ""}${e.pron ? `<p class="muted small-print">Say it: ${esc(e.pron)}</p>` : ""}`;
    };
    d.addEventListener("toggle", fill);
    fill();
  });
}

// Opens the window for a word: plain meaning first, then the original.
async function openWordSheet(word, verse) {
  const { book, chapter } = store.get("last");
  const g = glossFor(word);
  const lang = BOOK_BY_ID[book].testament === "OT" ? "Hebrew" : "Greek";
  wordSheet.innerHTML = `<div class="ws-head"><h2>${esc(word)}</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <p class="ws-ref">${esc(BOOK_BY_ID[book].name)} ${chapter}:${verse}</p>
    ${g ? `<div class="ws-plain"><strong>What it means</strong><p>${esc(g.text)}</p></div>` : ""}
    <div class="ws-lang"><p class="muted small-print">Looking up the ${lang}…</p></div>
    <button type="button" class="big-btn ws-done">Close</button>`;
  wordSheet
    .querySelectorAll(".ws-close, .ws-done")
    .forEach((b) => b.addEventListener("click", () => wordSheet.close()));
  if (!wordSheet.open) wordSheet.showModal();
  const rows = await loadStrongs(book, chapter);
  const box = wordSheet.querySelector(".ws-lang");
  if (!box || !box.isConnected) return;
  if (!rows) {
    box.innerHTML = `<p class="muted small-print">The ${lang} couldn't load. Check your connection and try again.</p>`;
    return;
  }
  const { best, others } = await deepMatches(rows, word, verse);
  if (!box.isConnected) return;
  box.innerHTML = `${best.length ? `<strong>In the ${lang}</strong>${best.map((r, i) => origCard(r, i === 0 && !g)).join("")}` : `<p class="muted small-print">${g ? "" : `This English word doesn't line up with one ${lang} word here. `}See every ${lang} word in verse ${verse} below.</p>`}
    ${others.length ? `<details class="ws-more"><summary>Other ${lang} words in verse ${verse} (${others.length})</summary>${others.map((r) => origCard(r)).join("")}</details>` : ""}
    <p class="muted small-print ws-credit">Word tagging: STEPBible.org, Tyndale House Cambridge (CC BY). Definitions: James Strong (1890).</p>`;
  wireOrig(box);
}

// Tapping a word in the text opens its window. Runs once, when the app starts.
export function initWordStudy() {
  wordSheet.className = "word-sheet";
  wordSheet.setAttribute("aria-label", "Word meaning");
  document.body.append(wordSheet);
  wordSheet.addEventListener("click", (e) => {
    if (e.target === wordSheet) wordSheet.close();
  });
  $("#reader").addEventListener("click", (e) => {
    if (store.get("wordTap") === false || !window.getSelection().isCollapsed) return;
    if (e.target.closest(".v, .verse-num, .chapter-num, .message, .word-tip, button, a")) return;
    const hit = wordAt(e.clientX, e.clientY);
    // The For kids look leaves out the Hebrew and Greek, so only words with a plain meaning open.
    if (!hit || (isKidsLook() && !glossFor(hit.word))) return;
    if (!store.get("wordTipSeen")) {
      store.set("wordTipSeen", true);
      $("#reader .word-tip")?.remove();
    }
    openWordSheet(hit.word, verseOf(hit.node));
  });
}
