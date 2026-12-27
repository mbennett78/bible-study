// The writing window for journal entries and notes, with its boxes, pictures and charts.
import { STICKERS, STICKER_GROUPS, stickerSvg } from "../art/stickers.js";
import { sampleChapters } from "../content/notes.js";
import { nextPrompt } from "../content/prompts.js";
import { $, esc } from "../core/dom.js";
import { PATH_BY_ID } from "../core/paths.js";
import { TAG_LINE, findPic, inlineHtml, picTag, placed, richToText, textToRich } from "../core/richtext.js";
import { store } from "../core/store.js";
import { getChapter } from "../core/text.js";
import { versionList } from "./bible-versions.js";
import { celebrate } from "./celebrations.js";
import { refKeyName } from "./find-verse.js";
import { inkSvg, openInk } from "./ink.js";
import { kindLocked, unlockForm } from "./journal-lock.js";
import {
  BOX_TONES,
  GUIDES,
  KIND,
  NOTE_FONTS,
  NOTE_KINDS,
  NOTE_LABEL,
  OPENERS,
  dayOf,
  entryLabel,
  guidesFor,
  onDay,
  renderJournal,
  renderJournalList,
  setEditing,
  stampNow,
  todayKey,
} from "./journal.js";
import { addMic } from "./microphone.js";
import { defaultHeading, renderNotesList } from "./my-notes.js";
import { printEntries } from "./note-paper.js";
import { fmtDate, keyRef } from "./my-reading.js";
import { findRefs } from "./passage-picker.js";
import { mapSvg } from "./maps.js";
import { notesFor, sanitize } from "./reader.js";
import { linkRefs, refButton, scanRefs, scriptureFromPaste } from "./scripture-links.js";
import { verseTextNodes } from "./verse-tools.js";

// The writing box for a new entry, or for one they tapped to read or change.
export let entryHost = null;

// The writing page for an entry. Besides the words, an entry can hold quoted verses (each with
// a comment, thought or question), stickers, photos, maps and simple charts. The Notes kind adds
// the lesson title, the teacher and the passage.
const QUOTE_TAGS = [
  ["comment", "💬", "Comment"],
  ["thought", "💭", "Thought"],
  ["question", "❓", "Question"],
];

// Has anything been written or added yet? Empty entries are never saved.
const entryHasContent = (f) =>
  Boolean(
    (f.text || "").trim() ||
    f.title?.trim() ||
    f.prayer?.trim() ||
    f.gratitude?.trim() ||
    f.quotes?.length ||
    f.pics?.length,
  );

// Optional callout styles for the comment on a verse: some fun, some classy. Each one prints too.
const CALLOUTS = [
  ["plain", "Plain"],
  ["classic", "✒️ Classic"],
  ["parchment", "📜 Parchment"],
  ["sticky", "🗒️ Sticky note"],
  ["bubble", "💭 Bubble"],
  ["floral", "🌸 Floral"],
];

// One verse card inside an entry, with its comment and its box style.
export function quoteCardHtml(q, i, editable = true) {
  const [, tagIcon, tagLabel] = QUOTE_TAGS.find(([t]) => t === (q.tag || "comment")) || QUOTE_TAGS[0];
  const look = CALLOUTS.some(([c]) => c === q.look) ? q.look : "plain";
  return `<div class="ee-quote" data-q="${i}"><blockquote>“${esc(q.text)}”</blockquote><cite>${esc(refKeyName(q.ref))}${q.ver ? ` (${esc(q.ver)})` : ""}</cite>
    ${
      editable
        ? `<div class="qtags" role="group" aria-label="What kind of note">${QUOTE_TAGS.map(([t, ic, l]) => `<button type="button" data-qtag="${t}" aria-pressed="${(q.tag || "comment") === t}">${ic} ${l}</button>`).join("")}</div>
    <div class="q-callout co-${look}">${look === "plain" ? "" : `<span class="co-tag">${tagIcon} ${tagLabel}</span>`}<textarea class="q-note" rows="1" placeholder="${q.tag === "question" ? "Your question about this verse…" : q.tag === "thought" ? "Your thought…" : "Your comment…"}">${esc(q.note || "")}</textarea></div>
    <div class="co-pick" role="group" aria-label="Callout box style (optional)"><span class="muted small-print">Box:</span>${CALLOUTS.map(([c, l]) => `<button type="button" data-colook="${c}" aria-pressed="${look === c}">${l}</button>`).join("")}</div>
    <button type="button" class="pic-x" data-qx="${i}" aria-label="Remove this verse">✕</button>`
        : !q.note
          ? ""
          : look === "plain"
            ? `<p class="q-note-read">${tagIcon} ${esc(q.note)}</p>`
            : `<div class="q-callout co-${look}"><span class="co-tag">${tagIcon} ${tagLabel}</span><p>${esc(q.note).replace(/\n/g, "<br>")}</p></div>`
    }</div>`;
}

// Draws a chart someone made: a Venn diagram, a timeline or a comparison.
function chartHtml(c) {
  const lines = (t) =>
    String(t || "")
      .split(/\n|,/)
      .map((x) => x.trim())
      .filter(Boolean);
  if (c.kind === "venn") {
    // Wrap each item to the width of its region, so words never run into the next circle.
    const wrap = (t, w) => {
      const out = [];
      let cur = "";
      for (const word of t.split(/\s+/)) {
        if (cur && (cur + " " + word).length > w) {
          out.push(cur);
          cur = word;
        } else cur = cur ? `${cur} ${word}` : word;
      }
      if (cur) out.push(cur);
      return out;
    };
    const col = (items, x, w) =>
      items
        .slice(0, 5)
        .flatMap((t) => wrap(t, w).slice(0, 2))
        .slice(0, 8)
        .map(
          (t, i) =>
            `<text x="${x}" y="${104 + i * 15}" text-anchor="middle">${esc(t.slice(0, w + 2))}</text>`,
        )
        .join("");
    return `<svg class="chart-venn" viewBox="0 0 440 250" role="img" aria-label="Venn diagram: ${esc(c.a || "")} and ${esc(c.b || "")}"><circle cx="160" cy="135" r="110" class="v1"/><circle cx="280" cy="135" r="110" class="v2"/>
      <text x="110" y="20" text-anchor="middle" class="vh">${esc(c.a || "")}</text><text x="330" y="20" text-anchor="middle" class="vh">${esc(c.b || "")}</text><text x="220" y="78" text-anchor="middle" class="vh">Both</text>
      ${col(lines(c.left), 105, 13)}${col(lines(c.both), 220, 11)}${col(lines(c.right), 335, 13)}</svg>`;
  }
  if (c.kind === "timeline")
    return `<ol class="chart-timeline">${lines(c.items)
      .map((t) => `<li><span class="tl-dot"></span>${esc(t)}</li>`)
      .join("")}</ol>`;
  return `<table class="chart-compare"><thead><tr><th>${esc(c.a || "")}</th><th>${esc(c.b || "")}</th></tr></thead><tbody>${Array.from({ length: Math.max(lines(c.left).length, lines(c.right).length) }, (_, i) => `<tr><td>${esc(lines(c.left)[i] || "")}</td><td>${esc(lines(c.right)[i] || "")}</td></tr>`).join("")}</tbody></table>`;
}

