// Jesus walks on the water at night, and Peter steps out to meet Him (Matthew 14:13-33).
import { onTheWaves } from "./jonah-at-sea.js";
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { MOMENT, ease, fromTo, foam, timeline } from "./real-motion.js";
import { boat, crowd, moon, sail, shadow, shine, starlight, waves } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false };
const still = { loop: "" };
export const SECONDS = 12;

/* ---------- The boat, the wind and the waves ---------- */
const rider = ([name, x, y, size, options]) => put(name, x, y, size, { ...air, loop: "breathe", ...options });
// A boat with people in it. They all rise and tip with the waves together.
// The wind tears at the sail in a storm; on a quiet sea it is rolled up.
export const boatOf = (seconds, x, y, s, people, wild) => onTheWaves(seconds, [paint(sail(x, y, s, wild(0) > 0.3 ? "torn" : "furled")), ...people.map(rider), paint(boat(x, y, s))], wild);
// The waves close to us heave the other way.
export const near = (seconds, wild, y = 166) =>
  together([paint(waves("storm_waves", y), { loop: "drift", wait: 8 })], { pace: "linear", held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, seconds * 6), (t) => [0, -4 * wild(t) * Math.sin(t * 1.55 + 0.6)]) });
// Streaks of wind, which cross the sky and are gone.
export const wind = (seconds, times) => times.map(([start, y, wide = 120], i) =>
  paint(`<path d="M0 ${y} q ${wide * 0.3} -7 ${wide * 0.62} 0 t ${wide * 0.38} -4 q 9 -7 3 -12 q -7 -3 -9 4" fill="none" stroke="#dbe9f4" stroke-width="${i % 2 ? 1.6 : 2.1}" stroke-linecap="round"/>`, {
    pace: "linear", held: [0, 0, 0],
    at: timeline(seconds)([0, start - MOMENT, ...fromTo(start, start + 1.5, 6), seconds], (t) => { const s = Math.min(1, Math.max(0, (t - start) / 1.5)); return [370 - 520 * s, 0, 0.5 * Math.sin(Math.PI * s)]; }),
  }));
export const GUSTS = [[0.4, 40], [1.9, 74, 90], [3.4, 26, 140], [5, 60], [6.7, 34, 100], [8.2, 80], [9.8, 48, 130]];
const night = (...parts) => [backdrop("storm_sea"), paint(moon(52, 34, 11)), ...parts];

// Rings on the water round the feet of someone who stands on it.
const rings = (x, y) => paint(`<g fill="none" stroke="#dff1f6" stroke-linecap="round"><path d="M${x - 24} ${y + 1} q 24 8 48 0" stroke-width="2.200"/><path d="M${x - 34} ${y + 4} q 34 11 68 0" stroke-width="1.300" opacity=".7"/></g>`, { loop: "drift" });
// He walks on the water: up and down with the waves, and never under them.
const onWater = (seconds, name, places, size, { stepping = 0.6, ...options } = {}) => {
  const [[, sx, sy]] = places;
  const where = (t) => {
    const i = Math.max(1, places.findIndex(([when]) => when >= t) < 0 ? places.length - 1 : places.findIndex(([when]) => when >= t));
    const [[t0, x0, y0, s0 = 1], [t1, x1, y1, s1 = 1]] = [places[i - 1], places[i]];
    const s = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
    const goes = x0 !== x1 && s < 1;
    return [x0 + (x1 - x0) * s - sx, y0 + (y1 - y0) * s - sy + 1.8 * Math.sin(t * 1.4) - (goes ? 1.4 * Math.abs(Math.sin((t / stepping) * Math.PI)) : 0), 1, s0 + (s1 - s0) * s, goes ? 1.8 * Math.sin((t / stepping) * Math.PI) : 0];
  };
  return together([rings(sx, sy), put(name, sx, sy, size, { ...air, ...still, ...options })], { pace: "linear", around: [sx, sy], held: where(seconds), at: timeline(seconds)(fromTo(0, seconds, seconds * 8), where) });
};

