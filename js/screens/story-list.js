// The All stories list for the kids' Bible: every story in Bible order, book by book, with a box to
// find one by name. Tapping a story opens it (the [data-story] taps in js/screens/story-pages.js).
import { storyList } from "../art/art.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";

export const storiesButton = `<button type="button" class="story-all" data-stories aria-label="All stories">📖 <span>All stories</span><b>Stories</b></button>`;

const sheet = document.createElement("dialog");
let books = [];

const isOpen = (id, { from, to }) => {
  const { book, chapter } = store.get("last");
  return id === book && chapter >= from && chapter <= to;
};

const storyRow = (id, story) => {
  const { from, to, title } = story;
  const here = isOpen(id, story) ? ` aria-current="true"` : "";
  return `<button type="button" class="sl-story" data-story="${id}.${from}"${here}><span class="sl-chapter">${from}${to > from ? `–${to}` : ""}</span><span>${esc(title)}</span></button>`;
};

const bookRows = ({ id, name, stories }) =>
  `<details class="sl-book" name="story-book"${id === store.get("last").book ? " open" : ""}><summary><span>${esc(name)}</span><span class="sl-count">${stories.length}</span></summary>${stories.map((s) => storyRow(id, s)).join("")}</details>`;

const testament = (which, title) =>
  `<h3>${title}</h3>${books
    .filter((b) => b.testament === which)
    .map(bookRows)
    .join("")}`;

// The stories whose name, or whose book's name, has the words being looked for.
function matches(words) {
  const has = (text) => text.toLowerCase().replaceAll("’", "'").includes(words);
  return books
    .map((b) => [b, b.stories.filter((s) => has(s.title) || has(b.name))])
    .filter(([, found]) => found.length)
    .map(([b, found]) => `<h3>${esc(b.name)}</h3>${found.map((s) => storyRow(b.id, s)).join("")}`)
    .join("");
}

function fill(looking = "") {
  const words = looking.trim().toLowerCase().replaceAll("’", "'");
  $("#storyRows").innerHTML = words
    ? matches(words) || `<p class="muted">No story has that name. Try one word, like “lions”.</p>`
    : testament("OT", "Old Testament") + testament("NT", "New Testament");
}

function open() {
  books = storyList();
  sheet.innerHTML = `<div class="ws-head"><h2>📖 All stories</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <input type="search" class="sl-find" placeholder="Find a story" aria-label="Find a story" autocomplete="off">
    <div id="storyRows"></div>`;
  if (!sheet.isConnected) document.body.append(sheet);
  fill();
  sheet.showModal();
  sheet.style.setProperty("--sl-head", `${sheet.querySelector(".ws-head").offsetHeight}px`);
  sheet.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
  sheet.querySelector(".ws-close").focus({ preventScroll: true });
}

export function initStoryList() {
  sheet.className = "word-sheet story-list";
  sheet.setAttribute("aria-label", "All stories");
  sheet.addEventListener("input", (e) => {
    fill(e.target.value);
    sheet.scrollTop = 0;
  });
  sheet.addEventListener("click", (e) => {
    if (e.target === sheet || e.target.closest(".ws-close, [data-story]")) sheet.close();
  });
  document.addEventListener("click", (e) => e.target.closest?.("[data-stories]") && open());
}
