// What the prophets saw and did, where it moves: a river that grows deep (Ezekiel 47), bones that rattle
// (Ezekiel 37), wings like eagles (Isaiah 40), rain and seed (Isaiah 55), Jeremiah pulled out of the mud
// (Jeremiah 38) and the king's dream of a tree (Daniel 4). Each scene is { seconds, parts }.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { DESERT_ROAD, GREEN_ROAD, downTheRoad } from "./on-the-road.js";
import { flying, fromTo, timeline, walking } from "./real-motion.js";
import { rainAndGrass } from "./sky-and-weather.js";
import { beam, dreamEdge, rain, shadow, shine } from "./scenery.js";

const still = { loop: "" };
const LEFT = { flip: true };
const between = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from)));
const smooth = (s) => (1 - Math.cos(Math.PI * s)) / 2;
// Where something is at time t, on a list of [time, ...numbers]; it eases from one to the next.
const along = (places, t) => {
  const i = Math.max(1, places.findIndex(([when]) => when >= t));
  const [a, b] = [places[i - 1], places[i]];
  return a.slice(1).map((n, k) => n + (b[k + 1] - n) * smooth(between(t, a[0], b[0])));
};

// Ezekiel wades out: the water is at his ankles, then his knees, then his waist, then too deep to cross.
const WADES = 13;
const TALL = 104;
// [time, x, the height of the water there, how deep he stands in it, his size]
const DEPTHS = [[0, 128, 176, 0, 1], [1, 128, 176, 0, 1], [2.6, 140, 109, 9, 0.94], [3.8, 140, 109, 9, 0.94], [5, 154, 103, 27, 0.91], [6.2, 154, 103, 27, 0.91], [7.4, 168, 98, 45, 0.88], [8.6, 168, 98, 45, 0.88], [9.8, 182, 93, 60, 0.85], [WADES, 182, 93, 60, 0.85]];
const wades = (t) => {
  const [x, line, deep, size] = along(DEPTHS, t);
  return { x, line, deep, size, feet: line + deep * size };
};
export const riverDeepens = { seconds: WADES, parts: [
  backdrop("nile_shore"),
  together([put("ezekiel_prophet", 128, 176, TALL, { ...still, shade: false })], { pace: "linear", around: [128, 176], held: [54, -32, 1, 0.85, 0, 116], at: timeline(WADES)(fromTo(0, WADES, 78), (t) => {
    const { x, line, deep, size, feet } = wades(t);
    return [x - 128, feet - 176, 1, size, 1.4 * Math.sin(t * 3), deep > 0.5 ? 176 - (feet - line) / size : 230];
  }) }),
  paint(`<g fill="none" stroke="#eefaff" stroke-linecap="round"><path d="M98 176 c 10 6, 50 6, 60 0" stroke-width="2"/><path d="M88 175 c 14 11, 66 11, 80 0" stroke-width="1.3" opacity=".7"/></g>`, { pace: "linear", around: [128, 176], held: [54, -75, 1], at: timeline(WADES)(fromTo(0, WADES, 40), (t) => {
    const { x, line, deep } = wades(t);
    return [x - 128, line - 177, between(deep, 1, 8), 0.9 + 0.08 * Math.sin(t * 4)];
  }) }),
  someone("young_man_standing_gold", 262, { ...LEFT, size: 112 }),
] };

// The bones rattle and come together.
const RATTLES = 10;
export const bonesRattle = { seconds: RATTLES, parts: [
  backdrop("ezekiel_dry_bones_valley"),
  together([backdrop("ezekiel_bones_connect")], { pace: "linear", around: [180, 100], held: [0, 0, 1], at: timeline(RATTLES)(fromTo(0, RATTLES, 70), (t) => {
    const shakes = t < 6 ? 1.1 * between(t, 0.4, 1.2) * (1 - between(t, 5, 6)) : 0;
    return [shakes * Math.sin(t * 31), 0.5 * shakes * Math.sin(t * 23), between(t, 0.4, 2.2), 1.02];
  }) }),
] };

