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
export const DESERT = ["#e3c08a", "#d6a86c", "#ecd3a0"];
export const EVENING = ["#5d6a86", "#4a5a68", "#6e6a62"];

// A room: a plaster wall, a floor, and an arched window at (x, y) if asked.
export const room = (wall = ["#f0ddb8", "#e2c594"], floor = "#b98d5c", at = null) => `${fade(wall)}
  <path d="M0 152 L 360 152 L 360 200 L 0 200 Z" fill="${floor}"/><path d="M0 152 L 360 152" stroke="${INK}" stroke-width="1.6" opacity=".5"/>
  ${[[24, 34], [70, 104], [300, 40], [326, 112], [250, 96]].map(([x, y]) => `<path d="M${x} ${y} h16 m-9 8 h14" stroke="#b98d5c" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`).join("")}
  ${at ? `<g transform="translate(${at[0]} ${at[1]})"><path d="M-30 44 L -30 -10 C -30 -44, 30 -44, 30 -10 L 30 44 Z" fill="#aedcef"/><path d="M-30 30 C -10 14, 10 18, 30 26 L 30 44 L -30 44 Z" fill="#b9bd78"/><path d="M-14 24 v-14 h8 v-6 h10 v6 h8 v18 Z" fill="#ecd9ae" stroke="${INK}" stroke-width="1"/><path d="M-30 44 L -30 -10 C -30 -44, 30 -44, 30 -10 L 30 44 Z" fill="none" stroke="${INK}" stroke-width="2.6"/><path d="M-37 45 h74" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-36 45 h72" stroke="#dcc18d" stroke-width="3.4" stroke-linecap="round"/></g>` : ""}`;

// A cave of stone, open at the top.
export const cave = (opening = "#fbe9b8") => `${fade(["#7b6050", "#5f4a40"])}
  <path d="M132 0 C 140 20, 220 20, 230 0 Z" fill="${opening}"/>
  ${[[30, 40, 26], [84, 78, 18], [300, 50, 28], [336, 104, 20], [22, 112, 20], [262, 92, 15], [120, 50, 13]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.68}" fill="#8a6f5c" opacity=".55"/>`).join("")}
  <path d="M0 150 C 90 138, 270 138, 360 150 L 360 200 L 0 200 Z" fill="#a98766"/>
  <path d="M0 176 C 90 168, 270 168, 360 176 L 360 200 L 0 200 Z" fill="#bb9973"/>`;

// A beam of light from (x, 0) to the ground, `w` wide.
export const beam = (x = 180, w = 150, color = "#fff3c4") => `<path d="M${x - w * 0.24} 0 L ${x + w * 0.24} 0 L ${x + w / 2} 176 L ${x - w / 2} 176 Z" fill="${color}" opacity=".34"/><ellipse cx="${x}" cy="176" rx="${w / 2}" ry="10" fill="${color}" opacity=".3"/>`;
