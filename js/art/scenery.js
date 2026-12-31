// Places for the kids' picture books (js/art/picture-book.js), drawn in code so they weigh almost
// nothing: skies, hills, rooms and light. Each returns the shapes for one 360 x 200 scene.

let used = 0;
// A color that changes from top to bottom.
const fade = (colors, y = 0, h = 200) => {
  const id = `pbf${++used}`;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect y="${y}" width="360" height="${h}" fill="url(#${id})"/>`;
};
// Colors for one shape, light to dark. Every shape gets its own, because a page that is put away also
// puts away the colors it holds.
const shades = (colors, { round = false, x2 = 0, y2 = 1 } = {}) => {
  const id = `pbf${++used}`;
  const stops = colors.map((c, i) => {
    const [color, opacity = 1] = [c].flat();
    return `<stop offset="${num(i / (colors.length - 1))}" stop-color="${color}" stop-opacity="${opacity}"/>`;
  }).join("");
  return [`url(#${id})`, `<defs>${round ? `<radialGradient id="${id}">${stops}</radialGradient>` : `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops}</linearGradient>`}</defs>`];
};
const num = (n) => +n.toFixed(2);
// A shape filled with those colors; `draw` gets the fill to use.
export const shaded = (colors, draw, options) => {
  const [fill, defs] = shades(colors, options);
  return defs + draw(fill);
};
export const WOOD = ["#b97b45", "#8f5a30", "#5a371f"];

const SKIES = {
  day: ["#a9d8ee", "#e4f3ee", "#fbf1d8"],
  dawn: ["#f2b98a", "#f9d9a8", "#fdf0cf"],
  dusk: ["#6d6a9c", "#d99a86", "#f6cf9b"],
  night: ["#1f2c52", "#33477a", "#5a6d9c"],
  storm: ["#4d5a74", "#76859c", "#a5b2bd"],
};
const INK = "#5b3a1e";

export const sky = (time = "day") => fade(SKIES[time]);

// Rolling land from `y` down: back hills, then the ground people stand on.
export const hills = (y = 120, [back, mid, front] = ["#c9c98a", "#a9b46c", "#d9bd85"]) =>
  `<path d="M0 ${y + 4} C 60 ${y - 26}, 120 ${y - 22}, 180 ${y - 4} S 300 ${y - 26}, 360 ${y - 2} L 360 200 L 0 200 Z" fill="${back}"/>
  <path d="M0 ${y + 24} C 80 ${y + 6}, 150 ${y + 12}, 220 ${y + 18} S 320 ${y + 12}, 360 ${y + 18} L 360 200 L 0 200 Z" fill="${mid}"/>
  <path d="M0 ${y + 42} C 100 ${y + 30}, 260 ${y + 34}, 360 ${y + 40} L 360 200 L 0 200 Z" fill="${front}"/>`;

// A cave of stone, open at the top.
export const cave = (opening = "#fbe9b8") => `${fade(["#7b6050", "#5f4a40"])}
  <path d="M132 0 C 140 20, 220 20, 230 0 Z" fill="${opening}"/>
  ${[[30, 40, 26], [84, 78, 18], [300, 50, 28], [336, 104, 20], [22, 112, 20], [262, 92, 15], [120, 50, 13]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.68}" fill="#8a6f5c" opacity=".55"/>`).join("")}
  <path d="M0 150 C 90 138, 270 138, 360 150 L 360 200 L 0 200 Z" fill="#a98766"/>
  <path d="M0 176 C 90 168, 270 168, 360 176 L 360 200 L 0 200 Z" fill="#bb9973"/>`;

// Soft light resting on (x, ground), `w` wide, with no edges.
export const beam = (x = 180, w = 150, color = "#fff3c4") =>
  shaded([[color, 0.62], [color, 0.4], [color, 0]], (fill) => `<ellipse cx="${x}" cy="92" rx="${num(w * 0.62)}" ry="132" fill="${fill}"/>`, { round: true });

// Light around something holy or bright, brighter and softer in turn: paint(shine(x, y, r), { loop: "shine" }).
export const shine = (x, y, r, color = "#fff6cf", strength = 0.6) =>
  shaded([[color, strength], [color, strength * 0.45], [color, 0]], (fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`, { round: true });
