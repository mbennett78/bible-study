// What moves in the first stories (Genesis 1-4): light comes, land rises out of the water, plants grow,
// day turns to night, fish and birds come, and a sword of flame turns at the way back to the garden.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { ease, fromTo, puff, timeline } from "./real-motion.js";
import { beam, shaded } from "./scenery.js";

export const LIGHT_SECONDS = 10;
export const LAND_SECONDS = 11;
export const GROW_SECONDS = 12;
export const DAY_SECONDS = 16;
export const LEAP_SECONDS = 12;
export const DUST_SECONDS = 12;
export const SWORD_SECONDS = 12;
const air = { shade: false };

// "Let there be light," over the dark water.
export const lightComes = () => [
  backdrop("creation_waters_spirit_hovering"),
  backdrop("creation_day1_light", { pace: "linear", at: timeline(LIGHT_SECONDS)([0, 1.2, 2, 3.4, 5, LIGHT_SECONDS], (t) => [0, 0, t <= 1.2 ? 0 : t === 2 ? 0.3 : t === 3.4 ? 0.8 : 1]) }),
];

// The six days are finished paintings, taken apart (img/kids/painted_*, eden_*, land_*), so that each thing
// can come to its own place in them. piece: a cut-out, where its left top corner is in the painting.
const piece = (name, x, y, wide, high, options) => paint(`<image href="img/kids/${name}.webp" x="${x}" y="${y - 1.3}" width="${wide}" height="${high}"/>`, options);
// How far along the time t is between two others, from 0 to 1, without a jerk at either end.
const along = (t, from, to) => ease(Math.min(1, Math.max(0, (t - from) / (to - from))));
const appears = (seconds, from, to) => ({ pace: "linear", at: timeline(seconds)([0, ...fromTo(from, to, 8), seconds], (t) => [0, 0, along(t, from, to)]) });

// "Let the dry land appear": the water goes down, and first a hilltop shows, then the shore, then all of it.
export const landRises = () => {
  const show = timeline(LAND_SECONDS);
  const [far, whole] = [[3, 5.4], [5.6, 8.6]];
  return [
    backdrop("creation_open_sea"),
    together([piece("land_hilltop", 0, 0, 360, 202.5, { pace: "linear", at: show([0, ...fromTo(0.4, 3.2, 14), LAND_SECONDS], (t) => [0, 46 * (1 - along(t, 0.4, 3.2))]) })], { within: [[0, 0], [360, 0], [360, 83.6], [0, 83.6]] }),
    piece("land_far_shore", 0, 0, 360, 202.5, appears(LAND_SECONDS, ...far)),
    backdrop("creation_bare", appears(LAND_SECONDS, ...whole)),
  ];
};

// "The earth produced vegetation": the grass, then everything grows out of the ground, far away and near.
const PLANTS = [["orange_tree", 204, 31.5, 70.1, 62.4], ["berry_bush", 250.1, 68.2, 63.6, 34.7], ["apple_tree", 243.4, 0, 116.6, 116.1, [360, 0], 0.72], ["lilies", 197.4, 108.8, 66.9, 45.8], ["wheat", 262.3, 99, 97.7, 65.4, [360, 164]], ["peas", 214.5, 136.3, 81.4, 66.2], ["pink_flowers", 144, 152.8, 89.6, 49.7], ["yellow_flowers", 56.6, 145.3, 130.3, 57.2], ["red_berries", 286.5, 148.3, 73.5, 54.2, [360, 203]]];
export const plantsGrow = () => [
  backdrop("creation_bare"),
  backdrop("creation_grass", appears(GROW_SECONDS, 0.3, 2.4)),
  ...PLANTS.map(([name, x, y, wide, high, root = [x + wide / 2, y + high], small = 0.06], i) => {
    const starts = 1.6 + i * 0.8;
    return piece(`eden_${name}`, x, y, wide, high, { pace: "linear", around: root, at: timeline(GROW_SECONDS)([...new Set([0, ...fromTo(starts, starts + 2.4, 14), GROW_SECONDS])], (t) => {
      const s = Math.min(1, Math.max(0, (t - starts) / 2.4));
      return [0, 0, Math.min(1, s * (small > 0.5 ? 1.5 : 6)), small + (1 - small) * (1 - (1 - s) ** 3)];
    }) });
  }),
  backdrop("creation_day3_land_plants", appears(GROW_SECONDS, 10.2, 11.8)),
];

