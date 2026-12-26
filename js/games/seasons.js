// The Bible games through the year. In each season the games get its colors, a garland, its own
// confetti and a bonus round on its theme. Outside a season they look as they always do.
//
//   Christmas      December 1 to January 6
//   Love           Martin Luther King Jr. Day to Valentine's Day
//   Easter         two weeks before Easter Sunday to one week after
//   Freedom        June 15 to July 4
//   Thanksgiving   November 1 to Thanksgiving Day
//
// The dates are worked out from the calendar, so they are right every year.
import { easterOf } from "../art/art.js";
import { hasArt } from "./season-art.js";
import { seasonScene } from "./season-scenes.js";

// The nth of a weekday in a month: the 3rd Monday (1) of January (0) is Martin Luther King Jr. Day.
export function nthWeekday(year, month, weekday, nth) {
  const first = new Date(year, month, 1).getDay();
  return new Date(year, month, 1 + ((weekday - first + 7) % 7) + (nth - 1) * 7);
}

const daysFrom = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

// For each season: its first and last day in a given year, its words and its colors. `shape` is what the confetti and the falling pieces look like.
export const GAME_SEASONS = [
  {
    id: "love",
    name: "Love",
    icon: "💗",
    about: "Love, marriage and friendship in the Bible",
    until: "through Valentine's Day",
    days: (y) => [nthWeekday(y, 0, 1, 3), new Date(y, 1, 14)],
    sky: ["#a83a66", "#741f45", "#43112a"],
    colors: ["#ff8fab", "#ffffff", "#e63956", "#ffc2d1", "#ffd97a"],
    shape: "heart",
  },
  {
    id: "easter",
    name: "Easter",
    icon: "🌷",
    about: "The cross, the empty tomb and the risen Lord",
    until: "through the week after Easter",
    days: (y) => [daysFrom(easterOf(y), -14), daysFrom(easterOf(y), 7)],
    sky: ["#7a5a9e", "#4b3777", "#281d4a"],
    colors: ["#ffffff", "#f7d774", "#c9a7eb", "#f6b3c8", "#a8d8a0"],
    shape: "petal",
  },
  {
    id: "freedom",
    name: "Freedom",
    icon: "🔔",
    about: "Freedom in Christ, and faith in American history",
    until: "through July 4",
    days: (y) => [new Date(y, 5, 15), new Date(y, 6, 4)],
    sky: ["#2a4f8f", "#1b3468", "#0e1c3d"],
    colors: ["#e0404a", "#ffffff", "#5b8def", "#ffffff", "#ffd66b"],
    shape: "star",
  },
  {
    id: "thanksgiving",
    name: "Thanksgiving",
    icon: "🌾",
    about: "Feasts, prayer and gratitude",
    until: "through Thanksgiving Day",
    days: (y) => [new Date(y, 10, 1), nthWeekday(y, 10, 4, 4)],
    sky: ["#7d3a22", "#4e2119", "#2a1210"],
    colors: ["#f2a03a", "#d9552b", "#f6cf5a", "#a8324a", "#c9b458"],
    shape: "leaf",
  },
  {
    // Runs over New Year's Day, so each year has the end of one Christmas and the start of the next.
    id: "christmas",
    name: "Christmas",
    icon: "🌟",
    about: "The birth of Jesus, the star, the wise men and the carols",
    until: "through January 6",
    days: (y, month) =>
      month === 0 ? [new Date(y, 0, 1), new Date(y, 0, 6)] : [new Date(y, 11, 1), new Date(y, 11, 31)],
    sky: ["#1d4a43", "#12294a", "#0a1430"],
    colors: ["#ffe28a", "#ffffff", "#d8343f", "#3f9d5f", "#f4c542"],
    shape: "star",
  },
];

// Which season a day falls in, or null.
export function gameSeasonOf(date) {
  const day = daysFrom(date, 0);
  return (
    GAME_SEASONS.find(({ days }) => {
      const [first, last] = days(day.getFullYear(), day.getMonth());
      return day >= first && day <= last;
    }) || null
  );
}

// The season going on now, by the clock on the person's own device. Tests set __today.
export const gameSeason = () => gameSeasonOf(new Date(globalThis.__today || Date.now()));

