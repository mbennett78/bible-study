// The moving scenes in the story of Esther, for its pages in pages-full-stories.js.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { music } from "./friends-in-the-fire.js";
import { MOMENT, strides, timeline, traveling, walking } from "./real-motion.js";
import { crowd, prop, shine } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const INK = "#5b3a1e";
const THRONE = "palace_throne";
const PALACE = "persian_palace_room";
const CITY = "ancient_city_street";
const GATE = "ancient_fortress_gate";
const scene = (seconds, place, ...parts) => ({ seconds, parts: [backdrop(place), ...parts] });

const rides = (seconds, rider, [x, y, size], [start, end], far, step = 0.3) =>
  strides(seconds, rider, [[start, x, y], [end, x + far, y]], size * 1.45, { step, hop: step < 0.25 ? 3 : 1.2, held: [far, 0] });

export const vashtiIsSentFor = scene(11, PALACE,
  someone("vashti", 250, { size: 120, ...LEFT }),
  ...traveling(11, [["servant_male_jug", 116 - 170, 108]], 170, [0.3, 5.4]),
);

export const mordecaiWalksBy = scene(13, GATE,
  walking(13, [put("man_green", 60, 196, 116, still)], [[0.4, 60, 196], [8.5, 268, 196]], { step: 0.6, hop: 1.4, held: [120, 0] }),
);

const CROWN = prop("crown", -30, -22, 60, 35);
const CROWNED = 6;
const QUEEN = 240;
const crownAt = (t) => {
  const [x, y] = t < 1 ? [133, 105] : t < 5 ? [207, 105] : t < CROWNED ? [214, 95] : [QUEEN, 93];
  return [x, y, t > CROWNED ? 0 : 1, 0.9];
};
export const estherIsCrowned = scene(12, THRONE,
  walking(12, [put("king_arm_out", 84, 191, 134, still)], [[0.5, 84, 191], [4, 158, 191]], { step: 0.6, hop: 1.4, held: [74, 0] }),
  paint(shine(QUEEN, 104, 96, "#fff0b8", 0.8), { held: [0, 0, 1], at: timeline(12)([0, CROWNED, CROWNED + 1.5, 12], (t) => [0, 0, t > CROWNED ? 1 : 0]) }),
  put("young_woman_joyful_plum", QUEEN, 196, 103, { ...LEFT, ...still, held: [0, 0, 0], at: timeline(12)([0, CROWNED, CROWNED + MOMENT, 12], (t) => [0, 0, t > CROWNED ? 0 : 1]) }),
  put("esther_relieved", QUEEN, 196, 109, { ...LEFT, loop: "breathe", held: [0, 0, 1], at: timeline(12)([0, CROWNED, CROWNED + MOMENT, 12], (t) => [0, 0, t > CROWNED ? 1 : 0]) }),
  // He carries it over on his open hand and sets it on her head.
  paint(CROWN, { around: [0, 0], held: [QUEEN, 93, 0], at: timeline(12)([0, 0.5, 4, 4.6, 5.3, CROWNED, CROWNED + MOMENT, 12], crownAt) }),
);

const GALLOP = 11;
export const ridersCarryLetters = scene(GALLOP, CITY,
  someone("young_woman_worried_rust", 268, { size: 100, y: 176, ...LEFT }), someone("man_green_sad", 326, { size: 106, y: 178, ...LEFT }),
  rides(GALLOP, "rider_rust", [-70, 196, 104], [0.3, 7], 230, 0.2),
);

export const estherGoesIn = scene(13, THRONE,
  someone("king_red", 92, { size: 124 }),
  walking(13, [put("esther_worried", 410, 196, 116, { ...still, ...LEFT })], [[0.6, 410, 196], [8.4, 262, 196]], { step: 0.95, hop: 1, held: [-148, 0] }),
);

const SCEPTER = prop("scepter", -11, -57, 22, 75);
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
  rides(14, "mordecai_riding", [-170, 196, 118], [0.300, 11], 346, 0.560),
);

export const hamanHurriesHome = scene(11, GATE,
  someone("man_green", 272, { size: 116 }),
  walking(11, [put("man_blue_sad", 200, 196, 112, { ...still, ...LEFT })], [[0.800, 200, 196], [6, 74, 196]], { step: 0.300, hop: 3.600, held: [-126, 0] }),
);

export const goodNewsRides = scene(12, GATE,
  rides(12, "rider_rust", [-60, 184, 96], [0.300, 7], 330, 0.200), rides(12, "rider_green", [-90, 197, 108], [1.200, 8.400], 210, 0.200),
);

export const mordecaiComesOut = scene(13, CITY,
  paint(crowd(180, 150, 340, "glad")),
  someone("young_woman_joyful_blue", 42, { size: 102, y: 180 }), someone("girl_joyful", 96, { size: 82, y: 184 }),
  someone("old_man_joyful", 322, { size: 106, y: 184, ...LEFT }), someone("young_man_joyful_rust", 270, { size: 104, y: 180, ...LEFT }),
  ...traveling(13, [["mordecai_royal", 184 - 260, 120]], 260, [0.300, 8]),
  ...music(13, [[70, 84, 2], [292, 82, 4], [120, 92, 7], [326, 78, 9]]),
);

export const feastOfJoy = scene(13, CITY,
  paint(crowd(180, 144, 340, "glad")),
  ...[["old_man_joyful", 76], ["girl_joyful", 136, { size: 92 }], ["mordecai_royal", 192], ["young_woman_joyful_gold", 250, LEFT], ["young_man_joyful_rust", 304, LEFT]].map(([name, x, options]) => someone(name, x, { size: 108, y: 178, shade: false, ...options })),
  put("feast_table", 180, 207, 270, { ...still, shade: false }),
  ...music(13, [[104, 86, 1], [276, 84, 3.500], [170, 96, 6], [330, 82, 8.500]]),
);