// The sun goes up out of the sea and down behind the hill. Then it is night, and the moon comes up.
const OPEN_SKY = [[0, 0], [252, 0], [247, 28], [238, 37], [218, 35], [205, 42], [184, 41], [160, 45], [127, 54], [90, 58], [60, 66], [26, 71], [8, 76], [0, 76]];
export const dayAndNight = () => {
  const turn = timeline(DAY_SECONDS);
  const up = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from)));
  return [
    backdrop("creation_day3_land_plants"),
    together([piece("painted_sun", 0, 0, 56, 56, { pace: "linear", held: [70, -4], at: turn([...fromTo(0, 8, 32), DAY_SECONDS], (t) => [-6 + 166 * up(t, 0, 8), 62 - 66 * Math.sin(Math.PI * (0.12 + 0.88 * up(t, 0, 8)))]) })], { within: OPEN_SKY }),
    backdrop("creation_night", appears(DAY_SECONDS, 6, 9.4)),
    together([
      piece("painted_stars", 0, 0, 314, 71.4, appears(DAY_SECONDS, 8, 10.4)),
      piece("painted_moon", 0, 0, 34, 31, { pace: "linear", held: [0, 0, 0], at: turn([0, ...fromTo(8, DAY_SECONDS, 28)], (t) => [14 + 112 * up(t, 8, DAY_SECONDS), 78 - 66 * Math.sin((Math.PI / 2) * up(t, 8, DAY_SECONDS)), t > 7.9 ? 1 : 0]) }),
    ], { within: OPEN_SKY }),
  ];
};

// "Let the waters teem with living creatures, and let birds fly above the earth." They come from far away
// to their places in the painting: [name, x, y, wide, high, when, from how far to the side and down].
const FILLED = [
  ["fish_school", 130.7, 128.8, 65.4, 15.4, 0.6, -34, 3], ["ducks", 185.6, 33.6, 48.2, 23.4, 1, -50, 10], ["striped_fish", 73.2, 124.9, 52.5, 33.2, 1.4, 40, 6], ["doves", 140.5, 7.7, 35.4, 27.9, 1.8, 30, 24],
  ["turtle", 218.8, 135.2, 50.4, 25.7, 2.2, -40, 4], ["gull_far", 317.7, 40, 28.5, 17.8, 2.5, 20, 12], ["blue_fish", 171.6, 137, 42.4, 24.8, 2.9, -30, -4], ["parrot", 43, 35.2, 38.1, 33, 3.2, 44, 20],
  ["ray", 280.9, 125.6, 53.1, 26.1, 3.6, -34, 5], ["kingfisher", 92.3, 19.3, 38.4, 30.9, 4, -20, 30], ["clownfish", 125.8, 154.7, 39, 19.7, 4.3, 26, -6], ["gull", 259.3, 7.8, 66, 36.6, 4.7, 40, 26],
  ["squid", 267.4, 154, 36.8, 22.1, 5, 24, -6], ["jellyfish", 313.9, 132.9, 36.6, 27.4, 5.4, -10, 8],
];
export const FILL_SECONDS = 12;
const arrives = ([name, x, y, wide, high, starts, dx, dy], i) => piece(`painted_${name}`, x, y, wide, high, { pace: "linear", around: [x + wide / 2, y + high / 2], held: [0, 0], at: timeline(FILL_SECONDS)([...new Set([0, starts, ...fromTo(starts, FILL_SECONDS, 34)])], (t) => {
  const s = along(t, starts, starts + 3.2);
  return [dx * (1 - s) + 1.6 * Math.sin(t * 0.9 + i), dy * (1 - s) + 1.1 * Math.sin(t * 1.3 + i * 2), Math.min(1, Math.max(0, (t - starts) / 0.9)), 0.35 + 0.65 * s];
}) });
// A dolphin jumps out of the sea and falls back in. The sea hides it until it leaps.
const LEAPS = 1.5; // seconds
const dolphin = (seconds, name, [x, y, wide, high], starts, sea, across) => {
  const begins = [starts].flat();
  const now = (t) => begins.map((s) => (t - s) / LEAPS).find((s) => s > 0 && s < 1);
  return together([piece(`painted_${name}`, x, y, wide, high, { pace: "linear", around: [x + wide / 2, y + high / 2], held: [0, 0], at: timeline(seconds)([...new Set([0, ...begins.flatMap((s) => fromTo(s, s + LEAPS, 16)), seconds])], (t) => {
      const s = now(t);
      return s === undefined ? [0, 44, 0] : [across * (s - 0.5), 40 * (2 * s - 1) ** 2 - 3, 1, 1, -26 + 62 * s];
    }) })], { within: [[0, 0], [360, 0], [360, sea], [0, sea]] });
};
export const seaAndSkyFill = () => [backdrop("creation_sea_and_sky"), ...FILLED.map(arrives)];

