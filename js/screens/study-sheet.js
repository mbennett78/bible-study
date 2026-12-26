// The study window opened from the buttons above a passage, and the book introductions.
import { bookThumb } from "../art/art.js";
import { BOOK_ART } from "../art/stickers.js";
import { BOOK_FACTS, TOTAL_VERSES, VERSES } from "../content/bookstats.js";
import { eraFor } from "../content/history.js";
import { INTROS } from "../content/intros.js";
import { EVIDENCE, sourceText, sourceUrl } from "../content/notes.js";
import { OUTLINES } from "../content/outlines.js";
import { BOOKS, BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { AUDIENCE_NOTES } from "../core/paths.js";
import { store } from "../core/store.js";
import { getChapter } from "../core/text.js";
import { applyAppearance } from "./appearance.js";
import { buddyNerd } from "./buddy-visits.js";
import { keepingVerse } from "./drawers.js";
import { verseFromHtml } from "./home.js";
import { keyRef } from "./my-reading.js";
import { goPassage, openPassageTab } from "./open-passages.js";
import { fillWhere, mapSvg, whereHtml } from "./places.js";
import { notesFor, refName } from "./reader.js";
import { renderNotes, setNotesTab, showRef } from "./resources.js";
import { linkRefs } from "./scripture-links.js";
import { loadXref, parseXref, verseText } from "./verse-tools.js";

/* ---------- Setting the stage: book introduction (and this chapter, where written) ---------- */
// Open on a book's first chapter; a tap away on every other chapter.
// "By the numbers": chapters, verses, its share of the Bible, and a fact worth knowing.
function bookNumbersHtml(book) {
  const bk = BOOK_BY_ID[book],
    verses = VERSES[book];
  const sameT = BOOKS.filter((x) => x.testament === bk.testament),
    pos = sameT.findIndex((x) => x.id === book) + 1;
  const ord = (n) => `${n}${["th", "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || "th"}`;
  const pct = (verses / TOTAL_VERSES) * 100;
  const byLen = [...BOOKS].sort((a, c) => VERSES[c.id] - VERSES[a.id]),
    rank = byLen.findIndex((x) => x.id === book) + 1;
  const share = pct < 0.1 ? "less than 0.1" : pct.toFixed(pct < 1 ? 2 : 1);
  return `<h3 class="bi-h">By the numbers</h3><p class="muted small-print bi-numbers-about">How big ${esc(bk.name)} is, and where it sits in the Bible.</p><div class="bi-stats">
    <div><b>${bk.chapters}</b><span>chapter${bk.chapters === 1 ? "" : "s"} in ${esc(bk.name)}</span></div>
    <div><b>${verses.toLocaleString()}</b><span>verses in ${esc(bk.name)}</span></div>
    <div><b>${pct < 0.1 ? "<0.1" : pct.toFixed(pct < 1 ? 2 : 1)}%</b><span>of all the verses in the Bible are in this book</span></div>
    <div><b>${ord(pos)}</b><span>book of the ${sameT.length} in the ${bk.testament === "OT" ? "Old" : "New"} Testament, in Bible order</span></div></div>
    <p class="muted small-print">The Bible has ${TOTAL_VERSES.toLocaleString()} verses in all, so ${share}% means about ${pct >= 1 ? `${Math.round(pct)} verse${Math.round(pct) === 1 ? "" : "s"} in every 100` : `1 verse in every ${Math.round(100 / pct).toLocaleString()}`} is from ${esc(bk.name)}.</p>
    <p class="bi-fact">${rank <= 10 ? `📏 The ${ord(rank) === "1st" ? "" : `${ord(rank)} `}longest book of the Bible by verses. ` : rank >= 57 ? `📏 One of the ten shortest books of the Bible. ` : ""}${BOOK_FACTS[book] ? `💡 ${esc(BOOK_FACTS[book])}` : `About ${Math.max(1, Math.round((verses * 26) / 150))} minute${Math.round((verses * 26) / 150) === 1 ? "" : "s"} to read aloud from start to finish.`}</p>`;
}

// Who a book was first written to, where that's debated or unknown, with its sources.
export function audienceNoteHtml(book, open = false) {
  const a = AUDIENCE_NOTES[book];
  if (!a) return "";
  return `<details class="aud-note"${open ? " open" : ""}><summary><span class="ev ev-${a.status === "unknown" ? "faith" : "debated"}">${a.status === "unknown" ? "Audience unknown" : "Audience debated"}</span> Who it was written to</summary>
    <p>${linkRefs(esc(a.text))}</p><p class="read-more"><span>Sources:</span> ${a.src.map((s) => `<a href="${esc(sourceUrl(s))}" target="_blank" rel="noopener">${esc(s.split(" (")[0])} ↗</a>`).join(" · ")}</p></details>`;
}

// The introduction above chapter 1 of a book, and the short one above other chapters.
export function renderBookIntro(book, chapter) {
  const box = $("#bookIntro");
  if (!box) return;
  const b = INTROS[book],
    ch = notesFor(book, chapter)?.intro;
  if (!b && !ch) {
    box.hidden = true;
    return;
  }
  const name = BOOK_BY_ID[book].name;
  const row = (label, text) =>
    text ? `<div class="bi-row"><dt>${label}</dt><dd>${esc(text)}</dd></div>` : "";
  // Closed by default so the Bible text comes first; a one-line taste shows what's inside.
  const teaser = (ch || b.about || "").replace(/^(.{0,80}\S)\s.*$/s, (m, a) => (m.length > 82 ? `${a}…` : m));
  box.innerHTML = `<summary>${BOOK_ART[book] ? `<span class="bi-art" aria-hidden="true">${bookThumb(book)}</span>` : `<span class="bi-icon" aria-hidden="true">📜</span>`}<span><strong>Setting the stage: ${esc(name)}${ch ? ` ${chapter}` : ""}</strong><small>${esc(teaser)}</small></span></summary>
    <div class="bi-body">
      ${ch ? `<p class="bi-chapter"><strong>In chapter ${chapter}:</strong> ${esc(ch)}</p>` : ""}
      ${
        b
          ? `${shortParas(b.about)
              .map((x) => `<p class="bi-about">${esc(x)}</p>`)
              .join("")}
      <dl class="bi-facts">${row("Written by", b.who)}${row("When", b.when)}${row("First readers", b.to)}${row("Setting", b.setting)}${row("Key verse", b.key)}</dl>
      ${b.views ? `<p class="bi-views"><strong>Where views differ:</strong> ${esc(b.views)}</p>` : ""}${audienceNoteHtml(book, true)}`
          : ""
      }
      ${b ? bookNumbersHtml(book) : ""}
      ${OUTLINES[book] ? `<h3 class="bi-h">Outline of ${esc(name)}</h3><ol class="bi-outline">${OUTLINES[book].map(([r, what]) => `<li><button type="button" class="bi-ch" data-bi-ch="${parseInt(r, 10)}">${BOOK_BY_ID[book].chapters === 1 ? "" : `${r.includes("-") ? "Chapters" : "Chapter"} ${esc(r)}`}</button> ${esc(what)}</li>`).join("")}</ol>` : ""}
      <a class="bi-video" href="https://www.youtube.com/@bibleproject/search?query=${encodeURIComponent(`${name} overview`)}" target="_blank" rel="noopener">▶ Watch BibleProject's free overview of ${esc(name)} ↗</a>
      <p class="muted small-print">Introductions give the traditional view first and say where scholars differ. Scripture itself is the guide.</p>
    </div>`;
  box
    .querySelectorAll("[data-bi-ch]")
    .forEach((x) => x.addEventListener("click", () => goPassage(book, Number(x.dataset.biCh))));
  // The start of every book opens with its synopsis, like the first page of a book in a study Bible.
  box.open = chapter === 1 && Boolean(b);
  box.classList.toggle("bi-start", chapter === 1);
  box.hidden = false;
}

/* ---------- Study buttons above the passage ---------- */
// Setting the stage, Background, Cross-references, and When and where each open in their own
// window over the passage, with ✕ and "Back to <passage>" so nobody loses their place.
// A cross-reference opens right in the window; "Open beside my place" adds it as a tab.
export const SHEETS = {
  stage: [
    "📜",
    "Setting the stage",
    "The big picture first: who wrote this book, when, for whom, what it's about, and what happens in this chapter.",
  ],
  history: [
    "🏛️",
    "Background",
    "The history, culture and archaeology behind this chapter: what life was like then, and what was going on in the world. Each note says how firm the evidence is, and lists its sources.",
  ],
  xref: [
    "🔗",
    "Cross-references",
    "Other places in the Bible on the same subject. Scripture is the best explainer of Scripture. Tap one to read it right here; your place stays put.",
  ],
  where: [
    "🧭",
    "When and where",
    "When this happened, the world around it, and the places it names: a map with their Bible-times names (brown) and today's names (blue), and where each is today.",
  ],
};

export const studySheet = document.createElement("dialog");
let sheetBack = null; // what "‹ Back" inside the window returns to

// The frame of the study window: its title, its Close buttons and what's inside.
function sheetShell(icon, title, about, body) {
  const here = refName(store.get("last"));
  studySheet.innerHTML = `<div class="ws-head ss-head">${sheetBack ? `<button type="button" class="quiet-link ss-back" data-ss-back>‹ Back</button>` : ""}<h2><span aria-hidden="true">${icon}</span> ${esc(title)}</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <div class="ss-body">${about ? `<p class="notes-about">${esc(about)}</p>` : ""}${body}</div>
    <button type="button" class="ss-return" data-ss-close>✕ Close and go back to ${esc(here)}</button>`;
  studySheet
    .querySelectorAll(".ws-close, [data-ss-close]")
    .forEach((b) => b.addEventListener("click", () => studySheet.close()));
  studySheet.querySelector("[data-ss-back]")?.addEventListener("click", () => {
    const f = sheetBack;
    sheetBack = null;
    f();
  });
  studySheet.querySelector(".ss-body").scrollTop = 0;
  return studySheet.querySelector(".ss-body");
}

// Study notes read in short paragraphs (only the Bible runs long): a long one is broken between
// sentences, never after an initial or a shortened word such as "St." or "ch."
export function shortParas(text, most = 230) {
  const out = [];
  for (const para of String(text || "").split("\n\n")) {
    let part = "";
    for (const sentence of para.split(
      /(?<=(?<!\b(?:[A-Za-z]|St|Dr|Mr|Mrs|vs|cf|ca|ch|v|vv|No|Gen|Ex|Matt|Jr))[.?!]["”’)]*)\s+(?=["“‘(]?[A-Z])/,
    )) {
      if (part && part.length + sentence.length > most && sentence.length > 40) {
        out.push(part);
        part = sentence;
      } else part = part ? `${part} ${sentence}` : sentence;
    }
    if (part) out.push(part);
  }
  return out;
}

// Where a note comes from, folded into one small line until someone wants it.
export const sourcesFold = (links) =>
  `<details class="read-more"><summary>${links.length === 1 ? "Source" : `Sources (${links.length})`}</summary>${links.join("")}</details>`;

// A small label for how sure we are, such as "Debated".
const evTag = (k) =>
  k && EVIDENCE[k]
    ? `<span class="ev ev-${k}" title="${esc(EVIDENCE[k].tip)}">${esc(EVIDENCE[k].label)}</span>`
    : "";

// A list of notes, each with its sources folded away underneath.
function noteItemsHtml(n, items) {
  const srcKeys = Object.keys(n.sources || {});
  const more = (ids) =>
    ids?.some((k) => n.sources[k])
      ? sourcesFold(
          ids
            .filter((k) => n.sources[k])
            .map(
              (k) =>
                `<a href="${esc(sourceUrl(n.sources[k]))}" target="_blank" rel="noopener">${esc(
                  sourceText(n.sources[k])
                    .split(/ \(|, (?=\d)/)[0]
                    .replace(/\.$/, ""),
                )} ↗</a>`,
            ),
        )
      : "";
  return (
    items
      .map(
        (it) =>
          `<div class="note-item"><div class="note-head">${it.ref ? `<span class="vref">${esc(it.ref)}</span>` : ""}<strong>${esc(it.head || "")}</strong>${evTag(it.ev)}</div>${shortParas(
            it.text,
          )
            .map((x) => `<p>${linkRefs(esc(x))}</p>`)
            .join("")}${more(it.src)}</div>`,
      )
      .join("") + (srcKeys.length ? "" : "")
  );
}

// Links from one study window to the next.
function goDeeper(n, skip, sheets = []) {
  const SHEET_LINKS = { history: ["🏛️", "More detail: Background"], where: ["🧭", "Maps: When and where"] };
  const links = sheets
    .map(
      (k) =>
        `<button type="button" class="big-link" data-sheet-go="${k}">${SHEET_LINKS[k][0]} ${esc(SHEET_LINKS[k][1])} ›</button>`,
    )
    .join("");
  const opts = [
    ["verses", "📖", "Verse by verse"],
    ["words", "✍️", "Key words in the Hebrew or Greek"],
    ["views", "🎓", "Scholars and views"],
    ["strongs", "א", "Strong's concordance"],
    ["sources", "📚", "Sources"],
  ].filter(
    ([id]) =>
      id !== skip &&
      (id === "strongs" ||
        (id === "sources"
          ? Object.keys(n?.sources || {}).length
          : id === "words"
            ? n?.sections.some((x) => x.lang)
            : n?.sections.some((x) => x.id === id))),
  );
  return (
    (links ? `<div class="ss-links">${links}</div>` : "") +
    (opts.length
      ? `<div class="ss-deeper"><h3>Want to go deeper?</h3><p class="muted small-print">These are in the Reference &amp; Resources tab too.</p>${opts.map(([id, ic, l]) => `<button type="button" class="small" data-deeper="${id}">${ic} ${esc(l)}</button>`).join(" ")}</div>`
      : "")
  );
}

// Connects those links.
function wireDeeper(body) {
  body
    .querySelectorAll("[data-sheet-go]")
    .forEach((b) => b.addEventListener("click", () => openStudySheet(b.dataset.sheetGo)));
  body.querySelectorAll("[data-deeper]").forEach((b) =>
    b.addEventListener("click", () => {
      studySheet.close();
      const { book, chapter } = store.get("last");
      showRef();
      setNotesTab(b.dataset.deeper);
      renderNotes(book, chapter);
      $("#studyNotes")?.scrollIntoView({ block: "start", behavior: "smooth" });
    }),
  );
}

// Tapping a verse shows it in the same window, with a way back.
function wirePeeks(body, again) {
  body.querySelectorAll(".ref-link[data-peek]").forEach((b) =>
    b.addEventListener("click", () => {
      const [bk, c, v, end] = b.dataset.peek.split(".");
      showXref(
        {
          book: bk,
          chapter: Number(c),
          verse: Number(v) || 1,
          endC: Number(c),
          endV: Number(end) || Number(v) || 1,
          name: b.textContent.replace(/^📖\s*/, ""),
        },
        again,
      );
    }),
  );
}

// The four studies themselves, shown in the window above and in Reference & Resources.
export function studyPart(kind, book, chapter) {
  const n = notesFor(book, chapter);
  if (kind === "stage") {
    renderBookIntro(book, chapter);
    return (
      $("#bookIntro .bi-body")?.innerHTML ||
      `<p>There's no introduction for ${esc(BOOK_BY_ID[book].name)} yet.</p>`
    );
  }
  if (kind === "history") {
    const sec = n?.sections.find((x) => x.id === "history"),
      intro = INTROS[book],
      era = eraFor(book, chapter);
    const lead = intro?.setting
      ? `<p class="ss-lead"><strong>The setting of ${esc(BOOK_BY_ID[book].name)}:</strong> ${esc(intro.setting)}</p>`
      : "";
    return `${lead}${sec ? noteItemsHtml(n, sec.items) : `<p class="ss-lead"><strong>The world around it.</strong> ${esc(era.world)}</p>`}`;
  }
  if (kind === "xref")
    return `${
      n?.crossRefs?.length
        ? `<section class="xr-box"><h3>Key passages <small>The best places to start</small></h3>${byTestament(
            n.crossRefs,
            ([k]) => keyRef(k).book,
            ([k, ref, why]) =>
              `<button type="button" class="xref" data-xk="${k}" data-xname="${esc(ref)}"><strong>${esc(ref)}</strong><span>${esc(why)}</span></button>`,
            "xrefs",
          )}</section>`
        : ""
    }
      <section class="xr-box"><h3>Verse by verse <small>Tap a group to open it</small></h3><div id="ssXverse"><p class="muted small-print">Loading…</p></div></section>
      <p class="muted small-print">Verse cross-references are from OpenBible.info (CC BY), ranked by how many readers found them helpful.</p>`;
  return `${n?.map ? `<h3 class="ss-h">🗺️ Map: then and now</h3><div class="map-scroll">${mapSvg(n.map)}</div><p class="map-note" id="ssMapNote">Tap a place on the map to read about it.</p><p class="muted small-print">${esc(n.map.caption)} Brown names are what places were called in Bible times; blue names are what they're called today. Simplified from standard Bible atlases.</p>` : ""}${whereHtml(book, chapter)}`;
}

// Cross-references sorted into Old and New Testament, each under its own small label.
function byTestament(list, bookOf, html, cls) {
  const parts = [
    ["OT", "Old Testament"],
    ["NT", "New Testament"],
  ];
  return parts
    .map(([t, name]) => {
      const some = list.filter((x) => BOOK_BY_ID[bookOf(x)]?.testament === t);
      return some.length
        ? `<div class="xr-part"><h4>${name}</h4><div class="${cls}">${some.map(html).join("")}</div></div>`
        : "";
    })
    .join("");
}

// again: what "‹ Back" on a cross-reference returns to. leave: puts this panel or window away.
export function wireStudyPart(kind, body, book, chapter, again, leave) {
  wirePeeks(body, again);
  if (kind === "stage") {
    body.querySelectorAll("[data-bi-ch]").forEach((x) =>
      x.addEventListener("click", () => {
        leave();
        goPassage(book, Number(x.dataset.biCh));
      }),
    );
  } else if (kind === "xref") {
    body.querySelectorAll("[data-xk]").forEach((b) =>
      b.addEventListener("click", () => {
        const r = keyRef(b.dataset.xk);
        showXref(
          {
            book: r.book,
            chapter: r.chapter,
            verse: r.verse || 1,
            endC: r.chapter,
            endV: r.end || (r.verse ? r.verse : 3),
            name: b.dataset.xname,
          },
          again,
        );
      }),
    );
    loadXref(book, chapter).then((x) => {
      const box = body.querySelector("#ssXverse");
      if (!box?.isConnected) return;
      const vs = Object.keys(x || {})
        .map(Number)
        .filter((v) => x[v]?.length)
        .sort((a, b) => a - b);
      if (!vs.length) {
        box.innerHTML = `<p class="muted small-print">No verse cross-references for this chapter.</p>`;
        return;
      }
      // Ten verses to a group, only the first one open; each verse starts with its own first words.
      const last = store.get("last"),
        here = last.book === book && last.chapter === chapter;
      const row = (v) => {
        const words = here ? verseText(v).split(" ") : [];
        const start =
          words
            .slice(0, 8)
            .join(" ")
            .replace(/[,;:.]$/, "") + (words.length > 8 ? "…" : "");
        const links = x[v].slice(0, 4).map((key) => ({ key, ...parseXref(key) }));
        const link = (r) =>
          `<button type="button" class="ref-link" data-xs="${esc(r.key)}">${esc(r.name)}</button>`;
        return `<div class="ss-xv"><p><span class="ss-vn">Verse ${v}</span>${words.length > 1 ? ` <span class="ss-vw">${esc(start)}</span>` : ""}</p>${byTestament(links, (r) => r.book, link, "xr-links")}</div>`;
      };
      const groups = [];
      for (const v of vs) (groups[Math.floor((v - 1) / 10)] ||= []).push(v);
      box.innerHTML = groups
        .filter(Boolean)
        .map(
          (g, i) =>
            `<details class="xr-fold"${i ? "" : " open"}><summary>${g.length > 1 ? `Verses ${g[0]} to ${g.at(-1)}` : `Verse ${g[0]}`}</summary>${g.map(row).join("")}</details>`,
        )
        .join("");
      box
        .querySelectorAll("[data-xs]")
        .forEach((b) => b.addEventListener("click", () => showXref(parseXref(b.dataset.xs), again)));
    });
  } else if (kind === "where") {
    const n = notesFor(book, chapter);
    if (n?.map)
      body.querySelectorAll("[data-place]").forEach((g) => {
        const show = () => {
          const p = n.map.places[Number(g.dataset.place)];
          body.querySelectorAll(".map-place").forEach((y) => y.classList.toggle("is-on", y === g));
          body.querySelector("#ssMapNote").innerHTML =
            `<strong class="nm-then">${esc(p.then)}</strong>${p.now !== p.then ? ` <span class="nm-now">· today: ${esc(p.now)}</span>` : ""}<br>${esc(p.note)}`;
        };
        g.addEventListener("click", show);
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            show();
          }
        });
      });
    fillWhere(body, book, chapter);
  }
}

