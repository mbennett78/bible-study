// Noah's ark (Genesis 6-8), from the first boards to the mountain: it is built from the bottom up, the
// door shuts, the water lifts it off the ground, the storm tosses it, and it comes to rest again.
import { backdrop, inTurn, paint, put, someone, together } from "./picture-book.js";
import { MOMENT, STEP, ease, flying, fromTo, onFoot, puff, shaking, splash, timeline, walking } from "./real-motion.js";
import { beam, moon, rain, shaded, shine, starlight, tent, waves } from "./scenery.js";

export const BUILD_SECONDS = 14;
const HIT = 1.15; // one swing of the hammer
export const SHUT_SECONDS = 9;
export const LIFT_SECONDS = 15;
export const TOSS_SECONDS = 12;
export const CALM_SECONDS = 13;
export const RAVEN_SECONDS = 12;
export const DOVE_SECONDS = 12;
const air = { shade: false };
const INK = "#5b2e16";

// The ark at (x, y), `size` tall. Its drawings fit on top of each other (img/kids/noahs_ark*): _doorway
// has no ramp, _door is the door, standing shut, _cover the roof, and _bare the ark without that cover.
// spot() gives points on it, measured on a picture 256 wide, in the scene.
const spot = (x, y, size) => Object.assign(([a, b]) => [x + (a / 256 - 0.5) * size, y + (b / 256 - 1) * size], { place: [x, y, size] });
const path = (points) => `M${points.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" L ")} Z`;
// Its door on the way from lying out as a ramp (0) to standing shut (1), hinged at the bottom.
const HINGE = [[132, 224], [178, 222]];
const RAMP = [[212, 247], [163, 253]];
const TOP = [[177, 159], [134, 159]];
function door(at, shut) {
  const turn = (shut * Math.PI) / 1.6; // the far end swings up in a curve
  const s = (1 - Math.cos(turn)) / (1 - Math.cos(Math.PI / 1.6));
  const far = RAMP.map(([a, b], i) => [a + (TOP[i][0] - a) * s + 7 * Math.sin(Math.PI * s), b + (TOP[i][1] - b) * s]);
  const corners = [...HINGE, ...far].map(at);
  const [a, b, c, d] = corners;
  const across = (t) => [[d, a], [c, b]].map(([p, q]) => [q[0] + (p[0] - q[0]) * t, q[1] + (p[1] - q[1]) * t]);
  const boards = [0.25, 0.5, 0.75].map(across).map(([p, q]) => `M${p.map((n) => n.toFixed(1)).join(" ")} L ${q.map((n) => n.toFixed(1)).join(" ")}`).join(" ");
  return `<path d="${path(corners)}" fill="#dc8a3e" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="${boards}" stroke="#94501d" stroke-width="1.3"/>`;
}
const doorShut = (x, y, size) => put("noahs_ark_door", x, y, size, air);
const shutArk = (...place) => [put("noahs_ark_doorway", ...place, air), doorShut(...place)];

