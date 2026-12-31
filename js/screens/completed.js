// Checking a chapter off as completed: the big button under the last verse, the sign at the top of a
// chapter that is already checked off, and Undo in both places.
//
// While someone follows one of the four Bible studies, "completed" means completed in that study, so
// the sign always agrees with the study's own count. Without a study it means read at all.
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { PATH_BY_ID } from "../core/paths.js";
import { store } from "../core/store.js";
import { buddy } from "./buddy-visits.js";
import { celebrate } from "./celebrations.js";
import { renderMargin } from "./drawers.js";
import { fmtDate } from "./my-reading.js";
import { updateDrive } from "./read-aloud.js";
import { refName } from "./reader.js";
import { pathIndex, updatePathBits } from "./study-paths.js";

// The study being followed, when this chapter is part of it.
function studyFor(book, chapter) {
  const path = store.get("activePath");
  return path && pathIndex(path, book, chapter) >= 0 ? path : null;
}

// Is this chapter checked off?
export function chapterDone(book, chapter) {
  const path = studyFor(book, chapter);
  return path ? store.isPathRead(path, book, chapter) : store.isRead(book, chapter);
}

// Was it read before, apart from this study? Then Undo leaves that earlier check alone.
function readElsewhere(path, book, chapter) {
  const key = `${book}.${chapter}`,
    reads = store.get("pathRead");
  if (Object.keys(reads).some((id) => id !== path && reads[id]?.[key])) return true;
  const here = new Date(reads[path]?.[key]),
    first = new Date(store.get("read")[key]);
  return here - first > 5000;
}

// Checks a chapter off, or takes the check away, everywhere it is counted.
export function setDone(book, chapter, on) {
  const path = studyFor(book, chapter);
  if (on) {
    if (!path || !store.isRead(book, chapter)) store.setRead(book, chapter, true);
    if (path) store.setPathRead(path, book, chapter, true);
  } else {
    if (!path || !readElsewhere(path, book, chapter)) store.setRead(book, chapter, false);
    if (path) store.setPathRead(path, book, chapter, false);
  }
  updateDone();
  updatePathBits();
  updateDrive();
  renderMargin();
  if (!on) return;
  const { name, chapters } = BOOK_BY_ID[book],
    whole = store.readCount(book) === chapters;
  if (whole) {
    $("#triviaHint").textContent = `You finished ${name}! Take a quick check on ${name}`;
    $("#triviaBtn").classList.add("glow");
    buddy.celebrate(`You finished ${name}! I'm SO proud of you! 🎉`);
  }
  celebrate(whole ? "big" : "small");
}

// The open chapter: checked off, or not any more.
export function toggleRead() {
  const { book, chapter } = store.get("last");
  setDone(book, chapter, !chapterDone(book, chapter));
}

// "✓ Genesis 1 completed · Dec 27, 2026 · Undo"
export function doneLineHtml(book, chapter) {
  const key = `${book}.${chapter}`,
    path = studyFor(book, chapter),
    at = path ? store.get("pathRead")[path]?.[key] : store.get("read")[key];
  return `<span class="done-tick" aria-hidden="true">✓</span><span class="done-words"><strong>${esc(refName({ book, chapter }))} completed</strong>${at ? `<small>${esc(fmtDate(at))}</small>` : ""}</span><button type="button" class="done-undo" data-undo-done aria-label="Undo: ${esc(refName({ book, chapter }))} isn't completed">Undo</button>`;
}

// Shows the open chapter's state at the top and under the last verse.
export function updateDone() {
  const { book, chapter } = store.get("last"),
    done = chapterDone(book, chapter),
    name = refName({ book, chapter });
  // Read before, but not in the study being followed now: say so, or the missing check looks like a mistake.
  const before = !done && store.get("read")[`${book}.${chapter}`];
  const top = $("#doneTop");
  top.hidden = !done && !before;
  top.classList.toggle("is-before", Boolean(before));
  top.innerHTML = done
    ? doneLineHtml(book, chapter)
    : before
      ? `<span class="done-words">You read ${esc(name)} on ${esc(fmtDate(before))}. It isn't checked off in this Bible study, ${esc(PATH_BY_ID[store.get("activePath")].title)}, yet.</span>`
      : "";
  $("#markRead").hidden = done;
  $("#markRead .mr-words").textContent = `Mark ${name} completed`;
  $("#doneEnd").hidden = !done;
  $("#doneEnd").innerHTML = done ? doneLineHtml(book, chapter) : "";
}

// Connects the button and both Undos. Runs once, when the app starts.
export function initCompleted() {
  $("#markRead").addEventListener("click", () => {
    toggleRead();
    $("#doneEnd [data-undo-done]")?.focus({ preventScroll: true });
  });
  $("#view-read").addEventListener("click", (e) => {
    if (!e.target.closest("[data-undo-done]")) return;
    const { book, chapter } = store.get("last");
    setDone(book, chapter, false);
    $("#markRead").focus({ preventScroll: true });
  });
}
