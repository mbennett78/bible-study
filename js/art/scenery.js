// Places for the kids' picture books (js/art/picture-book.js), drawn in code so they weigh almost
// nothing: skies, hills, rooms and light. Each returns the shapes for one 360 x 200 scene.

let used = 0;
// A color that changes from top to bottom.
const fade = (colors, y = 0, h = 200) => {
  const id = `pbf${++used}`;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect y="${y}" width="360" height="${h}" fill="url(#${id})"/>`;
};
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

// A beam of light from (x, 0) to the ground, `w` wide.
export const beam = (x = 180, w = 150, color = "#fff3c4") => `<path d="M${x - w * 0.24} 0 L ${x + w * 0.24} 0 L ${x + w / 2} 176 L ${x - w / 2} 176 Z" fill="${color}" opacity=".34"/><ellipse cx="${x}" cy="176" rx="${w / 2}" ry="10" fill="${color}" opacity=".3"/>`;

/* ---------- Pieces to stand in a scene ---------- */
const line = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const place = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;

// A wooden fishing boat; (x, y) is the middle of its rim, so people stand behind it.
export const boat = (x, y, s = 1) => place(x, y, s, `<path d="M-104 -14 C -96 40, -60 48, 0 48 C 60 48, 96 40, 108 -18 C 90 -4, 60 0, 0 0 C -60 0, -90 -2, -104 -14 Z" fill="#a86d3c" ${line}/>
  <path d="M-94 10 C -50 22, 50 22, 97 6 M-80 28 C -40 38, 40 38, 84 25" fill="none" stroke="#6f4424" stroke-width="1.8"/><path d="M-104 -14 C -90 -2, -60 0, 0 0 C 60 0, 90 -4, 108 -18" fill="none" stroke="#d9a266" stroke-width="4"/>`);
// Its mast and sail, to go behind the people.
export const sail = (x, y, s = 1) => place(x, y, s, `<path d="M0 6 V -128" stroke="#6f4424" stroke-width="6"/><path d="M4 -122 C 58 -108, 64 -60, 56 -32 L 4 -26 Z" fill="#f6ead0" ${line}/><path d="M4 -90 C 34 -84, 50 -82, 61 -80 M4 -58 C 34 -54, 48 -54, 60 -55" fill="none" stroke="#c9853c" stroke-width="4" opacity=".7"/>`);

// Painted waves to go in front of a boat, on the painted storm_sea or calm_sea.
export const waves = (kind, y = 158) => `<image href="img/kids/${kind}.webp" x="-28" y="${y}" width="416" height="76" preserveAspectRatio="none"/>`;

// A goat-hair tent, open at the front.
export const tent = (x, y, s = 1) => place(x, y, s, `<path d="M-78 0 L -58 -66 C -30 -92, 30 -92, 58 -66 L 78 0 Z" fill="#8d6748" ${line}/><path d="M-30 0 C -24 -40, -10 -62, 0 -76 C 10 -62, 24 -40, 30 0 Z" fill="#4e3527"/><path d="M-58 -66 L -46 0 M58 -66 L 46 0" stroke="#b98d5c" stroke-width="5" opacity=".7"/>`);

// A strong city wall, `w` wide, with a gate.
export const cityWall = (x, y, w = 200, h = 84, gate = true) => {
  const teeth = "h10 v10 h10 v-10 ".repeat(Math.round(w / 20));
  const bricks = Array.from({ length: Math.round((w * h) / 700) }, (_, i) => `M${x - w / 2 + 8 + ((i * 47) % (w - 24))} ${y - h + 20 + ((i * 29) % Math.max(h - 26, 4))} h13`).join(" ");
  return `<path d="M${x - w / 2} ${y} V ${y - h} ${teeth} V ${y} Z" fill="#d8bb86" ${line}/><path d="${bricks}" stroke="#a9834f" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>${gate ? `<path d="M${x - 17} ${y} v-34 a17 17 0 0 1 34 0 v34 Z" fill="#7a5230" ${line}/>` : ""}`;
};

// An altar of rough stones.
export const altar = (x, y, s = 1) => place(x, y, s, `<path d="M-40 0 L -36 -40 L 36 -40 L 40 0 Z" fill="#a89a88" ${line}/><path d="M-38 -20 h76 M-14 -40 v20 M14 -40 v20 M-24 -20 v20 M2 -20 v20 M24 -20 v20" stroke="${INK}" stroke-width="1.6" opacity=".7"/><path d="M-32 -44 h64 M-26 -50 h52" stroke="#7a4c28" stroke-width="7" stroke-linecap="round"/>`);
export const flames = (x, y, s = 1) => place(x, y, s, `<path d="M0 0 C -34 -4, -30 -34, -16 -48 C -16 -34, -8 -34, -6 -44 C -8 -62, 0 -76, 8 -86 C 8 -66, 22 -58, 20 -40 C 26 -44, 26 -50, 26 -54 C 40 -30, 34 -2, 0 0 Z" fill="#f08a24"/><path d="M0 -2 C -20 -6, -16 -26, -6 -36 C -2 -28, 4 -36, 6 -50 C 16 -36, 24 -8, 0 -2 Z" fill="#ffd55a"/>`);

// A low table with bread and a cup.
export const table = (x, y, w = 200) => `<path d="M${x - w / 2} ${y - 26} h${w} v9 h-${w} Z" fill="#a86d3c" ${line}/><path d="M${x - w / 2 + 16} ${y - 17} v17 M${x + w / 2 - 16} ${y - 17} v17" stroke="#7a4c28" stroke-width="7"/>
  <ellipse cx="${x - 24}" cy="${y - 32}" rx="17" ry="8" fill="#d9a05a" ${line}/><path d="M${x - 32} ${y - 35} l5 4 M${x - 24} ${y - 37} l5 4" stroke="#a86d3c" stroke-width="1.6"/><path d="M${x + 18} ${y - 46} h16 c 0 11, -3 12, -6 13 v5 h5 h-14 h5 v-5 c -3 -1, -6 -2, -6 -13 Z" fill="#c9853c" ${line}/>`;

// Rows of ripe grain.
export const grain = (y = 160) => Array.from({ length: 26 }, (_, i) => `<path d="M${i * 14.4 + 3} ${y + (i % 3) * 5 + 26} q ${(i % 2) * 6 - 3} -20 ${(i % 2) * 6 - 2} -36" fill="none" stroke="#c9962e" stroke-width="2.6"/><ellipse cx="${i * 14.4 + 1 + (i % 2) * 6}" cy="${y + (i % 3) * 5 - 14}" rx="3.6" ry="8.5" fill="#edc04f" stroke="#a97a1f" stroke-width="1"/>`).join("");

// Darkness, to lift or fall over a whole scene.
export const shadow = (opacity = 0.5) => `<rect width="360" height="200" fill="#1b2142" opacity="${opacity}"/>`;

// A small house with a flat roof and an open door; `mark` paints the doorframe, as on Passover night.
export const house = (x, y, s = 1, mark = "") => place(x, y, s, `<path d="M-62 0 V -84 H 62 V 0 Z" fill="#ead3a4" ${line}/><path d="M-68 -84 h136 v-9 h-136 Z" fill="#c9a263" ${line}/><path d="M-20 0 V -50 H 20 V 0 Z" fill="#6b4630" ${line}/>${mark ? `<path d="M-24 0 V -54 H 24 V 0" fill="none" stroke="${mark}" stroke-width="6"/>` : ""}<path d="M36 -62 h14 v16 h-14 Z M-50 -62 h14 v16 h-14 Z" fill="#ffd98a" ${line}/>`);

// A brick tower, `n` steps high.
export const tower = (x, y, n = 5) => Array.from({ length: n }, (_, i) => {
  const w = 128 - i * 20;
  return `<path d="M${x - w / 2} ${y - i * 24} v-24 h${w} v24 Z" fill="${i % 2 ? "#cf9a63" : "#dbac74"}" ${line}/><path d="M${x - w / 2 + 6} ${y - i * 24 - 12} h${w - 12}" stroke="#a9713f" stroke-width="1.6" stroke-dasharray="11 5"/>`;
}).join("");
