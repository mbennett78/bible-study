// Daniel and the lions' den, the whole of Daniel 6: the unfair law, the open window, the night in the den,
// and the king who runs there at dawn. The moment he is thrown in is in lions-den.js.
import { seenFrom } from "./baby-moses.js";
import { DEN_SECONDS, daniel } from "./lions-den.js";
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, puff, timeline, walking } from "./real-motion.js";
import { shadow, shine, starlight } from "./scenery.js";

const air = { shade: false };
const LEFT = { flip: true };
const shows = (start, end) => ({ [`0-${start}`]: [0, 0, 0], [`${end}-100`]: [0, 0, 1] });
const leaves = (start, end) => ({ [`0-${start}`]: [0, 0, 1], [`${end}-100`]: [0, 0, 0] });

// The three leaders who are against Daniel.
const MEN = [["levi", 58, 178, 104], ["official_plum", 0, 190, 116], ["dan", 104, 195, 116]];
const men = (x, { flip = true, size = 1 } = {}) => MEN.map(([name, dx, y, tall], i) => put(name, x + dx * size, y, tall * size, { flip, loop: "breathe", wait: i * 2 }));
// The leaders of the whole kingdom, many of them, in groups before the throne: [name, x, y, size, faces left].
const LEADERS = [["reuben", 226, 136, 50], ["simeon", 246, 140, 54, true], ["benjamin", 270, 136, 50], ["judah", 292, 141, 54, true], ["simeon", 318, 137, 52], ["reuben", 340, 142, 56, true], ["benjamin", 24, 140, 54], ["reuben", 44, 136, 50, true], ["judah", 150, 134, 48], ["simeon", 172, 138, 50, true], ["benjamin", 306, 154, 64, true], ["reuben", 332, 160, 68, true], ["simeon", 256, 154, 62, true]];
const leaders = (some = LEADERS) => some.map(([name, x, y, size, flip], i) => put(name, x, y, size, { flip, still: true, loop: i % 3 ? "" : "breathe" }));
const menWalk = (seconds, x, along, [from, to]) =>
  MEN.map(([name, dx, y, size], i) => walking(seconds, [put(name, x + dx, y, size, LEFT)], [[from + i * 0.3, x + dx, y], [to + i * 0.3, x + dx + along, y]], { step: 0.46 + i * 0.05, held: [along, 0] }));

// They hurry in to see the king.
const COME = 11;
const askTheKing = () => [backdrop("palace_throne"), someone("darius_talking", 84, { size: 140 }), ...menWalk(COME, 398, -204, [0.4, 5.2])];

// The new law, written line by line.
const LAW = 11;
// The scroll lies open on its reading stand. Each page is [top left, top right, bottom right, bottom left],
// and every line of writing follows the slant of its page and stays inside it.
const STAND = { x: 196, y: 201, size: 196 };
const onStand = ([u, v]) => [STAND.x + (u / 650 - 0.5) * STAND.size, STAND.y + (v / 650 - 1) * STAND.size];
const PAGES = [[[255, 172], [378, 195], [306, 420], [190, 402]], [[388, 197], [478, 184], [412, 415], [322, 422]]].map((page) => page.map(onStand));
const between = ([x0, y0], [x1, y1], s) => [x0 + (x1 - x0) * s, y0 + (y1 - y0) * s];
const inPage = ([tl, tr, br, bl], across, down) => between(between(tl, bl, down), between(tr, br, down), across);
const line = (page, down, to = 0.88) =>
  Array.from({ length: Math.round(to * 9) }, (_, k) => {
    const [x, y] = inPage(page, 0.13 + (k * (to - 0.13)) / Math.round(to * 9), down);
    return `M${x.toFixed(1)} ${y.toFixed(1)} l ${1.2 + (k % 3) * 0.5} ${(k % 2) * 2 - 2.6} m 0.6 -0.4 v ${2.6 + (k % 2) * 0.6}`;
  }).join(" ");
