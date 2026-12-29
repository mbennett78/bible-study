// What happens when a verse number is tapped: highlights, bookmarks, notes, cross-references.
import { markNoteTab } from "./drawers.js";
import { openMyNotes } from "./everything-written.js";
import { aboutChapter } from "./note-passages.js";
import { openVersePic } from "../art/versepic.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { plainText } from "../core/richtext.js";
import { store } from "../core/store.js";
import { journalLocked, notesLocked, openEntries } from "./journal-lock.js";
import { getChapter } from "../core/text.js";
import { versionList } from "./bible-versions.js";
import { entryHost, openEntry } from "./entry-editor.js";
import { openHeart } from "./heart.js";
import { verseFromHtml } from "./home.js";
import { dayOf, editing, todayKey } from "./journal.js";
import { fmtDate } from "./my-reading.js";
import { showView } from "./navigation.js";
import { goPassage, openPassageTab } from "./open-passages.js";
import { notesFor, refName, sanitize } from "./reader.js";
import { renderNotes, setNotesTab, showRef } from "./resources.js";
import { scanRefs } from "./scripture-links.js";
import { loadStrongs } from "./strongs.js";
import { origCard, wireOrig } from "./word-study.js";

/* ---------- Tap a verse number: highlight, bookmark, write a note, copy or share ---------- */
const HL_COLORS = [
  ["yellow", "Yellow"],
  ["green", "Green"],
  ["blue", "Blue"],
  ["pink", "Pink"],
];

// Every verse number in the text.
export const verseMarkEls = () =>
  [...$("#reader").querySelectorAll(".v, .verse-num, .chapter-num, [data-number]")].filter(
    (m) => !m.closest(".footnotes"),
  );

// The number written on it. A chapter number counts as verse 1.
export const markNum = (m) =>
  m.classList.contains("chapter-num") ? 1 : parseInt(m.dataset.number || m.textContent, 10) || 0;

// The text nodes of each verse, in order.
export function verseTextNodes(readerEl) {
  const walker = document.createTreeWalker(readerEl, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode: (n) =>
      n.nodeType === 1 &&
      n.matches(".offline-note, .word-tip, .footnotes, sup, .v, .verse-num, .chapter-num, [data-number]")
        ? n.matches(".v, .verse-num, .chapter-num, [data-number]")
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });
  const byVerse = new Map();
  let verse = 1;
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.nodeType === 1) {
      if (n.matches(".v, .verse-num, .chapter-num, [data-number]")) {
        const num = markNum(n);
        if (num) verse = num;
      }
      continue;
    }
    if (n.parentElement.closest(".v, .verse-num, .chapter-num, [data-number], .footnotes, sup")) continue;
    if (!n.textContent.trim() && !/^[ \u00a0]+$/.test(n.textContent)) continue; // keep spaces between words, skip line breaks between paragraphs
    if (!byVerse.has(verse)) byVerse.set(verse, []);
    byVerse.get(verse).push(n);
  }
  return byVerse;
}

