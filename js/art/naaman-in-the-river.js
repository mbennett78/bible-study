// Naaman, the commander from Aram, washes in the Jordan seven times and is healed (2 Kings 5).
import { backdrop, inTurn, paint, put, someone, storybook, together } from "./picture-book.js";
import { MOMENT, fromTo, onFoot, timeline, walking } from "./real-motion.js";
import { downTheRoad, GREEN_ROAD } from "./on-the-road.js";

const LEFT = { flip: true };
const still = { loop: "" };
const air = { shade: false };
const at = (place, ...parts) => [backdrop(place), ...parts];
const HOUSE = "flat_roof_home";
const ROAD = "hills_road";
const HALL = "stone_hall";
const INK = "#4a2c18";
const GEHAZI = "youth_rust";

/* ---------- On the road ---------- */
const TRIP = 13;
// The donkey's load rides on its back: folded fine clothes, or two sacks of earth.
const gifts = (x) => paint(`<g stroke="${INK}" stroke-width="1.600" stroke-linejoin="round"><path d="M${x - 20} 164 q -3 -9 3 -10 h 34 q 6 1 3 10 Z" fill="#8e3b5e"/><path d="M${x - 18} 154 q -3 -8 3 -9 h 30 q 6 1 3 9 Z" fill="#3f7f8c"/><path d="M${x - 15} 145 q -3 -7 3 -8 h 24 q 6 1 3 8 Z" fill="#e3b04b"/><path d="M${x - 4} 137 L ${x - 5} 164 M${x + 5} 137 L ${x + 5} 164" stroke="#f4ead2" stroke-width="2.200"/></g>`);
const sacks = (x) => paint(`<g stroke="${INK}" stroke-width="1.600" stroke-linejoin="round" fill="#a9825a"><path d="M${x - 19} 166 C ${x - 23} 150, ${x - 15} 142, ${x - 10} 140 L ${x - 13} 134 H ${x - 1} L ${x - 4} 140 C ${x + 2} 143, ${x + 5} 152, ${x + 1} 166 Z"/><path d="M${x - 1} 167 C ${x - 5} 152, ${x + 2} 144, ${x + 7} 142 L ${x + 4} 136 H ${x + 16} L ${x + 13} 142 C ${x + 20} 145, ${x + 23} 154, ${x + 18} 167 Z"/><path d="M${x - 12} 140 h10 M${x + 5} 142 h10" stroke="#6b4423"/></g>`);
const setsOut = () => downTheRoad(TRIP, GREEN_ROAD, [
  ["donkey", 124, 88, 194, [gifts(116)]], ["horse", 300, 122], ["naaman_ill", 212, 112], ["servant_purse", 48, 96],
], { hop: 1.2 });
const COMES = 12;
const comesToTheHouse = () => at(HOUSE,
  // He rides up in his chariot, gets down, and goes to the door.
  walking(COMES, [
    together(onFoot(COMES, "chariot_naaman", 460, 194, 270, [0.2, 5], { flip: true }), { held: [0, 0, 0], at: { "0-52": [0, 0, 1], "56-100": [0, 0, 0] } }),
    put("chariot_empty_walk_a", 460, 194, 270, { ...still, flip: true, held: [0, 0, 1], at: { "0-52": [0, 0, 0], "56-100": [0, 0, 1] } }),
  ], [[0.2, 460, 194], [5, 266, 194]], { step: 0.36, hop: 0.8, held: [-194, 0] }),
  walking(COMES, [put("naaman_ill", 262, 190, 112, { ...LEFT, ...still })], [[6.3, 262, 190], [8.4, 104, 196]], { step: 0.36, hop: 2.4, inside: "start", held: [-158, 6, 1] }),
);
const STOMPS = 11;
const goesAwayAngry = () => at(ROAD,
  someone("servant_purse", 60, { size: 96, y: 184 }), someone(GEHAZI + "_sad", 112, { size: 96, y: 184 }),
  walking(STOMPS, [put("naaman_angry", 176, 194, 116, { ...still, mood: "blush" })], [[0.8, 176, 194], [7.6, 292, 194]], { step: 0.42, hop: 5, held: [60, 0] }),
);

/* ---------- Seven times in the Jordan ---------- */
const DIP = 2.5; // seconds for each time
const FIRST = 1.4;
const WASHES = FIRST + DIP * 7 + 3.4;
const LINE = 124; // where the water comes to on him
const X = 208;
const HEALED = FIRST + DIP * 6.45; // under the water for the seventh time
const depth = (t) => {
  const s = (t - FIRST) / DIP;
  if (s < 0 || s >= 7) return 0;
  const part = s % 1;
  return part < 0.8 ? 66 * Math.sin((Math.PI * part) / 0.8) ** 0.9 : 0;
};
const under = (y) => LINE - y;
const bather = (name, shows, held) =>
  together([put(name, X, 160, 102, { ...air, ...still })], {
    pace: "linear", held: [0, 0, held, 1, 0, under(0)],
    at: timeline(WASHES)([...fromTo(0, HEALED - 0.02, 96), ...fromTo(HEALED + 0.02, WASHES, 24)], (t) => [0, depth(t), shows(t) ? 1 : 0, 1, 0, under(depth(t))]),
  });
