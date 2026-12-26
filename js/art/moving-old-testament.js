// Moving stories from the Old Testament, for the kids' look. Tools: js/art/moving-kit.js.
// Each scene follows its passage, in order. God is never drawn as a person.
import { effects, light, part, puff, sticker, story, who } from "./moving-kit.js";
import {
  INK, L, L2, SKIN, basket, camel, datePalm, flip, g, goat, hills, jar, ox, person, reeds, rocks, sheep, sky, smallStars,
  stoneHouse, sunW, tent, terebinth, wash,
} from "./storybook.js";

const ground = (color, y = 150) => `<path d="M-10 ${y} C 90 ${y - 8}, 260 ${y - 8}, 370 ${y} L 370 210 L -10 210 Z" fill="${color}"/>`;
const soft = (x, y, s) => part(null, puff(x, y, s, "#fff"), { "0": [-10], "50": [16], "100": [-10] });

/* ---------- Isaac is born, Genesis 21:1-7 ---------- */
// Abraham is a hundred years old. Sarah has the son God promised, and says, "God has made
// laughter for me; everyone who hears will laugh with me." Isaac means "he laughs".
const baby = (x, y, s) => g(x, y, s, `<path d="M-15 5 C -18 -5, 8 -10, 14 -4 C 18 3, 8 9, -4 9 C -11 9, -14 8, -15 5 Z" fill="#fbf5e6" ${L}/><path d="M-8 -3 C -4 2, 0 5, 6 7" stroke="#d8cbb0" stroke-width="1.3" fill="none"/><circle cx="12" cy="-2" r="7" fill="${SKIN}" ${L}/><path d="M6.5 -5 C 8 -11, 16 -11, 18 -5 C 14 -7, 10 -7, 6.5 -5 Z" fill="#7a4a2a"/><path d="M8.6 -1.6 Q 10 -.4 11.4 -1.6 M 13.4 -1.6 Q 14.8 -.4 16.2 -1.6 M 10.6 1.8 Q 12.4 3.4 14.2 1.8" stroke="#2b1d14" stroke-width="1" fill="none" stroke-linecap="round"/>`);
const ABRAHAM = { robe: "#8a6a48", mantle: "#d9b27a", cloth: "#efe6d2", beard: "#f4f1ea", sash: "#5b7fa6" };
const SARAH = { robe: "#5b7fb0", mantle: "#b9cbe0", veil: "#8fb0d6", sash: "#e1b04a", brow: "#9a948c" };
const ha = (x, y, size, n) => part([x - 6, y - size, size * 3.4, size * 1.4], `<text x="${x}" y="${y}" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="${size}" fill="#b5652a">Ha ha!</text>`, { [`0-${50 + n * 9}`]: [0, 6, 0], [`${54 + n * 9}`]: [0, 0, 1], [`${64 + n * 9}`]: [4, -12, 0.9], [`${68 + n * 9}`]: [6, -18, 0], "100": [6, -18, 0] });
const isaac = () => story("isaac", 20, "Before sunrise, Abraham waits outside the tent. The sun comes up, and Sarah holds their baby boy, Isaac. Abraham hurries to them, friends come, and everyone laughs for joy.", [
  part(null, effects() + sky("mvday", "#a9d8f0", "#fbeccb")),
  part([230, -20, 130, 130], sunW("mv", 292, 44, 15), { "0-14": [-20, 110], "46-100": [0, 0] }),
  soft(80, 34, 1), soft(190, 24, 0.7),
  part(null, sky("mvnight", "#1c2448", "#5a5f92") + smallStars([[24, 24, 2.6], [58, 52, 2], [96, 20, 2.4], [140, 44, 2], [176, 18, 2.6], [214, 50, 2], [250, 22, 2.4], [330, 40, 2.2], [40, 84, 1.8], [118, 78, 1.8]]), { "0-14": [0, 0, 1], "36-99": [0, 0, 0], "100": [0, 0, 0] }),
  part(null, hills("mv", "#c3c78c", "#d6bb82") + ground("#d6bb82", 158)),
  part([0, 60, 90, 100], sticker(terebinth(44, 152, 1.15))),
  part([172, 74, 186, 104], sticker(tent(264, 172, 1.7, true))),
  part([236, 122, 56, 56], light(264, 152, 12, 18, "#ffe9a8"), { "0-30": [0, 0, 1], "50-100": [0, 0, 0] }, { loop: "glow" }),
  part(null, `<rect width="360" height="200" fill="#33375e"/>`, { "0-14": [0, 0, 0.28], "36-100": [0, 0, 0] }),
  // The friends of the camp, coming to laugh with them
  who(40, 188, 0.6, { robe: "#5b8f6a", hair: "#3a2a1f", beard: "#3a2a1f", sash: "#e1b04a", mood: "joy", arms: ["up", "down"] }, { "0-60": [-70], "74-100": [0] }, { loop: "step" }),
  who(76, 192, 0.6, { robe: "#c2708a", veil: "#f6dcd6", sash: "#e1b04a", mood: "joy", arms: ["down", "up"] }, { "0-57": [-106], "73-100": [0] }, { loop: "step", wait: -0.3 }),
  part([92, 170, 34, 24], sticker(basket(108, 190, 0.7, `<path d="M-14 -10 C -12 -20, 12 -20, 14 -10 Z" fill="#e59a3c" ${L2}/>`)), { "0-57": [-130], "73-100": [0] }),
  // Abraham walks up and down, then hurries to them
  who(176, 188, 0.76, { ...ABRAHAM, staff: "left", mood: "worried", lookUp: true, arms: ["down", "down"] }, { "0": [-40], "10": [-74], "22": [-30], "34": [-60, 0, 1], "36-100": [-60, 0, 0] }),
  who(176, 188, 0.76, { ...ABRAHAM, mood: "joy", arms: ["up", "out"] }, { "0-34": [-60, 0, 0], "36": [-60, 0, 1], "48-100": [0] }, { loop: "hop" }),
  // Sarah, with Isaac in her arms
  who(236, 192, 0.8, { ...SARAH, kneel: true, mood: "joy", arms: ["pray", "pray"] }, { "0-24": [18, -10, 0], "36-100": [0] }, { also: baby(236, 162, 0.72) }),
  part([206, 120, 62, 62], light(236, 152, 20, 18, "#fff3c4", 0.5), { "0-30": [0, 0, 0], "42-100": [0] }, { loop: "glow" }),
  ha(196, 104, 13, 0), ha(120, 112, 11, 1), ha(46, 112, 10, 2),
]);

