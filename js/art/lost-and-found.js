// The lost sheep, the lost coin and the lost son (Luke 15).
import { seenFrom } from "./baby-moses.js";
import { backdrop, changes, paint, put, someone, storybook } from "./picture-book.js";
import { fromTo, timeline, walking } from "./real-motion.js";
import { shaded, shine, starlight } from "./scenery.js";
import { silver } from "./zacchaeus.js";

const LEFT = { flip: true };
const air = { shade: false };
const FATHER = "father_red";
const table = put("feast_table", 180, 207, 270, { ...air, loop: "" });
const seated = (name, x, options) => put(name, x, 178, 108, { ...air, loop: "breathe", ...options });

/* ---------- The sheep ---------- */
const FLOCK = [[204, 126, 30], [238, 120, 28], [272, 128, 31], [308, 122, 29], [338, 134, 32], [188, 148, 38], [226, 146, 38], [264, 152, 40], [302, 148, 39], [336, 160, 42], [170, 176, 48], [214, 174, 48], [258, 180, 50], [302, 178, 50], [342, 190, 52]];
const flock = (options) => FLOCK.map(([x, y, size], i) => put("lamb", x, y, size, { wait: (i * 1.7) % 5, flip: i % 3 === 1, ...options }));
const LOOK = 12;
const looking = () => [
  backdrop("hill_country_olive_fig_trees"),
  walking(LOOK, [put("young_man_troubled", -30, 186, 108)], [[0.3, -30, 186, 1], [3.4, 112, 190, 1], [4.8, 112, 190, 1], [8.4, 216, 176, 0.86]], { step: 0.5, held: [246, -10, 1, 0.86] }),
  // The lost one, behind a rock at the far side
  put("lamb", 318, 152, 40, { ...LEFT, loop: "breathe" }),
  paint(shaded(["#e8d3b4", "#c3a47c", "#8e7050"], (rock) => `<path d="M288 172 C 286 152, 302 146, 316 148 C 330 140, 352 150, 354 172 Z" fill="${rock}" stroke="#5f4630" stroke-width="1.8" stroke-linejoin="round"/><path d="M304 158 l 10 4 M330 154 l 8 6" stroke="#8e7050" stroke-width="1.4" stroke-linecap="round"/>`)),
];