/* ---------- The pieces that fall, as confetti and softly behind the game ---------- */
// Each shape is drawn about 20 across, centered on 0, 0.
export const SHAPES = {
  star: "M0 -10 L2.6 -3.4 L9.6 -3 L4.2 1.4 L6 8.2 L0 4.4 L-6 8.2 L-4.2 1.4 L-9.6 -3 L-2.6 -3.4 Z",
  heart: "M0 9 C-14 0 -10 -10 -4 -9 C-1.5 -8.6 0 -6 0 -4.6 C0 -6 1.5 -8.6 4 -9 C10 -10 14 0 0 9 Z",
  petal: "M0 -10 C7 -5 7 5 0 10 C-7 5 -7 -5 0 -10 Z",
  leaf: "M0 -10 L2.5 -5 L6.5 -7 L5.5 -2 L10 -1 L6 2.5 L7 6 L1 4.6 L0.8 10 L-0.8 10 L-1 4.6 L-7 6 L-6 2.5 L-10 -1 L-5.5 -2 L-6.5 -7 L-2.5 -5 Z",
};

const cssPicture = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// A tile of small falling pieces, repeated behind the game: [across, down, size, turn, color].
function fallingTile({ shape, colors }) {
  const spots = [
    [30, 40, 0.8, 15, 0], [130, 95, 0.55, -30, 1], [235, 30, 0.7, 50, 2], [290, 150, 0.9, -10, 3],
    [70, 190, 0.6, 80, 4], [180, 235, 0.85, 25, 0], [265, 290, 0.5, -60, 1], [25, 300, 0.7, 40, 2],
  ]; // prettier-ignore
  return cssPicture(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320">${spots
      .map(
        ([x, y, size, turn, color]) =>
          `<path d="${SHAPES[shape]}" transform="translate(${x} ${y}) rotate(${turn}) scale(${size})" fill="${colors[color]}"/>`,
      )
      .join("")}</svg>`,
  );
}

/* ---------- The garland across the top ---------- */
// One swag, 120 wide, that repeats across the screen.
const SWAG = "M0 5 Q60 35 120 5";
// Places along the swag: [across, down].
const ALONG = [[0, 5], [20, 13.4], [40, 18.4], [60, 20], [80, 18.4], [100, 13.4], [120, 5]]; // prettier-ignore

const hang = (list) =>
  list
    .map(
      ([shape, i, size, color, turn = 0]) =>
        `<path d="${SHAPES[shape]}" transform="translate(${ALONG[i].join(" ")}) rotate(${turn}) scale(${size})" fill="${color}"/>`,
    )
    .join("");

const GARLANDS = {
  // Evergreen with little lights and a gold star
  christmas: () => {
    const needles = Array.from({ length: 41 }, (_, i) => {
      const x = i * 3,
        y = 5 + 60 * (x / 120) * (1 - x / 120);
      return `M${x} ${y} l${i % 2 ? -5 : 5} 7 M${x} ${y} l${i % 3 ? 5 : -5} -5`;
    }).join(" ");
    const lights = [
      ["#ff5a5f", 1],
      ["#ffd166", 2],
      ["#7fc8ff", 4],
      ["#ff5a5f", 5],
    ]
      .map(([c, i]) => `<circle cx="${ALONG[i][0]}" cy="${ALONG[i][1] + 5}" r="3.6" fill="${c}"/>`)
      .join("");
    return `<path d="${SWAG}" stroke="#2f7d4f" stroke-width="7" fill="none"/><path d="${needles}" stroke="#4fa36c" stroke-width="2.2" stroke-linecap="round"/>${lights}${hang(
      [
        ["star", 3, 1.1, "#ffe28a"],
        ["star", 0, 0.8, "#ffe28a"],
        ["star", 6, 0.8, "#ffe28a"],
      ],
    )}`;
  },
  // A string of hearts
  love: () =>
    `<path d="${SWAG}" stroke="#ffd0dc" stroke-width="1.6" fill="none"/>${hang([
      ["heart", 0, 0.8, "#ffffff"],
      ["heart", 1, 0.8, "#ff8fab"],
      ["heart", 2, 0.95, "#e63956"],
      ["heart", 3, 1.15, "#ffffff"],
      ["heart", 4, 0.95, "#e63956"],
      ["heart", 5, 0.8, "#ff8fab"],
      ["heart", 6, 0.8, "#ffffff"],
    ])}`,
  // A green vine with white and gold blossoms
  easter: () => {
    const leaves = hang([1, 2, 4, 5].map((i) => ["petal", i, 0.75, "#8fc47a", i < 3 ? 50 : -50]));
    const blossom = ([x, y], size, color) =>
      `<g transform="translate(${x} ${y}) scale(${size})">${[0, 72, 144, 216, 288]
        .map(
          (turn) =>
            `<path d="${SHAPES.petal}" transform="rotate(${turn}) translate(0 -8) scale(.75)" fill="${color}"/>`,
        )
        .join("")}<circle r="3.4" fill="#f4c542"/></g>`;
    return `<path d="${SWAG}" stroke="#7cb268" stroke-width="2.6" fill="none"/>${leaves}${blossom(ALONG[3], 0.85, "#ffffff")}${blossom(ALONG[0], 0.6, "#e6c8f5")}${blossom(ALONG[6], 0.6, "#e6c8f5")}`;
  },
  // Red, white and blue pennants
  freedom: () =>
    `${[
      ["#d8343f", 0],
      ["#ffffff", 1],
      ["#4f7fe0", 2],
      ["#ffffff", 3],
      ["#d8343f", 4],
      ["#4f7fe0", 5],
    ]
      .map(([c, i]) => {
        const [[x1, y1], [x2, y2]] = [ALONG[i], ALONG[i + 1]];
        return `<path d="M${x1 + 1} ${y1} L${x2 - 1} ${y2} L${(x1 + x2) / 2} ${(y1 + y2) / 2 + 17} Z" fill="${c}"/>`;
      })
      .join("")}<path d="${SWAG}" stroke="#ffe9b0" stroke-width="2" fill="none"/>`,
  // Autumn leaves
  thanksgiving: () =>
    `<path d="${SWAG}" stroke="#c98d4a" stroke-width="2.4" fill="none"/>${hang([
      ["leaf", 0, 0.85, "#d9552b"],
      ["leaf", 1, 0.9, "#f2a03a", 30],
      ["leaf", 2, 0.85, "#a8324a", -20],
      ["leaf", 3, 1.1, "#f6cf5a", 10],
      ["leaf", 4, 0.85, "#d9552b", 40],
      ["leaf", 5, 0.9, "#c9b458", -30],
      ["leaf", 6, 0.85, "#d9552b"],
    ])}`,
};

const garland = (id) =>
  cssPicture(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="38" viewBox="0 0 120 38">${GARLANDS[id]()}</svg>`,
  );