const WRITING = PAGES.flatMap((page, p) => (p ? [0.12, 0.25, 0.38, 0.51] : [0.12, 0.25, 0.38, 0.51, 0.64, 0.77]).map((down, i) => line(page, down, i === 3 && p ? 0.6 : 0.88)));
const [NAME_X, NAME_Y] = inPage(PAGES[1], 0.2, 0.76);
const theLaw = () => [
  backdrop("palace_windows"),
  someone("darius_talking", 62, { size: 124 }),
  someone("official_plum", 326, { size: 106, ...LEFT }),
  put("scroll_on_reading_stand", STAND.x, STAND.y, STAND.size, { loop: "" }),
  ...WRITING.map((marks, i) => {
    const start = 0.8 + i * 0.6;
    return paint(`<path d="${marks}" fill="none" stroke="#5a3a1c" stroke-width="1" stroke-linecap="round"/>`, { at: timeline(LAW)([0, start, start + 0.6, LAW], (t) => [0, 0, t > start ? 1 : 0]) });
  }),
  // The king's name goes at the bottom.
  paint(`<path d="M${NAME_X} ${NAME_Y} c 3 -7, 5 5, 7 -2 c 2 -4, 3 5, 6 0 c 2 -3, 3 1, 4 -1" fill="none" stroke="#7d2230" stroke-width="1.5" stroke-linecap="round"/>`, { at: timeline(LAW)([0, 7.4, 8.4, LAW], (t) => [0, 0, t > 7.4 ? 1 : 0]) }),
];

const HOME = 10;
const goesHome = () => [backdrop("upper_room_windows"), walking(HOME, [put("daniel_serious", 392, 190, 124, LEFT)], [[0.4, 392, 190], [6.4, 176, 190]], { step: 0.54, held: [-216, 0] })];

// Morning, noon and evening at the open window.
const threeTimes = () => [
  backdrop("upper_room_windows"),
  paint(`<rect width="360" height="200" fill="#ffd79a" opacity=".3"/>`, { at: leaves(22, 36) }),
  paint(`<rect width="360" height="200" fill="#c4552f" opacity=".34"/>`, { at: shows(60, 80) }),
  put("daniel_kneeling", 118, 192, 132, { loop: "breathe" }),
];

const FIND = 11;
const theyFindHim = () => [backdrop("upper_room_windows"), put("daniel_kneeling_prayer", 92, 192, 134, { loop: "breathe" }), ...menWalk(FIND, 392, -160, [0.6, 5])];

// The king walks up and down, and the daylight goes.
const PACE = 12;
const sunset = `<rect width="360" height="200" fill="#a8432a" opacity=".34"/>`;
const pacing = (seconds, [left, right], size, options) =>
  walking(seconds, [put("darius_worried", left, 190, size)], [[0.5, left, 190], [seconds * 0.38, right, 190], [seconds * 0.52, right, 190], [seconds * 0.92, (left + right) / 2, 190]], { step: 0.62, hop: 2.4, ...options });
const untilSundown = () => [backdrop("palace_windows"), pacing(PACE, [96, 256], 144, { held: [80, 0] }), paint(sunset, { at: shows(15, 85) })];

const NIGHT = 12;
const noSleep = () => [backdrop("palace_night"), put("lamp_on_table", 312, 192, 66), pacing(NIGHT, [84, 224], 146, { held: [70, 0] })];

// The great stone over the den, and the seals pressed into it.
// `across` is how wide it lies; the darker copy under it is its edge.
const stone = (x, y, across) => [
  put("den_stone", x, y + across / 2 + across * 0.05, across, air),
  paint(`<ellipse cx="${x}" cy="${y + across * 0.05}" rx="${across * 0.44}" ry="${across * 0.19}" fill="#2c1a10" opacity=".5"/>`),
  put("den_stone", x, y + across / 2, across, air),
];
// The way down into the den, with the stone pulled aside.
const opening = (x, y) => [
  paint(`<ellipse cx="${x}" cy="${y}" rx="44" ry="15" fill="#a5663c" stroke="#6b3d22" stroke-width="1.6"/><ellipse cx="${x}" cy="${y + 2}" rx="38" ry="11.5" fill="#24140e"/>`),
  ...stone(x + 44, y - 20, 74),
];
const SEAL = 11;
const seal = (x, y, r, color, start) =>
  paint(`<path d="M${x - r} ${y} c -1 ${-r}, ${r * 0.7} ${-r * 0.9}, ${r} ${-r * 0.7} c ${r * 0.5} ${-r * 0.2}, ${r * 1.1} ${r * 0.1}, ${r} ${r * 0.7} c 1 ${r * 0.8}, ${-r * 0.6} ${r * 0.8}, ${-r} ${r * 0.75} c ${-r * 0.7} ${r * 0.1}, ${-r} ${-r * 0.2}, ${-r} ${-r * 0.75} Z" fill="${color}" stroke="#5b1a20" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="${r * 0.52}" fill="none" stroke="#ffd9c4" stroke-opacity=".75" stroke-width="1.2"/><path d="M${x - r * 0.25} ${y + r * 0.2} L ${x} ${y - r * 0.3} L ${x + r * 0.25} ${y + r * 0.2}" fill="none" stroke="#ffd9c4" stroke-opacity=".75" stroke-width="1.1"/>`, {
    around: [x, y],
    at: timeline(SEAL)([0, start, start + 0.18, start + 0.4, SEAL], (t) => (t <= start ? [0, 0, 0, 1.7] : [0, 0, 1, t < start + 0.3 ? 0.92 : 1])),
  });
