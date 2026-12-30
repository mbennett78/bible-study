// Joseph (Genesis 37 and 39 to 41): the coat, the dreams, the pit, the prison, and Pharaoh's palace.
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { flying, fromTo, legs, MOMENT, onFoot, STEP, timeline, walking } from "./real-motion.js";
import { beam, dreamCloud, dreamEdge, shaded, shine, starlight } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const dark = (strength) => paint(`<rect x="-10" y="-10" width="380" height="220" fill="#1a1830" opacity="${strength}"/>`);

/* ---------- The dreams of the grain and the stars ---------- */

const BOW = 12;
const AROUND = [[62, 138], [122, 134], [238, 134], [298, 138], [42, 172], [92, 160], [112, 190], [248, 190], [268, 160], [318, 172]];
const held = { loop: "", shade: false };
// A sheaf leans toward Joseph's, then hangs its heads of grain: two drawings, standing on the same spot.
const sheafBows = (x, y, size, start) => {
  const right = x < 180;
  const side = right ? 1 : -1;
  const low = size * 0.74;
  const times = [0, start, start + 1, start + 1 + MOMENT, start + 2, start + 2.6, BOW];
  return [
    put("sheaf_standing", x, y, size, { ...held, around: [x, y], held: [0, 0, 0], at: timeline(BOW)(times, (t) => [0, 0, t > start + 1 ? 0 : 1, 1, t > start ? side * 20 : 0]) }),
    put("sheaf_bowing", x + side * low * 0.22, y, low, { ...held, flip: !right, around: [x, y], held: [0, 0, 1], at: timeline(BOW)(times, (t) => [0, 0, t > start + 1 ? 1 : 0, 1, t < start + 1.9 ? side * -14 : t < start + 2.3 ? side * 4 : 0]) }),
  ];
};
const sheavesBow = () => at("green_pasture",
  paint(`<rect x="-10" y="-10" width="380" height="220" fill="#6a5aa8" opacity=".22"/>`),
  paint(shine(180, 120, 90, "#fff0b8", 0.95), { held: [0, 0, 1], at: timeline(BOW)([0, 2.4, 4.4, BOW], (t) => [0, 0, t < 3 ? 0 : 1]) }),
  ...AROUND.flatMap(([x, y], i) => sheafBows(x, y, y < 150 ? 48 : 62, 5 + i * 0.22)),
  // Joseph's own sheaf lies in the field, then rises and stands upright.
  put("sheaf_standing", 180, 184, 104, { ...held, around: [180, 182], held: [0, 0, 1, 1, 0], at: timeline(BOW)([0, 1.6, 3.6, 4, 4.3, BOW], (t) => [0, 0, 1, 1, t < 2 ? 80 : t === 3.6 ? -6 : t === 4 ? 3 : 0]) }),
  paint(dreamEdge),
);

const SKY = 12;
const STARS = Array.from({ length: 11 }, (_, i) => {
  const turn = (Math.PI * (i + 0.5)) / 11;
  return [180 - 142 * Math.cos(turn), 104 - 84 * Math.sin(turn)];
});
const star = (x, y, r) => `<path d="${Array.from({ length: 10 }, (_, i) => {
  const [turn, far] = [(Math.PI * i) / 5 - Math.PI / 2, i % 2 ? r * 0.46 : r];
  return `${i ? "L" : "M"}${(x + far * Math.cos(turn)).toFixed(1)} ${(y + far * Math.sin(turn)).toFixed(1)}`;
}).join(" ")} Z" fill="#ffe89a" stroke="#c99a3c" stroke-width="1.2" stroke-linejoin="round"/>`;
const bows = (svg, [x, y], start) => paint(svg, {
  around: [x, y],
  held: [(180 - x) * 0.12, 14, 1, 1, x < 180 ? 16 : -16],
  at: timeline(SKY)([0, start, start + 1.4, start + 2.6, start + 4, SKY], (t) => (t > start + 1 && t < start + 3 ? [(180 - x) * 0.12, 18, 1, 1, x < 180 ? 24 : -24] : t < start + 1 ? [0, 0] : [(180 - x) * 0.06, 8, 1, 1, x < 180 ? 12 : -12])),
});
const sun = (x, y) => shaded(["#fff3b0", "#ffd35c", "#f0a637"], (fill) => `<g stroke="#f2b544" stroke-width="3" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => {
  const turn = (Math.PI * i) / 6;
  return `<path d="M${(x + 23 * Math.cos(turn)).toFixed(1)} ${(y + 23 * Math.sin(turn)).toFixed(1)} L ${(x + 29 * Math.cos(turn)).toFixed(1)} ${(y + 29 * Math.sin(turn)).toFixed(1)}"/>`;
}).join("")}</g><circle cx="${x}" cy="${y}" r="19" fill="${fill}" stroke="#c98a2c" stroke-width="1.6"/>`);
const moon = (x, y) => `<path d="M${x + 7} ${y - 18} A 19 19 0 1 0 ${x + 7} ${y + 18} A 15 15 0 1 1 ${x + 7} ${y - 18} Z" fill="#f4f0dc" stroke="#a9a48c" stroke-width="1.6" stroke-linejoin="round"/>`;
const skyBows = () => at("desert_night",
  paint(starlight(18, 60), { loop: "glow" }),
  paint(shine(180, 140, 84, "#fff0b8", 0.8), { loop: "glow" }),
  bows(sun(112, 82), [112, 82], 1.6),
  bows(moon(248, 82), [248, 82], 2.1),
  ...STARS.map(([x, y], i) => bows(star(x, y, 8.5), [x, y], 2.6 + i * 0.12)),
  someone("joseph_grateful", 180, { size: 108 }),
  paint(dreamEdge),
);