// "They will mount up with wings like eagles."
const SOARS = 11;
export const eaglesWings = { seconds: SOARS, parts: [
  backdrop("desert_road_dawn"),
  paint(shine(180, 60, 120, "#fff0c0", 0.7), { loop: "glow" }),
  flying("eagle", SOARS, 78, [[0, -50, 128], [4.5, 130, 78], [SOARS, 262, 62]]),
  flying("eagle", SOARS, 50, [[0, -50, 90], [1.4, -50, 90], [6.5, 80, 52], [SOARS, 150, 40]]),
  someone("youth_rust", 96, { size: 100, start: 2, hops: true }), someone("man_green", 172, { size: 110 }),
  someone("young_woman_standing_gold", 252, { ...LEFT, size: 106 }),
] };
export const runNotWeary = { seconds: SOARS, parts: downTheRoad(SOARS, GREEN_ROAD, [["youth_rust", 252, 100], ["man_green", 176, 110], ["girl_joyful", 104, 84]], { hop: 5 }) };
export const straightHighway = { seconds: SOARS, parts: downTheRoad(SOARS, DESERT_ROAD, [["isaiah", 160, 114]]) };
export const homeAgain = { seconds: SOARS, parts: downTheRoad(SOARS, DESERT_ROAD, [["man_green", 262, 110], ["boy_standing", 206, 84], ["donkey", 136, 92], ["young_woman_joyful_plum", 60, 106]]) };
export const letterCarried = { seconds: SOARS, parts: downTheRoad(SOARS, DESERT_ROAD, [["youth_rust", 258, 102], ["man_blue", 196, 112], ["camel_saddled", 92, 112]]) };

// Rain waters the ground, and the seed grows up into wheat.
const GROWS = 11;
const cloud = (x, w) => paint(`<image href="img/kids/rain_cloud.webp" x="${x - w / 2}" y="${34 - w / 4}" width="${w}" height="${w / 2}"/>`, { loop: "drift" });
export const seedGrows = { seconds: GROWS, parts: [
  backdrop("green_pasture"),
  paint(shadow(0.25)),
  cloud(96, 196), cloud(262, 208),
  ...[[62, 0], [136, 0.7], [214, 0.3], [290, 1]].map(([x, wait]) => put("wheat_clump", x, 178 + wait * 14, 74, { ...still, shade: false, around: [x, 178 + wait * 14], held: [0, 0, 1, 1], at: timeline(GROWS)([0, 1.5, 3, 5, 7, 9.5, GROWS], (t) => { const s = smooth(between(t, 1.5 + wait, 9)); return [0, 0, between(t, 1.5 + wait, 3.4 + wait), 0.12 + 0.88 * s]; }) })),
  paint(rain, { loop: "rain" }),
] };

// Jeremiah comes up out of the well on a rope, a pull at a time.
const PULLS = 11;
const RIM = 124; // the front edge of the well: what is below it is still inside
const comesUp = (t) => { const s = between(t, 1, 8.4); return Math.min(1, s + 0.035 * Math.sin(s * Math.PI * 10)); };
export const pulledUp = { seconds: PULLS, parts: [
  backdrop("ancient_city_street"),
  put("cistern", 180, 176, 100, still),
  together([put("elder_red_sad", 180, 212, 88, { ...still, shade: false })], { pace: "linear", around: [180, 212], held: [0, -58, 1, 1, 0, 182], at: timeline(PULLS)(fromTo(0, PULLS, 60), (t) => { const up = 74 * comesUp(t); return [0, -up, 1, 1, 0, RIM + 4 + up]; }) }),
  paint(`<path d="M100 118 L 172 104 M260 118 L 188 104" stroke="#8a6238" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M100 118 L 172 104 M260 118 L 188 104" stroke="#d8b178" stroke-width="1.2" stroke-dasharray="3 3" fill="none"/>`, { pace: "linear", around: [180, 118], held: [0, 0, 0], at: timeline(PULLS)(fromTo(0, PULLS, 44), (t) => [0, 0.8 * Math.sin(t * 5), 1 - between(t, 8.4, 9)]) }),
  someone("man_green", 74, { size: 108 }), someone("ethiopian_eunuch", 286, { ...LEFT, size: 114 }),
] };