const sealed = () => [
  backdrop("desert_dusk"),
  someone("darius_worried", 66, { size: 136 }),
  put("levi", 326, 160, 92, LEFT),
  ...stone(206, 162, 172),
  seal(172, 162, 10, "#a92c35", 2),
  seal(208, 154, 7.5, "#8e3a52", 4),
  seal(240, 164, 7.5, "#a8522c", 5.4),
];

const lion = (name, [x, y, size, wait, flip], at) => put(name, x, y, size, { flip, loop: at ? "" : "breathe", wait, at });
const BACK = [[84, 148, 84, 3], [296, 146, 82, 1, true]];
const FRONT = [[56, 201, 108, 5], [306, 201, 106, 2, true]];
const calm = (places) => places.map((place) => lion("lion_calm", place));

// The angel comes in the night. One after another the lions close their mouths and lie still (6:22).
const ANGEL = 12;
const angelComes = () => {
  const turning = (places, first) => places.flatMap((place, i) => {
    const when = first + i * 0.9;
    const change = (before, after) => timeline(ANGEL)([0, when, when + 0.6, ANGEL], (t) => [0, 0, t > when ? after : before]);
    return [lion("lion_fierce", place, change(1, 0)), lion("lion_calm", place, change(0, 1))];
  });
  return [
    backdrop("lions_den_covered"),
    paint(shine(238, 104, 110, "#fff0bd", 0.75), { at: shows(8, 30) }),
    ...turning(BACK, 4.4),
    put("angel_standing", 238, 176, 128, { ...air, ...LEFT, loop: "breathe", at: shows(10, 30) }),
    put("daniel_troubled", 146, 182, 114, { at: leaves(30, 36), held: [0, 0, 0] }),
    put("daniel_standing", 146, 182, 114, { loop: "breathe", at: shows(30, 36) }),
    ...turning(FRONT, 6.2),
  ];
};

// The king hurries over the sand as the sun comes up.
const HURRY = 10;
const hurries = () => [
  backdrop("desert_road_dawn"),
  ...stone(292, 170, 118),
  walking(HURRY, [put("darius_worried", -44, 188, 138)], [[0.4, -44, 188], [5.2, 166, 188]], { step: 0.32, hop: 5, held: [210, 0] }),
  ...[1.7, 2.9, 4.1].map((start, i) => puff(HURRY, [[18 + i * 52, 188, 7], [30 + i * 52, 190, 8]], [24 + i * 52, 190], [-8, -4], 1.6, start, 1.2)),
  paint(shadow(0.45), { at: leaves(5, 70) }),
];

const answers = () => [backdrop("lions_den"), ...calm(BACK), put("daniel_joyful", 180, 184, 120, { loop: "breathe" }), ...calm(FRONT)];