/* ---------- To his brothers, and to Egypt ---------- */

const GO = 12;
const goesToThem = () => at("wilderness_desert_road",
  someone("jacob_older_staff", 58, { size: 116 }),
  walking(GO, [put("joseph_grateful", 126, 192, 104, still)], [[1.8, 126, 192], [10.6, 216, 110, 0.3]], { step: 0.62, hop: 1.8, held: [62, -30, 1, 0.7] }),
);
const NEAR = 12;
const hereHeComes = () => at("hill_country_olive_fig_trees",
  walking(NEAR, [put("joseph_grateful", 176, 126, 30, still)], [[0.4, 176, 126], [10, 182, 150, 1.75]], { step: 0.6, hop: 1.2, held: [4, 14, 1, 1.4] }),
  someone("reuben", 268, { size: 112, ...LEFT }),
  someone("man_blue_angry", 58, { size: 110 }),
  someone("levi", 118, { size: 108 }),
  someone("man_green_angry", 322, { size: 108, ...LEFT }),
);
const PASS = 13;
const camelsCome = () => at("desert_palm_road",
  someone("reuben_angry", 34, { size: 104 }), someone("levi", 84, { size: 104 }),
  ...[[216, 100], [306, 104]].map(([x, size], i) =>
    walking(PASS, onFoot(PASS, "camel_saddled", x + 220, 190, size, [0.4 + i * 0.5, 8.5 + i * 0.5], LEFT), [[0.4 + i * 0.5, x + 220, 190], [8.5 + i * 0.5, x, 190]], { step: 0.75, hop: 1.4, held: [-220, 0] }),
  ),
  walking(PASS, [put("man_blue", 370, 194, 104, { ...LEFT, ...still })], [[0.4, 370, 194], [8.2, 146, 194]], { step: 0.6, hop: 1.8, held: [-224, 0] }),
);

/* ---------- Egypt ---------- */

const bars = paint(`<g stroke="#4b4038" stroke-width="6" stroke-linecap="round"><path d="M246 26 V 78 M262 26 V 78 M278 26 V 78"/></g><path d="M234 22 H 290 M234 82 H 290" stroke="#6b5a4a" stroke-width="7" stroke-linecap="round"/>`);
const straw = paint(`<path d="M20 196 q 30 -12 66 -2 q 40 -10 84 0 q 50 -10 96 0 q 40 -8 74 0 L 340 204 H 20 Z" fill="#c9a35a" stroke="#7e6130" stroke-width="1.4"/><path d="M40 194 l 14 -5 M70 197 l 16 -6 M120 195 l 12 -5 M176 197 l 15 -5 M232 195 l 14 -6 M286 197 l 15 -5" stroke="#8d6f34" stroke-width="1.6" stroke-linecap="round"/>`);
const cell = (...parts) => [
  paint(`<rect x="-10" y="-10" width="380" height="220" fill="#8a7868"/><g stroke="#6a5a4c" stroke-width="1.6" fill="none">${[0, 1, 2, 3, 4].map((r) => `<path d="M-10 ${8 + r * 32} H 370"/>${[0, 1, 2, 3, 4, 5].map((c) => `<path d="M${c * 76 + (r % 2) * 38 - 8} ${8 + r * 32} v 32"/>`).join("")}`).join("")}</g><rect x="-10" y="164" width="380" height="50" fill="#a08a70"/><path d="M-10 164 H 370" stroke="#5c4c3e" stroke-width="2"/><rect x="238" y="24" width="48" height="56" fill="#9cc3dc"/>`),
  bars,
  paint(beam(190, 110), { loop: "glow" }),
  straw,
  ...parts,
];
const LOCKED = 11;
const toPrison = () => cell(
  walking(LOCKED, [put("joseph_tunic_scared", -40, 192, 112, still)], [[0.4, -40, 192], [4.6, 150, 192]], { step: 0.6, hop: 1.6, held: [190, 0] }),
);

