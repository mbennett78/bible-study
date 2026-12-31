// The pull-out tabs on the right edge, and the My Bible drawer.
import { BOOKS } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { PATH_BY_ID, expandReading, readingLabel } from "../core/paths.js";
import { store } from "../core/store.js";
import { openMyNotes } from "./everything-written.js";
import { setBarsAway, setLastY } from "./navigation.js";
import { goPassage, readingNow } from "./open-passages.js";
import { setRefDrawer } from "./resources.js";
import { todayPlan } from "./study-paths.js";
import { verseMarkEls } from "./verse-tools.js";

/* ---------- Pull-out tabs on the right edge: Reference & Resources, and My Bible under it ---------- */
// Click a tab, or drag it like a real one: to the left brings its panel out.
export function pullTab(id, words, isOut, setOut) {
  const el = Object.assign(document.createElement("button"), {
    type: "button",
    id,
    className: "pull-out",
    innerHTML: `<span class="po-arrow" aria-hidden="true"></span><span class="po-words">${words}</span>`,
  });
  let from = null,
    dragged = false;
  el.addEventListener("pointerdown", (e) => {
    from = e.clientX;
    dragged = false;
    el.setPointerCapture?.(e.pointerId);
  });
  el.addEventListener("pointercancel", () => {
    from = null;
  });
  el.addEventListener("pointerup", (e) => {
    const dx = from === null ? 0 : e.clientX - from;
    from = null;
    if (Math.abs(dx) < 24) return; // a tap: the click does it
    dragged = true;
    setTimeout(() => {
      dragged = false;
    }, 50);
    setOut(dx < 0);
  });
  el.addEventListener("click", () => {
    if (!dragged) setOut(!isOut());
  });
  return el;
}

// Keeps a tab's words, and what a screen reader says, matched to whether it's open.
export function nameTab(el, out, name) {
  el.querySelector(".po-words").textContent = name;
  el.classList.toggle("is-out", out);
  el.setAttribute("aria-expanded", String(out));
  el.setAttribute("aria-label", `${out ? "Put away" : "Pull out"} ${name}`);
}

// The lines re-wrap when the page gets wider or narrower: keep the same verse at the same height.
export function keepingVerse(change) {
  const line = $(".topbar")?.getBoundingClientRect().bottom || 0;
  const mark =
    readingNow() && window.scrollY > 80
      ? verseMarkEls().find((m) => m.getBoundingClientRect().top >= line)
      : null;
  const was = mark?.getBoundingClientRect().top;
  change();
  if (mark && was < window.innerHeight) {
    window.scrollBy(0, mark.getBoundingClientRect().top - was);
    setLastY(window.scrollY);
  }
}
/* ---------- Learning path margin ---------- */

let booksTab;

// Both tabs sit here, one under the other, and ride on the edge of whichever panel is out.
export const pullTabs = Object.assign(document.createElement("div"), {
  id: "pullTabs",
  className: "pull-tabs",
});

// The ＋ Note tab, under the other two. It opens My notes ready to type.
let noteTab;

// Puts the number of notes on this chapter on the tab, when there are any.
export function markNoteTab(count) {
  if (!noteTab) return;
  noteTab.querySelector(".po-count").textContent = count || "";
  noteTab.setAttribute("aria-label", `Add a note${count ? `. ${count} on this chapter` : ""}`);
}

// The same, for the My Bible tab.
const syncBooksTab = () => nameTab(booksTab, !$("#margin").hidden, "My Bible");

// Opens or closes the My Bible drawer.
export function setMargin(open, { save = true } = {}) {
  if (open) setRefDrawer(false); // one at a time on small screens
  if (save) store.set("margin", open);
  $("#margin").hidden = !open;
  document.body.classList.toggle("margin-open", open);
  $("#marginBtn").setAttribute("aria-expanded", String(open));
  document.querySelector(".margin-scrim:not(.ref-scrim)")?.remove();
  if (open && window.innerWidth < 1000) {
    setBarsAway(false); // the bottom menu stays below the list
    const scrim = Object.assign(document.createElement("div"), { className: "margin-scrim" });
    scrim.addEventListener("click", () => setMargin(false));
    document.body.append(scrim);
  }
  renderMargin();
}

// Done, started or not started, as a small icon.
function statusIcon(done, total) {
  if (done === total) return `<span class="st done" aria-label="Done">✓</span>`;
  if (done > 0) return `<span class="st part" aria-label="Started">◐</span>`;
  return `<span class="st none" aria-label="Not started">○</span>`;
}

let showStudy = false; // the drawer shows the current study instead of the whole Bible

