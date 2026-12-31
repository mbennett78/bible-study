// My history: progress, favorites, visit history and saved studies.
import { headerScene } from "../art/art.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { PATH_BY_ID, pathChapters } from "../core/paths.js";
import { store } from "../core/store.js";
import { shownLook } from "./appearance.js";
import { renderDiaryToday, renderJournalList, unlockButton } from "./journal.js";
import { markNav } from "./navigation.js";
import { goPassage } from "./open-passages.js";
import { goToPlace } from "./place.js";
import { renderKnowledge } from "./quick-check.js";
import { playHere } from "./resources.js";
import { drawSavedSongs } from "./songs.js";
import { savedAnswersHtml } from "./study-devotionals.js";
import { renderPath, renderProgress } from "./study-paths.js";
import { renderVerseMarks } from "./verse-tools.js";

// Journal has its own button in the menu: it opens My history on its Journal page. My history
// itself (books, history, saved) opens from the Bible study page.
export let segment = "progress";

/* ---------- Favorites & visit history ---------- */
export const fmtDate = (iso) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
};

// "JHN.3" becomes its book, its chapter and its name, "John 3".
export const keyRef = (k) => {
  const [book, ch] = k.split(".");
  return { book, chapter: Number(ch), name: `${BOOK_BY_ID[book].name} ${ch}` };
};

// Fills in the heart when this chapter is a favorite.
export function updateFavorite() {
  const { book, chapter } = store.get("last");
  $("#favBtn").setAttribute("aria-pressed", String(store.isFavorite(book, chapter)));
}

// "First time studying this chapter", or when they were last here.
export function updateVisitLine() {
  const { book, chapter } = store.get("last");
  const v = store.visit(book, chapter);
  const prev = v && v.dates[1];
  $("#visitLine").textContent = !v
    ? "First time studying this chapter"
    : v.count === 1
      ? `First studied ${fmtDate(v.dates[0])}`
      : `Visited ${v.count} times · previous visit ${fmtDate(prev)}`;
}
/* ---------- My history: history & favorites ---------- */

// The chapter the Keep reading button goes to.
export function showKeepReading() {
  const { book, chapter } = store.get("last");
  $("#myBibleGoRef").textContent = `${BOOK_BY_ID[book]?.name || "John"} ${chapter || 1}`;
}

// Draws the My history page, on whichever tab is open.
export function renderMyStudy() {
  showKeepReading();
  document
    .querySelectorAll(".segments button")
    .forEach((b) => b.setAttribute("aria-selected", String(b.dataset.seg === segment)));
  if (document.body.dataset.view === "books") markNav(segment === "journal" ? "journal" : "books");
  document.querySelectorAll("[data-seg-panel]").forEach((p) => {
    p.hidden = p.dataset.segPanel !== segment;
  });
  if (segment === "progress") {
    renderProgress();
    renderKnowledge();
  }
  if (segment === "journal") {
    renderDiaryToday();
    renderJournalList();
  }
  if (segment === "history")
    renderLog(
      "#historyList",
      store.allVisits(),
      (v) => `
    <strong>${esc(keyRef(v.key).name)}</strong><span class="tag">${store.isFavorite(keyRef(v.key).book, keyRef(v.key).chapter) ? "♥ " : ""}${store.isRead(keyRef(v.key).book, keyRef(v.key).chapter) ? "Read" : ""}</span>
    <small>Visited ${v.count} time${v.count === 1 ? "" : "s"} · last ${fmtDate(v.last)}</small><span></span>
    ${v.count > 1 ? `<span class="log-dates">Visits: ${v.dates.slice(0, 6).map(fmtDate).join(" · ")}</span>` : ""}`,
      "Chapters you open will show up here with the dates you studied them.",
    );
  if (segment === "favorites") {
    renderVerseMarks();
    drawSavedSongs($("#savedSongs"));
  }
  if (segment === "favorites")
    renderLog(
      "#favList",
      store.allFavorites(),
      (f) => {
        const v = store.visit(keyRef(f.key).book, keyRef(f.key).chapter);
        return `<strong>${esc(keyRef(f.key).name)}</strong><span class="tag">♥</span><small>Saved ${fmtDate(f.at)}${v ? ` · visited ${v.count} time${v.count === 1 ? "" : "s"}` : ""}</small>`;
      },
      "Tap the heart under a chapter to keep it here.",
    );
}