/* ---------- The coin ---------- */
const coin = (x, y, s, flat = 1) => `<g transform="translate(${x} ${y}) scale(1 ${flat})">${silver(s)}</g>`;
const ROLL = 12;
const TEN = Array.from({ length: 10 }, (_, i) => [130 + (i % 5) * 26, 127 + Math.floor(i / 5) * 13]);
const [LX, LY] = TEN[9];
const rollsAway = () => [
  backdrop("home_night"),
  // Her smile goes when the coin does.
  someone("young_woman_joyful_plum", 60, { size: 116, held: [0, 0, 0], at: { "0-54": [0, 0, 1], "54.1-100": [0, 0, 0] } }),
  someone("young_woman_worried_plum", 60, { size: 116, held: [0, 0, 1], at: { "0-54": [0, 0, 0], "54.1-100": [0, 0, 1] } }),
  paint(`<path d="M104 146 H 266 V 160 H 104 Z" fill="#a86d3c" stroke="#4f3216" stroke-width="2"/><path d="M116 160 V 192 M254 160 V 192" stroke="#7a4c28" stroke-width="8"/><path d="M104 118 H 266 V 148 H 104 Z" fill="#c98d55" stroke="#4f3216" stroke-width="2"/>`),
  ...TEN.slice(0, 9).map(([x, y], i) => paint(coin(x, y, 0.95, 0.6), { around: [x, y], at: timeline(ROLL)([0, 0.4 + i * 0.3, 0.7 + i * 0.3, ROLL], (t) => [0, 0, t > 0.6 + i * 0.3 ? 1 : 0, 1]) })),
  paint(coin(LX, LY, 0.95), {
    pace: "linear",
    around: [LX, LY],
    held: [58, 47, 1, 1, 340],
    at: timeline(ROLL)([0, 3.1, 3.4, ...fromTo(5, 6, 5), ...fromTo(6.05, 6.5, 5), ...fromTo(6.6, 8.4, 8), ROLL], (t) => {
      if (t < 3.3) return [0, 0, 0, 1, 0];
      if (t <= 5) return [0, 0, 1, 1, 0];
      if (t <= 6) return [40 * (t - 5), 0, 1, 1, 200 * (t - 5)];
      if (t <= 6.5) return [40 + 24 * (t - 6), 43 * ((t - 6) / 0.5) ** 2, 1, 1, 200 + 160 * (t - 6)];
      const s = Math.min(1, (t - 6.5) / 1.9);
      return [52 + 78 * (1 - (1 - s) ** 2), 43 + 5 * s, s === 1 ? 0 : 1, 1, 280 + 420 * (1 - (1 - s) ** 2)];
    }),
  }),
  paint(shaded(["#d98f5c", "#b4663a", "#7c4122"], (clay) => `<path d="M318 196 C 306 182, 306 160, 322 152 L 322 144 H 346 L 346 152 C 362 160, 362 182, 350 196 Z" fill="${clay}" stroke="#4f2a14" stroke-width="2" stroke-linejoin="round"/>`)),
];
const SWEEP = 12;
const broom = shaded(["#f0d28e", "#cf9f52", "#94682c"], (straw) => `<path d="M0 -92 L 0 -26" stroke="#4f3216" stroke-width="5.4" stroke-linecap="round"/><path d="M0 -92 L 0 -26" stroke="#a8743f" stroke-width="3.2" stroke-linecap="round"/><path d="M-6 -28 H 6 L 15 0 C 6 4, -6 4, -15 0 Z" fill="${straw}" stroke="#5b3a1e" stroke-width="1.6" stroke-linejoin="round"/><path d="M-3 -24 L -7 -1 M1 -24 L 1 1 M4 -24 L 9 -1 M-7 -20 H 7" stroke="#94682c" stroke-width="1.2"/>`);
const sweeps = () => [
  backdrop("home_night"),
  paint(shine(92, 122, 110, "#ffdf9a", 0.75), { loop: "flicker" }),
  put("oil_lamp", 84, 150, 40, { ...air, loop: "" }),
  paint(`<path d="M52 150 H 122 V 158 H 52 Z" fill="#b87b45" stroke="#4f3216" stroke-width="2"/><path d="M62 158 V 190 M112 158 V 190" stroke="#7a4c28" stroke-width="7"/>`),
  walking(SWEEP, [put("young_woman_worried_plum", 164, 190, 114)], [[1, 164, 190], [4.4, 200, 190], [5.4, 200, 190], [9, 236, 190]], { step: 0.7, hop: 1.4, held: [72, 0] }),
  paint(`<g transform="translate(200 192)">${broom}</g>`, {
    around: [200, 104],
    held: [72, 0],
    at: timeline(SWEEP)(fromTo(0, SWEEP, 48), (t) => [t < 1 ? 0 : t < 4.4 ? ((t - 1) / 3.4) * 36 : t < 5.4 ? 36 : t < 9 ? 36 + ((t - 5.4) / 3.6) * 36 : 72, 0, 1, 1, 13 * Math.sin(t * 4.2)]),
  }),
  ...[[238, 1.6], [272, 4], [300, 6.6]].map(([x, start]) => paint(shine(x, 188, 15, "#d9c49c", 0.8), { around: [x, 188], held: [0, 0, 0], at: timeline(SWEEP)([0, start, start + 0.4, start + 1.6, SWEEP], (t) => [t > start ? 10 : 0, t > start + 0.3 ? -8 : 0, Math.abs(t - start - 0.4) < 0.01 ? 0.9 : 0, t > start ? 1.5 : 0.6]) })),
];
const found = () => [
  backdrop("home_night"),
  paint(shine(128, 128, 46, "#fff3c4", 0.95), { loop: "glow" }),
  someone("young_woman_joyful_plum", 104, { size: 122 }),
  paint(coin(128, 132, 1.05), { loop: "breathe" }),
  someone("old_woman_standing", 206, { size: 108, ...LEFT }),
  someone("young_woman_joyful_gold", 264, { size: 106, ...LEFT }),
  someone("girl_joyful", 322, { size: 82, ...LEFT }),
];