export const strongWind = () => night(...wind(SECONDS, GUSTS),
  boatOf(SECONDS, 184, 142, 1.05, [["john_apostle_sorrow", 126, 168, 92], ["peter_open_sad", 176, 168, 98], ["andrew", 236, 168, 94, LEFT]], () => 0.95),
  near(SECONDS, () => 1));

export const comesInTheNight = () => night(paint(shine(110, 120, 80, "#fff3c4", 0.5), { loop: "glow" }), ...wind(SECONDS, GUSTS),
  boatOf(SECONDS, 280, 146, 0.86, [["john_apostle_sorrow", 236, 168, 78], ["peter_open_sad", 280, 168, 84], ["man_blue_sad", 322, 168, 78, LEFT]], () => 0.7),
  near(SECONDS, () => 0.7, 172),
  onWater(SECONDS, "jesus", [[0, 34, 158, 0.62], [9.4, 128, 184, 1], [SECONDS, 128, 184, 1]], 112));

const BOAT = [92, 146, 0.94];
const peterAsks = () => night(paint(shine(286, 118, 84, "#fff3c4", 0.5), { loop: "glow" }), ...wind(SECONDS, GUSTS.slice(2)),
  boatOf(SECONDS, ...BOAT, [["john_apostle_sorrow", 46, 170, 84], ["andrew", 92, 170, 86], ["peter_open", 142, 170, 98]], () => 0.55),
  near(SECONDS, () => 0.6, 172),
  onWater(SECONDS, "jesus", [[0, 288, 184], [SECONDS, 288, 184]], 112, LEFT));

// "Peter got down out of the boat, walked on the water, and came toward Jesus." (14:29)
const STEPS = 12;
const stepsOut = () => {
  const [climbs, lands, stops] = [1.4, 2.7, 9.6];
  const [x0, y0] = [142, 170];
  const [x1, y1, x2] = [190, 186, 226];
  const where = (t) => {
    if (t <= climbs) return [0, 0];
    if (t <= lands) { const s = (t - climbs) / (lands - climbs); return [(x1 - x0) * ease(s), (y1 - y0) * s - 24 * Math.sin(Math.PI * s), 1, 1, 6 * Math.sin(Math.PI * s)]; }
    const s = Math.min(1, (t - lands - 0.8) / (stops - lands - 0.8));
    const goes = s > 0 && s < 1;
    const beat = (t / 0.75) * Math.PI;
    return [x1 - x0 + (x2 - x1) * Math.max(0, s), y1 - y0 + 1.6 * Math.sin(t * 1.4) - (goes ? 1.6 * Math.abs(Math.sin(beat)) : 0), 1, 1, goes ? 3 * Math.sin(beat) : 0];
  };
  const peter = (parts, extra) => together(parts, { pace: "linear", around: [x0, y0], ...extra });
  const times = fromTo(0, STEPS, 100);
  return night(paint(shine(304, 118, 84, "#fff3c4", 0.5), { loop: "glow" }), ...wind(STEPS, GUSTS.slice(3)),
    boatOf(STEPS, ...BOAT, [["john_apostle", 46, 170, 84], ["andrew", 92, 170, 86]], () => 0.45),
    near(STEPS, () => 0.5, 174),
    onWater(STEPS, "jesus", [[0, 308, 184], [STEPS, 308, 184]], 112, LEFT),
    foam(STEPS, [x1, y1], lands, 26),
    peter([put("peter_open", x0, y0, 98, { ...air, ...still })], { held: where(STEPS), at: timeline(STEPS)(times, where) }),
    peter([rings(x0, y0)], { held: where(STEPS), at: timeline(STEPS)([...times, lands, lands + 0.2].sort((a, b) => a - b), (t) => { const [dx, dy] = where(t); return [dx, dy, t > lands ? 1 : 0]; }) }),
  );
};

