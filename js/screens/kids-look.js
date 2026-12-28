// What the For kids look changes besides its pictures. It's made for children under 12, so the grown-up
// study tools step aside: a lighter Reference & Resources with songs, cartoon videos, verse by verse,
// setting the stage, history and maps; a Stories tab in place of ＋ Note; and Animated Bible in place of Study Bible.
//
// Nothing is deleted. Notes, answers and journal entries are all still there in every other look. The
// parts that are only hidden are listed in styles/kids-look.css.
import { KIDS_VIDEOS } from "../content/kids-videos.js";
import { $, esc } from "../core/dom.js";
import { isKidsLook } from "./looks.js";
import { refName } from "./reader.js";
import { videoLink } from "./resources.js";

// The pages of Reference & Resources a child can open. "sources" has no button of its own; the little
// numbers in the notes lead there.
const KIDS_PAGES = ["songs", "watch", "verses", "stage", "history", "where", "sources"];

// Can this page of Reference & Resources be opened in the look being used?
export const pageFits = (id) => !isKidsLook() || KIDS_PAGES.includes(id);

// The boxes on the panel's first page, like REF_MAIN and REF_GROUPS in resources.js.
export const KIDS_MAIN = ["songs", "watch"];
export const KIDS_GROUPS = [["Learn about the story", "", ["verses", "stage", "history", "where"], 2]];

/* ---------- Videos for kids ---------- */

// Does "EXO.19-20,EXO.32" take in this chapter?
export const tellsChapter = (at, book, chapter) =>
  at.split(",").some((part) => {
    const [b, chapters] = part.split(".");
    const [from, to = from] = chapters.split("-").map(Number);
    return b === book && chapter >= from && chapter <= to;
  });

// Everyone's videos on a chapter: [{ name: "VeggieTales", videos: [...] }].
const videosOn = (book, chapter) =>
  KIDS_VIDEOS.map(({ name, videos }) => ({
    name,
    videos: videos.filter(([, , at]) => tellsChapter(at, book, chapter)),
  })).filter(({ videos }) => videos.length);

// Who has a cartoon on this chapter: ["Superbook", "VeggieTales"].
export const kidsVideoNames = (book, chapter) => videosOn(book, chapter).map(({ name }) => name);

// A list of videos. Each one plays inside the app.
const videoList = (rows) =>
  `<ul class="lib-videos">${rows
    .map(
      ([code, title, , minutes, maker, sub]) =>
        `<li>${videoLink(code, `${maker}: ${title}`, `<span aria-hidden="true">▶</span> ${esc(title)}<small>${esc(sub)}, ${minutes} min</small>`)}</li>`,
    )
    .join("")}</ul>`;

// The videos page: the ones on this chapter first, then each maker's whole list, folded up.
export function kidsVideosHtml(book, chapter) {
  const here = videosOn(book, chapter).flatMap(({ name, videos }) => videos.map((v) => [...v, name, name]));
  const onChapter = here.length
    ? `<section class="ref-box" data-tone="3"><h3 class="ref-group">${esc(refName({ book, chapter }))}</h3><div class="lib-shelf kids-on">${videoList(here)}</div></section>`
    : "";
  const makers = KIDS_VIDEOS.map(({ name, who, videos }) => {
    const rows = videos.map((v) => [...v, name, whereFrom(v[2])]);
    return `<li><details class="lib-person"><summary><span><strong>${esc(name)}</strong><small>${esc(who)}</small></span><span class="lib-topic">${videos.length} videos</span></summary>${videoList(rows)}</details></li>`;
  });
  return `${onChapter}<section class="ref-box" data-tone="3"><h3 class="ref-group">All the cartoons</h3><ul class="lib-shelf">${makers.join("")}</ul></section>
    <p class="muted small-print lib-note">Cartoons add jokes and details of their own. The Bible has the real story.</p>`;
}

// "EXO.19-20,EXO.32" becomes "Exodus 19–20".
const whereFrom = (at) => {
  const [book, chapters] = at.split(",")[0].split(".");
  return refName({ book, chapter: chapters.replace("-", "–") });
};

/* ---------- The tab, and the way of reading ---------- */

// Gives the reading bar the right words for the look: Animated Bible, or Study Bible.
function nameReading() {
  const [picture, words] = isKidsLook() ? ["🎨", "Animated Bible"] : ["🎓", "Study Bible"];
  const button = $('[data-readmode="study"]');
  button.querySelector(".rm-pic").textContent = picture;
  button.lastChild.textContent = ` ${words}`;
}

// Adds the Stories tab. Runs once, when the app starts. [data-stories] is what opens the list
// of stories (js/screens/story-list.js).
export function initKidsLook() {
  const tab = Object.assign(document.createElement("button"), {
    type: "button",
    id: "storiesTab",
    className: "pull-out",
    innerHTML: `<span class="po-arrow" aria-hidden="true"></span><span class="po-words">Stories</span>`,
  });
  tab.dataset.stories = "";
  tab.setAttribute("aria-haspopup", "dialog");
  $("#noteTab").after(tab);
  document.addEventListener("look-changed", nameReading);
  nameReading();
}