/* ---------- The son ---------- */
const SHARE = 11;
const asksForHis = () => [
  backdrop("home_room"),
  someone("man_green", 52, { size: 108 }),
  ...changes(FATHER, `${FATHER}_sad`, 146, 30, { size: 118 }),
  put("silver_coins", 214, 192, 54, { ...air, loop: "", held: [30, 0, 1], at: timeline(SHARE)([0, 3.4, 5, SHARE], (t) => [t < 4 ? 0 : 30, 0, 1]) }),
  someone("young_man_standing_blue", 302, { size: 104, ...LEFT }),
];
const GO = 12;
const farAway = () => [
  backdrop("hills_road"),
  someone(`${FATHER}_sad`, 60, { size: 104, y: 192 }),
  walking(GO, [put("young_man_standing_blue", 112, 192, 100, { loop: "" }), paint(shaded(["#c98d55", "#9a6232", "#64391a"], (hide) => `<path d="M88 158 C 80 158, 76 176, 84 180 H 102 C 110 176, 106 158, 98 158 Z" fill="${hide}" stroke="#3f2411" stroke-width="1.6"/><path d="M88 159 h 10" stroke="#e6c48c" stroke-width="2.4"/>`))], [[0.5, 112, 192, 1], [9.5, 214, 108, 0.24]], { step: 0.5, held: [76, -50, 1, 0.5] }),
];
// He hands his coins around the table, one after another, and his pile of money is gone.
const WASTE = 12;
const wastesIt = () => [
  seenFrom([180, 100, 1], [180, 116, 1.26], [
    backdrop("home_night"),
    paint(shine(180, 90, 150, "#ffcf7a", 0.6), { loop: "ember" }),
    seated("youth_rust", 76),
    seated("young_man_standing_blue", 176, { size: 104 }),
    seated("young_woman_joyful_blue", 276, LEFT),
    table,
    ...Array.from({ length: 7 }, (_, i) => {
      const [x, y, start] = [166 + (i % 4) * 9, 150 + (i % 2) * 4, 1 + i * 1.25];
      const to = i % 2 ? 78 : -72;
      return paint(coin(x, y, 0.85, 0.6), {
        around: [x, y],
        held: [0, 0, i < 2 ? 1 : 0],
        at: timeline(WASTE)([0, start, start + 0.9, start + 1.2, WASTE], (t) => [t > start ? to : 0, 0, t > start + 1 ? 0 : 1]),
      });
    }),
  ]),
];
const pigs = () => [
  backdrop("desert_dusk"),
  put("pig_adult", 62, 176, 80),
  put("pig_adult", 304, 180, 86, { ...LEFT, wait: 2 }),
  put("young_man_ragged", 182, 184, 112, { loop: "breathe" }),
  paint(`<path d="M112 184 H 250 L 242 199 H 120 Z" fill="#9a6232" stroke="#3f2411" stroke-width="2" stroke-linejoin="round"/><path d="M118 186 q 8 -8 16 0 q 8 -9 17 0 q 8 -8 16 0 q 9 -9 17 0 q 8 -8 16 0 q 9 -9 17 0 q 8 -7 15 0" fill="#7d5a2a" stroke="#4b3214" stroke-width="1.4"/>`),
  put("piglet", 96, 199, 52, { wait: 1 }),
  put("piglet", 268, 199, 50, { ...LEFT, wait: 3 }),
];
// Home, in his thoughts: a cloud with bread enough for everyone.
const thinks = () => [
  backdrop("desert_night"),
  paint(starlight(24, 70), { loop: "glow" }),
  someone("young_man_ragged", 84, { size: 116 }),
  paint(`<g fill="#fffaf0" stroke="#8a7a66" stroke-width="1.6"><circle cx="128" cy="92" r="4"/><circle cx="142" cy="80" r="7"/><path d="M172 98 C 150 100, 148 72, 168 68 C 164 42, 196 34, 210 46 C 222 26, 262 26, 272 44 C 296 32, 322 48, 314 68 C 334 76, 330 102, 308 100 C 300 116, 270 116, 260 106 C 246 120, 214 118, 206 106 C 196 114, 178 110, 172 98 Z"/></g>`, { loop: "breathe" }),
  put("bread_basket", 206, 98, 40, { ...air, loop: "" }),
  put(FATHER, 262, 102, 58, { ...air, loop: "" }),
];
const HOME = 13;
const runsToHim = () => [
  backdrop("hills_road"),
  walking(HOME, [put("young_man_ragged", 216, 108, 30, { ...LEFT, loop: "" })], [[0.4, 216, 108, 1], [7.4, 222, 188, 3.4]], { step: 0.62, hop: 1.4, held: [4, 40, 1, 2.3] }),
  walking(HOME, [put(FATHER, 52, 192, 114, { loop: "" })], [[2.6, 52, 192], [7.4, 146, 192]], { step: 0.26, hop: 6, held: [40, 0] }),
];
const ROBE = 11;
const folded = shaded(["#2f9a7a", "#1f7a60", "#145443"], (cloth) => `<path d="M282 146 q 18 -7 36 0 l 2 13 q -20 7 -40 0 Z" fill="${cloth}" stroke="#0e3a2e" stroke-width="1.6" stroke-linejoin="round"/><path d="M284 152 q 16 -5 33 0" stroke="#e3b84a" stroke-width="2.6" fill="none"/>`);
const robe = () => [
  seenFrom([180, 100, 1.02], [176, 116, 1.3], [
    backdrop("flat_roof_home"),
    someone(FATHER, 110, { size: 118 }),
    walking(ROBE, [put("man_blue", 306, 192, 106, { ...LEFT, loop: "" }), paint(folded, { held: [0, 0, 0], at: { "0-52": [0, 0, 1], "58-100": [0, 0, 0] } })], [[0.8, 306, 192], [4.4, 262, 192]], { step: 0.5, held: [-44, 0] }),
    someone("young_man_ragged", 194, { size: 106, y: 196, held: [0, 0, 0], at: { "0-52": [0, 0, 1], "62-100": [0, 0, 0] } }),
    someone("young_man_robe", 194, { size: 106, y: 196, ...air, held: [0, 0, 1], at: { "0-50": [0, 0, 0], "60-100": [0, 0, 1] } }),
  ]),
];