// Draws one picture in an entry, whatever kind it is (sticker, photo, map, chart, table or drawing).
export function picHtml(p, i, editable = true) {
  const x = editable
    ? `<button type="button" class="pic-x" data-px="${i}" aria-label="Remove">✕</button>`
    : "";
  if (p.t === "sticker") return `<div class="ee-pic is-sticker">${stickerSvg(p.id)}${x}</div>`;
  if (p.t === "photo")
    return `<div class="ee-pic is-photo"><img src="${esc(p.src)}" alt="${esc(p.alt || "Photo")}">${x}</div>`;
  if (p.t === "map") {
    const n = notesFor(...p.key.split(".").map((v, k) => (k ? Number(v) : v)));
    return n?.map
      ? `<div class="ee-pic is-map">${mapSvg(n.map)}<p class="muted small-print">Map: ${esc(refKeyName(p.key))}</p>${x}</div>`
      : "";
  }
  if (p.t === "box") {
    const [, ic, l] = BOX_TONES.find(([v]) => v === p.tone) || BOX_TONES[0];
    return `<div class="ee-pic is-box tone-${esc(p.tone || "key")}"><p class="nb-label">${ic} ${esc(l)}</p><p class="nb-text">${linkRefs(esc(p.text || "")).replace(/\n/g, "<br>")}</p>${editable ? `<button type="button" class="small chart-edit" data-bedit="${i}">Change</button>` : ""}${x}</div>`;
  }
  if (p.t === "table")
    return `<div class="ee-pic is-table"><table class="note-table">${(p.rows || []).map((r, ri) => `<tr>${r.map((c) => (ri ? `<td>${linkRefs(esc(c))}</td>` : `<th>${esc(c)}</th>`)).join("")}</tr>`).join("")}</table>${editable ? `<button type="button" class="small chart-edit" data-tedit="${i}">Change</button>` : ""}${x}</div>`;
  if (p.t === "ink")
    return `<div class="ee-pic is-ink${p.page ? " is-page" : ""}">${editable ? `<p class="ink-label">${p.page ? "📄 Page" : "✏️ Drawing"} ${esc(p.n)}</p>` : ""}${inkSvg(p, `data-ink="${inkKey(p)}"${editable ? ` data-iedit="${i}"` : ""}`)}${editable ? `<button type="button" class="small chart-edit" data-iedit="${i}">Change</button>` : ""}${x}</div>`;
  if (p.t === "chart")
    return `<div class="ee-pic is-chart"${editable ? ` data-chart="${i}"` : ""}>${chartHtml(p)}${editable ? `<button type="button" class="small chart-edit" data-cedit="${i}">Change</button>` : ""}${x}</div>`;
  return "";
}

// Drawings drawn on the page, so a copy for Google Docs can turn each into a picture.
export const INK_SEEN = new Map();

// A short name for a drawing on the page, so a tap can find it again.
const inkKey = (p) => {
  const k = `i${INK_SEEN.size}`;
  INK_SEEN.set(k, p);
  return k;
};

// The words with their formatting (bold, highlights, headings), and each picture in its place.
export function paraInk(t, pics, para) {
  const fmt = (chunk) =>
    chunk
      .split(/^## (.*)$/m)
      .map((c, i) =>
        i % 2
          ? `<h4 class="note-h">${inlineHtml(esc(c))}</h4>`
          : c.trim()
            ? inlineHtml(para(c.replace(/^\n+|\n+$/g, "")))
            : "",
      )
      .join("");
  if (!t) return "";
  const out = [];
  let buf = [];
  for (const line of String(t).split("\n")) {
    const m = line.match(TAG_LINE),
      p = m && findPic(pics, m[1], m[2]);
    if (p) {
      if (buf.join("\n").trim()) out.push(fmt(buf.join("\n")));
      buf = [];
      out.push(`<div class="ee-pics">${picHtml(p, 0, false)}</div>`);
    } else if (!m) buf.push(line);
  }
  if (buf.join("\n").trim()) out.push(fmt(buf.join("\n")));
  return out.join("");
}

// The pictures that aren't already placed in the words.
export const loosePics = (e) => (e.pics || []).filter((p) => !placed(e.text || "", p));

// Make a photo small enough to keep and sync: at most 720 pixels across.
function shrinkPhoto(file) {
  return new Promise((resolve, reject) => {
    const img = new Image(),
      url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 720 / Math.max(img.width, img.height));
      const c = Object.assign(document.createElement("canvas"), {
        width: Math.round(img.width * k),
        height: Math.round(img.height * k),
      });
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.68));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That picture couldn't be opened."));
    };
    img.src = url;
  });
}

// The text of a verse or verses ("John 3:16-18"), from the chosen version.
async function fetchVerses(text) {
  const r = findRefs(text)[0];
  if (!r || !r.chapter) throw new Error("Type a book, chapter and verse, like John 3:16.");
  const m = text.match(/:\s*(\d+)\s*(?:[-–]\s*(\d+))?/);
  const from = m ? Number(m[1]) : 1,
    to = m?.[2] ? Math.max(Number(m[2]), from) : from;
  const res = await getChapter(store.get("version"), r.book, r.chapter);
  const div = document.createElement("div");
  div.innerHTML = sanitize(res.html);
  const nodes = verseTextNodes(div);
  const out = [];
  for (let v = from; v <= Math.min(to, from + 9); v++)
    out.push((nodes.get(v) || []).map((n) => n.textContent).join(""));
  const quote = out.join(" ").replace(/\s+/g, " ").trim();
  if (!quote) throw new Error("That verse couldn't be found. Check the chapter and verse.");
  return {
    ref: `${r.book}.${r.chapter}.${from}${to > from ? `-${Math.min(to, from + 9)}` : ""}`,
    text: quote,
  };
}

// The name of the Bible version being read, such as "NASB".
const verLabel = () => (versionList().find(([x]) => x === store.get("version")) || ["", "NASB"])[1];

