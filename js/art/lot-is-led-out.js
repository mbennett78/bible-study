// Far behind Lot and his daughters the city burns, and his wife is a pillar of salt (Genesis 19:24-26).
import { backdrop, paint, put } from "./picture-book.js";
import { timeline, walking } from "./real-motion.js";
import { shine } from "./scenery.js";

const still = { loop: "" };
export const FAR_OFF = 13;
const CITY = [70, 98];
const SALT = '<path d="M-9 0 C-8 -14 -8 -26 -6 -37 C-6 -45 6 -45 6 -37 C8 -26 8 -14 9 0 Z" fill="#f4f1ea" stroke="#8d8274" stroke-width="1.6" stroke-linejoin="round"/><path d="M-3 -34 C-4 -22 -4 -12 -5 -3" stroke="#d5cec0" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M-14 1 C-8 -5 8 -5 14 1 Z" fill="#ece6d8" stroke="#8d8274" stroke-width="1.2"/>';
const smoke = (x, size) =>
  put("far_smoke", x, CITY[1], size, { ...still, shade: false, pace: "linear", around: [x, CITY[1]], held: [0, 0, 0.85, 1],
    at: timeline(FAR_OFF)([0, 4.5, 9, FAR_OFF], (t) => [0, 0, 0.85, 0.62 + 0.38 * Math.min(1, t / 9)]) });
export const farOff = () => {
  const walkers = [["man_blue_sad", 190, 108], ["girl_scared", 146, 86], ["girl_scared", 110, 82]];
  const far = 90;
  return [
    backdrop("desert_dusk"),
    paint(shine(CITY[0], CITY[1], 62, "#ff9a4a", 0.6), { loop: "glow" }),
    smoke(74, 92),
    paint(`<g transform="translate(38 142)">${SALT}</g>`),
    walking(FAR_OFF, walkers.map(([name, x, size]) => put(name, x, 194, size, still)), [[0.8, 180, 194], [6.4, 180 + far, 194]], { step: 0.56, hop: 1.4, held: [far, 0] }),
  ];
};

// The next morning Abraham looks down from far away and sees the smoke go up (Genesis 19:27-28).
export const smokeOnThePlain = () => [
  backdrop("mountain_top"),
  ...[[238, 62], [262, 50]].map(([x, size]) => put("far_smoke", x, 112, size, { ...still, shade: false, pace: "linear", around: [x, 112], held: [0, 0, 0.9, 1],
    at: timeline(FAR_OFF)([0, 6, FAR_OFF], (t) => [0, 0, 0.9, 0.78 + (0.22 * t) / FAR_OFF]) })),
  put("abraham", 110, 194, 122),
];