// Up he goes on a rope, a pull at a time, until he can reach the light.
const LIFT = 12;
const PULLS = [2, 3.5, 5, 6.5];
const lifted = (t) => -40 * (PULLS.reduce((sum, start) => {
  const s = Math.min(1, Math.max(0, (t - start) / 1.1));
  return sum + s * s * (3 - 2 * s);
}, 0) / PULLS.length);
const liftedOut = () => [
  backdrop("lions_den"),
  ...calm(BACK),
  together([paint(`<path d="M180 -90 V 142" stroke="#8a5f33" stroke-width="4"/><path d="M180 -90 V 142" stroke="#c89a5f" stroke-width="1.6" stroke-dasharray="4 3"/>`), put("daniel_relief", 180, 186, 112, air), paint(`<path d="M164 146 q 16 8 32 0" fill="none" stroke="#a87642" stroke-width="4" stroke-linecap="round"/>`)], {
    pace: "linear",
    around: [180, 20],
    held: [0, -24],
    at: timeline(LIFT)([0, ...fromTo(PULLS[0], PULLS.at(-1) + 1.1, 50), LIFT], (t) => [0, lifted(t), 1, 1, t > PULLS[0] && t < 9 ? 1.6 * Math.sin(t * 2.4) : 0]),
  }),
  backdrop("lions_den_rim"),
  ...calm(FRONT),
];