// The cupbearer's dream: a vine with three branches that buds, blossoms and bears grapes.
const VINE = 12;
const grapes = (x, y) => `<g fill="#7c4a96" stroke="#46235a" stroke-width="1.1">${[[0, 0], [8, 0], [-8, 0], [4, 7], [-4, 7], [0, 14], [8, 7.5], [-8, 7.5], [0, 7]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="4.8"/>`).join("")}</g>`;
const leaf = (x, y, s, turn) => `<path transform="translate(${x} ${y}) rotate(${turn}) scale(${s})" d="M0 0 C -9 -4, -10 -13, -4 -16 C -3 -21, 3 -21, 4 -16 C 10 -13, 9 -4, 0 0 Z" fill="#6f9c46" stroke="#3f5f28" stroke-width="1.3"/>`;
const BRANCHES = [["M206 160 C 200 120, 176 96, 150 78", 150, 78], ["M206 160 C 206 116, 208 88, 214 54", 214, 54], ["M206 160 C 214 122, 246 100, 272 82", 272, 82]];
const vineDream = () => cell(
  dark(0.45),
  paint(`<g fill="#fffaf0" stroke="#8a7a66" stroke-width="1.6"><circle cx="100" cy="112" r="4"/><circle cx="114" cy="100" r="7"/><path d="M132 150 C 104 146, 106 104, 130 96 C 118 54, 156 30, 180 38 C 200 8, 256 10, 268 34 C 304 26, 330 58, 316 88 C 340 108, 326 150, 298 152 C 286 176, 250 178, 234 168 C 214 180, 180 180, 170 164 C 156 170, 138 164, 132 150 Z"/></g>`),
  someone("man_blue", 62, { size: 108 }),
  paint(`<path d="M206 166 C 204 150, 208 140, 206 128" stroke="#7b5531" stroke-width="7" fill="none" stroke-linecap="round"/>`),
  ...BRANCHES.map(([line, x, y], i) => together([
    paint(`<path d="${line}" stroke="#7b5531" stroke-width="4" fill="none" stroke-linecap="round"/>${leaf(x, y, 0.95, i * 40 - 40)}${leaf((x + 206) / 2, (y + 130) / 2, 0.8, 60 - i * 60)}`),
    paint(grapes(x + [-3, 9, 3][i], y + 14), { around: [x, y + 4], held: [0, 0, 1, 1], at: timeline(VINE)([0, 5 + i * 0.7, 7 + i * 0.7, VINE], (t) => [0, 0, t < 6 + i * 0.7 ? 0 : 1, t < 6 + i * 0.7 ? 0.2 : 1]) }),
  ], { around: [206, 160], held: [0, 0, 1, 1], at: timeline(VINE)([0, 0.8 + i * 0.7, 3 + i * 0.7, VINE], (t) => [0, 0, t < 2 + i * 0.7 ? 0 : 1, t < 2 + i * 0.7 ? 0.25 : 1]) })),
);

// The baker's dream: three baskets of bread on his head, and birds at the top one.
const BIRDS = 12;
const breadDream = () => at("ancient_city_street", dusk,
  someone("man_green", 180, { size: 94 }),
  ...[[104, 48], [84, 44], [64, 40]].map(([y, size]) => put("bread_basket", 177, y, size, { ...air, ...still })),
  flying("raven", BIRDS, 44, [[0.4, 40, 72], [3, 136, 56], [BIRDS, 140, 54]]),
  flying("raven", BIRDS, 44, [[1.4, 330, 78], [4.4, 220, 52], [BIRDS, 216, 54]], true),
  paint(dreamEdge),
);

/* ---------- Pharaoh's dreams ---------- */

const reeds = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#4f7a3a" stroke-width="3" stroke-linecap="round" fill="none"><path d="M0 0 C -2 -16, -6 -28, -10 -36 M4 0 C 4 -18, 4 -32, 2 -46 M8 0 C 10 -16, 14 -26, 20 -34"/><path d="M2 -46 v -9 M-10 -36 l -3 -8 M20 -34 l 4 -7" stroke="#8a5a30" stroke-width="5"/></g>`;
const dusk = paint(`<rect x="-10" y="-10" width="380" height="220" fill="#4a3f8c" opacity=".2"/>`);
const reedBed = paint(reeds(318, 126) + reeds(340, 130, 0.8) + reeds(286, 124, 0.7), { loop: "sway" });
// A cow comes up out of the river: first its head and back, then the rest as it walks up the bank to its place.
const [DEEP, BANK] = [102, 123];
const wadesOut = (seconds, name, [rx, x, y, size], start) => {
  const flip = x < rx;
  const near = rx + (x - rx) * 0.3;
  const [up, ashore, there] = [start + 1.8, start + 3.4, start + 5.6];
  const small = size * 0.85;
  const water = (t) => (t <= up ? DEEP : t < there - 1 ? DEEP + (BANK - DEEP) * Math.min(1, (t - up) / (ashore - up)) : 200);
  const places = [[start, rx, DEEP + small + 2, 0.85], [up, rx + (near - rx) * 0.5, DEEP + small * 0.5, 0.85], [ashore, near, BANK, 0.88], [there, x, y, 1]];
  // Walking, and all that is under the water isn't seen: the waterline goes down as the cow comes up.
  const wade = (t) => {
    const i = Math.min(places.length - 1, Math.max(1, places.findIndex(([when]) => when >= t) < 0 ? places.length - 1 : places.findIndex(([when]) => when >= t)));
    const [[t0, x0, y0, s0], [t1, x1, y1, s1]] = [places[i - 1], places[i]];
    const s = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
    const [walks, grows] = [t > start && t < there, s0 + (s1 - s0) * s];
    const down = y0 + (y1 - y0) * s;
    const feet = DEEP + small + 2;
    return [x0 + (x1 - x0) * s - rx, down - feet - (walks ? 0.7 * Math.abs(Math.sin((t / (STEP[name] * 2)) * Math.PI)) : 0), 1, grows, 0, t > ashore ? 230 : feet - (down - water(t)) / grows];
  };
  return [
    together(legs(seconds, name, rx, DEEP + small + 2, size, [start, there], { step: STEP[name], flip }), { pace: "linear", around: [rx, DEEP + small + 2], held: [x - rx, y - DEEP - small - 2, 1, 1, 0, 230], at: timeline(seconds)([...fromTo(0, start, 1), ...fromTo(start, seconds, Math.round((seconds - start) * 9)), ashore, ashore + MOMENT].sort((a, b) => a - b), wade) }),
  ];
};
const HERD = [[128, 40, 150, 46], [176, 112, 148, 46], [226, 186, 150, 46], [272, 262, 148, 46], [146, 78, 187, 54], [206, 166, 189, 54], [262, 254, 187, 54]];
// The water parts around them, as long as any of them is in it.
const parting = (seconds, spots, [from, to]) =>
  paint([...new Set(spots)].map((x) => `<path d="M${x - 19} ${DEEP} c 6 4, 32 4, 38 0 M${x - 25} ${DEEP - 1} c 7 8.5, 43 8.5, 50 0"/>`).join("").replace(/^(.*)$/, '<g fill="none" stroke="#e6f4fb" stroke-width="1.3" stroke-linecap="round" opacity=".8">$1</g>'), { around: [180, DEEP], held: [0, 0, 0], at: timeline(seconds)([0, from, from + 0.6, to - 0.6, to, seconds], (t) => [0, t < from + 0.3 || t > to - 0.3 ? 2 : 0, t > from + 0.3 && t < to - 0.3 ? 1 : 0]) });
