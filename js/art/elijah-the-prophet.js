// Elijah (1 Kings 17 to 19 and 2 Kings 2): the ravens, the widow's flour, fire on Mount Carmel, the still, small voice,
// and the chariot of fire.
import { backdrop, changes, paint, put, someone, storybook, together } from "./picture-book.js";
import { flying, foam, fromTo, MOMENT, onFoot, puff, shaking, splash, timeline, walking } from "./real-motion.js";
import { half, part, smooth } from "./red-sea.js";
import { altar, beam, lick, rain, shaded, shadow, shine } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const INK = "#4a2c18";
// Comes into view at `from` (and goes again at `to`).
const seen = (seconds, from, to = seconds + 1) => ({
  held: [0, 0, to > seconds ? 1 : 0],
  at: timeline(seconds)([0, from - 0.3, from + 0.3, to - 0.3, to + 0.3, seconds].filter((t, i, all) => t >= 0 && t <= seconds && all.indexOf(t) === i), (t) => [0, 0, t >= from + 0.2 && t <= to - 0.2 ? 1 : 0]),
});

/* ---------- The brook ---------- */
const BRINGS = 12;
const LOAF = `<path d="M-9 0 C -9 -7, 9 -7, 9 0 C 9 4, -9 4, -9 0 Z" fill="#d9a35c" stroke="${INK}" stroke-width="1.4"/><path d="M-4 -4 l2 4 M1 -5 l2 4" stroke="#8a5a2c" stroke-width="1.2"/>`;
const ravenWithBread = (size, places, flip) => [
  flying("raven", BRINGS, size, places, flip),
];
const ravensCome = () => at("rocky_spring_oasis",
  someone("elijah_awe", 118, { size: 116 }),
  put("stones", 207, 198, 56, still),
    ...ravenWithBread(58, [[0, 400, 30], [0.4, 400, 30], [3.6, 214, 112], [BRINGS, 214, 112]].slice(1), true),
  ...ravenWithBread(48, [[1.6, 420, 60], [5.2, 296, 96], [BRINGS, 296, 96]], true),
  ...[[200, 174, 3.6], [216, 176, 5.2]].map(([x, y, when]) => paint(`<g transform="translate(${x} ${y})">${LOAF}</g>`, { held: [0, 0, 1], at: timeline(BRINGS)([0, when - MOMENT, when, when + 0.5, BRINGS], (t) => [0, t < when + 0.1 ? -76 : 0, t < when ? 0 : 1]) })),
);
const DRIES = 10;
const brookDries = () => [
  backdrop("rocky_spring_oasis"),
  backdrop("dry_brook", { held: [0, 0, 1], at: timeline(DRIES)([0, 1.6, 6, DRIES], (t) => [0, 0, t > 2 ? 1 : 0]) }),
  paint(shine(300, 26, 60, "#fff0a8", 0.8), { loop: "glow" }),
  someone("elijah", 150, { size: 118 }),
];

/* ---------- The widow ---------- */
const STICKS = `<g stroke="${INK}" stroke-width="5.4" stroke-linecap="round"><path d="M-18 0 L 16 -5 M-14 -5 L 18 0 M-16 -9 L 12 -10"/></g><g stroke="#9a6b3c" stroke-width="3" stroke-linecap="round"><path d="M-18 0 L 16 -5 M-14 -5 L 18 0 M-16 -9 L 12 -10"/></g>`;
const sticks = (x, y) => paint(`<g transform="translate(${x} ${y})">${STICKS}</g>`);
const JARS = `<path d="M-15 0 C -20 -18, -14 -28, -9 -30 L -10 -36 H 10 L 9 -30 C 14 -28, 20 -18, 15 0 Z" fill="#c4814c" stroke="${INK}" stroke-width="1.8"/><ellipse cy="-36" rx="10.5" ry="3.4" fill="#fbf3df" stroke="${INK}" stroke-width="1.6"/>`;
const flourJar = (x, y, s = 1) => paint(`<g transform="translate(${x} ${y}) scale(${s})">${JARS}</g>`);

/* ---------- Mount Carmel ---------- */
const CARMEL = "hill_country_olive_fig_trees";
const LEAPS = 12;
const leaping = (name, x, size, i, flip) =>
  put(name, x, 192, size, { ...still, flip, pace: "linear", around: [x, 192], held: [0, -6], at: timeline(LEAPS)(fromTo(0, LEAPS, 96), (t) => {
    const up = Math.abs(Math.sin(t * 3.1 + i * 1.1));
    return [9 * Math.sin(t * 1.55 + i), -11 * up, 1, 1, 5 * Math.sin(t * 3.1 + i * 1.1)];
  }) });