/* ---------- Rebekah at the well, Genesis 24:10-20 ---------- */
// Evening, by the well outside the city. Ten camels kneel. Rebekah comes with her jar on her
// shoulder, gives Abraham's servant a drink, then draws water for every camel.
const kneelingCamel = (x, y, s) => g(x, y, s, camel(0, 8, 1).replace(/<path[^>]*stroke-linecap="round"\/><path[^>]*stroke-linecap="round"\/>/, ""));
const TEN = [[250, 146], [284, 144], [318, 146], [350, 144], [262, 162], [298, 160], [334, 162], [276, 180], [314, 179], [350, 181]];
const herd = (draw) => sticker(TEN.map(([x, y]) => `<g transform="translate(${x} ${y}) scale(-1 1)">${draw(0, 0, 0.56)}</g>`).join(""));
const REBEKAH = { robe: "#c2607e", veil: "#f6dcd6", sash: "#f2c45a", mood: "joy" };
const rebekah = () => story("rebekah", 24, "In the evening, ten camels kneel by the well. Rebekah comes with her jar on her shoulder. She gives a tired traveler a drink, and then she gives water to all his camels.", [
  part(null, effects() + sky("mveve", "#f0a66a", "#fbe6bd")),
  part([20, 20, 110, 110], sunW("mv", 76, 72, 15), { "0": [0, -10], "100": [0, 26] }),
  part(null, puff(150, 36, 1, "#fdd9b0") + puff(290, 28, 0.9, "#fdd9b0"), { "0": [-10], "50": [16], "100": [-10] }),
  part(null, hills("mv", "#b9a878", "#d9b77e") + ground("#d9b77e", 150)),
  part([4, 96, 110, 54], sticker(stoneHouse(10, 146, 30, 24, true) + stoneHouse(42, 144, 26, 32, true) + stoneHouse(70, 147, 30, 20, true))),
  part([112, 60, 60, 92], sticker(datePalm(136, 148, 0.85))),
  // The camels arrive, kneel, then stand to drink
  part([222, 100, 160, 92], herd(camel), { "0": [130], "16": [0, 0, 1], "18-56": [0, 0, 0], "58-84": [0, 0, 1], "100": [0] }),
  part([222, 100, 160, 92], herd(kneelingCamel), { "0-16": [0, 0, 0], "18-56": [0, 0, 1], "58-100": [0, 0, 0] }),
  // The well, and the drinking trough
  part([146, 140, 64, 48], sticker(g(178, 172, 1, `<path d="M-24 0 L -22 -18 L 22 -18 L 24 0 C 14 7, -14 7, -24 0 Z" fill="#b9ad9c" ${L}/><ellipse cx="0" cy="-18" rx="22" ry="7" fill="#cfc4b2" ${L}/><ellipse cx="0" cy="-18" rx="14" ry="4" fill="#4f8fb4" ${L2}/><path d="M-20 -8 l 12 1 M -2 -4 l 13 0 M 12 -10 l 9 -1" stroke="#8f8270" stroke-width="1.4"/>`))),
  part([206, 176, 66, 22], sticker(`<path d="M212 180 L 266 180 L 262 194 L 216 194 Z" fill="#b9ad9c" ${L}/>`)),
  part([212, 176, 54, 14], `<ellipse cx="239" cy="182" rx="22" ry="3.2" fill="#6fb6dc" ${L2}/>`, { "0-64": [0, 3, 0, 0.7], "72-100": [0, 0, 1] }, { pivot: "50% 50%" }),
  // Abraham's servant
  who(226, 172, 0.62, { robe: "#6f8a94", mantle: "#c99a62", cloth: "#efe6d2", beard: "#d8d2c6", sash: "#5a3a24", mood: "calm", staff: "right", arms: ["out", "down"] }, { "0": [130], "16-100": [0] }),
  // Rebekah, from the city to the well and back to the trough, again and again
  who(150, 188, 0.7, { ...REBEKAH, arms: ["down", "out"] }, { "0-16": [-180], "32-58": [0], "64": [34, 6], "70": [34, 6], "76": [0], "82-100": [34, 6] }, { loop: "step", pace: 0.6 }),
  part([140, 124, 40, 34], sticker(jar(160, 152, 0.62)), {
    "0-16": [-180], "32": [0], "35": [16, 2], "38": [17, 12, 1, 0.8], "42": [16, 0], "46": [26, -2, 1, 1, 0], "50-55": [34, -2, 1, 1, 52], "58": [16, 2], "61": [17, 12, 1, 0.8],
    "64": [52, 6], "67-70": [66, 14, 1, 1, 70], "73": [16, 2], "76": [17, 12, 1, 0.8], "82": [52, 6], "85-92": [66, 14, 1, 1, 70], "96-100": [46, 8],
  }, { pivot: "50% 60%" }),
  part([222, 158, 16, 24], `<path d="M230 160 C 233 166, 233 172, 232 181" stroke="#8fd0f2" stroke-width="3" fill="none" stroke-linecap="round"/>`, { "0-66": [0, 0, 0], "67-70": [0], "71-84": [0, 0, 0], "85-92": [0], "93-100": [0, 0, 0] }),
]);

