// Joseph's brothers come to Egypt for food, and he forgives them (Genesis 42 to 45).
import { backdrop, changes, paint, put, someone, storybook } from "./picture-book.js";
import { MOMENT, timeline, walking } from "./real-motion.js";
import { shadow, table } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const INK = "#4a2c18";

const SACK = `<path d="M-19 0 C -25 -14, -22 -30, -13 -36 L -16 -43 C -8 -40, 8 -40, 16 -43 L 13 -36 C 22 -30, 25 -14, 19 0 C 10 3, -10 3, -19 0 Z" fill="#cfa66c" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-13 -36 C -6 -33, 6 -33, 13 -36" stroke="${INK}" stroke-width="1.6" fill="none"/><path d="M-9 -28 C -12 -18, -12 -10, -9 -5 M10 -26 C 12 -18, 12 -12, 10 -6" stroke="#a37a44" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
const GRAIN = `<path d="M-13 -38 C -8 -47, 8 -47, 13 -38 C 6 -35, -6 -35, -13 -38 Z" fill="#edc458" stroke="#8a5f1e" stroke-width="1.3"/><path d="M-6 -41 h2 M0 -43 h2 M5 -40 h2 M-1 -39 h2" stroke="#a8761f" stroke-width="1.3" stroke-linecap="round"/>`;
const sack = (x, y, s = 1, full = true) => paint(`<g transform="translate(${x} ${y}) scale(${s})">${SACK}${full ? GRAIN : ""}</g>`);
const PURSE = `<path d="M-8 6 C -11 -1, -6 -6, -4 -8 L -6 -12 L 0 -10 L 6 -12 L 4 -8 C 6 -6, 11 -1, 8 6 C 4 8, -4 8, -8 6 Z" fill="#8d5f3c" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/><path d="M-4 -8 H 4" stroke="#e7c983" stroke-width="1.8"/><circle cx="9" cy="6" r="3" fill="#dfe5e8" stroke="#66717a" stroke-width="1"/><circle cx="-1" cy="8" r="3" fill="#dfe5e8" stroke="#66717a" stroke-width="1"/>`;
const CUP = `<path d="M-9 -12 H 9 C 9 0, 5 4, 2 5 V 11 H 6 V 14 H -6 V 11 H -2 V 5 C -5 4, -9 0, -9 -12 Z" fill="#dbe3e8" stroke="#56616a" stroke-width="1.6" stroke-linejoin="round"/><path d="M-5 -8 C -5 -3, -4 0, -2 1" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M-8.6 -7 H 8.6" stroke="#9fb0ba" stroke-width="1.4"/>`;
// Something goes down into the mouth of a sack at [x, y] and is hidden by it.
const hides = (seconds, thing, x, y, start) =>
  paint(`<g transform="translate(${x} ${y - 46})">${thing}</g>`, { held: [0, -24, 1], at: timeline(seconds)([0, start - 0.5, start, start + 1.4, start + 2.6, start + 2.6 + MOMENT, seconds], (t) => (t < start ? [0, -34, t < start - 0.1 ? 0 : 1] : t < start + 0.1 ? [0, -34, 1] : t < start + 2 ? [0, -20, 1] : [0, 26, t > start + 2.6 ? 0 : 1])) });
// Heads bowed, a little at a time.
const bowing = (seconds, name, x, size, i, y = 194) =>
  put(name, x, y, size, { ...still, around: [x, y], held: [0, 0, 1, 1, 13], at: timeline(seconds)([0, 1 + i * 0.35, 2.4 + i * 0.35, seconds - 1.6, seconds], (t) => [0, 0, 1, 1, t > 2 && t < seconds - 1 ? 14 : 0]) });

