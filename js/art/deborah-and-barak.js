// Sisera's iron chariots, and the day the LORD went ahead of Barak (Judges 4:13-16; 5:4, 21).
import { DESERT_ROAD, downTheRoad } from "./on-the-road.js";
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { fromTo, puff, timeline } from "./real-motion.js";
import { rain, shadow } from "./scenery.js";

const air = { shade: false, loop: "" };
export const COMES = 12;
const team = (x, y, s, rider) => [[`horse`, x + 74 * s, 88 * s, y - 3], ["chariot", x, 98 * s, y, [], [put(rider, x - 16 * s, y - 28 * s, 92 * s, air)]]];
export const chariotsCome = () => downTheRoad(COMES, DESERT_ROAD, [...team(236, 172, 0.72, "soldier_standing"), ...team(76, 176, 0.72, "soldier_standing"), ...team(150, 197, 1.02, "commander_with_sword")], { step: 0.36, hop: 0.8 });

// "The LORD routed... Sisera, all his charioteers, and all his army. Sisera abandoned his chariot and fled on foot."
export const ROUT = 13;
export const theyRunAway = () => {
  const stuck = 2.6;
  const runs = (from, far) => (t) => { const s = Math.min(1, Math.max(0, (t - from) / 3.4)); return [far * s * s, s && s < 1 ? -3 * Math.abs(Math.sin(t * 9)) : 0, 1, 1, s && s < 1 ? 5 * Math.sin(t * 9) + 4 : 0]; };
  const flees = (name, x, y, size, from) => together([put(name, x, y, size, air)], { pace: "linear", around: [x, y], held: runs(from, 220)(from + 1.4), at: timeline(ROUT)(fromTo(0, ROUT, 100), runs(from, 220)) });
  const sinks = (x, y, size, turn) => together([put("chariot", x, y, size, air)], { pace: "linear", around: [x - size * 0.2, y], held: [0, 5, 1, 1, turn], at: timeline(ROUT)([0, stuck, stuck + 0.5, stuck + 1, ROUT], (t) => [0, t <= stuck ? 0 : 5, 1, 1, t <= stuck ? 0 : t < stuck + 0.8 ? turn * 1.3 : turn]) });
  const mud = (x, y, r) => paint(`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.2}" fill="#6b4a34" opacity=".8"/><ellipse cx="${x + 3}" cy="${y + 1}" rx="${r * 0.7}" ry="${r * 0.1}" fill="#9fb3c0" opacity=".55"/>`);
  return [
    backdrop("hill_country_olive_fig_trees"), paint(shadow(0.32)),
    mud(238, 172, 46), sinks(238, 172, 82, -9), flees("soldier_standing_worried", 292, 176, 88, 4.6),
    mud(206, 196, 54), sinks(206, 194, 98, -11), flees("commander_with_sword_worried", 262, 196, 100, 5.4),
    puff(ROUT, [[190, 192, 5], [206, 194, 6], [224, 192, 5]], [206, 194], [0, -8], 1.8, stuck + 0.1, 1.5, ["#5d4030", "#7d5a42", "#a98766"]),
    ...[["young_man_joyful_rust", 24, 96, 186], ["man_green", 62, 102, 190], ["joshua_armored_battle_ready", 116, 116, 195]].map(([name, x, size, y], i) => someone(name, x, { size, y, comes: -1, start: 0.6 + i * 0.3 })),
    paint(rain, { loop: "rain" }),
  ];
};