// --- "So Noah did everything precisely as God had commanded him."
const LAYERS = [[200, 256], [160, 200], [108, 160], [86, 108], [0, 86]]; // from the bottom of the ark to the roof
const buildUp = timeline(BUILD_SECONDS);
// Tall poles stand around the ark until it is finished.
const poles = (at) => {
  const post = (a) => { const [[px, top], [, foot]] = [at([a, 40]), at([a, 250])]; return `<path d="M${px} ${top} V${foot}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${px} ${top} V${foot}" stroke="#a8703f" stroke-width="3.6" stroke-linecap="round"/>`; };
  return [2, 88, 170, 254].map(post).join("");
};
export const building = () => {
  const [x, y, size] = [232, 186, 178];
  const at = spot(x, y, size);
  return [
    backdrop("hill_country_olive_fig_trees"),
    paint(poles(at)),
    ...LAYERS.map(([top, bottom], i) => {
      const lands = 1.4 + i * 2.3;
      const inside = [[-40, at([0, top])[1]], [400, at([0, top])[1]], [400, at([0, bottom])[1] + 0.6], [-40, at([0, bottom])[1] + 0.6]];
      return together([together([put("noahs_ark_doorway", x, y, size, air)], { within: inside })], {
        pace: "linear",
        at: buildUp([0, ...fromTo(lands - 0.5, lands, 8), ...fromTo(lands + 0.05, lands + 0.3, 4), BUILD_SECONDS], (t) => {
          const s = Math.min(1, Math.max(0, (t - lands + 0.5) / 0.5));
          const settle = t > lands && t < lands + 0.3 ? -1.4 * Math.sin((Math.PI * (t - lands)) / 0.3) : 0;
          return [0, -16 * (1 - s * s) + settle, s > 0 ? 1 : 0];
        }),
      });
    }),
    ...LAYERS.flatMap(([, bottom], i) => {
      const edge = Math.min(bottom, 246);
      return [70, 200].map((a) => { const [px, py] = at([a, edge]); return puff(BUILD_SECONDS, [[px - 6, py, 4], [px, py - 2, 5], [px + 7, py, 4]], [px, py], [a < 128 ? -8 : 8, -5], 1.6, 1.36 + i * 2.3, 1.1); });
    }),
    // Noah swings the hammer up, then brings it down on the boards.
    ...[["up", 98, 1], ["down", 98 + 13.6, 0]].map(([swing, nx, first]) =>
      put(`noah_hammer_${swing}`, nx, 192, 118, { loop: "", held: [0, 0, first], at: buildUp([0, ...Array.from({ length: Math.floor(BUILD_SECONDS / HIT) }, (_, i) => [0.62, 1].flatMap((part) => [(i + part) * HIT - MOMENT, (i + part) * HIT])).flat(), BUILD_SECONDS], (t) => [0, 0, ((t + MOMENT / 2) % HIT) / HIT < 0.62 === (swing === "up") ? 1 : 0]) }),
    ),
    someone("noah_son_gold_joyful", 34, { y: 194, size: 98 }),
  ];
};

// The door swinging from one place to another (0 is open, 1 is shut) between two times.
const doorSwings = (at, seconds, [from, to], [starts, ends]) => {
  const steps = 26;
  const stands = fromTo(from, to, steps).map((s) => Number(s.toFixed(4)));
  const drawn = stands.filter((s) => s !== 1);
  const [first, begins] = [stands[0] === 1 ? 1 : 0, (i) => (i ? starts + ((ends - starts) * (i - 0.5)) / steps : 0)];
  // Quite shut, it is the painted door.
  const shutAt = stands.indexOf(1);
  const [comes, goes] = shutAt < 0 ? [seconds, seconds] : [begins(shutAt), shutAt < steps ? begins(shutAt + 1) : seconds + 1];
  const swinging = (t) => (t >= comes && t < goes ? 0 : 1);
  const times = [0, ...[comes, goes].filter((t) => t > 0 && t < seconds).flatMap((t) => [t - MOMENT, t]), seconds];
  const show = (look) => ({ pace: "linear", held: look(seconds), at: timeline(seconds)(times, look) });
  return [
    together([inTurn(seconds, drawn.map((s) => paint(door(at, s))), { turns: [[0, 0], ...drawn.slice(1).map((_, i) => [begins(i + 1 + first), i + 1])], held: drawn.length - 1 })], show((t) => [0, 0, swinging(t)])),
    ...(shutAt < 0 ? [] : [put("noahs_ark_door", ...at.place, { ...air, ...show((t) => [0, 0, 1 - swinging(t)]) })]),
  ];
};

