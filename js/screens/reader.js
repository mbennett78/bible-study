// The reading page: opens a chapter, cleans up its text and marks it read.
import { friend, passageStrip } from "../art/art.js";
import {
  bookNotesReady,
  loadBookNotes,
  notesFor as shortNotes,
  sourceText,
  sourceUrl,
} from "../content/notes.js";
import { OLD_BOOKS, VERSE_NOTES, verseNotesReady } from "../content/verse-notes.js";
import { authEnabled, getFamilyKey, isOrganizer } from "../core/auth.js";
import { BOOKS, BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { pathChapters } from "../core/paths.js";
import { chunksFrom } from "../core/speech.js";
import { store } from "../core/store.js";
import { bibleGatewayUrl, esvAudioUrl, getChapter, reportFums, saveAhead } from "../core/text.js";
import { signedInUser } from "./account.js";
import { resetChat } from "./buddy-chat.js";
import { buddy, buddyFeelsPassage } from "./buddy-visits.js";
import { celebrate, friendWhich, setFriendWhich } from "./celebrations.js";
import { renderMargin } from "./drawers.js";
import { setFollowKey, updateFollow } from "./follow-along.js";
import { revealSetting } from "./settings-layout.js";
import { applyInvite } from "./invite.js";
import { renderJournal } from "./journal.js";
import { updateFavorite, updateVisitLine } from "./my-reading.js";
import { showView } from "./navigation.js";
import { tabFollows } from "./open-passages.js";
import { placeOpened, restorePlace } from "./place.js";
import { storyReady, turnButtons } from "./story-pages.js";
import { updateTriviaHint } from "./quick-check.js";
import { driveOn, reader, syncNarrator, syncPlayBtn, updateDrive } from "./read-aloud.js";
import { split, splitSwap } from "./read-modes.js";
import { renderNotes } from "./resources.js";
import { splitContent } from "./split.js";
import { pathIndex, updatePathBits } from "./study-paths.js";
import { renderBookIntro } from "./study-sheet.js";
import { applyVerseMarks } from "./verse-tools.js";
import { markStudyWords } from "./word-study.js";

/* ---------- Reading ---------- */
export function neighbors(book, ch) {
  const i = BOOKS.findIndex((b) => b.id === book);
  const prev =
    ch > 1
      ? { book, chapter: ch - 1 }
      : i > 0
        ? { book: BOOKS[i - 1].id, chapter: BOOKS[i - 1].chapters }
        : null;
  const next =
    ch < BOOK_BY_ID[book].chapters
      ? { book, chapter: ch + 1 }
      : i < BOOKS.length - 1
        ? { book: BOOKS[i + 1].id, chapter: 1 }
        : null;
  return { prev, next };
}

// { book: "JHN", chapter: 3 } becomes "John 3".
export const refName = (r) => `${BOOK_BY_ID[r.book].name} ${r.chapter}`;

export let loadToken = 0;
let autoplayNext = false;
let readArmed = false; // "Read to me" is reading in this visit (never starts by itself when the app opens)

// Loads a book's study notes if they aren't here yet, then shows them. The panel says so if they can't be had.
export let notesFailed = false;
export function loadChapterNotes(book) {
  notesFailed = false;
  if (bookNotesReady(book) && verseNotesReady(book)) return;
  loadBookNotes(book).then(() => {
    const here = store.get("last");
    if (here.book !== book) return;
    notesFailed = !bookNotesReady(book);
    renderNotes(here.book, here.chapter);
    renderBookIntro(here.book, here.chapter);
    updateFollow();
    applyVerseMarks(here.book, here.chapter); // the dots that say "this verse has a note"
    split.render();
  });
}

// Opens a chapter. Almost everything on the Read page starts here. Step by step:
//   1. Remember the chapter, and load its study notes.
//   2. Update everything around the text: the title, the buttons, the notes and the picture.
//   3. Fetch the words. If another chapter is opened meanwhile, this one steps aside.
//   4. Show them, with highlights and tappable words, at the verse they left off.
//   5. Save the next chapters for reading offline.
//   6. If the words can't be had, say why and what to do.
export async function openChapter(book, chapter, { scroll = true } = {}) {
  splitSwap(book, chapter);
  store.set("last", { book, chapter });
  placeOpened(book, chapter);
  tabFollows(book, chapter);
  split.render();
  // This book's chapter notes load the first time; show them as soon as they arrive.
  loadChapterNotes(book);
  // 2. Everything around the text
  const version = store.get("version");
  $("#refLabel").textContent = `${BOOK_BY_ID[book].name} ${chapter}`;
  document.title = `${BOOK_BY_ID[book].name} ${chapter} · Bible Study`;
  $("#gatewayLink").href = bibleGatewayUrl(version, book, chapter);
  updateMarkRead();
  updateFavorite();
  updateVisitLine();
  updatePathBits();
  renderJournal();
  updateTriviaHint();
  renderNotes(book, chapter);
  renderPassageArt(book, chapter);
  renderMargin();
  resetChat();
  setFriendWhich(friendWhich === "lamb" ? "donkey" : "lamb");
  if (store.get("style") === "animated") $("#friendSlot").innerHTML = friend(friendWhich);
  reader.stop();
  $("#listenBtn").setAttribute("aria-pressed", "false");
  syncPlayBtn(false);
  $("#topPrev").disabled = !neighbors(book, chapter).prev;
  $("#topNext").disabled = !neighbors(book, chapter).next;

  // The Previous and Next buttons
  const { prev, next } = neighbors(book, chapter);
  $("#prevCh").disabled = !prev;
  $("#nextCh").disabled = !next;
  $("#prevCh span").textContent = prev ? refName(prev) : "";
  $("#nextCh span").textContent = next ? refName(next) : "";
  $("#prevCh").onclick = () => prev && openChapter(prev.book, prev.chapter);
  $("#nextCh").onclick = () => next && openChapter(next.book, next.chapter);
  // The same buttons right under the last verse, so no one has to scroll back up.
  $("#prevCh2").disabled = !prev;
  $("#nextCh2").disabled = !next;
  $("#prevCh2 small").textContent = prev ? refName(prev) : "";
  $("#nextCh2 small").textContent = next ? refName(next) : "";
  $("#prevCh2").onclick = $("#prevCh").onclick;
  $("#nextCh2").onclick = $("#nextCh").onclick;

  if (scroll) window.scrollTo(0, 0);
  renderBookIntro(book, chapter);
  // 3. Fetch the words
  const token = ++loadToken;
  const readerEl = $("#reader");
  readerEl.innerHTML = `<p class="muted">Loading…</p>`;
  $("#copyright").textContent = "";
  try {
    const result = await getChapter(version, book, chapter);
    if (token !== loadToken) return;
    readerEl.innerHTML =
      (result.offline ? `<p class="offline-note">Offline: showing a saved copy.</p>` : "") +
      sanitize(result.html);
    // Until they've tried it once: let them know any word can be tapped.
    if (!store.get("wordTipSeen") && store.get("wordTap") !== false) {
      readerEl.insertAdjacentHTML(
        "afterbegin",
        `<p class="word-tip">💡 Tap any word to see what it means and the ${BOOK_BY_ID[book].testament === "OT" ? "Hebrew" : "Greek"} behind it. Tap a verse number to highlight or bookmark the verse. <button type="button" class="quiet-link">Got it</button></p>`,
      );
      readerEl.querySelector(".word-tip button").addEventListener("click", () => {
        store.set("wordTipSeen", true);
        readerEl.querySelector(".word-tip")?.remove();
      });
    }
    // 4. The words are on the page: credit the publisher, then add marks and notes
    $("#copyright").textContent = result.copyright;
    // The publishers' terms: the NASB's notice links to Lockman.org, and text from API.Bible
    // names and links API.Bible.
    if (version !== "ESV") {
      const link = (href, t) =>
        Object.assign(document.createElement("a"), {
          href,
          textContent: t,
          target: "_blank",
          rel: "noopener",
        });
      if (/NASB|Lockman/i.test(result.copyright || ""))
        $("#copyright").append(" ", link("https://www.lockman.org", "www.Lockman.org"));
      $("#copyright").append(" Bible text through ", link("https://api.bible", "API.Bible"), ".");
      reportFums(result.fums);
    }
    store.recordVisit(book, chapter);
    updateVisitLine();
    buddyFeelsPassage(readerEl.textContent, `${book}.${chapter}`);
    if (!$("#drive").hidden) $("#driveText").innerHTML = readerEl.innerHTML;
    reader.load(chunksFrom(readerEl), `${BOOK_BY_ID[book].name}, chapter ${chapter}.`);
    // The ESV has a real narrator. Other versions are read by the device's own voice.
    reader.audioFor =
      version === "ESV" && store.get("humanVoice") !== false && !result.offline
        ? () => esvAudioUrl(book, chapter)
        : null;
    syncNarrator(null);
    applyVerseMarks(book, chapter);
    storyReady();
    restorePlace();
    setFollowKey("");
    setTimeout(updateFollow, 60);
    split.render(); // the text is in place now, so the notes can find the verse
    markStudyWords(readerEl, book, chapter, token);
    // Save the next two chapters (on their path, if they're following one) for reading with no signal.
    if (!result.offline)
      setTimeout(() => {
        if (token !== loadToken) return;
        const ahead = [];
        const path = store.get("activePath");
        if (path) {
          const list = pathChapters(path);
          const at = pathIndex(path, book, chapter);
          if (at >= 0) ahead.push(...list.slice(at + 1, at + 3));
        }
        if (!ahead.length) {
          let n = neighbors(book, chapter).next;
          if (n) {
            ahead.push(n);
            n = neighbors(n.book, n.chapter).next;
            if (n) ahead.push(n);
          }
        }
        saveAhead(version, ahead);
      }, 2500);
    // Read to me: once it's on and started, every chapter opened is read aloud.
    if (autoplayNext || (readArmed && driveOn() && !$("#view-read").hidden)) {
      autoplayNext = false;
      reader.play();
    }
  } catch (e) {
    // 6. It didn't load
    if (token !== loadToken) return;
    const needsSettings = e.kind === "nokey" || e.kind === "auth" || e.kind === "noversion";
    autoplayNext = false;
    if (driveOn()) $("#driveStatus").textContent = e.message || "Couldn't load this chapter.";
    if (authEnabled && signedInUser && needsSettings) {
      // Family members never see key setup: point them to the organizer instead.
      const why =
        e.kind === "nokey"
          ? "No Bible key is saved on this device yet, and none has been shared with the family."
          : e.kind === "auth"
            ? "API.Bible didn't accept the saved key, or this version isn't on the plan."
            : "No NASB edition was found on the plan. Pick one under Load versions on my plan.";
      readerEl.innerHTML = `<div class="message"><strong>The Bible text isn't ready yet</strong>Please ask the person who set up the app to share the Bible text with the family, then tap Try again.
        <span class="why">${esc(why)}</span><br><button class="small" id="retryFamily">Try again</button> <button class="small" id="iSetUp" hidden>I set up the app</button></div>`;
      isOrganizer().then((yes) => {
        if (yes && $("#iSetUp")) $("#iSetUp").hidden = false;
      });
      $("#retryFamily").addEventListener("click", async () => {
        const fk = await getFamilyKey();
        if (fk) {
          store.set("apiBibleKey", "");
          applyInvite({ ...fk, look: "" });
        }
        openChapter(book, chapter);
      });
      $("#iSetUp").addEventListener("click", () => {
        showView("settings");
        const box = $("#organizerBox");
        if (box) {
          revealSetting(box);
          box.open = true;
        }
        revealSetting($("#bibleTextCard")).scrollIntoView({ block: "start" });
      });
      return;
    }
    readerEl.innerHTML = `<div class="message"><strong>Can't show this chapter yet</strong>${esc(e.message || "Something went wrong.")}
      ${needsSettings ? `<br><button class="small" id="goSettings">${e.kind === "nokey" ? "How to get your free key" : "Open Settings"}</button>` : `<br><button class="small" id="retry">Try again</button>`}</div>`;
    $("#goSettings")?.addEventListener("click", () => {
      showView("settings");
      if (e.kind === "nokey") {
        revealSetting($("#keyHelp")).open = true;
        $("#keyHelp").scrollIntoView({ block: "center" });
      }
    });
    $("#retry")?.addEventListener("click", () => openChapter(book, chapter));
  }
}

// Text comes from the publishers' APIs; keep only harmless markup.
export function sanitize(html) {
  const tpl = document.createElement("template");
  tpl.innerHTML = html;
  tpl.content
    .querySelectorAll("script, style, iframe, object, embed, link, meta, img, audio, video, form")
    .forEach((n) => n.remove());
  tpl.content.querySelectorAll("*").forEach((el) => {
    for (const attr of [...el.attributes]) {
      if (!["class", "data-number", "data-sid", "data-vid"].includes(attr.name))
        el.removeAttribute(attr.name);
    }
    if (el.tagName === "A") el.replaceWith(...el.childNodes);
  });
  return tpl.innerHTML;
}

// The Mark chapter read button shows whether it's been read.
function updateMarkRead() {
  const { book, chapter } = store.get("last");
  const on = store.isRead(book, chapter);
  $("#markRead").setAttribute("aria-pressed", String(on));
  $("#markRead span").textContent = on ? "Read" : "Mark chapter read";
}

// Marks a chapter read, or not read, here and in the study they're following.
export function toggleRead() {
  const { book, chapter } = store.get("last");
  const on = !store.isRead(book, chapter);
  store.setRead(book, chapter, on);
  const path = store.get("activePath");
  if (path && pathIndex(path, book, chapter) >= 0) store.setPathRead(path, book, chapter, on);
  updateMarkRead();
  updatePathBits();
  updateDrive();
  renderMargin();
  if (on && store.readCount(book) === BOOK_BY_ID[book].chapters) {
    $("#triviaHint").textContent =
      `You finished ${BOOK_BY_ID[book].name}! Take a quick check on ${BOOK_BY_ID[book].name}`;
    $("#triviaBtn").classList.add("glow");
    buddy.celebrate(`You finished ${BOOK_BY_ID[book].name}! I'm SO proud of you! 🎉`);
  }
  if (on) celebrate(store.readCount(book) === BOOK_BY_ID[book].chapters ? "big" : "small");
}

// Three ways to read: "Bible only" (the words, read-aloud and Mark read, nothing else),
// "Study Bible" (study notes, the book introduction, pictures, trivia, journal and helper), or
// "Split screen" (the words, with verse-by-verse notes beside or below them; see split.js).
export function syncStudyWords() {
  document.body.classList.toggle(
    "no-study-words",
    store.get("studyWords") === false || store.get("wordTap") === false,
  );
}

// Remembers the way of reading, and lights up its button.
export function setReadMode(mode) {
  store.set("readMode", mode);
  document.body.classList.toggle("plain-reading", mode !== "study");
  document
    .querySelectorAll("[data-readmode]")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.readmode === mode)));
  markSplitBtn();
}