/* ---------- Jacob and Esau, Genesis 33:1-7 ---------- */
// Jacob goes ahead of his family and bows seven times. Esau, with four hundred men behind him,
// runs to meet him and hugs him, and they weep. Then the family comes and bows, Rachel and Joseph last.
const JACOB = { robe: "#5b7fb0", mantle: "#c99a62", cloth: "#efe6d2", beard: "#4a3224", sash: "#e1b04a" };
const ESAU = { robe: "#a8622e", mantle: "#6b4a32", hair: "#a5502a", beard: "#a5502a", sash: "#5a3a24" };
const small = (x, y, s, o) => g(x, y, s, person(o));
const mother = (x, robe, veil, kids) => sticker(small(x, 178, 0.46, { robe, veil, sash: "#e1b04a", mood: "joy", arms: ["down", "out"] }) + kids.map(([dx, c, hair], i) => small(x + dx, 182 + (i % 2) * 2, 0.3, { robe: c, hair, sash: "#e8d6b0", mood: "joy", arms: ["down", "down"] })).join(""));
// Jacob's seven bows: standing and walking on, then down on his knees, seven times.
const [standing, kneeling] = [{ "0": [-104] }, { "0": [-104, 0, 0] }];
for (let i = 0; i < 7; i++) {
  const x = -98 + i * 14;
  for (const [when, up] of [[2.4, 1], [3, 0], [5, 0], [5.6, 1]]) {
    standing[2 + i * 5 + when] = [x, 0, up];
    kneeling[2 + i * 5 + when] = [x, 0, 1 - up];
  }
}
Object.assign(standing, { "45-100": [0, 0, 1, 1, 4] });
kneeling["100"] = [0, 0, 0];
const bowing = (from, at) => ({ "0-54": [from, 0], [`${at - 4}`]: [0, 0], [`${at}`]: [0, 2, 1, 1, 14], [`${at + 5}`]: [0, 0], "100": [0, 0] });
const brothers = () => story("brothers", 22, "Jacob walks ahead of his family and bows down seven times. His brother Esau runs to meet him and hugs him. Then Jacob's family comes to say hello.", [
  part(null, effects() + sky("mvday", "#a9d6ec", "#f6ecd0") + sunW("mv", 44, 34, 13)),
  soft(130, 30, 1), soft(270, 24, 0.8),
  part(null, hills("mv", "#b9c98a", "#d0b87e") + ground("#d0b87e", 152)),
  part([140, 80, 70, 74], sticker(terebinth(176, 148, 0.75))),
  // Esau's four hundred men, far off
  part([236, 108, 140, 46], `<defs>${["#7a6a5a", "#8a5a36", "#6f8a94", "#a8763e"].map((robe, i) => `<g id="mvman${i}">${small(0, 0, 0.2, { robe, cloth: "#efe6d2", mood: "calm" })}</g>`).join("")}</defs>${Array.from({ length: 33 }, (_, i) => `<use href="#mvman${i % 4}" x="${246 + (i % 11) * 11 + (Math.floor(i / 11) % 2) * 5}" y="${134 + Math.floor(i / 11) * 7}"/>`).join("")}`, { "0": [60], "26-100": [0] }),
  // The family, in the order Genesis gives
  part([82, 126, 62, 62], mother(110, "#6aa06a", "#e8efd8", [[-16, "#d98a4a", "#3a2a1f"], [16, "#5b8fb9", "#5a3a24"], [26, "#c08a3e", "#3a2a1f"]]), bowing(-150, 68), { pivot: "50% 92%" }),
  part([38, 126, 62, 62], mother(64, "#7f6cc8", "#e6dffa", [[-16, "#3f7f92", "#3a2a1f"], [15, "#b5524a", "#4a3224"], [25, "#e1b04a", "#5a3a24"]]), bowing(-130, 76), { pivot: "50% 92%" }),
  part([2, 126, 52, 62], mother(20, "#c2607e", "#f6dcd6", [[17, "#e59a3c", "#3a2a1f"]]), bowing(-80, 84), { pivot: "50% 92%" }),
  part([170, 90, 90, 90], light(212, 138, 28, 26, "#fff3c4", 0.8), { "0-44": [0, 0, 0], "54-100": [0] }, { loop: "glow" }),
  who(196, 190, 0.8, { ...JACOB, mood: "joy", arms: ["down", "out"] }, standing),
  who(196, 190, 0.8, { ...JACOB, kneel: true, mood: "worried", arms: ["pray", "pray"] }, kneeling),
  who(228, 190, 0.84, { ...ESAU, mood: "joy", arms: ["out", "down"] }, { "0-30": [180], "44": [6, 0, 1, 1, 0], "48-100": [0, 0, 1, 1, -5] }, { loop: "hop", pace: 0.6 }),
]);

