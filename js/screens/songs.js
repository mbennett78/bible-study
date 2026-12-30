// Songs and radio, in Reference & Resources: songs for the chapter being read, songs by topic
// for a lesson or devotional, each person's favorites, songs for young children, and radio stations.
//
// A recording plays in the app's own small window, only when someone taps it. Music stores, other
// people's words and radio stations are links that open outside the app. The songs are in songs.js.
import { ANYWHERE, STATIONS, SONGS, THEMES, TOPICS } from "../content/songs.js";
import { BOOK_BY_ID } from "../core/books.js";
import { esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { isKidsLook } from "./looks.js";
import { openPassageTab } from "./open-passages.js";
import { refName } from "./reader.js";
import { videoLink } from "./resources.js";

// Which list is showing: "chapter", "topic", "mine" (favorites) or "kids".
let shelf = "chapter";

// The words of the old hymns: null until they're asked for, then { id: words }, or false if they
// couldn't be had.
let words = null;

// "LAM.3.22" becomes { book: "LAM", chapter: 3, verse: 22 }.
const passage = (at) => {
  const [book, chapter, verse] = at.split(".");
  return { book, chapter: Number(chapter), verse: Number(verse) || 0 };
};

// Is one of the song's passages in this chapter? With no chapter, anywhere in the book?
const isOn = (song, book, chapter) =>
  song.at.some((at) => {
    const p = passage(at);
    return p.book === book && (!chapter || p.chapter === chapter);
  });

// The hymns and praise songs children often know too. The For kids look has these and the songs
// marked "kids", and no others.
const GENTLE = [
  "bright", "amazing", "count", "howgreat", "joy", "sheaves", "silentnight", "fathersworld", "trustobey", "friend",
  "deer", "givethanks", "seekye", "thyword",
]; // prettier-ignore

// Every song that fits the look being used.
const songsHere = () => (isKidsLook() ? SONGS.filter((s) => s.kids || GENTLE.includes(s.id)) : SONGS);

// The songs on a chapter.
const songsOn = (book, chapter) => songsHere().filter((s) => isOn(s, book, chapter));

// The line under the button that opens this page: the chapter's first song, or what else is here.
export function songsHint(book, chapter) {
  const on = songsOn(book, chapter);
  if (!on.length && isKidsLook()) return "Sing along";
  if (!on.length) return "Songs by theme, and radio";
  return on.length > 1 ? `${on[0].title}, and ${on.length - 1} more` : on[0].title;
}

/* ---------- One song ---------- */

// A link that opens outside the app.
const out = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`;

// Where to buy a song, or listen another way. Each opens that service's own search for the song, so
// the link keeps working when an album changes.
function storeLinks(song) {
  const find = encodeURIComponent(song.find || `${song.title} hymn`);
  return [
    out(`https://music.apple.com/us/search?term=${find}`, "Apple Music"),
    out(`https://www.pandora.com/search/${find}/all`, "Pandora"),
    out(`https://www.youtube.com/results?search_query=${find}`, "YouTube"),
  ].join("");
}

// The words: shown here for an old hymn, or a link to look them up for a newer song.
function wordsHtml(song) {
  if (song.words)
    return `<details class="song-words" data-words="${song.id}"><summary>Words</summary><div></div></details>`;
  const find = encodeURIComponent(`${song.find || song.title} lyrics`);
  return song.kids || isKidsLook()
    ? ""
    : `<p class="song-out">${out(`https://www.google.com/search?q=${find}`, "Find the words")}</p>`;
}

// One song: its name and who wrote it, with a heart to keep it. Tapping the name opens the rest:
//   1. How it connects to the Bible, and the passages to turn to.
//   2. Who to hear sing it.
//   3. The words, and where else to find it. Those links leave the app, so on a children's song they
//      are folded away for a grown-up.
function songRow(song, open) {
  const loved = store.isSong(song.id),
    by = [song.by, song.year].filter(Boolean).join(", ");
  const verses = song.at.map((at) => {
    const p = passage(at),
      name = refName({ book: p.book, chapter: p.verse ? `${p.chapter}:${p.verse}` : p.chapter });
    return `<button type="button" class="small" data-song-go="${at}">${esc(name)}</button>`;
  });
  const listen = song.listen.map(([code, who]) =>
    videoLink(code, `${song.title}: ${who}`, `<span aria-hidden="true">▶</span> ${esc(who)}`),
  );
  const stores = `<div class="song-out">${storeLinks(song)}</div>`;
  return `<li class="song"><details${open ? " open" : ""}><summary><span><strong>${esc(song.title)}</strong>${by ? `<small>${esc(by)}</small>` : ""}</span></summary>
    <p>${esc(song.note)}</p>
    <div class="song-verses">${verses.join("")}</div>
    <div class="song-listen">${listen.join("")}</div>
    ${wordsHtml(song)}
    ${song.kids || isKidsLook() ? `<details class="song-grownups"><summary>For grown-ups: listen or buy</summary>${stores}</details>` : `<p class="muted small-print song-buy">Listen or buy</p>${stores}`}
    </details><button type="button" class="song-heart" data-song="${song.id}" aria-pressed="${loved}" aria-label="Favorite: ${esc(song.title)}">${loved ? "♥" : "♡"}</button></li>`;
}