// Opens the study window for the chapter being read.
function openStudySheet(kind) {
  const { book, chapter } = store.get("last");
  const [icon, title, about] = SHEETS[kind];
  studySheet.dataset.kind = kind;
  sheetBack = null;
  const next = { stage: ["history", "where"], history: ["where"] }[kind];
  const body = sheetShell(
    icon,
    `${title}: ${refName({ book, chapter })}`,
    about,
    studyPart(kind, book, chapter) + (next ? goDeeper(notesFor(book, chapter), "", next) : ""),
  );
  wireStudyPart(
    kind,
    body,
    book,
    chapter,
    () => openStudySheet(kind),
    () => studySheet.close(),
  );
  if (next) wireDeeper(body);
  if (["history", "where"].includes(kind)) buddyNerd();
  if (!studySheet.open) studySheet.showModal();
}

// A cross-reference read right in the window, with a way back and a way to open it beside your place.
export async function showXref(r, back, { icon = "🔗", open = `📖 Open ${r.name} beside my place` } = {}) {
  sheetBack = back;
  const body = sheetShell(
    icon,
    r.name,
    "",
    `<div class="ss-passage"><p class="muted small-print">Loading…</p></div>
    <div class="ee-acts"><button type="button" class="small" data-ss-tab>${esc(open)}</button></div>`,
  );
  if (!studySheet.open) studySheet.showModal();
  body.querySelector("[data-ss-tab]").addEventListener("click", () => {
    studySheet.close();
    openPassageTab(r.book, r.chapter, r.verse);
  });
  let words = "";
  try {
    const html = (await getChapter(store.get("version"), r.book, r.chapter)).html;
    const last = r.endC === r.chapter ? Math.max(r.endV || r.verse, r.verse) : r.verse + 3;
    const parts = [];
    for (let v = r.verse; v <= Math.min(last, r.verse + 11); v += 1) {
      const t = verseFromHtml(html, v);
      if (t) parts.push(`<sup>${v}</sup>${esc(t)}`);
    }
    words = parts.join(" ");
  } catch {
    /* shown below */
  }
  const box = body.querySelector(".ss-passage");
  if (box?.isConnected)
    box.innerHTML = words
      ? `<p class="ss-words">${words}</p>`
      : `<p class="muted small-print">This passage couldn't load just now.</p>`;
}