// The shadow of a cloud, passing over the land at height y: loop "clouds".
export const cloudShadow = (y, dark = 0.16) =>
  shaded([["#3a3350", dark], ["#3a3350", dark * 0.7], ["#3a3350", 0]], (fill) => `<ellipse cx="180" cy="${y}" rx="170" ry="46" fill="${fill}"/>`, { round: true });
// Color rising in an angry face in a painted place.
export const flush = (x, y, r) => shaded([["#d23c2c", 0.4], ["#d23c2c", 0]], (fill) => `<circle class="pb-blush" cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`, { round: true });
// A tear on a face in a painted place, starting at (x, y).
export const tear = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="pb-drop" d="M0 0 C 1.3 2.2, 1.6 3.4, 0 4 C -1.6 3.4, -1.3 2.2, 0 0 Z" fill="#eaf7ff" stroke="#8fb9d3" stroke-width=".3"/></g>`;

// The sun or the moon in the sky, with its soft light around it.
export const sun = (x, y, r = 15, color = "#fff1b0") =>
  shaded([[color, 0.95], [color, 0.32], [color, 0]], (fill) => `<circle cx="${x}" cy="${y}" r="${r * 3.4}" fill="${fill}"/>`, { round: true }) + `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffbe6"/>`;
export const moon = (x, y, r = 12) => sun(x, y, r, "#dfe6ff");
// Small stars high in the sky, in front of a night scene, but never on the two trees of the hills.
const onTree = ([x, y]) => Math.hypot((x - 63) / 66, (y - 36) / 36) < 1 || Math.hypot((x - 312) / 45, (y - 50) / 30) < 1;
export const starlight = (n = 26, bottom = 78) =>
  Array.from({ length: n * 2 }, (_, i) => [(i * 83 + 17) % 352, 5 + ((i * 47) % bottom) / 2, i])
    .filter((spot) => !onTree(spot))
    .slice(0, n)
    .map(([x, y, i]) => `<circle cx="${x}" cy="${num(y)}" r="${0.7 + (i % 3) * 0.3}" fill="#fff8dc" opacity="${0.55 + (i % 4) * 0.14}"/>`)
    .join("");

/* ---------- Pieces to stand in a scene ---------- */
const line = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const place = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;

// A wooden fishing boat; (x, y) is the middle of its rim, so people stand behind it.
export const boat = (x, y, s = 1) => place(x, y, s, `<image href="img/kids/fishing_boat_near.webp" x="-120" y="-49.750" width="240" height="93"/>`);
// The rest of it, to go behind the people: the mast, and the sail "up", "furled" or "torn" by the wind.
export const sail = (x, y, s = 1, how = "up") => place(x, y, s, `<image href="img/kids/fishing_boat_${how}.webp" x="-120" y="-140.500" width="240" height="183.750"/>`);

// A strip of wheat across the scene, rooted at `y`: "wheat_row" is ripe, and "wheat_green" is still growing.
export const wheat = (y, kind = "wheat_row", high = 96) => `<image href="img/kids/${kind}.webp" x="-6" y="${y - high}" width="372" height="${high}" preserveAspectRatio="none"/>`;

// Painted waves to go in front of a boat, on the painted storm_sea or calm_sea.
export const waves = (kind, y = 158) => `<image href="img/kids/${kind}.webp" x="-28" y="${y}" width="416" height="76" preserveAspectRatio="none"/>`;

// Rain, drawn twice as tall as the scene so that it can fall without an end (do-rain in picture-book.css).
export const rain = Array.from({ length: 2 }, (_, half) =>
  Array.from({ length: 34 }, (_, i) => `<path d="M${(i * 67) % 372} ${((i * 41) % 200) - half * 200} l-3 ${11 + (i % 4) * 2}"/>`).join(""),
).join("").replace(/^/, '<g stroke="#dcebf7" stroke-width="1.3" stroke-linecap="round" opacity=".6">') + "</g>";