// A list of chapters to tap, or a friendly line when there are none.
function renderLog(sel, items, row, emptyText) {
  const el = $(sel);
  el.innerHTML = items.length
    ? items.map((it) => `<button class="log-row" data-key="${it.key}">${row(it)}</button>`).join("")
    : `<p class="empty">${emptyText}</p>`;
  el.querySelectorAll("[data-key]").forEach((b) =>
    b.addEventListener("click", () => {
      const r = keyRef(b.dataset.key);
      goPassage(r.book, r.chapter);
    }),
  );
}

/* ---------- Saved studies: each time a study was saved and started over ---------- */
export function archiveHtml() {
  const list = store.get("archives");
  if (!list.length) return "";
  return `<div class="archive"><h2>My saved studies</h2>${list
    .map((a) => {
      const total = pathChapters(a.pathId).length;
      const n = Object.keys(a.reads).length;
      return `<button class="archive-row" data-archive="${esc(a.id)}"><strong>${esc(PATH_BY_ID[a.pathId].title)}</strong><span class="tag">${n === total ? "Finished ✓" : `${n} of ${total}`}</span><small>${fmtDate(a.started)} to ${fmtDate(a.ended)}</small></button>`;
    })
    .join("")}</div>`;
}

// Connects the saved studies.
export function wireArchive(root) {
  root
    .querySelectorAll("[data-archive]")
    .forEach((b) => b.addEventListener("click", () => showArchive(b.dataset.archive)));
}

// Opens one saved study: its dates, its answers and its chapters.
async function showArchive(id) {
  const a = store.get("archives").find((x) => x.id === id);
  if (!a) return;
  const p = PATH_BY_ID[a.pathId];
  const list = pathChapters(a.pathId);
  const inRange = (iso) => iso >= a.started && iso <= a.ended;
  const journals = store.allJournal().filter((j) => inRange(j.updated)).length;
  const rounds = store.get("trivia").sessions.filter((t) => inRange(t.at));
  const view = $("#pathView");
  view.innerHTML = `${headerScene(shownLook())}
    <button class="small" id="archiveBack">‹ Back to my studies</button>
    <h1>${esc(p.title)}</h1>
    <p class="readonly-note">Saved study, from ${fmtDate(a.started)} to ${fmtDate(a.ended)}: ${Object.keys(a.reads).length} of ${list.length} chapters read${journals ? `, ${journals} journal entr${journals === 1 ? "y" : "ies"} written` : ""}${rounds.length ? `, ${rounds.length} trivia round${rounds.length === 1 ? "" : "s"} played` : ""}. Tap any chapter to read it again.</p>
    <div id="archiveAnswers"></div>
    ${p.stages
      .map((s, si) => {
        const chs = list.filter((c) => c.stage === si);
        const n = chs.filter((c) => a.reads[`${c.book}.${c.chapter}`]).length;
        return `<details class="stage${n === chs.length ? " is-done" : ""}"><summary><strong>${si + 1}. ${esc(s.title)}</strong><span class="count">${n}/${chs.length}</span><div class="bar"><span style="width:${(n / chs.length) * 100}%"></span></div></summary>
        <div class="chapter-grid">${chs.map((c) => `<button class="${a.reads[`${c.book}.${c.chapter}`] ? "is-read" : ""}" data-b="${c.book}" data-c="${c.chapter}" aria-label="${esc(BOOK_BY_ID[c.book].name)} ${c.chapter}">${c.chapter}</button>`).join("")}</div></details>`;
      })
      .join("")}`;
  $("#archiveBack").addEventListener("click", () => {
    renderPath();
    if ($("#myPath")) $("#myPath").open = true;
    $("#pathView .archive")?.scrollIntoView({ block: "center" });
  });
  view.querySelectorAll("[data-b]").forEach((b) =>
    b.addEventListener("click", () => {
      goPassage(b.dataset.b, Number(b.dataset.c));
    }),
  );
  window.scrollTo(0, 0);
  const answers = await savedAnswersHtml(a),
    box = $("#archiveAnswers");
  if (!box) return; // they've already gone back
  box.innerHTML = answers;
  const lock = box.querySelector("[data-saved-lock]");
  lock?.replaceWith(unlockButton("journal", () => showArchive(id)));
}

// Chooses which tab of My history is showing.
export const setSegment = (value) => {
  segment = value;
};

// Connects the buttons on the My history page. Runs once, when the app starts.
export function initMyReading() {
  $("#favBtn").addEventListener("click", () => {
    const { book, chapter } = store.get("last");
    store.toggleFavorite(book, chapter);
    updateFavorite();
  });

  document.querySelectorAll(".segments button").forEach((b) =>
    b.addEventListener("click", () => {
      segment = b.dataset.seg;
      renderMyStudy();
    }),
  );
  $("#savedSongs").addEventListener("click", playHere);
  $("#myBibleGo").addEventListener("click", () => goToPlace());
}
