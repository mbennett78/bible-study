// The Red Sea (Exodus 14:21-28), moving like water. A strong wind blows, the sea splits down the
// middle, and the two halves pile up into walls with dry ground in between. In the morning the walls
// lean in, crash together and settle.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { foam, fromTo, onFoot, puff, shaking, splash, timeline, traveling } from "./real-motion.js";
import { waves } from "./scenery.js";

export const OPENS_SECONDS = 15;
export const RETURNS_SECONDS = 12;
export const WOBBLE_SECONDS = 10;
export const smooth = (s) => s * s * (3 - 2 * s);
export const part = (t, start, end) => Math.min(1, Math.max(0, (t - start) / (end - start)));

// Half of the sea, ending in a wall of water. `open`: how far apart the halves are at a time, from 0
// (closed) to 1; `high`: how tall the wall stands.
const SHORE = 176;
// The water's edge on the sand.
const edge = (from, to) => fromTo(from, to, 24).map((x) => [x, SHORE - 6 + 2.2 * Math.sin(x / 13) + 1.1 * Math.sin(x / 5)]);
export function half(seconds, side, open, high, sunk = 6) {
  const times = fromTo(0, seconds, seconds * 8);
  const move = timeline(seconds);
  const [from, to] = side < 0 ? [-30, 181] : [179, 390];
  const shore = edge(from, to);
  const swell = (t) => 0.8 * Math.sin(t * 1.7 + side);
  // The end of the water stays behind the wall.
  const back = (t) => 30 * Math.min(1, open(t) * 9) + 96 * open(t);
  const [wall, x] = side < 0 ? ["parted_sea_left_wall", 150] : ["parted_sea_right_wall", 210];
  return [
    together(
      [
        together([paint(waves("calm_waves", 100), { loop: "drift" })], { within: [[from, 0], [to, 0], ...[...shore].reverse()] }),
        paint(`<path d="M${shore.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" L ")}" fill="none" stroke="#f3f7ee" stroke-width="3.4" stroke-linecap="round" opacity=".9"/>`),
      ],
      { pace: "linear", at: move(times, (t) => [side * back(t), swell(t)]) },
    ),
    put(wall, x, SHORE, 158, { shade: false, wide: true, pace: "linear", at: move(times, (t) => [side * 96 * open(t), swell(t), Math.min(1, high(t) * sunk), 0.12 + 0.88 * high(t)]) }),
  ];
}

// The east wind, in long soft lines that sweep by.
const wind = (seconds, start, y, long) => {
  const move = timeline(seconds);
  return paint(`<path d="M0 ${y} C ${long / 3} ${y - 7}, ${long / 1.6} ${y + 6}, ${long} ${y - 2}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>`, {
    pace: "linear",
    held: [0, 0, 0],
    at: move([0, ...fromTo(start, start + 1.8, 10), seconds], (t) => [400 - 560 * part(t, start, start + 1.8), 0, Math.sin(Math.PI * part(t, start, start + 1.8))]),
  });
};

// "All that night the LORD drove back the sea with a strong east wind."
const OPENS = [4.6, 10.6];
export const seaOpens = () => {
  const open = (t) => smooth(part(t, ...OPENS));
  const high = (t) => smooth(part(t, 2.2, 7.4));
  return [
    backdrop("desert_night"),
    ...half(OPENS_SECONDS, -1, open, high),
    ...half(OPENS_SECONDS, 1, open, high),
    foam(OPENS_SECONDS, [180, SHORE - 6], 2.2, 34),
    ...splash(OPENS_SECONDS, [180, 128], 4.5, { high: 40, wide: 46, drops: 12 }),
    ...[[0.8, 40, 150], [1.7, 76, 120], [3, 24, 170], [4.5, 60, 130], [6, 34, 160], [7.6, 80, 120], [9.2, 48, 150]].map(([start, y, long]) => wind(OPENS_SECONDS, start, y, long)),
    someone("moses_staff_raised", 66, { y: 198, size: 112 }),
    someone("girl_standing", 268, { y: 198, size: 70, flip: true }),
    someone("man_green", 312, { y: 198, size: 90, flip: true }),
  ];
};

// "The Israelites went through the sea on dry ground, with walls of water on their right and on their left."
// They walk in between the walls, on across the sea floor, and up to the far shore.
export const CROSS_SECONDS = 18;
const scenes = timeline(CROSS_SECONDS);
const comesIn = (start) => ({ pace: "linear", at: scenes([0, start, start + 1.8, CROSS_SECONDS], (t) => [0, 0, t > start ? 1 : 0]) });
export const everyoneCrosses = () => [
  backdrop("red_sea_entry"),
  backdrop("red_sea_middle", comesIn(5.2)),
  backdrop("red_sea_shore", comesIn(11.4)),
  // They cross by moonlight, with the tall cloud behind them giving light (14:20-24).
  paint(`<defs><radialGradient id="cloud-light" cx="0" cy=".55" r=".75"><stop offset="0" stop-color="#ffd98a" stop-opacity=".42"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs><rect width="360" height="200" fill="url(#cloud-light)"/>`),
  ...traveling(CROSS_SECONDS, [["man_blue", -76, 88, 176], ["young_woman_joyful_gold", -10, 86, 178], ["man_green", 52, 90, 180]], 190, [0, 17], { held: 160 }),
  ...traveling(CROSS_SECONDS, [["donkey", -120, 62, 184], ["sheep", -92, 44, 198], ["youth_rust", -48, 92, 197], ["girl_joyful", 10, 78, 198], ["sheep", 58, 44, 199], ["moses_staff_solemn", 122, 116, 197]], 176, [0, 17], { held: 150 }),
];

