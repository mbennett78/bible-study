// Wind, rain, snow, sunrise and the sea, for the psalms that tell of them (js/art/pages-psalms-and-letters.js,
// js/art/pages-more-scenes.js). Each scene is { seconds, parts }, to stand in a story's list of pages.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { seenFrom } from "./camera.js";
import { DESERT_ROAD, GREEN_ROAD, downTheRoad } from "./on-the-road.js";
import { flying, fromTo, splash, strides, timeline, walking } from "./real-motion.js";
import { beam, rain, shadow, shine, sun, waves } from "./scenery.js";

const still = { loop: "" };
const LEFT = { flip: true };
const SECONDS = 11;
const between = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from)));
const move = timeline(SECONDS);

// A breath of wind that crosses the scene from left to right, from `start`, with what it carries.
const gust = (y, start, wide, carries = "", long = 3.2) =>
  paint(`<path d="M0 ${y} q ${wide * 0.25} -9 ${wide * 0.5} 0 t ${wide * 0.5} -1 q 12 -3 11 -9 q -2 -7 -9 -4" fill="none" stroke="#fffaf0" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>${carries}`, {
    pace: "linear", held: [120, 0, 0.6],
    at: move([0, start - 0.01, ...fromTo(start, start + long, 12), SECONDS], (t) => {
      const s = between(t, start, start + long);
      return [-150 + 540 * s, 6 * Math.sin(s * 7), s <= 0 || s >= 1 ? 0 : Math.min(1, 4 * s, 4 * (1 - s))];
    }),
  });

// "Like chaff driven off by the wind": he tosses the grain, the wind takes the chaff and the grain stays.
const husks = (y, n) => Array.from({ length: n }, (_, i) => {
  const [x, up] = [((i * 37) % 110) - 4, y - 16 + ((i * 23) % 34)];
  return `<path transform="translate(${x} ${up}) rotate(${(i * 47) % 180})" d="M-4 0 Q 0 -2.6 4 0 Q 0 2.2 -4 0 Z" fill="#ecd08a" stroke="#a9833f" stroke-width=".7"/>`;
}).join("");
const HEAP = `<image href="img/kids/barley_heap.webp" x="142" y="152" width="122" height="46"/>`;
export const chaff = { seconds: SECONDS, parts: [
  backdrop("desert_dusk"),
  paint(HEAP),
  ...[[128, 0.4, 16], [104, 1.8, 14], [138, 3.6, 16], [98, 5.2, 14], [126, 7, 16]].map(([y, start, n]) => gust(y, start, 90, husks(y, n))),
  someone("man_blue", 108, { size: 112, hops: true }),
] };

// The sea roars, but nobody in the psalm is afraid.
const surge = (kind, y, turn) => paint(waves(kind, y), { pace: "linear", at: move(fromTo(0, SECONDS, 44), (t) => [10 * Math.sin(t * 1.1 + turn), 5 * Math.sin(t * 1.9 + turn)]) });
const CLIFF = (x, w) => `<image href="img/kids/cliff.webp" x="${x}" y="66" width="${w}" height="${w * 0.63}" style="filter:brightness(.62) saturate(.55)"/>`;
export const mountainsShake = { seconds: SECONDS, parts: [
  backdrop("storm_sea", { hush: true }),
  paint(CLIFF(220, 190), { pace: "linear", around: [320, 160], held: [0, 14, 1, 1, 3], at: move(fromTo(0, SECONDS, 66), (t) => { const s = between(t, 1.5, 9); return [t < 1.5 ? 0 : 1.1 * Math.sin(t * 21) * (1 - s), 78 * s * s, 1, 1, 7 * s]; }) }),
  ...splash(SECONDS, [252, 166], [3, 5.4, 7.8], { high: 62, wide: 60, drops: 12 }),
  surge("storm_waves", 146, 0), surge("storm_waves", 164, 2),
] };
export const watersRoar = { seconds: SECONDS, parts: [
  backdrop("storm_sea", { hush: true }),
  paint(rain, { loop: "rain" }),
  surge("storm_waves", 128, 1),
  ...splash(SECONDS, [96, 158], [0.8, 4.4, 8], { high: 58, wide: 54, drops: 12 }), ...splash(SECONDS, [262, 166], [2.6, 6.2], { high: 66, wide: 60, drops: 12 }),
  surge("storm_waves", 150, 3),
] };
export const beStill = { seconds: SECONDS, parts: [
  backdrop("calm_sea"),
  paint(shine(180, 104, 120, "#fff3c4", 0.8), { loop: "glow" }),
  paint(waves("calm_waves", 152), { loop: "drift" }),
] };