// Aaron's staff in the morning, with leaves, pink and white blossoms and ripe almonds (Numbers 17:8).
export const buddingStaff = (x, y) => {
  const leaf = (at, side) => `<path transform="translate(0 ${at}) scale(${side} 1)" d="M2 0 C 8 -10, 18 -11, 23 -6 C 17 1, 9 3, 2 0 Z" fill="#7fa650" stroke="#44602c" stroke-width="1"/>`;
  const bloom = (dx, at) => `<g transform="translate(${dx} ${at})">${[0, 72, 144, 216, 288].map((turn) => `<ellipse transform="rotate(${turn})" cy="-4.6" rx="3.4" ry="4.4" fill="#fdeef0" stroke="#d58fa0" stroke-width=".8"/>`).join("")}<circle r="2.3" fill="#e9b64a"/></g>`;
  const almond = (dx, at, turn) => `<ellipse transform="translate(${dx} ${at}) rotate(${turn})" rx="3.6" ry="6" fill="#c98f52" stroke="#6b4020" stroke-width="1"/>`;
  return shine(x, y - 66, 74, "#fff3c4", 0.8) + place(x, y, 1.1, `<ellipse cx="0" cy="0" rx="22" ry="4" fill="#3a2414" opacity=".25"/><path d="M0 0 C 2 -30, -3 -60, 1 -96 C 3 -116, 22 -116, 20 -100" fill="none" stroke="#5a371f" stroke-width="8" stroke-linecap="round"/><path d="M0 0 C 2 -30, -3 -60, 1 -96 C 3 -116, 22 -116, 20 -100" fill="none" stroke="#a9713f" stroke-width="5" stroke-linecap="round"/>${leaf(-34, 1)}${leaf(-46, -1)}${leaf(-62, 1)}${leaf(-76, -1)}${leaf(-92, 1)}${leaf(-100, -1)}${almond(-9, -34, 20)}${almond(11, -50, -24)}${almond(-11, -64, 24)}${bloom(7, -40)}${bloom(-9, -52)}${bloom(9, -72)}${bloom(-8, -86)}${bloom(4, -108)}<path d="M-20 1 q 6 -9 13 -6 q 7 -6 13 0 q 8 -2 12 6 Z" fill="#a9977f" stroke="#5b3a1e" stroke-width="1.2"/>`);
};

// A painted tent, open at the front; `night` dims it for a dark scene.
export const tent = (x, y, s = 1, night = false) => place(x, y, s, `<ellipse cx="0" cy="-3" rx="78" ry="6" fill="#3a2414" opacity=".2"/><image href="img/kids/tent.webp" x="-80" y="-114" width="160" height="119"${night ? ' style="filter:brightness(.62) saturate(.85)"' : ""}/>`);