// The Split screen button under the header shows an ✕ while the split screen is on the page.
export function markSplitBtn() {
  const on = store.get("readMode") === "split" && !$("#view-read").hidden;
  $("#splitBtn").setAttribute("aria-pressed", String(on));
}

// Links to the sources behind a note.
export const readMoreHtml = (ids, sources) =>
  ids?.length
    ? `<p class="read-more"><span>Read more:</span> ${ids
        .map(
          (k) =>
            `<a href="${esc(sourceUrl(sources[k]))}" target="_blank" rel="noopener">${esc(
              sourceText(sources[k])
                .split(/ \(|, (?=\d)/)[0]
                .replace(/\.$/, ""),
            )} ↗</a>`,
        )
        .join(" · ")}</p>`
    : "";

// Chapters with a note on every verse (js/content/verse-notes.js) use that one set everywhere: Verse by
// verse, Scholars and views, the follow-along card, the split screen and printing.
export function fullNotes(book, chapter) {
  const full = VERSE_NOTES[`${book}.${chapter}`],
    sources = shortNotes(book, chapter)?.sources || {};
  const more = (ids) => readMoreHtml(ids, sources);
  return full ? splitContent({ chapter, full, books: OLD_BOOKS, more }) : null;
}

const fullerNotes = {};

// The study notes for a chapter, with the fuller verse notes added when they're loaded.
export function notesFor(book, chapter) {
  const n = shortNotes(book, chapter),
    key = `${book}.${chapter}`,
    rows = VERSE_NOTES[key];
  if (!n || !rows) return n;
  return (fullerNotes[key] ??= (() => {
    const c = fullNotes(book, chapter),
      ways = rows.filter((r) => r.sides);
    const items = {
      verses: c.items.map((x, i) => ({ ref: x.ref, head: x.head, text: rows[i].text, html: x.html })),
      views: c.views.map((x, i) => ({
        ref: x.ref,
        head: x.head,
        html: x.html,
        text: `What they share: ${ways[i].sides.share} Where they differ: ${ways[i].sides.differ} ${ways[i].sides.views.map((w) => `${w.say}.`).join(" ")}`,
      })),
    };
    // The chapter's own views stay, unless a fuller note takes up the same question (`replaces`).
    if (!ways.some((r) => r.sides.replaces))
      items.views.unshift(...(n.sections.find((s) => s.id === "views")?.items || []));
    const sections = [...n.sections];
    // No question that readers answer differently here: show what the writers and teachers say instead,
    // above any view from another faith.
    if (!ways.length && items.views.every((x) => x.other)) items.views.unshift(...c.voices);
    if (!sections.some((s) => s.id === "views"))
      sections.push({ id: "views", title: "Scholars and views", items: [] });
    return {
      ...n,
      sections: sections.map((s) => (items[s.id]?.length ? { ...s, items: items[s.id], foot: c.foot } : s)),
    };
  })());
}

/* ---------- Art that fits the passage ---------- */
export function renderPassageArt(book, chapter) {
  const el = $("#passageArt");
  if (!el) return;
  // Only the kids' look has a story picture above the passage. A single big one stays in view, so
  // a child can watch it while someone reads.
  el.hidden = store.get("style") !== "animated";
  if (el.hidden) {
    el.innerHTML = "";
    return;
  }
  const { svg, caption } = passageStrip(book, chapter, store.get("style"));
  // A caption that quotes the Bible says which Bible it is.
  const quoted = /“/.test(svg + caption)
    ? `<p class="story-bible">Bible quotes are from the <a href="https://berean.bible" target="_blank" rel="noopener">Berean Standard Bible</a>.</p>`
    : "";
  const turning = svg.match(/data-words="([^"]*)"/); // a storybook to turn page by page
  el.innerHTML = `${svg}${turning ? turnButtons(turning[1]) : `<p class="passage-caption">${esc(caption)}</p>`}${quoted}`;
  el.classList.toggle(
    "pinned",
    el.querySelectorAll(".picture-book, .moving-story, svg.storybook").length === 1,
  );
}

// Other screens can't change this file's own values, so they use these.
export const setAutoplayNext = (value) => {
  autoplayNext = value;
};

export const setReadArmed = (value) => {
  readArmed = value;
};

// Connects the Mark chapter read button. Runs once, when the app starts.
export function initReader() {
  $("#markRead").addEventListener("click", toggleRead);
  syncStudyWords();
}