const count = (n) => `<circle cx="310" cy="42" r="24" fill="#fffaf0" stroke="#7a2f5c" stroke-width="3"/><text x="310" y="53" text-anchor="middle" font-size="31" font-weight="700" fill="#7a2f5c" font-family="Georgia, 'Times New Roman', serif">${n}</text>`;
const drops = (x) => `<g fill="#e8f8ff" stroke="#8fc9e4" stroke-width=".8">${[[-34, 6, 3], [-22, -8, 2.4], [-8, -14, 2], [9, -13, 2.4], [23, -7, 2], [35, 5, 3]].map(([dx, dy, r]) => `<path d="M${x + dx} ${LINE + dy - r * 2} q ${r * 1.4} ${r * 2.2} 0 ${r * 3} q ${-r * 1.4} ${-r * 0.8} 0 ${-r * 3} Z"/>`).join("")}</g>`;
const DIPS = Array.from({ length: 7 }, (_, i) => FIRST + DIP * i);
const UP = DIP * 0.62; // from going down to coming up
// Seconds since the last time that something happened `after` going down (less than 0 before the first).
const sinceDip = (t, after) => t - after - (DIPS.filter((goes) => goes + after <= t).pop() ?? DIPS[0]);
const dipsSevenTimes = () => at("river_bank",
  someone("servant_empty_hands", 58, { size: 104 }),
  bather("naaman_ill", (t) => t < HEALED, 0), bather("naaman", (t) => t > HEALED, 1),
  paint(`<path d="M${X - 48} ${LINE} q 12 -4 24 0 t 24 0 t 24 0 t 24 0" fill="none" stroke="#eefaff" stroke-width="2.400" stroke-linecap="round"/><path d="M${X - 34} ${LINE + 8} q 11 -3 22 0 t 22 0 t 22 0" fill="none" stroke="#dcf2fb" stroke-width="1.600" stroke-linecap="round"/>`, { loop: "drift" }),
  // Rings spread on the water as he goes down, drops fall as he comes up, and the count goes on.
  paint(`<ellipse cx="${X}" cy="${LINE + 2}" rx="34" ry="8" fill="none" stroke="#f4fcff" stroke-width="2.200"/>`, { around: [X, LINE + 2], held: [0, 0, 0], at: timeline(WASHES)([0, ...DIPS.flatMap((goes) => [goes + 0.5, goes + 0.6, goes + 1.4, goes + 2.2]).filter((t) => t < WASHES), WASHES], (t) => { const s = sinceDip(t, 0.5); return [0, 0, s > 0.05 && s < 1 ? 0.9 : 0, s < 0.15 || s > 1.75 ? 0.8 : s < 1 ? 1.5 : 2]; }) }),
  paint(drops(X), { around: [X, LINE], held: [0, 0, 0], at: timeline(WASHES)([0, ...DIPS.flatMap((goes) => [0, MOMENT, 0.45, 0.8].map((more) => goes + UP + more)), WASHES], (t) => { const s = sinceDip(t, UP); return [0, s < 0.2 ? 4 : s < 0.6 ? -14 : 6, s > 0 && s < 0.6 ? 1 : 0, s < 0.2 ? 0.7 : 1.1]; }) }),
  together([inTurn(WASHES, DIPS.map((_, i) => paint(count(i + 1))), { turns: [[0, 0], ...DIPS.map((goes, i) => [goes + UP, i])], held: 6 })], { around: [310, 42], held: [0, 0, 1], at: timeline(WASHES)([0, ...DIPS.flatMap((goes) => [goes + UP, goes + UP + MOMENT, goes + UP + 0.3]), WASHES], (t) => { const s = sinceDip(t, UP); return [0, 0, s > 0 ? 1 : 0, s > 0 && s < 0.2 ? 1.25 : 1]; }) }),
);

/* ---------- Home again, and Gehazi ---------- */
const HOME = 12;
const goesHomeGlad = () => downTheRoad(HOME, [...GREEN_ROAD].reverse(), [
  ["donkey", 130, 88, 194, [sacks(122)]], ["donkey", 40, 88, 194, [sacks(32)]], ["horse", 304, 120], ["naaman", 220, 112],
], { hop: 1.2 });
const RUNS = 11;
const gehaziRuns = () => at(ROAD,
  put("chariot_empty_walk_a", 292, 188, 250, still), someone("naaman", 186, { size: 112, ...LEFT }),
  walking(RUNS, [put(GEHAZI, -40, 194, 98, still)], [[0.4, -40, 194], [4.2, 112, 194]], { step: 0.24, hop: 6, held: [152, 0] }),
);

