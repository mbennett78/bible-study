// Noah's ark (Genesis 6-8), from the first boards to the mountain: it is built from the bottom up, the
// door shuts, the water lifts it off the ground, the storm tosses it, and it comes to rest again.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { MOMENT, fromTo, puff, shaking, splash, timeline } from "./real-motion.js";
import { rain, shaded, tent, waves } from "./scenery.js";

export const BUILD_SECONDS = 14;
export const SHUT_SECONDS = 9;
export const LIFT_SECONDS = 15;
export const TOSS_SECONDS = 12;
export const CALM_SECONDS = 13;
export const RAVEN_SECONDS = 12;
export const DOVE_SECONDS = 12;
const air = { shade: false };
const INK = "#5b2e16";

// The ark at (x, y), `size` tall, with its doorway open and no ramp. `at` gives points on it, measured
// on the picture of the ark (256 x 256), in the scene.
const spot = (x, y, size) => ([a, b]) => [x + (a / 256 - 0.5) * size, y + (b / 256 - 1) * size];
const path = (points) => `M${points.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" L ")} Z`;
// Its door, from lying out as a ramp (0) to standing shut (1), hinged at the bottom.
const HINGE = [[135, 210], [176, 209]];
const RAMP = [[205, 244], [163, 250]];
const TOP = [[174, 171], [140, 171]];
function door(at, shut) {
  const turn = (shut * Math.PI) / 1.6; // the far end swings up in a curve
  const s = shut === 1 ? 1 : (1 - Math.cos(turn)) / (1 - Math.cos(Math.PI / 1.6));
  const far = RAMP.map(([a, b], i) => [a + (TOP[i][0] - a) * s + 7 * Math.sin(Math.PI * s), b + (TOP[i][1] - b) * s]);
  const corners = [...HINGE, ...far].map(at);
  const [a, b, c, d] = corners;
  const across = (t) => [[d, a], [c, b]].map(([p, q]) => [q[0] + (p[0] - q[0]) * t, q[1] + (p[1] - q[1]) * t]);
  const boards = [0.25, 0.5, 0.75].map(across).map(([p, q]) => `M${p.map((n) => n.toFixed(1)).join(" ")} L ${q.map((n) => n.toFixed(1)).join(" ")}`).join(" ");
  return `<path d="${path(corners)}" fill="#c67c48" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="${boards}" stroke="#8a4d28" stroke-width="1.3"/>`;
}
const shutArk = (x, y, size) => [put("noahs_ark_doorway", x, y, size, air), paint(door(spot(x, y, size), 1))];

// --- "So Noah did everything precisely as God had commanded him."
const LAYERS = [[200, 256], [160, 200], [118, 160], [66, 118], [0, 66]]; // from the bottom of the ark to the roof
const buildUp = timeline(BUILD_SECONDS);
export const building = () => {
  const [x, y, size] = [232, 186, 178];
  const at = spot(x, y, size);
  const post = (a) => { const [[px, top], [, foot]] = [at([a, 40]), at([a, 250])]; return `<path d="M${px} ${top} V${foot}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${px} ${top} V${foot}" stroke="#a8703f" stroke-width="3.6" stroke-linecap="round"/>`; };
  const scaffold = [2, 88, 170, 254].map(post).join("");
  return [
    backdrop("hill_country_olive_fig_trees"),
    paint(scaffold),
    ...LAYERS.map(([top, bottom], i) => {
      const lands = 1.4 + i * 2.3;
      const inside = [[-40, at([0, top])[1]], [400, at([0, top])[1]], [400, at([0, bottom])[1] + 0.6], [-40, at([0, bottom])[1] + 0.6]];
      return together([together([put("noahs_ark_doorway", x, y, size, air)], { within: inside })], {
        pace: "linear",
        at: buildUp([0, ...fromTo(lands - 0.5, lands, 8), ...fromTo(lands + 0.05, lands + 0.3, 4), BUILD_SECONDS], (t) => {
          const s = Math.min(1, Math.max(0, (t - lands + 0.5) / 0.5));
          const settle = t > lands && t < lands + 0.3 ? -1.4 * Math.sin((Math.PI * (t - lands)) / 0.3) : 0;
          return [0, -16 * (1 - s * s) + settle, Math.min(1, s * 3)];
        }),
      });
    }),
    ...LAYERS.flatMap(([, bottom], i) => {
      const edge = Math.min(bottom, 246);
      return [70, 200].map((a) => { const [px, py] = at([a, edge]); return puff(BUILD_SECONDS, [[px - 6, py, 4], [px, py - 2, 5], [px + 7, py, 4]], [px, py], [a < 128 ? -8 : 8, -5], 1.6, 1.36 + i * 2.3, 1.1); });
    }),
    someone("noah_working", 78, { size: 110 }),
    someone("youth_rust", 124, { y: 192, size: 88 }),
  ];
};

