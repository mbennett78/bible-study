// Gideon (Judges 6 and 7): the angel under the oak, the wet and the dry wool, three hundred men at the
// water, and the night the jars break.
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, MOMENT, onFoot, puff, shaking, timeline, walking } from "./real-motion.js";
import { altar, dreamCloud, flames, shaded, shine, starlight, tent } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const INK = "#4a2c18";
const OAK = "hill_country_olive_fig_trees";
// Comes into view at `from`, and goes again at `to`.
const seen = (seconds, from, to = seconds + 1) => ({
  held: [0, 0, to > seconds ? 1 : 0],
  at: timeline(seconds)([0, from - 0.3, from + 0.3, to - 0.3, to + 0.3, seconds].filter((t, i, all) => t >= 0 && t <= seconds && all.indexOf(t) === i), (t) => [0, 0, t >= from + 0.2 && t <= to - 0.2 ? 1 : 0]),
});

/* ---------- Under the oak ---------- */
const BEATS = 11;
const beatsWheat = () => at(OAK,
  paint(`<path d="M78 196 C 82 184, 176 184, 182 196 C 176 206, 82 206, 78 196 Z" fill="#b9aa95" stroke="${INK}" stroke-width="1.8"/><path d="M90 196 C 96 188, 164 188, 170 196 C 164 202, 96 202, 90 196 Z" fill="#8d7c67"/>`),
  put("wheat_and_barley", 130, 199, 48, still),
  someone("gideon", 62, { size: 114 }),
  paint(`<path d="M0 0 L 58 8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M0 0 L 58 8" stroke="#9a6b3c" stroke-width="3.6" stroke-linecap="round"/>`, { around: [0, 0], pace: "linear", held: [82, 152, 1, 1, 12], at: timeline(BEATS)(fromTo(0, BEATS, 44), (t) => [82, 152, 1, 1, 20 * Math.cos(t * 3.4) - 8]) }),
  put("angel_standing", 290, 194, 126, { ...LEFT, loop: "breathe", ...seen(BEATS, 4.5) }),
  paint(shine(290, 120, 90, "#fff3c4", 0.8), seen(BEATS, 4.5)),
);
const FIRE = 12;
const ROCK = `<path d="M150 194 C 146 178, 158 168, 176 169 C 196 164, 224 168, 226 182 C 230 194, 222 198, 188 198 C 164 199, 152 199, 150 194 Z" fill="#b7a78f" stroke="${INK}" stroke-width="2"/><path d="M164 176 C 176 172, 196 171, 208 174 M170 188 q 12 -4 22 0" stroke="#e0d5c2" stroke-width="2" fill="none" stroke-linecap="round"/>`;
const FOOD = `<ellipse cx="176" cy="169" rx="13" ry="5.5" fill="#d9a35c" stroke="${INK}" stroke-width="1.5"/><ellipse cx="199" cy="168" rx="12" ry="5.5" fill="#a9623c" stroke="${INK}" stroke-width="1.5"/>`;
const fireFromRock = () => at(OAK,
  someone("gideon_worried", 72, { size: 114 }), paint(ROCK),
  paint(FOOD, { held: [0, 0, 0], at: timeline(FIRE)([0, 4.4, 5.6, FIRE], (t) => [0, 0, t < 5 ? 1 : 0]) }),
  paint(shine(188, 130, 110, "#ffd27a", 0.9), seen(FIRE, 3.4, 9)),
  paint(flames(188, 172, 1.15), { loop: "flicker", ...seen(FIRE, 3.4, 9) }),
  put("angel_standing", 286, 194, 126, { ...LEFT, loop: "breathe", held: [0, 0, 1], at: timeline(FIRE)([0, 8, 9.4, FIRE], (t) => [0, 0, t < 9 ? 1 : 0]) }),
  paint(`<path d="M262 118 L 212 164" stroke="${INK}" stroke-width="5.4" stroke-linecap="round"/><path d="M262 118 L 212 164" stroke="#a87443" stroke-width="3.2" stroke-linecap="round"/>`, { around: [262, 118], held: [0, 0, 1], at: timeline(FIRE)([0, 1, 2.6, 4, 5.4, 8, 9.4, FIRE], (t) => [0, 0, t < 9 ? 1 : 0, 1, t > 2 && t < 5 ? 0 : 34]) }),
);
const FALLS = 12;
const pullsDown = () => [together([
  backdrop("hills_night"),
  paint(starlight(), { loop: "twinkle" }),
  together([paint(altar(214, 184, 1))], { around: [250, 184], held: [0, 0, 0], at: timeline(FALLS)([0, 3, 3.6, 4.2, 4.9, 5.3, FALLS], (t) => [0, 0, t < 5 ? 1 : 0, 1, t < 3.3 ? 0 : t < 4 ? 5 : t < 4.6 ? 2 : 16]) }),
  ...[[196, 197, 62, false], [244, 194, 70, true], [220, 186, 54, false]].map(([x, y, size, flip]) => put("stones", x, y, size, { ...still, flip, ...seen(FALLS, 5.1) })),
  ...[[180, 192], [204, 188], [226, 190], [250, 188], [272, 193]].map(([x, y], i) => puff(FALLS, [[x, y, 6], [x + 8, y + 2, 5], [x - 7, y + 1, 4.5]], [x, y], [(i - 2) * 9, -12 - (i % 2) * 8], 1.7, 4.8 + (i % 3) * 0.1, 2.2)),
  paint(`<path d="M116 152 Q 150 160 182 148" stroke="${INK}" stroke-width="3.4" fill="none"/><path d="M116 152 Q 150 160 182 148" stroke="#c9a066" stroke-width="1.8" fill="none"/>`, { held: [0, 0, 0], at: timeline(FALLS)([0, 4.4, 4.9, FALLS], (t) => [0, 0, t < 4.8 ? 1 : 0]) }),
  someone("youth_rust", 40, { size: 92 }), someone("gideon", 92, { size: 114 }),
], shaking(FALLS, 4.9, 2.5))];