const DAN_6 = [
  { from: 1, words: "Darius is king. He chooses 120 leaders to help him rule, and three men to watch over them. Daniel is one of the three.", seconds: 10, parts: [seenFrom([180, 100, 1], [186, 108, 1.12], [backdrop("palace_throne"), ...leaders(), someone("darius_talking", 96, { size: 144 }), someone("daniel_standing", 188, { size: 114, ...LEFT }), someone("levi", 238, { size: 108, y: 186, ...LEFT }), someone("dan", 292, { size: 114, y: 196, ...LEFT })])] },
  { from: 3, words: "Daniel does such good work that the king plans to put him in charge of the whole kingdom.", seconds: 9, parts: [seenFrom([180, 100, 1.1], [184, 112, 1.4], [backdrop("palace_throne"), someone("darius_talking", 130, { size: 140, talks: true }), someone("daniel_standing", 232, { size: 118, ...LEFT })])] },
  { from: 4, words: "The other leaders look for something Daniel has done wrong. They can’t find anything! He can be trusted, and he is careful in his work.", seconds: 10, parts: [seenFrom([200, 100, 1.02], [186, 104, 1.12], [backdrop("palace_windows"), put("scroll_on_reading_stand", 134, 194, 74), someone("daniel_standing", 72, { size: 122 }), ...men(222)])] },
  { from: 5, words: "So they think of Daniel’s God. They know he will always obey God first. They make a plan to trap him.", seconds: 10, parts: [seenFrom([180, 100, 1.1], [180, 108, 1.42], [backdrop("palace_windows"), paint(shadow(0.26)), put("dan", 182, 180, 112, { loop: "breathe", wait: 1 }), someone("official_plum", 118, { size: 122, y: 192, talks: true }), put("levi", 240, 194, 118, { ...LEFT, loop: "breathe", wait: 2 })])] },
  { from: 6, words: "They go to the king. “O King Darius, may you live forever!” they say. They ask him to make a new law.", seconds: COME, parts: askTheKing() },
  { from: 7, words: "For thirty days, everyone may pray only to the king. Anyone who prays to someone else must go to the lions! And King Darius signs it.", seconds: LAW, parts: theLaw() },
  { from: 10, words: "Daniel hears about the new law. He goes home to his upstairs room, where the windows open toward Jerusalem.", seconds: HOME, parts: goesHome() },
  { from: 10, words: "He gets down on his knees, prays, and thanks God. He does it three times a day, just as he always has.", seconds: 12, parts: threeTimes() },
  { from: 11, words: "The men come together, and they find Daniel praying and asking God for help.", seconds: FIND, parts: theyFindHim() },
  { from: 13, words: "They hurry to tell the king. “He still makes his petition three times a day,” they say. That means Daniel is still praying!", seconds: 10, parts: [seenFrom([200, 100, 1.02], [186, 106, 1.16], [backdrop("palace_throne"), someone("darius_worried", 88, { size: 144 }), ...men(208)])] },
  { from: 14, words: "The king is very upset. He wants to save Daniel, and he tries everything he can until the sun goes down.", seconds: PACE, parts: untilSundown() },
  { from: 15, words: "But the men come back. They tell him the king’s law can never be changed.", seconds: 10, parts: [seenFrom([120, 104, 1.34], [186, 100, 1.02], [backdrop("palace_throne"), paint(sunset), someone("darius_worried", 88, { size: 144 }), ...men(208)])] },
  { from: 16, words: "The king has to obey his own law. “May your God, whom you serve continually, deliver you!” he tells Daniel.", seconds: 10, parts: [seenFrom([180, 100, 1.02], [176, 108, 1.2], [backdrop("desert_dusk"), ...opening(290, 180), put("soldier_standing_worried", 262, 160, 92, { ...LEFT, loop: "breathe" }), someone("darius_worried", 104, { size: 142 }), someone("daniel_troubled", 206, { size: 118, ...LEFT })])] },
  { from: 16, words: "Daniel is thrown into the lions’ den, and a stone covers the opening.", seconds: DEN_SECONDS, parts: daniel() },
  { from: 17, words: "The king presses his ring into the stone to seal it, and his nobles do too. Now nobody can change anything.", seconds: SEAL, parts: sealed() },
  { from: 18, words: "The king goes back to his palace. He will not eat, he wants no music, and he cannot sleep all night.", seconds: NIGHT, parts: noSleep() },
  { from: 18, words: "But Daniel is not alone. God sends His angel to shut the lions’ mouths, and they do not hurt him.", seconds: ANGEL, parts: angelComes() },
  { from: 19, words: "As soon as it begins to get light, the king gets up and hurries to the lions’ den.", seconds: HURRY, parts: hurries() },
  { from: 20, words: "He calls out sadly, “O Daniel, servant of the living God, has your God, whom you serve continually, been able to deliver you from the lions?”", seconds: 11, parts: [seenFrom([200, 104, 1.1], [222, 118, 1.4], [backdrop("desert_road_dawn"), ...stone(292, 170, 118), someone("darius_worried", 196, { size: 144, talks: true })])] },
  { from: 21, words: "Then a voice comes from the den! “O king, may you live forever! My God sent His angel and shut the mouths of the lions.”", seconds: 11, parts: answers() },
  { from: 23, words: "The king is overjoyed! He tells his men to lift Daniel out of the den.", seconds: LIFT, parts: liftedOut() },
  { from: 23, words: "There is not a scratch on him, because Daniel trusted in his God.", seconds: 10, parts: [seenFrom([180, 100, 1.02], [168, 108, 1.22], [backdrop("desert_road_dawn"), ...opening(290, 180), put("soldier_standing", 256, 160, 92, { ...LEFT, loop: "breathe" }), someone("darius_joyful", 112, { size: 144 }), someone("daniel_joyful", 204, { size: 120, ...LEFT })])] },
  { from: 25, words: "King Darius writes to people in every land. He tells them to honor the God of Daniel. “For He is the living God, and He endures forever.”", seconds: 11, parts: [seenFrom([176, 100, 1.02], [166, 114, 1.34], [backdrop("palace_windows"), someone("darius_talking", 98, { size: 140, talks: true }), put("scroll_on_reading_stand", 172, 194, 78), someone("daniel_standing", 246, { size: 122, ...LEFT })])] },
  { from: 27, words: "“He delivers and rescues; He performs signs and wonders in the heavens and on the earth,” the king writes.", seconds: 11, parts: [seenFrom([180, 120, 1.24], [180, 84, 1.06], [backdrop("desert_night"), paint(starlight(30, 80), { loop: "glow" }), someone("darius_talking", 120, { size: 138 }), someone("daniel_standing", 208, { size: 118 })])] },
  { from: 28, words: "And Daniel does well all through the time that Darius is king.", seconds: 10, parts: [seenFrom([180, 110, 1.3], [180, 100, 1.02], [backdrop("palace_throne"), ...leaders(LEADERS.slice(0, 10)), someone("darius_talking", 88, { size: 134 }), someone("reuben", 312, { size: 108, y: 194, ...LEFT }), someone("benjamin", 262, { size: 104, y: 186, ...LEFT }), someone("daniel_joyful", 182, { size: 130 })])] },
];

export const danielAndTheLions = (chapter) =>
  storybook(chapter, "den", "Daniel prays to God, and the king’s law sends him to the lions. God keeps him safe all night.", DAN_6);