// --- "Then the LORD shut him in."
const [SWING, THUD] = [2, 4.4];
export const doorShuts = () => {
  const [x, y, size] = [180, 186, 186];
  const at = spot(x, y, size);
  const show = timeline(SHUT_SECONDS);
  const steps = 26;
  const frames = Array.from({ length: steps + 1 }, (_, i) => {
    const begins = i ? SWING + ((THUD - SWING) * (i - 0.5)) / steps : 0;
    const ends = i < steps ? SWING + ((THUD - SWING) * (i + 0.5)) / steps : SHUT_SECONDS;
    const times = [...new Set([0, Math.max(0, begins - MOMENT), begins, ends - MOMENT, ends, SHUT_SECONDS])];
    return paint(door(at, i / steps), { pace: "linear", held: [0, 0, i === steps ? 1 : 0], at: show(times, (t) => [0, 0, (t >= begins && t < ends) || (i === steps && t >= begins) ? 1 : 0]) });
  });
  const [hx, hy] = at([156, 246]);
  return [
    together(
      [
        backdrop("green_pasture"),
        paint(`<rect width="360" height="200" fill="#27324f" opacity=".34"/>`),
        put("noahs_ark_doorway", x, y, size),
        ...frames,
        puff(SHUT_SECONDS, [[hx - 24, hy, 6], [hx, hy - 3, 8], [hx + 24, hy, 6]], [hx, hy], [0, -7], 1.6, THUD - 0.05, 1.5),
      ],
      shaking(SHUT_SECONDS, THUD, 1.8),
    ),
  ];
};

// --- "The waters rose and lifted the ark high above the earth."
const FLOATS = 8.6;
export const waterLifts = () => {
  const lift = timeline(LIFT_SECONDS);
  const times = fromTo(0, LIFT_SECONDS, LIFT_SECONDS * 6);
  const level = (t) => 96 * (1 - Math.min(1, t / 12) ** 1.15); // how far the water still is below its place
  const ark = (t) => {
    const s = Math.max(0, t - FLOATS);
    const grows = Math.min(1, s / 2);
    return [0, (level(t) - level(FLOATS)) * Math.min(1, s * 4) + 2.4 * grows * Math.sin(s * 1.5), 1, 1, 2.6 * grows * Math.sin(s * 1.2)];
  };
  return [
    backdrop("green_pasture"),
    paint(`<rect width="360" height="200" fill="#1d2944" opacity=".58"/>`),
    together(shutArk(180, 186, 158), { pace: "linear", around: [180, 176], held: ark(LIFT_SECONDS), at: lift(times, ark) }),
    together([paint(waves("storm_waves", 112) + `<rect y="184" x="-28" width="416" height="130" fill="#17344f"/>`, { loop: "drift" })], { pace: "linear", at: lift(times, (t) => [0, level(t) + 1.2 * Math.sin(t * 1.9)]) }),
    paint(rain, { loop: "rain" }),
  ];
};