// --- "Then the LORD shut him in."
const [SWING, THUD] = [2, 4.4];
export const doorShuts = () => {
  const [x, y, size] = [180, 186, 186];
  const at = spot(x, y, size);
  const [hx, hy] = at([156, 228]);
  return [
    together(
      [
        backdrop("green_pasture"),
        paint(`<rect width="360" height="200" fill="#27324f" opacity=".34"/>`),
        put("noahs_ark_doorway", x, y, size),
        ...doorSwings(at, SHUT_SECONDS, [0, 1], [SWING, THUD]),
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
    paint(waves("storm_waves", 128), { loop: "drift", wait: 3 }),
    together(shutArk(180, 178, 150), { pace: "linear", around: [180, 160], held: [0, 0], at: move(times, (t) => [3 * Math.sin(t * 0.8), 6 * Math.sin(t * 1.4), 1, 1, 6 * Math.sin(t * 1.4 + 1.1)]) }),
    ...splash(TOSS_SECONDS, [112, 158], [1.9, 6.4], { high: 48, wide: 34, drops: 11 }), ...splash(TOSS_SECONDS, [250, 158], [4.2, 8.7], { high: 48, wide: 34, drops: 11 }),
    together([paint(waves("storm_waves", 146), { loop: "drift", wait: 8 })], { pace: "linear", held: [0, 0], at: move(times, (t) => [0, -4 * Math.sin(t * 1.4 + 0.6)]) }),
    paint(rain, { loop: "rain" }),
  ];
};

// Boards all around: inside the ark, with everything rocking a little.
const boards = shaded(["#8a5a34", "#6d4326"], (wood) => `<rect x="-20" y="-20" width="400" height="240" fill="${wood}"/>` +
  Array.from({ length: 9 }, (_, i) => `<path d="M-20 ${8 + i * 18} H380" stroke="#4b2c16" stroke-width="1.6" opacity=".7"/><path d="M${(i * 83) % 340} ${8 + i * 18} v18 M${(i * 83 + 170) % 350} ${8 + i * 18} v18" stroke="#4b2c16" stroke-width="1.3" opacity=".55"/>`).join("") +
  [22, 126, 234, 338].map((x) => `<rect x="${x - 7}" y="-20" width="14" height="190" fill="#a06c40" stroke="#4b2c16" stroke-width="1.8"/>`).join("") +
  `<path d="M-20 164 H380 V220 H-20 Z" fill="#a8764a" stroke="#4b2c16" stroke-width="2"/><path d="M-20 176 H380 M-20 189 H380" stroke="#6d4326" stroke-width="1.4"/><rect x="158" y="24" width="44" height="34" rx="3" fill="#22364f" stroke="#4b2c16" stroke-width="4"/>`);
// A window with the sky in it, near enough to look out of.
const WINDOW = `<rect x="154" y="20" width="52" height="43" fill="#7b4f2d"/><rect x="256" y="22" width="76" height="70" rx="4" fill="#9ed3f0" stroke="#4b2c16" stroke-width="6"/><path d="M262 78 C 276 70, 290 82, 304 76 S 322 74, 327 78 V88 H262 Z" fill="#3f8ab8"/><path d="M268 48 c 4 -8 14 -8 17 -2 c 8 -3 14 3 11 8 h -27 c -5 0 -5 -5 -1 -6 Z" fill="#fff" opacity=".9"/>`;
export const insideTheArk = () => [
  together(
    [
      paint(boards),
      put("camel_walk_b", 44, 182, 92, { loop: "nod" }), put("cow_walk_b", 104, 186, 80, { loop: "nod", wait: 2 }),
      put("lion_calm", 300, 172, 72, { loop: "breathe", wait: 1 }), put("lamb", 252, 176, 44, { loop: "breathe", wait: 3 }),
      someone("noah_calm", 200, { y: 194, size: 106 }),
      someone("noahs_wife_nervous", 146, { y: 196, size: 100 }),
      someone("noah_son_blue_calm", 262, { y: 190, size: 100, flip: true }),
      someone("noah_daughter_teal_nervous", 304, { y: 194, size: 94, flip: true }),
      put("fox_walk_b", 74, 199, 52, { loop: "nod", wait: 2 }), put("donkey_foal", 330, 198, 56, { flip: true, loop: "breathe", wait: 4 }), put("goat_walk_b", 276, 199, 56, { loop: "nod", wait: 1.5, flip: true }),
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
const ON_ROCK = [196, 178, 128];
const onTheMountain = (...rest) => [backdrop("mountain_in_flood"), ...shutArk(...ON_ROCK), ...rest, paint(waves("calm_waves", 178), { loop: "drift", wait: 8 })];
// The water goes down, and the ark with it, until it stands on the rock.
export const comesToRest = () => {
  const move = timeline(CALM_SECONDS);
  const LANDS = 4.4;
  const times = fromTo(0, CALM_SECONDS, 90);
  const left = (t) => Math.max(0, 1 - t / LANDS); // how much of the way down is still to go
  const floating = (t) => [0, -26 * left(t) + 1.8 * Math.sin(t * 2) * Math.min(1, left(t) * 3), 1, 1, 2.6 * Math.sin(t * 1.6) * Math.min(1, left(t) * 3)];
  const [x, y] = ON_ROCK;
  return [
    together(
      [
        backdrop("mountain_in_flood"),
        together(shutArk(...ON_ROCK), { pace: "linear", around: [x, y], held: [0, 0], at: move(times, floating) }),
        together([paint(waves("calm_waves", 178) + `<rect y="260" x="-28" width="416" height="80" fill="#2f7fa8"/>`, { loop: "drift", wait: 8 })], { pace: "linear", held: [0, 0], at: move(times, (t) => [0, -46 * (1 - ease(t / 8)) + 0.8 * Math.sin(t * 1.5)]) }),
      ],
      shaking(CALM_SECONDS, LANDS, 1.8),
    ),
  ];
};

// One way, then the other; it turns around out of sight.
export const ravenFlies = () => onTheMountain(
  flying("raven", RAVEN_SECONDS, 44, [[0, 212, 100], [3.2, 410, 40], [12, 410, 40]]),
  flying("raven", RAVEN_SECONDS, 38, [[0, 410, 52], [3.6, 410, 52], [7.4, -50, 62], [12, -50, 62]], true),
  flying("raven", RAVEN_SECONDS, 44, [[0, -50, 56], [7.8, -50, 56], [11.4, 300, 64], [12, 300, 64]]),
);
export const doveComesBack = () => onTheMountain(
  flying("dove", DOVE_SECONDS, 34, [[0, 212, 100], [3.8, 410, 36], [12, 410, 36]]),
  flying("dove", DOVE_SECONDS, 34, [[0, 410, 48], [5.4, 410, 48], [10.4, 212, 98], [12, 212, 98]], true),
);
// "There in her beak was a fresh olive leaf!" (8:11). Noah holds her at the window, inside the ark.
export const leafInHerBeak = () => [
  paint(boards), paint(WINDOW), paint(shine(292, 58, 92, "#fff3c4", 0.55), { loop: "glow" }),
  put("cow", 40, 172, 74, { loop: "breathe", wait: 2 }), put("lamb", 96, 176, 48, { loop: "breathe", wait: 1 }),
  someone("noahs_wife_joyful", 78, { y: 200, size: 112 }),
  put("noah_with_dove_half", 196, 202, 172, { ...air, loop: "breathe" }),
];
// Noah lets her go from the ark's window, and he stays in the ark.
export const doveFliesAway = () => [
  backdrop("noah_window"),
  flying("dove", DOVE_SECONDS, 40, [[0, 172, 82], [1.4, 172, 82], [8.4, -50, 22], [12, -50, 22]], true),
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
    together([paint(cloak), someone("noah_son_green_calm", 80, { y: 192, size: 110, flip: true }), someone("noah_son_blue_calm", 154, { y: 192, size: 110, flip: true })], { pace: "linear", around: [118, 190], at: move(fromTo(0, BACKWARD_SECONDS, 120), walk) }),
  ];
};

// --- Walking. Everyone goes in little steps, so nobody slides.
export const PARADE_SECONDS = 18;
export const FAMILY_SECONDS = 15;
export const FOOD_SECONDS = 11;
export const ROOF_SECONDS = 10;
export const SPRINGS_SECONDS = 11;
export const WAIT_SECONDS = 14;
// The foot of the ramp and the doorway of the ark at (x, y).
const ramp = (x, y, size) => { const at = spot(x, y, size); return { foot: at([187, 246]), door: at([155, 204]) }; };
const pair = (seconds, name, size, count, place, times, flip) =>
  Array.from({ length: count }, (_, n) => onFoot(seconds, name, ...place(n), size, times, { flip, ...(STEP[name] ? { step: STEP[name] * (1 + n * 0.06) } : { wait: n * 2 }) })).flat();
// Animals with walking legs hardly bob; the others take little steps.
const gait = (name) => (STEP[name] ? { hop: 0.8, step: STEP[name] * 2 } : {});
// Two of a kind come from the left, go up the ramp and in.
const goIn = (seconds, name, size, starts, ark, held) => {
  const { foot: [fx, fy], door: [dx, dy] } = ark;
  const x = -size;
  const y = 192;
  const near = Math.min(1, 62 / size);
  return walking(
    seconds,
    pair(seconds, name, size, 2, (n) => [x + n * size * 0.72, y + n * 5], [starts, starts + 8.6]),
    [[starts, x, y], [starts + 6.6, fx - size * 0.3, fy + 14, near], [starts + 8.6, dx, dy + 6, near * 0.42]],
    { inside: "end", ...gait(name), held: held && [held[0] - x, held[1] - y, 1, held[2] || 1] },
  );
};
const gray = (opacity) => paint(`<rect width="360" height="200" fill="#27324f" opacity="${opacity}"/>`);

// "Two by two", up the ramp and into the ark (7:8-9).
const ARK_AT = [256, 180, 178];
export const twoByTwo = () => {
  const ark = ramp(...ARK_AT);
  return [
    backdrop("green_pasture"),
    paint(`<rect width="360" height="200" fill="#27324f"/>`, { at: { "0": [0, 0, 0.05], "80-100": [0, 0, 0.42] } }),
    put("noahs_ark", ...ARK_AT),
    someone("noah_relieved_joy", 334, { y: 194, flip: true, size: 100 }),
    goIn(PARADE_SECONDS, "horse", 72, -3, ark, [206, 196]),
    goIn(PARADE_SECONDS, "camel", 80, 0.4, ark, [140, 186]),
    goIn(PARADE_SECONDS, "goat", 56, 3.6, ark, [90, 196]),
    goIn(PARADE_SECONDS, "cow", 72, 6.4, ark, [30, 188]),
    goIn(PARADE_SECONDS, "sheep", 52, 9.2, ark, [-10, 199]),
    paint(rain, { loop: "rain", at: { "0-62": [0, 0, 0], "80-100": [0, 0, 1] } }),
  ];
};
export const everyKind = () => {
  const ark = ramp(...ARK_AT);
  const at = spot(...ARK_AT);
  return [
    backdrop("green_pasture"), gray(0.26), put("noahs_ark", ...ARK_AT),
    goIn(PARADE_SECONDS, "donkey", 66, -3, ark, [204, 192]),
    goIn(PARADE_SECONDS, "lion", 78, 0.4, ark, [130, 188]),
    goIn(PARADE_SECONDS, "fox", 50, 4, ark, [82, 198]),
    goIn(PARADE_SECONDS, "pig_adult", 60, 6.8, ark, [26, 194]),
    goIn(PARADE_SECONDS, "ox", 74, 9.2, ark, [-24, 190]),
// The birds fly in at the windows under the roof.
    ...[["dove", 36, 1, 74, [131, 100]], ["dove", 34, 1.8, 56, [160, 100]], ["raven", 40, 6, 60, [190, 100]], ["raven", 38, 6.9, 40, [160, 100]]].map(([name, size, t, y, window]) => {
      const [x, top] = at(window);
      return flying(name, PARADE_SECONDS, size, [[0, -40, y], [t, -40, y], [t + 7, x, top + size * 0.4], [PARADE_SECONDS, x, top]], false, t + 7);
    }),
  ];
};
// The whole family goes in (7:1, 7).
export const familyGoesIn = () => {
  const place = [262, 178, 176];
  const { foot: [fx, fy], door: [dx, dy] } = ramp(...place);
  const who = [["noah_walking", 206, 104], ["noahs_wife_calm", 158, 98], ["noah_son_green_calm", 112, 104], ["noah_daughter_green_nervous", 70, 98], ["noah_son_blue_calm", 30, 104], ["noah_daughter_teal_calm", -10, 98], ["noah_son_gold_calm", -48, 104], ["noah_daughter_rose_nervous", -84, 98]];
  return [
    backdrop("green_pasture"), gray(0.36), put("noahs_ark", ...place),
    ...who.map(([name, x, size], i) => {
      const at = 0.6 + i * 1.25;
      const y = 192;
      return walking(FAMILY_SECONDS, [put(name, x, y, size)], [[at, x, y], [at + 2.6 + i * 0.35, fx - 4, fy + 10, 0.66], [at + 4 + i * 0.35, dx, dy + 5, 0.3]], { inside: "end", held: [26 - i * 3, 0] });
    }),
  ];
};
// They gather food beside the ark, which is still being built (6:21).
export const gatheringFood = () => {
  const [x, y, size] = [270, 178, 172];
  const loads = [["noah_son_gold_joyful", 100, "bread_basket", 196, 0.5], ["noah_daughter_rose_joyful", 98, "vegetable_basket", 132, 1.3], ["noahs_wife_calm", 100, "grain_basket", 66, 2.1]];
  return [
    backdrop("hill_country_olive_fig_trees"),
    paint(poles(spot(x, y, size))),
    put("noahs_ark_doorway", x, y, size),
    ...loads.map(([name, tall, food, stops, t]) =>
      walking(FOOD_SECONDS, [put(name, stops - 230, 194, tall), put(food, stops - 214, 178, 38, air)], [[t, stops - 230, 194], [t + 6, stops, 194]], { held: [230, 0] })),
    put("grain_basket", 330, 197, 46), put("vegetable_basket", 296, 199, 38),
  ];
};

// "All the fountains of the great deep burst forth, and the floodgates of the heavens were opened."
// Water shooting up out of the ground and falling back in arcs, drawn at (180, 196).
const ARCS = [[-46, 70], [44, 64], [-34, 88], [33, 92], [-22, 104], [20, 108], [-9, 116], [8, 112]];
const jet = `<ellipse cx="180" cy="195" rx="66" ry="10" fill="#5fa9c9" opacity=".85"/>` +
  ARCS.map(([out, up], i) => `<path d="M${180 + out * 0.1} 196 C ${180 + out * 0.2} ${196 - up * 1.1}, ${180 + out * 0.75} ${196 - up * 1.2}, ${180 + out} 194" fill="none" stroke="${i % 2 ? "#9ed8ee" : "#d8f2fb"}" stroke-width="${i < 4 ? 5 : 8}" stroke-linecap="round" opacity="${i % 2 ? 0.75 : 0.85}"/>`).join("") +
  `<path d="M171 196 C 176 150, 174 116, 180 92 C 186 116, 184 150, 189 196 Z" fill="#eefaff" opacity=".9"/>`;
export const springsBurst = () => {
  const move = timeline(SPRINGS_SECONDS);
  const spring = (x, y, size, starts) => [
    together([paint(jet)], { pace: "linear", around: [180, 196], held: [x - 180, y - 196, 1, size], at: move([0, ...fromTo(starts, SPRINGS_SECONDS, 70)], (t) => {
      const s = Math.min(1, Math.max(0, (t - starts) / 0.7));
      const up = s < 1 ? s * (1.25 - 0.25 * s) : 1 + 0.07 * Math.sin((t - starts) * 6);
      return [x - 180, y - 196, s > 0 ? 1 : 0, Math.max(0.02, size * up)];
    }) }),
    ...splash(SPRINGS_SECONDS, [x, y - 70 * size], [0, 2.4, 4.8].filter((t) => starts + t < SPRINGS_SECONDS - 1.4).map((t) => starts + 0.3 + t), { high: 40 * size, wide: 66 * size, drops: 9 }),
  ];
  return [
    together(
      [
        backdrop("green_pasture"), gray(0.5),
        ...shutArk(276, 168, 134),
        ...spring(76, 172, 0.72, 1.4), ...spring(168, 162, 0.5, 2.6), ...spring(120, 196, 0.9, 3.6),
        together([paint(waves("storm_waves", 168), { loop: "drift", wait: 4 })], { pace: "linear", at: move([0, ...fromTo(3, 10, 24), SPRINGS_SECONDS], (t) => [0, 62 - 78 * ease((t - 3) / 7)]) }),
        paint(rain, { loop: "rain" }),
      ],
      shaking(SPRINGS_SECONDS, 1.4, 2),
    ),
  ];
};

// "The waters prevailed upon the earth for 150 days": days and nights, and nothing but water.
export const longWait = () => {
  const move = timeline(WAIT_SECONDS);
  const night = { at: { "0-14": [0, 0, 0], "24-38": [0, 0, 1], "48-62": [0, 0, 0], "72-86": [0, 0, 1], "96-100": [0, 0, 0] } };
  const drifts = (t) => [26 * Math.sin((t * Math.PI) / 7), 3 * Math.sin(t * 1.3), 1, 1, 3.4 * Math.sin(t * 1.3 + 1.1)];
  return [
    backdrop("calm_sea"),
    paint(waves("calm_waves", 124), { loop: "drift", wait: 3 }),
    together(shutArk(190, 164, 92), { pace: "linear", around: [190, 150], held: [0, 0], at: move(fromTo(0, WAIT_SECONDS, 100), drifts) }),
    paint(waves("calm_waves", 146), { loop: "drift", wait: 8 }),
    paint(`<rect width="360" height="200" fill="#1b2142" opacity="0.6"/>`, night), paint(starlight(28, 74), night), paint(moon(66, 38, 13), night),
  ];
};

// "Noah removed the covering from the ark and saw that the surface of the ground was dry."
const OPEN_ARK = [150, 192, 196];
const SLID = 40; // how far the cover is pushed back
const RIM = [[-20, -80], [276, -80], [276, 84], [218, 85], [107, 91], [53, 77], [-20, 60]];
const coverAt = ([, , size], part) => [(SLID * size * part) / 256, 0];
// Noah in the opening, seen above the near edge.
const lookingOut = (at, name, moves) => together([together([put(name, at([82, 0])[0], at([0, 100])[1], 74, air)], moves)], { within: RIM.map(at) });
export const roofLifts = () => {
  const at = spot(...OPEN_ARK);
  const move = timeline(ROOF_SECONDS);
  return [
    backdrop("mountain_after_flood"),
    put("noahs_ark_bare", ...OPEN_ARK), doorShut(...OPEN_ARK),
    together([put("noahs_ark_cover", ...OPEN_ARK, air)], { pace: "linear", held: coverAt(OPEN_ARK, 1), at: move([0, ...fromTo(1.2, 3.8, 26), ROOF_SECONDS], (t) => coverAt(OPEN_ARK, ease((t - 1.2) / 2.6))) }),
    lookingOut(at, "noah_amazed_half", { pace: "linear", held: [0, 0], at: move([...fromTo(0, 6, 30), ROOF_SECONDS], (t) => [0, 74 * (1 - ease((t - 4) / 1.5))]) }),
  ];
};
const pushedBack = (place) => put("noahs_ark_cover", place[0] + coverAt(place, 1)[0], place[1], place[2], air);

// "Come out of the ark" (8:16): Noah is still inside, looking out, and only then does the door open.
export const TOLD_SECONDS = 11;
export const toldToComeOut = () => {
  const at = spot(...OPEN_ARK);
  return [
    backdrop("mountain_after_flood"),
    paint(beam(at([82, 0])[0], 110)),
    put("noahs_ark_bare", ...OPEN_ARK), pushedBack(OPEN_ARK),
    lookingOut(at, "noah_hopeful_half", {}),
    ...doorSwings(at, TOLD_SECONDS, [1, 0], [5.4, 8]),
  ];
};

// "Every living creature came out of the ark, kind by kind."
export const everyoneOut = () => {
  const place = [282, 176, 168];
  const { foot: [fx, fy], door: [dx, dy] } = ramp(...place);
  const out = (name, size, starts, x, y, two = true, flip = true) =>
    walking(PARADE_SECONDS, pair(PARADE_SECONDS, name, size, two ? 2 : 1, (n) => [dx - n * size * 0.6, dy + n * 4], [starts, starts + 5.4], flip), [[starts, dx, dy, 0.3], [starts + 1.4, fx - 8, fy + 8, 0.66], [starts + 5.4, x, y, 1]], { inside: "start", ...gait(name), held: [x - dx, y - dy, 1, 1] });
  return [
    backdrop("mountain_after_flood"),
    put("noahs_ark_bare_ramp", ...place), pushedBack(place), // the cover is still off (8:13)
    out("horse", 66, 8, 62, 150),
    out("camel", 74, 9.6, 58, 184),
    out("noah_daughter_rose_joyful", 82, 7.4, 34, 192, false),
    out("noah_son_gold_joyful", 88, 6.4, 62, 193, false),
    out("noah_daughter_teal_joyful", 84, 5.4, 92, 192, false),
    out("noah_son_blue_joyful", 90, 4.4, 120, 193, false),
    out("noah_daughter_green_joyful", 84, 3.4, 148, 192, false),
    out("noah_son_green_joyful", 90, 2.4, 174, 193, false),
    out("noahs_wife_joyful", 88, 1.4, 202, 192, false),
    out("noah_relieved_joy", 98, 0.3, 234, 192, false),
    out("fox", 44, 10.8, 112, 200),
    out("sheep", 48, 11.6, 218, 200),
    out("goat", 48, 12.4, 168, 201),
    flying("dove", PARADE_SECONDS, 36, [[0, 280, 60], [2, 280, 60], [8, -50, 30], [18, -50, 30]], true),
  ];
};

// The clouds gather while Noah looks up (7:4).
export const cloudsGather = () => {
  const move = timeline(CALM_SECONDS);
  const cloud = (x, y, size, starts, comes) => put("thunderstorm", x, y, size, { ...air, pace: "linear", held: [0, 0], at: move([0, ...fromTo(starts, starts + 6, 20), CALM_SECONDS], (t) => [comes * (1 - ease((t - starts) / 6)), 1.5 * Math.sin(t)]) });
  return [
    backdrop("hill_country_olive_fig_trees"), paint(`<rect width="360" height="200" fill="#27324f"/>`, { at: { "0-10": [0, 0, 0], "75-100": [0, 0, 0.34] } }),
    put("noahs_ark", 250, 184, 158),
    cloud(66, 82, 84, 0.6, -170), cloud(300, 72, 78, 1.8, 170),
    someone("noah_worried_storm", 96, { size: 116 }),
  ];
};
