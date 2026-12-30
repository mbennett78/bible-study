// The moving scenes in the story of Esther, for its pages in pages-full-stories.js.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { music } from "./friends-in-the-fire.js";
import { MOMENT, onFoot, timeline, traveling, walking } from "./real-motion.js";
import { shine } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const INK = "#5b3a1e";
const THRONE = "palace_throne";
const PALACE = "persian_palace_room";
const CITY = "ancient_city_street";
const GATE = "ancient_fortress_gate";
const scene = (seconds, place, ...parts) => ({ seconds, parts: [backdrop(place), ...parts] });

// A rider sits behind the horse's back, so the horse hides their legs.
const rides = (seconds, rider, [x, y, size], [start, end], far, step = 0.3) =>
  walking(seconds, [put(rider, x - 6, y - 24, size * 0.94, { ...still, shade: false }), ...onFoot(seconds, "horse", x, y, size, [start, end], { step })], [[start, x, y], [end, x + far, y]], { step, hop: step < 0.25 ? 3.4 : 1.4, held: [far, 0] });

export const vashtiIsSentFor = scene(11, PALACE,
  someone("vashti", 250, { size: 120, ...LEFT }),
  ...traveling(11, [["servant_male_jug", 116 - 170, 108]], 170, [0.3, 5.4]),
);

export const mordecaiWalksBy = scene(13, GATE,
  walking(13, [put("man_green", 60, 196, 116, still)], [[0.4, 60, 196], [8.5, 268, 196]], { step: 0.6, hop: 1.4, held: [120, 0] }),
);

const CROWN = `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"><path d="M-22 6 L -26 -12 L -13 -3 L 0 -18 L 13 -3 L 26 -12 L 22 6 Q 0 12 -22 6 Z" fill="#f0bf3c"/><circle cx="0" cy="-3" r="3.4" fill="#7b4fa3"/><circle cx="-13" cy="1" r="2" fill="#c5342b"/><circle cx="13" cy="1" r="2" fill="#c5342b"/></g>`;
const CROWNED = 6;
const QUEEN = 240;
// He stands one step up, so his hand reaches the top of her head.
const STEP_UP = `<g stroke="#a8713a" stroke-width="1.2" stroke-linejoin="round"><path d="M-4 172 H190 L204 186 H-4 Z" fill="#e6b877"/><path d="M-4 186 H204 V197 H-4 Z" fill="#c98f52"/><path d="M58 186 V197 M132 186 V197" fill="none"/></g>`;
const crownAt = (t) => {
  const [x, y] = t < 1 ? [129, 102] : t < 5 ? [203, 102] : t < CROWNED ? [212, 90] : [QUEEN, 88];
  return [x, y, t > CROWNED ? 0 : 1, 0.9];
};
export const estherIsCrowned = scene(12, THRONE,
  paint(STEP_UP),
  walking(12, [put("king_arm_out", 84, 181, 124, still)], [[0.5, 84, 181], [4, 158, 181]], { step: 0.6, hop: 1.4, held: [74, 0] }),
  paint(shine(QUEEN, 104, 96, "#fff0b8", 0.8), { held: [0, 0, 1], at: timeline(12)([0, CROWNED, CROWNED + 1.5, 12], (t) => [0, 0, t > CROWNED ? 1 : 0]) }),
  put("young_woman_joyful_plum", QUEEN, 196, 112, { ...LEFT, ...still, held: [0, 0, 0], at: timeline(12)([0, CROWNED, CROWNED + MOMENT, 12], (t) => [0, 0, t > CROWNED ? 0 : 1]) }),
  put("esther_relieved", QUEEN, 196, 118, { ...LEFT, loop: "breathe", held: [0, 0, 1], at: timeline(12)([0, CROWNED, CROWNED + MOMENT, 12], (t) => [0, 0, t > CROWNED ? 1 : 0]) }),
  // He carries it over on his open hand and sets it on her head.
  paint(CROWN, { around: [0, 0], held: [QUEEN, 88, 0], at: timeline(12)([0, 0.5, 4, 4.6, 5.3, CROWNED, CROWNED + MOMENT, 12], crownAt) }),
);

const GALLOP = 11;
export const ridersCarryLetters = scene(GALLOP, CITY,
  someone("young_woman_worried_rust", 268, { size: 100, y: 176, ...LEFT }), someone("man_green_sad", 326, { size: 106, y: 178, ...LEFT }),
  rides(GALLOP, "youth_rust", [-70, 196, 104], [0.3, 7], 230, 0.2),
);

export const estherGoesIn = scene(13, THRONE,
  someone("king_red", 92, { size: 124 }),
  walking(13, [put("esther_worried", 410, 196, 116, { ...still, ...LEFT })], [[0.6, 410, 196], [8.4, 262, 196]], { step: 0.95, hop: 1, held: [-148, 0] }),
);

