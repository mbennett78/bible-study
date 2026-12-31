// God comes down on Mount Sinai (Exodus 19:16-20; 20:18-21): cloud, thunder and lightning, fire at the
// top, smoke that goes up as from a furnace, and a mountain that shakes. God Himself is not drawn.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { MOMENT, fromTo, timeline, walking } from "./real-motion.js";
import { shadow, shine, tent } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false, loop: "" };
export const SINAI_SHAKES = 14;
const STRIKES = [1.6, 5.2, 9.4];
const [X, Y, SIZE] = [250, 178, 164];
const [TOP_X, TOP_Y] = [250, 62];

// Smoke goes up from the top, swelling and thinning, one heap after another.
const RISES = 4.8;
const smokeRises = (seconds, starts) => starts.map((start, i) => {
  const look = (t) => {
    const s = Math.min(1, Math.max(0, (t - start) / RISES));
    return [(i % 2 ? -26 : 20) * s, -46 * s, s === 0 || s === 1 ? 0 : Math.min(1, s * 6) * (1 - s ** 3), 0.55 + 1.15 * s, (i % 2 ? -14 : 12) * s];
  };
  return put("smoke_heap", TOP_X, TOP_Y + 18, 44, { ...air, pace: "linear", around: [TOP_X, TOP_Y + 4], held: [0, -14, 0.9, 1], at: timeline(seconds)([0, ...fromTo(start, start + RISES, 12), seconds], look) });
});

const flash = (svg, bright) =>
  paint(svg, { held: [0, 0, 0], at: timeline(SINAI_SHAKES)([0, ...STRIKES.flatMap((t) => [t - MOMENT, t, t + 0.35, t + 0.8]), SINAI_SHAKES], (t) => [0, 0, STRIKES.some((s) => t >= s && t < s + 0.4) ? bright : 0]) });