// The king dreams of a great tree, and it is cut down. Daniel is told of it on the same page.
const FALLS = 12;
const STUMP = `<path d="M166 176 C 170 168, 170 158, 169 150 C 176 146, 192 146, 199 150 C 198 160, 199 168, 204 176 C 192 181, 178 181, 166 176 Z" fill="#8f5d34" stroke="#4a2a16" stroke-width="2.4"/><ellipse cx="184" cy="150" rx="15" ry="4.6" fill="#e2b77e" stroke="#4a2a16" stroke-width="2"/><ellipse cx="184" cy="150" rx="8" ry="2.2" fill="none" stroke="#a9743f"/>`;
export const greatTree = { seconds: FALLS, parts: [
  backdrop("green_pasture"),
  paint(STUMP, { pace: "linear", held: [0, 0, 1], at: timeline(FALLS)([0, 6.2, 6.31, FALLS], (t) => [0, 0, t > 6.3 ? 1 : 0]) }),
  // It grows, shakes as it is chopped, and comes down; the stump stays, so the bottom of the trunk is cut away.
  together([put("fruit_tree", 184, 182, 158, { ...still, shade: false })], { pace: "linear", around: [184, 156], held: [0, 0, 0], at: timeline(FALLS)(fromTo(0, FALLS, 72), (t) => {
    const s = between(t, 6.3, 8.4) ** 3;
    const settles = t > 8.4 && t < 9 ? -3 * Math.sin((t - 8.4) * 5.2) : 0;
    return [6 * s, -20 * s, 1 - between(t, 9.6, 10.6), 0.62 + 0.38 * smooth(between(t, 0, 4)), t < 5 ? 0.7 * Math.sin(t * 2) : t < 6.3 ? 1.6 * Math.sin(t * 16) : 84 * s + settles, t < 6.3 ? 230 : 156];
  }) }),
  paint(dreamEdge),
] };

// Fruit trees by the river: Ezekiel walks along between them.
export const riverTrees = { seconds: SOARS, parts: [
  backdrop("nile_shore"),
  put("fruit_tree", 64, 178, 122, { loop: "sway", shade: false }), put("fruit_tree", 300, 182, 134, { loop: "sway", shade: false }),
  walking(SOARS, [put("ezekiel_prophet", -30, 194, 112, still)], [[0.4, -30, 194], [6.4, 176, 194]], { held: [206, 0] }),
] };

// The rain comes at the right time, and the tree is full of fruit.
const [pasture, grass, ...rained] = rainAndGrass.parts;
export const rainAndFruit = { ...rainAndGrass, parts: [pasture, put("fruit_tree", 296, 178, 128, { loop: "sway" }), grass, ...rained] };

// Elijah prays again, and the rain comes and the plants grow (James 5:18).
const wet = rained.filter(({ name }) => name !== "lamb");
export const elijahSeesRain = { ...rainAndGrass, parts: [pasture, grass, ...wet.slice(0, -1), someone("elijah_awe", 180, { size: 116 }), wet.at(-1)] };
// The farmer waits, and the rain comes (James 5:7).
export const farmerWaits = { ...seedGrows, parts: [...seedGrows.parts.slice(0, -1), someone("man_green", 180, { y: 196, size: 104 }), seedGrows.parts.at(-1)] };

// He looks for every one of His sheep: they come running from all sides.
export const sheepComeHome = { seconds: SOARS, parts: [
  backdrop("green_pasture"),
  paint(beam(180, 210), { loop: "glow" }),
  walking(SOARS, [put("lamb", -30, 178, 50, still)], [[0.4, -30, 178], [4.6, 118, 178]], { step: 0.3, held: [148, 0] }),
  walking(SOARS, [put("lamb", 390, 182, 52, { ...still, ...LEFT })], [[1.4, 390, 182], [6, 246, 182]], { step: 0.3, held: [-144, 0] }),
  walking(SOARS, [put("lamb", -30, 196, 58, still)], [[2.8, -30, 196], [8, 170, 196]], { step: 0.3, held: [200, 0] }),
] };