const SCEPTER = `<g stroke="${INK}" stroke-width="1.400" stroke-linejoin="round"><path d="M-2.400 14 V -40 h4.800 V 14 Z" fill="#e9b638"/><circle cx="0" cy="-46" r="7" fill="#f6d257"/><path d="M-5 -38 h10" stroke-width="2.600"/></g>`;
const FIST = `<g stroke="${INK}" stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round"><path d="M-8 3 Q -7 -6 0 -6.500 Q 7 -6.500 7 0 Q 7 6 0 6.500 Q -6 7 -8 3 Z" fill="#dd9f63"/><path d="M1 -2.600 h5.400 M1 1.200 h5.600" fill="none"/></g>`;
const HAND = [161, 126];
// He holds it out, she comes near and stops, and then she puts out her hand and touches its tip.
const TOUCH = 5.4;
const beforeTouch = (t) => [0, 0, t > TOUCH ? 0 : 1];
const afterTouch = (t) => [0, 0, t > TOUCH ? 1 : 0];
export const scepterHeldOut = scene(12, THRONE,
  put("king_holding_scepter", 118, 196, 124, still),
  // The scepter turns inside his closed hand, which never moves.
  paint(SCEPTER, { around: [0, 0], held: [...HAND, 1, 0.88, 119], at: timeline(12)([0, 0.8, 1.9, 12], (t) => [...HAND, 1, 0.88, t < 1 ? 6 : 119]) }),
  paint(FIST, { around: [0, 0], held: HAND, at: timeline(12)([0, 12], () => HAND) }),
  paint(shine(196, 146, 26, "#ffe9a8", 0.8), { held: [0, 0, 1], at: timeline(12)([0, TOUCH, TOUCH + 0.6, 12], afterTouch) }),
  together([walking(12, [put("esther_relieved", 304, 196, 116, { ...still, ...LEFT })], [[2.2, 304, 196], [4.8, 240, 196]], { step: 0.9, hop: 1, held: [-64, 0] })],
    { held: [0, 0, 0], at: timeline(12)([0, TOUCH, TOUCH + MOMENT, 12], beforeTouch) }),
  put("esther_reaching", 240, 196, 116, { ...still, ...LEFT, held: [0, 0, 1], at: timeline(12)([0, TOUCH, TOUCH + MOMENT, 12], afterTouch) }),
);

export const mordecaiRides = scene(14, CITY,
  someone("young_woman_joyful_gold", 40, { size: 92, y: 166 }), someone("old_man_joyful", 330, { size: 96, y: 166, ...LEFT }),
  walking(14, [put("man_blue_sad", -60, 196, 110, still)], [[0.300, -60, 196], [11, 286, 196]], { step: 0.560, hop: 2, held: [346, 0] }),
  rides(14, "mordecai_royal", [-170, 196, 118], [0.300, 11], 346, 0.560),
);

export const hamanHurriesHome = scene(11, GATE,
  someone("man_green", 272, { size: 116 }),
  walking(11, [put("man_blue_sad", 200, 196, 112, { ...still, ...LEFT })], [[0.800, 200, 196], [6, 74, 196]], { step: 0.300, hop: 3.600, held: [-126, 0] }),
);

export const goodNewsRides = scene(12, GATE,
  rides(12, "youth_rust", [-60, 184, 96], [0.300, 7], 330, 0.200), rides(12, "young_man_standing", [-90, 197, 108], [1.200, 8.400], 210, 0.200),
);

export const mordecaiComesOut = scene(13, CITY,
  someone("young_woman_joyful_blue", 42, { size: 102, y: 180 }), someone("girl_joyful", 96, { size: 82, y: 184 }),
  someone("old_man_joyful", 322, { size: 106, y: 184, ...LEFT }), someone("young_man_joyful_rust", 270, { size: 104, y: 180, ...LEFT }),
  ...traveling(13, [["mordecai_royal", 184 - 260, 120]], 260, [0.300, 8]),
  ...music(13, [[70, 84, 2], [292, 82, 4], [120, 92, 7], [326, 78, 9]]),
);

export const feastOfJoy = (cloth) => scene(13, CITY,
  paint(cloth), someone("old_man_joyful", 74, { size: 108 }), someone("girl_joyful", 128, { size: 84 }), put("flatbread_plate", 182, 190, 46, still),
  someone("young_woman_joyful_gold", 242, { size: 106, ...LEFT }), someone("young_man_joyful_rust", 308, { size: 108, ...LEFT }),
  ...music(13, [[104, 86, 1], [276, 84, 3.500], [170, 96, 6], [330, 82, 8.500]]),
);