export const prodigal = (chapter) =>
  storybook(chapter, "prodigal", "A son leaves home and wastes all his money. He is hungry, alone and sorry, and he starts home. His father sees him far away, runs to him and hugs him, and the family celebrates.", [
    { from: 1, words: "All kinds of people come to listen to Jesus. Some leaders grumble. “This man welcomes sinners and eats with them,” they say. So Jesus tells them three stories.", seconds: 10, parts: [seenFrom([130, 104, 1.2], [196, 100, 1.02], [
      backdrop("ancient_city_street"), someone("zechariah_priest_neutral", 326, { size: 78, y: 158, ...LEFT }), someone("elder_red_sad", 284, { size: 80, y: 160, ...LEFT }),
      someone("jesus", 100, { size: 118 }), someone("young_woman_standing_gold", 236, { size: 100, y: 184, ...LEFT }), someone("zacchaeus_joyful", 184, { size: 92, y: 197, ...LEFT }),
    ])] },
    { from: 4, words: "A shepherd has a hundred sheep. But one of them is lost! He leaves the ninety-nine in the pasture and goes to look for the one.", seconds: 11, parts: [backdrop("green_pasture"), ...flock(), someone("young_man_troubled", 84, { size: 116 })] },
    { from: 4, words: "He looks and looks, until he finds it. Can you see it?", seconds: LOOK, parts: looking() },
    { from: 5, words: "There it is! He is so glad. He puts it on his shoulders and carries it home.", seconds: 11, parts: [seenFrom([224, 76, 1.8], [186, 100, 1], [backdrop("lost_sheep")])] },
    { from: 6, words: "“Rejoice with me,” he tells his friends, “for I have found my lost sheep!”", seconds: 10, parts: [seenFrom([120, 110, 1.3], [180, 100, 1.02], [
      backdrop("flat_roof_home"), someone("young_man_standing", 92, { size: 114 }), put("lamb", 146, 196, 50), someone("youth_rust", 268, { size: 104, y: 180, ...LEFT }), someone("young_woman_joyful_gold", 218, { size: 102, y: 184, ...LEFT }), someone("old_man_joyful", 312, { size: 106, y: 197, ...LEFT }),
    ])] },
    { from: 7, words: "Jesus says there is joy like that in heaven when one person who has done wrong turns back to God.", seconds: 11, parts: [seenFrom([180, 100, 1], [180, 104, 1.3], [backdrop("hills_dusk"), paint(shine(180, 70, 130, "#fff0c0", 0.8), { loop: "glow" }), someone("jesus", 180, { size: 126 })])] },
    { from: 8, words: "A woman has ten silver coins. Oh no! One rolls away, and now it is lost.", seconds: ROLL, parts: rollsAway() },
    { from: 8, words: "She lights a lamp. She sweeps the whole house, and she looks carefully everywhere.", seconds: SWEEP, parts: sweeps() },
    { from: 9, words: "She finds it! “Rejoice with me,” she tells her friends, “for I have found my lost coin.”", seconds: 10, parts: found() },
    { from: 11, words: "Then Jesus tells about a man who had two sons. The younger one asks for his share of all that his father owns. So the father divides it between them.", seconds: SHARE, parts: asksForHis() },
    { from: 13, words: "The younger son packs up everything he has, and he goes far, far away.", seconds: GO, parts: farAway() },
    { from: 13, words: "There he wastes his money. He spends it, and spends it, until it is all gone.", seconds: WASTE, parts: wastesIt() },
    { from: 14, words: "Now he has nothing. He gets a job feeding pigs. He is so hungry that even the pigs’ food looks good to him, but no one gives him anything.", seconds: 10, parts: pigs() },
    { from: 17, words: "Then he thinks about home. Even his father’s servants have plenty of food! He will go back and say that he is sorry.", seconds: 11, parts: thinks() },
    { from: 20, words: "So he gets up and goes home. While he is still far away, his father sees him, and he runs to his son!", seconds: HOME, parts: runsToHim() },
    { from: 20, words: "He hugs him and kisses him.", seconds: 11, parts: [seenFrom([186, 100, 1], [172, 92, 1.3], [backdrop("prodigal_son_returning")])] },
    { from: 21, words: "“Father, I have sinned against heaven and against you,” says the son. “I am no longer worthy to be called your son.”", seconds: 10, parts: [seenFrom([172, 92, 1.3], [146, 84, 2.1], [backdrop("prodigal_son_returning")])] },
    { from: 22, words: "But his father says to the servants, “Quick! Bring the best robe and put it on him. Put a ring on his finger and sandals on his feet.”", seconds: 11, parts: robe() },
    { from: 23, words: "They have a feast! “For this son of mine was dead and is alive again! He was lost and is found!” says his father.", seconds: 10, parts: [backdrop("home_room"), seated("man_blue", 80), seated(FATHER, 146), seated("young_man_robe", 214, { size: 104 }), seated("young_woman_joyful_plum", 278, LEFT), table] },
    { from: 25, words: "The older son is out in the field. He comes near the house and hears music and dancing. He asks a servant what is going on.", seconds: 10, parts: [seenFrom([180, 100, 1], [180, 114, 1.24], [backdrop("wheat_field_gold"), someone("man_green", 122, { size: 114 }), someone("man_blue", 236, { size: 108, ...LEFT })])] },
    { from: 28, words: "He is angry, and he will not go in. So his father comes outside and pleads with him.", seconds: 10, parts: [seenFrom([180, 100, 1], [200, 112, 1.26], [backdrop("flat_roof_home"), someone(`${FATHER}_sad`, 150, { size: 118 }), someone("man_green_angry", 262, { size: 112, ...LEFT, mood: "blush" })])] },
    { from: 31, words: "“Son, you are always with me,” his father says, “and all that is mine is yours.” But they had to celebrate, for his brother “was lost and is found.”", seconds: 11, parts: [backdrop("flat_roof_home"), paint(shine(200, 110, 110, "#fff0c0", 0.6), { loop: "glow" }), someone(FATHER, 152, { size: 118 }), someone("man_green", 244, { size: 112, ...LEFT })] },
  ]);