const PAGES = [
  { from: 1, words: "Naaman is a great and brave commander in the land of Aram. The king thinks very highly of him.", seconds: 10, parts: at("palace_windows", someone("soldier_standing", 84, { size: 106 }), someone("naaman_ill", 180, { size: 126 }), someone("soldier_standing", 282, { size: 106, ...LEFT })) },
  { from: 1, words: "But Naaman has a disease on his skin called leprosy, and nobody can make it better.", seconds: 10, parts: at("palace_windows", someone("naaman_sad", 180, { size: 130 })) },
  { from: 2, words: "A young girl from Israel works for Naaman’s wife. She was taken far away from her home.", seconds: 10, parts: at("home_room", someone("girl_standing", 134, { size: 90 }), someone("young_woman_standing_gold", 226, { size: 112, ...LEFT })) },
  { from: 3, words: "She wants to help. If only Naaman would go to the prophet in Israel, she says, he would be made well!", seconds: 10, parts: at("home_room", someone("girl_joyful", 128, { size: 92 }), someone("young_woman_worried_gold", 206, { size: 112, ...LEFT }), someone("naaman_sad", 290, { size: 116, ...LEFT })) },
  { from: 5, words: "So Naaman sets out for Israel. He takes a letter from his king, and silver, gold and fine clothes.", seconds: TRIP, parts: setsOut() },
  { from: 7, words: "The king of Israel reads the letter, and he is very upset. “Am I God?” he asks. He cannot make anyone well!", seconds: 11, parts: at(HALL, someone("king_red_sad", 128, { size: 124 }), someone("naaman_sad", 246, { size: 116, ...LEFT })) },
  { from: 8, words: "Elisha, the man of God, hears about it. “Please let the man come to me,” he tells the king.", seconds: 10, parts: at(HOUSE, someone("elisha", 146, { size: 118 }), someone(GEHAZI, 246, { size: 98, ...LEFT })) },
  { from: 9, words: "Naaman comes to Elisha’s house with his horses and chariots, and he stands at the door.", seconds: COMES, parts: comesToTheHouse() },
  { from: 10, words: "Elisha sends someone out to tell him, “Go and wash yourself seven times in the Jordan.” Then he will be well.", seconds: 11, parts: at(HOUSE, someone(GEHAZI, 116, { size: 100 }), someone("naaman_sad", 224, { size: 116, ...LEFT }), put("horse", 312, 190, 118, { loop: "nod", ...LEFT })) },
  { from: 11, words: "Naaman is angry! He thought Elisha would come out and pray for him. The rivers at home are better, he says, and off he goes.", seconds: STOMPS, parts: goesAwayAngry() },
  { from: 13, words: "But his servants talk to him kindly. If it were something hard, he would do it. So why not just wash and be clean?", seconds: 11, parts: at(ROAD, someone("servant_purse", 82, { size: 100 }), someone("servant_empty_hands", 142, { size: 102 }), someone("naaman_sad", 242, { size: 118, ...LEFT })) },
  { from: 14, words: "So Naaman goes down into the Jordan River. One, two, three, four, five, six, seven times he dips in the water!", seconds: WASHES, parts: dipsSevenTimes() },
  { from: 14, words: "His skin is well again, as smooth as the skin of a little child! He is clean.", seconds: 10, parts: at("river_bank", someone("servant_empty_hands", 82, { size: 102 }), someone("naaman", 180, { size: 126 }), someone("servant_purse", 276, { size: 100, ...LEFT })) },
  { from: 15, words: "Naaman hurries back to Elisha. Now he knows that “there is no God in all the earth except in Israel.”", seconds: 11, parts: at(HOUSE, someone("elisha", 124, { size: 118 }), someone("naaman", 232, { size: 118, ...LEFT })) },
  { from: 16, words: "He wants to give Elisha a gift to thank him. “I will not accept it,” Elisha says.", seconds: 11, parts: at(HOUSE, someone("elisha", 104, { size: 118 }), put("silver_coins", 172, 194, 40, still), someone("naaman", 246, { size: 118, ...LEFT })) },
  { from: 17, words: "Naaman takes some earth from Israel home with him. From now on he will worship only the LORD. “Go in peace,” Elisha says.", seconds: HOME, parts: goesHomeGlad() },
  { from: 20, words: "But Elisha’s servant Gehazi wants the gifts for himself. He runs after Naaman and tells him a lie to get them.", seconds: RUNS, parts: gehaziRuns() },
  { from: 25, words: "Then Gehazi lies to Elisha too. But Elisha knows what he did. Now Gehazi has the skin disease.", seconds: 11, parts: at("home_room", someone("elisha_sad", 118, { size: 118 }), someone(GEHAZI + "_sad", 232, { size: 100, ...LEFT, mood: "pale" })) },
];
export const naamanInTheRiver = (chapter) =>
  storybook(chapter, "naaman", "Naaman is a great commander, but he has a skin disease. A young girl tells of God's prophet in Israel. Elisha sends word to wash in the Jordan seven times. Naaman is angry at first, but then he dips in the water, and God makes him well.", PAGES);