// --- "The ark floated on the surface of the waters."
export const tossed = () => {
  const move = timeline(TOSS_SECONDS);
  const times = fromTo(0, TOSS_SECONDS, TOSS_SECONDS * 8);
  return [
    backdrop("storm_sea"),
    together(shutArk(180, 178, 150), { pace: "linear", around: [180, 160], held: [0, 0], at: move(times, (t) => [3 * Math.sin(t * 0.8), 6 * Math.sin(t * 1.4), 1, 1, 6 * Math.sin(t * 1.4 + 1.1)]) }),
    ...[1.9, 4.2, 6.4, 8.7].flatMap((t, i) => splash(TOSS_SECONDS, [i % 2 ? 250 : 112, 158], t, { high: 48, wide: 34, drops: 11 })),
    together([paint(waves("storm_waves", 146), { loop: "drift", wait: 8 })], { pace: "linear", held: [0, 0], at: move(times, (t) => [0, -4 * Math.sin(t * 1.4 + 0.6)]) }),
    paint(rain, { loop: "rain" }),
  ];
};

// Boards all around: inside the ark, with everything rocking a little.
const boards = shaded(["#8a5a34", "#6d4326"], (wood) => `<rect x="-20" y="-20" width="400" height="240" fill="${wood}"/>` +
  Array.from({ length: 9 }, (_, i) => `<path d="M-20 ${8 + i * 18} H380" stroke="#4b2c16" stroke-width="1.6" opacity=".7"/><path d="M${(i * 83) % 340} ${8 + i * 18} v18 M${(i * 83 + 170) % 350} ${8 + i * 18} v18" stroke="#4b2c16" stroke-width="1.3" opacity=".55"/>`).join("") +
  [22, 126, 234, 338].map((x) => `<rect x="${x - 7}" y="-20" width="14" height="190" fill="#a06c40" stroke="#4b2c16" stroke-width="1.8"/>`).join("") +
  `<path d="M-20 164 H380 V220 H-20 Z" fill="#a8764a" stroke="#4b2c16" stroke-width="2"/><path d="M-20 176 H380 M-20 189 H380" stroke="#6d4326" stroke-width="1.4"/><rect x="158" y="24" width="44" height="34" rx="3" fill="#22364f" stroke="#4b2c16" stroke-width="4"/>`);
export const insideTheArk = () => [
  together(
    [
      paint(boards),
      put("camel", 44, 180, 92, { loop: "breathe" }), put("cow", 106, 184, 74, { loop: "breathe", wait: 2 }),
      put("lion_calm", 300, 172, 72, { loop: "breathe", wait: 1 }), put("lamb", 252, 176, 44, { loop: "breathe", wait: 3 }),
      
      someone("noah_relieved_joy", 196, { y: 194, size: 106 }),
      someone("old_woman_standing", 136, { y: 196, size: 92 }),
      put("fox", 74, 198, 46, { loop: "breathe", wait: 2 }), put("donkey_foal", 330, 198, 56, { flip: true, loop: "breathe", wait: 4 }), put("goat", 276, 199, 50, { loop: "breathe", wait: 1.5 }),
    ],
    { pace: "linear", around: [180, 100], held: [0, 0, 1, 1.07], at: timeline(TOSS_SECONDS)(fromTo(0, TOSS_SECONDS, 60), (t) => [0, 1.6 * Math.sin(t * 1.3), 1, 1.07, 1.8 * Math.sin(t * 1.1)]) },
  ),
];