/* ---------- Joseph explains Pharaoh's dreams, Genesis 41:14-49 ---------- */
// Joseph, shaved and in fresh clothes, tells Pharaoh what God is showing him: seven fat cows, then
// seven thin ones; seven full heads of grain on one stalk, then seven dry ones. Seven good years,
// then seven hungry ones, so Joseph has the grain stored up.
const cow = (x, y, s, thin) => thin
  ? g(x, y, s, ox(0, 0, 1).replace('ry="14"', 'ry="7"').replaceAll("#a8744a", "#c4b59c") + `<path d="M-14 -23 l 0 9 M -7 -24 l 0 11 M 0 -24 l 0 11 M 7 -23 l 0 9" stroke="#8a7c64" stroke-width="1.4"/>`)
  : g(x, y, s, ox(0, 0, 1));
const cows = (y, thin) => Array.from({ length: 7 }, (_, i) => cow(54 + i * 25, y + (i % 2) * 3, 0.42, thin)).join("");
const stalk = (x, dry) => {
  const [stem, fill, edge] = dry ? ["#a08a62", "#c9b184", "#7a6642"] : ["#7f9a3e", "#f2c14a", "#a8782a"];
  const ear = ([dx, y, turn]) => `<g transform="translate(${x + dx} ${y}) rotate(${turn}) scale(${dry ? 0.7 : 1} ${dry ? 0.8 : 1})"><path d="M0 10 L 0 0" stroke="${stem}" stroke-width="2"/><path d="M0 -20 C 6 -14, 6 -4, 0 0 C -6 -4, -6 -14, 0 -20 Z" fill="${fill}" stroke="${edge}" stroke-width="1.2"/><path d="M-4 -12 L 0 -9 L 4 -12 M -4 -7 L 0 -4 L 4 -7" stroke="${edge}" stroke-width="1" fill="none"/></g>`;
  return `<path d="M${x} 84 L ${x} 40" stroke="${stem}" stroke-width="3"/>` + [[0, 38, 0], [-10, 46, -34], [10, 46, 34], [-15, 57, -48], [15, 57, 48], [-15, 69, -58], [15, 69, 58]].map(ear).join("");
};
const river = `<path d="M46 84 c 12 -5, 24 5, 36 0 c 12 -5, 24 5, 36 0 c 12 -5, 24 5, 36 0 c 12 -5, 24 5, 36 0 c 12 -5, 20 3, 34 0 L 214 92 L 58 92 Z" fill="#6fb6dc"/>`;
const pillar = (x) => sticker(`<g transform="translate(${x} 154)"><rect x="-11" y="-126" width="22" height="126" fill="#efdcb2" ${L}/><path d="M-11 -126 C -20 -136, -19 -146, -16 -150 L 16 -150 C 19 -146, 20 -136, 11 -126 Z" fill="#5a9a8a" ${L}/><path d="M-7 -127 L -12 -148 M 0 -127 L 0 -148 M 7 -127 L 12 -148" stroke="#e1b04a" stroke-width="1.6"/><path d="M-10 -112 l 20 0 M -10 -106 l 20 0 M -10 -24 l 20 0 M -10 -18 l 20 0" stroke="#c4623a" stroke-width="2.4"/></g>`);
const pharaohHead = `<path d="M-12.6 -82 C -18 -74, -21 -64, -20 -54 L -9 -56 C -11 -66, -12 -74, -12.6 -82 Z M 12.6 -82 C 18 -74, 21 -64, 20 -54 L 9 -56 C 11 -66, 12 -74, 12.6 -82 Z" fill="#e6bd4e" ${L2}/><path d="M-18 -70 l 7 -1 M -19.4 -62 l 9 -1 M 18 -70 l -7 -1 M 19.4 -62 l -9 -1" stroke="#3f6fa0" stroke-width="2.2"/><path d="M-13.4 -81 C -16 -101, 16 -101, 13.4 -81 C 8 -87, -8 -87, -13.4 -81 Z" fill="#e6bd4e" ${L}/><path d="M-8 -86.6 L -8.6 -94 M 0 -87 L 0 -96 M 8 -86.6 L 8.6 -94" stroke="#3f6fa0" stroke-width="2.2"/><path d="M-15 -63 Q 0 -52 15 -63 L 13 -56 Q 0 -45 -13 -56 Z" fill="#5a9a8a" ${L2}/>`;
const heap = (x, y, s) => g(x, y, s, `<path d="M-26 0 C -18 -20, -8 -28, 0 -28 C 8 -28, 18 -20, 26 0 Z" fill="#f2c14a" ${L}/><path d="M-12 -8 l 3 -3 M 0 -18 l 3 -3 M 8 -8 l 3 -3 M -4 -5 l 3 -3 M -6 -17 l 3 -3 M 15 -4 l 2 -3" stroke="#a8782a" stroke-width="1.6" stroke-linecap="round"/>`);
const shows = (from, to) => ({ [`0-${from}`]: [0, 6, 0], [`${from + 4}-${to}`]: [0, 0, 1], [`${to + 3}-100`]: [0, -3, 0] });
const dreams = () => story("dreams", 28, "Joseph stands before Pharaoh and explains his dreams. Seven fat cows and seven thin cows, seven full heads of grain and seven dry ones: God is showing Pharaoh what is coming, so Egypt can store up food.", [
  part(null, effects() + sky("mvday", "#f0c98a", "#f8e8c4") + wash("mv", `<rect x="-10" y="152" width="380" height="60" fill="#d9b679"/>`)),
  part([4, 0, 36, 160], pillar(22)), part([324, 0, 36, 160], pillar(342)),
  // The dream cloud
  part([20, 0, 236, 150], sticker(`<path d="M52 96 C 30 96, 26 74, 42 66 C 30 48, 50 32, 66 38 C 72 16, 104 10, 118 22 C 134 6, 164 8, 174 22 C 194 12, 218 22, 218 40 C 240 42, 244 66, 230 74 C 236 90, 218 98, 204 96 Z" fill="#fffdf6" ${L}/><circle cx="222" cy="108" r="6" fill="#fffdf6" ${L2}/><circle cx="234" cy="119" r="4" fill="#fffdf6" ${L2}/>`), { "0-9": [40, 30, 0, 0.6], "14-100": [0, 0, 1] }, { pivot: "90% 80%" }),
  part([40, 24, 200, 72], river + cows(58, false), { ...shows(14, 40) }, { rest: [0, 0, 1] }),
  part([40, 24, 200, 72], cows(82, true), { "0-26": [0, 6, 0], "31-40": [0, 0, 1], "43-100": [0, -3, 0] }, { rest: [0, 0, 1] }),
  part([40, 14, 200, 82], stalk(92, false), shows(43, 70), { loop: "sway", pace: 4 }),
  part([40, 14, 200, 82], stalk(174, true), shows(55, 70), { loop: "sway", pace: 4 }),
  part([40, 24, 200, 72], sticker(heap(84, 86, 1) + heap(136, 86, 1.25) + heap(188, 86, 1)), { "0-73": [0, 6, 0], "78-100": [0, 0, 1] }, { rest: [0, 0, 0] }),
  // Pharaoh on his throne, and Joseph
  part([220, 76, 120, 120], sticker(`<path d="M226 190 L 226 176 L 334 176 L 334 190 Z" fill="#c9a05a" ${L}/><path d="M250 178 L 250 84 L 310 84 L 310 178 Z" fill="#e1b04a" ${L}/><path d="M256 90 L 304 90 L 304 130 L 256 130 Z" fill="#3f7f92" ${L2}/>`)),
  part([240, 88, 80, 96], sticker(g(280, 180, 0.9, person({ robe: "#fbf5e6", hair: "#3a2a1f", sash: "#3f7f92", mood: "worried", arms: ["down", "down"] }) + pharaohHead)), { "0-70": [0, 0, 1], "74-100": [0, 0, 0] }),
  part([240, 88, 80, 96], sticker(g(280, 180, 0.9, person({ robe: "#fbf5e6", hair: "#3a2a1f", sash: "#3f7f92", mood: "joy", arms: ["out", "down"] }) + pharaohHead)), { "0-70": [0, 0, 0], "74-100": [0, 0, 1] }),
  who(150, 192, 0.8, { robe: "#fbf5e6", mantle: "#8fb8d6", hair: "#3a2a1f", sash: "#e1b04a", mood: "calm", arms: ["up", "out"] }, { "0": [-190], "9-100": [0] }, { loop: "step", pace: 1.4 }),
]);

