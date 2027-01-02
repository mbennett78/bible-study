// Reading a passage without leaving the devotional. A "Read" button opens its words right below, and the same
// button, or Close, puts them away. Where a devotional compares two passages, a window shows both: next to each
// other, or one above the other on a narrow screen. The words come in the version the reader has chosen.
//
// A passage is written "GEN.9.8.17" on a button: book, chapter, first verse, last verse.
import { esc } from "../core/dom.js";
import { keyRef } from "./my-reading.js";
import { goPassage } from "./open-passages.js";
import { passageHtml } from "./scripture-links.js";

// "GEN.9" and "8-17" -> "GEN.9.8.17".
const keyOf = (at, verses) => {
  const [first, last = first] = verses.split("-");
  return `${at}.${parseInt(first)}.${parseInt(last)}`;
};
const parse = (key) => {
  const [book, chapter, verse, end] = key.split(".");
  return { book, chapter: Number(chapter), verse: Number(verse), end: Number(end) };
};
const nameOf = (key) => {
  const { book, chapter, verse, end } = parse(key);
  return `${keyRef(`${book}.${chapter}`).name}:${verse}${end > verse ? `–${end}` : ""}`;
};

// The button that opens a passage in place.
export const readButton = (at, verses) => {
  const key = keyOf(at, verses);
  return `<button type="button" class="small dv-open" data-passage="${esc(key)}" aria-expanded="false">📖 Read ${esc(nameOf(key))}</button>`;
};

// The button that shows two passages at once.
export const pairButton = (here, other) => {
  const keys = [keyOf(here.at, here.verses), keyOf(other.at, other.verses)];
  return `<button type="button" class="small dv-open" data-passages="${esc(keys.join(" "))}">◫ See both side by side</button>`;
};

// Puts a passage's words in a box. Without a connection it says so.
async function fill(box, key) {
  box.innerHTML = `<p class="muted small-print">Loading…</p>`;
  try {
    box.innerHTML = await passageHtml(parse(key));
  } catch {
    box.innerHTML = `<p class="muted small-print">The passage couldn't load just now. Check your connection, then open it again.</p>`;
  }
}

// Opens a passage below its button, or puts it away.
function toggle(button, leave) {
  const open = button.nextElementSibling?.matches(".dv-passage") && button.nextElementSibling,
    key = button.dataset.passage;
  button.setAttribute("aria-expanded", String(!open));
  if (open) return open.remove();
  const panel = Object.assign(document.createElement("section"), { className: "dv-passage" });
  panel.setAttribute("aria-label", nameOf(key));
  panel.innerHTML = `<div class="dv-words" tabindex="0"></div>
    <div class="dv-acts"><button type="button" data-shut>✕ Close</button><button type="button" data-go>Open in the Bible</button></div>`;
  panel.querySelector("[data-shut]").addEventListener("click", () => {
    toggle(button, leave);
    button.focus({ preventScroll: true });
    button.scrollIntoView({ block: "nearest" });
  });
  panel.querySelector("[data-go]").addEventListener("click", () => {
    leave();
    const { book, chapter, verse } = parse(key);
    goPassage(book, chapter, verse);
  });
  button.after(panel);
  fill(panel.firstElementChild, key);
}

const pairSheet = document.createElement("dialog");
pairSheet.className = "word-sheet pair-sheet";
pairSheet.setAttribute("aria-label", "Two passages side by side");
pairSheet.addEventListener("click", (e) => {
  if (e.target === pairSheet || e.target.closest(".ws-close, [data-shut]")) pairSheet.close();
});

// Shows two passages in one window. "split", if given, opens the second one's whole chapter in the split screen.
function showPair(keys, split) {
  pairSheet.innerHTML = `<div class="ws-head"><h2>Side by side</h2><button type="button" class="ws-close" aria-label="Close">✕</button></div>
    <div class="pair">${keys.map((key) => `<section aria-label="${esc(nameOf(key))}"><h3>${esc(nameOf(key))}</h3><div class="dv-words" tabindex="0"></div></section>`).join("")}</div>
    <div class="ee-acts">${split ? `<button type="button" class="small" data-split>◫ Whole chapters in split screen</button>` : ""}<button type="button" class="small" data-shut>Close</button></div>`;
  pairSheet.querySelector("[data-split]")?.addEventListener("click", () => {
    pairSheet.close();
    split(parse(keys[1]));
  });
  if (!pairSheet.isConnected) document.body.append(pairSheet);
  pairSheet.showModal();
  pairSheet.querySelectorAll(".dv-words").forEach((box, i) => fill(box, keys[i]));
}

// Connects the buttons in a devotional. "leave" saves what was typed before the page changes, and "split" opens a
// passage in the split screen, where there is room for it.
export function wirePassages(host, { leave, split }) {
  host.querySelectorAll("[data-passage]").forEach((b) => b.addEventListener("click", () => toggle(b, leave)));
  host.querySelectorAll("[data-passages]").forEach((b) =>
    b.addEventListener("click", () => {
      leave();
      showPair(b.dataset.passages.split(" "), split);
    }),
  );
}