// Opens the writing window for a new entry (by kind) or a saved one (by id). It's the biggest
// function in the app, because everything here works on the one entry being written. In order:
//   1. Gather what the entry starts with, and draw the window.
//   2. The writing area: the words, and the cursor's place in them.
//   3. Saving as they type, and buttons for any verses they mention.
//   4. Verse cards, pictures, charts, tables and shaded boxes.
//   5. The toolbar: bold, highlights, fonts and things to add.
//   6. Photos, whether chosen, pasted or dropped in.
//   7. The Save, Close, Print and Delete buttons.
// "onDone" runs after Save, Close or Delete, for a window that has something to go back to.
export function openEntry(
  { id = null, kind = "day", ref = null, about = "", addQuote = null } = {},
  box = $("#entryEditor"),
  onDone = () => {},
) {
  if (!box) return;
  if (entryHost && entryHost !== box) entryHost.innerHTML = "";
  entryHost = box;
  // 1. What the entry starts with
  const e = id ? store.entry(id) : null;
  kind = e?.kind || kind;
  // Locked: ask for the passcode in the same spot, then carry on. The page is drawn again when it
  // unlocks, so look for the spot afresh.
  if (kindLocked(kind)) {
    const what = NOTE_KINDS.includes(kind) ? "notes" : "journal";
    box.parentElement?.querySelector(".wr-locked")?.remove(); // one way to unlock is enough
    box.replaceChildren(
      unlockForm(what, () =>
        openEntry({ id, kind, ref, about, addQuote }, document.getElementById(box.id) || box, onDone),
      ),
    );
    box.scrollIntoView({ block: "center" });
    return;
  }
  if (kind === "bible" && !ref)
    ref =
      e?.ref ||
      (() => {
        const { book, chapter } = store.get("last");
        return `${book}.${chapter}`;
      })();
  ref = ref || e?.ref || null;
  const newId = id || `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  about = e?.about || about; // the year of the resolution this is, or is about
  setEditing({ id: newId, kind, ref, about });
  const draft = {
    quotes: [...(e?.quotes || [])],
    pics: [...(e?.pics || [])],
    font: (e ? e.font : store.get("noteFont")) || "classic",
    opener: e?.opener || "My Day",
  };
  const wroteAt = e?.created ? new Date(e.created) : new Date();
  const isDay = kind === "day";
  const path = kind === "study" ? e?.path || store.get("activePath") || "" : "";
  if (kind === "study" && !ref && path) {
    const { book, chapter } = store.get("last");
    ref = `${book}.${chapter}`;
  }
  const noteKind = NOTE_KINDS.includes(kind);
  if (addQuote) draft.quotes.push({ tag: "comment", note: "", ...addQuote });
  const k = KIND[kind] || KIND.day;
  const when = e
    ? `${stampNow(new Date(e.created))}${e.updated && dayOf(e.updated) !== dayOf(e.created) ? ` · changed ${fmtDate(e.updated)}` : ""}`
    : stampNow();
  const church = kind === "church" || kind === "class";
  box.innerHTML = `<div class="entry-editor ee-${kind}">
      <p class="ee-head"><span aria-hidden="true">${k.icon}</span> <b id="eeKindLabel">${esc(noteKind ? NOTE_LABEL[kind] : isDay ? draft.opener : entryLabel({ kind, about }))}</b>${isDay && about ? ` <span class="muted">· 🌱 My ${esc(about)} resolution</span>` : ""}${path && PATH_BY_ID[path] ? ` <span class="muted">· ${esc(PATH_BY_ID[path].name || "")}</span>` : ""}${ref && !church ? ` <span class="muted">· ${esc(keyRef(ref).name)}</span>` : ""}</p>
      <div class="ee-when-row"><p class="ee-when">🕒 ${esc(when)}</p><label class="ee-date">📅 Date <input type="date" id="eeDate" value="${dayOf(wroteAt.toISOString())}" max="${todayKey()}"></label></div>
      ${isDay ? `<div class="ee-openers" role="group" aria-label="How this entry starts"><span class="muted small-print">Start with:</span> ${OPENERS.map((o) => `<button type="button" data-opener="${o}" aria-pressed="${draft.opener === o}">${o}</button>`).join("")}</div>` : ""}
      ${
        church
          ? `<div class="ee-church"><label class="field">${kind === "class" ? "Lesson title" : "Title"}<input id="eeTitle" type="text" autocomplete="off" value="${esc(e?.title || "")}" placeholder="For example: The Good Shepherd"></label>
        <label class="field">${kind === "class" ? "Teacher (or me, if I'm teaching)" : "Speaker or teacher (if there is one)"}<input id="eeSpeaker" type="text" autocomplete="off" value="${esc(e?.speaker || "")}"></label>
        <label class="field">Passage<input id="eePassage" type="text" autocomplete="off" value="${esc(e?.passage || "")}" placeholder="For example: John 10:1-18"></label></div>`
          : noteKind
            ? `<label class="field ee-heading">Heading<input id="eeTitle" type="text" autocomplete="off" value="${esc(e?.title || "")}" placeholder="${esc(defaultHeading({ kind, ref }))}"></label>`
            : ""
      }
      <div class="ee-quotes" id="eeQuotes"></div>
      <label class="ee-label" for="entryText" id="eeTextLabel">${church ? "Notes" : isDay ? `${esc(draft.opener)}…` : "Write here"}</label>
      ${
        noteKind || kind === "resolution"
          ? ""
          : `<div class="ee-idea"><button type="button" class="quiet-link" id="eeIdea">💭 Need an idea?</button><button type="button" class="quiet-link" id="eeGuide" aria-expanded="false">📋 Use a guide</button><p class="ee-prompt" id="eePrompt" hidden></p><div class="ee-guides" id="eeGuides" hidden>${guidesFor(
              kind,
            )
              .map(
                ([id, name, about]) =>
                  `<button type="button" data-guide="${id}"><b>${esc(name)}</b><small>${esc(about)}</small></button>`,
              )
              .join("")}</div></div>`
      }
      <div class="ee-bar" role="toolbar" aria-label="Writing tools">
        <button type="button" data-fmt="bold" aria-label="Bold" title="Bold"><b>B</b></button><button type="button" data-fmt="italic" aria-label="Italic" title="Italic"><i>I</i></button><button type="button" data-fmt="underline" aria-label="Underline" title="Underline"><u>U</u></button><button type="button" data-fmt="hl" aria-label="Highlight color" title="Highlight" aria-expanded="false"><span class="hl-swatch">🖍</span></button><button type="button" data-fmt="heading" aria-label="Heading" title="Heading">H</button><button type="button" data-fmt="list" aria-label="List item" title="List">•≡</button><span class="ee-bar-break"></span>${noteKind ? `<button type="button" data-fmt="font" aria-label="Writing style" title="Writing style" aria-expanded="false">Aa</button>` : ""}<button type="button" data-fmt="add" class="ee-addbtn" aria-expanded="false">＋ Add</button><button type="button" data-fmt="kb" class="ee-kb" aria-label="Done typing: put the keyboard away" title="Put the keyboard away">⌨︎ Done</button><button type="button" class="ee-barsave" data-fmt="save">💾 Save</button>
      </div>
      <div class="ee-bar-more" id="eeHl" hidden><span class="muted small-print">Highlight the words you picked:</span>${[
        ["y", "Yellow"],
        ["g", "Green"],
        ["b", "Blue"],
        ["p", "Pink"],
      ]
        .map(([c, l]) => `<button type="button" class="nh-btn nh-${c}" data-hl="${c}">${l}</button>`)
        .join("")}<button type="button" class="small" data-hl="">No highlight</button></div>
      ${noteKind ? `<div class="ee-bar-more ee-fonts" id="eeFonts" role="group" aria-label="Writing style" hidden>${NOTE_FONTS.map(([f, l]) => `<button type="button" class="nf-${f}" data-font="${f}" aria-pressed="${draft.font === f}">${l}</button>`).join("")}</div>` : ""}
      <div class="ee-bar-more ee-tools" id="eeAdd" role="group" aria-label="Add to this entry" hidden>
        <p class="muted small-print">Added where your cursor is in the writing:</p>
        <button type="button" data-tool="sticker">🎨 Pictures &amp; arrows</button><button type="button" data-tool="box">▭ Shaded box</button><button type="button" data-tool="verse">📖 Quote a verse</button>
        <button type="button" data-tool="ink">✏️ Draw or write</button><button type="button" data-tool="inkpage">📄 Handwriting page</button><button type="button" data-tool="photo">📷 Photo</button><button type="button" data-tool="map">🗺️ Map</button><button type="button" data-tool="chart">📊 Chart</button><button type="button" data-tool="table">▦ Table</button>
        <input type="file" id="eePhoto" accept="image/*" hidden>
      </div>
      <div class="ee-panel" id="eePanel" hidden></div>
      <div id="entryRich" class="ee-rich nf-${esc(draft.font)}" contenteditable="true" role="textbox" aria-multiline="true" aria-labelledby="eeTextLabel" data-ph="${esc(k.ph)}" spellcheck="true"></div>
      <textarea id="entryText" class="nf-${esc(draft.font)}" hidden tabindex="-1" aria-hidden="true">${esc(e?.text || "")}</textarea>
      <p class="ee-kbtip muted small-print" hidden>On an iPad, a small floating keyboard can be made full size again: pinch it outward with two fingers.</p>
      <div class="ee-refs" id="eeRefs" aria-live="polite"></div>
      ${
        isDay
          ? `<div class="ee-extra" id="eePrayerBox" ${(e?.prayer || "").trim() ? "" : "hidden"}><label class="ee-label" for="eePrayer">🙏 Prayer</label><textarea id="eePrayer" rows="3" placeholder="Who and what are you praying for?">${esc(e?.prayer || "")}</textarea></div>
      <div class="ee-extra" id="eeGratBox" ${(e?.gratitude || "").trim() ? "" : "hidden"}><label class="ee-label" for="eeGrat">❀ Thankful for</label><textarea id="eeGrat" rows="3" placeholder="What are you thankful for today?">${esc(e?.gratitude || "")}</textarea></div>
      <div class="ee-add-extra"><button type="button" class="small" data-extra="eePrayerBox" ${(e?.prayer || "").trim() ? "hidden" : ""}>＋ Add a prayer</button><button type="button" class="small" data-extra="eeGratBox" ${(e?.gratitude || "").trim() ? "hidden" : ""}>＋ Add what I'm thankful for</button><span class="muted small-print">Only if you want to.</span></div>`
          : ""
      }
      <div class="ee-pics" id="eePics"></div>
      ${kind === "prayer" ? `<label class="answered"><input type="checkbox" id="entryAnswered" ${e?.answered ? "checked" : ""}> God answered this prayer${e?.answered ? ` <span class="muted">· ${fmtDate(e.answered)}</span>` : ""}</label>` : ""}
      <div class="ee-acts ee-main-acts"><button class="ee-save" id="entrySave">💾 Save entry</button><button class="small" id="entryPrint">🖨 Print, PDF or Google Docs</button><button class="small" id="entryCancel">✕ Close</button>${e ? `<button class="small danger" id="entryDelete">🗑 Delete</button>` : ""}</div>
      <p class="muted small-print ee-save-note">Your words are kept as you type. 💾 Save entry finishes it; then it's listed ${noteKind ? "in My Notes" : "in your journal"}, where you can open it again to read, change, print or delete it.</p>
      <p class="ee-msg" id="entryMsg" role="status"></p></div>`;
  const panel = $("#eePanel"),
    msg = (t) => {
      $("#entryMsg").textContent = t;
    };
  // 2. The writing area.
  // The writing area shows the words as they'll look (bold, highlights, pictures in place),
  // and the text behind it (in #entryText) is what's kept, printed and sent.
  const rich = $("#entryRich"),
    mirror = $("#entryText");
  const picIndex = (p) => draft.pics.indexOf(p);
  const showRich = (v) => {
    rich.innerHTML = textToRich(v, draft.pics, (p) => picHtml(p, picIndex(p)));
    rich.classList.toggle("is-empty", !v.trim());
  };
  const ta = {
    get value() {
      return mirror.value;
    },
    set value(v) {
      mirror.value = v;
      showRich(v);
    },
    focus() {
      rich.focus();
    },
    setSelectionRange() {
      placeCaretAtEnd();
    },
    addEventListener: (...a) => rich.addEventListener(...a),
    dispatchEvent: (ev) => rich.dispatchEvent(ev),
    after: (n) => rich.after(n),
    set className(c) {
      rich.className = `ee-rich ${c}`;
      mirror.className = c;
    },
  };
  const placeCaretAtEnd = () => {
    rich.focus();
    const r = document.createRange();
    r.selectNodeContents(rich.lastElementChild || rich);
    r.collapse(false);
    const sel = getSelection();
    sel.removeAllRanges();
    sel.addRange(r);
  };
  // Every picture gets a number and a place in the words; any that had none go at the end.
  const nextN = (p) =>
    1 + Math.max(0, ...draft.pics.filter((x) => x !== p && x.t === p.t).map((x) => Number(x.n) || 0));
  {
    let v = e?.text || "";
    for (const p of draft.pics)
      if (!placed(v, p)) {
        if (p.n == null || draft.pics.some((x) => x !== p && x.n === p.n && picTag(x) === picTag(p)))
          p.n = nextN(p);
        v = `${v.replace(/\s+$/, "")}${v.trim() ? "\n" : ""}${picTag(p)}`;
      }
    mirror.value = v;
    showRich(v);
  }
  // Read the words back out of the writing area; a picture whose place was deleted goes too.
  const sync = () => {
    mirror.value = richToText(rich);
    draft.pics = draft.pics.filter((p) => placed(mirror.value, p));
    rich.classList.toggle("is-empty", !mirror.value.trim());
  };
  rich.addEventListener("input", sync);
  // The cursor's place, kept so the toolbar and pictures know where to work.
  let lastRange = null;
  const saveRange = () => {
    if (!rich.isConnected) {
      document.removeEventListener("selectionchange", saveRange);
      return;
    }
    const sel = getSelection();
    if (sel.rangeCount && rich.contains(sel.getRangeAt(0).startContainer))
      lastRange = sel.getRangeAt(0).cloneRange();
  };
  document.addEventListener("selectionchange", saveRange);
  const restoreRange = () => {
    if (!lastRange || !rich.contains(lastRange.startContainer)) {
      placeCaretAtEnd();
      saveRange();
      return;
    }
    const sel = getSelection();
    sel.removeAllRanges();
    sel.addRange(lastRange);
  };
  // Pasted words come in plain (no stray fonts or colors from a website).
  rich.addEventListener("paste", (ev) => {
    const t = ev.clipboardData?.getData("text/plain");
    if (!t) return;
    ev.preventDefault();
    document.execCommand("insertText", false, t);
  });
  // Put a picture's block where the cursor is: after the line it's on.
  const blockAt = (node) => {
    while (node && node.parentNode !== rich) node = node.parentNode;
    return node;
  };
  function placeTag(tag) {
    const at =
      lastRange && rich.contains(lastRange.startContainer) ? blockAt(lastRange.startContainer) : null;
    const tpl = document.createElement("div");
    tpl.innerHTML = textToRich(tag, draft.pics, (p) => picHtml(p, picIndex(p)));
    const blockEl = tpl.firstElementChild;
    if (at && at !== rich) {
      const empty =
        at.nodeType === 1 &&
        !at.classList.contains("ee-inl") &&
        !at.textContent.trim() &&
        !at.querySelector(".ee-inl");
      if (empty) at.replaceWith(blockEl);
      else at.after(blockEl);
    } else rich.append(blockEl);
    let next = blockEl.nextElementSibling;
    if (!next || next.classList.contains("ee-inl")) {
      next = Object.assign(document.createElement("div"), { innerHTML: "<br>" });
      blockEl.after(next);
    }
    const r = document.createRange();
    r.setStart(next, 0);
    r.collapse(true);
    lastRange = r;
    sync();
    blockEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  // A writing prompt, one at a time. Tap again for another. It never types anything for you.
  $("#eeIdea")?.addEventListener("click", () => {
    const p = $("#eePrompt");
    p.textContent = nextPrompt(kind, p.textContent);
    p.hidden = false;
    $("#eeIdea").textContent = "💭 Another idea";
  });
  // A journaling guide (like SOAP or ACTS): it adds the headings, and they write under each one.
  $("#eeGuide")?.addEventListener("click", () => {
    const g = $("#eeGuides");
    g.hidden = !g.hidden;
    $("#eeGuide").setAttribute("aria-expanded", String(!g.hidden));
  });
  box.querySelectorAll("[data-guide]").forEach((b) =>
    b.addEventListener("click", () => {
      const text = GUIDES[b.dataset.guide].text,
        had = ta.value.trimEnd();
      ta.value = had ? `${had}\n\n${text}` : text;
      const first = ta.value.indexOf(":", had.length) + 1;
      ta.focus();
      ta.setSelectionRange(first + 1, first + 1);
      ta.dispatchEvent(new Event("input", { bubbles: true }));
      $("#eeGuides").hidden = true;
      $("#eeGuide").setAttribute("aria-expanded", "false");
    }),
  );
  addMic(box.querySelector(".entry-editor"), ta);
  // 3. Saving. This gathers everything in the window into one entry.
  const fields = () => ({
    kind,
    text: ta.value.trim(),
    ...(ref ? { ref } : {}),
    ...(about ? { about } : {}),
    quotes: draft.quotes,
    pics: draft.pics,
    created: onDay($("#eeDate")?.value || dayOf(wroteAt.toISOString()), wroteAt),
    ...(isDay
      ? {
          opener: draft.opener,
          prayer: ($("#eePrayer")?.value || "").trim(),
          gratitude: ($("#eeGrat")?.value || "").trim(),
        }
      : {}),
    ...(noteKind ? { font: draft.font } : {}),
    ...(path ? { path } : {}),
    ...(church
      ? {
          title: $("#eeTitle").value.trim(),
          speaker: $("#eeSpeaker").value.trim(),
          passage: $("#eePassage").value.trim(),
        }
      : noteKind
        ? { title: $("#eeTitle").value.trim() }
        : {}),
  });
  // Verses typed in the note become buttons that open the passage, without leaving the note.
  const drawRefs = () => {
    const out = box.querySelector("#eeRefs");
    if (!out) return; // the note was saved or closed meanwhile
    const found = scanRefs(`${$("#eePassage")?.value || ""} ${ta.value}`).slice(0, 10);
    out.innerHTML = found.length
      ? `<span class="muted small-print">Verses in this note:</span> ${found.map((r) => refButton(r)).join(" ")}`
      : "";
  };
  // Words are never lost: everything is kept as they go, and Save finishes the entry.
  const keep = () => {
    const f = fields();
    if (!entryHasContent(f)) return false;
    store.saveEntry(newId, f);
    return true;
  };
  // Waits for a short pause in the typing before saving.
  let t = 0;
  const keepSoon = () => {
    clearTimeout(t);
    t = setTimeout(() => {
      if (keep()) msg("Kept as you go. Tap Save when you're done.");
    }, 700);
  };
  // 4. Verse cards: draws them, and connects their tags, boxes and comments.
  const drawQuotes = () => {
    const q = $("#eeQuotes");
    q.innerHTML = draft.quotes.map((x, i) => quoteCardHtml(x, i)).join("");
    q.querySelectorAll("[data-qtag]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.closest("[data-q]").dataset.q);
        draft.quotes[i].tag = b.dataset.qtag;
        drawQuotes();
        keep();
      }),
    );
    q.querySelectorAll("[data-colook]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.closest("[data-q]").dataset.q);
        draft.quotes[i].look = b.dataset.colook;
        drawQuotes();
        keep();
      }),
    );
    const grow = (n) => {
      n.style.height = "auto";
      n.style.height = `${n.scrollHeight + 2}px`;
    };
    q.querySelectorAll(".q-note").forEach((n) => {
      requestAnimationFrame(() => grow(n));
      n.addEventListener("input", () => grow(n));
    });
    q.querySelectorAll(".q-note").forEach((n) =>
      n.addEventListener("input", () => {
        draft.quotes[Number(n.closest("[data-q]").dataset.q)].note = n.value;
        keepSoon();
      }),
    );
    q.querySelectorAll("[data-qx]").forEach((b) =>
      b.addEventListener("click", () => {
        draft.quotes.splice(Number(b.dataset.qx), 1);
        drawQuotes();
        keep();
      }),
    );
  };
  // Pictures live in the words; this redraws each one in its place (after a change).
  const drawPics = () => {
    rich.querySelectorAll(".ee-inl").forEach((blk) => {
      const m = blk.dataset.tag.match(TAG_LINE);
      const p = m && findPic(draft.pics, m[1], m[2]);
      if (p) blk.innerHTML = picHtml(p, picIndex(p));
      else blk.remove();
    });
    sync();
  };
  // Buttons on a picture: remove it, or change it.
  rich.addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (!b || !rich.contains(b)) return;
    ev.preventDefault();
    if (b.dataset.px != null) {
      b.closest(".ee-inl")?.remove();
      sync();
      keep();
      msg("Taken out.");
    } else if (b.dataset.iedit != null)
      drawInk(draft.pics[Number(b.dataset.iedit)].page, Number(b.dataset.iedit));
    else if (b.dataset.cedit != null) chartForm(Number(b.dataset.cedit));
    else if (b.dataset.tedit != null) tableForm(Number(b.dataset.tedit));
    else if (b.dataset.bedit != null) boxForm(Number(b.dataset.bedit));
  });
  rich.addEventListener("click", (ev) => {
    const svg = ev.target.closest("svg[data-iedit]");
    if (svg && rich.contains(svg))
      drawInk(draft.pics[Number(svg.dataset.iedit)].page, Number(svg.dataset.iedit));
  });
  // Adds a picture where the cursor was.
  const addPic = (pic) => {
    pic.n = nextN(pic);
    draft.pics.push(pic);
    placeTag(picTag(pic));
    keep();
    msg("Added ✓ It's in your writing where the cursor was.");
  };
  // Handwriting or a drawing goes where the cursor was in the words.
  async function drawInk(page, editAt = -1) {
    const old = editAt >= 0 ? draft.pics[editAt] : null;
    const n =
      old?.n || 1 + Math.max(0, ...draft.pics.filter((p) => p.t === "ink").map((p) => Number(p.n) || 0));
    const out = await openInk(old || { t: "ink", page, n });
    if (!out) return;
    if (!out.s.length) {
      if (old) {
        const tag = picTag(old);
        rich.querySelectorAll(".ee-inl").forEach((b) => {
          if (b.dataset.tag === tag) b.remove();
        });
        sync();
        keep();
      }
      return;
    }
    if (old) {
      draft.pics[editAt] = out;
      drawPics();
      keep();
      msg("Drawing kept ✓");
      return;
    }
    draft.pics.push(out);
    placeTag(picTag(out));
    keep();
    msg("Added ✓ It's in your writing where the cursor was.");
  }
  const closePanel = () => {
    panel.hidden = true;
    panel.innerHTML = "";
  };
  // The form for making or changing a chart.
  function chartForm(editAt = -1) {
    const c = editAt >= 0 ? draft.pics[editAt] : { kind: "venn" };
    const f = (id, label, v, multi, ph = "") =>
      multi
        ? `<label class="field">${label}<textarea id="${id}" rows="3" placeholder="${esc(ph)}">${esc(v || "")}</textarea></label>`
        : `<label class="field">${label}<input id="${id}" type="text" value="${esc(v || "")}" placeholder="${esc(ph)}"></label>`;
    const body = (kd) =>
      kd === "venn"
        ? `${f("cA", "Left circle", c.a, false, "Moses")}${f("cB", "Right circle", c.b, false, "Jesus")}${f("cL", "Only on the left (one per line)", c.left, true)}${f("cBoth", "In both", c.both, true)}${f("cR", "Only on the right", c.right, true)}`
        : kd === "timeline"
          ? f(
              "cItems",
              "Events in order (one per line)",
              c.items,
              true,
              "Creation\nThe flood\nAbraham's call",
            )
          : `${f("cA", "Left heading", c.a, false, "Law")}${f("cB", "Right heading", c.b, false, "Grace")}${f("cL", "Left points (one per line)", c.left, true)}${f("cR", "Right points", c.right, true)}`;
    panel.hidden = false;
    panel.innerHTML = `<div class="chart-kinds" role="group">${[
      ["venn", "◎ Venn circles"],
      ["timeline", "➝ Timeline"],
      ["compare", "▥ Compare"],
    ]
      .map(([v, l]) => `<button type="button" data-ck="${v}" aria-pressed="${c.kind === v}">${l}</button>`)
      .join("")}</div>
      <div id="cBody">${body(c.kind)}</div><div class="ee-acts"><button type="button" class="small" id="cDone">${editAt >= 0 ? "Update chart" : "Add chart"}</button><button type="button" class="small" id="cCancel">Cancel</button></div>`;
    panel.querySelectorAll("[data-ck]").forEach((b) =>
      b.addEventListener("click", () => {
        c.kind = b.dataset.ck;
        panel.querySelectorAll("[data-ck]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        $("#cBody").innerHTML = body(c.kind);
      }),
    );
    $("#cCancel").addEventListener("click", closePanel);
    $("#cDone").addEventListener("click", () => {
      const v = (id) => panel.querySelector(`#${id}`)?.value ?? "";
      const chart =
        c.kind === "timeline"
          ? { t: "chart", kind: "timeline", items: v("cItems") }
          : {
              t: "chart",
              kind: c.kind,
              a: v("cA"),
              b: v("cB"),
              left: v("cL"),
              right: v("cR"),
              ...(c.kind === "venn" ? { both: v("cBoth") } : {}),
            };
      if (editAt >= 0) {
        draft.pics[editAt] = chart;
        drawPics();
        keep();
      } else addPic(chart);
      closePanel();
    });
  }
  // A simple table: the first row is the heading row.
  function tableForm(editAt = -1) {
    const rows =
      editAt >= 0
        ? draft.pics[editAt].rows.map((r) => [...r])
        : [
            ["Verse", "What it says", "What it means to me"],
            ["", "", ""],
            ["", "", ""],
          ];
    const draw = () => {
      panel.hidden = false;
      panel.innerHTML = `<div class="table-edit" role="group" aria-label="Table"><table>${rows.map((r, i) => `<tr>${r.map((c, j) => `<td><input type="text" data-cell="${i}.${j}" value="${esc(c)}" aria-label="${i ? `Row ${i}` : "Heading"}, column ${j + 1}" ${i ? "" : 'class="th"'}></td>`).join("")}</tr>`).join("")}</table></div>
        <div class="ee-acts"><button type="button" class="small" data-tadd="row">＋ Row</button><button type="button" class="small" data-tadd="col" ${rows[0].length >= 5 ? "disabled" : ""}>＋ Column</button><button type="button" class="small" data-tadd="less" ${rows.length <= 2 ? "disabled" : ""}>－ Row</button></div>
        <div class="ee-acts"><button type="button" class="small" id="tDone">${editAt >= 0 ? "Update table" : "Add table"}</button><button type="button" class="small" id="tCancel">Cancel</button></div>`;
      panel.querySelectorAll("[data-cell]").forEach((inp) =>
        inp.addEventListener("input", () => {
          const [i, j] = inp.dataset.cell.split(".").map(Number);
          rows[i][j] = inp.value;
        }),
      );
      panel.querySelectorAll("[data-tadd]").forEach((b) =>
        b.addEventListener("click", () => {
          if (b.dataset.tadd === "row") rows.push(rows[0].map(() => ""));
          if (b.dataset.tadd === "col") rows.forEach((r) => r.push(""));
          if (b.dataset.tadd === "less") rows.pop();
          draw();
        }),
      );
      $("#tCancel").addEventListener("click", closePanel);
      $("#tDone").addEventListener("click", () => {
        const table = { t: "table", rows: rows.filter((r, i) => !i || r.some((c) => c.trim())) };
        if (editAt >= 0) {
          draft.pics[editAt] = table;
          drawPics();
          keep();
        } else addPic(table);
        closePanel();
      });
    };
    draw();
    panel.querySelector("[data-cell]")?.focus();
  }
  // A shaded box: a key point, something to remember, a question or a prayer.
  function boxForm(editAt = -1) {
    const b = editAt >= 0 ? { ...draft.pics[editAt] } : { tone: "key", text: "" };
    panel.hidden = false;
    panel.innerHTML = `<div class="chart-kinds" role="group">${BOX_TONES.map(([v, ic, l]) => `<button type="button" data-tone="${v}" aria-pressed="${b.tone === v}">${ic} ${l}</button>`).join("")}</div>
      <label class="field">What goes in the box<textarea id="boxText" rows="3">${esc(b.text || "")}</textarea></label>
      <div class="ee-acts"><button type="button" class="small" id="bDone">${editAt >= 0 ? "Update box" : "Add box"}</button><button type="button" class="small" id="bCancel">Cancel</button></div>`;
    panel.querySelectorAll("[data-tone]").forEach((x) =>
      x.addEventListener("click", () => {
        b.tone = x.dataset.tone;
        panel.querySelectorAll("[data-tone]").forEach((y) => y.setAttribute("aria-pressed", String(y === x)));
      }),
    );
    $("#bCancel").addEventListener("click", closePanel);
    $("#bDone").addEventListener("click", () => {
      const box = { t: "box", tone: b.tone, text: $("#boxText").value.trim() };
      if (!box.text) {
        $("#boxText").focus();
        return;
      }
      if (editAt >= 0) {
        draft.pics[editAt] = box;
        drawPics();
        keep();
      } else addPic(box);
      closePanel();
    });
    $("#boxText").focus();
  }
  // What each button in the "Add" menu does.
  const tools = {
    box() {
      boxForm();
    },
    table() {
      tableForm();
    },
    verse() {
      panel.hidden = false;
      panel.innerHTML = `<form class="jump-row" id="eeVerseForm"><input id="eeVerseIn" type="text" placeholder="John 3:16, or Psalm 23:1-3" autocomplete="off"><button class="small" type="submit">Add</button></form>
        <p class="muted small-print">Type where it is, and its words are copied into your entry from your Bible. Or, while you read, tap a verse number and choose Add to notes.</p>`;
      $("#eeVerseIn").focus();
      $("#eeVerseForm").addEventListener("submit", async (ev) => {
        ev.preventDefault();
        msg("Looking up the verse…");
        try {
          const q = await fetchVerses($("#eeVerseIn").value);
          draft.quotes.push({ ...q, ver: verLabel(), tag: "comment", note: "" });
          drawQuotes();
          keep();
          closePanel();
          msg("Verse added ✓");
        } catch (err) {
          msg(err.message || "That verse couldn't be found.");
        }
      });
    },
    sticker() {
      panel.hidden = false;
      let grp = "people";
      const draw = () => {
        panel.innerHTML = `<div class="sticker-tabs" role="tablist">${STICKER_GROUPS.map(([g, l]) => `<button type="button" role="tab" data-sg="${g}" aria-selected="${g === grp}">${l}</button>`).join("")}</div>
          <div class="sticker-grid">${Object.entries(STICKERS)
            .filter(([, v]) => v[0] === grp)
            .map(
              ([sid, v]) =>
                `<button type="button" class="sticker-pick" data-sid="${sid}" title="${esc(v[1])}">${stickerSvg(sid)}<span>${esc(v[1])}</span></button>`,
            )
            .join("")}</div>
          <button type="button" class="small" id="stDone">Done</button>`;
        panel.querySelectorAll("[data-sg]").forEach((b) =>
          b.addEventListener("click", () => {
            grp = b.dataset.sg;
            draw();
          }),
        );
        panel.querySelectorAll("[data-sid]").forEach((b) =>
          b.addEventListener("click", () => {
            closePanel();
            addPic({ t: "sticker", id: b.dataset.sid });
          }),
        );
        $("#stDone").addEventListener("click", closePanel);
      };
      draw();
    },
    photo() {
      $("#eePhoto").click();
    },
    ink() {
      closePanel();
      drawInk(false);
    },
    inkpage() {
      closePanel();
      drawInk(true);
    },
    map() {
      panel.hidden = false;
      const maps = sampleChapters().filter(
        (key) => keyRef(key) && notesFor(keyRef(key).book, keyRef(key).chapter)?.map,
      );
      panel.innerHTML = `<p class="muted small-print">Add a study map to this entry:</p><div class="row">${maps.map((key) => `<button type="button" class="small" data-mapkey="${key}">${esc(keyRef(key).name)}</button>`).join("")}</div>`;
      panel.querySelectorAll("[data-mapkey]").forEach((b) =>
        b.addEventListener("click", () => {
          addPic({ t: "map", key: b.dataset.mapkey });
          closePanel();
        }),
      );
    },
    chart() {
      chartForm();
    },
  };
  box.querySelectorAll("[data-tool]").forEach((b) =>
    b.addEventListener("click", () => {
      if (!panel.hidden && panel.dataset.tool === b.dataset.tool) {
        closePanel();
        return;
      }
      panel.dataset.tool = b.dataset.tool;
      openMenu("");
      tools[b.dataset.tool]();
      if (b.dataset.tool !== "photo") panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }),
  );
  // The toolbar: it keeps the cursor where it was, so formatting lands on the words picked.
  const menus = { hl: $("#eeHl"), font: $("#eeFonts"), add: $("#eeAdd") };
  // 5. The toolbar's menus open one at a time.
  const openMenu = (name) => {
    for (const [k, el] of Object.entries(menus)) {
      if (!el) continue;
      const on = k === name && el.hidden;
      el.hidden = !on;
      box.querySelector(`[data-fmt="${k}"]`)?.setAttribute("aria-expanded", String(on));
    }
  };
  box.querySelector(".ee-bar").addEventListener("pointerdown", (ev) => {
    if (ev.target.closest("button")) ev.preventDefault();
  });
  const blockOfCaret = () => {
    const sel = getSelection();
    return sel.rangeCount ? blockAt(sel.getRangeAt(0).startContainer) : null;
  };
  // Bold, italic, headings and lists.
  box.querySelectorAll("[data-fmt]").forEach((b) =>
    b.addEventListener("click", () => {
      const f = b.dataset.fmt;
      if (f === "save") {
        $("#entrySave").click();
        return;
      }
      if (f === "kb") {
        rich.blur();
        document.activeElement?.blur?.();
        openMenu("");
        msg("Keyboard put away. Tap in your writing to type again.");
        return;
      }
      if (menus[f] !== undefined) {
        if (f !== "add") restoreRange();
        openMenu(f);
        return;
      }
      restoreRange();
      if (f === "bold" || f === "italic" || f === "underline") document.execCommand(f);
      else if (f === "heading") {
        const blk = blockOfCaret();
        document.execCommand("formatBlock", false, blk && /^H\d$/.test(blk.nodeName) ? "div" : "h3");
      } else if (f === "list") {
        const blk = blockOfCaret();
        if (blk && blk !== rich && !blk.classList?.contains("ee-inl")) {
          const tn = document.createTreeWalker(blk, NodeFilter.SHOW_TEXT).nextNode();
          if (tn && tn.textContent.startsWith("• ")) tn.textContent = tn.textContent.slice(2);
          else if (tn) tn.textContent = `• ${tn.textContent}`;
          else {
            blk.innerHTML = "• ";
            const r = document.createRange();
            r.setStart(blk.firstChild, 2);
            r.collapse(true);
            getSelection().removeAllRanges();
            getSelection().addRange(r);
          }
        }
      }
      sync();
      saveRange();
      keepSoon();
    }),
  );
  // Highlight colors.
  box.querySelectorAll("[data-hl]").forEach((b) =>
    b.addEventListener("click", () => {
      restoreRange();
      const sel = getSelection();
      if (!sel.rangeCount || sel.isCollapsed) {
        msg("First pick the words to highlight: press and hold a word, then drag.");
        return;
      }
      const range = sel.getRangeAt(0);
      // Take off any highlight already there, then add the new color.
      rich.querySelectorAll("mark").forEach((m) => {
        if (range.intersectsNode(m)) m.replaceWith(...m.childNodes);
      });
      if (b.dataset.hl) {
        const words = sel.toString();
        document.execCommand("insertHTML", false, `<mark class="nh-${b.dataset.hl}">${esc(words)}</mark>`);
      }
      rich.normalize();
      sync();
      keepSoon();
      openMenu("");
    }),
  );
  // On an iPad, a tip about the small floating keyboard.
  if (/iPad/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1))
    box.querySelector(".ee-kbtip").hidden = false;
  // 6. Shrinks a photo to a sensible size, then adds it.
  const addPhotoFile = async (file) => {
    if (!file) return;
    const photos = store
      .allEntries()
      .reduce((n, x) => n + (x.pics || []).filter((p) => p.t === "photo").length, 0);
    if (photos >= 60) {
      msg(
        "You've added 60 photos to your journal, the most it can keep and sync. Remove an older one to add more.",
      );
      return;
    }
    msg("Adding the photo…");
    try {
      addPic({
        t: "photo",
        src: await shrinkPhoto(file),
        alt: /^image\.\w+$/i.test(file.name || "")
          ? "Pasted picture"
          : (file.name || "Picture").replace(/\.[^.]+$/, ""),
      });
    } catch (err) {
      msg(err.message);
    }
  };
  $("#eePhoto").addEventListener("change", async (ev) => {
    const file = ev.target.files?.[0];
    ev.target.value = "";
    await addPhotoFile(file);
  });
  // Pasting or dropping a picture (copied from Photos, a website or another app) adds it like
  // the Photo button does. Pasted words go into the box as usual.
  const imagesIn = (dt) => [...(dt?.files || [])].filter((f) => f.type.startsWith("image/"));
  const editorEl = box.querySelector(".entry-editor");
  editorEl.addEventListener("paste", async (ev) => {
    const imgs = imagesIn(ev.clipboardData);
    if (!imgs.length) return;
    if (!ev.clipboardData.getData("text/plain")) ev.preventDefault();
    for (const f of imgs.slice(0, 4)) await addPhotoFile(f);
  });
  editorEl.addEventListener("dragover", (ev) => {
    if ([...(ev.dataTransfer?.items || [])].some((i) => i.kind === "file")) ev.preventDefault();
  });
  editorEl.addEventListener("drop", async (ev) => {
    const imgs = imagesIn(ev.dataTransfer);
    if (!imgs.length) return;
    ev.preventDefault();
    for (const f of imgs.slice(0, 4)) await addPhotoFile(f);
  });
  // Everything is connected, so draw what's there.
  drawQuotes();
  drawPics();
  drawRefs();
  if (addQuote) keep();
  let rt = 0;
  ta.addEventListener("input", () => {
    keepSoon();
    clearTimeout(rt);
    rt = setTimeout(drawRefs, 500);
  });
  // Pasted a verse from another Bible app or website? Offer to make it a verse card, keeping
  // the words exactly as pasted, with room for a comment in a callout box.
  ta.addEventListener("paste", (ev) => {
    const pasted = ev.clipboardData?.getData("text/plain") || "";
    const card = scriptureFromPaste(pasted);
    if (!card) return;
    setTimeout(() => {
      const offer =
        $("#eeVerseOffer") ||
        Object.assign(document.createElement("div"), { id: "eeVerseOffer", className: "ee-verse-offer" });
      offer.innerHTML = `<span>That looks like ${esc(refKeyName(card.ref))}. Make it a verse card you can comment on?</span><button type="button" class="small" data-vo="yes">📖 Make a verse card</button><button type="button" class="small quiet-link" data-vo="no">Keep as typed</button>`;
      ta.after(offer);
      offer.querySelector('[data-vo="yes"]').addEventListener("click", () => {
        const at = ta.value.lastIndexOf(pasted);
        if (at >= 0)
          ta.value = (ta.value.slice(0, at) + ta.value.slice(at + pasted.length)).replace(/\n{3,}/g, "\n\n");
        draft.quotes.push({ ...card, tag: "comment", note: "" });
        offer.remove();
        drawQuotes();
        drawRefs();
        keep();
        msg("Verse card added ✓");
        $("#eeQuotes .ee-quote:last-child .q-note")?.focus();
      });
      offer.querySelector('[data-vo="no"]').addEventListener("click", () => offer.remove());
    }, 0);
  });
  box.querySelectorAll("#eeTitle, #eeSpeaker, #eePassage, #eePrayer, #eeGrat").forEach((i) =>
    i.addEventListener("input", () => {
      keepSoon();
      if (i.id === "eePassage") drawRefs();
    }),
  );
  $("#eeDate")?.addEventListener("change", () => {
    if ($("#eeDate").value > todayKey()) $("#eeDate").value = todayKey();
    keep();
  });
  // The title, the date, the openers, the extra boxes and the font
  box.querySelectorAll("[data-opener]").forEach((b) =>
    b.addEventListener("click", () => {
      draft.opener = b.dataset.opener;
      box.querySelectorAll("[data-opener]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      $("#eeKindLabel").textContent = draft.opener;
      $("#eeTextLabel").textContent = `${draft.opener}…`;
      keep();
    }),
  );
  box.querySelectorAll("[data-extra]").forEach((b) =>
    b.addEventListener("click", () => {
      const x = $(`#${b.dataset.extra}`);
      x.hidden = false;
      b.hidden = true;
      x.querySelector("textarea").focus();
    }),
  );
  box.querySelectorAll("[data-font]").forEach((b) =>
    b.addEventListener("click", () => {
      draft.font = b.dataset.font;
      store.set("noteFont", draft.font);
      box.querySelectorAll("[data-font]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      ta.className = `nf-${draft.font}`;
      openMenu("");
      keep();
    }),
  );
  // 7. Save: finish the entry, and show it in its list.
  $("#entrySave").addEventListener("click", () => {
    clearTimeout(t);
    const f = fields();
    if (!entryHasContent(f)) {
      msg("Write something first, then tap Save.");
      ta.focus();
      return;
    }
    const ans = $("#entryAnswered");
    const was = store.entry(newId);
    store.saveEntry(newId, {
      ...f,
      ...(ans ? { answered: ans.checked ? was?.answered || new Date().toISOString() : "" } : {}),
    });
    if (ans?.checked && !was?.answered) celebrate("small");
    setEditing(null);
    box.innerHTML = `<p class="ee-saved" role="status">Saved ✓ ${esc(stampNow())}. ${box.id === "notesEditor" ? "It's in your notes below." : noteKind ? "It's in My Notes." : "It's in your journal below."}</p>`;
    renderJournalList(newId);
    renderNotesList(newId);
    if (box.id === "chapterEntryHost") {
      renderJournal();
      $("#chapterEntryHost").innerHTML =
        `<p class="ee-saved" role="status">Saved ✓ ${esc(stampNow())}. It's listed below, and in Notes.</p>`;
    }
    onDone();
  });
  // Close: keep what's written, and put the window away.
  $("#entryCancel").addEventListener("click", () => {
    clearTimeout(t);
    keep();
    setEditing(null);
    box.innerHTML = "";
    renderJournalList();
    renderNotesList();
    if (box.id === "chapterEntryHost") renderJournal();
    onDone();
  });
  $("#entryPrint")?.addEventListener("click", () => {
    keep();
    const saved = store.entry(newId);
    if (saved) printEntries([{ id: newId, ...saved }]);
    else msg("Write something first, then print.");
  });
  // Delete: the first tap asks, the second one does it.
  $("#entryDelete")?.addEventListener("click", () => {
    const btn = $("#entryDelete");
    if (btn.dataset.sure !== "1") {
      btn.dataset.sure = "1";
      btn.textContent = "Tap again to delete";
      return;
    }
    clearTimeout(t); // or words typed a moment ago would bring it back
    store.deleteEntry(id);
    setEditing(null);
    box.innerHTML = `<p class="ee-saved" role="status">Deleted.</p>`;
    renderJournalList();
    renderNotesList();
    if (box.id === "chapterEntryHost") renderJournal();
    onDone();
  });
  box.scrollIntoView({ block: "start", behavior: "smooth" });
  if (!e && !addQuote) (church ? $("#eeTitle") : ta).focus();
  if (addQuote) setTimeout(() => box.querySelector(".q-note")?.focus({ preventScroll: true }), 300);
}