const noAnswer = () => at(CARMEL,
  paint(altar(196, 176, 0.95)),
  leaping("man_blue_angry", 128, 98, 0), leaping("official_plum", 262, 100, 1, true), leaping("man_green_angry", 322, 98, 2, true),
  someone("elijah_staff_serious", 48, { size: 116 }),
);
// Twelve stones, one for each tribe: they come one by one, row upon row.
const BUILDS = 13;
const STONES = [[-36, 0], [-12, 0], [12, 0], [36, 0], [-30, -15], [-8, -15], [14, -15], [35, -15], [-26, -30], [-4, -30], [16, -30], [34, -30]];
const stone = (x, y, i) => `<path d="M${x - 12} ${y} C ${x - 14} ${y - 8}, ${x - 11} ${y - 15}, ${x - 3} ${y - 15} C ${x + 6} ${y - 16.5}, ${x + 13} ${y - 13}, ${x + 12.5} ${y - 6} C ${x + 12.5} ${y - 1}, ${x + 9} ${y + 0.5}, ${x} ${y + 0.5} Z" fill="${["#b9aa95", "#a89985", "#c5b8a4"][i % 3]}" stroke="${INK}" stroke-width="1.7"/><path d="M${x - 6} ${y - 11} q 4 -2 8 -1" stroke="#ded4c4" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
const [AX, AY] = [232, 184];
const allStones = STONES.map(([x, y], i) => stone(AX + x, AY + y, i)).join("");
const WOODPILE = `<g stroke="${INK}" stroke-width="8" stroke-linecap="round"><path d="M${AX - 30} ${AY - 49} H ${AX + 34} M${AX - 24} ${AY - 56} H ${AX + 28}"/></g><g stroke="#94602f" stroke-width="5" stroke-linecap="round"><path d="M${AX - 30} ${AY - 49} H ${AX + 34} M${AX - 24} ${AY - 56} H ${AX + 28}"/></g>`;
const TRENCH = (fill) => `<path d="M${AX - 74} ${AY + 4} C ${AX - 70} ${AY - 10}, ${AX + 72} ${AY - 10}, ${AX + 76} ${AY + 4} C ${AX + 72} ${AY + 18}, ${AX - 70} ${AY + 18}, ${AX - 74} ${AY + 4} Z M${AX - 56} ${AY + 3} C ${AX - 50} ${AY + 10}, ${AX + 52} ${AY + 10}, ${AX + 58} ${AY + 3} C ${AX + 52} ${AY - 5}, ${AX - 50} ${AY - 5}, ${AX - 56} ${AY + 3} Z" fill-rule="evenodd" fill="${fill}" stroke="#5e4428" stroke-width="1.6"/>`;
const DRY = "#8f6c42";
const WET = "#7fbcd2";
const buildsAltar = () => at(CARMEL,
  someone("elijah", 96, { size: 116 }),
  ...STONES.map(([x, y], i) => paint(stone(AX + x, AY + y, i), { held: [0, 0, 1], at: timeline(BUILDS)([0, 0.8 + i * 0.75, 1.05 + i * 0.75, 1.3 + i * 0.75, BUILDS], (t) => (t < 1 + i * 0.75 ? [0, -46, 0] : t < 1.2 + i * 0.75 ? [0, -20, 1] : [0, 0, 1])) })),
  someone("man_blue", 330, { size: 104, ...LEFT }),
);
const builtAltar = (water) => paint(TRENCH(water) + allStones + WOODPILE);
const POURS = 13;
const pours = [1.2, 5, 8.8];
const waterPoured = () => at(CARMEL,
  someone("elijah_staff_serious", 62, { size: 118 }),
  // A helper stands on a rock behind the altar and tips his jar over it, three times.
  paint(shaded(["#d8cbb6", "#b3a48c", "#87775f"], (rock) => `<path d="M262 184 C 256 156, 264 141, 284 141 C 308 137, 322 150, 322 184 Z" fill="${rock}" stroke="${INK}" stroke-width="1.8"/>`)),
  put("servant_male_jug", 290, 145, 92, { ...air, ...LEFT, ...still, around: [286, 145], held: [0, 0, 1, 1, -24], at: timeline(POURS)([0, ...pours.flatMap((t) => [t, t + 0.7, t + 2.4, t + 3]), POURS], (t) => {
    const n = pours.findLast((w) => t >= w) ?? -9;
    return [0, 0, 1, 1, t - n > 0.5 && t - n < 2.6 ? -24 : 0];
  }) }),
  builtAltar(DRY),
  paint(TRENCH(WET), { held: [0, 0, 1], at: timeline(POURS)([0, 2, 11.5, POURS], (t) => [0, 0, t > 2 ? 1 : 0]) }),
  paint(allStones + WOODPILE),
  ...pours.flatMap((when) => [
    paint(`<path d="M269 108 C 256 106, 245 114, 240 128 C 232 142, 224 160, 216 186 H 262 C 260 164, 256 144, 256 130 C 257 121, 263 117, 270 117 Z" fill="#a9d8ea" opacity=".85" stroke="#5a9fba" stroke-width="1.2"/>`, { held: [0, 0, 0], at: timeline(POURS)([0, when + 0.6, when + 0.9, when + 2.3, when + 2.7, POURS], (t) => [0, 0, t > when + 0.7 && t < when + 2.5 ? 1 : 0]) }),
    ...splash(POURS, [AX + 14, AY - 52], when + 1, { high: 26, wide: 50, drops: 9 }),
  ]),
  someone("man_green", 334, { size: 104, ...LEFT }),
);
const crowd = [["man_blue", 318, 96], ["young_woman_worried_gold", 342, 92]];
const FIRE = 13;
const FALLS = 2.4;
const HOT = ["#fff0a0", "#ffb02e", "#ee5f12"];
const tongues = (list) => shaded(HOT, (hot) => list.map(([x, y, w, h, bend]) => `<path d="${lick(x, y, w, h, bend)}" fill="${hot}"/><path d="${lick(x, y, w * 0.5, h * 0.56, bend)}" fill="#fffbd8" opacity=".7"/>`).join(""));
const ONE = [[AX - 44, AY + 8, 16, 96, 0.4], [AX - 16, AY + 8, 22, 140, -0.3], [AX + 16, AY + 8, 22, 132, 0.4], [AX + 46, AY + 8, 16, 92, -0.4]];
const TWO = [[AX - 30, AY + 10, 18, 116, -0.4], [AX, AY + 10, 24, 152, 0.3], [AX + 32, AY + 10, 18, 112, 0.5]];
const COLUMN = shaded(["#fff6c0", "#ffc44a", "#ff7a1c"], (hot) => `<path d="M${AX - 26} -210 C ${AX - 40} -120, ${AX - 14} -90, ${AX - 34} ${AY - 60} C ${AX - 40} ${AY - 20}, ${AX - 20} ${AY + 6}, ${AX} ${AY + 8} C ${AX + 24} ${AY + 6}, ${AX + 42} ${AY - 20}, ${AX + 32} ${AY - 60} C ${AX + 14} -90, ${AX + 40} -120, ${AX + 26} -210 Z" fill="${hot}"/><path d="M${AX - 10} -210 C ${AX - 18} -60, ${AX - 4} 0, ${AX - 14} ${AY - 40} C ${AX - 12} ${AY - 8}, ${AX + 12} ${AY - 8}, ${AX + 14} ${AY - 40} C ${AX + 4} 0, ${AX + 18} -60, ${AX + 10} -210 Z" fill="#fffbdc" opacity=".8"/>`);
const burns = (t) => (t < FALLS + 0.2 ? 0 : t < 7.5 ? 1 : t < 9.6 ? 0.55 : 0);
const fireFalls = () => [
  backdrop("hills_dusk"),
  paint(`<ellipse cx="${AX}" cy="${AY + 4}" rx="78" ry="13" fill="#4b3a2c" opacity=".85"/>`),
  together([builtAltar(WET)], { held: [0, 0, 1], at: timeline(FIRE)([0, 4.6, 7, FIRE], (t) => [0, 0, t < 5 ? 1 : 0]) }),
  paint(shine(AX, AY - 60, 170, "#ffd27a", 1), { held: [0, 0, 1], at: timeline(FIRE)([0, FALLS - 0.2, FALLS + 0.3, 7.5, 10.4, FIRE], (t) => [0, 0, t > FALLS && t < 8 ? 1 : 0]) }),
  paint(COLUMN, { pace: "linear", held: [0, 0, 1], at: timeline(FIRE)([0, FALLS - 0.5, FALLS, FALLS + 1.6, FALLS + 2.4, FIRE], (t) => [0, t < FALLS ? -230 : 0, t < FALLS - 0.6 ? 0 : t < FALLS + 2 ? 1 : 0]) }),
  ...[[ONE, "flicker"], [TWO, "sway"]].map(([list, loop]) =>
    together([paint(tongues(list), { loop })], { around: [AX, AY + 8], held: [0, 0, 1], at: timeline(FIRE)([0, FALLS, FALLS + 0.4, 7.5, 9.6, 10.6, FIRE], (t) => [0, 0, burns(t) ? 1 : 0, burns(t) || 0.3]) }),
  ),
  ...[[-30, 9.4], [14, 9.8], [38, 10.2]].map(([dx, start]) => puff(FIRE, [[AX + dx, AY - 4, 7], [AX + dx + 9, AY - 8, 6], [AX + dx - 8, AY - 7, 5]], [AX + dx, AY - 4], [6, -52], 2, start, 2.6, ["#c9c2b8", "#e6e1d8", "#f7f4ee"])),
  someone("elijah_awe", 88, { size: 116 }),
  ...crowd.map(([name, x, size]) => someone(name, x, { size, ...LEFT })),
];
const BOWS = 12;
const theyBow = () => [
  backdrop("hills_dusk"),
  paint(`<ellipse cx="180" cy="150" rx="60" ry="9" fill="#4b3a2c" opacity=".8"/>`),
  paint(beam(180, 220, "#ffe2a4"), { loop: "glow" }),
  someone("elijah", 44, { size: 114 }),
  ...[["young_man_kneeling_rust", 128, 196], ["young_man_kneeling_blue", 200, 190], ["young_man_kneeling_plum", 268, 196], ["young_man_kneeling_green", 330, 190]].map(([name, x, y], i) =>
    put(name, x, y, 86, { ...LEFT, ...still, around: [x, y], held: [0, 0, 1, 1, -12], at: timeline(BOWS)([0, 0.8 + i * 0.4, 2.2 + i * 0.4, 9 + i * 0.2, 10.8 + i * 0.2, BOWS], (t) => [0, 0, 1, 1, t >= 2 && t <= 9.8 ? -15 : 0]) })),
];
const CLOUD = 12;
const littleCloud = () => at("sea_of_galilee",
  put("white_cloud", 214, 86, 60, { ...air, ...still, around: [214, 78], held: [0, 0, 1, 0.6], at: timeline(CLOUD)([0, 3.6, 5, 11, CLOUD], (t) => [0, t < 4 ? 12 : t < 6 ? 6 : -14, t < 4 ? 0 : 1, t < 6 ? 0.35 : 0.8]) }),
  someone("elijah_prayer", 90, { size: 104 }),
  walking(CLOUD, [put("young_man_standing_gold", 188, 194, 92, still)], [[0.4, 188, 194], [2, 262, 188], [3.2, 262, 188], [4.6, 188, 194], [5.6, 188, 194], [7, 262, 188]], { step: 0.36, hop: 2.6, held: [74, -6] }),
);
const RUNS = 12;
const rainComes = () => at(CARMEL,
  paint(shadow(0.42)),
  walking(RUNS, [put("king_red", -154, 172, 92, { ...air, ...still }), put("chariot", -150, 192, 96, still), ...onFoot(RUNS, "horse", -74, 192, 92, [0.6, 9.4], { step: 0.24 })], [[0.6, -154, 172], [9.4, 74, 172]], { step: 0.34, hop: 1.5, held: [214, 0] }),
  walking(RUNS, [put("elijah_staff_serious", 20, 194, 112, still)], [[0.4, 20, 194], [9, 288, 194]], { step: 0.26, hop: 5, held: [262, 0] }),
  paint(rain, { loop: "rain" }), paint(rain, { loop: "rain", wait: 0.4 }),
);

/* ---------- The mountain of God ---------- */
const FLEES = 11;
const runsAway = () => at("wilderness_desert_road",
  walking(FLEES, [put("elijah_awe", -30, 194, 116, still)], [[0.3, -30, 194], [6.8, 214, 194]], { step: 0.27, hop: 5, held: [200, 0] }),
);
const WAKES = 12;
const angelWakesHim = () => at("wilderness_desert_road",
  put("olive_tree", 74, 184, 148, { loop: "sway" }),
  paint(shine(238, 110, 100, "#fff3c4", 0.95), seen(WAKES, 2)),
  put("angel_standing", 262, 194, 124, { ...LEFT, loop: "breathe", ...seen(WAKES, 2) }),
  ...changes("elijah_prayer", "elijah_awe", 126, 42, { size: 106 }),
  put("water_pitcher", 212, 196, 38, still), put("stones", 174, 197, 50, still), paint(`<g transform="translate(174 176)">${LOAF}</g>`),
);
const TREK = 12;
const longWalk = () => at("desert_dusk",
  put("mount_sinai", 282, 140, 160, { ...air, ...still }),
  walking(TREK, [put("elijah", 10, 196, 118, still)], [[0.3, 10, 196], [10.4, 206, 158, 0.55]], { step: 0.6, hop: 1.8, held: [92, -18, 1, 0.78] }),
);
const SHAKES = 14;
const rock = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-12 6 C -14 -2, -9 -10, 0 -11 C 8 -11, 14 -4, 12 4 C 10 11, -8 12, -12 6 Z M-5 -5 q 4 -3 8 -1" fill="#9a7a5c" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
const ROCKS = [[150, 60, 1, -92, 128, 1.6], [196, 44, 0.8, 84, 146, 2.2], [172, 80, 1.2, -46, 108, 3], [214, 84, 1, 96, 104, 3.5], [160, 96, 0.8, -104, 92, 4.1], [204, 66, 1.1, 38, 124, 4.7]];
const windQuakeFire = () => [
  together([
    ...at("desert_dusk", put("mount_sinai", 182, 176, 240, { ...air, ...still })),
    paint(`<path d="M168 166 C 166 148, 172 138, 182 138 C 193 138, 199 148, 198 166 Z" fill="#33231a" stroke="${INK}" stroke-width="2"/>`),
    put("elijah_awe", 183, 167, 25, { ...air, ...still }),
    ...ROCKS.map(([x, y, s, dx, dy, start]) => paint(rock(x, y, s), { pace: "linear", around: [x, y], held: [dx, dy, 1, 1, 60], at: timeline(SHAKES)([0, start - MOMENT, ...fromTo(start, start + 1.1, 8), SHAKES], (t) => { const f = Math.min(1, Math.max(0, (t - start) / 1.1)); return [dx * f, dy * f * f - 26 * 4 * f * (1 - f) * 0.6, t < start ? 0 : 1, 1, dx * 2.4 * f]; }) })),
    ...[0.6, 2, 3.4].map((start) => paint(`<g fill="none" stroke="#fbf0dc" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M-10 58 C 40 44, 90 70, 140 54 C 158 46, 150 34, 140 42"/><path d="M20 98 C 70 84, 120 110, 170 94"/><path d="M-20 134 C 30 122, 70 146, 120 130 C 134 124, 130 114, 120 120"/></g>`, { pace: "linear", held: [0, 0, 0], at: timeline(SHAKES)([0, start, start + 0.7, start + 1.4, SHAKES], (t) => [t <= start ? -60 : t < start + 1 ? 90 : 250, 0, t === start + 0.7 ? 1 : 0]) })),
  ], shaking(SHAKES, 5.4, 8)),
  together([paint(tongues([[40, 204, 20, 70, 0.4], [84, 206, 18, 54, -0.4], [276, 206, 18, 56, 0.4], [322, 204, 20, 74, -0.4]]), { loop: "flicker" }), paint(tongues([[62, 208, 18, 60, -0.4], [300, 208, 18, 64, 0.4], [346, 206, 16, 52, 0.4], [16, 206, 16, 50, 0.4]]), { loop: "sway" })], { ...seen(SHAKES, 8.4) }),
];
const PLOWS = 12;
// The cloak hangs from [x, y]; `at` swings, drops or throws it.
const cloak = (x, y, size, opts = {}) => put("elijah_cloak", x, y + size, size, { ...air, ...still, around: [x, y], ...opts });
const ELISHA = 200;
const cloakOnElisha = () => at("green_pasture",
  paint(`<g stroke="#8a6234" stroke-width="5" stroke-linecap="round" opacity=".75"><path d="M130 186 H 352 M140 196 H 352"/></g>`),
  put("ox", 322, 188, 92, still), put("ox", 288, 194, 96, { loop: "breathe" }),
  someone("elisha_startled", ELISHA, { size: 108 }),
  someone("elijah", 82, { size: 116 }),
  cloak(ELISHA, 128, 62, { held: [0, 0, 1], at: timeline(PLOWS)([0, 1.6, 2.2, 3.4, PLOWS], (t) => (t < 2 ? [-104, -10, t < 1 ? 0 : 1, 0.7, -30] : t < 3 ? [-58, -46, 1, 1, -16] : [0, 0, 1])) }),
);

