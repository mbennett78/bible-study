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

// How many chapters usually go together in a study, such as "2 to 4". About one group in five is longer or shorter.
export function usualGroup(id) {
  const groups = new Set(pathChapters(id).map((c) => groupAt(id, c.book, c.chapter)));
  const sizes = [...groups].map((g) => g.chapters.length).sort((a, b) => a - b);
  const at = (part) => sizes[Math.floor(sizes.length * part)];
  return `${at(0.1)} to ${at(0.75)}`;
}

// How long a study takes, with a month to spare for days people miss: "about 10 to 14 months, reading 3 or 4 chapters most days".
export function howLong(id) {
  const total = pathChapters(id).length,
    fewer = Math.floor(total / 365),
    more = Math.ceil(total / 365);
  const months = (aDay) => Math.round(total / aDay / (365 / 12));
  return `about ${months(more)} to ${months(fewer) + 1} months, reading ${fewer} or ${more} chapters most days`;
}

// The welcome's words. "next" is the chapter they'll read when they tap the button, or null once they've finished.
function welcomeHtml(id, next) {
  const p = PATH_BY_ID[id],
    begun = store.pathReadCount(id) > 0,
    bookName = next && BOOK_BY_ID[next.book].name,
    group = next && groupAt(id, next.book, next.chapter);
  // Each part is a heading and a few short sentences, one to a line, so it reads at a glance.
  const parts = [
    ["📖", "What we'll do", p.welcome.match(/[^.]+\./g).map((line) => line.trim())],
    [
      "✅",
      "Quick Check: after every chapter",
      [
        "It helps you see what you remember.",
        "One or two questions may look back at chapters you've already completed.",
      ],
    ],
    [
      "💭",
      `Devotional: every ${usualGroup(id)} chapters`,
      [
        `Sometimes it's a little more or less.${next ? ` Your ${begun ? "next" : "first"} one is after ${bookName} ${group.last}.` : ""}`,
        "Each one takes about 10 to 30 minutes.",
        p.devotionals,
        "When a question names another passage, tap it to read it, or use Split screen.",
        "Tap ＋ Write my answer under any question. Your answers are kept in this study's own journal.",
      ],
    ],
    [
      "🗓️",
      "Go at your own pace",
      [
        `This study takes ${howLong(id)}.`,
        "Some days you may do several devotionals, and other days one or none.",
        "If you do all four studies, you'll go through the whole Bible four times in about 3 to 5 years.",
      ],
    ],
  ];
  return `<div class="sw-top" data-study="${id}"><span class="pc-icon">${PATH_ICONS[id]}</span><small>Bible study · ${esc(p.kind)}</small>
      <h2 id="studyWelcomeTitle">${esc(p.title)}</h2><p>${esc(p.lens)}</p></div>
    ${parts.map(([icon, name, lines]) => `<section class="sw-part" data-study="${id}"><h3><span aria-hidden="true">${icon}</span> ${esc(name)}</h3><ul>${lines.map((line) => `<li>${esc(line)}</li>`).join("")}</ul></section>`).join("")}
    <p class="sw-new">This study is updated regularly as we improve it. You can read this again any time: tap About on the Bible study page.</p>
    <div class="sw-go"><button type="button" class="continue-btn" data-study="${id}" data-go>${next ? `${begun ? "Continue" : "Start"}: ${esc(bookName)} ${next.chapter}` : "Close"}</button></div>`;
}

// Opens the window on one study's welcome.
function openWelcome(id) {
  const next = nextUnread(id);
  sheet.innerHTML = welcomeHtml(id, next);
  sheet.querySelector("[data-go]").addEventListener("click", () => {
    sheet.close();
    if (next) goPassage(next.book, next.chapter);
  });
  sheet.showModal();
  sheet.scrollTop = 0;
}

// The About button on the study they're on: the same welcome, whenever they'd like it.
export const aboutStudy = () => openWelcome(store.get("activePath"));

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
  openWelcome(id);
}

// Adds the window to the page. Runs once, when the app starts.
export function initStudyWelcome(firstSync) {
  synced = firstSync;
  sheet.id = "studyWelcome";
  sheet.setAttribute("aria-labelledby", "studyWelcomeTitle");
  document.body.append(sheet);
}