// Draws the drawer: everywhere they've read, or the stages of the current study.
export function renderMargin() {
  syncBooksTab();
  if ($("#margin").hidden) return;
  const active = store.get("activePath");
  const here = store.get("last");
  let html = active
    ? `<div class="margin-which" role="group" aria-label="What to show"><button type="button" data-which="all" aria-pressed="${!showStudy}">Whole Bible</button><button type="button" data-which="study" aria-pressed="${showStudy}">This study</button></div>`
    : "";
  if (active && showStudy) {
    const p = PATH_BY_ID[active];
    $("#margin").dataset.study = active; // a study's own list wears its color, so it can't be mistaken for My Bible
    $("#marginTitle").textContent = `Bible study: ${p.title}`;
    html += `<p class="margin-says"><em>Only what you've checked off in this Bible study.</em></p>`;
    const plan = store.get("yearPace") ? todayPlan(active) : null;
    if (plan)
      html += `<div class="margin-today">${plan.left ? `Today: ${esc(plan.label)}` : "Today's reading is done ✓"}</div>`;
    p.stages.forEach((s, si) => {
      html += `<p class="margin-stage">${si + 1}. ${esc(s.title)}</p>`;
      s.readings.forEach((r) => {
        const chs = expandReading(r);
        const n = chs.filter((c) => store.isPathRead(active, c.book, c.chapter)).length;
        const first = chs.find((c) => !store.isPathRead(active, c.book, c.chapter)) || chs[0];
        const isHere = chs.some((c) => c.book === here.book && c.chapter === here.chapter);
        html += `<button class="margin-book${isHere ? " is-here" : ""}" data-b="${first.book}" data-c="${first.chapter}">${statusIcon(n, chs.length)}${esc(readingLabel(r))}<small>${n}/${chs.length}</small></button>`;
      });
    });
  } else {
    delete $("#margin").dataset.study;
    $("#marginTitle").textContent = "My Bible";
    html += `<p class="margin-says"><em>👣 Everywhere you've walked in the Bible, in any study or on your own. Each Bible study keeps its own path.</em></p>`;
    const row = (b) => {
      const n = store.readCount(b.id);
      const first =
        Array.from({ length: b.chapters }, (_, k) => k + 1).find((ch) => !store.isRead(b.id, ch)) || 1;
      return `<button class="margin-book${here.book === b.id ? " is-here" : ""}" data-b="${b.id}" data-c="${first}">${statusIcon(n, b.chapters)}${esc(b.name)}<small>${n}/${b.chapters}</small></button>`;
    };
    // The books they've read in come first, whichever study it was for. The rest wait behind a tap, and stay
    // unfolded once someone opens them.
    const unfolded = $("#marginBody .margin-rest")?.open;
    const been = BOOKS.filter((b) => store.readCount(b.id) || here.book === b.id),
      rest = BOOKS.filter((b) => !been.includes(b));
    html += `<p class="margin-stage">Where you've been</p>${been.map(row).join("")}
      <details class="margin-rest"${(unfolded ?? been.length < 2) ? " open" : ""}><summary>All the other books</summary>${[
        0, 39,
      ]
        .map((from) => {
          const books = rest.filter((b) => BOOKS.indexOf(b) >= 39 === Boolean(from));
          return books.length
            ? `<p class="margin-stage">${from ? "New Testament" : "Old Testament"}</p>${books.map(row).join("")}`
            : "";
        })
        .join("")}</details>`;
  }
  $("#marginBody").innerHTML = html;
  $("#marginBody")
    .querySelectorAll("[data-which]")
    .forEach((b) =>
      b.addEventListener("click", () => {
        showStudy = b.dataset.which === "study";
        renderMargin();
        $(`#marginBody [data-which="${b.dataset.which}"]`).focus();
      }),
    );
  $("#marginBody")
    .querySelectorAll("[data-b]")
    .forEach((btn) =>
      btn.addEventListener("click", () => {
        if (window.innerWidth < 1000) setMargin(false);
        goPassage(btn.dataset.b, Number(btn.dataset.c));
      }),
    );
}

// Adds the My Bible tab to the edge of the screen. Runs once, when the app starts.
export function initDrawers() {
  booksTab = pullTab(
    "booksTab",
    "",
    () => !$("#margin").hidden,
    (out) => {
      if (out === $("#margin").hidden) keepingVerse(() => setMargin(out));
    },
  );
  noteTab = pullTab(
    "noteTab",
    "Note",
    () => false,
    (out) => out && openMyNotes({ write: true }),
  );
  noteTab.insertAdjacentHTML("beforeend", `<span class="po-count" aria-hidden="true"></span>`);
  markNoteTab(0);
  pullTabs.append(booksTab, noteTab);
  $("#margin").after(pullTabs);
  $("#marginBtn").addEventListener("click", () => keepingVerse(() => setMargin($("#margin").hidden)));
  $("#marginClose").addEventListener("click", () => setMargin(false));
}
