// God chooses David, the youngest of Jesse's sons, and David plays his harp for King Saul (1 Samuel 16).
import { music } from "./friends-in-the-fire.js";
import { backdrop, paint, put, someone, storybook } from "./picture-book.js";
import { MOMENT, onFoot, timeline, traveling, walking } from "./real-motion.js";
import { beam, shaded, shine } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const INK = "#4a2c18";
const HILLS = "hill_country_olive_fig_trees";
const SAMUEL = "elder_red";
const JESSE = "old_man_joyful";

// The horn of oil, lying in an open hand at (0, 0) with its wide end to the right.
const HORN = shaded(["#f3e2ba", "#d9b780", "#a97a45"], (bone) => `<path d="M-15 -4 C -10 4, 6 6, 17 -4 L 20 -14 C 8 -7, -4 -6, -13 -9 Z" fill="${bone}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/><ellipse cx="18.500" cy="-9" rx="3" ry="5.6" transform="rotate(14 18.500 -9)" fill="#6b4423" stroke="${INK}" stroke-width="1.3"/><path d="M-6 -7.500 V 1.500 M4 -7.500 V 1.500" stroke="#7a2f5c" stroke-width="1.8"/>`);
// Samuel holds it out in his open hand; `flip` when he faces right.
const palm = (x, y, size, flip) => [x + (flip ? 0.36 : -0.36) * size, y - 0.475 * size];
const samuelWithHorn = (x, size) => {
  const [px, py] = palm(x, 194, size, true);
  return [someone(SAMUEL, x, { y: 194, size, ...LEFT, loop: "" }), paint(`<g transform="translate(${px} ${py})">${HORN}</g>`)];
};

/* ---------- Jesse's sons ---------- */
const PASS = 14;
const SONS = [["man_blue", 112], ["young_man_standing_gold", 104], ["young_man_standing", 102], ["silas", 102], ["young_man_standing_blue", 98], ["simeon", 98], ["youth_rust", 92]];
const sonsPass = () => at(HILLS,
    ...traveling(PASS, SONS.map(([name, size], i) => [name, -50 - i * 66, size, 172]), 880, [0.2, 13.6], { held: 420 }),
  someone(JESSE, 44, { y: 200, size: 104 }), someone(SAMUEL, 316, { y: 200, size: 116 }),
);