/* ---------- Dressing a game window ---------- */
// Gives a game window the season's colors and pictures, or takes them away. The styles are in
// styles/games.css, under "The games through the year".
export function dressForSeason(dlg, season = gameSeason()) {
  if ((dlg.dataset.season || "") === (season?.id || "")) return;
  if (!season) {
    delete dlg.dataset.season;
    dlg.classList.remove("has-frame");
    return;
  }
  dlg.dataset.season = season.id;
  const [top, middle, bottom] = season.sky;
  const look = {
    "--sky": `radial-gradient(120% 80% at 50% 0%, ${top} 0%, ${middle} 45%, ${bottom} 100%)`,
    "--sky-edge": bottom,
    "--falling": fallingTile(season),
    "--garland": garland(season.id),
    "--frame": hasArt(season.id)
      ? `url("${new URL(`img/holidays/${season.id}/frame.webp`, document.baseURI)}")`
      : "none",
  };
  dlg.classList.toggle("has-frame", hasArt(season.id));
  for (const [name, value] of Object.entries(look)) dlg.style.setProperty(name, value);
}

// The season's moving picture with its name under it, for the top of a game's first screen.
export const seasonBanner = (season, inside = "") =>
  `<div class="season-card">${seasonScene(season.id)}
    <div class="season-words"><b>${season.icon} ${season.name} round</b><small>${season.about}</small>${inside}</div></div>`;