// A shelf of songs. A single song is already open.
const songList = (list) =>
  `<ul class="lib-shelf">${list.map((s) => songRow(s, list.length === 1)).join("")}</ul>`;

// The songs under one heading, in a box.
const songBox = (title, list) =>
  `<section class="ref-box" data-tone="3"><h3 class="ref-group">${esc(title)}</h3>${songList(list)}</section>`;

/* ---------- The page ---------- */

// Songs for a chapter that has none of its own:
//   1. Three on what the book is about there, from the songs that suit any chapter on that theme. Each
//      chapter starts at a different place in the list, so they aren't all alike.
//   2. Up to three from the nearest chapters of the same book. Children's songs stay with their own story.
function goesWith(book, chapter) {
  const [, topic] = THEMES[book].findLast(([from]) => from <= chapter);
  const steps = (song) =>
    Math.min(...song.at.map(passage).flatMap((p) => (p.book === book ? Math.abs(p.chapter - chapter) : [])));
  const near = songsOn(book)
    .filter((s) => !s.kids)
    .sort((a, b) => steps(a) - steps(b))
    .slice(0, 3);
  const others = ANYWHERE[topic].map((id) => SONGS.find((s) => s.id === id)).filter((s) => !near.includes(s));
  const start = (chapter * 3) % others.length;
  const themed = [...others.slice(start), ...others.slice(0, start)].slice(0, 3);
  return { near, themed, name: TOPICS.find(([id]) => id === topic)[1] };
}

// The songs to offer for a lesson on this chapter: its own, or some that go well with it.
export function songsFor(book, chapter) {
  const on = songsOn(book, chapter);
  if (on.length) return on;
  const { near, themed } = goesWith(book, chapter);
  return [...new Set([...themed, ...near])];
}

// The songs on this chapter, with any for children in their own box. A chapter with none says so, and
// offers songs on its theme and from nearby chapters, each under a heading that says what they are.
function chapterHtml(book, chapter) {
  const on = songsOn(book, chapter),
    here = refName({ book, chapter });
  if (on.length) {
    const kids = on.filter((s) => s.kids),
      rest = on.filter((s) => !s.kids);
    return `${rest.length ? songBox(`Songs from ${here}`, rest) : ""}${kids.length ? songBox(`For kids, from ${here}`, kids) : ""}`;
  }
  const { near, themed, name } = goesWith(book, chapter);
  return `<p class="muted small-print lib-note">No song here comes from ${esc(here)} itself, but these share its theme or its book.</p>${songBox(`Theme: ${name}`, themed)}${near.length ? songBox(`From other chapters of ${BOOK_BY_ID[book].name}`, near) : ""}`;
}

// Every song under its topics, for putting together a lesson or a devotional. Children's songs have a
// list of their own.
const topicsHtml = () =>
  `<section class="ref-box" data-tone="3"><h3 class="ref-group">Songs by topic</h3><ul class="lib-shelf">${TOPICS.map(
    ([id, name]) => {
      const list = SONGS.filter((s) => !s.kids && s.topics.includes(id));
      return `<li><details class="lib-person song-topic"><summary><strong>${esc(name)}</strong><span class="lib-topic">${list.length} songs</span></summary>${songList(list)}</details></li>`;
    },
  ).join("")}</ul></section>`;

// The songs this person has marked with a heart, newest first.
const favorites = () =>
  store
    .allSongs()
    .map((id) => SONGS.find((s) => s.id === id))
    .filter(Boolean);