// "The sea returned to its normal state."
const CRASH = 4.6;
export const seaReturns = () => {
  const open = (t) => (t < 1.8 ? 1 : 1 - part(t, 1.8, CRASH) ** 2.4);
  const high = (t) => (t < CRASH ? 1 - 0.25 * part(t, 1.8, CRASH) ** 3 : 0.75 * (1 - smooth(part(t, CRASH, CRASH + 1.3))));
  return [
    together(
      [
        backdrop("desert_road_dawn"),
        ...half(RETURNS_SECONDS, -1, open, high, 1.7),
        ...half(RETURNS_SECONDS, 1, open, high, 1.7),
        ...splash(RETURNS_SECONDS, [180, 112], CRASH - 0.15, { high: 96, wide: 120, drops: 26 }),
        ...splash(RETURNS_SECONDS, [180, 130], CRASH + 0.15, { high: 58, wide: 76, drops: 16 }),
        foam(RETURNS_SECONDS, [180, 128], CRASH, 62, [0, -10]),
        foam(RETURNS_SECONDS, [180, 164], CRASH + 0.2, 90),
        someone("moses_staff_raised", 66, { y: 198, size: 112 }),
      ],
      shaking(RETURNS_SECONDS, CRASH, 3),
    ),
  ];
};

// "He caused their chariot wheels to wobble."
const wobbling = (x, y, size, late, rider) => {
  const move = timeline(WOBBLE_SECONDS);
  // It jolts, rests a moment, and jolts again.
  const jolt = (t) => Math.max(0, Math.sin((t + late) * 1.9)) ** 0.7;
  const times = fromTo(0, WOBBLE_SECONDS, 200);
  return [
    together([put(rider, x - 4, y - size * 0.2, size * 0.96, { shade: false, loop: "" }), put("chariot", x, y, size, { loop: "" })], { pace: "linear", around: [x, y], held: [0, 0, 1, 1, -5], at: move(times, (t) => [0, -1.3 * jolt(t) * Math.abs(Math.sin(t * 13)), 1, 1, 5 * jolt(t) * Math.sin(t * 11 + late)]) }),
    put("horse", x + size * 0.72, y, size * 0.86, { loop: "breathe", wait: late }),
  ];
};
export const wheelsWobble = () => [
  backdrop("red_sea_middle"),
  ...wobbling(150, 150, 50, 1.2, "potiphar"),
  ...wobbling(122, 194, 80, 0, "potiphar"),
  ...[0.6, 3.9, 7.1].map((start) => puff(WOBBLE_SECONDS, [[92, 190, 8], [106, 193, 10], [124, 192, 8]], [106, 192], [-16, -6], 1.7, start, 1.6)),
];

// "He took 600 of the best chariots." They race along, bumping, with dust behind them.
const racing = (x, y, size, late, rider) => {
  const move = timeline(WOBBLE_SECONDS);
  const times = fromTo(0, WOBBLE_SECONDS, 200);
  const bump = (t, quick) => -Math.abs(Math.sin((t + late) * quick)) * size * 0.05;
  return [
    ...[[0.2, 4.2, 8.2], [2.2, 6.2]].map((starts) => puff(WOBBLE_SECONDS, [[x - size * 0.6, y - 4, size * 0.1], [x - size * 0.48, y - 7, size * 0.13], [x - size * 0.36, y - 3, size * 0.1]], [x - size * 0.45, y - 3], [-size * 0.5, -size * 0.14], 1.8, starts.map((start) => start + late * 0.4), 1.7)),
    together([put(rider, x - 4, y - size * 0.2, size * 0.96, { shade: false, loop: "" }), put("chariot", x, y, size, { loop: "" })], { pace: "linear", around: [x, y], held: [0, 0], at: move(times, (t) => [0, bump(t, 7), 1, 1, 1.6 * Math.sin((t + late) * 9)]) }),
    together(onFoot(WOBBLE_SECONDS, "horse", x + size * 0.72, y, size * 0.9, [0, WOBBLE_SECONDS], { step: 0.2 }), { pace: "linear", around: [x + size * 0.72, y], held: [0, 0], at: move(times, (t) => [0, bump(t, 8.5) * 1.6, 1, 1, 3 * Math.sin((t + late) * 8.5)]) }),
  ];
};
export const chariotsHurry = () => [backdrop("wilderness_desert_road"), ...racing(236, 150, 46, 1.7, "potiphar"), ...racing(66, 156, 56, 0.9, "potiphar"), ...racing(170, 194, 88, 0, "pharaoh_angry")];
