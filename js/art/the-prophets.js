// What the prophets saw and did, where it moves: a river that grows deep (Ezekiel 47), bones that rattle
// (Ezekiel 37), wings like eagles (Isaiah 40), rain and seed (Isaiah 55), Jeremiah pulled out of the mud
// (Jeremiah 38) and the king's dream of a tree (Daniel 4). Each scene is { seconds, parts }.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { DESERT_ROAD, GREEN_ROAD, downTheRoad } from "./on-the-road.js";
import { onFoot, flying, fromTo, timeline, walking } from "./real-motion.js";
import { rainAndGrass } from "./sky-and-weather.js";
import { beam, dreamEdge, rain, shadow, shine, waves } from "./scenery.js";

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
  together([put("ezekiel", 128, 176, TALL, { ...still, shade: false })], { pace: "linear", around: [128, 176], held: [54, -32, 1, 0.85, 0, 116], at: timeline(WADES)(fromTo(0, WADES, 78), (t) => {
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
export const letterCarried = { seconds: SOARS, parts: downTheRoad(SOARS, DESERT_ROAD, [["youth_rust_scroll", 258, 102], ["man_blue", 196, 112], ["camel_saddled", 92, 112]]) };

// Rain waters the ground, and the seed grows up into wheat.
const GROWS = 11;
const cloud = (x, w) => paint(`<image href="img/kids/rain_cloud.webp" x="${x - w / 2}" y="${34 - w / 4}" width="${w}" height="${w / 2}"/>`, { loop: "drift" });
export const seedGrows = { seconds: GROWS, parts: [
  backdrop("green_pasture"),
  paint(shadow(0.25)),
  cloud(96, 196), cloud(262, 208),
  ...[[54, 178, 0], [128, 194, 0.7], [226, 180, 0.3], [306, 196, 1]].flatMap(([x, y, wait]) => [
    put("wheat_young", x, y, 80, { ...still, shade: false, around: [x, y], held: [0, 0, 0, 1], at: timeline(GROWS)([0, 1, 2, 4, 6, 7, 8, GROWS], (t) => [0, 0, between(t, 1 + wait, 1.8 + wait) * (1 - between(t, 6.2 + wait, 7 + wait)), 0.15 + 0.85 * smooth(between(t, 1 + wait, 6 + wait))]) }),
    put("wheat_tall", x, y, 88, { ...still, shade: false, around: [x, y], held: [0, 0, 1, 1], at: timeline(GROWS)([0, 5.4, 6.4, 7.4, 9, GROWS], (t) => [0, 0, between(t, 5.6 + wait, 6.4 + wait), 0.9 + 0.1 * smooth(between(t, 5.6 + wait, 9))]) }),
  ]),
  paint(rain, { loop: "rain" }),
] };

// Jeremiah in the well (Jeremiah 38:6-13): the leaders let him down, and Ebed-melech pulls him up again on ropes,
// a pull at a time. `depth` says how far down he is, from 0 (out to the waist) to 1 (out of sight), `slack` how
// much the ropes show.
const AT_WELL = 11;
const RIM = 124; // the front edge of the well: what is below it is still inside
const ROPES = "M112 126 Q 142 100 174 118 M246 122 Q 216 98 187 118";
const atTheWell = (depth, slack, ...people) => ({ seconds: AT_WELL, parts: [
  backdrop("ancient_city_street"),
  put("cistern", 180, 176, 100, still),
  together([put("jeremiah_sad", 180, 212, 88, { ...still, shade: false })], { pace: "linear", around: [180, 212], held: [0, -58, 1, 1, 0, 182], at: timeline(AT_WELL)(fromTo(0, AT_WELL, 60), (t) => { const up = 80 * (1 - depth(t)) - 6; return [0, -up, 1, 1, 0, RIM + 4 + up]; }) }),
  paint(`<g fill="none" stroke-linecap="round"><path d="${ROPES}" stroke="#6f4a28" stroke-width="4.4"/><path d="${ROPES}" stroke="#d8b178" stroke-width="2.8"/><path d="${ROPES}" stroke="#a67c4a" stroke-width="2.8" stroke-dasharray="1 3"/></g>`, { pace: "linear", around: [180, 118], held: [0, 0, 0], at: timeline(AT_WELL)(fromTo(0, AT_WELL, 44), (t) => [0, 0.8 * Math.sin(t * 5), slack(t)]) }),
  ...people,
] });
const inPulls = (s) => Math.min(1, s + 0.035 * Math.sin(s * Math.PI * 10));
export const letDown = atTheWell((t) => inPulls(between(t, 1, 8)), (t) => 1 - between(t, 8.2, 8.8),
  someone("reuben", 84, { size: 108, shakes: true }), someone("man_green_angry", 278, { ...LEFT, size: 110 }));
export const ropesComeDown = atTheWell((t) => 1 - 0.34 * between(t, 6.4, 8.4), (t) => between(t, 4.4, 5.4),
  someone("man_green", 78, { size: 108, comes: -1 }), someone("ebed_melech_rope", 282, { ...LEFT, size: 114, comes: 1 }));
export const pulledUp = atTheWell((t) => 1 - inPulls(between(t, 1, 8.4)), (t) => 1 - between(t, 8.6, 9.2),
  someone("man_green", 78, { size: 108 }), someone("ebed_melech_rope", 282, { ...LEFT, size: 114 }));

// The king dreams of a great tree, and it is cut down. Daniel is told of it on the same page.
const FALLS = 12;
const STUMP = `<image href="img/kids/tree_stump.webp" x="123" y="65" width="120" height="120"/>`;
export const greatTree = { seconds: FALLS, parts: [
  backdrop("green_pasture"),
  paint(STUMP, { pace: "linear", held: [0, 0, 1], at: timeline(FALLS)([0, 6.2, 6.31, FALLS], (t) => [0, 0, t > 6.3 ? 1 : 0]) }),
  // It grows, shakes as it is chopped, and comes down; the stump stays, so the bottom of the trunk is cut away.
  together([put("fruit_tree", 184, 188, 206, { ...still, shade: false })], { pace: "linear", around: [184, 143], held: [0, 0, 0], at: timeline(FALLS)(fromTo(0, FALLS, 72), (t) => {
    const s = between(t, 6.3, 8.4) ** 3;
    const settles = t > 8.4 && t < 9 ? -3 * Math.sin((t - 8.4) * 5.2) : 0;
    return [6 * s, -20 * s, 1 - between(t, 9.6, 10.6), 0.62 + 0.38 * smooth(between(t, 0, 4)), t < 5 ? 0.7 * Math.sin(t * 2) : t < 6.3 ? 1.6 * Math.sin(t * 16) : 84 * s + settles, t < 6.3 ? 230 : 143];
  }) }),
  put("goat", 62, 184, 56, { loop: "breathe" }), put("cow", 306, 186, 74, { ...LEFT, loop: "breathe" }),
  paint(dreamEdge),
] };

// Fruit trees by the river: Ezekiel walks along between them.
export const riverTrees = { seconds: SOARS, parts: [
  backdrop("nile_shore"),
  put("fruit_tree", 64, 178, 122, { loop: "sway", shade: false }), put("fruit_tree", 300, 182, 134, { loop: "sway", shade: false }),
  walking(SOARS, [put("ezekiel", -30, 194, 112, still)], [[0.4, -30, 194], [6.4, 176, 194]], { held: [206, 0] }),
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
  walking(SOARS, onFoot(SOARS, "lamb", -30, 178, 50, [0.4, 4.6]), [[0.4, -30, 178], [4.6, 118, 178]], { step: 0.3, held: [148, 0] }),
  walking(SOARS, onFoot(SOARS, "lamb", 390, 182, 52, [1.4, 6], LEFT), [[1.4, 390, 182], [6, 246, 182]], { step: 0.3, held: [-144, 0] }),
  walking(SOARS, onFoot(SOARS, "lamb", -30, 196, 58, [2.8, 8]), [[2.8, -30, 196], [8, 170, 196]], { step: 0.3, held: [200, 0] }),
] };

/* ---------- Daniel's dream (Daniel 7) ---------- */

// Four beasts come up out of the sea one after another, dark against the storm.
const beast = (name, x, y, size) => put(name, x, y, size, { ...still, shade: false });
const SEA_LINE = 158;
const rises = (parts, x, start) => together(parts, { around: [x, 160], held: [0, 0], at: timeline(12)([0, start, start + 2.4, 12], (t) => [0, t <= start ? 110 : 0]) });
export const fourBeasts = { seconds: 12, hush: true, parts: [
  backdrop("storm_sea"),
  ...[["lion", 50, 108], ["bear", 138, 104], ["leopard", 222, 106], ["beast_horns", 310, 122]].map(([name, x, size], i) =>
    rises([paint(`<image href="img/kids/dream_${name}.webp" x="${x - size / 2}" y="${SEA_LINE - size}" width="${size}" height="${size}" style="filter:brightness(.42) saturate(.6)"/>`)], x, 0.6 + i * 1.1)),
  paint(waves("storm_waves", 146)),
] };

// The bear, the leopard with four heads, and the last one with its ten horns.
export const threeBeasts = { seconds: 12, hush: true, parts: [
  backdrop("storm_sea"),
  ...[["dream_bear", 66, 120, 0.4], ["dream_leopard", 182, 128, 2.6], ["dream_beast_horns", 300, 144, 5.2]].map(([name, x, size, start]) => rises([beast(name, x, SEA_LINE + 4, size)], x, start)),
  paint(waves("storm_waves", 146)),
] };

// "A throne like flames of fire", and more angels than anyone can count. Nobody is drawn on it.
const throneFlame = (x, tall, side = 1) => `<image href="img/kids/big_flame.webp" x="${-tall * 0.46}" y="${-tall}" width="${tall * 0.92}" height="${tall}" transform="translate(${x} 104) scale(${side} 1)"/>`;
const angels = (many, y, size, shift = 0) => Array.from({ length: many }, (_, i) => `<image href="img/kids/angel_standing_serious.webp" x="${-size / 2}" y="${y - size}" width="${size}" height="${size}" transform="translate(${shift + ((i + 0.5) * 360) / many} 0)${i >= many / 2 ? " scale(-1 1)" : ""}"/>`).join("");
export const throneOfFire = { seconds: 12, hush: true, parts: [
  backdrop("heaven"),
  paint(throneFlame(136, 46) + throneFlame(224, 46, -1), { loop: "flicker" }),
  paint(throneFlame(114, 34) + throneFlame(246, 34, -1), { loop: "sway" }),
  paint(angels(14, 142, 40) + angels(11, 166, 52, 4)),
  paint(angels(8, 197, 68)),
] };

// "One like the Son of Man", with the clouds of heaven. Jesus used this name for Himself (Mark 14:62).
export const withTheClouds = { seconds: 12, hush: true, parts: [
  backdrop("desert_night"),
  paint(shine(180, 84, 150, "#fff3c8", 0.95), { loop: "glow" }),
  together([
    put("jesus", 180, 156, 124, { ...still, shade: false }),
    paint([[92, 128, 116], [186, 128, 116], [120, 138, 128]].map(([x, y, wide]) => `<image href="img/kids/cloud_bank.webp" x="${x - 10}" y="${y}" width="${wide}" height="${wide * 0.49}"/>`).join("")),
  ], { around: [180, 100], held: [0, 0, 1, 1], at: timeline(12)([0, 0.4, 5.4, 12], (t) => [0, t < 1 ? -26 : 0, 1, t < 1 ? 0.75 : 1]) }),
] };