// "If I rise on the wings of the dawn": a dove flies out across the water as it grows light.
export const wingsOfTheDawn = { seconds: SECONDS, parts: [
  backdrop("lake_dawn"),
  paint(shine(250, 70, 120, "#ffe6ae", 0.9), { pace: "linear", held: [0, 0, 0.7], at: move([0, 1, 8, SECONDS], (t) => [0, 0, between(t, 0, 8)]) }),
  flying("dove", SECONDS, 58, [[0, 60, 170], [2, 110, 130], [6, 210, 84], [SECONDS, 320, 58]]),
] };

// The sun comes up behind the hills, and a runner is glad to run.
export const sunRuns = { seconds: SECONDS, parts: [
  backdrop("desert_road_dawn"),
  paint(sun(182, 0, 17, "#ffdf7e"), { pace: "linear", around: [182, 0], held: [0, 44], at: move(fromTo(0, SECONDS, 22), (t) => [0, 78 - 48 * between(t, 0, 9), between(t, 0, 2.5), 1 + 0.15 * between(t, 0, 9)]) }),
  paint(beam(182, 210, "#ffe9a8"), { loop: "glow" }),
  walking(SECONDS, [put("youth_rust", 40, 194, 98, still)], [[0.6, 40, 194], [8.6, 262, 194]], { step: 0.3, hop: 6 }),
] };