// --- "God sent a wind over the earth, and the waters began to subside."
export const windAndCalm = () => {
  const move = timeline(CALM_SECONDS);
  const calm = (t) => Math.max(0.15, 1 - t / 8);
  const clears = { pace: "linear", at: move([0, 2.5, 8, CALM_SECONDS], (t) => [0, 0, t > 3 ? 1 : 0]) };
  const goes = { pace: "linear", at: move([0, 1.5, 5.5, CALM_SECONDS], (t) => [0, 0, t > 2 ? 0 : 1]) };
  return [
    backdrop("storm_sea"),
    backdrop("calm_sea", clears),
    together([paint(rain, { loop: "rain" })], goes),
    together(shutArk(180, 176, 142), { pace: "linear", around: [180, 160], held: [0, 0], at: move(fromTo(0, CALM_SECONDS, 90), (t) => [0, 5 * calm(t) * Math.sin(t * 1.4), 1, 1, 5 * calm(t) * Math.sin(t * 1.4 + 1.1)]) }),
    together([paint(waves("storm_waves", 146), { loop: "drift", wait: 8 })], { ...goes }),
    paint(waves("calm_waves", 152), { loop: "drift", wait: 8, ...clears }),
  ];
};

// The mountain where the ark came to rest, with water all around it (8:4-9).
const FACES = [
  ["#a58a6b", [[-10, 200], [26, 172], [44, 178], [70, 150], [98, 134], [122, 131], [116, 156], [92, 170], [84, 200]]],
  ["#8b6f54", [[84, 200], [92, 170], [116, 156], [122, 131], [168, 129], [160, 152], [172, 172], [150, 200]]],
  ["#b89c79", [[150, 200], [172, 172], [160, 152], [168, 129], [226, 130], [216, 150], [236, 166], [230, 200]]],
  ["#836750", [[230, 200], [236, 166], [216, 150], [226, 130], [248, 133], [276, 150], [288, 168], [312, 172], [372, 200]]],
  ["#cdb28c", [[70, 150], [98, 134], [122, 131], [116, 142], [94, 148], [82, 160]]],
  ["#cdb28c", [[168, 129], [226, 130], [219, 140], [190, 144], [164, 141]]],
  ["#9b7f61", [[276, 150], [288, 168], [312, 172], [290, 186], [266, 172]]],
];
const mountain = FACES.map(([color, points]) => `<path d="${path(points)}" fill="${color}" stroke="#6d543c" stroke-width="1.1" stroke-linejoin="round"/>`).join("") + `<path d="M-10 200 L 26 172 L 44 178 L 70 150 L 98 134 L 122 131 L 168 129 L 226 130 L 248 133 L 276 150 L 288 168 L 312 172 L 372 200" fill="none" stroke="#5b3a1e" stroke-width="2.4" stroke-linejoin="round"/>`;
const onTheMountain = (...rest) => [backdrop("calm_sea"), paint(mountain), ...shutArk(180, 142, 118), ...rest, paint(waves("calm_waves", 164), { loop: "drift", wait: 8 })];
export const comesToRest = () => {
  const move = timeline(CALM_SECONDS);
  const LANDS = 3.2;
  const floating = (t) => (t < LANDS ? [0, -7 * (1 - t / LANDS) + 1.6 * Math.sin(t * 2), 1, 1, 2.2 * Math.sin(t * 1.6) * (1 - t / LANDS)] : [0, 0]);
  return [
    together(
      [backdrop("calm_sea"), paint(mountain), together(shutArk(180, 142, 118), { pace: "linear", around: [180, 142], at: move([...fromTo(0, LANDS, 28), CALM_SECONDS], floating) }), puff(CALM_SECONDS, [[138, 141, 3], [143, 139, 5], [149, 141, 4], [211, 141, 4], [217, 139, 5], [222, 141, 3]], [180, 141], [0, -4], 1.3, LANDS - 0.05, 1.3), paint(waves("calm_waves", 164), { loop: "drift", wait: 8 })],
      shaking(CALM_SECONDS, LANDS, 1.6),
    ),
  ];
};