/* ---------- To Egypt and back ---------- */
const TRIP = 12;
// They come into view from the left.
const FAR = 330;
const travels = (who) => at("wilderness_desert_road",
  walking(TRIP, [put("donkey", 28 - FAR, 192, 90, still), ...who.map(([name, x, size]) => put(name, x - FAR, 194, size, still))], [[0.3, 0, 194], [10, FAR + 22, 194]], { step: 0.5, hop: 1.8, inside: true, held: [FAR, 0] }),
);
const FILLS = 12;
const sacksFilled = () => at("egypt_hall",
  someone("joseph_egypt", 60, { size: 114 }), someone("simeon", 124, { size: 102 }),
  hides(FILLS, PURSE, 214, 196, 2), hides(FILLS, PURSE, 268, 196, 4.6),
  sack(214, 197, 1.05), sack(268, 197, 1.05),
  someone("servant_male_jug", 326, { size: 106, ...LEFT }),
);
const OPENS = 12;
const silverInSacks = () => at("home_room",
  someone("jacob_older_staff", 58, { size: 116 }), someone("benjamin", 112, { size: 88 }),
  someone("asher", 330, { size: 102, ...LEFT }), someone("reuben_worried", 272, { size: 104, ...LEFT }),
  ...[[178, 1.8], [222, 3.6]].map(([x, start]) => paint(`<g transform="translate(${x} 150)">${PURSE}</g>`, { held: [0, -6, 1], at: timeline(OPENS)([0, start, start + 0.9, start + 1.3, OPENS], (t) => [0, t <= start ? 24 : t < start + 1 ? -12 : -6, t <= start ? 0 : 1]) })),
  sack(178, 197), sack(222, 197),
);

/* ---------- The silver cup ---------- */
const HIDES = 11;
const cupHidden = () => at("egypt_hall",
  someone("joseph_egypt", 88, { size: 118 }),
  hides(HIDES, CUP, 210, 196, 2.4), sack(210, 197, 1.15), sack(154, 192, 0.95),
  someone("servant_male_jug", 276, { size: 110, ...LEFT }),
  paint(shadow(0.18)),
);
const CHASE = 12;
const chased = () => at("wilderness_desert_road",
  walking(CHASE, [put("donkey", 176, 190, 88, still), put("benjamin", 232, 194, 88, still), put("judah", 282, 194, 104, still), put("dan", 332, 194, 102, still)], [[0.3, 0, 194], [5, 26, 194]], { step: 0.55, hop: 1.6, inside: true, held: [0, 0] }),
  walking(CHASE, [put("servant_male_jug", -40, 194, 106, still)], [[1, -40, 194], [7, 116, 194]], { step: 0.28, hop: 4.5, held: [130, 0] }),
);
const BOW = 11;
const before = () => at("egypt_hall",
  ...[["reuben_worried", 48, 104], ["dan", 104, 102], ["benjamin", 154, 88], ["judah", 208, 106]].map(([name, x, size], i) => bowing(BOW, name, x, size, i)),
  someone("joseph_egypt", 304, { size: 118, ...LEFT }),
);

/* ---------- "I am Joseph!" ---------- */
const SENDS = 12;
const sendsAway = () => at("egypt_hall",
  someone("joseph_egypt_sad", 208, { size: 118, mood: "cry" }),
  someone("judah", 48, { size: 104 }), someone("benjamin", 98, { size: 88 }),
  ...[["servant_male_jug", 270, 104, 1.4], ["servant_female_basket", 320, 98, 0.8]].map(([name, x, size, start]) => walking(SENDS, [put(name, x, 194, size, still)], [[start, x, 194], [start + 5, x + 170, 194]], { step: 0.5, hop: 1.8, held: [0, 0] })),
);
const HOME = 12;
const loadedDonkeys = () => at("nile_shore",
  walking(HOME, [
    ...[[30 - FAR, 88], [112 - FAR, 90]].flatMap(([x, size]) => [paint(`<g transform="translate(${x - 20} ${194 - size * 0.4}) scale(.6)">${SACK}${GRAIN}</g>`), put("donkey", x, 194, size, still)]),
    put("benjamin", 178 - FAR, 196, 88, still), put("judah", 232 - FAR, 196, 106, still), put("reuben", 290 - FAR, 196, 104, still),
  ], [[0.3, 0, 194], [10, FAR + 22, 194]], { step: 0.5, hop: 1.7, inside: true, held: [FAR, 0] }),
);