// "But when he saw the strength of the wind, he was afraid, and beginning to sink, cried out." (14:30)
const SINKS = 11;
const LINE = 176;
const sinks = () => {
  const [looks, down] = [2.2, 7.4];
  const [x, y] = [196, 184];
  const deep = (t) => (t < looks ? 0 : 46 * ease((t - looks) / (down - looks)) + 3 * Math.sin((t - looks) * 1.7));
  const where = (t) => [2 * Math.sin(t * 1.1), deep(t), 1, 1, t < looks ? 0 : 5 * Math.sin((t - looks) * 1.7), LINE + 8 - 2 * Math.min(1, deep(t) / 20)];
  const times = fromTo(0, SINKS, 80);
  const ring = (start) => paint(`<path d="M${x - 28} ${LINE + 6} q 28 12 56 0" fill="none" stroke="#e6f5f8" stroke-width="1.500" stroke-linecap="round"/>`, { around: [x, LINE + 6], held: [0, 0, 0], at: timeline(SINKS)([0, start, start + 0.2, start + 1.2, start + 2.4, SINKS], (t) => [0, 0, t > start && t < start + 1.3 ? 0.7 : 0, t <= start ? 0.8 : t < start + 1 ? 0.9 : t < start + 2 ? 1.4 : 1.8]) });
  const standing = together([rings(x, y)], { held: [0, 0, 0], at: timeline(SINKS)([0, looks, looks + 0.6, SINKS], (t) => [0, 0, t <= looks ? 1 : 0]) });
  return night(paint(shine(304, 118, 84, "#fff3c4", 0.5), { loop: "glow" }), ...wind(SINKS, GUSTS),
    boatOf(SINKS, 62, 142, 0.74, [["john_apostle_sorrow", 30, 160, 66], ["andrew", 74, 160, 68]], () => 0.9),
    near(SINKS, () => 1, 172),
    onWater(SINKS, "jesus", [[0, 308, 184], [6.4, 308, 184], [9.6, 268, 186], [SINKS, 268, 186]], 112, { ...LEFT, stepping: 0.5 }),
    standing, put("peter_open_sad", x, y, 104, { ...air, ...still, pace: "linear", around: [x, y - 40], held: where(SINKS), at: timeline(SINKS)(times, where) }),
    ...[2.8, 4.6, 6.4, 8.2].map(ring), foam(SINKS, [x, LINE + 6], looks + 0.6, 34),
  );
};

const calmNight = () => [backdrop("calm_lake"), paint(shadow(0.56)), paint(starlight(24, 80), { loop: "glow" }), paint(moon(52, 34, 11))];
// "And when they had climbed back into the boat, the wind died down." (14:32)
export const CALMS = 11;
export const windStops = () => {
  const [from, to] = [1.5, 6];
  const wild = (t) => 0.95 - 0.8 * ease((t - from) / (to - from));
  return [...calmNight(),
    together([backdrop("storm_sea")], { held: [0, 0, 0], at: timeline(CALMS)([0, from, to, CALMS], (t) => [0, 0, t <= from ? 1 : 0]) }),
    ...wind(CALMS, GUSTS.slice(0, 2)),
    boatOf(CALMS, 184, 140, 1.1, [["john_apostle", 116, 166, 90], ["jesus", 178, 168, 106], ["peter_open", 240, 168, 98, LEFT]], wild),
    together([near(CALMS, wild, 166)], { held: [0, 0, 0.35], at: timeline(CALMS)([0, from, to, CALMS], (t) => [0, 0, t <= from ? 1 : 0.35]) }),
  ];
};
const worship = () => [...calmNight(), paint(shine(184, 104, 110, "#fff3c4", 0.6), { loop: "glow" }),
  boatOf(SECONDS, 184, 140, 1.1, [["young_man_kneeling_blue", 112, 164, 78], ["jesus", 182, 168, 110], ["peter_open", 250, 166, 94, LEFT]], () => 0.15),
  together([paint(waves("storm_waves", 166), { loop: "drift", wait: 8 })], { held: [0, 0, 0.35], at: timeline(SECONDS)([0, SECONDS], () => [0, 0, 0.35]) })];