/* ---------- The chariot of fire ---------- */
const PARTS = 12;
// The river splits where the cloak strikes it, and stands back from a dry path.
const STRIKE = 2.4;
const river = (...parts) => {
  const open = (t) => smooth(part(t, STRIKE + 0.4, 6.4));
  const high = (t) => 0.62 * smooth(part(t, STRIKE, 5));
  return at("wilderness_desert_road", ...half(PARTS, -1, open, high), ...half(PARTS, 1, open, high), foam(PARTS, [180, 172], STRIKE, 60), ...splash(PARTS, [180, 166], STRIKE, { high: 44, wide: 74, drops: 14 }), ...parts);
};
const strikes = (x) => cloak(x, 128, 52, { held: [0, 0, 1, 1, 0], at: timeline(PARTS)([0, 1.2, 1.9, STRIKE, 3.6, PARTS], (t) => [0, 0, 1, 1, t > 1.5 && t < 2.2 ? -120 : 0]) });
const elijahStrikes = () => river(
  walking(PARTS, [put("elisha", 74, 198, 108, still)], [[6.8, 74, 198], [11, 164, 156, 0.62]], { step: 0.55, hop: 1.8, held: [0, 0] }),
  walking(PARTS, [put("elijah", 126, 196, 116, still), strikes(152)], [[6, 126, 196], [10.4, 190, 146, 0.55]], { step: 0.55, hop: 1.8, held: [0, 0] }),
);
const UP = 14;
const whirl = (n) => `<g fill="none" stroke="#fff3d6" stroke-linecap="round" opacity=".8">${[0, 1, 2, 3, 4].map((i) => `<path d="M${150 - i * 9 + (n ? 10 : 0)} ${176 - i * 34} C ${160 - i * 6} ${190 - i * 34}, ${216 + i * 8} ${188 - i * 34}, ${214 + i * 10 - (n ? 8 : 0)} ${172 - i * 34}" stroke-width="${3 + i * 0.7}"/>`).join("")}</g>`;
const goesUp = () => [
  backdrop("desert_dusk"),
  paint(shine(214, 90, 170, "#ffcf7a", 0.9), seen(UP, 1)),
  put("fiery_chariot_and_horses", 250, 132, 150, { ...air, loop: "", held: [0, 0, 1], at: timeline(UP)([0, 0.8, 3, 7, 12.4, UP], (t) => (t < 1 ? [190, 30, 0] : t < 8 ? [0, 0, 1] : [-26, -40, 1])) }),
  paint(whirl(0), { loop: "sway", ...seen(UP, 4.4, 12.6) }), paint(whirl(1), { loop: "flicker", ...seen(UP, 4.6, 12.4) }),
  put("elijah_awe", 182, 194, 108, { ...air, ...still, pace: "linear", around: [182, 140], held: [0, -70, 1, 0.8], at: timeline(UP)([0, 5, ...fromTo(5.4, 12, 22), UP], (t) => { const s = Math.min(1, Math.max(0, (t - 5) / 7)); return [14 * Math.sin(s * 14) * s, -250 * s ** 1.5, 1, 1 - 0.35 * s, 8 * Math.sin(s * 14)]; }) }),
  cloak(196, 146, 50, { pace: "linear", held: [0, 0, 0], at: timeline(UP)([0, 9.9, 10, ...fromTo(10.4, 12.8, 8), UP], (t) => { const s = Math.min(1, Math.max(0, (t - 10) / 2.8)); return [18 * Math.sin(s * 9) * (1 - s), -200 * (1 - s), t < 10 ? 0 : 1, 1, 24 * Math.sin(s * 9) * (1 - s)]; }) }),
  someone("elisha_startled", 74, { size: 112 }),
];
const elishaStrikes = () => river(
  someone("elisha_startled", 122, { y: 198, size: 114 }), strikes(152),
  someone("young_man_standing_blue", 300, { y: 198, size: 90, ...LEFT }), someone("young_man_standing", 336, { y: 198, size: 88, ...LEFT }),
);