// "Be fruitful and multiply and fill the waters": nearer to the sea, where more and more of them play.
const crosses = (name, wide, high, [from, x0, y0], [to, x1, y1], i = 0) => piece(`painted_${name}`, 0, 0, wide, high, { pace: "linear", held: [(x0 + x1) / 2, (y0 + y1) / 2], at: timeline(LEAP_SECONDS)(fromTo(0, LEAP_SECONDS, 48), (t) => {
  const s = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return [x0 + (x1 - x0) * s, y0 + (y1 - y0) * s + 1.6 * Math.sin(t * 1.4 + i)];
}) });
export const fishAndBirds = () => [
  together([
    backdrop("creation_sea_and_sky"),
    crosses("fish_school", 65.4, 15.4, [0, 160, 132], [12, 236, 128]),
    crosses("fish_school", 52, 12.3, [0, 196, 152], [12, 282, 146], 2),
    crosses("blue_fish", 42.4, 24.8, [0, 178, 146], [12, 212, 152], 4),
    crosses("turtle", 50.4, 25.7, [0, 226, 132], [12, 288, 126], 1),
    crosses("clownfish", 39, 19.7, [0, 268, 152], [12, 246, 156], 3),
    crosses("gull", 66, 36.6, [0, 352, 48], [12, 196, 50]),
    crosses("ducks", 48.2, 23.4, [0, 116, 34], [12, 262, 52], 2),
    dolphin(LEAP_SECONDS, "dolphin", [262, 76, 42.5, 34], [1.6, 7.4], 104, 34),
    dolphin(LEAP_SECONDS, "dolphin_far", [308, 82, 31, 16.2], [2.6, 5, 9.4], 97, 26),
  ], { pace: "linear", around: [330, 128], held: [0, 0, 1, 1.5], at: timeline(LEAP_SECONDS)(fromTo(0, LEAP_SECONDS, 24), (t) => [0, 0, 1, 1.2 + 0.36 * along(t, 0, 7)]) }),
];

// The animals, before there are people: big ones, little ones, and a tortoise that crawls through the grass.
export const ANIMALS_SECONDS = 12;
export const animalsCome = () => [
  together([
    backdrop("creation_animals"),
    piece("painted_tortoise", 214, 158, 36, 17.4, { pace: "linear", held: [-14, 1], at: timeline(ANIMALS_SECONDS)(fromTo(0, ANIMALS_SECONDS, 60), (t) => [6 - 2.4 * (t + 0.28 * Math.sin(t * 4.2)), 0.12 * t, 1, 1, 0.9 * Math.sin(t * 4.2)]) }),
  ], { pace: "linear", around: [330, 170], held: [0, 0], at: timeline(ANIMALS_SECONDS)(fromTo(0, ANIMALS_SECONDS, 24), (t) => [0, 0, 1, 1.42 - 0.42 * along(t, 1.5, 9)]) }),
];

// "Every seed-bearing plant, and every tree whose fruit contains seed": the fruit from near by, down to the
// wheat and the berries, and then all that He has made.
export const FRUIT_SECONDS = 13;
const LOOKS = [[0, 2.1, 316, 34], [2.4, 2.1, 316, 34], [6, 1.9, 318, 128], [8, 1.9, 312, 132], [FRUIT_SECONDS - 1.4, 1, 180, 100], [FRUIT_SECONDS, 1, 180, 100]];
export const foodForAll = () => [
  together([backdrop("creation_day3_land_plants")], { pace: "linear", around: [0, 0], held: [0, 0], at: timeline(FRUIT_SECONDS)(fromTo(0, FRUIT_SECONDS, 52), (t) => {
    const i = Math.max(1, LOOKS.findIndex(([when]) => when >= t));
    const [[t0, ...a], [t1, ...b]] = [LOOKS[i - 1], LOOKS[i]];
    const s = along(t, t0, t1);
    const [near, x, y] = a.map((v, k) => v + (b[k] - v) * s);
    const keep = (v, most) => Math.min(0, Math.max(most * (1 - near), v));
    return [keep(180 - x * near, 360), keep(100 - y * near, 200), 1, near];
  }) }),
];

