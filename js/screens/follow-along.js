// The study note for the verse on screen, which travels along while reading.
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { savedNote } from "./settings-layout.js";
import { verseInView } from "./passage-picker.js";
import { split } from "./read-modes.js";
import { notesFor } from "./reader.js";
import { renderNotes, setNotesTab, showRef } from "./resources.js";
import { openVerseSheet, verseNoteFor } from "./verse-tools.js";

// On a phone or portrait iPad, a small card rides at the bottom of the Scripture and changes as you
// scroll. With the notes beside the text (wide iPad), the notes column scrolls to the same verse.
const follow = document.createElement("div");

let followKey = "",
  followOpen = false;

// Shows the study note that goes with the verse on screen. Three cases:
//   1. Not reading, or notes are turned off: hide it.
//   2. A wide screen, where the notes sit beside the text: light up the matching one.
//   3. Otherwise: show the note in a small bar that opens with a tap.
export function updateFollow() {
  const view = $("#view-read");
  if (!view || view.hidden || !$("#reader") || split.isOpen()) {
    follow.hidden = true;
    return;
  }
  if (!follow.isConnected) $("#reader").after(follow);
  const { book, chapter } = store.get("last");
  const notes = notesFor(book, chapter);
  if (!notes || store.get("followNotes") === false) {
    follow.hidden = true;
    return;
  }
  const v = verseInView();
  const it = verseNoteFor(book, chapter, v);
  const side = getComputedStyle($("#studyNotes")).position === "sticky";
  if (side) {
    follow.hidden = true;
    // Wide screen: the Verse by verse notes sit beside the text; keep the matching one in view.
    const col = $("#studyNotes"),
      items = [...col.querySelectorAll(".verse-note")];
    items.forEach((x) => x.classList.toggle("is-now", Boolean(it) && x.dataset.start === String(it.start)));
    const now = col.querySelector(".verse-note.is-now");
    if (now && followKey !== `${book}.${chapter}.${it.start}`)
      col.scrollTo({ top: now.offsetTop - col.clientHeight / 3, behavior: "smooth" });
    followKey = it ? `${book}.${chapter}.${it.start}` : "";
    return;
  }
  if (!it) {
    follow.hidden = true;
    followKey = "";
    return;
  }
  const key = `${book}.${chapter}.${it.start}`;
  follow.hidden = false;
  if (key === followKey) return;
  followKey = key;
  const ref = it.end > it.start ? `${chapter}:${it.start}-${it.end}` : `${chapter}:${it.start}`;
  follow.innerHTML = `<button type="button" class="fl-x" data-fl="off" aria-label="Close these study notes">✕</button><button type="button" class="fl-bar" aria-expanded="${followOpen}"><span class="fl-ref">${esc(ref)}</span><span class="fl-head">${esc(it.head)}</span><span class="fl-more" aria-hidden="true">${followOpen ? "▾" : "▸"}</span></button>
    <div class="fl-body"${followOpen ? "" : " hidden"}><p>${esc(it.text)}</p><div class="fl-acts"><button type="button" class="small" data-fl="all">All verse notes</button><button type="button" class="small" data-fl="note">Add to my notes</button><button type="button" class="small quiet-link" data-fl="off">Hide these</button></div></div>`;
  follow.querySelector(".fl-bar").addEventListener("click", () => {
    followOpen = !followOpen;
    followKey = "";
    updateFollow();
  });
  follow.querySelectorAll("[data-fl]").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.fl === "all") {
        showRef();
        setNotesTab("verses");
        renderNotes(book, chapter);
        $("#refPanel")?.scrollIntoView({ block: "start", behavior: "smooth" });
      }
      if (b.dataset.fl === "note") openVerseSheet(it.start);
      if (b.dataset.fl === "off") {
        store.set("followNotes", false);
        follow.hidden = true;
        savedNote("Hidden. Settings, under Reading, brings them back.", 4000);
      }
    }),
  );
}

let followTick = 0;

// Clears the remembered verse, so the next update draws the note again.
export const setFollowKey = (value) => {
  followKey = value;
};

// Builds the bar and updates it as the page scrolls. Runs once, when the app starts.
export function initFollowAlong() {
  follow.id = "follow";
  follow.className = "follow";
  follow.hidden = true;
  follow.setAttribute("role", "region");
  follow.setAttribute("aria-label", "Study note for the verse you're reading");
  window.addEventListener(
    "scroll",
    () => {
      if (!followTick)
        followTick = requestAnimationFrame(() => {
          followTick = 0;
          updateFollow();
        });
    },
    { passive: true, capture: true },
  );
}
