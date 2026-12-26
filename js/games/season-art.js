// The holiday artwork in the games: painted characters and props, each a small picture in
// img/holidays/<season>. A character has a second picture, its closed eyelids, which shows for a
// moment now and then so it blinks. The movements are in styles/season-scenes.css.
//
//   PLACES   where each piece stands in the season's scene: [picture, how it moves, how far across
//            and up its lower left corner is, and how wide it is, all in percent of the scene]
//   FRIEND   the season's main character, and a prop to stand across from it
const HOLIDAYS = {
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

export const hasArt = (id) => id in HOLIDAYS;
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

// The whole scene, for the top of a game's first screen.
export function holidayScene(id) {
  const { sky, hills, places, sparkles } = HOLIDAYS[id];
  const pieces = places.map(([name, move, x, y, w], i) =>
    piece(id, name, move, i * 0.8, `left:${x}%;bottom:${y}%;width:${w}%`),
  );
  return `<div class="season-scene season-art" style="background:linear-gradient(${sky})" aria-hidden="true">
    <svg viewBox="0 0 360 170" preserveAspectRatio="none"><path d="M0 118 Q90 92 190 114 T360 106 V170 H0 Z" fill="${hills[0]}"/><path d="M0 142 Q110 124 210 140 T360 134 V170 H0 Z" fill="${hills[1]}"/></svg>
    ${pieces.join("")}${sparkles.map(sparkle).join("")}</div>`;
}

// The main character alone, for the start and end of a round.
export const holidayHero = (id) =>
  `<div class="season-hero season-art" aria-hidden="true">${piece(id, HOLIDAYS[id].friend, "bob")}${[[2, 80], [92, 88], [96, 30]].map(sparkle).join("")}</div>`; // prettier-ignore

// The character and a prop, small, on either side of a question's title.
export const holidayPeek = (id, inside) =>
  hasArt(id)
    ? `<div class="season-peek season-art">${piece(id, HOLIDAYS[id].friend, "bob")}${inside}${piece(id, HOLIDAYS[id].prop, "sway", 0.6)}</div>`
    : inside;
