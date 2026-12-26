// The holiday artwork in the games: painted characters and props, each a small picture in
// img/holidays/<season>. A character has a second picture, its closed eyelids, which shows for a
// moment now and then so it blinks. The movements are in styles/season-art.css.
//
//   places   where each piece stands in the season's scene: [picture, how it moves, how far across
//            and up its lower left corner is, and how wide it is, all in percent of the scene]
//   friend   the season's main character; prop: what stands across from it
const HOLIDAYS = {
  love: {
    friend: "cupid",
    prop: "heart",
    blinks: ["cupid"],
    sky: ["#ff9fc0", "#ffd3e0", "#fff1ea"],
    hills: ["#f9b1c8", "#f58fb0"],
    places: [
      ["heart", "beat", 62, 44, 25],
      ["arrow-2", "sway", 3, 58, 30],
      ["arrow-1", "sway", 65, 14, 31],
      ["cupid", "bob", 31, 4, 41],
    ],
    sparkles: [[8, 40], [26, 86], [58, 88], [92, 76], [60, 34], [12, 16]], // prettier-ignore
  },
  christmas: {
    friend: "star",
    prop: "candle-2",
    blinks: ["star", "donkey"],
    sky: ["#13204d", "#2d4a8c", "#7c90d0"],
    hills: ["#cfdcf7", "#ffffff"],
    places: [
      ["stocking-1", "sway", 4, 48, 12],
      ["stocking-2", "sway", 85, 48, 13],
      ["candle-1", "still", 3, 5, 15],
      ["candle-2", "still", 82, 4, 17],
      ["star", "bob", 19, 6, 41],
      ["donkey", "sway", 57, 3, 26],
    ],
    glows: [[11, 38], [90, 38]], // prettier-ignore
    sparkles: [[20, 88], [33, 92], [62, 90], [76, 80], [50, 82], [80, 56]], // prettier-ignore
  },
  freedom: {
    friend: "uncle-sam",
    prop: "flag-1",
    blinks: ["uncle-sam"],
    sky: ["#1c2f73", "#4a66bd", "#f4b8ae"],
    hills: ["#6da87c", "#4f9264"],
    places: [
      ["fireworks-1", "burst", 4, 42, 27],
      ["fireworks-2", "burst", 68, 44, 28],
      ["flag-1", "sway", 6, 6, 25],
      ["flag-2", "sway", 70, 5, 22],
      ["uncle-sam", "bob", 35, 3, 32],
    ],
    sparkles: [[36, 88], [64, 90], [95, 40], [3, 40]], // prettier-ignore
  },
  easter: {
    friend: "egg",
    prop: "eggs",
    blinks: ["egg", "bunny"],
    sky: ["#a88be0", "#ffc6d6", "#fff0c2"],
    hills: ["#a5d68c", "#7cc272"],
    places: [
      ["sun", "turn", 60, 66, 13],
      ["cross", "still", 2, 26, 18],
      ["tomb", "still", 58, 16, 41],
      ["bunny", "bob", 14, 3, 20],
      ["egg", "sway", 32, 4, 31],
      ["eggs", "sway", 59, 3, 13],
    ],
    sparkles: [[5, 88], [27, 72], [56, 88], [93, 78], [88, 10]], // prettier-ignore
  },
  thanksgiving: {
    friend: "turkey",
    prop: "corn",
    blinks: ["turkey"],
    sky: ["#ffb35c", "#ffd991", "#fff3cf"],
    hills: ["#e2a04c", "#c97f3b"],
    places: [
      ["leaf-1", "fall", 12, 70, 8],
      ["leaf-2", "fall", 74, 72, 8],
      ["leaf-3", "fall", 90, 60, 6],
      ["wheat", "sway", 5, 8, 21],
      ["corn", "bob", 73, 5, 26],
      ["turkey", "sway", 28, 4, 43],
    ],
    sparkles: [[24, 82], [70, 60], [94, 44], [4, 56]], // prettier-ignore
  },
};

const file = (id, name) => `img/holidays/${id}/${name}.webp`;

// One picture that moves. A character gets its eyelids on top.
function piece(id, name, move, wait = 0, place = "") {
  const lids = HOLIDAYS[id].blinks.includes(name)
    ? `<img class="ss-lids" src="${file(id, `${name}-lids`)}" alt="" style="animation-delay:-${wait * 1.7}s">`
    : "";
  return `<span class="ss-piece ss-${move}" style="animation-delay:-${wait}s;${place}"><img src="${file(id, name)}" alt="">${lids}</span>`;
}
const sparkle = ([x, y], i) =>
  `<i class="ss-sparkle" style="left:${x}%;bottom:${y}%;animation-delay:-${(i * 0.9).toFixed(1)}s"></i>`;

// The soft light around a candle's flame.
const glow = ([x, y], i) =>
  `<i class="ss-glow" style="left:${x}%;bottom:${y}%;animation-delay:-${i * 0.7}s"></i>`;

// The whole scene, for the top of a game's first screen.
export function seasonScene(id) {
  const { sky, hills, places, sparkles, glows = [] } = HOLIDAYS[id];
  const pieces = places.map(([name, move, x, y, w], i) =>
    piece(id, name, move, i * 0.8, `left:${x}%;bottom:${y}%;width:${w}%`),
  );
  return `<div class="season-scene season-art" style="background:linear-gradient(${sky})" aria-hidden="true">
    <svg viewBox="0 0 360 170" preserveAspectRatio="none"><path d="M0 118 Q90 92 190 114 T360 106 V170 H0 Z" fill="${hills[0]}"/><path d="M0 142 Q110 124 210 140 T360 134 V170 H0 Z" fill="${hills[1]}"/></svg>
    ${glows.map(glow).join("")}${pieces.join("")}${sparkles.map(sparkle).join("")}</div>`;
}

// The main character alone, for the start and end of a round.
export const seasonHero = (id) =>
  `<div class="season-hero season-art" aria-hidden="true">${piece(id, HOLIDAYS[id].friend, "bob")}${[[2, 80], [92, 88], [96, 30]].map(sparkle).join("")}</div>`; // prettier-ignore

// The frame around the questions.
export const seasonFrame = (id) => `url("${new URL(file(id, "frame"), document.baseURI)}")`;

// The character and a prop, small, on either side of a question's title.
export const seasonPeek = (id, inside) =>
  `<div class="season-peek season-art">${piece(id, HOLIDAYS[id].friend, "bob")}${inside}${piece(id, HOLIDAYS[id].prop, "sway", 0.6)}</div>`;
