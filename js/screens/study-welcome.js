// The welcome to each of the four Bible studies: what it's about, and what to expect along the way. It shows once
// for each study, the first time someone opens it, and again only when they start that study over.
//
// Everything it says is worked out from the study itself, so it stays true when a study changes.
import { groupAt } from "../content/reading-groups.js";
import { soon } from "../core/auth.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { PATH_BY_ID, pathChapters } from "../core/paths.js";
import { store } from "../core/store.js";
import { PATH_ICONS } from "./home.js";
import { goPassage } from "./open-passages.js";
import { nextUnread } from "./study-paths.js";

const sheet = document.createElement("dialog");
let synced = null; // finishes once this device knows what was seen on the others

// Whether this time through a study hasn't been welcomed yet.
export function welcomeDue(id) {
  const seen = store.get("studyWelcomed")[id];
  return !seen || seen < (store.get("pathStarted")[id] || "");
}

// "3 or 4", or "3" when both are the same.
const between = (low, high) => (low === high ? `${low}` : `${low} or ${high}`);

// How many chapters usually go together in a study: the middle half of its groups.
export function usualGroup(id) {
  const groups = new Set(pathChapters(id).map((c) => groupAt(id, c.book, c.chapter)));
  const sizes = [...groups].map((g) => g.chapters.length).sort((a, b) => a - b);
  const at = (part) => sizes[Math.floor(sizes.length * part)];
  return between(at(0.25), at(0.75));
}

// How many chapters a day finish a study in a year.
export function dailyChapters(id) {
  const aDay = pathChapters(id).length / 365;
  return between(Math.floor(aDay), Math.ceil(aDay));
}

// The welcome's words. "next" is the chapter they'll read when they tap the button.
function welcomeHtml(id, next) {
  const p = PATH_BY_ID[id],
    begun = store.pathReadCount(id) > 0,
    group = groupAt(id, next.book, next.chapter),
    bookName = BOOK_BY_ID[next.book].name;
  const points = [
    ["✅", "Quick check", "After every chapter."],
    [
      "💭",
      "Questions to think about",
      `Your ${begun ? "next" : "first"} ones come after ${bookName} ${group.last}, then usually every ${usualGroup(id)} chapters. They're about ${p.topics}.`,
    ],
    ["📖", "A little each day", `About ${dailyChapters(id)} chapters a day takes a year. Any pace is fine.`],
    [
      "👣",
      "One small section at a time",
      `Chapters that go together make a section, like ${group.name}. The top of the page shows where you are.`,
    ],
  ];
  return `<div class="sw-top" data-study="${id}"><span class="pc-icon">${PATH_ICONS[id]}</span><small>Bible study · ${esc(p.kind)}</small>
      <h2 id="studyWelcomeTitle">${esc(p.title)}</h2><p>${esc(p.lens)}</p></div>
    <p class="sw-focus">${esc(p.blurb)}</p>
    <ul>${points.map(([icon, name, words]) => `<li><span aria-hidden="true">${icon}</span><span><strong>${name}</strong> ${esc(words)}</span></li>`).join("")}</ul>
    <p class="sw-new">This study is updated regularly as we improve it.</p>
    <div class="sw-go"><button type="button" class="continue-btn" data-study="${id}" data-go>${begun ? "Continue" : "Start"}: ${esc(bookName)} ${next.chapter}</button></div>`;
}

// Shows the welcome to the study they're on, if it's due. Called when the Bible study page opens, and when a study
// is chosen or started over. Closing it leaves them on the Bible study page.
export async function welcomeToStudy() {
  const id = store.get("activePath");
  if (!id || !welcomeDue(id)) return;
  await soon(synced, 3000).catch(() => {}); // it may have been seen on another device
  const next = nextUnread(id);
  const busy =
    document.querySelector("dialog[open]") || !$("#myPath") || document.body.dataset.view !== "path";
  if (busy || !next || store.get("activePath") !== id || !welcomeDue(id)) return;
  store.set("studyWelcomed", { ...store.get("studyWelcomed"), [id]: new Date().toISOString() });
  sheet.innerHTML = welcomeHtml(id, next);
  sheet.querySelector("[data-go]").addEventListener("click", () => {
    sheet.close();
    goPassage(next.book, next.chapter);
  });
  sheet.showModal();
  sheet.scrollTop = 0;
}

// Adds the window to the page. Runs once, when the app starts.
export function initStudyWelcome(firstSync) {
  synced = firstSync;
  sheet.id = "studyWelcome";
  sheet.setAttribute("aria-labelledby", "studyWelcomeTitle");
  document.body.append(sheet);
}