// A mother bird on her nest, with her little ones under her wings.
const NEST = `<path d="M176 176 C 178 196, 206 202, 236 202 C 266 202, 294 196, 296 176 C 270 186, 204 186, 176 176 Z" fill="#a8743c" stroke="#5a371f" stroke-width="2"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${182 + i * 7} ${183 + (i % 3) * 5} q 8 ${i % 2 ? 5 : -4} 18 ${i % 2 ? -2 : 3}" fill="none" stroke="${i % 2 ? "#d9a866" : "#75491f"}" stroke-width="1.8" stroke-linecap="round"/>`).join("")}`;
export const underHerWings = { seconds: SECONDS, parts: [
  backdrop("green_pasture"),
  together([
    put("sparrow", 176, 190, 124, { loop: "nod", shade: false }),
    put("sparrow", 150, 190, 40, { loop: "stir", shade: false }), put("sparrow", 184, 188, 38, { loop: "stir", wait: 1, shade: false }), put("sparrow", 214, 190, 40, { flip: true, loop: "stir", wait: 2, shade: false }),
    paint(`<g transform="translate(-56 0)">${NEST}</g>`),
  ]),
] };

// A soft rain cloud, as wide as `w`, in the top of the sky.
const cloud = (x, y, w) => paint(`<image href="img/kids/rain_cloud.webp" x="${x - w / 2}" y="${y - w / 4}" width="${w}" height="${w / 2}"/>`, { loop: "drift" });
// Clouds cover the sky, the rain comes down, and the grass grows.
const GRASS = [[52, 188, 44], [104, 176, 34], [168, 192, 50], [232, 178, 36], [300, 190, 48], [336, 174, 32]];
const cloudy = (from, to) => paint(shadow(0.3), { pace: "linear", held: [0, 0, 1], at: move([0, from, to, SECONDS], (t) => [0, 0, between(t, from, to)]) });
export const rainAndGrass = { seconds: SECONDS, parts: [
  backdrop("green_pasture"),
  together(GRASS.map(([x, y, size]) => put("grass", x, y, size, { ...still, shade: false })), { pace: "linear", around: [180, 196], held: [0, 0, 1], at: move([0, 2, 9.5, SECONDS], (t) => [0, 0, between(t, 0, 2.4), 0.8 + 0.2 * between(t, 2, 9.5)]) }),
  cloudy(0, 1.4),
  cloud(96, 34, 196), cloud(262, 34, 208),
  put("lamb", 142, 190, 58), put("lamb", 210, 194, 64, { ...LEFT, loop: "nod" }),
  paint(rain, { loop: "rain" }),
] };

// Snow, drawn twice as tall as the scene so that it falls without an end. `melts` is when it stops.
const flakes = Array.from({ length: 2 }, (_, half) => Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 67 + 9) % 360}" cy="${((i * 41) % 200) - half * 200}" r="${1.2 + (i % 4) * 0.5}"/>`).join("")).join("");
const SNOW = `<g fill="#fff" opacity=".92">${flakes}</g>`;
const falls = (melts = SECONDS + 1) => together([paint(SNOW, { loop: "snow" })], { pace: "linear", held: [0, 0, 1], at: move([0, melts - 0.01, melts + 1.6, SECONDS].filter((t) => t <= SECONDS), (t) => [0, 0, 1 - between(t, melts, melts + 1.6)]) });
const drifts = `<rect width="360" height="200" fill="#dbe8f4" opacity=".38"/><g fill="#f7fbff" stroke="#c9d9e8" stroke-width="1.4"><path d="M-6 206 V 178 C 30 166, 64 172, 96 178 C 140 186, 190 172, 232 176 C 280 180, 320 166, 366 174 V 206 Z"/><path d="M0 116 C 14 106, 40 104, 58 114 C 44 119, 16 121, 0 116 Z"/><path d="M296 118 C 312 108, 338 108, 356 118 C 340 123, 312 124, 296 118 Z"/></g>`;
export const snowMelts = { seconds: SECONDS, parts: [
  backdrop("rocky_spring_oasis"),
  paint(drifts, { pace: "linear", held: [0, 0, 1], at: move([0, 5.4, 9.6, SECONDS], (t) => [0, 6 * between(t, 5.4, 9.6), 1 - between(t, 5.4, 9.6)]) }),
  falls(4),
  ...[[96, 4.4, 100], [128, 5.6, 120], [74, 7, 110]].map((g) => gust(...g)),
  someone("youth_rust", 224, { size: 98 }),
  ...splash(SECONDS, [82, 118], [7.2, 8.4, 9.6], { high: 16, wide: 18, drops: 7 }),
] };
// Snow outside the window (of home_room) while the family stays warm.
export const warmAtHome = { seconds: SECONDS, parts: [
  backdrop("home_room"),
  paint(`<defs><clipPath id="snowy-window"><path d="M153.500 61 V 36 C 154 8, 205 8, 205.500 36 V 61 Z"/></clipPath></defs><g clip-path="url(#snowy-window)"><rect x="152" y="12" width="56" height="50" fill="#dfeaf4" opacity=".55"/><path d="M152 62 V 50 C 168 45, 188 53, 208 47 V 62 Z" fill="#f7fbff"/>${Array.from({ length: 20 }, (_, i) => `<circle cx="${155 + ((i * 23) % 50)}" cy="${18 + ((i * 17) % 40)}" r="${0.9 + (i % 3) * 0.4}" fill="#fff"/>`).join("")}</g>`),
  paint(shine(190, 176, 96, "#ffd98a", 0.55), { loop: "flicker" }), put("lamp_on_table", 190, 196, 66),
  someone("girl_joyful", 88, { size: 86 }), someone("young_woman_joyful_gold", 128, { size: 112, talks: true }), someone("boy_standing", 252, { ...LEFT, size: 84, hops: true }),
] };
// Lightning far away, rain, and wind that does what God says.
export const stormObeys = { seconds: SECONDS, parts: [
  backdrop("hills_dusk"),
  paint(shadow(0.42)),
  cloud(78, 34, 210), cloud(232, 34, 230),
  paint(`<path d="M282 50 l-12 24 h10 l-14 28 l28 -34 h-11 l11 -18 Z" fill="#fff0a8" stroke="#e0a93c" stroke-width="1.4" stroke-linejoin="round"/>${shine(276, 72, 60, "#fff6d0", 0.8)}`, { pace: "linear", held: [0, 0, 1], at: move([0, 2, 2.1, 2.7, 2.9, 7, 7.1, 7.7, 7.9, SECONDS], (t) => [0, 0, (t > 2 && t < 2.8) || (t > 7 && t < 7.8) ? 1 : 0]) }),
  paint(rain, { loop: "rain" }),
  ...[[112, 0.8, 110], [138, 3.8, 120], [96, 6.6, 110]].map((g) => gust(...g)),
  someone("david", 180, { size: 114 }),
] };