const COWS = 14;
const fatCows = () => at("nile_bank", dusk, ...HERD.flatMap((cow, i) => wadesOut(COWS, "cow", cow, 0.3 + i * 0.9)), parting(COWS, HERD.map(([rx]) => rx), [0.4, 9]), reedBed, paint(dreamEdge));
const EATEN = 16;
const thinCows = () => at("nile_bank", dusk,
  // The thin cows come up beside the fat ones, and swallow them.
  ...HERD.map(([rx, x, y, size], i) => {
    const [bite, gone] = [9.4 + i * 0.6, 10.2 + i * 0.6];
    return put("cow_walk_a", x, y, size, { ...still, flip: x < rx, pace: "linear", around: [x, y - size * 0.4], held: [0, 0, 1], at: timeline(EATEN)([0, bite, gone, gone + MOMENT, EATEN], (t) => (t <= bite ? [0, 0, 1, 1] : [size * 0.42, -size * 0.12, t <= gone ? 1 : 0, 0.06])) });
  }),
  ...HERD.flatMap(([, x, y, size], i) => wadesOut(EATEN, "cow_thin", [Math.min(334, x + 76), x + 40, y + 3, size], 0.3 + i * 0.5)),
  parting(EATEN, HERD.map(([, x]) => Math.min(334, x + 76)), [0.4, 6.6]), reedBed, paint(dreamEdge),
);
const NIGHT = 11;
// Stars between the pillars, and light on the water.
const NIGHT_STARS = [[50, 24], [57, 36], [60, 22], [87, 30], [95, 41], [88, 54]];
const GLINTS = [[204, 48], [236, 56], [272, 46], [300, 62], [254, 70]];
const pharaohSleeps = () => at("palace_night",
  put("pharaoh_asleep", 112, 200, 170, { loop: "breathe" }),
  ...NIGHT_STARS.map(([x, y], i) => paint(`<circle cx="${x}" cy="${y}" r="${1 + (i % 3) * 0.3}" fill="#fff8dc"/>`, { loop: "twinkle", wait: i * 0.7 })),
  // The river glistens in his dream.
  together([paint(dreamCloud("nile_bank", 240, 66, [66, 116])), ...GLINTS.map(([x, y], i) => paint(`<path d="M${x - 7} ${y} q 7 -2.4 14 0 q -7 2 -14 0 Z" fill="#fff"/>`, { loop: "twinkle", wait: i * 0.8 }))],
    { held: [0, 0, 1], at: timeline(NIGHT)([0, 2, 4, NIGHT], (t) => [0, 0, t < 3 ? 0 : 1]) }),
);