// Goliath after he falls facedown (1 Samuel 17:49), seen from behind his feet: the soles of his sandals,
// his cape over his back, his arms flung out and the back of his helmet. x, y: between his feet.
export const fallenGiant = (x, y, s = 1) => {
  const both = (half) => `${half}<g transform="scale(-1 1)">${half}</g>`;
  const edge = `stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"`; // finer, to match the painted people
  const [skin, hair, leather] = ["#e6ac7c", "#4a2f20", "#6a452c"];
  const arm = `<path d="M-40 -56 C -58 -66, -74 -62, -88 -52 L -80 -36 C -68 -42, -56 -40, -42 -34 Z" fill="${skin}" ${edge}/><path d="M-70 -61 L -90 -51 L -82 -35 L -64 -42 Z" fill="${leather}" ${edge}/><path d="M-88 -52 C -100 -54, -108 -46, -104 -38 C -102 -30, -90 -28, -81 -36 Z" fill="${skin}" ${edge}/><path d="M-104 -42 l 9 3 M-101 -35 l 9 0" stroke="#5b3a1e" stroke-width="1.6" stroke-linecap="round"/>`;
  const curls = `<circle cx="-24" cy="-74" r="9" fill="${hair}" ${edge}/><circle cx="-29" cy="-64" r="8" fill="${hair}" ${edge}/>`;
  const foot = `<path d="M-36 -34 C -36 -46, -10 -46, -10 -34 L -12 -14 H -34 Z" fill="${skin}" ${edge}/><path d="M-36 -33 C -28 -28, -18 -28, -10 -33" fill="none" stroke="${leather}" stroke-width="5"/><g transform="rotate(-9 -24 -10)"><path d="M-24 -32 C -13 -32, -13 -20, -14 -13 C -10 -6, -9 5, -24 5 C -39 5, -38 -6, -34 -13 C -35 -20, -35 -32, -24 -32 Z" fill="#8a5a34" ${edge}/><path d="M-24 -27 C -18 -27, -18 -19, -19 -13 C -16 -6, -15 0, -24 0 C -33 0, -32 -6, -29 -13 C -30 -19, -30 -27, -24 -27 Z" fill="#a8733f"/><path d="M-28 -20 h8 M-29 -6 h10" stroke="#8a5a34" stroke-width="1.8" stroke-linecap="round"/></g>`;
  const strips = [-42, -28, -14, 0, 14, 28].map((at) => `<path d="M${at} -44 h14 l 1 18 q -8 6, -16 0 Z" fill="${leather}" ${edge}/>`).join("");
  return place(x, y, s, `<ellipse cx="0" cy="-33" rx="100" ry="6" fill="#3a2414" opacity=".28"/><ellipse cx="0" cy="1" rx="46" ry="6" fill="#3a2414" opacity=".28"/>${both(arm)}${both(curls)}${shaded(["#d3a755", "#a87b34", "#7a5524"], (bronze) => `<path d="M-25 -66 C -27 -104, 27 -104, 25 -66 Z" fill="${bronze}" ${edge}/><path d="M-4 -94 h8 v28 h-8 Z" fill="${bronze}" ${edge}/>`)}${shaded(["#a5433a", "#873029", "#5f1f1c"], (cape) => `<path d="M-46 -62 C -30 -80, 30 -80, 46 -62 C 54 -52, 54 -42, 52 -36 C 30 -28, -30 -28, -52 -36 C -54 -42, -54 -52, -46 -62 Z" fill="${cape}" ${edge}/>`)}<path d="M-26 -70 C -32 -56, -32 -46, -30 -40 M0 -74 V -46 M26 -70 C 32 -56, 32 -46, 30 -40" fill="none" stroke="#4e1815" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>${strips}<path d="M-46 -46 C -20 -40, 20 -40, 46 -46" fill="none" stroke="#5b3a1e" stroke-width="7" stroke-linecap="round"/><path d="M-46 -46 C -20 -40, 20 -40, 46 -46" fill="none" stroke="#7d5433" stroke-width="4" stroke-linecap="round"/>${both(foot)}`);
};

// A strong city wall, `w` wide, with a gate.
export const cityWall = (x, y, w = 200, h = 84, gate = true) => {
  const teeth = "h10 v10 h10 v-10 ".repeat(Math.round(w / 20));
  const bricks = Array.from({ length: Math.round((w * h) / 700) }, (_, i) => `M${x - w / 2 + 8 + ((i * 47) % (w - 24))} ${y - h + 20 + ((i * 29) % Math.max(h - 26, 4))} h13`).join(" ");
  return shaded(["#e3c893", "#d0ae78", "#a9834f"], (stone) => `<path d="M${x - w / 2} ${y} V ${y - h} ${teeth} V ${y} Z" fill="${stone}" ${line}/><path d="${bricks}" stroke="#a9834f" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>${gate ? `<path d="M${x - 17} ${y} v-34 a17 17 0 0 1 34 0 v34 Z" fill="#7a5230" ${line}/>` : ""}`);
};

// An altar of rough stones.
export const altar = (x, y, s = 1) => place(x, y, s, `<ellipse cx="0" cy="-1" rx="50" ry="5" fill="#3a2414" opacity=".25"/><image href="img/kids/altar.webp" x="-51" y="-43" width="102" height="44.5"/>`);
// One tongue of fire: a round belly, and a tip that curls over. Its heart is brighter.
export const lick = (x, y, w, h, bend) => {
  const p = (dx, up) => `${(x + dx * w + bend * up * up * w).toFixed(1)} ${(y - up * h).toFixed(1)}`;
  return `M${p(-0.8, 0)} C ${p(-1.35, 0.22)}, ${p(-1.1, 0.42)}, ${p(-0.55, 0.58)} C ${p(-0.1, 0.72)}, ${p(-0.35, 0.86)}, ${p(0.1, 1)} C ${p(0.25, 0.86)}, ${p(0.75, 0.78)}, ${p(0.7, 0.56)} C ${p(1.0, 0.62)}, ${p(1.05, 0.7)}, ${p(1.0, 0.76)} C ${p(1.5, 0.5)}, ${p(1.45, 0.2)}, ${p(0.85, 0)} Z`;
};
export const flames = (x, y, s = 1) => place(x, y, s, `<image href="img/kids/altar_flame.webp" x="-60" y="-89" width="117" height="117"/>`);