const BOLTS = `<path d="M150 44 L 136 72 L 148 74 L 132 106 M 338 40 L 328 66 L 339 69 L 326 98" fill="none" stroke="#fff6c8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
const trembles = (t) => [t > 3 ? 1.3 * Math.sin(t * 23) : 0, t > 3 ? 0.7 * Math.sin(t * 17) : 0];

const mountainOnFire = (seconds) => [
  backdrop("desert_dusk"), paint(shadow(0.3)),
  together([put("mount_sinai", X, Y, SIZE, air)], { pace: "linear", around: [X, Y], held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, 100), trembles) }),
  paint(shine(TOP_X, TOP_Y + 10, 46, "#ffb04a", 0.95), { loop: "glow" }),
  ...smokeRises(seconds, [0.1, 2.2, 4.4, 6.6, 8.8]),
  paint(`<image href="img/kids/storm_bank.webp" x="-30" y="-46" width="440" height="122"/>`, { pace: "linear", around: [180, 0], held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, 24), (t) => [6 * Math.sin((t / seconds) * 2 * Math.PI), 0]) }),
  flash(BOLTS, 1),
];

// "All the people in the camp trembled."
export const theyTremble = () => [
  ...mountainOnFire(SINAI_SHAKES),
  paint(tent(28, 168, 0.62)),
  someone("man_green_sad", 62, { size: 102, shakes: true }), someone("girl_scared", 108, { size: 82, shakes: true }), someone("young_woman_worried_rust", 150, { size: 98, y: 190, shakes: true }),
];
// "Moses brought the people out of the camp to meet with God, and they stood at the foot of the mountain."
export const atItsFoot = () => [
  ...mountainOnFire(SINAI_SHAKES),
  someone("moses_staff_solemn", 178, { size: 116 }), someone("man_blue_sad", 44, { size: 100 }), someone("youth_rust_sad", 88, { size: 88, y: 190 }), someone("young_woman_worried_rust", 128, { size: 98 }),
];
// He goes up, smaller and smaller, to the cloud. "The people remained at a distance."
const climbs = (seconds) => walking(seconds, [put("moses_staff_solemn", 150, 190, 110, air)], [[1.4, 150, 190], [5, 204, 162, 0.7], [8.6, 237, 128, 0.42], [11.4, 248, 94, 0.24]], { step: 0.62, hop: 1.8, held: [54, -28, 1, 0.7] });
export const mosesGoesUp = () => [
  ...mountainOnFire(SINAI_SHAKES), climbs(SINAI_SHAKES),
  someone("man_green_sad", 36, { size: 98 }), someone("girl_scared", 76, { size: 80 }), someone("young_woman_worried_rust", 112, { size: 94, y: 196 }),
];

// "Israel camped there in front of the mountain."
const camp = [paint(tent(46, 160, 0.7)), paint(tent(116, 152, 0.55))];
const mountain = put("mount_sinai", 262, 168, 176, air);
export const theyCamp = () => [
  backdrop("desert_road_dawn"), mountain, ...camp,
  someone("moses_staff_solemn", 224, { size: 116, comes: -1 }), someone("man_green", 158, { size: 106, comes: -1, start: 0.6 }), someone("girl_joyful", 108, { size: 82, comes: -1, start: 1 }), someone("young_woman_standing_rust", 60, { size: 102, comes: -1, start: 1.4 }),
];
export const heIsCalled = () => [
  backdrop("desert_road_dawn"), put("mount_sinai", 226, 178, 214, air), paint(shine(226, 30, 70), { loop: "glow" }),
  walking(12, [put("moses_staff_solemn", 60, 194, 116, air)], [[0.4, 60, 194], [4.4, 146, 178, 0.8], [7.4, 188, 140, 0.56]], { step: 0.6, hop: 2, held: [128, -54, 1, 0.56] }),
];
export const theyPromise = () => [
  backdrop("desert_road_dawn"), mountain, ...camp.slice(0, 1),
  someone("moses_staff_solemn", 84, { size: 120, talks: true }),
  ...[["elder_red", 172, 110], ["man_blue", 230, 108], ["young_woman_joyful_gold", 284, 104], ["boy_standing", 328, 82]].map(([name, x, size], i) => someone(name, x, { ...LEFT, size, talks: true, start: 5 + i * 0.3 })),
];
export const theyGetReady = () => [
  backdrop("desert_road_dawn"), mountain,
  // Washed clothes on a line, moving in the wind, and stones that mark how far they may go.
  paint(`<path d="M10 96 V 168 M 116 92 V 164" stroke="#6b4526" stroke-width="4" stroke-linecap="round"/><path d="M10 100 Q 62 112 116 96" fill="none" stroke="#7a5c3a" stroke-width="1.6"/>`),
  ...[[24, 104, "#c8584a", "#8e342c"], [54, 107, "#efe4cc", "#b39c74"], [84, 104, "#5d7fa8", "#38557a"]].map(([x, y, fill, edge], i) =>
    paint(`<path d="M${x + 4} ${y} h 16 l 12 14 l -7 6 l -4 -4 l 5 38 q -14 5 -28 0 l 5 -38 l -4 4 l -7 -6 Z" fill="${fill}" stroke="${edge}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${x + 1} ${y + 50} q 12 4 23 0" fill="none" stroke="#f0d79a" stroke-width="2.4"/>`, { pace: "linear", around: [x + 12, y], held: [0, 0], at: timeline(11)(fromTo(0, 11, 44), (t) => [0, 0, 1, 1, 4 * Math.sin(t * 1.9 + i * 0.9)]) })),
  ...[190, 222, 254, 288, 322].map((x, i) => put("stones_bare", x, 176 + (i % 2) * 3, 26, air)),
  someone("young_woman_standing_gold", 138, { size: 104 }), someone("moses_staff_solemn", 236, { ...LEFT, size: 112, y: 196, talks: true }),
];

// The cloud of glory on the mountain (Exodus 24:15-18).
const bank = (x, y, wide) => paint(`<image href="img/kids/cloud_bank.webp" x="${x - wide / 2}" y="${y}" width="${wide}" height="${wide * 0.48}"/>`, { loop: "drift" });
const cloudBehind = [bank(262, 22, 140)];
const cloudInFront = [bank(240, 44, 118), bank(290, 50, 108)];
const high = put("mount_sinai", 262, 184, 232, air);
export const cloudCoversIt = () => [
  backdrop("desert_road_dawn"), high, paint(shine(262, 70, 76), { loop: "glow" }), ...cloudBehind, ...cloudInFront,
  walking(12, [put("moses_staff_solemn", 60, 196, 114, air)], [[0.6, 60, 196], [6, 176, 178, 0.74]], { step: 0.6, hop: 2, held: [116, -18, 1, 0.74] }),
];
export const godCallsFromIt = () => [
  backdrop("desert_road_dawn"), high, paint(shine(262, 70, 76), { loop: "glow" }), ...cloudBehind, ...cloudInFront,
  someone("joshua", 40, { size: 88, y: 178 }), someone("moses_kneeling_prayer", 122, { size: 108 }),
];
export const likeAFire = () => [
  backdrop("desert_night"), high, paint(shine(262, 66, 70, "#ffb04a", 0.95), { loop: "glow" }),
  ...[[236, 48], [288, 44], [262, 66]].map(([x, h]) => paint(`<image href="img/kids/big_flame.webp" x="${x - h * 0.46}" y="${96 - h}" width="${h * 0.92}" height="${h}"/>`, { loop: "flicker", around: [x, 96] })),
  paint(tent(34, 160, 0.66)),
  someone("man_blue_sad", 74, { size: 102 }), someone("boy_standing", 116, { size: 78, y: 192 }), someone("young_woman_standing_gold", 156, { size: 100 }),
];
export const intoTheCloud = () => [
  backdrop("desert_road_dawn"), high, paint(shine(262, 70, 80), { loop: "glow" }), ...cloudBehind,
  walking(12, [put("moses_staff_solemn", 150, 188, 96, air)], [[0.6, 150, 188], [6, 236, 132, 0.5], [8, 250, 112, 0.42]], { step: 0.6, hop: 1.6, held: [100, -76, 0, 0.42] }),
  ...cloudInFront,
];