// One stalk with seven heads of grain: [x, y, turn] of each head.
const HEADS = [[0, -98, 0], [-15, -88, -26], [15, -88, 26], [-23, -66, -46], [23, -66, 46], [-22, -42, -66], [22, -42, 66]];
// A painted ear of wheat, with its thin whiskers behind it.
const ear = ({ art, line }) => `<path d="M0 -38 V -58 M-3 -30 L -11 -52 M3 -30 L 11 -52 M-4 -18 L -15 -40 M4 -18 L 15 -40" stroke="${line}" stroke-width=".9" stroke-linecap="round"/><image href="img/kids/${art}.webp" x="-25" y="-46" width="50" height="50"/>`;
const stalk = (x, y, look) => `<g transform="translate(${x} ${y})"><path d="M0 0 C -2 -40, 2 -70, 0 -96 ${HEADS.slice(1).map(([a, b]) => `M0 ${b + 26} Q ${a * 0.3} ${b + 12} ${a} ${b}`).join(" ")}" fill="none" stroke="${look.line}" stroke-width="3" stroke-linecap="round"/>${HEADS.map(([a, b, turn]) => `<g transform="translate(${a} ${b}) rotate(${turn}) scale(.86)">${ear(look)}</g>`).join("")}<path d="M0 -14 C -14 -18, -22 -30, -26 -40 C -14 -36, -4 -28, 0 -14 Z M0 -8 C 14 -12, 20 -20, 26 -30 C 12 -28, 4 -20, 0 -8 Z" fill="${look.leaf}" stroke="${look.line}" stroke-width="1.2"/></g>`;
const PLUMP = { art: "wheat_ear", line: "#8a5f1e", leaf: "#a9b45a" };
const THIN = { art: "wheat_ear_thin", line: "#6d5334", leaf: "#a08a5e" };
const GRAIN = 12;
const grainDream = () => at("wilderness_desert_road",
  dusk,
  paint(shine(112, 120, 76, "#fff0b8", 0.9), { loop: "glow" }),
  paint(stalk(112, 194, PLUMP), { around: [112, 194], held: [0, 0, 1, 1.2], at: timeline(GRAIN)([0, 0.6, 3.4, 8.6, 10.4, GRAIN], (t) => [0, 0, t < 9 ? 1 : 0, t < 1 || t > 9 ? 0.2 : 1.2]) }),
  paint(stalk(250, 194, THIN), { around: [250, 194], held: [0, 0, 1, 1.1, 0], at: timeline(GRAIN)([0, 4.6, 7, 8.4, 10, GRAIN], (t) => [0, 0, t < 4.7 ? 0 : 1, t < 5 ? 0.2 : 1.1, t < 8 ? 0 : t < 9 ? -14 : -4]) }),
  paint(dreamEdge),
);

