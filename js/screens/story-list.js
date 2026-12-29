// The kids' story library: every story book in Bible order, with the best-known ones first and a box
// to find one by name. It opens from any [data-stories] button. Tapping a story opens its book on top, so
// closing the book comes back to the same place in the library.
import { storyBooks, storyChapter } from "../art/story-books.js";
import { FAVORITES } from "../content/story-books.js";
import { BOOKS } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { openBook } from "./story-book.js";

const sheet = document.createElement("dialog");
const plain = (words) => words.toLowerCase().replaceAll("’", "'");

const isOpen = ({ spans }) => {
  const { book, chapter } = store.get("last");
  return spans.some(([id, from, to]) => id === book && chapter >= from && chapter <= to);
};

const storyRow = (story) =>
  `<button type="button" class="sl-story" data-story="${story.id}"${isOpen(story) ? ` aria-current="true"` : ""}><span>${esc(story.title)}<small>${esc(story.place)}</small></span><span class="sl-count">${story.pages.length} pages</span></button>`;

// The page on the front of a book, standing still.
function coverOf({ pages, cover }) {
  const { key, page } = pages[cover];
  const holder = document.createElement("template");
  holder.innerHTML = storyChapter(key).svg;
  const picture = holder.content.querySelector(".picture-book");
  picture.querySelector("style")?.remove();
  picture
    .querySelectorAll(".pb-page")
    .forEach((p, i) => (i === page ? p.classList.add("now", "rest") : p.remove()));
  picture.querySelectorAll("img").forEach((img) => (img.loading = "lazy"));
  picture.removeAttribute("role");
  picture.removeAttribute("aria-label");
  picture.setAttribute("aria-hidden", "true");
  picture.classList.add("turning");
  return picture.outerHTML;
}

const favorite = (story) =>
  `<button type="button" class="sl-cover" data-story="${story.id}">${coverOf(story)}<span>${esc(story.title)}</span></button>`;

const bookRows = ({ id, name }) => {
  const stories = storyBooks().filter((story) => story.book === id);
  if (!stories.length) return "";
  return `<details class="sl-book" name="story-book"${id === store.get("last").book ? " open" : ""}><summary><span>${esc(name)}</span><span class="sl-count">${stories.length}</span></summary>${stories.map(storyRow).join("")}</details>`;
};

const testament = (which, title) =>
  `<h3>${title}</h3>${BOOKS.filter((b) => b.testament === which)
    .map(bookRows)
    .join("")}`;

const everything = () =>
  `<h3>Favorites</h3><div class="sl-covers">${FAVORITES.map((id) => storyBooks().find((b) => b.id === id))
    .filter(Boolean)
    .map(favorite)
    .join("")}</div>${testament("OT", "Old Testament")}${testament("NT", "New Testament")}`;

function fill(looking = "") {
  const words = plain(looking.trim());
  const found =
    words && storyBooks().filter(({ title, place }) => plain(`${title} ${place}`).includes(words));
  $("#storyRows").innerHTML = !words
    ? everything()
    : found.map(storyRow).join("") ||
      `<p class="muted">No story has that name. Try one word, like “lions”.</p>`;
}

function open() {
  if (sheet.open) return; // it was there behind the book
  sheet.innerHTML = `<div class="ws-head"><h2>📖 Bible stories</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <input type="search" class="sl-find" placeholder="Find a story" aria-label="Find a story" autocomplete="off">
    <div id="storyRows"></div>`;
  if (!sheet.isConnected) document.body.append(sheet);
  fill();
  sheet.showModal();
  sheet.style.setProperty("--sl-head", `${sheet.querySelector(".ws-head").offsetHeight}px`);
  sheet.scrollTop = 0;
  sheet.querySelector(".ws-close").focus({ preventScroll: true });
}

export function initStoryList() {
  sheet.className = "word-sheet story-list";
  sheet.setAttribute("aria-label", "Bible stories");
  sheet.addEventListener("input", (e) => {
    fill(e.target.value);
    sheet.scrollTop = 0;
  });
  sheet.addEventListener("click", (e) => {
    const story = e.target.closest("[data-story]")?.dataset.story;
    if (story) openBook(story);
    else if (e.target === sheet || e.target.closest(".ws-close")) sheet.close();
  });
  document.addEventListener("click", (e) => e.target.closest?.("[data-stories]") && open());
}