/* ---------- David comes ---------- */
const COMES = 13;
const FLOCK = [[40, 168, 40], [88, 178, 44], [30, 194, 50], [330, 176, 44]];
const outWithTheSheep = () => at("green_pasture",
  ...FLOCK.map(([x, y, size], i) => put("sheep_walk_a", x, y, size, { loop: "nod", wait: i * 1.3, flip: i % 2 === 1 })),
  put("david", 156, 192, 98, { loop: "breathe" }),
  walking(COMES, [put("young_man_standing_blue", 400, 194, 96, { ...LEFT, ...still })], [[0.8, 400, 194], [5, 232, 194]], { step: 0.27, hop: 5, held: [-168, 0] }),
);
const ARRIVES = 12;
const heIsTheOne = () => at(HILLS,
  paint(beam(196, 150), { held: [0, 0, 1], at: timeline(ARRIVES)([0, 5, 7, ARRIVES], (t) => [0, 0, t < 6 ? 0 : 1]) }),
  someone(JESSE, 330, { size: 108, ...LEFT }), someone(SAMUEL, 66, { size: 118, ...LEFT }),
  walking(ARRIVES, [put("david", 400, 196, 90, { ...LEFT, ...still })], [[0.3, 400, 196], [5, 196, 196]], { step: 0.4, hop: 3, held: [-204, 0] }),
);
const POURS = 13;
const pours = () => {
  const [size, x, y] = [130, 118, 180];
  const [px, py] = palm(x, y, size, true);
  const [ox, oy] = [px + 24, py - 1]; // where the oil leaves the horn
  return at(HILLS,
    paint(beam(ox, 150), { held: [0, 0, 1], at: timeline(POURS)([0, 5, 8, POURS], (t) => [0, 0, t < 6 ? 0 : 1]) }),
    ...[["man_blue", 24, 88], ["simeon", 250, 84], ["young_man_standing", 288, 84], ["silas", 326, 86]].map(([name, sx, big]) => someone(name, sx, { y: 166, size: big, flip: sx > 200 })),
    someone(JESSE, 338, { size: 104, ...LEFT }),
    someone("david", ox + 6, { y: 198, size: 74, ...LEFT }),
    put(SAMUEL, x, y, size, { ...LEFT, ...still }),
    // The oil runs down in a thin golden stream onto his hair.
    paint(`<path d="M${ox} ${oy} C ${ox + 5} ${oy + 3}, ${ox + 5} ${oy + 9}, ${ox + 5} ${oy + 17} M${ox + 5} ${oy + 17} C ${ox - 1} ${oy + 19}, ${ox - 4} ${oy + 23}, ${ox - 6} ${oy + 29} M${ox + 5} ${oy + 17} C ${ox + 11} ${oy + 19}, ${ox + 14} ${oy + 23}, ${ox + 15} ${oy + 28}" fill="none" stroke="#b8791f" stroke-width="4.600" stroke-linecap="round"/><path d="M${ox} ${oy} C ${ox + 5} ${oy + 3}, ${ox + 5} ${oy + 9}, ${ox + 5} ${oy + 17} M${ox + 5} ${oy + 17} C ${ox - 1} ${oy + 19}, ${ox - 4} ${oy + 23}, ${ox - 6} ${oy + 29} M${ox + 5} ${oy + 17} C ${ox + 11} ${oy + 19}, ${ox + 14} ${oy + 23}, ${ox + 15} ${oy + 28}" fill="none" stroke="#f6c945" stroke-width="3" stroke-linecap="round"/>`,
      { held: [0, 0, 1], at: timeline(POURS)([0, 2.8, 2.8 + MOMENT, 8.4, 9, POURS], (t) => [0, 0, t > 2.8 && t < 8.6 ? 1 : 0]) }),
    paint(`<g transform="translate(${px} ${py})">${HORN}</g>`, { around: [px, py], held: [0, 0, 1, 1, 38], at: timeline(POURS)([0, 1.6, 2.8, 8.4, 9.6, POURS], (t) => [0, 0, 1, 1, t > 2 && t < 9 ? 38 : 0]) }),
  );
};

/* ---------- The king's harp player ---------- */
const TRIP = 13;
const FAR = 300;
const setsOff = () => at("wilderness_desert_road",
  walking(TRIP, [
    ...onFoot(TRIP, "donkey", 150 - FAR, 193, 92, [0.3, 10.5]),
    put("bread_basket", 140 - FAR, 156, 34, { shade: false, ...still }),
  ], [[0.3, 150 - FAR, 193], [10.5, 166, 193]], { step: 0.72, hop: 0.8, held: [FAR, 0] }),
  ...traveling(TRIP, [["david", 224 - FAR, 94], ["goat", 66 - FAR, 54, 197]], FAR + 16, [0.3, 10.5], { held: FAR }),
);
const PLAYS = 14;
const playsForSaul = () => at("stone_hall",
  paint(shine(120, 120, 120, "#ffe9ae", 0.7), { held: [0, 0, 1], at: timeline(PLAYS)([0, 5, 9, PLAYS], (t) => [0, 0, t < 6 ? 0 : 1]) }),
  // He is troubled, and then the music helps him.
  put("saul_sad_on_throne", 252, 196, 128, { ...still, held: [0, 0, 0], at: timeline(PLAYS)([0, 8, 8 + MOMENT, PLAYS], (t) => [0, 0, t <= 8 ? 1 : 0]) }),
  put("saul_talking", 252, 196, 126, { ...LEFT, loop: "breathe", held: [0, 0, 1], at: timeline(PLAYS)([0, 8, 8 + MOMENT, PLAYS], (t) => [0, 0, t <= 8 ? 0 : 1]) }),
  someone("david", 112, { size: 106 }),
  ...music(PLAYS, [[144, 134, 0.6], [178, 104, 2], [150, 100, 3.4], [196, 128, 4.8], [166, 138, 6.2], [206, 98, 7.8], [128, 92, 9.2], [184, 120, 10.6]]),
);