/* ---------- The wool ---------- */
const WOOL = shaded(["#fffaf0", "#e2d2b4"], (fill) => `<path d="M-32 0 q -11 -13 7 -16 q 3 -12 17 -8 q 11 -11 23 0 q 16 -6 19 8 q 17 1 9 15 q -5 9 -19 5 q -13 8 -27 1 q -20 6 -29 -5 Z" fill="${fill}" stroke="#5b3a1e" stroke-width="1.8" stroke-linejoin="round"/><path d="M-22 -5 q 4 -5 8 0 q -3 4 -6 1 M-6 -14 q 5 -4 8 1 q -4 4 -6 0 M10 -6 q 4 -5 8 0 q -3 4 -6 1 M-8 -1 q 4 -4 7 0 M26 -8 q 4 -4 7 0" stroke="#bfa67c" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
const wool = (x, y) => paint(`<g transform="translate(${x} ${y})">${WOOL}</g>`);
const drop = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -5 C 3 -1, 4 1, 4 3 A 4 4 0 1 1 -4 3 C -4 1, -3 -1, 0 -5 Z" fill="#a5dcf2" stroke="#4a90ad" stroke-width="1"/>`;
const wet = (list) => paint(list.map(([x, y]) => drop(x, y, 0.8)).join(""), { loop: "twinkle" });
const SQUEEZE = 11;
const wetWool = () => at("desert_road_dawn",
  someone("gideon", 112, { size: 118 }),
  paint(`<path d="M140 180 H 196 C 194 196, 182 200, 168 200 C 154 200, 142 196, 140 180 Z" fill="#b9753f" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><ellipse cx="168" cy="180" rx="28" ry="6" fill="#8ccbe0" stroke="${INK}" stroke-width="1.8"/>`),
  paint(`<g transform="translate(164 154) scale(.86)">${WOOL}</g>`, { around: [164, 146], pace: "linear", held: [0, 0], at: timeline(SQUEEZE)(fromTo(0, SQUEEZE, 33), (t) => [0, 0, 1, 1, 4 * Math.sin(t * 3)]) }),
  ...[[154, 0.6], [168, 1.3], [178, 2], [160, 3.1], [172, 3.9], [156, 4.8], [176, 5.6], [165, 6.5]].map(([x, start]) => paint(drop(x, 160), { pace: "linear", held: [0, 0, 0], at: timeline(SQUEEZE)([0, start - MOMENT, start, start + 0.4, start + 0.4 + MOMENT, SQUEEZE], (t) => [0, t <= start ? 0 : 20, t < start || t > start + 0.41 ? 0 : 1]) })),
);
const dryWool = () => at("desert_road_dawn",
  wet([[30, 178], [60, 190], [152, 176], [172, 194], [262, 178], [286, 192], [316, 176], [340, 190], [136, 192], [238, 194], [14, 192], [330, 160], [250, 162], [160, 160]]),
  someone("gideon", 100, { size: 118 }), wool(208, 188),
);

/* ---------- Three hundred men ---------- */
const HOME = 12;
const manyGoHome = () => at("wilderness_desert_road",
  walking(HOME, [["man_blue", 196, 100], ["young_man_troubled", 240, 96], ["servant_male_jug", 284, 94], ["young_man_standing_gold", 328, 92]].map(([name, x, size]) => put(name, x, 194, size, still)), [[2, 0, 194], [10.6, 230, 194]], { step: 0.5, hop: 1.8, inside: true, held: [0, 0] }),
  someone("gideon_worried", 62, { size: 118 }), someone("man_green", 130, { size: 106 }),
);
const DRINK = 12;
const drinkers = () => at("rocky_spring_oasis",
  someone("gideon", 48, { size: 114 }),
  ...[["man_blue", 128, 96], ["youth_rust", 180, 88], ["young_man_standing_blue", 228, 90]].map(([name, x, size], i) => put(name, x, 178, size, { ...still, around: [x, 178], held: [0, 0], at: timeline(DRINK)([0, 1 + i * 0.6, 2 + i * 0.6, 3.4 + i * 0.6, 4.4 + i * 0.6, 6.4 + i * 0.4, 7.4 + i * 0.4, 9 + i * 0.4, 10 + i * 0.4, DRINK], (t) => { const s = t - i * 0.5; return [0, 0, 1, 1, (s > 1.6 && s < 3.8) || (s > 7 && s < 9.3) ? 16 : 0]; }) })),
  put("young_man_kneeling_rust", 284, 192, 78, { ...LEFT, loop: "breathe" }), put("young_man_kneeling_green", 330, 194, 78, { ...LEFT, loop: "breathe" }),
);
const camp = (sway = {}) => [[176, 138, 0.44], [222, 146, 0.5], [270, 138, 0.44], [318, 146, 0.52]].map(([x, y, s]) => paint(tent(x, y, s, true), sway));
const ROLLS = 12;
const LOAF = shaded(["#eebf72", "#c98d45", "#9a6129"], (crust) => `<circle r="13" fill="${crust}" stroke="${INK}" stroke-width="1.8"/><path d="M-7 -4 L 3 -8 M-7 3 L 7 -3 M-3 8 L 8 3" stroke="#8a5423" stroke-width="1.8" stroke-linecap="round"/>`);
const HITS = 5;
const breadDream = () => at("hills_night",
  paint(starlight(), { loop: "twinkle" }),
  someone("man_green", 54, { size: 100 }), someone("man_blue", 112, { size: 96, ...LEFT }),
  paint(dreamCloud("green_pasture", 246, 74, [128, 116])),
  paint(`<g transform="translate(268 112) scale(1.05)">${tent(0, 0, 0.56)}</g>`, { around: [268, 112], held: [2, 0, 1, 0.8, 24], at: timeline(ROLLS)([0, HITS, HITS + 0.5, HITS + 0.8, ROLLS], (t) => [t < HITS + 0.2 ? 0 : 2, 0, 1, t < HITS + 0.2 ? 1 : 0.8, t < HITS + 0.2 ? 0 : t < HITS + 0.6 ? 34 : 24]) }),
  paint(LOAF, { around: [0, 0], pace: "linear", held: [240, 104], at: timeline(ROLLS)([0, ...fromTo(1.6, HITS, 14), ROLLS], (t) => { const s = Math.min(1, Math.max(0, (t - 1.6) / (HITS - 1.6))); return [186 + 54 * s, 66 + 38 * s - 5 * Math.abs(Math.sin(s * 9.4)), 1, 1, 520 * s]; }) }),
);

/* ---------- The jars break ---------- */
const BLAZE = 14;
const CRASH = 3.6;
const TORCH = `<path d="M0 0 V -34" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M0 0 V -34" stroke="#94602f" stroke-width="4.2" stroke-linecap="round"/><path d="M-5 -30 h10 l-2 -9 h-6 Z" fill="#6d4526" stroke="${INK}" stroke-width="1.4"/>`;
const HORN = shaded(["#f6ead0", "#dcbf8c", "#a87a45"], (bone) => `<path d="M0 0 C 9 4, 18 2, 24 -10 L 34 -14 C 34 4, 20 15, 1 6 Z" fill="${bone}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>`);
const SHARDS = [[-15, -26, -26, 30], [-6, -32, -10, 34], [8, -30, 14, 34], [16, -22, 28, 30], [-10, -10, -20, 14], [11, -10, 20, 14]];
const shard = (i) => `<path d="M-8 -1 C -4 -6, 3 -7, 8 -4 L 5 2 L 1 1 L -3 5 Z" transform="rotate(${i * 50})" fill="#c4814c" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`;
const shards = (x, y, i) => {
  const start = CRASH + 0.1 + i * 0.05;
  return [
    // Its pieces fly apart, and lie on the ground.
    paint(SHARDS.map(([dx, dy, fx], n) => `<g transform="translate(${x + dx + fx} ${y + 4 + dy * 0.12})">${shard(n)}</g>`).join(""), { around: [x, y + 4], pace: "linear", held: [0, 0], at: timeline(BLAZE)([0, start - MOMENT, ...fromTo(start, start + 0.7, 6), BLAZE], (t) => { const f = Math.min(1, Math.max(0, (t - start) / 0.7)); return [0, -20 * (1 - f) - 16 * Math.sin(Math.PI * f), t < start ? 0 : 1, 0.4 + 0.6 * f]; }) }),
  ];
};
const JARS = [78, 174, 282, 284];
const jarsBreak = () => [together([
  backdrop("hills_night"),
  ...camp(),
  paint(shine(180, 170, 230, "#ff9d3c", 0.5), seen(BLAZE, CRASH + 0.3)),
  paint([78, 174, 283].map((x) => shine(x, 138, 62, "#ffc96a", 0.9)).join(""), seen(BLAZE, CRASH + 0.4)),
  // The army wakes up and runs away.
  ...[[6, [["man_green_angry", 210, 50], ["youth_rust", 286, 44]]], [5.4, [["man_blue_angry", 246, 48], ["camel", 322, 56]]]].map(([start, two]) => walking(BLAZE, two.flatMap(([name, x, size]) => onFoot(BLAZE, name, x, 152, size, [start, start + 5], name === "camel" ? { step: 0.24 } : { still: true })), [[start, 250, 152], [start + 5, 440, 146]], { step: 0.24, hop: 3, held: [30, -1] })),
  ...[["man_green", 36, 104], ["gideon", 132, 116], ["youth_rust", 240, 94], ["man_blue", 318, 100]].flatMap(([name, x, size], i) => [someone(name, x, { y: 197, size, loop: "" }), ...shards(x + (i === 3 ? -34 : 42), 178, i)]),
  together([paint(JARS.map((x) => `<g transform="translate(${x} 178)">${TORCH}</g>`).join("")), paint(JARS.map((x) => flames(x, 146, 0.46)).join(""), { loop: "flicker" })], seen(BLAZE, CRASH + 0.2)),
  together(JARS.map((x) => put("water_pitcher", x, 182, 46, still)), { held: [0, 0, 0], at: timeline(BLAZE)([0, CRASH + 0.1, CRASH + 0.1 + MOMENT, BLAZE], (t) => [0, 0, t <= CRASH + 0.1 ? 1 : 0]) }),
  paint([[46, 132], [142, 122], [246, 140]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.9)">${HORN}</g>`).join(""), { around: [142, 132], held: [0, 0, 1], at: timeline(BLAZE)([0, 0.8, 1.4, 2.8, 3.4, BLAZE], (t) => [0, t > 1 && t < 3 ? -4 : 0]) }),
], shaking(BLAZE, CRASH, 2))];

const men = (list) => list.map(([name, x, size, options]) => someone(name, x, { size, ...options }));
const PAGES = {
  "JDG.6": [
    { from: 1, words: "God’s people forget Him again. Every year the Midianites come and take their food, their sheep and their donkeys. The people hide in caves.", seconds: 10, parts: at("desert_dusk", ...men([["man_green_sad", 92, 110], ["girl_scared", 156, 84], ["young_woman_standing_blue", 226, 108, LEFT], ["youth_rust_sad", 304, 94, LEFT]])) },
    { from: 11, words: "Gideon is hiding while he beats out his wheat, so that nobody takes it. An angel comes. “The LORD is with you, O mighty man of valor,” he says.", seconds: BEATS, parts: beatsWheat() },
    { from: 15, words: "Gideon does not feel mighty at all. “How can I save Israel?” he asks. “I am the youngest in my father’s house.”", seconds: 10, parts: at(OAK, someone("gideon_worried", 118, { size: 120 }), someone("angel_standing", 246, { size: 126, ...LEFT })) },
    { from: 16, words: "“Surely I will be with you,” the LORD tells him. God will help Gideon win.", seconds: 10, parts: at(OAK, paint(shine(180, 60, 150, "#fff3c4", 0.9), { loop: "glow" }), someone("gideon", 180, { size: 126 })) },
    { from: 21, words: "Gideon brings some food and lays it on a rock. The angel touches it with the tip of his staff. Fire comes out of the rock! Then the angel is gone.", seconds: FIRE, parts: fireFromRock() },
    { from: 25, words: "That night Gideon obeys God. He and his helpers pull down the altar to Baal, a false god, and he builds an altar to the LORD.", seconds: FALLS, parts: pullsDown() },
    { from: 36, words: "Gideon asks God for a sign. He leaves wool on the ground all night. In the morning the wool is so wet that he squeezes out a bowl of water!", seconds: SQUEEZE, parts: wetWool() },
    { from: 39, words: "“Please allow me one more test,” Gideon asks. The next morning the ground is all wet, and only the wool is dry!", seconds: 10, parts: dryWool() },
  ],
  "JDG.7": [
    { from: 2, words: "“You have too many men,” God tells Gideon. God wants everyone to know that He is the One who saves them.", seconds: 10, parts: at("wilderness_desert_road", ...men([["gideon", 72, 118], ["man_green", 146, 104, LEFT], ["man_blue", 196, 102, LEFT], ["youth_rust", 242, 92, LEFT], ["young_man_troubled", 286, 98, LEFT], ["servant_male_jug", 330, 96, LEFT]])) },
    { from: 3, words: "So Gideon says that everyone who is afraid may go home. Twenty-two thousand men go home! Ten thousand stay.", seconds: HOME, parts: manyGoHome() },
    { from: 5, words: "That is still too many! At the water, most of the men kneel down to drink. Only three hundred lift the water in their hands.", seconds: DRINK, parts: drinkers() },
    { from: 7, words: "“With the three hundred men,” God says, “I will save you.” All the others go home.", seconds: 10, parts: at("hills_dusk", ...men([["gideon", 86, 120], ["man_green", 170, 106, LEFT], ["man_blue", 230, 104, LEFT], ["youth_rust", 286, 94, LEFT]])) },
    { from: 12, words: "At night Gideon creeps close to the big camp with his helper. There are so many tents, and too many camels to count!", seconds: 11, parts: at("hills_night", paint(starlight(), { loop: "twinkle" }), ...camp(), put("camel", 246, 176, 58, { loop: "breathe" }), put("camel", 304, 180, 62, { loop: "breathe" }), someone("youth_rust", 36, { size: 92 }), someone("gideon", 94, { size: 114 })) },
    { from: 13, words: "He hears a man tell his friend about a dream. A loaf of bread came tumbling into the camp and knocked over a tent! “God has delivered Midian,” says the friend.", seconds: ROLLS, parts: breadDream() },
    { from: 15, words: "Now Gideon is not afraid. He bows down and worships God. Then he goes back and wakes up his men.", seconds: 10, parts: at("hills_night", paint(starlight(), { loop: "twinkle" }), paint(shine(126, 120, 100, "#cfe0ff", 0.5), { loop: "glow" }), put("gideon", 126, 194, 118, { ...still, around: [126, 194], held: [0, 0, 1, 1, 14], at: timeline(10)([0, 1, 2.6, 7.6, 9, 10], (t) => [0, 0, 1, 1, t > 2 && t < 8 ? 15 : 0]) }), someone("youth_rust", 226, { size: 94, ...LEFT })) },
    { from: 16, words: "He gives each man a ram’s horn, and a jar with a torch hidden inside. Quietly they stand all around the camp.", seconds: 11, parts: at("hills_night", paint(starlight(), { loop: "twinkle" }), ...camp(), ...[["man_green", 40, 104, 40], ["gideon", 136, 116, 42], ["youth_rust", 244, 94, 36]].flatMap(([name, x, size, side]) => [someone(name, x, { y: 197, size }), paint(shine(x + side, 164, 20, "#ffc96a", 0.75), { loop: "glow" }), put("water_pitcher", x + side, 184, 46, still)])) },
    { from: 19, words: "They blow their horns and break the jars. The lights blaze! “A sword for the LORD and for Gideon!” they shout. The whole army runs away!", seconds: BLAZE, parts: jarsBreak() },
    { from: 22, words: "Gideon had only three hundred men, but God was with him. God saved His people!", seconds: 10, parts: at("desert_road_dawn", paint(shine(180, 50, 160, "#ffe9a8", 0.9), { loop: "glow" }), ...men([["man_green", 72, 108], ["young_man_joyful_rust", 126, 104], ["gideon", 190, 122], ["man_blue", 256, 106, LEFT], ["youth_rust", 308, 94, LEFT]])) },
  ],
};
const LABELS = {
  "JDG.6": "The Midianites take the people's food. An angel tells Gideon that the LORD is with him. Fire comes from a rock. Gideon pulls down a false god's altar, and God answers him with wet wool and dry wool.",
  "JDG.7": "God lets Gideon keep only three hundred men. At night they stand around a big camp with horns, and torches hidden in jars. They break the jars and shout, and the enemy army runs away.",
};
export const gideonStory = (chapter) => storybook(chapter, chapter === "JDG.6" ? "wool" : "gideon", LABELS[chapter], PAGES[chapter]);
