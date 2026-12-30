// Hannah and young Samuel (1 Samuel 1 to 3): her prayer, the little robe each year, and the voice in the night.
import { backdrop, changes, paint, put, someone, storybook } from "./picture-book.js";
import { fromTo, timeline, walking } from "./real-motion.js";
import { beam, shadow, shine } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const INK = "#4a2c18";
const HOUSE = "ancient_temple_interior";
const NIGHT = "home_night";

/* ---------- Hannah ---------- */
const GO = 12;
const FAR = 300;
const goesToShiloh = () => at("wilderness_desert_road",
  walking(GO, [put("man_blue", 250 - FAR, 194, 108, still), put("young_woman_worried_blue", 178 - FAR, 194, 104, still), put("young_woman_standing_rust", 106 - FAR, 194, 104, still), put("boy_standing", 58 - FAR, 194, 74, still), put("girl_standing", 18 - FAR, 194, 72, still)], [[0.3, 0, 194], [9.6, FAR + 16, 194]], { step: 0.5, hop: 1.8, inside: true, held: [FAR, 0] }),
);
const RETURNS = 12;
const bringsSamuel = () => at(HOUSE,
  someone("elder_red", 300, { size: 112, ...LEFT }),
  walking(RETURNS, [put("young_woman_joyful_blue", -34, 194, 108, still), put("samuel_boy", 26, 194, 74, still)], [[0.4, 0, 194], [6.4, 170, 194]], { step: 0.5, hop: 1.8, inside: true, held: [170, 0] }),
);
// A little linen robe with a stitched hem; `size` grows with Samuel.
const ROBE = `<path d="M-8 -36 L -25 -22 C -28 -16, -27 -10, -24 -7 L -13 -14 C -13 6, -16 22, -19 36 C -6 41, 6 41, 19 36 C 16 22, 13 6, 13 -14 L 24 -7 C 27 -10, 28 -16, 25 -22 L 8 -36 C 5 -31, -5 -31, -8 -36 Z" fill="#f4ead2" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M0 -32 V -18" stroke="${INK}" stroke-width="1.3"/><path d="M-13.5 -4 C -5 -1, 5 -1, 13.5 -4 L 14 1 C 5 4, -5 4, -14 1 Z M4 1 L 8 17 L 2 16 L 0 2 Z" fill="#5577a8" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/><path d="M-18 31 C -6 36, 6 36, 18 31 M-25 -11 L -15 -17 M25 -11 L 15 -17" stroke="#5577a8" stroke-width="2.2" fill="none"/><path d="M-8 6 C -9 14, -10 22, -11 28 M-1 20 V 32 M10 10 C 10 18, 11 24, 12 28" stroke="#cdbb95" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
const SEWS = 11;
const sewsRobe = () => at("home_room",
  someone("young_woman_joyful_blue", 132, { size: 116 }),
  paint(`<g transform="scale(1.1)">${ROBE}</g>`, { around: [0, 0], held: [214, 146] , at: timeline(SEWS)([0, SEWS], () => [214, 146]) }),
  paint(`<path d="M0 0 L 12 -9" stroke="#7d8890" stroke-width="2" stroke-linecap="round"/><path d="M0 0 C -10 6, -16 2, -22 12" stroke="#5577a8" stroke-width="1.3" fill="none"/>`, { around: [0, 0], pace: "linear", held: [206, 162], at: timeline(SEWS)(fromTo(0, SEWS, 40), (t) => [196 + 4 * ((t * 1.1) % 9), 164 - 5 * Math.abs(Math.sin(t * 3.4))]) }),
);
const GIVES = 11;
const givesRobe = () => at(HOUSE,
  someone("young_woman_joyful_blue", 96, { size: 112 }), someone("samuel_boy", 214, { size: 92, ...LEFT }), someone("elder_red", 300, { size: 112, ...LEFT }),
  paint(ROBE, { around: [0, 0], held: [176, 156], at: timeline(GIVES)([0, 1.4, 4, GIVES], (t) => [t < 2 ? 138 : 176, 156]) }),
);

/* ---------- The voice in the night ---------- */
const lamp = (x) => [paint(shine(x, 160, 60, "#ffd98a", 0.7), { loop: "glow" }), put("lamp_on_table", x, 194, 54, still)];
const CALLS = 12;
const calledAwake = () => at(NIGHT,
  ...lamp(316),
  paint(beam(170, 170, "#fff3c4"), { held: [0, 0, 1], at: timeline(CALLS)([0, 2.4, 4, CALLS], (t) => [0, 0, t < 3 ? 0 : 1]) }),
  put("samuel_boy_asleep", 170, 200, 170, { ...still, held: [0, 0, 0], at: timeline(CALLS)([0, 5.4, 5.8, CALLS], (t) => [0, 0, t < 5.6 ? 1 : 0]) }),
  put("samuel_boy", 150, 196, 94, { loop: "breathe", held: [0, 0, 1], at: timeline(CALLS)([0, 5.4, 5.8, CALLS], (t) => [0, 0, t < 5.6 ? 0 : 1]) }),
);
const RUNS = 12;
const runsToEli = () => at(NIGHT,
  ...lamp(334),
  ...["eli_asleep"].map((name) => put(name, 238, 200, 150, { ...still, flip: true, held: [0, 0, 0], at: timeline(RUNS)([0, 5, 5.5, RUNS], (t) => [0, 0, t < 5.2 ? 1 : 0]) })),
  put("elder_red", 266, 196, 114, { ...LEFT, loop: "breathe", held: [0, 0, 1], at: timeline(RUNS)([0, 5, 5.5, RUNS], (t) => [0, 0, t < 5.2 ? 0 : 1]) }),
  walking(RUNS, [put("samuel_boy", -30, 196, 88, still)], [[0.8, -30, 196], [4, 138, 196]], { step: 0.26, hop: 5, held: [168, 0] }),
);
const AGAIN = 13;
const againAndAgain = () => at(NIGHT,
  ...lamp(334), someone("elder_red", 270, { size: 114, ...LEFT }),
  walking(AGAIN, [put("samuel_boy", -30, 196, 88, still)], [[0.4, -30, 196], [2.8, 150, 196], [4.6, 150, 196], [7, -30, 196], [8, -30, 196], [10.4, 150, 196]], { step: 0.27, hop: 5, held: [180, 0] }),
);
const listens = () => at(NIGHT,
  ...lamp(316), paint(beam(176, 200), { loop: "glow" }), someone("samuel_boy", 176, { size: 112 }),
);
const MORNING = 11;
const opensDoors = () => at(HOUSE,
  paint(shadow(0.4), { held: [0, 0, 0], at: timeline(MORNING)([0, 1, 5, MORNING], (t) => [0, 0, t < 3 ? 1 : 0]) }),
  paint(beam(180, 230, "#fff0b8"), { held: [0, 0, 1], at: timeline(MORNING)([0, 1, 5, MORNING], (t) => [0, 0, t < 3 ? 0 : 1]) }),
  someone("samuel_boy_sad", 180, { size: 100 }),
);

const PAGES = {
  "1SA.1": [
    { from: 2, words: "Hannah wants a child very much, but she has none. Peninnah has many children, and she says mean things to make Hannah cry.", seconds: 10, parts: at("flat_roof_home", someone("young_woman_standing_rust", 236, { size: 110, ...LEFT }), someone("boy_standing", 292, { size: 78, ...LEFT }), someone("girl_standing", 334, { size: 76, ...LEFT }), someone("young_woman_worried_blue", 106, { size: 112, mood: "cry" })) },
    { from: 3, words: "Every year the whole family travels to Shiloh, to worship at the house of the LORD.", seconds: GO, parts: goesToShiloh() },
    { from: 8, words: "Hannah is so sad that she cannot eat. “Hannah, why are you crying?” asks her husband, Elkanah. He loves her very much.", seconds: 10, parts: at("home_room", someone("man_blue", 96, { size: 116 }), someone("young_woman_worried_blue", 216, { size: 112, mood: "cry", ...LEFT }), put("bread_on_table", 304, 196, 62, still)) },
    { from: 10, words: "Hannah goes to God’s house. She cries and prays. If God will give her a son, she will give him back to serve the LORD all his life.", seconds: 11, parts: at(HOUSE, paint(beam(206, 170), { loop: "glow" }), someone("hannah_sad", 206, { mood: "cry", size: 138 })) },
    { from: 13, words: "Eli the priest sees her lips move, but he cannot hear a word. Hannah is praying in her heart, and God hears her.", seconds: 11, parts: at(HOUSE, someone("elder_red", 78, { size: 112 }), someone("hannah_sad", 232, { mood: "cry", size: 134 })) },
    { from: 17, words: "“Go in peace,” Eli tells her, “and may the God of Israel grant the petition you have asked of Him.” Hannah is not sad anymore.", seconds: 11, parts: at(HOUSE, someone("elder_red", 108, { size: 116 }), ...changes("young_woman_worried_blue", "young_woman_joyful_blue", 238, 40, { size: 112, ...LEFT })) },
    { from: 20, words: "And God gives her a baby boy! Hannah names him Samuel, because she asked the LORD for him.", seconds: 11, parts: at("home_room", paint(beam(236, 170), { loop: "glow" }), someone("man_blue", 78, { size: 114 }), someone("young_woman_joyful_blue", 156, { size: 112 }), put("baby_in_basket", 246, 200, 86, { loop: "breathe" })) },
    { from: 24, words: "When Samuel is old enough, Hannah keeps her promise. She takes him to God’s house, to live with Eli and serve the LORD.", seconds: RETURNS, parts: bringsSamuel() },
    { from: 27, words: "“I prayed for this boy,” she tells Eli, “and since the LORD has granted me what I asked of Him, I now dedicate the boy to the LORD.”", seconds: 11, parts: at(HOUSE, someone("young_woman_joyful_blue", 92, { size: 114 }), someone("samuel_boy", 176, { size: 78 }), someone("elder_red", 268, { size: 116, ...LEFT })) },
  ],
  "1SA.2": [
    { from: 1, words: "Hannah prays and thanks God. “My heart rejoices in the LORD,” she says. “There is no one holy like the LORD.”", seconds: 11, parts: at(HOUSE, paint(beam(180, 190), { loop: "glow" }), someone("hannah", 180, { size: 140 })) },
    { from: 11, words: "Young Samuel stays with Eli the priest and helps in God’s house.", seconds: 10, parts: at(HOUSE, someone("elder_red", 110, { size: 118 }), someone("samuel_boy", 206, { size: 86, ...LEFT }), put("water_pitcher", 262, 196, 44, still)) },
    { from: 19, words: "Hannah misses her little boy. Each year she makes him a new robe, a bit bigger than the last one.", seconds: SEWS, parts: sewsRobe() },
    { from: 19, words: "Then she brings it to him when the family comes to worship. How he has grown!", seconds: GIVES, parts: givesRobe() },
    { from: 21, words: "God is kind to Hannah. He gives her three more sons and two daughters! And Samuel grows up close to the LORD.", seconds: 10, parts: at("hills_dusk", someone("man_blue", 48, { size: 110 }), someone("young_woman_joyful_blue", 114, { size: 110 }), ...[["boy_standing", 178, 84], ["girl_joyful", 220, 80], ["boy_standing", 260, 72], ["girl_standing", 298, 68], ["boy_standing", 332, 60]].map(([name, x, size]) => someone(name, x, { size }))) },
  ],
  "1SA.3": [
    { from: 2, words: "It is night. Eli is old, and he can hardly see. Samuel lies down near the ark of God, and the lamp is still burning.", seconds: 10, parts: at(NIGHT, ...lamp(306), put("samuel_boy_asleep", 160, 200, 170, { loop: "breathe" })) },
    { from: 4, words: "Someone calls him! “Here I am,” Samuel answers, and he gets up.", seconds: CALLS, parts: calledAwake() },
    { from: 5, words: "He runs to Eli. “Here I am, for you have called me.” But Eli says, “I did not call. Go back and lie down.”", seconds: RUNS, parts: runsToEli() },
    { from: 6, words: "It happens again, and then a third time! Each time Samuel gets up and runs to Eli. But it was not Eli who called.", seconds: AGAIN, parts: againAndAgain() },
    { from: 8, words: "Now Eli understands. It is the LORD! “If He calls you,” he tells Samuel, “say, ‘Speak, LORD, for Your servant is listening.’”", seconds: 11, parts: at(NIGHT, ...lamp(326), someone("elder_red", 116, { size: 118 }), someone("samuel_boy", 218, { size: 88, ...LEFT })) },
    { from: 10, words: "God comes and calls again, “Samuel! Samuel!” And Samuel answers, “Speak, for Your servant is listening.”", seconds: 11, parts: listens() },
    { from: 15, words: "In the morning Samuel opens the doors of God’s house. He is afraid to tell Eli what God said, because it is sad news for Eli’s family.", seconds: MORNING, parts: opensDoors() },
    { from: 18, words: "But Samuel tells him everything. “He is the LORD,” says Eli. “Let Him do what is good in His eyes.”", seconds: 11, parts: at(HOUSE, someone("samuel_boy", 118, { size: 92 }), someone("elder_red", 238, { size: 118, ...LEFT })) },
    { from: 19, words: "Samuel grows up, and the LORD is with him. All the people know that he is God’s prophet.", seconds: 10, parts: at("hills_dusk", paint(shine(150, 70, 140, "#fff0b8", 0.8), { loop: "glow" }), someone("samuel_boy", 150, { size: 112 }), someone("man_green", 238, { size: 106, ...LEFT }), someone("young_woman_standing_gold", 290, { size: 104, ...LEFT }), someone("youth_rust", 334, { size: 90, ...LEFT })) },
  ],
};
const LABELS = {
  "1SA.1": "Hannah is very sad because she has no child. She prays to God, and Eli the priest tells her to go in peace. God gives her a baby boy, Samuel, and she brings him to serve in God's house.",
  "1SA.2": "Hannah thanks God. Samuel helps Eli in God's house, and his mother makes him a new little robe each year.",
  "1SA.3": "In the night, young Samuel hears someone call him. He runs to Eli three times, but Eli did not call. It is God who calls, and Samuel listens.",
};
const NAMES = { "1SA.1": "hannah", "1SA.2": "robe", "1SA.3": "samuel" };
export const hannahAndSamuel = (chapter) => storybook(chapter, NAMES[chapter], LABELS[chapter], PAGES[chapter]);