// A bird in the air: along a line of places [time, x, y], with a beat of its wings all the way.
const flying = (name, seconds, size, places, flip) => {
  const [, sx, sy] = places[0];
  const where = (t) => {
    const i = Math.max(1, places.findIndex(([when]) => when >= t));
    const [[t0, x0, y0], [t1, x1, y1]] = [places[i - 1], places[i]];
    const s = (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, (t - t0) / (t1 - t0))))) / 2;
    return [x0 + (x1 - x0) * s - sx, y0 + (y1 - y0) * s - sy - 2.6 * Math.sin(t * 8), 1, 1, 5 * Math.sin(t * 8 + 1)];
  };
  return put(name, sx, sy, size, { ...air, flip, pace: "linear", around: [sx, sy - size / 2], at: timeline(seconds)(fromTo(0, seconds, seconds * 12), where) });
};
// One way, then the other; it turns around out of sight.
export const ravenFlies = () => onTheMountain(
  flying("raven_flying", RAVEN_SECONDS, 44, [[0, 210, 74], [3.2, 410, 40], [12, 410, 40]]),
  flying("raven_flying", RAVEN_SECONDS, 38, [[0, 410, 52], [3.6, 410, 52], [7.4, -50, 62], [12, -50, 62]], true),
  flying("raven_flying", RAVEN_SECONDS, 44, [[0, -50, 56], [7.8, -50, 56], [11.4, 286, 64], [12, 286, 64]]),
);
export const doveComesBack = () => onTheMountain(
  flying("dove", DOVE_SECONDS, 34, [[0, 210, 74], [3.8, 410, 36], [12, 410, 36]]),
  flying("dove", DOVE_SECONDS, 34, [[0, 410, 48], [5.4, 410, 48], [10.4, 214, 72], [12, 214, 72]], true),
);
export const doveFliesAway = () => [
  backdrop("hills_dusk"),
  put("noahs_ark", 276, 174, 150),
  someone("noah_relieved_joy", 150, { size: 118 }),
  flying("dove", DOVE_SECONDS, 38, [[0, 196, 92], [1.2, 196, 92], [7, -50, 20], [12, -50, 20]], true),
];

// --- "Walking backward, they covered their father." A long cloak lies across both their shoulders.
export const BACKWARD_SECONDS = 12;
export const walkingBackward = () => {
  const move = timeline(BACKWARD_SECONDS);
  const [LEAVES, STEP, STEPS] = [1, 1.1, 8];
  const walk = (t) => {
    const steps = Math.min(STEPS, Math.max(0, (t - LEAVES) / STEP));
    const s = steps % 1;
    // Each step goes back, then they stand a moment.
    const far = Math.floor(steps) + Math.min(1, s / 0.6) ** 2 * (3 - 2 * Math.min(1, s / 0.6));
    return [far * 11, -2.6 * Math.sin(Math.PI * Math.min(1, s / 0.6)), 1, 1, 1.3 * Math.sin(Math.PI * far)];
  };
  const cloak = `<path d="M52 128 C 70 122, 84 122, 96 130 C 112 140, 124 138, 138 129 C 150 122, 166 122, 182 128 L 188 168 C 172 176, 158 172, 144 178 C 126 184, 108 184, 92 178 C 76 172, 62 176, 48 168 Z" fill="#e3cfa4" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M49 160 C 63 168, 77 164, 93 170 C 109 176, 126 176, 143 170 C 158 164, 172 168, 187 160" fill="none" stroke="#a8402f" stroke-width="3"/><path d="M84 128 C 86 144, 84 158, 82 170 M112 140 C 114 152, 114 164, 112 178 M146 128 C 146 144, 148 158, 150 172" fill="none" stroke="#b79a68" stroke-width="1.3"/>`;
  return [
    backdrop("hills_dusk"),
    paint(tent(300, 176, 1.15)),
    together([paint(cloak), someone("man_green", 80, { y: 192, size: 108, flip: true }), someone("man_blue", 154, { y: 192, size: 106, flip: true })], { pace: "linear", around: [118, 190], at: move(fromTo(0, BACKWARD_SECONDS, 120), walk) }),
  ];
};