// Birds among the trees, and goats up on the hill.
export const birdsAndGoats = { seconds: SECONDS, parts: [
  backdrop("hill_country_olive_fig_trees"),
  strides(SECONDS, "goat", [[0.5, 40, 190], [5, 138, 190], [SECONDS, 138, 190]], 78),
  put("goat", 252, 184, 74, { ...LEFT, loop: "nod" }),
  put("sparrow", 196, 192, 34, { loop: "nod" }),
  flying("dove", SECONDS, 38, [[0, -20, 90], [3, 90, 40], [6, 210, 66], [SECONDS, 390, 30]]),
] };
export const ravensFed = { seconds: SECONDS, parts: [
  backdrop("rocky_spring_oasis"),
  put("donkey", 96, 194, 92, { loop: "nod" }), put("goat", 268, 192, 78, { ...LEFT, loop: "nod" }),
  put("grass", 150, 196, 34, { ...still, shade: false }), put("grass", 220, 198, 32, { ...still, shade: false }),
  flying("raven", SECONDS, 58, [[0, 390, 40], [3, 250, 70], [5.6, 170, 60], [SECONDS, -40, 34]], true),
] };

// Someone on the way to Jerusalem, looking up to the hills.
export const upToTheHills = { seconds: 12, parts: downTheRoad(12, DESERT_ROAD, [["man_green", 150, 116]]) };
export const pathOfTheRighteous = { seconds: 12, parts: downTheRoad(12, GREEN_ROAD, [["man_green", 128, 114], ["boy_standing", 200, 86]]) };
export const everlastingWay = { seconds: 12, parts: downTheRoad(12, GREEN_ROAD, [["david", 180, 114], ["sheep", 108, 58]]) };

// "The LORD cast down on them large hailstones from the sky." (Joshua 10:11) Two sheets of hail, each twice as
// tall as the scene, so that it can fall without an end (do-rain in picture-book.css); the near one is bigger.
const hailstones = (many, big, across) =>
  `<g fill="#f4f9ff" stroke="#8ea6bd" stroke-width=".8">${[0, 1].flatMap((half) => Array.from({ length: many }, (_, i) => {
    const [x, y, r] = [(i * across) % 372, ((i * 47) % 200) - half * 200, big + (i % 3) * 0.8];
    return `<path d="M${x} ${y - r} v${-r * 5}" stroke="#e4eefb" stroke-width="${r * 0.7}" stroke-linecap="round" opacity=".45"/><circle cx="${x}" cy="${y}" r="${r}"/>`;
  })).join("")}</g>`;
export const hailOnTheArmy = { seconds: SECONDS, parts: [
  backdrop("ancient_battle_armies_distance"),
  paint(shadow(0.4)),
  paint(`<image href="img/kids/storm_bank.webp" x="-40" y="-44" width="440" height="142" preserveAspectRatio="none"/>`, { loop: "drift" }),
  together([paint(hailstones(22, 1.4, 59), { loop: "rain" }), paint(hailstones(16, 2.6, 83), { loop: "rain", wait: 0.6 })], { within: [[0, 24], [360, 24], [360, 200], [0, 200]] }),
] };

// Jesus and Nicodemus talk at night (John 3:4-5): close to Nicodemus as he asks, then over to Jesus.
const atNight = (from, to) => ({ seconds: SECONDS, parts: [seenFrom(from, to, [backdrop("nicodemus_listens_to_jesus")])] });
export const nicodemusAsks = atNight([100, 76, 1.75], [120, 88, 1.4]);
export const jesusAnswers = atNight([180, 100, 1], [226, 82, 1.45]);
// "The wind blows where it wishes." (John 3:8) A night breeze goes by while Jesus talks with Nicodemus.
export const windInTheNight = { seconds: SECONDS, parts: [
  backdrop("nicodemus_listens_to_jesus"), ...[[34, 0.8, 110], [58, 3.6, 120], [24, 6.4, 100]].map((g) => gust(...g)),
] };
