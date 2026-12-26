// Moving stories from the New Testament, for the kids' look. Tools: js/art/moving-kit.js.
// Each scene follows its passage, in order. God the Father is never drawn as a person.
import { effects, light, part, sticker, story, who } from "./moving-kit.js";
import {
  INK, L, L2, donkey, flip, g, hayBale, manger, ox, sheep, sky, smallStars, starBig, stoneHouse, wash,
} from "./storybook.js";

/* ---------- Jesus is born, Luke 2:1-20 ---------- */
// Mary and Joseph come to Bethlehem, and there is no room for them. Jesus is born, wrapped in
// cloths and laid in a manger. Shepherds from the fields hurry to see Him.
const MARY = { robe: "#dbe8f5", mantle: "#4f7fc0", veil: "#4f7fc0", sash: "#f2eee4", mood: "calm" };
const JOSEPH = { robe: "#8a6a48", mantle: "#c99a62", cloth: "#e9e2d0", band: "#8a6a48", beard: "#6b4528", sash: "#5b7fa6", mood: "calm" };
const lantern = (x, y) => `<path d="M${x} ${y - 6} l 0 5" stroke="${INK}" stroke-width="1.4"/><rect x="${x - 4}" y="${y - 1}" width="8" height="10" rx="2" fill="#ffd98a" ${L2}/><circle cx="${x}" cy="${y + 4}" r="8" fill="#ffd98a" opacity=".35"/>`;
const stable = `<g transform="translate(226 172)"><rect x="-104" y="-88" width="208" height="88" fill="#8f7a5a" ${L}/>${[[-90, -66], [-54, -50], [-16, -74], [26, -58], [62, -74], [82, -40], [-72, -28], [46, -26]].map(([x, y]) => `<path d="M${x} ${y} l 16 0 M ${x + 8} ${y} l 0 10" stroke="#76634a" stroke-width="1.4"/>`).join("")}
  <path d="M-108 0 L -108 -92 M 108 0 L 108 -92" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M-108 0 L -108 -92 M 108 0 L 108 -92" stroke="#9a6438" stroke-width="6" stroke-linecap="round"/>
  <path d="M-122 -84 L 0 -120 L 122 -84 L 114 -74 L 0 -108 L -114 -74 Z" fill="#d6b35a" ${L}/><ellipse cx="0" cy="-2" rx="100" ry="8" fill="#e2c065" ${L2}/></g>`;
const shepherd = (x, y, s, look, from, wait) => who(x, y, s, look, { "0-60": [from], "78-100": [0] }, { loop: "step", pace: 0.9, wait });
const born = () => story("born", 26, "Mary and Joseph walk to Bethlehem, where there is no room for them to stay. In a stable, Jesus is born and laid in a manger. Shepherds come to see Him.", [
  part(null, effects() + sky("mvnight", "#1e2b52", "#4a5684")),
  part(null, smallStars([[20, 30, 2.8], [60, 54, 2], [98, 20, 2.6], [142, 42, 2], [286, 22, 2.4], [318, 50, 2], [344, 20, 2.8], [180, 16, 1.8]]), null, { loop: "glow", pace: 5 }),
  part([196, -12, 64, 64], `<g transform="translate(228 22) scale(.8)">${starBig("mv")}</g>`, { "0-34": [0, 0, 0.35, 0.6], "46-100": [0, 0, 1] }, { loop: "glow", pivot: "50% 50%" }),
  part(null, wash("mv", `<path d="M-10 160 C 60 150, 140 158, 200 156 C 260 152, 320 158, 370 154 L 370 210 L -10 210 Z" fill="#6e6248"/>`)),
  // Bethlehem, its windows lit, with no room
  part([0, 104, 118, 58], sticker(stoneHouse(4, 158, 30, 26, true) + stoneHouse(36, 156, 28, 36, true) + stoneHouse(66, 158, 34, 24, true))),
  part([96, 40, 260, 142], sticker(stable)),
  part([150, 96, 150, 90], light(226, 152, 42, 20, "#fff3c4", 0.7), { "0-36": [0, 0, 0], "50-100": [0] }, { loop: "glow" }),
  part([112, 128, 60, 50], sticker(ox(140, 170, 0.8))), part([278, 120, 60, 56], sticker(flip(donkey(-308, 170, 0.82)))), part([252, 156, 30, 20], sticker(hayBale(268, 172, 0.7))),
  // Mary and Joseph stop at a door, then go on to the stable
  who(190, 186, 0.62, { ...MARY, mood: "worried", arms: ["down", "down"] }, { "0": [-240], "12-17": [-132, 0], "32": [0, 0, 1], "35-100": [0, 0, 0] }, { loop: "step", pace: 0.7 }),
  who(218, 187, 0.66, { ...JOSEPH, staff: "left", mood: "worried", arms: ["down", "out"] }, { "0": [-240], "12-17": [-132, 0], "32": [0, 0, 1], "35-100": [0, 0, 0] }, { loop: "step", pace: 0.7, wait: -0.3, also: lantern(241, 160) }),
  // The baby in the manger
  part([196, 138, 62, 50], sticker(g(227, 184, 0.78, manger())), { "0-37": [0, 0, 0], "46-100": [0] }),
  who(186, 188, 0.68, { ...MARY, kneel: true, arms: ["pray", "pray"] }, { "0-34": [0, 0, 0], "38-100": [0] }),
  who(272, 188, 0.68, { ...JOSEPH, staff: "right", arms: ["out", "down"] }, { "0-34": [0, 0, 0], "38-100": [0] }),
  // The shepherds
  shepherd(28, 192, 0.62, { robe: "#7a6a9a", mantle: "#b9a7d6", cloth: "#e8d6b0", beard: "#d8d2c6", sash: "#c9853c", staff: "left", mood: "joy", lookUp: true, arms: ["down", "up"] }, -90, 0),
  shepherd(66, 195, 0.62, { robe: "#a8622e", mantle: "#d9b27a", cloth: "#efe6d2", beard: "#3a2a1f", sash: "#5a3a24", mood: "joy", arms: ["down", "out"] }, -130, -0.4),
  who(112, 195, 0.52, { robe: "#5b8f6a", hair: "#3a2a1f", sash: "#e1b04a", kneel: true, mood: "joy", arms: ["pray", "pray"] }, { "0-60": [-170], "78-100": [0] }, { loop: "step", pace: 0.9, wait: -0.2 }),
  part([132, 176, 32, 24], sticker(`<g transform="translate(148 189) scale(-.4 .4)">${sheep()}</g>`), { "0-60": [-200], "80-100": [0] }, { loop: "step", pace: 0.6 }),
]);

export const NEW_TESTAMENT = {
  manger: { caption: "Jesus is born and laid in a manger", draw: born },
};