// A low table with bread and a cup.
export const table = (x, y, w = 200) => `<path d="M${x - w / 2} ${y - 26} h${w} v9 h-${w} Z" fill="#a86d3c" ${line}/><path d="M${x - w / 2 + 16} ${y - 17} v17 M${x + w / 2 - 16} ${y - 17} v17" stroke="#7a4c28" stroke-width="7"/>
  <ellipse cx="${x - 24}" cy="${y - 32}" rx="17" ry="8" fill="#d9a05a" ${line}/><path d="M${x - 32} ${y - 35} l5 4 M${x - 24} ${y - 37} l5 4" stroke="#a86d3c" stroke-width="1.6"/><path d="M${x + 18} ${y - 46} h16 c 0 11, -3 12, -6 13 v5 h5 h-14 h5 v-5 c -3 -1, -6 -2, -6 -13 Z" fill="#c9853c" ${line}/>`;

// Rows of ripe grain.
export const grain = (y = 160) => Array.from({ length: 26 }, (_, i) => `<path d="M${i * 14.4 + 3} ${y + (i % 3) * 5 + 26} q ${(i % 2) * 6 - 3} -20 ${(i % 2) * 6 - 2} -36" fill="none" stroke="#c9962e" stroke-width="2.6"/><ellipse cx="${i * 14.4 + 1 + (i % 2) * 6}" cy="${y + (i % 3) * 5 - 14}" rx="3.6" ry="8.5" fill="#edc04f" stroke="#a97a1f" stroke-width="1"/>`).join("");

// Darkness, to lift or fall over a whole scene.
export const shadow = (opacity = 0.5) => `<rect width="360" height="200" fill="#1b2142" opacity="${opacity}"/>`;

// Herds far off on a pasture, in small groups: [kind, x, y, size]. herds(2) shows twice as many.
const FAR_HERDS = [
  ["camel", 134, 112, 30], ["camel", 158, 116, 32], ["camel", 118, 120, 32], ["ox", 236, 114, 27], ["ox", 262, 118, 28], ["donkey", 318, 116, 24], ["donkey", 338, 120, 25],
  ["sheep", 182, 126, 15], ["sheep", 196, 122, 14], ["sheep", 208, 128, 15], ["sheep", 220, 124, 14], ["sheep", 190, 134, 16], ["sheep", 286, 128, 15], ["sheep", 300, 132, 16],
];
const MORE_HERDS = [
  ["camel", 84, 116, 31], ["camel", 176, 111, 29], ["ox", 214, 111, 26], ["ox", 286, 113, 27], ["donkey", 300, 111, 23], ["donkey", 270, 128, 26],
  ["sheep", 150, 131, 16], ["sheep", 164, 136, 17], ["sheep", 224, 135, 17], ["sheep", 240, 131, 16], ["sheep", 320, 133, 16], ["sheep", 334, 138, 17], ["sheep", 206, 139, 17],
];
export const herds = (n = 1) =>
  [...(n > 1 ? MORE_HERDS : []), ...FAR_HERDS].map(([name, x, y, size], i) => `<image href="img/kids/${name}_walk_a.webp" x="${-size / 2}" y="${-size}" width="${size}" height="${size}" transform="translate(${x} ${y})${i % 3 === 1 ? " scale(-1 1)" : ""}"/>`).join("");

// A tower of baked brick, `n` of its five steps built so far.
export const tower = (x, y, n = 5) => {
  const high = 1.5 + n * 24.4;
  return `<ellipse cx="${x}" cy="${y - 1}" rx="68" ry="5" fill="#3a2414" opacity=".25"/><svg x="${x - 71}" y="${num(y - high)}" width="142" height="${num(high + 1)}" viewBox="0 ${num(126.7 - high)} 142 ${num(high + 1)}"><image href="img/kids/babel_tower.webp" width="142" height="127.8"/></svg>`;
};