// Read aloud folds into one small bar: Play is one tap, and "More" opens volume, speed,
// the sleep timer, repeat and Read to me. It stays open once someone opens it.
function syncListenFold() {
  const open = store.get("listenOpen") === true;
  $("#listenBar")?.classList.toggle("is-folded", !open);
  $("#listenMore")?.setAttribute("aria-expanded", String(open));
  if ($("#listenMore"))
    $("#listenMore").innerHTML = open
      ? `Fewer <span aria-hidden="true">▴</span>`
      : `More <span aria-hidden="true">▾</span><span class="sr-only"> read-aloud choices: volume, speed, sleep timer, repeat, read to me</span>`;
}

// A− and A+: the size of the Bible words, the same setting as in Settings, under Appearance.
function stepText(by) {
  const n = Math.max(15, Math.min(36, store.get("textSize") + by));
  keepingVerse(() => {
    store.set("textSize", n);
    applyAppearance();
  });
  if ($("#textSize")) $("#textSize").value = n;
  $("#textLess").disabled = n <= 15;
  $("#textMore").disabled = n >= 36;
}

// Adds the study window to the page. Runs once, when the app starts.
export function initStudySheet() {
  studySheet.className = "word-sheet study-sheet";
  studySheet.setAttribute("aria-label", "Study this passage");
  studySheet.addEventListener("click", (e) => {
    if (e.target === studySheet) studySheet.close();
  });
  document.body.append(studySheet);
  $("#textLess").addEventListener("click", () => stepText(-2));
  $("#textMore").addEventListener("click", () => stepText(2));
  $("#listenMore")?.addEventListener("click", () => {
    store.set("listenOpen", store.get("listenOpen") !== true);
    syncListenFold();
  });
  syncListenFold();
  document
    .querySelectorAll("[data-sheet]")
    .forEach((b) => b.addEventListener("click", () => openStudySheet(b.dataset.sheet)));
}
