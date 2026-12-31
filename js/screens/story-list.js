// The kids' story library: the best-known story books first, then the big stories (a whole life, or one
// theme), and then every book in Bible order, with a box to find one by name and buttons that jump to each
// part. A story's cover is drawn when its row is opened. It opens from any [data-stories] button. Tapping a story opens its book on top, so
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
  `<button type="button" class="sl-story" data-story="${story.id}"${isOpen(story) ? ` aria-current="true"` : ""}><i class="sl-small"></i><span>${esc(story.title)}<small>${esc(story.place)}</small></span><span class="sl-count">${story.pages.length} pages</span></button>`;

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

// The covers beside the stories, drawn once, the first time they are on the screen.
function drawCovers(rows) {
  for (const row of rows) {
    const small = row.querySelector(".sl-small:empty");
    if (small) small.innerHTML = coverOf(storyBooks().find((story) => story.id === row.dataset.story));
  }
}

const withCover = (story) =>
  `<button type="button" class="sl-cover" data-story="${story.id}">${coverOf(story)}<span>${esc(story.title)}${story.theme ? `<small>${esc(story.theme)}</small>` : ""}</span></button>`;
const covers = (stories) => `<div class="sl-covers">${stories.map(withCover).join("")}</div>`;

const bookRows = ({ id, name }) => {
  const stories = storyBooks().filter((story) => story.book === id);
  if (!stories.length) return "";
  return `<details class="sl-book" name="story-book"${id === store.get("last").book ? " open" : ""}><summary><span>${esc(name)}</span><span class="sl-count">${stories.length}</span></summary>${stories.map(storyRow).join("")}</details>`;
};

const PARTS = [
  ["fav", "Favorites"],
  ["big", "Big stories"],
  ["OT", "Old Testament"],
  ["NT", "New Testament"],
];
const heading = ([id, title]) => `<h3 id="sl-${id}">${title}</h3>`;

const testament = (part) =>
  `${heading(part)}${BOOKS.filter((b) => b.testament === part[0])
    .map(bookRows)
    .join("")}`;

const everything = () => {
  const all = storyBooks();
  const favorites = FAVORITES.map((id) => all.find((story) => story.id === id)).filter(Boolean);
  const big = all.filter((story) => story.theme);
  return `${heading(PARTS[0])}${covers(favorites)}${heading(PARTS[1])}${covers(big)}${testament(PARTS[2])}${testament(PARTS[3])}`;
};

function fill(looking = "") {
  const words = plain(looking.trim());
  const found =
    words && storyBooks().filter(({ title, place }) => plain(`${title} ${place}`).includes(words));
  $("#storyRows").innerHTML = !words
    ? everything()
    : found.map(storyRow).join("") ||
      `<p class="muted">No story has that name. Try one word, like “lions”.</p>`;
  drawCovers(
    $("#storyRows").querySelectorAll(words ? ".sl-story:nth-of-type(-n + 12)" : "[open] > .sl-story"),
  );
}

// The button of the part that is on the screen is lit.
function lightPart() {
  const top = sheet.querySelector(".sl-top").getBoundingClientRect().bottom + 24;
  const passed = PARTS.filter(([id]) => $(`#sl-${id}`)?.getBoundingClientRect().top <= top);
  const [now] = passed.at(-1) || PARTS[0];
  sheet
    .querySelectorAll("[data-part]")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.part === now)));
}

function jumpTo(id) {
  if (!$(`#sl-${id}`)) {
    sheet.querySelector(".sl-find").value = "";
    fill();
  }
  const top = sheet.querySelector(".sl-top").getBoundingClientRect().bottom;
  sheet.scrollTop += $(`#sl-${id}`).getBoundingClientRect().top - top - 6;
  lightPart();
}

function open() {
  if (sheet.open) return; // it was there behind the book
  sheet.innerHTML = `<div class="ws-head"><h2>📖 Bible stories</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <div class="sl-top"><input type="search" class="sl-find" placeholder="Find a story" aria-label="Find a story" autocomplete="off"><div class="sl-parts">${PARTS.map(([id, title]) => `<button type="button" data-part="${id}">${title}</button>`).join("")}</div></div>
    <div id="storyRows"></div>`;
  if (!sheet.isConnected) document.body.append(sheet);
  fill();
  sheet.showModal();
  sheet.style.setProperty("--sl-head", `${sheet.querySelector(".ws-head").offsetHeight}px`);
  sheet.scrollTop = 0;
  lightPart();
  sheet.querySelector(".ws-close").focus({ preventScroll: true });
}

export function initStoryList() {
  sheet.className = "word-sheet story-list";
  sheet.setAttribute("aria-label", "Bible stories");
  sheet.addEventListener("input", (e) => {
    fill(e.target.value);
    sheet.scrollTop = 0;
    lightPart();
  });
  sheet.addEventListener("scroll", lightPart, { passive: true });
  sheet.addEventListener(
    "toggle",
    (e) =>
      e.target.open && e.target.matches(".sl-book") && drawCovers(e.target.querySelectorAll(".sl-story")),
    true,
  );
  sheet.addEventListener("click", (e) => {
    const story = e.target.closest("[data-story]")?.dataset.story;
    const part = e.target.closest("[data-part]")?.dataset.part;
    if (story) openBook(story);
    else if (part) jumpTo(part);
    else if (e.target === sheet || e.target.closest(".ws-close")) sheet.close();
  });
  document.addEventListener("click", (e) => e.target.closest?.("[data-stories]") && open());
}