function favoritesHtml() {
  const mine = favorites();
  return mine.length
    ? songBox("My favorite songs", mine)
    : `<p class="muted small-print lib-note">Tap ♡ beside a song to keep it here.</p>`;
}

// Radio stations, folded up at the end of the page.
const radioHtml = () =>
  `<details class="ref-box song-radio" data-tone="3"><summary class="ref-group">📻 Bible and Christian radio</summary><ul class="lib-shelf">${STATIONS.map(
    ({ name, plays, url }) =>
      `<li><a href="${esc(url)}" target="_blank" rel="noopener"><span><strong>${esc(name)}</strong><small>${esc(plays)}</small></span><span class="lib-topic">Listen ↗</span></a></li>`,
  ).join("")}</ul></details>`;

// The For kids look has one simple page: songs on this chapter, then songs for kids, then hymns.
function kidsHtml(book, chapter) {
  const on = songsOn(book, chapter),
    rest = songsHere().filter((s) => !on.includes(s));
  return `${on.length ? songBox(`Songs from ${refName({ book, chapter })}`, on) : ""}
    ${songBox(
      "Songs for kids",
      rest.filter((s) => s.kids),
    )}
    ${songBox(
      "Songs to sing together",
      rest.filter((s) => !s.kids),
    )}`;
}

// The whole page: four choices at the top, the songs, then the radio.
export function songsHtml(book, chapter) {
  if (isKidsLook()) return kidsHtml(book, chapter);
  const choices = [
    ["chapter", refName({ book, chapter })],
    ["topic", "By topic"],
    ["mine", "♥ Favorites"],
    ["kids", "For kids"],
  ].map(
    ([id, label]) =>
      `<button type="button" data-song-shelf="${id}" aria-pressed="${id === shelf}">${esc(label)}</button>`,
  );
  const page = {
    chapter: () => chapterHtml(book, chapter),
    topic: topicsHtml,
    mine: favoritesHtml,
    kids: () =>
      songBox(
        "Songs for kids",
        SONGS.filter((s) => s.kids),
      ),
  }[shelf]();
  return `<div class="lib-reach song-shelves" role="group" aria-label="Which songs">${choices.join("")}</div>${page}${shelf === "kids" ? "" : radioHtml()}`;
}

// The favorites under My history, Saved. Nothing shows until someone has marked a song.
export function drawSavedSongs(el) {
  const mine = favorites();
  el.innerHTML = mine.length ? `<h2 class="home-h">Favorite songs</h2>${songList(mine)}` : "";
  wireSongs(el, () => drawSavedSongs(el));
}

/* ---------- Buttons ---------- */

// Puts a hymn's words in place the first time they're opened.
async function showWords(box) {
  if (!box.open) return;
  words ||= await import("../content/song-words.js").then(
    (m) => m.WORDS,
    () => false,
  );
  const text = words && words[box.dataset.words];
  box.querySelector("div").innerHTML = text
    ? text
        .split("\n\n")
        .map(
          (verse) =>
            `<p>${esc(verse)
              .replace(/\n/g, "<br>")
              .replace(/^Chorus<br>/, "<em>Chorus</em><br>")}</p>`,
        )
        .join("")
    : `<p>The words didn't load. Close this and try again.</p>`;
}

// Connects the songs that were just drawn. "redraw" draws the same page again.
export function wireSongs(el, redraw) {
  el.querySelectorAll("[data-song-shelf]").forEach((b) =>
    b.addEventListener("click", () => {
      shelf = b.dataset.songShelf;
      redraw();
      el.querySelector(`[data-song-shelf="${shelf}"]`)?.focus({ preventScroll: true });
    }),
  );
  // A song can be on the page more than once, under different topics: every heart follows.
  el.querySelectorAll("[data-song]").forEach((b) =>
    b.addEventListener("click", () => {
      const loved = store.toggleSong(b.dataset.song);
      el.querySelectorAll(`[data-song="${b.dataset.song}"]`).forEach((h) => {
        h.setAttribute("aria-pressed", String(loved));
        h.textContent = loved ? "♥" : "♡";
      });
    }),
  );
  el.querySelectorAll("[data-song-go]").forEach((b) =>
    b.addEventListener("click", () => {
      const p = passage(b.dataset.songGo);
      openPassageTab(p.book, p.chapter, p.verse);
    }),
  );
  el.querySelectorAll("[data-words]").forEach((d) => d.addEventListener("toggle", () => showWords(d)));
}