// The words of one verse.
export function verseText(v) {
  return (verseTextNodes($("#reader")).get(v) || [])
    .map((n) => n.textContent)
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

// Draw the highlights and bookmarks saved for this chapter.
export function applyVerseMarks(book, chapter) {
  const readerEl = $("#reader");
  if (!readerEl) return;
  readerEl.querySelectorAll("mark.hl").forEach((m) => m.replaceWith(...m.childNodes));
  readerEl
    .querySelectorAll(".is-bookmarked, .has-note, .has-mine")
    .forEach((m) => m.classList.remove("is-bookmarked", "has-note", "has-mine"));
  // A small dot after a verse number: blue-green for a study note, gold for one of your own notes.
  // Verses quoted in a note or named in its words (like "Genesis 12:4") count too.
  const mine = new Set(
    openEntries().flatMap((e) => [
      ...(e.quotes || []).map((q) => String(q.ref).split("-")[0]),
      ...scanRefs(`${e.passage || ""} ${plainText(e.text)}`)
        .filter((r) => r.book === book && r.chapter === chapter && r.verse)
        .flatMap((r) =>
          Array.from(
            { length: Math.min(30, Math.max(1, (r.end || r.verse) - r.verse + 1)) },
            (_, i) => `${r.book}.${r.chapter}.${r.verse + i}`,
          ),
        ),
    ]),
  );
  showMyNotesHere(book, chapter);
  for (const el of verseMarkEls()) {
    const v = markNum(el);
    if (!v) continue;
    if (verseNoteFor(book, chapter, v)?.start === v) el.classList.add("has-note");
    if (mine.has(`${book}.${chapter}.${v}`)) el.classList.add("has-mine");
  }
  const marks = store.chapterMarks(book, chapter);
  if (!Object.keys(marks).length) return;
  const nodes = verseTextNodes(readerEl);
  for (const [v, m] of Object.entries(marks)) {
    if (m.color)
      for (const n of nodes.get(Number(v)) || []) {
        const mk = Object.assign(document.createElement("mark"), { className: `hl hl-${m.color}` });
        mk.dataset.v = v;
        n.replaceWith(mk);
        mk.append(n);
      }
    if (m.bookmark)
      verseMarkEls()
        .find((x) => markNum(x) === Number(v))
        ?.classList.add("is-bookmarked");
  }
}

// A small 📝 at the top corner of the chapter, with how many notes they've written about it, in the
// Study Bible and in Bible only. Tap it to read them. The ＋ Note tab shows the same number, so it's
// still in view further down the chapter.
export function showMyNotesHere(book, chapter) {
  let chip = $("#myNotesHere");
  if (!chip) {
    chip = Object.assign(document.createElement("button"), {
      type: "button",
      id: "myNotesHere",
      className: "my-notes-here",
    });
    $("#reader").before(chip);
    chip.addEventListener("click", () => openMyNotes({ here: true }));
  }
  const old = notesLocked() || journalLocked() ? null : store.journalEntry(book, chapter);
  const n =
    openEntries().filter((e) => e.kind !== "devotion" && aboutChapter(e, book, chapter)).length +
    (["text", "prayer", "gratitude"].some((k) => old?.[k]?.trim()) ? 1 : 0);
  const say = `${n} note${n === 1 ? "" : "s"} on ${refName({ book, chapter })}`;
  chip.hidden = !n;
  chip.innerHTML = `<span aria-hidden="true">📝</span> ${n}`;
  chip.setAttribute("aria-label", `Read my ${say}`);
  chip.title = say;
  markNoteTab(n);
}

// The verse-by-verse study note that covers a verse ("2:7", "2:1-3" or "2:1, 5"), if any.
export function verseNoteFor(book, chapter, v) {
  const sec = notesFor(book, chapter)?.sections?.find((x) => x.id === "verses");
  if (!sec) return null;
  let best = null;
  for (const it of sec.items) {
    const m = String(it.ref || "").match(/^(\d+):(\d+)(?:\s*[-–]\s*(\d+))?/);
    if (!m || Number(m[1]) !== Number(chapter)) continue;
    const start = Number(m[2]),
      end = Number(m[3] || m[2]);
    if (v >= start && v <= end) return { ...it, start, end };
    if (start <= v && (!best || start > best.start) && v - start <= 3)
      best = { ...it, start, end, near: true };
  }
  return best;
}

const verseSheet = document.createElement("dialog");

// Opens the window for one verse, with its colors, note, cross-references and buttons.
export function openVerseSheet(v) {
  const { book, chapter } = store.get("last");
  const ref = `${BOOK_BY_ID[book].name} ${chapter}:${v}`;
  const text = verseText(v);
  const m = store.verseMark(book, chapter, v) || {};
  const vNote = verseNoteFor(book, chapter, v);
  const ver = (versionList().find(([x]) => x === store.get("version")) || ["", "NASB"])[1];
  verseSheet.innerHTML = `<div class="ws-head"><h2>${esc(ref)}</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    ${text ? `<p class="vs-text">${esc(text.length > 260 ? `${text.slice(0, 260)}…` : text)}</p>` : ""}
    ${vNote && !vNote.near ? `<div class="vs-note"><p class="vs-label">Study note</p><strong>${esc(vNote.head)}</strong><p>${esc(vNote.text.length > 420 ? `${vNote.text.slice(0, 420)}…` : vNote.text)}</p><button type="button" class="small" data-act="notes">All verse notes</button></div>` : ""}
    <details class="vs-more vs-xref" hidden><summary>Cross-references</summary><div class="vs-xlist"></div><p class="muted small-print">Tap one to read it here. From OpenBible.info's cross-references (CC BY), ranked by how many readers found them helpful.</p></details>
    <details class="vs-more vs-orig" hidden><summary>${BOOK_BY_ID[book].testament === "OT" ? "Hebrew" : "Greek"} words in this verse</summary><div class="vs-olist"></div><p class="muted small-print ws-credit">Word tagging: STEPBible.org, Tyndale House Cambridge (CC BY). Definitions: James Strong (1890).</p></details>
    ${versionList().length > 1 ? `<details class="vs-more vs-compare"><summary>Compare versions</summary><div class="vs-clist"><p class="muted small-print">Loading…</p></div></details>` : ""}
    <p class="vs-label">Highlight</p>
    <div class="vs-colors">${HL_COLORS.map(([c, label]) => `<button type="button" class="vs-color hl-${c}" data-color="${c}" aria-pressed="${m.color === c}" aria-label="${label}">${m.color === c ? "✓" : ""}</button>`).join("")}
      <button type="button" class="vs-clear" data-color="" ${m.color ? "" : "disabled"}>No color</button></div>
    <div class="vs-acts">
      <button type="button" class="vs-act" data-act="bookmark" aria-pressed="${Boolean(m.bookmark)}"><span aria-hidden="true">🔖</span>${m.bookmark ? "Bookmarked ✓" : "Bookmark"}</button>
      <button type="button" class="vs-act" data-act="note"><span aria-hidden="true">📝</span>Add to notes</button>
      <button type="button" class="vs-act" data-add-lesson="verse:${book}.${chapter}.${v}"><span aria-hidden="true">🎓</span>Add to a lesson</button>
      <button type="button" class="vs-act" data-act="copy"><span aria-hidden="true">📋</span>Copy</button>
      ${text ? `<button type="button" class="vs-act" data-act="heart"><span aria-hidden="true">🧠</span>Learn by heart</button>` : ""}
      <button type="button" class="vs-act" data-act="share"><span aria-hidden="true">↗</span>Share</button>
    </div>
    <p class="vs-msg muted small-print" role="status"></p>
    <p class="muted small-print">Find these again in Bible study, under My study path, My reading, Saved.</p>`;
  const msg = verseSheet.querySelector(".vs-msg");
  verseSheet.querySelector(".ws-close").addEventListener("click", () => verseSheet.close());
  verseSheet.querySelectorAll("[data-color]").forEach((b) =>
    b.addEventListener("click", () => {
      store.setVerseMark(book, chapter, v, { color: b.dataset.color });
      applyVerseMarks(book, chapter);
      verseSheet.close();
    }),
  );
  // What each button does: bookmark, copy, share, write a note and so on
  const quote = `“${text}” ${ref} (${ver})`;
  verseSheet.querySelectorAll("[data-act]").forEach((b) =>
    b.addEventListener("click", async () => {
      const act = b.dataset.act;
      if (act === "bookmark") {
        store.setVerseMark(book, chapter, v, { bookmark: !m.bookmark });
        applyVerseMarks(book, chapter);
        verseSheet.close();
      } else if (act === "notes") {
        verseSheet.close();
        showRef();
        setNotesTab("verses");
        renderNotes(book, chapter);
        $("#refPanel")?.scrollIntoView({ block: "start", behavior: "smooth" });
      } else if (act === "note") {
        const quote = { ref: `${book}.${chapter}.${v}`, text, ver };
        // Writing church notes (or any entry) right now? Offer to add it there.
        const open =
          editing && entryHost?.isConnected && entryHost.querySelector(".entry-editor") ? editing : null;
        const today = openEntries().find((x) => x.kind === "church" && dayOf(x.created) === todayKey());
        const choices = [
          open && ["open", "The note I'm writing"],
          today &&
            (!open || open.id !== today.id) && [
              "church",
              `Today's notes${today.title ? `: ${today.title}` : ""}`,
            ],
          ["new", `A new note on ${BOOK_BY_ID[book].name} ${chapter}`],
        ].filter(Boolean);
        const go = (where) => {
          verseSheet.close();
          if (!$("#chapterEntryHost")) {
            showView("notes");
            openEntry({ kind: "note", ref: `${book}.${chapter}`, addQuote: quote }, $("#notesEditor"));
            return;
          }
          if (where === "open") {
            openEntry({ id: open.id, kind: open.kind, ref: open.ref, addQuote: quote }, entryHost);
            return;
          }
          if (where === "church") {
            showView("journal");
            setTimeout(() => openEntry({ id: today.id, addQuote: quote }), 150);
            return;
          }
          showRef();
          setNotesTab("mine");
          renderNotes(book, chapter);
          $("#refPanel")?.scrollIntoView({ block: "start", behavior: "smooth" });
          openEntry({ kind: "note", ref: `${book}.${chapter}`, addQuote: quote }, $("#chapterEntryHost"));
        };
        if (choices.length === 1) go("new");
        else {
          msg.innerHTML = `<span class="vs-where">Add it to:</span> ${choices.map(([w, l]) => `<button type="button" class="small" data-where="${w}">${esc(l)}</button>`).join(" ")}`;
          msg
            .querySelectorAll("[data-where]")
            .forEach((b) => b.addEventListener("click", () => go(b.dataset.where)));
        }
      } else if (act === "heart") {
        verseSheet.close();
        openHeart({ ref, text, ver });
      } else if (act === "copy") {
        try {
          await navigator.clipboard.writeText(quote);
          msg.textContent = "Copied ✓";
        } catch {
          msg.textContent = "Copying isn't allowed here. Press and hold the verse to copy it instead.";
        }
      } else if (act === "share") {
        // Share the words, or a picture of the verse (like a verse image) to send or save.
        msg.innerHTML = `<span class="vs-where">Share:</span> ${navigator.share ? `<button type="button" class="small" data-share="words">The words</button> ` : ""}${text ? `<button type="button" class="small" data-share="pic">🖼 A verse picture</button>` : ""}`;
        msg.querySelector('[data-share="words"]')?.addEventListener("click", async () => {
          try {
            await navigator.share({ text: quote });
          } catch {
            /* they closed the share sheet */
          }
        });
        msg.querySelector('[data-share="pic"]')?.addEventListener("click", () => {
          verseSheet.close();
          openVersePic({ ref, text, ver });
        });
      }
    }),
  );
  // Compare versions: this verse in each version the family has, side by side (like a parallel Bible).
  verseSheet.querySelector(".vs-compare")?.addEventListener("toggle", async (e) => {
    const box = e.currentTarget.querySelector(".vs-clist");
    if (!e.currentTarget.open || box.dataset.done) return;
    box.dataset.done = "1";
    const rows = await Promise.all(
      versionList().map(async ([id, label]) => {
        try {
          const res = await getChapter(id, book, chapter);
          const div = document.createElement("div");
          div.innerHTML = sanitize(res.html);
          const t = (verseTextNodes(div).get(v) || [])
            .map((n) => n.textContent)
            .join("")
            .replace(/\s+/g, " ")
            .trim();
          return `<p class="vs-cver${id === store.get("version") ? " is-mine" : ""}"><b>${esc(label)}</b> ${t ? esc(t) : `<span class="muted">Not found in this version.</span>`}</p>`;
        } catch {
          return `<p class="vs-cver"><b>${esc(label)}</b> <span class="muted">Couldn't load this version right now.</span></p>`;
        }
      }),
    );
    box.innerHTML = rows.join("");
  });
  fillVerseTools(book, chapter, v);
  if (!verseSheet.isConnected) document.body.append(verseSheet); // added when first used, after the word sheet
  if (!verseSheet.open) verseSheet.showModal();
}

/* ---------- Cross-references and the original words, for every verse ---------- */
const xrefCache = {};

// The cross-references of a chapter, fetched once.
export function loadXref(book, chapter) {
  const k = `${book}.${chapter}`;
  if (!xrefCache[k])
    xrefCache[k] = fetch(`data/xref/${k}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((d) => {
        if (!d) delete xrefCache[k];
        return d;
      });
  return xrefCache[k];
}

// "JHN.7.47-50" or "GEN.1.31-2:3" → the parts and a name to show.
export function parseXref(s) {
  const [b, c, rest] = s.split(".");
  const [v, end] = rest.split("-");
  const [endC, endV] = end?.includes(":")
    ? end.split(":").map(Number)
    : [Number(c), end ? Number(end) : Number(v)];
  const name = `${BOOK_BY_ID[b]?.name || b} ${c}:${v}${end ? `-${end}` : ""}`;
  return { book: b, chapter: Number(c), verse: Number(v), endC, endV, name };
}

// Adds the cross-references and the original words, once they've loaded.
async function fillVerseTools(book, chapter, v) {
  const me = `${book}.${chapter}.${v}`;
  verseSheet.dataset.v = me;
  const [x, rows] = await Promise.all([loadXref(book, chapter), loadStrongs(book, chapter)]);
  if (verseSheet.dataset.v !== me) return; // another verse was opened meanwhile
  const xbox = verseSheet.querySelector(".vs-xref"),
    obox = verseSheet.querySelector(".vs-orig");
  const refs = (x?.[String(v)] || []).map(parseXref);
  if (xbox && refs.length) {
    xbox.hidden = false;
    xbox.querySelector("summary").textContent = `Cross-references (${refs.length})`;
    xbox.querySelector(".vs-xlist").innerHTML = refs
      .map(
        (r, i) =>
          `<div class="vs-x"><button type="button" class="vs-xbtn" data-x="${i}" aria-expanded="false">${esc(r.name)}</button><div class="vs-xtext" hidden></div></div>`,
      )
      .join("");
    xbox.querySelectorAll("[data-x]").forEach((b) =>
      b.addEventListener("click", async () => {
        const r = refs[Number(b.dataset.x)],
          box = b.nextElementSibling;
        const open = b.getAttribute("aria-expanded") !== "true";
        b.setAttribute("aria-expanded", String(open));
        box.hidden = !open;
        if (!open || box.dataset.done) return;
        box.innerHTML = `<p class="muted small-print">Loading…</p>`;
        let words = "";
        try {
          const html = (await getChapter(store.get("version"), r.book, r.chapter)).html;
          const last = r.endC === r.chapter ? r.endV : r.verse + 2;
          const parts = [];
          for (let n = r.verse; n <= Math.min(last, r.verse + 5); n += 1) {
            const t = verseFromHtml(html, n);
            if (t) parts.push(t);
          }
          words = parts.join(" ") + (last > r.verse + 5 || r.endC !== r.chapter ? " …" : "");
        } catch {
          /* shown below */
        }
        box.dataset.done = words ? "1" : "";
        box.innerHTML = `${words ? `<p class="vs-xwords">${esc(words)}</p>` : `<p class="muted small-print">This verse couldn't load just now.</p>`}<button type="button" class="small" data-go>Go to ${esc(r.name)}</button>`;
        box.querySelector("[data-go]").addEventListener("click", () => {
          verseSheet.close();
          openPassageTab(r.book, r.chapter, r.verse);
        });
      }),
    );
  }
  const words = (rows || []).filter((r) => r[5]?.includes(v)).sort((a, b) => (a[6] ? 1 : 0) - (b[6] ? 1 : 0));
  if (obox && words.length) {
    obox.hidden = false;
    obox.querySelector("summary").textContent =
      `${BOOK_BY_ID[book].testament === "OT" ? "Hebrew" : "Greek"} words in this verse (${words.length})`;
    obox.querySelector(".vs-olist").innerHTML = words.map((r) => origCard(r)).join("");
    wireOrig(obox);
  }
}

// Every verse someone has highlighted or bookmarked, newest first (My reading, Saved).
export function renderVerseMarks() {
  const el = $("#verseMarksList");
  if (!el) return;
  const all = store.allVerseMarks();
  el.innerHTML = `<h2 class="home-h">Saved verses</h2>${
    all.length
      ? all
          .map((x) => {
            const [b, c, v] = x.key.split(".");
            return `<button class="log-row vm-row" data-vm="${esc(x.key)}"><strong>${x.color ? `<span class="vm-dot hl-${x.color}" aria-hidden="true"></span>` : ""}${x.bookmark ? "🔖 " : ""}${esc(BOOK_BY_ID[b]?.name || b)} ${c}:${v}</strong><small>${x.bookmark && x.color ? "Bookmarked and highlighted" : x.bookmark ? "Bookmarked" : "Highlighted"} · ${fmtDate(x.updated)}</small></button>`;
          })
          .join("")
      : `<p class="empty">Tap a verse number while you read to highlight or bookmark a verse. It will be kept here.</p>`
  }<h2 class="home-h">Favorite chapters</h2>`;
  el.querySelectorAll("[data-vm]").forEach((b) =>
    b.addEventListener("click", async () => {
      const [bk, c, v] = b.dataset.vm.split(".");
      await goPassage(bk, Number(c), Number(v));
    }),
  );
}

// Tapping a verse number opens its window. Runs once, when the app starts.
export function initVerseTools() {
  verseSheet.className = "word-sheet verse-sheet";
  verseSheet.setAttribute("aria-label", "Verse");
  verseSheet.addEventListener("click", (e) => {
    if (e.target === verseSheet) verseSheet.close();
  });
  $("#reader").addEventListener("click", (e) => {
    const m = e.target.closest?.(".v, .verse-num, .chapter-num, [data-number]");
    if (!m || !$("#reader").contains(m)) return;
    const v = markNum(m);
    if (v) openVerseSheet(v);
  });
}
