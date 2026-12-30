// What moves in the first stories (Genesis 1-4): light comes, land rises out of the water, plants grow,
// day turns to night, fish leap, and a sword of flame turns at the way back to the garden.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { MOMENT, flying, foam, fromTo, puff, splash, timeline } from "./real-motion.js";
import { beam, moon, shaded, shadow, starlight, waves } from "./scenery.js";

export const LIGHT_SECONDS = 10;
export const LAND_SECONDS = 11;
export const GROW_SECONDS = 12;
export const DAY_SECONDS = 16;
export const LEAP_SECONDS = 12;
export const DUST_SECONDS = 12;
export const SWORD_SECONDS = 12;
const air = { shade: false };
const ease = (s) => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, s)))) / 2;

// "Let there be light," over the dark water.
export const lightComes = () => [
  backdrop("creation_waters_spirit_hovering"),
  backdrop("creation_day1_light", { pace: "linear", at: timeline(LIGHT_SECONDS)([0, 1.2, 2, 3.4, 5, LIGHT_SECONDS], (t) => [0, 0, t <= 1.2 ? 0 : t === 2 ? 0.3 : t === 3.4 ? 0.8 : 1]) }),
];

// "Let the dry land appear": hills come up out of the sea, and the water runs off them.
const land = shaded(["#d8b987", "#b48d5c"], (sand) => shaded(["#c19b68", "#9b7748"], (back) =>
  `<path d="M150 230 C 170 150, 204 116, 236 118 C 268 120, 284 142, 306 146 C 340 150, 360 180, 380 230 Z" fill="${back}" stroke="#7b5b38" stroke-width="2"/><path d="M-20 230 C 6 172, 44 140, 88 136 C 128 132, 152 154, 190 158 C 232 162, 262 188, 280 230 Z" fill="${sand}" stroke="#7b5b38" stroke-width="2"/><path d="M34 162 C 60 150, 82 150, 104 156 M120 172 C 150 170, 172 176, 194 186 M226 138 C 244 134, 262 144, 278 156" fill="none" stroke="#8d6a42" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`));
export const landRises = () => {
  const up = timeline(LAND_SECONDS);
  return [
    backdrop("calm_sea"),
    together([paint(land)], { pace: "linear", at: up([...fromTo(0, 7, 28), LAND_SECONDS], (t) => [0, 96 * (1 - ease((t - 0.6) / 6))]) }),
    foam(LAND_SECONDS, [88, 166], 4.7, 44),
    foam(LAND_SECONDS, [246, 166], 3.8, 40),
    paint(waves("calm_waves", 158), { loop: "drift", wait: 8 }),
  ];
};

// "The earth produced vegetation": everything comes up out of the ground, one after another.
const PLANTS = [["palm_tree", 316, 168, 132], ["fruit_tree", 60, 172, 126], ["fig_tree", 224, 164, 100], ["grapevine_growing", 268, 196, 74], ["wheat_and_barley", 142, 186, 80], ["wildflowers", 106, 198, 54], ["wildflowers", 206, 200, 56]];
export const plantsGrow = () => [
  backdrop("green_pasture"),
  ...PLANTS.map(([name, x, y, size], i) => {
    const starts = 0.5 + i * 0.95;
    return put(name, x, y, size, { pace: "linear", around: [x, y], at: timeline(GROW_SECONDS)([...new Set([0, ...fromTo(starts, starts + 2, 14), GROW_SECONDS])], (t) => {
      const s = Math.min(1, Math.max(0, (t - starts) / 2));
      const grown = 1 - (1 - s) ** 3 + 0.07 * Math.sin(Math.PI * s) * s;
      return [0, 0, s > 0 ? 1 : 0, 0.05 + 0.95 * grown];
    }) });
  }),
];

// The sun crosses the sky, and then the moon does. They rise out of the sea, and go down into it.
const SKY = [[-40, -60], [400, -60], [400, 143], [-40, 143]];
export const dayAndNight = () => {
  const turn = timeline(DAY_SECONDS);
  const across = (t) => [-130 + 260 * t, 130 - 130 * Math.sin(Math.PI * t)];
  const night = { pace: "linear", at: turn([0, 6.8, 8.6, 14.6, DAY_SECONDS], (t) => [0, 0, t === 8.6 || t === 14.6 ? 1 : 0]) };
  return [
    backdrop("calm_sea"),
    paint(shadow(0.66), night),
    paint(starlight(30, 74), night),
    together(
      [
        put("sun", 180, 72, 58, { ...air, pace: "linear", held: [-70, 14], at: turn([...fromTo(0, 8, 32), DAY_SECONDS], (t) => across(Math.min(1, t / 8))) }),
        together([paint(moon(180, 44, 15))], { pace: "linear", held: [0, 0, 0], at: turn([0, ...fromTo(8, DAY_SECONDS, 32)], (t) => across(Math.max(0, (t - 8) / 8))) }),
      ],
      { within: SKY },
    ),
  ];
};

// "Let the waters teem with living creatures, and let birds fly above the earth."
const leaps = (x, size, starts, wide, high, flip) => {
  const long = 1.3;
  const [y, way] = [204, flip ? -1 : 1];
  const where = (t) => {
    const s = Math.min(1, Math.max(0, (t - starts) / long));
    return [way * wide * s, -high * 4 * s * (1 - s), s > 0 && s < 1 ? 1 : 0, 1, way * (-48 + 96 * s)];
  };
  const times = [...new Set([0, starts - MOMENT, ...fromTo(starts + MOMENT, starts + long - MOMENT, 16), starts + long, LEAP_SECONDS])];
  return [
    put("fish", x, y, size, { ...air, flip, pace: "linear", around: [x, y - size / 2], held: [(way * wide) / 2, -high * 0.6], at: timeline(LEAP_SECONDS)(times, where) }),
    ...splash(LEAP_SECONDS, [x, 168], starts, { high: 26, wide: 26, drops: 9 }),
    ...splash(LEAP_SECONDS, [x + way * wide, 168], starts + long - 0.1, { high: 34, wide: 32, drops: 11 }),
  ];
};
export const fishAndBirds = () => [
  backdrop("calm_sea"),
  flying("dove", LEAP_SECONDS, 34, [[0, -40, 60], [7, 410, 34], [12, 410, 34]]),
  flying("dove", LEAP_SECONDS, 26, [[0, 410, 84], [2, 410, 84], [10, -50, 48], [12, -50, 48]], true),
  ...leaps(66, 48, 1.2, 82, 62),
  ...leaps(320, 40, 3.6, 78, 54, true),
  ...leaps(150, 54, 6, 92, 70),
  ...leaps(260, 42, 8.6, 74, 56, true),
  paint(waves("calm_waves", 150), { loop: "drift", wait: 8 }),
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
