// Nehemiah rides around Jerusalem's broken wall by night, and the wall goes up (Nehemiah 2:12-6:16).
import { backdrop, paint, put, someone } from "./picture-book.js";
import { fromTo, legs, puff, timeline, walking } from "./real-motion.js";
import { moon, shine, starlight } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
// The wall as it is now: "broken", "half" or "whole". `night` dims it.
export const wall = (now, night = false, y = 44) => `<image href="img/kids/city_wall_${now}.webp" x="-6" y="${y}" width="372" height="124"${night ? ' style="filter:brightness(.5) saturate(.75)"' : ""}/>`;

export const RIDES = 14;
export const ridesByNight = () => {
  const far = 400;
  const y = 196;
  const rider = [put("man_green", -56, y - 26, 92, { ...still, shade: false }), ...legs(RIDES, "donkey", -50, y, 104, [0.4, 11.5], { step: 0.42 })];
  // He stops to look, and then rides on.
  return [backdrop("hills_night"), paint(starlight(26, 40), { loop: "glow" }), paint(moon(306, 30, 11)), paint(wall("broken", true)),
    paint(shine(306, 40, 120, "#cdd8ff", 0.28)),
    walking(RIDES, rider, [[0.4, -50, y], [11.5, -50 + far * 0.62, y]], { step: 0.42, hop: 1, held: [far * 0.62, 0] }),
    walking(RIDES, [put("youth_rust", -110, y - 6, 88, still)], [[0.6, -110, y - 6], [11.5, 112, y - 6]], { step: 0.48, hop: 1.8, held: [222, 0] }),
  ];
};

// One stone handed along: it goes from hand to hand and is set down on the wall.
const STONE = '<path d="M-10 -7 L 7 -8 L 11 -2 L 10 7 L -8 8 L -12 2 Z" fill="#dfbf8b" stroke="#5c3e26" stroke-width="1.6" stroke-linejoin="round"/><path d="M-8 -4 L 6 -5" stroke="#f6dcae" stroke-width="1.6" stroke-linecap="round"/>';
export const BUILDS = 13;
export const builders = (now, extra = []) => {
  const hands = [[70, 158], [132, 156], [150, 156], ...(now === "broken" ? [[214, 152], [240, 158], [250, 154]] : [[214, 150], [236, 134], [246, 108]])];
  const times = [1, 2.4, 4, 5.6, 6.8, 7.8];
  const at = (t) => {
    const i = Math.min(hands.length - 2, Math.max(0, times.findIndex((_, k) => t < (times[k + 1] ?? 99))));
    const s = Math.min(1, Math.max(0, (t - times[i]) / (times[i + 1] - times[i])));
    return [hands[i][0] + (hands[i + 1][0] - hands[i][0]) * s, hands[i][1] + (hands[i + 1][1] - hands[i][1]) * s - 6 * Math.sin(Math.PI * s), 1, 1, 6 * Math.sin(Math.PI * s)];
  };
  return [backdrop("hill_country_olive_fig_trees"), paint(wall(now)),
    someone("man_blue", 46, { size: 100, bows: true, start: 0.6 }), someone("youth_rust", 118, { size: 92, bows: true, start: 2.2 }),
    paint(STONE, { pace: "linear", around: [0, 0], held: at(BUILDS), at: timeline(BUILDS)([0, ...fromTo(times[0], times.at(-1), 40), BUILDS], at) }),
    puff(BUILDS, now === "broken" ? [[242, 162, 3], [256, 161, 4]] : [[238, 112, 3], [250, 111, 4]], [246, now === "broken" ? 162 : 112], [4, -5], 1.5, times.at(-1), 1.2),
    someone("young_man_standing", 214, { size: 104, bows: true, start: 5.2, ...LEFT }),
    ...extra,
  ];
};
export const startToBuild = () => builders("broken", [someone("man_green", 306, { size: 112, ...LEFT, talks: true })]);
export const halfAsHigh = () => builders("half", [put("man_green_sad", 306, 194, 112, { ...LEFT, bows: true })]);

// "Half of my servants did the work while the other half held spears."
export const buildAndGuard = () => builders("half", [someone("soldier_standing", 268, { size: 108 }), someone("soldier_standing", 326, { size: 108, ...LEFT })]);

export const FINISHED = 13;
export const wallIsFinished = () => {
  const when = 2.2;
  const rise = { pace: "linear", around: [180, 160] };
  return [backdrop("hill_country_olive_fig_trees"),
    paint(wall("half"), { ...rise, held: [0, 0, 0], at: timeline(FINISHED)([0, when + 1.2, when + 2.2, FINISHED], (t) => [0, 0, t <= when + 1.2 ? 1 : 0]) }),
    paint(wall("whole"), { ...rise, at: timeline(FINISHED)([0, when, when + 1.2, FINISHED], (t) => [0, t <= when ? 5 : 0, t <= when ? 0 : 1]) }),
    puff(FINISHED, [[60, 74, 7], [130, 72, 8], [230, 72, 8], [310, 74, 7]], [180, 76], [0, -8], 1.8, when + 0.4, 2),
    someone("man_green", 180, { size: 114, talks: true, start: 5 }),
    someone("old_man_joyful", 52, { size: 104, hops: true, start: 4.6 }), someone("young_woman_joyful_gold", 114, { size: 102, hops: true, start: 5.4 }),
    someone("girl_joyful", 244, { size: 82, hops: true, start: 5 }), someone("young_man_joyful_rust", 306, { size: 104, ...LEFT, hops: true, start: 4.8 }),
  ];
};
