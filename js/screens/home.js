// The Home page and the verse of the day.
import { cornerSprig, headerScene } from "../art/art.js";
import { dailyToday } from "../content/daily.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { PATH_BY_ID, PATH_ORDER, pathChapters } from "../core/paths.js";
import { store } from "../core/store.js";
import { getChapter } from "../core/text.js";
import { shownLook } from "./appearance.js";
import { buddy } from "./buddy-visits.js";
import { renderMargin } from "./drawers.js";
import { openEntry } from "./entry-editor.js";
import { showView } from "./navigation.js";
import { goPassage } from "./open-passages.js";
import { openPicker } from "./passage-picker.js";
import { openChapter, sanitize } from "./reader.js";
import { seasonPrayerHtml } from "./seasonal-prayers.js";
import { SETUP_STEPS, openSetup, setupSet, setupState } from "./setup.js";
import { nextUnread, renderPath, updatePathBits } from "./study-paths.js";
import { welcomeDue } from "./study-welcome.js";

/* ---------- Home: the four study paths ---------- */
export const PATH_ICONS = {
  chronological: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  themes: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20C8 16 12 10 20 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="9" cy="12" rx="3.6" ry="1.5" transform="rotate(-50 9 12)" fill="currentColor"/><ellipse cx="13" cy="12.5" rx="3.6" ry="1.5" transform="rotate(20 13 12.5)" fill="currentColor"/><ellipse cx="14" cy="7.5" rx="3.6" ry="1.5" transform="rotate(-55 14 7.5)" fill="currentColor"/><circle cx="17.5" cy="9" r="1.4" fill="currentColor"/></svg>`,
  audience: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="16.5" cy="9" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 19c.8-3.5 3-5 5.5-5s4.7 1.5 5.5 5M13.5 14.5c.9-.6 1.9-.9 3-.9 2.2 0 4 1.3 4.8 4.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  general: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5C5.7 4.5 9 4.5 12 6.3c3-1.8 6.3-1.8 9-.8v13c-2.7-1-6-1-9 .8-3-1.8-6.3-1.8-9-.8zM12 6.3v13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
};

// The cards for the four Bible studies. The one in progress comes first.
export function pathCardsHtml() {
  const active = store.get("activePath");
  const card = (id, featured = false) => {
    const p = PATH_BY_ID[id];
    const done = store.pathReadCount(id),
      total = pathChapters(id).length;
    const isActive = id === active;
    const label = featured
      ? done
        ? "Keep reading"
        : "Start reading"
      : isActive
        ? "Continue"
        : done
          ? "Pick up again"
          : "Start this study";
    return `<div class="path-card${isActive ? " is-active" : ""}${featured ? " my-bible" : ""}" data-study="${id}">
      <div class="pc-top"><span class="pc-icon">${PATH_ICONS[id]}</span><div><small class="pc-kind">Bible study · ${esc(p.kind)}</small><h2>${esc(p.title)}</h2>${isActive ? `<span class="pc-badge">Your current path</span>` : ""}</div></div>
      <p><strong>${esc(p.lens)}.</strong> ${esc(p.blurb)}</p>
      ${done ? `<div class="bar"><span style="width:${(done / total) * 100}%"></span></div><span class="pc-meta">${done} of ${total.toLocaleString("en-US")} chapters read</span>` : ""}
      <div class="pc-actions"><button class="small" data-start="${id}"${featured ? ` data-read-now="1"` : ""}>${label}</button>${isActive ? `<button class="quiet-link" data-stages="${id}">See ${featured ? "sections" : "stages"}</button>` : ""}</div>
    </div>`;
  };
  // Traditional Study first, then the three self-guided studies, as four equal boxes. Every one has the same study
  // section, questions, journal and read-aloud under each chapter.
  const [mine, ...studies] = PATH_ORDER;
  return `<div class="path-cards four">${card(mine, true)}${studies.map((id) => card(id)).join("")}</div>`;
}

// Tapping a card starts that study, or carries on with it.
export function wirePathCards(root) {
  root.querySelectorAll("[data-start]").forEach((b) =>
    b.addEventListener("click", () => {
      const id = b.dataset.start;
      const wasActive = store.get("activePath") === id;
      store.startPath(id);
      updatePathBits();
      renderMargin();
      const next = nextUnread(id);
      if ((wasActive || b.dataset.readNow) && next && !welcomeDue(id)) {
        if (!wasActive) {
          renderPath(); // so ‹ Bible study comes back to the study they started
          window.scrollTo(0, 0);
        }
        goPassage(next.book, next.chapter);
      } else showView("path");
    }),
  );
  root.querySelectorAll("[data-stages]").forEach((b) => b.addEventListener("click", () => showView("path")));
}

// Home is short on purpose: a way into the Bible, and the verse of the day. Studies, games,
// the journal, notes and "where I left off" are all one tap away in the menu.
export function renderHome() {
  const view = $("#homeView");
  view.innerHTML = `${headerScene(shownLook())}
    <button class="mybible-go open-bible" id="homeBooks"><span class="mbg-icon" aria-hidden="true">📖</span><span><strong>Read the Bible</strong><small>Tap here to pick any book and chapter</small></span><svg class="ob-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    ${seasonPrayerHtml()}
    ${
      setupState() === "started"
        ? `<div class="card setup-resume" id="homeSetup"><h2>Finish setting up</h2>
      <p class="muted">Setup isn't finished yet: ${SETUP_STEPS.filter((st) => !st.done()).length || 1} quick step${SETUP_STEPS.filter((st) => !st.done()).length === 1 ? "" : "s"} left.</p>
      <div class="setup-resume-btns"><button class="big-btn" id="homeSetupGo">Continue to setup</button><button class="wb-new" id="homeSetupLater">Not now, keep reading</button></div></div>`
        : ""
    }
    ${dailyHtml()}
    <div class="home-end"></div>${cornerSprig()}${cornerSprig(true)}`;
  wireDaily(view);
  $("#homeBooks").addEventListener("click", openPicker);
  $("#homeSetupGo")?.addEventListener("click", () =>
    openSetup(
      Math.max(
        0,
        SETUP_STEPS.findIndex((st) => !st.done()),
      ),
    ),
  );
  // Continue: put setup away for now (it stays in Settings, under Set up app) and go back to reading.
  $("#homeSetupLater")?.addEventListener("click", () => {
    setupSet({ skipped: true });
    const l = store.get("last");
    showView("read");
    openChapter(l.book, l.chapter);
  });
}

/* ---------- Today: verse of the day, psalm and proverb, a question and a prayer ---------- */
const DAILY_PARTS = [
  ["verse", "Verse of the day"],
  ["readings", "Psalm and Proverb of the day"],
  ["question", "Think about (a question)"],
  ["prayer", "Prayer"],
];

// Only the verse shows until someone turns the others on under "Choose what shows".
export const dailyOn = (k) => {
  const d = store.get("daily") || {};
  return d[k] ?? k === "verse";
};

// Today's verse, readings, question and prayer: only the parts this person has turned on.
function dailyHtml() {
  const t = dailyToday();
  const v = t.verse,
    name = BOOK_BY_ID[v.book].name;
  const date = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  const parts = [];
  if (dailyOn("verse"))
    parts.push(`<div class="dy-verse"><span class="dy-label">Verse of the day</span>
      <blockquote id="dailyVerseText" class="dy-text">${esc(v.theme)}</blockquote>
      <button class="dy-ref" data-dgo="${v.book}.${v.chapter}.${v.verse}">${esc(name)} ${v.chapter}:${v.verse} · Read it in context ›</button></div>`);
  if (dailyOn("readings"))
    parts.push(
      `<div class="dy-row"><button class="dy-btn" data-dgo="PSA.${t.psalm}"><span aria-hidden="true">🎵</span> Psalm ${t.psalm}</button><button class="dy-btn" data-dgo="PRO.${t.proverb}"><span aria-hidden="true">💡</span> Proverbs ${t.proverb}</button></div>`,
    );
  if (dailyOn("question") || dailyOn("prayer"))
    parts.push(`<div class="dy-dev">${dailyOn("question") ? `<span class="dy-label">Think about</span><p>${esc(t.devotion[0])}</p>` : ""}
      ${dailyOn("prayer") ? `<span class="dy-label">Pray</span><p class="dy-prayer">${esc(t.devotion[1])}</p>` : ""}
      <button class="small" id="dailyWrite">✎ Write in my daily journal</button></div>`);
  return `<section class="daily-card" aria-label="Today">
    <div class="dy-head"><h2><span aria-hidden="true">☀️</span> Today</h2><span class="muted small-print">${esc(date)}</span><button class="quiet-link" id="dailyCustom">Choose what shows</button></div>
    ${parts.join("") || `<p class="muted small-print">Everything is turned off. Tap "Choose what shows" to turn things back on.</p>`}
    <div class="dy-custom" id="dailyCustomBox" hidden>${DAILY_PARTS.map(([k, l]) => `<label class="switch-row"><span>${l}</span><input type="checkbox" role="switch" data-dpart="${k}" ${dailyOn(k) ? "checked" : ""}></label>`).join("")}</div>
  </section>`;
}

// The words of one verse, taken from the chapter in the version this person reads.
export function verseFromHtml(html, v) {
  const tpl = document.createElement("template");
  tpl.innerHTML = sanitize(html);
  const marks = [...tpl.content.querySelectorAll(".v, .verse-num, .chapter-num, [data-number]")];
  const num = (m) =>
    m.classList.contains("chapter-num") ? 1 : parseInt(m.dataset.number || m.textContent, 10);
  const start = marks.find((m) => num(m) === v);
  if (!start) return "";
  const stop = marks.find(
    (m) => num(m) > v && start.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING,
  );
  const range = document.createRange();
  range.setStartAfter(start);
  if (stop) range.setEndBefore(stop);
  else range.setEndAfter(tpl.content.lastChild);
  const frag = range.cloneContents();
  // The section title after a verse ("Parable of the Ten Minas") isn't part of the verse.
  frag
    .querySelectorAll(
      "sup, .footnote, .crossref, h1, h2, h3, h4, " +
        ["s", "s1", "s2", "s3", "ms", "ms1", "ms2", "mr", "sr", "r", "sp", "qa", "d", "cl", "cd"]
          .map((c) => `p.${c}, div.${c}`)
          .join(", "),
    )
    .forEach((n) => n.remove());
  frag.querySelectorAll("p, div, br").forEach((n) => n.after(" ")); // keeps lines of poetry from running together
  return frag.textContent.replace(/\s+/g, " ").trim();
}

// Connects the buttons in the daily section.
function wireDaily(root) {
  const t = dailyToday();
  root.querySelectorAll("[data-dgo]").forEach((b) =>
    b.addEventListener("click", () => {
      const [book, ch, v] = b.dataset.dgo.split(".");
      goPassage(book, Number(ch), Number(v) || 0);
    }),
  );
  $("#dailyWrite")?.addEventListener("click", () => {
    showView("books");
    document.querySelector('[data-seg="journal"]')?.click();
    openEntry({ kind: "day" }); // right away, so the keyboard comes up on iPad and iPhone
  });
  $("#dailyCustom").addEventListener("click", () => {
    $("#dailyCustomBox").hidden = !$("#dailyCustomBox").hidden;
  });
  root.querySelectorAll("[data-dpart]").forEach((c) =>
    c.addEventListener("change", () => {
      store.set("daily", { ...(store.get("daily") || {}), [c.dataset.dpart]: c.checked });
      renderHome();
      $("#dailyCustomBox").hidden = false;
    }),
  );
  const box = $("#dailyVerseText");
  if (box)
    getChapter(store.get("version"), t.verse.book, t.verse.chapter)
      .then((r) => {
        const words = verseFromHtml(r.html, t.verse.verse);
        if (words && box.isConnected) {
          box.textContent = words;
          box.classList.add("has-words");
          buddy?.stepAside(); // off the words, now that they're here
        }
      })
      .catch(() => {
        /* the theme stays as a gentle stand-in */
      });
}