// Seven good years, then seven hungry ones, counted out in baskets.
const YEARS = 13;
const sevenAndSeven = () => at("egypt_hall",
  someone("joseph_egypt", 180, { size: 110 }),
  ...Array.from({ length: 7 }, (_, i) => {
    const [x, y] = [22 + (i % 4) * 36 + (i > 3 ? 16 : 0), i > 3 ? 196 : 164];
    return put("grain_basket", x, y, 42, { ...still, held: [0, 0, 1], at: timeline(YEARS)([0, 0.8 + i * 0.5, 1.2 + i * 0.5, YEARS], (t) => [0, t < 1 + i * 0.5 ? -10 : 0, t < 1 + i * 0.5 ? 0 : 1]) });
  }),
  ...Array.from({ length: 7 }, (_, i) => {
    const [x, y] = [232 + (i % 4) * 34 + (i > 3 ? 16 : 0), i > 3 ? 196 : 166];
    return paint(`<path d="M${x - 15} ${y - 14} C ${x - 14} ${y - 3}, ${x - 10} ${y}, ${x} ${y} C ${x + 10} ${y}, ${x + 14} ${y - 3}, ${x + 15} ${y - 14} Z" fill="#b98a52" stroke="#5f4020" stroke-width="1.6"/><ellipse cx="${x}" cy="${y - 14}" rx="15" ry="4.6" fill="#6b4a2a" stroke="#5f4020" stroke-width="1.6"/><path d="M${x - 13} ${y - 8} H ${x + 13}" stroke="#8d6434" stroke-width="1.4"/>`, {
      held: [0, 0, 1],
      at: timeline(YEARS)([0, 6 + i * 0.5, 6.4 + i * 0.5, YEARS], (t) => [0, t < 6.2 + i * 0.5 ? -10 : 0, t < 6.2 + i * 0.5 ? 0 : 1]),
    });
  }),
);

const RIDE = 11;
const rides = () => {
  const roll = [[0.4, 0, 0], [8, 178, 0]];
  return at("ancient_city_street",
    someone("man_blue", 332, { size: 100, ...LEFT }), someone("young_woman_joyful_gold", 296, { size: 96, ...LEFT }),
    walking(RIDE, [put("joseph_egypt", -72, 172, 92, { ...air, ...still }), put("chariot", -68, 192, 96, still), ...onFoot(RIDE, "horse", 8, 192, 92, [roll[0][0], roll.at(-1)[0]], { step: 0.24 })], roll, { step: 0.34, hop: 1.5, inside: true, held: [178, 0] }),
  );
};

const STORES = 12;
const opensTheStores = () => at("egypt_hall",
  someone("joseph_egypt", 72, { size: 116 }),
  put("grain_basket", 134, 194, 62, still), put("grain_basket", 172, 198, 54, still),
  ...[["man_green", 226, 106], ["young_woman_standing_gold", 276, 102], ["boy_standing", 316, 78]].map(([name, x, size], i) =>
    walking(STORES, [put(name, x + 170, 192, size, { ...LEFT, ...still })], [[0.4 + i * 0.5, x + 170, 192], [5.4 + i * 0.6, x, 192]], { step: 0.52, held: [-170, 0] }),
  ),
);

