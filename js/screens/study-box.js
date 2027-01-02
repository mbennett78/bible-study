// The box under a chapter for someone on a Bible study. It says which study this is and which chapters go
// together, what the Quick Check and the Devotional are for, and how far they've come in these chapters.
// Tapping a chapter's number checks it off, or takes the check away. Without a study, it's the plain box
// with the same two boxes in it.
//
// Quick check and the Devotional each open and close on their own. At the end of the reading, whichever isn't done
// yet has a soft glow (styles/study.css goes by its data-status), so it's clear what comes next.
import { groupAt } from "../content/reading-groups.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { PATH_BY_ID } from "../core/paths.js";
import { store } from "../core/store.js";
import { setDone } from "./completed.js";

// The study's chapters that are read together with the open one, or null without a study.
function groupOpen() {
  const study = store.get("activePath"),
    { book, chapter } = store.get("last");
  return study ? groupAt(study, book, chapter) : null;
}

// One button for each chapter in the group, with a check on the ones they've completed.
function progressHtml({ path, book, chapters }) {
  const done = chapters.filter((c) => store.isPathRead(path, book, c)),
    open = store.get("last").chapter;
  const buttons = chapters.map((c) => {
    const on = done.includes(c);
    return `<button type="button" data-chapter="${c}" aria-pressed="${on}"${c === open ? ' class="is-open"' : ""} aria-label="${esc(BOOK_BY_ID[book].name)} ${c} completed"><span aria-hidden="true">${on ? "✓" : ""}</span>${c}</button>`;
  });
  return `<p><strong>Progress: ${done.length} of ${chapters.length} completed</strong><small>Tap a chapter to check it off.</small></p>
    <div class="sb-chapters" role="group" aria-label="Chapters to check off">${buttons.join("")}</div>`;
}

// Draws the box for the open chapter. Called when the chapter, the study or a check changes.
export function updateStudyBox() {
  const group = groupOpen(),
    box = $("#checkBox");
  $("#studyProgress").hidden = !group;
  if (!group) {
    delete box.dataset.study;
    $("#checkTitle").innerHTML =
      "Check your understanding <small>Questions to answer and think about</small>";
    return;
  }
  box.dataset.study = group.path;
  $("#checkTitle").innerHTML =
    `<small>Bible study: ${esc(PATH_BY_ID[group.path].title)}</small>Covers ${esc(group.name)}`;
  $("#chapterChecks").innerHTML = progressHtml(group);
}

// Connects the chapter buttons. Runs once, when the app starts.
export function initStudyBox() {
  // The glow swells a few times when a box comes into view, then rests.
  const seen = new IntersectionObserver((all) =>
    all.forEach((x) => x.target.classList.toggle("in-view", x.isIntersecting)),
  );
  ["#triviaBox", "#devotionBox"].forEach((box) => seen.observe($(box)));
  $("#chapterChecks").addEventListener("click", (e) => {
    const button = e.target.closest("[data-chapter]");
    if (!button) return;
    const chapter = Number(button.dataset.chapter);
    setDone(groupOpen().book, chapter, button.getAttribute("aria-pressed") !== "true");
    $(`#chapterChecks [data-chapter="${chapter}"]`).focus({ preventScroll: true });
  });
}