// What someone sees while they sleep: a painted place (img/kids/place_<name>.webp) inside a cloud, at
// (x, y), with two small puffs leading down to the sleeper's head at `from`.
export const dreamCloud = (place, x = 232, y = 66, from = [132, 140]) => {
  const cloud = "M-78 26 C -104 24, -106 -8, -80 -14 C -82 -42, -44 -52, -28 -36 C -12 -58, 32 -56, 40 -34 C 66 -46, 92 -26, 82 -6 C 108 2, 100 32, 74 30 C 62 48, 26 50, 12 38 C -8 52, -46 48, -78 26 Z";
  const id = `pbf${++used}`;
  const puff = (t, r) => `<circle cx="${num(from[0] + (x - 50 - from[0]) * t)}" cy="${num(from[1] + (y + 40 - from[1]) * t)}" r="${r}" fill="#fff" opacity=".92"/>`;
  return `<defs><clipPath id="${id}"><path transform="scale(.93)" d="${cloud}"/></clipPath></defs>${puff(0.15, 4)}${puff(0.55, 7)}<g transform="translate(${x} ${y})"><path d="${cloud}" fill="#fff" opacity=".95"/><image href="img/kids/place_${place}.webp" x="-104" y="-58" width="208" height="117" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/></g>`;
};

// A dream that fills the whole scene: soft cloud all around its edge.
export const dreamEdge = [[1.35, 0.4], [1, 0.95]].map(([size, opacity]) => `<g fill="#fff" opacity="${opacity}">${[
  ...Array.from({ length: 11 }, (_, i) => [i * 36, -5 + (i % 2) * 3, 15 + (i % 3) * 3]),
  ...Array.from({ length: 11 }, (_, i) => [i * 36, 208 - (i % 2) * 2, 12 + (i % 3) * 2]),
  ...Array.from({ length: 6 }, (_, i) => [-4 + (i % 2) * 3, 14 + i * 35, 15 + (i % 2) * 5]),
  ...Array.from({ length: 6 }, (_, i) => [364 - (i % 2) * 3, 14 + i * 35, 19 - (i % 2) * 4]),
].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${num(r * size)}"/>`).join("")}</g>`).join("");

// The tall fire that led God's people at night (Exodus 13:21)
export const FIRE_PILLAR = `<ellipse cx="266" cy="146" rx="62" ry="16" fill="#ffb545" opacity=".2"/><image href="img/kids/pillar_of_fire_tall.webp" x="224" y="-28" width="84" height="180"/>`;

// Many people far off, whose feet are at (x, y).
const farOff = (name, x, y, wide) => `<image href="img/kids/${name}.webp" x="${x - wide / 2}" y="${y - wide / 4}" width="${wide}" height="${wide / 4}"/>`;
export const crowd = (x, y, wide, mood = "calm") => farOff(`israel_crowd_${mood}`, x, y, wide);
export const army = (x, y, wide, side = "israel") => farOff(`army_${side}`, x, y, wide);

// A hole in the ground, with loose earth and small stones around its edge.
export const pit = (x, y, wide) => {
  const tall = wide * 0.24;
  const rim = Array.from({ length: 15 }, (_, i) => {
    const a = (i / 15) * 2 * Math.PI;
    return `<ellipse cx="${(x + wide * 0.52 * Math.cos(a)).toFixed(1)}" cy="${(y + tall * 0.6 * Math.sin(a)).toFixed(1)}" rx="${4.5 + (i % 3)}" ry="${3 + (i % 2)}" fill="${["#9a6e42", "#b18250", "#86603a"][i % 3]}" stroke="#5a3d22" stroke-width="1"/>`;
  });
  return `<ellipse cx="${x}" cy="${y}" rx="${wide / 2}" ry="${tall / 2 + 3}" fill="#6b4726"/><ellipse cx="${x}" cy="${y + 3}" rx="${wide * 0.45}" ry="${tall / 2 - 1}" fill="#2e1c0e"/>${rim.join("")}`;
};