// prettier-ignore
export const joseph = (chapter) => ({
  "GEN.37": () => storybook(chapter, "coat", "Jacob gives Joseph a beautiful coat, and Joseph dreams that his brothers bow down to him. His brothers are jealous. They put him in an empty pit, and then sell him to traders with camels, who take him far away to Egypt. His father cries for him.", [
    { from: 2, words: "Joseph is seventeen. He helps his brothers take care of their father’s sheep.", seconds: 10, parts: at("green_pasture", ...[[204, 146, 40], [252, 152, 42], [306, 148, 40], [228, 176, 48], [290, 182, 50]].map(([x, y, size], i) => put("lamb", x, y, size, { loop: "breathe", wait: i, flip: i % 2 === 1 })), someone("joseph_tunic", 158, { size: 104 }), someone("reuben", 96, { size: 110 }), someone("levi", 40, { size: 110 })) },
    { from: 3, words: "His father, Jacob, loves Joseph more than his other sons. He makes him a robe of many colors! His brothers are so jealous that they cannot say one kind word to him.", seconds: 12, parts: at("joseph_receives_colorful_coat") },
    { from: 7, words: "Then Joseph has a dream. He and his brothers are tying up bundles of grain. His bundle stands up tall, and theirs all bow down to it!", seconds: BOW, parts: sheavesBow() },
    { from: 8, words: "He tells them his dream. “Do you intend to reign over us?” they ask. Now they are even angrier.", seconds: 10, parts: at("joseph_dreams_of_sheaves") },
    { from: 9, words: "Joseph has another dream. This time the sun, the moon and eleven stars bow down to him!", seconds: SKY, parts: skyBows() },
    { from: 13, words: "One day his brothers are far away with the sheep. Jacob sends Joseph to see how they are doing.", seconds: GO, parts: goesToThem() },
    { from: 19, words: "They see him coming a long way off. “Here comes that dreamer!” they say. They want to hurt him, but Reuben tries to save him.", seconds: NEAR, parts: hereHeComes() },
    { from: 23, words: "They pull off his beautiful robe, and they throw him into an empty pit. There is no water in it. Poor Joseph!", seconds: 11, parts: at("joseph_in_the_pit") },
    { from: 25, words: "While they sit and eat, they look up. Here come some traders, and their camels are carrying spices to Egypt.", seconds: PASS, parts: camelsCome() },
    { from: 28, words: "So his brothers sell him for twenty pieces of silver, and the traders take him to Egypt.", seconds: 11, parts: at("joseph_sold_to_travelers") },
    { from: 31, words: "They dip the robe in goat’s blood and send it to their father. Jacob thinks an animal has killed Joseph. He cries for many days.", seconds: 12, parts: [backdrop("jacob_grieves_over_robe", { hush: true })] },
  ]),
  "GEN.39": () => storybook(chapter, "potiphar", "In Egypt, Joseph works for a man named Potiphar, and the LORD is with him. Then someone tells a lie about him, and he is put in prison. Even there, the LORD is with him.", [
    { from: 1, words: "In Egypt, a man named Potiphar buys Joseph. He is the captain of Pharaoh’s guard.", seconds: 10, parts: at("egypt_hall", someone("joseph_tunic_scared", 122, { size: 108 }), someone("potiphar", 240, { size: 122, ...LEFT })) },
    { from: 2, words: "But the LORD is with Joseph! Everything he does goes well. So Potiphar puts him in charge of his whole house.", seconds: 10, parts: at("egypt_hall", paint(shine(132, 120, 90, "#fff0c0", 0.9), { loop: "glow" }), someone("joseph_tunic", 132, { size: 110 }), put("grain_basket", 66, 194, 60, still), put("bread_basket", 196, 196, 50, still), someone("potiphar", 274, { size: 120, ...LEFT })) },
    { from: 17, words: "Then Potiphar’s wife tells a lie about Joseph. He did nothing wrong, but Potiphar is very angry, and he puts him in prison.", seconds: LOCKED, parts: toPrison() },
    { from: 21, words: "Even in prison, the LORD is with Joseph. The man in charge trusts him and lets him take care of all the prisoners.", seconds: 10, parts: cell(paint(shine(150, 120, 90, "#fff0c0", 0.9), { loop: "glow" }), someone("joseph_tunic", 150, { size: 112 }), put("bread_basket", 206, 194, 52, still), someone("man_green_sad", 296, { size: 104, ...LEFT }), someone("man_blue_sad", 50, { size: 106 })) },
  ]),
  "GEN.40": () => storybook(chapter, "prison", "In prison, Joseph meets Pharaoh's cupbearer and his baker. They both have dreams, and God helps Joseph tell what they mean. The cupbearer goes free, but he forgets about Joseph.", [
    { from: 1, words: "Pharaoh is angry with his cupbearer and his baker, and he puts them in the same prison. Joseph takes care of them.", seconds: 10, parts: cell(someone("joseph_tunic", 92, { size: 110 }), someone("man_blue_sad", 214, { size: 108, ...LEFT }), someone("man_green_sad", 294, { size: 108, ...LEFT })) },
    { from: 5, words: "One night they each have a dream, and in the morning they are sad. “Don’t interpretations belong to God?” says Joseph. “Tell me your dreams.”", seconds: 12, parts: at("joseph_interprets_prison_dreams") },
    { from: 9, words: "The cupbearer saw a vine with three branches. It grew grapes, and he squeezed them into Pharaoh’s cup. In three days, says Joseph, you will work for Pharaoh again!", seconds: VINE, parts: vineDream() },
    { from: 16, words: "The baker saw three baskets of bread on his head, and birds were eating from the top one. This dream is sad. In three days, says Joseph, the baker will die.", seconds: BIRDS, parts: breadDream() },
    { from: 20, words: "Three days later it all happens just as Joseph said. The cupbearer gives Pharaoh his cup again.", seconds: 10, parts: at("egypt_hall", someone("man_blue", 116, { size: 112 }), someone("pharaoh_kind", 246, { size: 122, ...LEFT })) },
    { from: 23, words: "“Please remember me,” Joseph had asked him. But the cupbearer forgets all about him.", seconds: 11, parts: [...cell(), someone("joseph_tunic", 150, { size: 112 }), dark(0.28)] },
  ]),
  "GEN.41": () => storybook(chapter, "cows", "Pharaoh dreams of seven fat cows and seven thin cows that come up out of the river. No one can tell him what it means but Joseph, and Joseph says the answer comes from God. Pharaoh puts Joseph in charge of Egypt, and he stores up grain so people will have food.", [
    { from: 1, words: "Two years go by. One night Pharaoh is asleep, and he dreams that he is standing beside the Nile River.", seconds: NIGHT, parts: pharaohSleeps() },
    { from: 2, words: "In his dream, seven cows come up out of the river. They are healthy and fat, and they eat the grass and reeds.", seconds: COWS, parts: fatCows() },
    { from: 3, words: "Then seven sick, thin cows come up out of the river too. They eat up the seven fat cows! But they still look just as thin.", seconds: EATEN, parts: thinCows() },
    { from: 5, words: "He dreams again. Seven plump heads of grain grow on one stalk. Then seven thin ones swallow them up!", seconds: GRAIN, parts: grainDream() },
    { from: 8, words: "Pharaoh is troubled, and none of his wise men can tell him what it means. Then the cupbearer remembers Joseph!", seconds: 11, parts: at("egypt_hall", someone("pharaoh_troubled", 180, { size: 122 }), someone("man_blue", 74, { size: 110 }), someone("old_man_worried", 270, { size: 106, ...LEFT }), someone("man_green_sad", 324, { size: 104, ...LEFT })) },
    { from: 16, words: "They hurry Joseph out of prison. “I myself cannot do it,” he tells Pharaoh, “but God will give Pharaoh a sound answer.”", seconds: 11, parts: at("joseph_interprets_pharaoh_dreams") },
    { from: 29, words: "God is showing Pharaoh what He will do. For seven years there will be plenty of food. Then for seven years there will be almost none.", seconds: YEARS, parts: sevenAndSeven() },
    { from: 41, words: "“I hereby place you over all the land of Egypt,” Pharaoh tells him. He gives Joseph his ring, fine clothes and a gold chain.", seconds: 11, parts: at("egypt_hall", paint(shine(132, 116, 96, "#fff0c0", 0.95), { loop: "glow" }), someone("joseph_egypt", 132, { size: 116 }), someone("pharaoh_kind", 258, { size: 122, ...LEFT })) },
    { from: 43, words: "Joseph rides in Pharaoh’s second chariot, and men call out ahead of him, “Bow the knee!”", seconds: RIDE, parts: rides() },
    { from: 48, words: "In the seven good years, Joseph stores up grain. There is so much that he stops counting it!", seconds: 11, parts: at("joseph_governs_egypt_grain") },
    { from: 56, words: "Then the hungry years come. Joseph opens the storehouses, and there is food for the people.", seconds: STORES, parts: opensTheStores() },
  ]),
})[chapter]();