const PAGES = [
  { from: 1, words: "“Fill your horn with oil and go,” the LORD tells Samuel. One of Jesse’s sons, in Bethlehem, will be the new king.", seconds: 10, parts: at("hills_dusk", paint(beam(180, 190), { loop: "glow" }), ...samuelWithHorn(164, 128)) },
  { from: 4, words: "Samuel comes to Bethlehem, and the leaders of the town are afraid. “Do you come in peace?” they ask. “In peace,” he says.", seconds: 11, parts: at("ancient_city_street", someone(SAMUEL, 92, { size: 118, ...LEFT }), someone("man_green_sad", 214, { size: 108, ...LEFT }), someone("reuben_worried", 272, { size: 104, ...LEFT }), someone("father_red_sad", 326, { size: 108 })) },
  { from: 6, words: "Jesse brings his sons. Samuel sees Eliab first, and he thinks that this must be the one!", seconds: 10, parts: at(HILLS, someone(SAMUEL, 78, { size: 114, ...LEFT }), someone("man_blue", 184, { size: 128, ...LEFT }), someone(JESSE, 266, { size: 108, ...LEFT }), someone("silas", 326, { size: 100, ...LEFT })) },
  { from: 7, words: "But God says no. People look at the outside of a person, “but the LORD sees the heart.”", seconds: 10, parts: at(HILLS, paint(beam(118, 180), { loop: "glow" }), someone(SAMUEL, 118, { size: 126, ...LEFT }), someone("man_blue", 262, { y: 178, size: 110, ...LEFT })) },
  { from: 8, words: "One after another, seven of Jesse’s sons walk past Samuel. “The LORD has not chosen any of these,” he says.", seconds: PASS, parts: sonsPass() },
  { from: 11, words: "“Are these all the sons you have?” asks Samuel. “There is still the youngest,” says Jesse, “but he is tending the sheep.”", seconds: 11, parts: at(HILLS, someone(SAMUEL, 122, { size: 122, ...LEFT }), someone(JESSE, 236, { size: 116, ...LEFT })) },
  { from: 11, words: "It is David! He is out in the fields with the sheep, and someone runs to get him.", seconds: COMES, parts: outWithTheSheep() },
  { from: 12, words: "David comes in from the fields. “Rise and anoint him,” the LORD tells Samuel, “for he is the one.”", seconds: ARRIVES, parts: heIsTheOne() },
  { from: 13, words: "Samuel pours the oil on David’s head while his brothers watch. From that day on, the Spirit of the LORD is with David.", seconds: POURS, parts: pours() },
  { from: 14, words: "The Spirit of the LORD has left King Saul, and now he is very troubled. His servants want to help him.", seconds: 11, parts: at("stone_hall", put("saul_sad_on_throne", 200, 196, 130, still), someone("servant_empty_hands", 76, { size: 102 }), someone("servant_male_jug", 318, { size: 98, ...LEFT })) },
  { from: 18, words: "“I have seen a son of Jesse of Bethlehem who knows how to play the harp,” says one of them. So Saul sends for David.", seconds: 11, parts: at("stone_hall", someone("servant_empty_hands", 118, { size: 106 }), someone("saul_talking", 238, { size: 124, ...LEFT })) },
  { from: 20, words: "Jesse sends gifts for the king: bread, wine and a young goat. David sets off, and a donkey carries the load.", seconds: TRIP, parts: setsOff() },
  { from: 21, words: "Saul loves David very much, and he asks Jesse to let him stay.", seconds: 10, parts: at("stone_hall", someone("saul_talking", 136, { size: 122 }), someone("david", 222, { size: 96, ...LEFT })) },
  { from: 23, words: "Whenever the king is troubled, David picks up his harp and plays. Then Saul feels better.", seconds: PLAYS, parts: playsForSaul() },
];
export const davidIsChosen = (chapter) =>
  storybook(chapter, "anointing", "God sends Samuel to Bethlehem to find a new king. Seven of Jesse's sons walk by, but God has chosen David, the youngest, who is out with the sheep. Samuel pours oil on his head. Then David plays his harp to help King Saul.", PAGES);