const PAGES = {
  "GEN.42": [
    { from: 1, words: "There is no food at home. “I have heard that there is grain in Egypt,” Jacob tells his sons. “Go down there and buy some for us.”", seconds: 10, parts: at("hills_dusk", someone("jacob_older_staff", 100, { size: 118 }), someone("benjamin", 46, { size: 88 }), someone("reuben", 206, { size: 106, ...LEFT }), someone("levi", 264, { size: 104, ...LEFT }), someone("judah", 322, { size: 106, ...LEFT })) },
    { from: 3, words: "So ten of Joseph’s brothers set out for Egypt. Jacob keeps Benjamin, the youngest, at home. He does not want him to get hurt.", seconds: TRIP, parts: travels([["reuben", 96, 104], ["simeon", 150, 102], ["judah", 206, 104], ["levi", 262, 102]]) },
    { from: 6, words: "The brothers bow down to the ruler who sells the grain. It is Joseph! He knows them, but they do not know him.", seconds: 11, parts: at("joseph_brothers_first_trip") },
    { from: 9, words: "“You are spies!” Joseph says, to test them. “We are honest men,” they answer. “The youngest is now with our father.”", seconds: 10, parts: at("egypt_hall", someone("joseph_egypt", 72, { size: 118 }), someone("reuben", 184, { size: 106, ...LEFT }), someone("simeon", 244, { size: 104, ...LEFT }), someone("judah", 304, { size: 106, ...LEFT })) },
    { from: 21, words: "The brothers remember what they did to Joseph long ago, and they are sorry. He understands every word. He turns away and cries.", seconds: 11, parts: at("egypt_hall", someone("reuben_worried", 58, { size: 106 }), someone("judah", 120, { size: 106 }), someone("simeon_worried", 180, { size: 104 }), someone("joseph_egypt_sad", 296, { size: 118, mood: "cry" })) },
    { from: 24, words: "Simeon has to stay until they bring their youngest brother. Joseph has their sacks filled with grain, and their silver is hidden inside!", seconds: FILLS, parts: sacksFilled() },
    { from: 35, words: "At home they open their sacks. There is all their silver! They are afraid. And Jacob will not let Benjamin go to Egypt.", seconds: OPENS, parts: silverInSacks() },
  ],
  "GEN.43": [
    { from: 1, words: "Soon the grain is all gone. “Send the boy with me,” Judah tells his father. “I will guarantee his safety.” So Jacob lets Benjamin go.", seconds: 10, parts: at("hills_dusk", someone("jacob_older_staff", 88, { size: 118 }), someone("benjamin", 178, { size: 92 }), someone("judah", 256, { size: 112, ...LEFT }), sack(322, 197, 0.9, false)) },
    { from: 15, words: "They hurry back to Egypt with Benjamin. They bring gifts of honey, spices and nuts, and twice as much silver.", seconds: TRIP, parts: travels([["reuben", 96, 104], ["benjamin", 150, 88], ["judah", 206, 104], ["asher", 262, 102]]) },
    { from: 23, words: "“Do not be afraid,” Joseph’s servant tells them. He brings Simeon out to them, and he gives them water to wash their feet.", seconds: 11, parts: at("egypt_hall", someone("servant_male_jug", 64, { size: 108 }), someone("simeon", 130, { size: 104 }), someone("benjamin", 212, { size: 90, ...LEFT }), someone("reuben", 264, { size: 106, ...LEFT }), someone("asher", 322, { size: 104, ...LEFT })) },
    { from: 29, words: "Then Joseph sees Benjamin, his own little brother. “May God be gracious to you, my son,” he says.", seconds: 11, parts: at("joseph_meets_benjamin") },
    { from: 30, words: "Joseph loves him so much that he starts to cry. He hurries to another room, so that no one will see.", seconds: 10, parts: at("palace_windows", someone("joseph_egypt_sad", 180, { size: 126, mood: "cry" })) },
    { from: 31, words: "He washes his face and comes back. “Serve the meal,” he says. Benjamin gets five times as much food as anyone else!", seconds: 11, parts: at("egypt_hall", someone("joseph_egypt", 54, { size: 114 }), someone("reuben", 144, { size: 104 }), someone("benjamin", 204, { size: 94 }), someone("judah", 262, { size: 104, ...LEFT }), someone("dan", 322, { size: 102, ...LEFT }), paint(table(200, 198, 210))) },
  ],
  "GEN.44": [
    { from: 1, words: "Joseph has one more test. He tells his servant to hide his silver cup in Benjamin’s sack.", seconds: HIDES, parts: cupHidden() },
    { from: 4, words: "The brothers have not gone far when the servant catches up with them. He says that someone has taken the cup!", seconds: CHASE, parts: chased() },
    { from: 12, words: "He looks in every sack, from the oldest brother’s to the youngest’s. The cup is in Benjamin’s! They are so upset that they tear their clothes.", seconds: 12, parts: at("silver_cup_in_benjamins_sack") },
    { from: 14, words: "They all go back with Benjamin and bow down in front of Joseph. Joseph says that only Benjamin must stay, as his slave.", seconds: BOW, parts: before() },
    { from: 33, words: "But Judah has changed. “Let your servant stay here as my lord’s slave in place of the boy,” he begs. He will not hurt his father again.", seconds: 11, parts: at("egypt_hall", someone("benjamin", 72, { size: 92 }), someone("judah", 158, { size: 118 }), ...changes("joseph_egypt", "joseph_egypt_sad", 278, 50, { size: 118, ...LEFT })) },
  ],
  "GEN.45": [
    { from: 1, words: "Joseph cannot hide it any longer. “Send everyone away from me!” he cries out. When his servants are gone, he cries very loudly.", seconds: SENDS, parts: sendsAway() },
    { from: 3, words: "“I am Joseph!” he tells his brothers. “Is my father still alive?” They are so scared that they cannot say a word.", seconds: 11, parts: at("egypt_hall", someone("joseph_egypt", 84, { size: 122 }), someone("simeon_worried", 178, { size: 106, ...LEFT }), someone("benjamin", 232, { size: 90, ...LEFT }), someone("judah", 284, { size: 106, ...LEFT }), someone("reuben_worried", 336, { size: 104, ...LEFT })) },
    { from: 5, words: "“Please come near me,” Joseph says. “Do not be distressed.” They did a wrong thing, but God sent him to Egypt ahead of them to save many lives.", seconds: 11, parts: at("egypt_hall", someone("joseph_egypt", 108, { size: 122 }), someone("benjamin", 190, { size: 92, ...LEFT }), someone("judah", 246, { size: 108, ...LEFT }), someone("simeon", 306, { size: 106, ...LEFT })) },
    { from: 14, words: "Joseph throws his arms around Benjamin, and they both cry. Then he kisses all his brothers. He has forgiven them!", seconds: 12, parts: at("joseph_reveals_himself") },
    { from: 21, words: "Joseph sends them home with new clothes, and with donkeys carrying food. “Do not quarrel on the way!” he tells them.", seconds: HOME, parts: loadedDonkeys() },
    { from: 26, words: "“Joseph is still alive,” they tell their father. Jacob cannot believe it, until he sees the wagons. “I will go to see him,” he says.", seconds: 12, parts: at("jacob_learns_joseph_alive") },
  ],
};
const LABELS = {
  "GEN.42": "Joseph's brothers come to Egypt to buy food and bow down to him. He knows them, but they do not know him. He keeps Simeon, fills their sacks with grain, and hides their silver inside.",
  "GEN.43": "Judah promises to keep Benjamin safe, and the brothers go back to Egypt. Joseph sees Benjamin and hurries out to cry. Then they all eat a feast together.",
  "GEN.44": "Joseph has his silver cup hidden in Benjamin's sack. When it is found, the brothers come back, and Judah offers to stay as a slave in Benjamin's place.",
  "GEN.45": "Joseph's brothers are afraid when they learn who he is. He tells them that God sent him ahead to save lives, and he hugs them. Their father Jacob hears that Joseph is alive.",
};
export const josephForgives = (chapter) => storybook(chapter, "forgive", LABELS[chapter], PAGES[chapter]);