export const walksOnTheWater = (chapter) =>
  storybook(chapter, "walk", "John the Baptist is in prison. Jesus feeds a big crowd. That night Jesus walks on the water toward His friends in the boat. Peter steps out to meet Him, becomes afraid and starts to sink. Jesus reaches out and saves him.", [
    { from: 1, words: "John the Baptist is in prison, because he told King Herod what was right.", seconds: 10, parts: [backdrop("john_baptist_in_prison")] },
    { from: 6, words: "At his birthday feast King Herod makes a foolish promise, and because of it John is put to death. John’s friends lay him in a tomb.", seconds: 10, parts: [backdrop("herod_banquet_covered_platter", { hush: true })], gentle: [backdrop("john_baptist_in_prison", { hush: true })] },
    { from: 13, words: "When Jesus hears about John, He goes away in a boat to a quiet place. But the crowds follow Him on foot. He cares about them, and He heals the ones who are sick.", seconds: 12, parts: [backdrop("sea_of_galilee"), paint(crowd(180, 150, 340, "worried")), someone("jesus_adult_solemn", 98, { size: 120 }), someone("sick_man_sitting_ill", 184, { size: 98, ...LEFT }), someone("old_woman_grieving", 250, { size: 104, ...LEFT }), someone("man_green_sad", 312, { size: 106, ...LEFT })] },
    { from: 15, words: "It is getting late, and nobody has eaten. The disciples want to send the people away to buy food. “You give them something to eat,” Jesus says.", seconds: 11, parts: [backdrop("hills_dusk"), paint(crowd(180, 150, 340, "calm")), someone("jesus", 98, { size: 120 }), someone("peter_open_sad", 194, { size: 112, ...LEFT }), someone("andrew", 258, { size: 108, ...LEFT }), someone("john_apostle", 316, { size: 106, ...LEFT })] },
    { from: 19, words: "Jesus looks up to heaven and gives thanks. With five loaves and two fish, He feeds them all.", seconds: 11, parts: [backdrop("feeding_five_thousand")] },
    { from: 20, words: "Everyone eats until they are full. The disciples pick up twelve baskets of leftovers!", seconds: 9, parts: [backdrop("feeding_twelve_baskets_leftovers")] },
    { from: 22, words: "Jesus sends the disciples ahead in the boat. Then He goes up on the mountain by Himself to pray.", seconds: 10, parts: [backdrop("hills_night"), paint(shine(180, 130, 100, "#fff3c4", 0.5), { loop: "glow" }), someone("jesus_praying", 180, { size: 112 }), paint(starlight(26, 70), { loop: "glow" })] },
    { from: 24, words: "Out on the lake, the wind is strong. The waves push against the little boat, and it is far from land.", seconds: SECONDS, parts: strongWind() },
    { from: 25, words: "That night Jesus walks on the water toward His friends in the boat, and they are frightened. He says, “Take courage! It is I. Do not be afraid.”", seconds: SECONDS, parts: comesInTheNight() },
    { from: 28, words: "“Lord, if it is You,” Peter says, “command me to come to You on the water.”", seconds: SECONDS, parts: peterAsks() },
    { from: 29, words: "“Come,” says Jesus. Peter climbs down out of the boat, and he walks on the water toward Jesus!", seconds: STEPS, parts: stepsOut() },
    { from: 30, words: "But then Peter looks at the strong wind. He is afraid, and he begins to sink. “Lord, save me!” he cries.", seconds: SINKS, parts: sinks() },
    { from: 31, words: "Right away Jesus reaches out His hand and takes hold of Peter. “You of little faith,” He says, “why did you doubt?”", seconds: 11, parts: [backdrop("peter_reaching_on_water")] },
    { from: 32, words: "They climb into the boat, and the wind stops.", seconds: CALMS, parts: windStops() },
    { from: 33, words: "Everyone in the boat worships Jesus. “Truly You are the Son of God!” they say.", seconds: SECONDS, parts: worship() },
  ]);
