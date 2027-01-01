// Far behind Lot and his daughters the city burns, and his wife is a pillar of salt (Genesis 19:24-26).
import { backdrop, paint, put } from "./picture-book.js";
import { timeline, walking } from "./real-motion.js";
import { shine } from "./scenery.js";

const still = { loop: "" };
export const FAR_OFF = 13;
const CITY = [70, 98];
const SALT = '<image href="img/kids/salt_pillar.webp" x="-26" y="-51" width="52" height="52"/>';
const smoke = (x, size) =>
  put("far_smoke", x, CITY[1], size, { ...still, shade: false, pace: "linear", around: [x, CITY[1]], held: [0, 0, 0.85, 1],
    at: timeline(FAR_OFF)([0, 4.5, 9, FAR_OFF], (t) => [0, 0, 0.85, 0.62 + 0.38 * Math.min(1, t / 9)]) });
export const farOff = () => {
  const walkers = [["simeon_worried", 190, 108], ["girl_scared", 146, 86], ["young_woman_worried_gold", 104, 98]];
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
  ...[[238, 84], [276, 60]].map(([x, size]) => put("far_smoke", x, 112, size, { ...still, shade: false, pace: "linear", around: [x, 112], held: [0, 0, 0.9, 1],
    at: timeline(FAR_OFF)([0, 6, FAR_OFF], (t) => [0, 0, 0.9, 0.78 + (0.22 * t) / FAR_OFF]) })),
  put("abraham", 110, 194, 122),
];