const PAGES = {
  "1KI.17": [
    { from: 1, words: "King Ahab does not obey God. So Elijah, God’s prophet, brings him a message. There will be no rain, not even dew, until God says so.", seconds: 10, parts: at("palace_throne", someone("elijah_staff_serious", 104, { size: 122 }), someone("king_red_angry", 256, { size: 120, ...LEFT })) },
    { from: 3, words: "God hides Elijah by a little brook. He drinks the water, and every morning and evening ravens bring him bread and meat!", seconds: BRINGS, parts: ravensCome() },
    { from: 7, words: "There is still no rain. The brook gets smaller and smaller, until it is all dried up.", seconds: DRIES, parts: brookDries() },
    { from: 10, words: "God sends Elijah to another town. At the gate, a widow is picking up sticks. “Please bring me a little water in a cup,” he says.", seconds: 10, parts: at("ancient_fortress_gate", someone("elijah", 96, { size: 118 }), sticks(196, 196), sticks(306, 190), someone("young_woman_standing_plum", 248, { size: 108, ...LEFT })) },
    { from: 12, words: "“I have no bread,” she tells him, “only a handful of flour in a jar and a little oil in a jug.” It is the last food for her and her son.", seconds: 11, parts: at("home_room", someone("samuel_boy_sad", 84, { size: 84 }), someone("young_woman_crying_plum", 166, { size: 112, mood: "cry" }), flourJar(246, 196, 1.1), put("water_pitcher", 296, 196, 42, still)) },
    { from: 14, words: "She makes bread for Elijah first. And God takes care of them! The flour and the oil do not run out. There is food every day.", seconds: 10, parts: at("home_room", someone("elijah", 58, { size: 114 }), put("bread_on_table", 150, 196, 62, still), someone("samuel_boy", 210, { size: 82 }), someone("young_woman_joyful_plum", 276, { size: 110, ...LEFT }), flourJar(330, 196, 1.05)) },
    { from: 17, words: "One day her son gets very sick, and he stops breathing. Elijah carries him upstairs and prays, “O LORD my God, please let this boy’s life return to him!”", seconds: 12, parts: at("home_room_2", put("samuel_boy_ill", 214, 200, 152, { loop: "" }), someone("elijah_prayer", 84, { size: 112 })) },
    { from: 22, words: "God hears him, and the boy lives! “Look, your son is alive,” Elijah tells his mother.", seconds: 10, parts: at("home_room_2", paint(beam(200, 200), { loop: "glow" }), someone("elijah", 82, { size: 118 }), someone("samuel_boy", 186, { size: 86 }), someone("young_woman_joyful_plum", 272, { size: 112, ...LEFT })) },
  ],
  "1KI.18": [
    { from: 17, words: "It has not rained for three years. “Is that you, O troubler of Israel?” says King Ahab. But the trouble came because Ahab left God.", seconds: 10, parts: at("wilderness_desert_road", someone("king_red_angry", 112, { size: 120 }), someone("elijah_staff_serious", 244, { size: 120, ...LEFT })) },
    { from: 21, words: "All the people come to Mount Carmel. “If the LORD is God, follow Him,” Elijah tells them. “But if Baal is God, follow him.”", seconds: 10, parts: at(CARMEL, someone("elijah_awe", 82, { size: 120 }), someone("man_blue", 182, { size: 104, ...LEFT }), someone("young_woman_worried_rust", 238, { size: 102, ...LEFT }), someone("youth_rust", 286, { size: 90, ...LEFT }), someone("old_man_worried", 332, { size: 104, ...LEFT })) },
    { from: 26, words: "“O Baal, answer us!” shout the prophets of Baal. They leap around their altar from morning until evening. But no one answers.", seconds: LEAPS, parts: noAnswer() },
    { from: 30, words: "Now it is Elijah’s turn. God’s altar is broken, so he builds it again with twelve stones, one for each family of Israel.", seconds: BUILDS, parts: buildsAltar() },
    { from: 33, words: "He digs a ditch around it. Then he has water poured all over the altar, one, two, three times! It even fills the ditch.", seconds: POURS, parts: waterPoured() },
    { from: 36, words: "“Answer me, O LORD!” Elijah prays, “so that this people will know that You, the LORD, are God.”", seconds: 10, parts: [backdrop("hills_dusk"), builtAltar(WET), someone("elijah_prayer", 96, { size: 114 }), ...crowd.map(([name, x, size]) => someone(name, x, { size, ...LEFT }))] },
    { from: 38, words: "Fire falls from heaven! It burns up the wood, the stones and the dust. It even licks up the water in the ditch.", seconds: FIRE, parts: fireFalls() },
    { from: 39, words: "All the people bow down to the ground. “The LORD, He is God! The LORD, He is God!” they say.", seconds: BOWS, parts: theyBow() },
    { from: 43, words: "Elijah bows down and prays for rain. Seven times his servant goes to look at the sea. At last he sees a cloud as small as a man’s hand!", seconds: CLOUD, parts: littleCloud() },
    { from: 45, words: "The sky turns black, and down comes the rain! Ahab rides home in his chariot. God makes Elijah strong, and he runs ahead of him all the way.", seconds: RUNS, parts: rainComes() },
  ],
  "1KI.19": [
    { from: 1, words: "Queen Jezebel is very angry. She sends Elijah a message that she wants him dead.", seconds: 10, parts: at("palace_throne", someone("jezebel", 124, { size: 124 }), someone("man_blue", 246, { size: 108, ...LEFT })) },
    { from: 3, words: "Elijah is afraid, and he runs for his life, far out into the desert.", seconds: FLEES, parts: runsAway() },
    { from: 5, words: "He is so tired and sad that he falls asleep under a tree. An angel touches him. “Get up and eat,” he says. There is warm bread and water!", seconds: WAKES, parts: angelWakesHim() },
    { from: 8, words: "That food makes him strong. He walks forty days and forty nights, until he comes to Horeb, the mountain of God.", seconds: TREK, parts: longWalk() },
    { from: 11, words: "A great wind breaks the rocks. The ground shakes. Then comes a fire. But the LORD is not in the wind, the earthquake or the fire.", seconds: SHAKES, parts: windQuakeFire() },
    { from: 12, words: "After the fire comes a still, small voice. Elijah covers his face with his cloak and goes out, and God talks with him.", seconds: 11, parts: at("elijah_cave_whisper") },
    { from: 19, words: "God gives Elijah a helper. Elisha is plowing with his oxen when Elijah throws his cloak around him. Elisha leaves home and goes with him.", seconds: PLOWS, parts: cloakOnElisha() },
  ],
  "2KI.2": [
    { from: 1, words: "It is almost time for God to take Elijah to heaven. “Please stay here,” Elijah says. “I will not leave you,” says Elisha.", seconds: 10, parts: at("wilderness_desert_road", someone("elijah", 206, { size: 118 }), someone("elisha", 116, { size: 110 })) },
    { from: 8, words: "At the Jordan River, Elijah rolls up his cloak and strikes the water. It opens up, and they walk across on dry ground!", seconds: PARTS, parts: elijahStrikes() },
    { from: 11, words: "All at once a chariot of fire with horses of fire comes between them. Elijah goes up to heaven in a whirlwind!", seconds: UP, parts: goesUp() },
    { from: 12, words: "Elisha cannot see Elijah anymore, and he is very sad. He picks up the cloak that fell.", seconds: 10, parts: at("desert_dusk", someone("elisha_mantle_grieving", 180, { mood: "cry", size: 122 })) },
    { from: 14, words: "Elisha strikes the river with the cloak, and it opens for him too! Now God is with Elisha, just as He was with Elijah.", seconds: PARTS, parts: elishaStrikes() },
  ],
};
const LABELS = {
  "1KI.17": "There is no rain. God sends ravens to bring Elijah bread and meat by a brook. A widow shares her last flour and oil, and God keeps them from running out. Her son dies, Elijah prays, and God gives the boy his life back.",
  "1KI.18": "The prophets of Baal call to their god, and no one answers. Elijah builds God's altar and has water poured all over it. He prays, and fire falls from heaven. The people bow down, and God sends rain.",
  "1KI.19": "Queen Jezebel wants to hurt Elijah, and he runs away. An angel brings him bread and water. On the mountain, after wind, earthquake and fire, God speaks to him in a whisper, a still, small voice. Elisha becomes his helper.",
  "2KI.2": "Elijah parts the Jordan River with his cloak. A chariot and horses of fire appear, and Elijah goes up to heaven in a whirlwind. Elisha picks up his cloak, and the river opens for him too.",
};
const NAMES = { "1KI.17": "ravens", "1KI.18": "elijah", "1KI.19": "whisper", "2KI.2": "whirlwind" };
export const elijahStory = (chapter) => storybook(chapter, NAMES[chapter], LABELS[chapter], PAGES[chapter]);