// "Then the LORD God formed man from the dust of the ground and breathed the breath of life into him."
export const dustToMan = () => {
  const show = timeline(DUST_SECONDS);
  const whirl = (start, dx) => puff(DUST_SECONDS, [[168, 182, 10], [180, 176, 13], [194, 182, 10]], [180, 180], [dx, -46], 2.3, start, 3);
  return [
    backdrop("desert_road_dawn"),
    paint(beam(180, 130), { pace: "linear", at: show([0, 3, 5, DUST_SECONDS], (t) => [0, 0, t < 4 ? 0.35 : 1]) }),
    someone("adam_bare", 180, { ...air, y: 190, size: 114, pace: "linear", at: show([0, 3.2, 5.4, DUST_SECONDS], (t) => [0, t < 4 ? 8 : 0, t < 4 ? 0 : 1]) }),
    ...[[0.4, -14], [1.3, 12], [2.2, -4], [3, 8]].map(([start, dx]) => whirl(start, dx)),
    put("stones_bare", 144, 218, 152, air), put("stones_bare", 218, 218, 152, { ...air, flip: true }), put("grass", 180, 214, 66, { ...air, loop: "sway" }),
  ];
};

// "Cherubim on the east side of the Garden of Eden, along with a whirling sword of flame."
const sword = shaded(["#fff3b0", "#ffb53c", "#e8622a"], (fire) =>
  `<path d="M180 100 C 171 82, 175 62, 180 38 C 185 62, 189 82, 180 100 Z" fill="${fire}" stroke="#c9481c" stroke-width="1.4"/><path d="M180 92 C 177 78, 178 64, 180 52 C 182 64, 183 78, 180 92 Z" fill="#fffbe0"/><path d="M170 101 H190" stroke="#8a5a20" stroke-width="4" stroke-linecap="round"/><path d="M180 101 V112" stroke="#6b4218" stroke-width="4" stroke-linecap="round"/>`);
export const guardedGarden = () => [
  backdrop("garden_eden_four_rivers"),
  paint(`<rect width="360" height="200" fill="#3a2440" opacity=".26"/>`),
  put("angel_standing_serious", 78, 188, 132, { loop: "breathe" }),
  put("angel_standing_serious", 282, 188, 132, { flip: true, loop: "breathe", wait: 2 }),
  paint(`<circle cx="180" cy="100" r="58" fill="#ffcf6a" opacity=".28"/>`, { loop: "flicker" }),
  together([paint(sword)], { pace: "linear", around: [180, 100], at: timeline(SWORD_SECONDS)([0, SWORD_SECONDS], (t) => [0, 0, 1, 1, (t / SWORD_SECONDS) * 1080]) }),
];

// The way out: they go, slowly, with their heads down.
export const theyLeave = () => {
  // A step, a little rest, and another step.
  const steps = (t) => {
    const gone = Math.min(9, t / 1.05);
    const s = Math.min(1, (gone % 1) / 0.65);
    return [(Math.floor(gone) + ease(s)) * 8, -2 * Math.sin(Math.PI * s), 1, 1, 0.9 * Math.sin(Math.PI * s) * (Math.floor(gone) % 2 ? -1 : 1)];
  };
  return [
    backdrop("wilderness_desert_road"),
    put("tree_grove", 24, 186, 140, { loop: "sway" }), put("fruit_tree", -6, 194, 96, { loop: "sway", wait: 2 }),
    together([someone("adam_skins_sad", 128, { size: 108 }), someone("eve_skins_sad", 186, { size: 106 })], { pace: "linear", around: [156, 188], at: timeline(SWORD_SECONDS)(fromTo(0, SWORD_SECONDS, 96), steps) }),
  ];
};
