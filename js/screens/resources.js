// The Reference & Resources panel.
import { eraFor } from "../content/history.js";
import { ABOUT, EVIDENCE, quotedBibleHtml, sourceText, sourceUrl } from "../content/notes.js";
import { APOLOGETICS, LIBRARY, channelUrl, readVideos, videoUrl } from "../content/teachers.js";
import { BOOKS, BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { buddyNerd } from "./buddy-visits.js";
import { keepingVerse, nameTab, pullTab, pullTabs, setMargin } from "./drawers.js";
import { wireWordSearch, wordSearchHtml } from "./find-verse.js";
import { journalLocked, notesLocked, openEntries } from "./journal-lock.js";
import { JOURNAL_BOXES, NOTE_KINDS, renderJournal } from "./journal.js";
import { KIDS_GROUPS, KIDS_MAIN, kidsVideoNames, kidsVideosHtml, pageFits } from "./kids-look.js";
import { isKidsLook } from "./looks.js";
import { keyRef } from "./my-reading.js";
import { setBarsAway, setLastY } from "./navigation.js";
import { openPassageTab } from "./open-passages.js";
import { goToVerse } from "./passage-picker.js";
import { printNotes } from "./printing.js";
import { loadChapterNotes, notesFailed, notesFor, refName } from "./reader.js";
import { openTeacherVideo } from "./sermon-player.js";
import { songsHint, songsHtml, wireSongs } from "./songs.js";
import { fillStrongs } from "./strongs.js";
import { viewParts } from "./split.js";
import { SHEETS, shortParas, sourcesFold, studyPart, studySheet, wireStudyPart } from "./study-sheet.js";

/* ---------- Study notes: map, history, science, words, views, sources ---------- */
export let notesTab = ""; // which part of Reference & Resources is open; "" is its list

// Every name is shown twice when it changed: brown for its name in Bible times, blue for
// today's. A key under the map says which is which.
export const shortNow = (t) =>
  String(t || "")
    .split(/[:(]/)[0]
    .trim();

/* ---------- Open the same chapter in Olive Tree or Logos ---------- */
function openInHtml(book, chapter) {
  const i = BOOKS.findIndex((b) => b.id === book) + 1;
  const logosName = book === "SNG" ? "Song" : BOOK_BY_ID[book].name.replace(/\s+/g, "");
  return `<div class="open-in"><span class="muted small-print">Open this chapter in</span>
    <a class="small btn-link" id="openOlive" href="olivetree://bible/${i}.${chapter}.1">Olive Tree</a>
    <a class="small btn-link" href="https://ref.ly/${encodeURIComponent(logosName)}${chapter}.1" target="_blank" rel="noopener">Logos</a>
    <p class="muted small-print open-note" id="openNote" hidden></p></div>`;
}

// The links that open this passage in another Bible app or website.
function wireOpenIn(el) {
  el.querySelector("#openOlive")?.addEventListener("click", () => {
    const t = setTimeout(() => {
      const n = el.querySelector("#openNote");
      if (n && document.visibilityState === "visible") {
        n.hidden = false;
        n.innerHTML = `Olive Tree didn't open. If it isn't on this device, get it free from the <a href="https://apps.apple.com/app/id332615624" target="_blank" rel="noopener">App Store</a>. Your purchased books stay in Olive Tree.`;
      }
    }, 1800);
    document.addEventListener("visibilitychange", () => clearTimeout(t), { once: true });
  });
}

// The Reference section: a list of buttons, and the one tapped opens in its place, with
// "‹ All resources" to go back. "My notes" brings this chapter's journal in here too.
const REF_TILES = {
  verses: ["📖", "Verse by verse"],
  strongs: ["א", "Strong's concordance"],
  stage: ["📜", "Setting the stage"],
  history: ["🏛️", "Background and history"],
  geography: ["⛰️", "Geography"],
  words: ["✍️", "Key words"],
  views: ["🎓", "Scholars and views"],
  watch: ["🎬", "Video library"],
  songs: ["🎵", "Songs and radio"],
  xref: ["🔗", "Cross-references"],
  where: ["🗺️", "Maps: When and where"],
  search: ["🔍", "Find a verse"],
  sources: ["📚", "Sources"],
  mine: ["📝", "My notes"],
};

// Reference & Resources is a pull-out panel, never under the Bible text. Beside the text (wide
// screens) a tab on its edge pushes it away, giving the text the room, and pulls it back out. It
// stays how it was left.
let refTab;

// Small screens (phones, upright iPads): there's no room beside the text, so a tab on the right
// edge slides the panel over the page and back, without leaving the verse.
const refDrawer = Object.assign(document.createElement("aside"), {
  id: "refDrawer",
  className: "ref-drawer",
  hidden: true,
});

let refEdge;

const refScrim = Object.assign(document.createElement("div"), {
  className: "margin-scrim ref-scrim",
  hidden: true,
});

let drawerFrom = 0,
  drawerDown = 0, // how far down the panel they were when it was put away
  listDown = 0, // and how far down its list, before opening one of its pages
  refAt = ""; // the chapter it was put away on

// Pulls the panel out, or puts it away. On wide screens it sits beside the text instead.
export function setRefDrawer(out) {
  if (out !== refDrawer.hidden) return;
  if (out) {
    if (checkRefSide()) {
      foldRef(false);
      return;
    }
    if (!$("#margin").hidden) {
      keepingVerse(() => setMargin(false));
      // iPad sideways: putting the book list away makes room for it beside the text.
      if (checkRefSide()) {
        foldRef(false);
        return;
      }
    }
    setBarsAway(false);
    drawerFrom = window.scrollY;
  }
  // Back on the same chapter it opens where they were in it; on another chapter, at its list.
  const { book, chapter } = store.get("last"),
    here = `${book}.${chapter}`;
  if (!out) {
    refAt = here;
    drawerDown = refDrawer.scrollTop;
  } else if (refAt !== here) {
    drawerDown = listDown = 0;
    if (notesTab) {
      notesTab = "";
      renderNotes(book, chapter);
    }
  }
  refDrawer.hidden = refScrim.hidden = !out;
  if (out) refDrawer.scrollTop = drawerDown;
  document.body.classList.toggle("ref-drawer-out", out);
  nameTab(refEdge, out, "Reference & Resources");
  if (!out && !$("#view-read").hidden) {
    window.scrollTo(0, drawerFrom);
    setLastY(window.scrollY);
  }
}

// Is there room beside the text? (The page's own width decides, as in styles/layout.css.) In Bible only
// the words keep the whole page, so the panel slides over it instead.
export function checkRefSide() {
  if ($("#view-read").hidden) return false;
  const overWords = document.body.classList.contains("plain-reading");
  const side = !overWords && getComputedStyle($("#view-read")).display === "grid";
  document.body.classList.toggle("ref-side", side);
  if (side) setRefDrawer(false);
  const notes = $("#studyNotes");
  if (side !== (notes.parentElement !== refDrawer)) {
    if (side) refTab.after(notes);
    else refDrawer.append(notes);
  }
  return side;
}

let awayForStory = false; // put away to give a kids' story its room; the person's own choice is kept
const refFolded = () => awayForStory || Boolean(store.get("refFolded"));

export function foldForStory(away) {
  awayForStory = away;
  syncRefFold();
}

// Matches the page to whether the panel beside the text is folded away.
function syncRefFold() {
  const folded = refFolded();
  document.body.classList.toggle("ref-folded", folded);
  nameTab(refTab, !folded, "Reference & Resources");
}

// Folds or unfolds the panel beside the text, keeping the reading place.
function foldRef(folded) {
  if (refFolded() === folded) return;
  keepingVerse(() => {
    awayForStory = false;
    store.set("refFolded", folded);
    syncRefFold();
  });
}

// Bring it out, wherever it lives on this screen (a link or a button somewhere else leads into it).
export function showRef() {
  if (checkRefSide()) foldRef(false);
  else setRefDrawer(true);
}

// Opens the panel at one of its pages, such as "songs", for the chapter being read.
export function showRefPage(page) {
  const { book, chapter } = store.get("last");
  notesTab = page;
  refAt = `${book}.${chapter}`; // so the panel opens at this page, not at its list
  drawerDown = 0;
  renderNotes(book, chapter);
  showRef();
}

// Opens the panel at its list for the chapter being read, such as from the Bible study page.
export function showRefList() {
  notesTab = "";
  const { book, chapter } = store.get("last");
  renderNotes(book, chapter);
  showRef();
}

// Puts the notes box back where it lives before the panel is drawn again, so typing isn't lost.
function journalHome() {
  // Put the chapter journal back in its own box before the Reference section is redrawn.
  const ji = $("#journalInner"),
    jb = $("#journalBox");
  if (ji && jb && !jb.contains(ji)) jb.append(ji);
  if (jb) jb.hidden = false;
}

// How many notes this person has written on a chapter.
function myNotesCount(book, chapter) {
  const key = `${book}.${chapter}`;
  const old = notesLocked() || journalLocked() ? null : store.journalEntry(book, chapter);
  return (
    openEntries().filter((e) => e.ref === key && NOTE_KINDS.includes(e.kind)).length +
    (old && JOURNAL_BOXES.some((b) => (old[b.field] || "").trim()) ? 1 : 0)
  );
}

// The list: the story behind the chapter first, in three wide buttons, then everything else.
const REF_MAIN = ["history", "where", "stage"];

const REF_GROUPS = [
  ["Learn from others", "Teachers and scholars", ["views", "watch", "songs"], 3],
  ["Study the verses", "What the words mean", ["verses", "xref", "words", "strongs", "geography"], 4],
  ["Notes and tools", "Write, look up and print", ["mine", "search", "sources"], 2],
];

// Each part's color, from the look's four study colors: the same on its button and on its page.
const REF_TONE = {
  history: 1,
  where: 2,
  stage: 3,
  ...Object.fromEntries(REF_GROUPS.flatMap(([, , ids, tone]) => ids.map((id) => [id, tone]))),
};

// What a button and its page are called. Two have a simpler name in the For kids look.
const KIDS_NAMES = { songs: "Songs for kids", watch: "Videos for kids" };
const tileName = (id) => (isKidsLook() && KIDS_NAMES[id]) || REF_TILES[id][1];

// The panel's first page: a button for each kind of resource, in labeled boxes.
function refListHtml(has, subs) {
  const [mainIds, groups] = isKidsLook() ? [KIDS_MAIN, KIDS_GROUPS] : [REF_MAIN, REF_GROUPS];
  const tile = (id, main) =>
    `<button type="button" class="ref-tile${main ? " is-main" : ""}" data-tab="${id}"${REF_TONE[id] ? ` data-tone="${REF_TONE[id]}"` : ""}><span class="rt-icon" aria-hidden="true">${REF_TILES[id][0]}</span><span class="rt-words"><span class="rt-label">${esc(tileName(id))}</span>${subs[id] ? `<span class="rt-sub">${esc(subs[id])}</span>` : ""}</span></button>`;
  return `<nav class="ref-tiles" aria-label="Reference and Resources"><div class="ref-main">${mainIds.map((id) => tile(id, true)).join("")}</div>
${groups
  .map(
    ([name, about, ids, tone]) =>
      `<section class="ref-box" data-tone="${tone}" aria-label="${name}"><h3 class="ref-group">${name}${about ? ` <small>${about}</small>` : ""}</h3><div class="ref-more">${ids
        .filter(has)
        .map((id) => tile(id))
        .join(
          "",
        )}${ids.includes("mine") ? `<button type="button" class="ref-tile" data-tone="${tone}" data-print-notes><span class="rt-icon" aria-hidden="true">🖨</span><span class="rt-words"><span class="rt-label">Print</span></span></button>` : ""}</div></section>`,
  )
  .join("")}</nav>`;
}

// Always at the top of the panel, however far down someone reads: the way back to the list, and Close.
function refHead(book, chapter) {
  return `<div class="ref-head">${notesTab ? `<button type="button" class="ref-all" data-tab="">‹ All resources</button>` : `<div><h2>Reference &amp; Resources</h2><p class="muted small-print">${isKidsLook() ? "For" : "Study helps for"} ${esc(refName({ book, chapter }))}</p></div>`}<button type="button" class="quiet-link close-x" id="refClose" aria-label="Close Reference and Resources">✕ Close</button></div>`;
}

// Connects everything on the page of the panel that was just drawn.
function wireRef(el, book, chapter) {
  syncRefFold();
  el.querySelector("[data-notes-again]")?.addEventListener("click", () => {
    loadChapterNotes(book);
    renderNotes(book, chapter);
  });
  el.querySelector("[data-print-notes]")?.addEventListener("click", () => printNotes(book, chapter));
  el.querySelectorAll("[data-tab]").forEach((b) =>
    b.addEventListener("click", () => {
      notesTab = b.dataset.tab;
      teacherVideos ||= null; // if the list didn't load last time, try again
      if (["strongs", "words", "views", "sources", "history", "where"].includes(notesTab)) buddyNerd();
      const from = !b.dataset.tab && el.dataset.at;
      const box = refDrawer.contains(el) ? refDrawer : el;
      if (!el.dataset.at) listDown = box.scrollTop;
      renderNotes(book, chapter);
      box.scrollTop = from ? listDown : 0; // the list is still where they left it
      // Keyboards and screen readers carry on from here: the way back, or the button they came from.
      el.querySelector(from ? `.ref-tile[data-tab="${from}"]` : ".ref-all")?.focus({ preventScroll: true });
    }),
  );
  // The list of videos is on its way: draw the library when it's here, if this page is still open.
  const wait = el.querySelector("[data-videos-wait]");
  if (wait) loadTeacherVideos().then(() => wait.isConnected && renderNotes(book, chapter));
  el.querySelectorAll("[data-reach]").forEach((b) =>
    b.addEventListener("click", () => {
      libraryReach = b.dataset.reach;
      renderNotes(book, chapter);
      el.querySelector(`[data-reach="${libraryReach}"]`)?.focus({ preventScroll: true });
    }),
  );
  el.querySelector("#refClose").addEventListener("click", () => {
    if (refDrawer.contains(el)) setRefDrawer(false);
    else foldRef(true);
  });
  if (SHEETS[notesTab])
    wireStudyPart(
      notesTab,
      el,
      book,
      chapter,
      () => studySheet.close(),
      () => setRefDrawer(false),
    );
  el.querySelectorAll("[data-go]").forEach((b) =>
    b.addEventListener("click", () => {
      const r = keyRef(b.dataset.go);
      openPassageTab(r.book, r.chapter, r.verse || 0);
    }),
  );
  if (notesTab === "songs") wireSongs(el, () => renderNotes(book, chapter));
  wireWordSearch(el);
  wireOpenIn(el);
  fillStrongs(el, book, chapter);
  const slot = el.querySelector("#refJournalSlot");
  if (slot) {
    const ji = $("#journalInner"),
      jb = $("#journalBox");
    if (ji) {
      slot.append(ji);
      if (jb) jb.hidden = true;
      renderJournal();
    }
  }
}

// The page for a person's own notes on the chapter.
function mineHtml(book, chapter) {
  return `<p class="muted small-print">Your study notes on ${esc(refName({ book, chapter }))}. All your notes are in Notes, in the menu.</p><div id="refJournalSlot" class="ref-journal"></div>`;
}

// How wide the video library looks: this "chapter", the whole "book", or "all" of a teacher's videos.
let libraryReach = "chapter";

// Which video is about which passage. It is fetched once the app is quiet (see
// loadVideosWhenQuiet): null until then, and false if it couldn't be had.
let teacherVideos = null;
function loadTeacherVideos() {
  return import("../content/teacher-videos.js").then(
    (m) => (teacherVideos = m.VIDEOS),
    () => (teacherVideos = false),
  );
}

// Who has a video on this chapter, A to Z. When nobody has one on the chapter itself, it lists those
// who cover the whole book. Null until the list of videos is here.
function teachersOn(book, chapter) {
  if (!teacherVideos) return null;
  const on = { chapter: new Set(), book: new Set() };
  for (const { id, name } of LIBRARY.flatMap((shelf) => shelf.people))
    for (const v of readVideos(teacherVideos[id]?.[book.toLowerCase()]))
      if (v.from <= chapter && v.to >= chapter) on[v.overview ? "book" : "chapter"].add(name);
  const whole = !on.chapter.size;
  return { whole, names: [...(whole ? on.book : on.chapter)].sort((a, b) => a.localeCompare(b)) };
}

// Names in one short line: "David Guzik, Red Pen Logic and 3 more".
const someNames = (names) =>
  names.length < 4
    ? names.join(", ").replace(/, ([^,]*)$/, " and $1")
    : `${names.slice(0, 2).join(", ")} and ${names.length - 2} more`;

// The card under the chapter that says who has a video on it. Tapping it opens the video library.
// Only names are shown: nothing comes from YouTube until someone opens a video there.
function showWatchCard(book, chapter) {
  const card = $("#watchBtn"),
    on = isKidsLook() ? { names: kidsVideoNames(book, chapter) } : teachersOn(book, chapter);
  card.hidden = !on?.names.length;
  if (card.hidden) return;
  $("#watchTitle").textContent = `Videos on ${on.whole ? BOOK_BY_ID[book].name : refName({ book, chapter })}`;
  $("#watchHint").textContent = someNames(on.names);
}

// The box under the chapter: a few of the resources as small buttons, only those this chapter has,
// and a way to the rest. Each opens in the Reference & Resources panel.
const PICKS = ["history", "where", "views", "verses"];
function showPicks(has) {
  const pick = (id, icon, name) =>
    `<button type="button" class="pick" data-pick="${id}"><span aria-hidden="true">${icon}</span>${esc(name)}</button>`;
  $("#resourcePicks").innerHTML =
    PICKS.filter(has)
      .map((id) => pick(id, REF_TILES[id][0], id === "where" ? "Maps" : tileName(id)))
      .join("") + pick("", "🧰", "All resources");
}

// Gets the list of videos once the app is quiet, so the Bible text never waits for it. Then the card
// and the list of resources can name the teachers.
function loadVideosWhenQuiet() {
  const load = () =>
    loadTeacherVideos().then(() => {
      const { book, chapter } = store.get("last");
      if (teacherVideos && !notesTab) renderNotes(book, chapter);
      else showWatchCard(book, chapter);
    });
  if (window.requestIdleCallback) requestIdleCallback(load, { timeout: 4000 });
  else setTimeout(load, 1500); // iPhone and iPad
}

// A link to one video. It plays inside the app (see playHere); "name" is what the player says on top.
export const videoLink = (code, name, inside) =>
  `<a href="${esc(videoUrl(code))}" data-video="${esc(code)}" data-name="${esc(name)}" target="_blank" rel="noopener">${inside}</a>`;

// Plays a tapped video in the small window, and puts the panel away on a phone so the Bible shows.
// Closing the video brings the panel back where it was, unless they went on reading in the meantime.
export function playHere(e) {
  const link = e.target.closest("[data-video]");
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return; // those open a new tab, as usual
  e.preventDefault();
  const wasOut = !refDrawer.hidden;
  setRefDrawer(false);
  const y = window.scrollY;
  const back = () => {
    const { book, chapter } = store.get("last");
    const stayed = refAt === `${book}.${chapter}` && Math.abs(window.scrollY - y) < 40;
    if (stayed && !$("#view-read").hidden) setRefDrawer(true);
  };
  openTeacherVideo({
    name: link.dataset.name,
    link: link.href,
    code: link.dataset.video,
    whenClosed: wasOut ? back : null,
  });
}

// The links to one teacher's videos. Two with the same verses are told apart by their topic, their
// part number, or else a plain count.
function videoLinks(book, teacher, videos) {
  return `<ul class="lib-videos">${withLabels(book, videos)
    .map(
      ({ code, label, topic }) =>
        `<li>${videoLink(code, `${teacher}: ${topic || label}`, `${esc(label)}${topic ? `<small>${esc(topic)}</small>` : ""}`)}</li>`,
    )
    .join("")}</ul>`;
}

// Gives each video its label, such as "John 3:1–8, part 2".
function withLabels(book, videos) {
  const used = {};
  return videos.map(({ overview, verses, part, code, topic }) => {
    const name = BOOK_BY_ID[book].name;
    const wholeBook = overview && verses === `1–${BOOK_BY_ID[book].chapters}`;
    let label = wholeBook ? `All of ${name}` : refName({ book, chapter: verses });
    if (part) label += `, part ${part}`;
    else if (!topic) {
      used[label] = (used[label] || 0) + 1;
      if (used[label] > 1) label += ` (${used[label]})`;
    }
    return { code, topic, label };
  });
}

// One teacher's row. With one video, tapping it plays it. With more, it opens to their videos, and a
// long set is folded up by chapter.
function teacherRow(book, { name, who }, videos) {
  const words = `<span><strong>${esc(name)}</strong><small>${esc(who)}</small></span>`;
  if (videos.length === 1) {
    const [{ code, label, topic }] = withLabels(book, videos);
    return `<li>${videoLink(code, `${name}: ${topic || label}`, `${words}<span class="lib-topic">▶ ${esc(topic || label)}</span>`)}</li>`;
  }
  const count = (n) => `${n} video${n > 1 ? "s" : ""}`;
  let inside = videoLinks(book, name, videos);
  if (videos.length > 12 && videos.some((v) => v.from !== videos[0].from)) {
    const chapters = [...new Set(videos.map((v) => v.from))];
    inside = chapters
      .map((c) => {
        const these = videos.filter((v) => v.from === c);
        return `<details class="lib-chapter"><summary>${esc(refName({ book, chapter: c }))} <small>${count(these.length)}</small></summary>${videoLinks(book, name, these)}</details>`;
      })
      .join("");
  }
  return `<li><details class="lib-person"><summary>${words}<span class="lib-topic">${count(videos.length)}</span></summary>${inside}</details></li>`;
}

// The apologetics shelf: one row for each teacher, which opens to their classes in order.
function apologeticsHtml() {
  const rows = APOLOGETICS.map(
    ({ name, who, classes, videos }) =>
      `<li><details class="lib-person"><summary><span><strong>${esc(name)}</strong><small>${esc(who)}</small></span><span class="lib-topic">${videos.length} videos</span></summary><ol class="lib-videos">${videos
        .map(
          ([code, topic], i) =>
            `<li>${videoLink(code, `${name}: ${topic}`, `${classes ? `${i + 1}. ` : ""}${esc(topic)}`)}</li>`,
        )
        .join("")}</ol></details></li>`,
  );
  return `<section class="ref-box lib-apologetics" data-tone="${REF_TONE.watch}"><h3 class="ref-group">Apologetics</h3><p class="muted small-print lib-note">Questions people ask about faith and the evidence for it. The same for every chapter.</p><ul class="lib-shelf">${rows.join("")}</ul></section>`;
}

// Whether a teacher is on more than one shelf.
const onTwoShelves = (id) => LIBRARY.filter((shelf) => shelf.people.some((p) => p.id === id)).length > 1;

// The video library: a few shelves of teachers, all listed the same plain way.
//   1. The choices at the top set how wide to look: this chapter, the whole book, or everything.
//   2. For a chapter or a book, only teachers who really have a video on it are shown, and a shelf
//      with nobody left on it is dropped. "All their videos" lists everyone, by channel.
//   3. The note under the choices says so when no teacher has a video on this chapter itself.
//   4. Apologetics comes last, and is the same for every chapter.
function libraryHtml(book, chapter) {
  const passage = refName({ book, chapter }),
    name = BOOK_BY_ID[book].name,
    oneChapter = BOOK_BY_ID[book].chapters === 1;
  // 1. How wide to look. If the list of videos couldn't be had, there are still the channels.
  const reaches = [
    ["chapter", passage],
    ["book", `All of ${name}`],
    ["all", "All their videos"],
  ].filter(([id]) => (id !== "book" || !oneChapter) && (teacherVideos || id === "all"));
  const reach = reaches.some(([id]) => id === libraryReach) ? libraryReach : reaches[0][0];
  const choices = reaches.map(
    ([id, label]) =>
      `<button type="button" data-reach="${id}" aria-pressed="${id === reach}">${esc(label)}</button>`,
  );
  // 2. The shelves
  const listed = new Set();
  let onTopic = 0;
  const shelves = LIBRARY.map(({ title, whole, people }) => {
    const rows = people.map((person) => {
      if (reach === "all") {
        if (listed.has(person.id)) return "";
        listed.add(person.id);
        return `<li><a href="${esc(channelUrl(person.channel))}" target="_blank" rel="noopener"><span><strong>${esc(person.name)}</strong><small>${esc(person.who)}</small></span><span class="lib-topic">Videos ↗</span></a></li>`;
      }
      const videos = readVideos(teacherVideos[person.id]?.[book.toLowerCase()]).filter(
        (v) =>
          (reach === "book" || (v.from <= chapter && v.to >= chapter)) &&
          // Someone on two shelves has the whole-book videos on one and the rest on the other.
          (!onTwoShelves(person.id) || v.overview === !!whole),
      );
      onTopic += videos.filter((v) => !v.overview).length;
      return videos.length ? teacherRow(book, person, videos) : "";
    });
    const shown = rows.join("");
    return shown
      ? `<section class="ref-box" data-tone="${REF_TONE.watch}"><h3 class="ref-group">${esc(title)}</h3><ul class="lib-shelf">${shown}</ul></section>`
      : "";
  });
  // 3. What was found
  const found =
    teacherVideos === false
      ? "The list of videos didn't load, so here is each teacher's channel."
      : reach === "all"
        ? "Each name opens that teacher's own channel."
        : onTopic
          ? "Tap a name to watch or listen while you read."
          : `None of these teachers has a video on ${esc(reach === "book" ? name : passage)} by itself yet, but these cover the whole book.`;
  return `<div class="lib-reach" role="group" aria-label="What to look for">${choices.join("")}</div>
    <p class="muted small-print lib-note">${found}</p>
    ${shelves.join("")}
    ${apologeticsHtml()}
    <p class="muted small-print lib-note">Listed A to Z. These teachers come from different churches and don't agree on everything. What you watch is up to you.</p>`;
}

// What the panel says while a book's notes are on their way, or if they couldn't be had.
function waitingHtml(book) {
  const name = esc(BOOK_BY_ID[book].name);
  return notesFailed
    ? `<p class="notes-wait" role="status">The study notes for ${name} didn't load. <button type="button" class="small" data-notes-again>Try again</button></p>`
    : `<p class="notes-wait" role="status">Getting the study notes for ${name}…</p>`;
}

// Draws the panel for a chapter. There are three cases:
//   1. Nothing chosen: the list of resources.
//   2. A page every chapter has, like Search or Strong's.
//   3. A page made from this chapter's study notes, with its sources.
export function renderNotes(book, chapter) {
  const el = $("#studyNotes");
  journalHome();
  showWatchCard(book, chapter);
  const n = notesFor(book, chapter);
  const mineN = myNotesCount(book, chapter);
  el.className = "notes-card ref-section";
  const sec = (id) => n?.sections.find((x) => x.id === id);
  const secFor = (id) => (id === "words" ? n?.sections.find((x) => x.lang) : sec(id));
  const has = (id) =>
    pageFits(id) &&
    (SHEETS[id] ||
      ["strongs", "search", "mine", "watch", "songs"].includes(id) ||
      Boolean(id === "sources" ? n : secFor(id)));
  showPicks(has);
  // Notes still on their way keep the open page; it fills in when they arrive.
  const waiting = notesTab && !n && !has(notesTab);
  if (notesTab && !waiting && !has(notesTab)) notesTab = "";
  el.dataset.at = notesTab;
  // 1. The list of resources
  if (!notesTab) {
    const era = eraFor(book, chapter),
      past = sec("history")?.items || [];
    const watch = isKidsLook() ? kidsVideoNames(book, chapter) : teachersOn(book, chapter)?.names;
    const subs = {
      watch: watch?.length ? someNames(watch) : isKidsLook() ? "Bible cartoons" : "Today's teachers",
      songs: songsHint(book, chapter),
      history: past.length
        ? `${past[0].head}${past.length > 1 ? `, and ${past.length - 1} more` : ""}`
        : "What was going on at the time",
      where: [era.title, era.dates].filter(Boolean).join(" · "),
      stage: "Who wrote it, when and for whom",
      mine: notesLocked() ? "Locked" : mineN ? `${mineN} note${mineN === 1 ? "" : "s"}` : "",
    };
    el.innerHTML = `${refHead(book, chapter)}${refListHtml(has, subs)}${n ? "" : waitingHtml(book)}
      ${isKidsLook() ? "" : openInHtml(book, chapter)}`;
    wireRef(el, book, chapter);
    return;
  }
  const panel = (about, body) => `${refHead(book, chapter)}
    <div class="notes-panel" id="refPanel"><h2 class="ref-panel-title"${REF_TONE[notesTab] ? ` data-tone="${REF_TONE[notesTab]}"` : ""}><span aria-hidden="true">${REF_TILES[notesTab][0]}</span> <span>${esc(tileName(notesTab))} <small>${esc(refName({ book, chapter }))}</small></span></h2>${!about ? "" : about.length < 100 ? `<p class="notes-about">${esc(about)}</p>` : `<details class="about-fold"><summary>What is this?</summary><p>${esc(about)}</p></details>`}${body}</div>
    <button type="button" class="ref-back" data-tab="">‹ Back to all resources</button>`;
  if (waiting) {
    el.innerHTML = panel("", waitingHtml(book));
    wireRef(el, book, chapter);
    return;
  }
  // These are the same for every chapter, with or without full study notes.
  const plain = SHEETS[notesTab]
    ? () => studyPart(notesTab, book, chapter)
    : {
        strongs: () =>
          `<div id="strongsPanel"><p class="muted small-print">Loading the concordance…</p></div>`,
        mine: () => mineHtml(book, chapter),
        watch: () =>
          isKidsLook()
            ? kidsVideosHtml(book, chapter)
            : teacherVideos === null
              ? `<p class="notes-wait" role="status" data-videos-wait>Getting the list of videos…</p>`
              : libraryHtml(book, chapter),
        songs: () => songsHtml(book, chapter),
        search: wordSearchHtml,
      }[notesTab];
  if (plain) {
    el.innerHTML = panel(SHEETS[notesTab]?.[2] || ABOUT[notesTab], plain());
    wireRef(el, book, chapter);
    return;
  }
  // 3. Study notes: sources are numbered, and linked from each note
  const srcKeys = Object.keys(n.sources);
  const cite = (ids) =>
    ids?.length
      ? ` <button class="cite" data-cite="${ids[0]}">[${ids.map((k) => srcKeys.indexOf(k) + 1).join(", ")}]</button>`
      : "";
  // "Read more" links straight to each source (its own page, or a library search).
  const readMore = (ids) =>
    ids?.length
      ? sourcesFold(
          ids.map((k) => {
            const t = sourceText(n.sources[k]);
            const short = t.split(/ \(|, (?=\d)/)[0].replace(/\.$/, "");
            return `<a href="${esc(sourceUrl(n.sources[k]))}" target="_blank" rel="noopener">${esc(short)} ↗</a>`;
          }),
        )
      : "";
  const paras = (t) => shortParas(t).map((x) => `<p>${esc(x)}</p>`);
  const ev = (k) =>
    k ? `<span class="ev ev-${k}" title="${esc(EVIDENCE[k].tip)}">${esc(EVIDENCE[k].label)}</span>` : "";
  let body = "";
  if (notesTab === "sources") {
    body = `<ol class="sources">${srcKeys.map((k) => `<li id="src-${k}">${esc(sourceText(n.sources[k]))} <a class="src-link" href="${esc(sourceUrl(n.sources[k]))}" target="_blank" rel="noopener">Look it up ↗</a></li>`).join("")}</ol>
      <div class="ev-key">${Object.keys(EVIDENCE)
        .map((k) => `<p>${ev(k)} ${esc(EVIDENCE[k].tip)}</p>`)
        .join("")}</div>${quotedBibleHtml}`;
  } else {
    const s2 = secFor(notesTab);
    const itemHtml = (it) =>
      it.ref
        ? `<div class="note-item verse-note" data-start="${esc(String(it.ref).split(":")[1]?.match(/\d+/)?.[0] || "")}"><div class="note-head"><button class="vref" data-verse="${esc(it.ref)}" aria-label="Go to verse ${esc(it.ref)}">${esc(it.ref)}</button><strong>${esc(it.head)}</strong>${ev(it.ev)}</div>${
            it.html
              ? `<div class="full-note">${it.html}</div>`
              : `${paras(it.text)
                  .join("")
                  .replace(/<\/p>$/, "")}${cite(it.src)}</p>`
          }</div>`
        : it.word
          ? `<div class="note-item word-item"><div class="word-line"><span class="orig" lang="${s2.lang === "Hebrew" ? "he" : "el"}" dir="${s2.lang === "Hebrew" ? "rtl" : "ltr"}">${esc(it.word)}</span><span class="say">${esc(it.say)}</span><span class="means">“${esc(it.means)}”</span>${ev(it.ev)}</div>
        ${it.strongs ? `<p class="strongs"><span class="strongs-num">Strong's ${esc(it.strongs)}</span>${it.count ? ` Used ${esc(it.count)} in the ${s2.lang === "Hebrew" ? "Hebrew Old Testament" : "Greek New Testament"}.` : ""}</p>` : ""}
        ${paras(it.text)
          .join("")
          .replace(/<\/p>$/, "")}${cite(it.src)}</p></div>`
          : `<div class="note-item${it.part ? " common-ground" : ""}${s2.id === "views" ? " view-item" : ""}"><div class="note-head"><strong>${esc(it.head)}</strong>${it.who ? `<span class="who">${esc(it.who)}</span>` : ev(it.ev)}</div>${paras(it.text).join("")}${it.ask ? `<p class="view-ask"><strong>Questions raised:</strong> ${esc(it.ask)}</p>` : ""}${readMore(it.src)}</div>`;
    const list = (items) => items.map(itemHtml).join("");
    body =
      s2.id !== "views"
        ? list(s2.items)
        : viewParts(s2.items)
            .map(
              (p) =>
                `<h3 class="views-part">${p.title}</h3><p class="views-line">${p.line}</p>${list(p.items)}`,
            )
            .join("");
    if (s2.foot) body += `<div class="full-note">${s2.foot}</div>`;
    if (s2.lang)
      body += `<p class="muted small-print">Strong's numbers follow James Strong's Exhaustive Concordance (1890). Counts are approximate and vary a little by edition and by how word forms are grouped.</p>`;
  }
  el.innerHTML = panel(
    notesTab === "verses" && sec("verses").foot
      ? isKidsLook()
        ? "What each part of the chapter means, in plain words."
        : "A plain explanation of every verse in this chapter, in order. Tap a line with an arrow to hear from preachers and teachers of many churches."
      : notesTab === "views"
        ? "" // each part has its own line
        : ABOUT[notesTab],
    body,
  );
  // Connect the buttons
  el.querySelectorAll("[data-verse]").forEach((b) =>
    b.addEventListener("click", () => {
      const v = parseInt(String(b.dataset.verse).split(":")[1], 10);
      if (v) goToVerse(v);
    }),
  );
  wireRef(el, book, chapter);
  el.querySelectorAll("[data-cite]").forEach((b) =>
    b.addEventListener("click", () => {
      notesTab = "sources";
      renderNotes(book, chapter);
      $(`#src-${b.dataset.cite}`)?.classList.add("hi");
    }),
  );
}

// Chooses which page of the panel is showing.
export const setNotesTab = (value) => {
  notesTab = value;
};

// Adds the Reference & Resources tab. Runs once, when the app starts.
export function initResources() {
  refTab = pullTab(
    "refTab",
    "Reference &amp; Resources",
    () => !refFolded(),
    (out) => foldRef(!out),
  );
  $("#studyNotes").before(refTab);
  refDrawer.setAttribute("aria-label", "Reference and Resources");
  refEdge = pullTab(
    "refEdge",
    "",
    () => !refDrawer.hidden,
    (out) => setRefDrawer(out),
  );
  refScrim.addEventListener("click", () => setRefDrawer(false));
  document.body.append(refScrim, refDrawer);
  pullTabs.prepend(refEdge);
  refDrawer.append($("#studyNotes"));
  nameTab(refEdge, false, "Reference & Resources");
  // Going to a verse or a passage from the panel: put it away first, so the text can be seen.
  refDrawer.addEventListener(
    "click",
    (e) => {
      if (e.target.closest("[data-verse], [data-go], [data-ch], .sc-v, .sc-ref, [data-ask]"))
        setRefDrawer(false);
    },
    true,
  );
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || document.querySelector("dialog[open]")) return;
    setRefDrawer(false);
    if (document.querySelector(".margin-scrim:not(.ref-scrim)")) setMargin(false);
  });
  $("#studyNotes").addEventListener("click", playHere);
  $("#watchBtn").addEventListener("click", () => {
    const { book, chapter } = store.get("last");
    notesTab = "watch";
    libraryReach = "chapter";
    refAt = `${book}.${chapter}`; // so the panel opens at this page, not at its list
    renderNotes(book, chapter);
    showRef();
    (refDrawer.contains($("#studyNotes")) ? refDrawer : $("#studyNotes")).scrollTop = 0;
  });
  $("#resourcePicks").addEventListener("click", (e) => {
    const id = e.target.closest("[data-pick]")?.dataset.pick;
    if (id === undefined) return;
    if (id) showRefPage(id);
    else showRefList();
    if (refDrawer.contains($("#studyNotes"))) refDrawer.scrollTop = 0;
  });
  loadVideosWhenQuiet();
  document.addEventListener("look-changed", () => {
    const { book, chapter } = store.get("last");
    if ($("#studyNotes").childElementCount) renderNotes(book, chapter); // already drawn once
  });
  new ResizeObserver(checkRefSide).observe($("#view-read"));
}
