// A New Year's resolution, for anyone who wants one. Entirely optional, and kept quiet: one line on
// the Journal page from December 26 through January 31, and nothing more if it isn't used.
//
// A resolution is saved as a journal entry (kind "resolution", id "resolution-2027"), so the passcode,
// the account backup, printing and "Everything I've written" all cover it like any other entry.
// Journal entries written about it carry its year: { kind: "day", about: "2027" }.
import { $, esc } from "../core/dom.js";
import { plainText } from "../core/richtext.js";
import { store } from "../core/store.js";
import { openEntry } from "./entry-editor.js";
import { openEntries } from "./journal-lock.js";
import { dayLabel, dayOf, editing } from "./journal.js";

// How it's going, in their own view. Choosing one is optional, and nothing is counted or scored.
const GOING = [
  ["working", "🌱 Working on it"],
  ["well", "🌿 Going well"],
  ["done", "✓ Done"],
];

const today = () => new Date(globalThis.__today || Date.now()); // tests set __today
const idFor = (year) => `resolution-${year}`;

// The year someone could add a resolution for right now, such as "2027", or "" outside the season.
// The last days of December are for the year ahead.
export function resolutionSeason(now = today()) {
  const year = now.getFullYear();
  if (now.getMonth() === 11 && now.getDate() >= 26) return String(year + 1);
  return now.getMonth() === 0 ? String(year) : "";
}

// The first words of an entry, for a list.
function shortWords(e, most = 80) {
  const words = plainText(e.text || "")
    .replace(/\s+/g, " ")
    .trim();
  return words.length > most ? `${words.slice(0, most - 2).trim()}…` : words;
}

// One resolution, folded to a single row. Opened, it shows how it's going and what they wrote about it.
function resolutionCard(year, entries) {
  const mine = entries.find((e) => e.id === idFor(year));
  const about = entries.filter((e) => e.kind === "day" && e.about === year);
  const card = Object.assign(document.createElement("details"), { className: "resolution" });
  card.dataset.year = year;
  card.innerHTML = `<summary><span class="rs-name">🌱 My ${year} resolution</span><span class="rs-words">${esc(shortWords(mine) || "Tap to open")}</span></summary>
    <div class="rs-going" role="group" aria-label="How it's going, if you'd like to say">${GOING.map(([id, label]) => `<button type="button" data-going="${id}" aria-pressed="${mine.going === id}">${label}</button>`).join("")}</div>
    ${about.length ? `<div class="rs-about">${about.map((e) => `<button type="button" data-about="${esc(e.id)}"><small>${esc(dayLabel(dayOf(e.created)))}</small>${esc(shortWords(e) || "Journal entry")}</button>`).join("")}</div>` : ""}
    <div class="rs-acts"><button type="button" class="small" data-rs="write">✎ Write about it</button><button type="button" class="small" data-rs="change">Change or remove</button></div>`;
  // Tapping the choice that's already on turns it off again.
  card.querySelectorAll("[data-going]").forEach((b) =>
    b.addEventListener("click", () => {
      store.saveEntry(mine.id, { going: mine.going === b.dataset.going ? "" : b.dataset.going });
      renderResolution();
    }),
  );
  card
    .querySelectorAll("[data-about]")
    .forEach((b) => b.addEventListener("click", () => openEntry({ id: b.dataset.about })));
  card
    .querySelector('[data-rs="write"]')
    .addEventListener("click", () => openEntry({ kind: "day", about: year }));
  card.querySelector('[data-rs="change"]').addEventListener("click", () => openEntry({ id: mine.id }));
  return card;
}

// The quiet line that offers one. It steps aside while they write.
function offerLine(year) {
  const b = Object.assign(document.createElement("button"), {
    type: "button",
    className: "quiet-link rs-offer",
    textContent: `🌱 Add a ${year} resolution, if you'd like`,
  });
  b.addEventListener("click", () => {
    openEntry({ id: idFor(year), kind: "resolution", about: year });
    b.remove();
  });
  return b;
}

// Fills the spot on the Journal page: this year's resolution if there is one, and in season the offer
// to add one. The spot isn't on the page while the journal is locked.
export function renderResolution() {
  const spot = $("#resolutionSpot");
  if (!spot) return;
  const wasOpen = [...spot.querySelectorAll("details[open]")].map((d) => d.dataset.year);
  const entries = openEntries();
  const season = resolutionSeason();
  const years = new Set([String(today().getFullYear()), season].filter(Boolean));
  spot.innerHTML = "";
  for (const year of years) {
    if (entries.some((e) => e.id === idFor(year))) {
      const card = resolutionCard(year, entries);
      card.open = wasOpen.includes(year);
      spot.append(card);
    } else if (year === season && editing?.id !== idFor(year)) spot.append(offerLine(year));
  }
}