/* ---------- Miriam's song, Exodus 15:1-21 ---------- */
// Safe on the far side of the sea, Moses and the people sing. Miriam takes her tambourine, and all
// the women go out after her with tambourines and dancing.
const tambourine = (x, y, s) => g(x, y, s, `<circle r="11" fill="#f6ead0" stroke="${INK}" stroke-width="6.4"/><circle r="11" fill="#f6ead0" stroke="#b5652a" stroke-width="3.8"/>${[0, 60, 120, 180, 240, 300].map((r) => `<circle cx="11" r="2.4" fill="#f2c45a" ${L2} transform="rotate(${r})"/>`).join("")}`);
const note = (x, y, n) => part([x - 6, y - 16, 18, 22], `<path d="M${x} ${y} L ${x} ${y - 12} L ${x + 8} ${y - 14} L ${x + 8} ${y - 2}" stroke="#7a4a8a" stroke-width="2" fill="none"/><ellipse cx="${x - 2.4}" cy="${y}" rx="3" ry="2.2" fill="#7a4a8a"/><ellipse cx="${x + 5.6}" cy="${y - 2}" rx="3" ry="2.2" fill="#7a4a8a"/>`, { [`0-${20 + n * 6}`]: [0, 8, 0], [`${25 + n * 6}`]: [2, 0, 1], [`${38 + n * 6}`]: [8, -20, 1], [`${44 + n * 6}-99`]: [10, -30, 0], "100": [10, -30, 0] }, { rest: [0, 0, n % 2 ? 1 : 0] });
const dancer = (x, y, s, look, i) => {
  const at = { "0-8": [260], [`${26 + i * 3}`]: [0], [`${40 + i}`]: [i % 2 ? 6 : -6, -3], [`${54 + i}`]: [i % 2 ? -6 : 6], [`${68 + i}`]: [i % 2 ? 6 : -6, -3], [`${82 + i}`]: [0], "100": [0] };
  return [who(x, y, s, { mood: "joy", arms: ["out", "up"], ...look }, at, { loop: "hop", pace: 0.7, wait: -i * 0.17 }), part([x + 24 * s - 11, y - 100 * s - 11, 22, 22], sticker(tambourine(x + 24 * s, y - 100 * s, 0.52)), at, { loop: "shake", wait: -i * 0.1 })];
};
const miriam = () => story("miriam", 20, "On the shore of the sea, Miriam takes her tambourine. The women follow her, playing and dancing, and all the people sing to the Lord.", [
  part(null, effects() + sky("mvday", "#a9d8f0", "#fbeccb") + sunW("mv", 300, 36, 15)),
  soft(80, 32, 1.1), soft(200, 24, 0.8),
  part(null, `<path d="M-10 96 C 90 92, 260 92, 370 96 L 370 170 L -10 170 Z" fill="#4f9fcb"/>`),
  part([-20, 92, 400, 50], [[0, 104], [54, 116], [120, 102], [170, 118], [232, 106], [290, 116], [340, 103]].map(([x, y]) => `<path d="M${x} ${y} c 8 -6, 18 -6, 24 0" stroke="#d8f0fb" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join(""), null, { loop: "wave" }),
  part(null, `<path d="M-10 134 C 60 124, 140 136, 210 128 C 270 122, 320 130, 370 126 L 370 210 L -10 210 Z" fill="#fdf6e4"/><path d="M-10 138 C 60 128, 140 140, 210 132 C 270 126, 320 134, 370 130 L 370 210 L -10 210 Z" fill="#e6cb92"/>`),
  // Moses and the people, singing
  part([4, 98, 136, 60], sticker([[20, "#7a6a9a", "#3a2a1f"], [44, "#5b8f6a", "#5a3a24"], [96, "#c08a3e", "#3a2a1f"], [120, "#5b7fb0", "#4a3224"]].map(([x, robe, hair], i) => small(x, 152 + (i % 2) * 2, 0.42, { robe, hair, beard: hair, sash: "#e8d6b0", mood: "joy", arms: ["up", "up"] })).join("") + small(70, 156, 0.48, { robe: "#b5473a", mantle: "#d9a774", hair: "#8a8078", beard: "#d8d2c6", sash: "#5a3a24", staff: "left", mood: "joy", arms: ["down", "up"] })), null, { loop: "hop", pace: 1.4 }),
  ...dancer(214, 163, 0.52, { robe: "#5fa88f", veil: "#a9d8c2", sash: "#e1b04a" }, 3),
  ...dancer(272, 164, 0.52, { robe: "#7f6cc8", veil: "#c9bdf0", sash: "#f2c45a" }, 4),
  ...dancer(332, 163, 0.52, { robe: "#d98a4a", veil: "#f6c99a", sash: "#5b8fb9" }, 5),
  ...dancer(240, 192, 0.64, { robe: "#c2607e", veil: "#f2b8c0", sash: "#f2c45a" }, 1),
  ...dancer(302, 193, 0.64, { robe: "#5b8fb9", veil: "#a9cbe6", sash: "#e1b04a" }, 2),
  ...dancer(172, 192, 0.78, { robe: "#b5524a", mantle: "#f2c45a", veil: "#f6d98a", sash: "#5b7fb0", brow: "#9a948c" }, 0),
  note(206, 92, 0), note(136, 84, 1), note(254, 78, 2), note(98, 78, 3), note(170, 70, 4), note(290, 84, 5),
]);

/* ---------- Across the Jordan, Joshua 3:14-17 ---------- */
// The river is full to its banks. When the feet of the priests carrying the ark touch the water,
// it stops, and piles up far upstream. The priests stand in the middle on dry ground while all the
// people cross, a good way off from the ark. For travel the ark was under a blue cloth (Numbers 4:6).
const PRIEST = { robe: "#fbf8ee", sash: "#5b7fb0", cloth: "#fbf8ee", band: "#c79a3e", mood: "calm" };
const carried = sticker([[-34, -4], [30, -4]].map(([x, y], i) => small(x, y, 0.42, { ...PRIEST, beard: i ? "#3a2a1f" : "#6b4528", arms: ["down", "up"] })).join("")
  + `<path d="M-46 -34 L 46 -34" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-46 -34 L 46 -34" stroke="#d9a441" stroke-width="2.8" stroke-linecap="round"/><path d="M-17 -20 L -17 -42 C -17 -47, 17 -47, 17 -42 L 17 -20 Z" fill="#3f6fb5" ${L}/><path d="M-17 -24 C -10 -20, -4 -27, 3 -23 C 8 -20, 13 -25, 17 -23" stroke="#e1b04a" stroke-width="2" fill="none"/><path d="M-8 -44 L -9 -28 M 7 -44 L 9 -28" stroke="#2f5590" stroke-width="1.4"/>`
  + [[-42, 2], [38, 2]].map(([x, y], i) => small(x, y, 0.44, { ...PRIEST, beard: i ? "#8a8078" : "#3a2a1f", arms: ["down", "up"] })).join(""));
const crossers = (n, people, extra = "") => part([-84, 138, 84, 62], sticker(people.map(([x, look]) => small(x, 192, 0.5, { mood: "joy", arms: ["down", "out"], sash: "#e1b04a", ...look })).join("") + extra), { [`0-${42 + n * 11}`]: [-6], [`${72 + n * 11}`]: [450], "100": [450] }, { loop: "step", ease: "linear", rest: [[330, 200, 90][n]] });
const jordan = () => story("jordan", 24, "Priests carry the ark of the covenant to the full river. When their feet touch the water, it stops flowing. They stand in the middle, and all the people cross on dry ground.", [
  part(null, effects() + sky("mvday", "#a9d6ec", "#f6ecd0") + sunW("mv", 44, 32, 13)),
  soft(120, 30, 1), soft(230, 22, 0.8),
  part(null, hills("mv", "#c3bf92", "#d8c48a") + ground("#d8c48a", 118)),
  // Jericho, with its wall
  part([276, 74, 84, 48], sticker(`<path d="M284 118 L 284 98 L 290 98 L 290 94 L 297 94 L 297 98 L 304 98 L 304 90 L 314 90 L 314 98 L 322 98 L 322 94 L 330 94 L 330 98 L 340 98 L 340 90 L 350 90 L 350 118 Z" fill="#cbb184" ${L}/><rect x="312" y="104" width="10" height="14" rx="4" fill="#6b5236" ${L2}/>`)),
  // The dry riverbed, with the river over it until the priests step in
  part(null, `<path d="M168 112 L 196 112 C 206 140, 236 170, 268 204 L 92 204 C 126 170, 158 140, 168 112 Z" fill="#e6d3a2" stroke="#b99f6a" stroke-width="1.6"/>` + [[150, 176], [190, 150], [214, 182], [168, 196], [182, 130]].map(([x, y]) => rocks(x, y, 0.36)).join("")),
  part([90, 108, 180, 100], `<defs><clipPath id="mvbed"><path d="M168 112 L 196 112 C 206 140, 236 170, 268 204 L 92 204 C 126 170, 158 140, 168 112 Z"/></clipPath></defs><path d="M168 112 L 196 112 C 206 140, 236 170, 268 204 L 92 204 C 126 170, 158 140, 168 112 Z" fill="#4f9fcb"/>`, { "0-24": [0, 0, 1], "38-99": [0, 40, 0], "100": [0, 40, 0] }),
  part([90, 108, 180, 100], [[180, 124, 5], [172, 140, 8], [192, 150, 8], [158, 166, 11], [196, 172, 11], [140, 188, 13], [214, 192, 13], [178, 186, 12]].map(([x, y, w]) => `<path d="M${x - w} ${y} c ${w * 0.6} -5, ${w * 1.3} -5, ${w * 2} 0" stroke="#d8f0fb" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join(""), { "0-24": [0, 0, 1], "34-99": [0, 30, 0], "100": [0, 30, 0] }, { loop: "flow" }),
  // The water, standing in a heap far away
  part([144, 74, 76, 44], sticker(`<path d="M152 114 C 150 100, 154 90, 162 92 C 164 82, 174 80, 178 88 C 184 78, 194 80, 196 88 C 204 84, 214 92, 212 114 Z" fill="#4f9fcb" ${L2}/><path d="M160 104 c 1 -6, 5 -8, 10 -6 M 176 100 c 1 -6, 6 -8, 11 -6 M 194 104 c 1 -6, 5 -8, 10 -6" stroke="#e6f5fc" stroke-width="1.8" fill="none" stroke-linecap="round"/>`), { "0-24": [0, 0, 1, 0.05], "42-100": [0, 0, 1, 1] }, { pivot: "50% 96%" }),
  ...[[16, 126], [344, 134]].map(([x, y]) => part([x - 14, y - 34, 32, 40], reeds(x, y, 0.7), null, { loop: "sway" })),
  // The priests come to the edge, the water stops, and they go to the middle
  part([126, 108, 112, 64], g(182, 162, 1, carried), { "0": [-190], "20-32": [-62], "42-100": [0] }, { loop: "step", pace: 1.2 }),
  crossers(0, [[-66, { robe: "#5b8f6a", cloth: "#efe6d2", beard: "#3a2a1f", staff: "left" }], [-40, { robe: "#c2607e", veil: "#f6dcd6" }], [-18, { robe: "#e1b04a", hair: "#3a2a1f", sash: "#5a3a24" }]]),
  crossers(1, [[-62, { robe: "#7f6cc8", veil: "#e6dffa" }], [-36, { robe: "#a8622e", hair: "#5a3a24", beard: "#5a3a24" }]], g(-14, 194, 0.8, goat(0, 0, 0.7))),
  crossers(2, [[-64, { robe: "#3f7f92", cloth: "#e8d6b0", beard: "#d8d2c6" }], [-38, { robe: "#d98a4a", veil: "#fbe3c8" }]], g(-14, 186, 0.46, flip(sheep()))),
]);

export const OLD_TESTAMENT = {
  isaacborn: { caption: "Sarah laughs for joy when Isaac is born", draw: isaac },
  rebekah: { caption: "Rebekah gives water at the well", draw: rebekah },
  brothers: { caption: "Esau runs to hug his brother Jacob", draw: brothers },
  dreams: { caption: "Joseph explains Pharaoh's dreams", draw: dreams },
  miriam: { caption: "Miriam and the women sing and dance", draw: miriam },
  jordan: { caption: "Israel crosses the Jordan on dry ground", draw: jordan },
};
