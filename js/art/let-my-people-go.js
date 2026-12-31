// Moses and Pharaoh (Exodus 5 to 12): the troubles that come to Egypt, the first Passover, and the way out.
import { backdrop, inTurn, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, MOMENT, onFoot, puff, splash, timeline, walking } from "./real-motion.js";
import { beam, shadow, shine, table } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const INK = "#3a2a1c";
const palace = (...parts) => at("egypt_hall", ...parts);
// Moses and Aaron before Pharaoh.
const before = (pharaoh, moses = "moses_staff_solemn", look = {}) => palace(
  someone("elder_red", 54, { size: 112 }), someone(moses, 122, { size: 120 }), someone(pharaoh, 282, { size: 124, ...LEFT, ...look }),
);

/* ---------- Bricks without straw ---------- */
const brick = (x, y) => `<path d="M${x} ${y} h22 v11 h-22 Z" fill="#b98352" stroke="#6b4526" stroke-width="1.4"/><path d="M${x + 4} ${y + 4} l5 1 M${x + 13} ${y + 7} l5 -1" stroke="#e0bb74" stroke-width="1.2"/>`;
const BRICKS = [0, 1, 2, 3].flatMap((row) => Array.from({ length: 5 - row }, (_, i) => brick(4 + row * 11 + i * 22, 183 - row * 11))).join("");
const STRAW = `<g stroke="#c39a3f" stroke-width="2.2" stroke-linecap="round">${Array.from({ length: 11 }, (_, i) => `<path d="M${-15 + i * 3} ${6 - (i % 3) * 2} L ${-11 + i * 2.2} ${-15 - (i % 4) * 2}"/>`).join("")}</g><path d="M-13 -4 Q 0 0 14 -4" stroke="#8a5f2a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const STUBBLE = `<g stroke="#c9a04a" stroke-width="2" stroke-linecap="round">${[[206, 190], [232, 178], [262, 192], [292, 182], [322, 194], [344, 180]].map(([x, y]) => `<path d="M${x} ${y} l-4 -9 M${x + 3} ${y} l0 -12 M${x + 6} ${y} l4 -9"/>`).join("")}</g>`;
const HAUL = 13;
const gatherStraw = () => at("wilderness_desert_road",
  paint(BRICKS), paint(STUBBLE),
  ...[["man_blue_sad", 338, 194, 108, 0.4], ["youth_rust_sad", 286, 184, 92, 1.2], ["man_green_sad", 402, 190, 106, 0.8]].map(([name, x, y, size, start]) =>
    walking(HAUL, [put(name, x, y, size, { ...LEFT, ...still }), paint(`<g transform="translate(${x - 12} ${y - size * 0.32})">${STRAW}</g>`)], [[start, x, y], [start + 9, x - 166, y]], { step: 0.78, hop: 1.2, held: [-110, 0] }),
  ),
);

/* ---------- The staffs ---------- */
const BIG = 12;
const swallows = () => palace(
  someone("elder_red", 40, { size: 112 }), someone("moses_staff_solemn", 98, { size: 116 }),
  someone("magician_plum", 276, { size: 112, ...LEFT }), someone("potiphar", 330, { size: 112, ...LEFT }),
  ...[[214, 192, 5.4], [248, 198, 8]].map(([x, y, gone]) =>
    put("serpent", x, y, 34, { ...LEFT, ...still, around: [x, y], held: [0, 0, 0], at: timeline(BIG)([0, gone - 0.7, gone, gone + 0.05, BIG], (t) => (t < gone ? [0, 0, 1] : [-14, 0, 0, 0.5])) }),
  ),
  walking(BIG, [put("serpent", 158, 197, 72, { ...LEFT, ...still })], [[2.6, 158, 197], [5.2, 188, 197], [6.2, 188, 197], [7.8, 216, 198]], { step: 0.5, hop: 1.4, held: [58, 0] }),
);

/* ---------- The Nile ---------- */
const NILE = 12;
const HITS = 3;
const riverTurnsRed = () => [
  backdrop("nile_shore"),
  backdrop("nile_shore_red", { held: [0, 0, 1], at: timeline(NILE)([0, HITS, HITS + 3.4, NILE], (t) => [0, 0, t > HITS ? 1 : 0]) }),
  put("elder_red", 120, 136, 92, { ...still, around: [120, 136], held: [0, 0, 1, 1, 0], at: timeline(NILE)([0, HITS - 1.2, HITS - 0.15, HITS + 0.7, HITS + 2, NILE], (t) => [0, 0, 1, 1, t === HITS - 1.2 ? -8 : t === HITS - 0.15 ? 12 : t === HITS + 0.7 ? 12 : 0]) }),
  ...splash(NILE, [166, 104], HITS, { high: 34, wide: 34, drops: 12 }),
  someone("moses_staff_solemn", 60, { size: 112 }),
  someone("potiphar", 326, { size: 108, ...LEFT }), someone("pharaoh_troubled", 262, { size: 122, ...LEFT }),
];
const hole = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="24" ry="8" fill="#7a5026" stroke="#5a3a1c" stroke-width="1.6"/><ellipse cx="${x}" cy="${y + 1.6}" rx="17" ry="4.8" fill="#8cc4d6"/><path d="M${x + 24} ${y + 3} c 6 -12 22 -12 28 0 Z" fill="#c4945a" stroke="#8a6234" stroke-width="1.4"/>`;
const digForWater = () => at("nile_shore_red",
  someone("potiphar", 48, { size: 108 }), paint(hole(104, 188)),
  someone("magician_plum", 330, { size: 108, ...LEFT }), paint(hole(238, 190)),
);

/* ---------- Frogs, gnats and flies ---------- */
const HOPS = 12;
// A frog hops along from place to place: [x, y], a hop at each time. It blinks, crouches, springs up,
// stretches out in the air, and lands on its front feet.
const LEAP = 0.55;
const CROUCH = 0.22;
const FROG = ["frog_sits", "frog_sits_blink", "frog_crouches", "frog_jumps", "frog_lands"];
const [SITS, BLINKS, CROUCHES, JUMPS, LANDS] = FROG.keys();
const frog = (places, size, first, every = 1.3) => {
  const [[sx, sy]] = places;
  const hops = places.length - 1;
  const step = (t) => Math.min(hops - 1, Math.max(0, Math.floor((t - first + 0.0001) / every)));
  const along = (t) => Math.min(1, Math.max(0, (t - first - step(t) * every) / LEAP));
  const spot = (t) => {
    const [[x0, y0], [x1, y1]] = [places[step(t)], places[step(t) + 1]];
    const s = along(t);
    return [x0 + (x1 - x0) * s - sx, y0 + (y1 - y0) * s - sy - Math.max(9, size * 0.75) * 4 * s * (1 - s)];
  };
  const times = [0, ...Array.from({ length: hops }, (_, i) => {
    const start = first + i * every;
    return [start - MOMENT, start, start + MOMENT, ...fromTo(start, start + LEAP, 8).slice(1, -1), start + LEAP - MOMENT, start + LEAP];
  }).flat().filter((t) => t > 0), HOPS];
  const left = (i) => places[i + 1][0] < places[i][0];
  const held = spot(first + every * 0.8);
  // The frog takes up two thirds of its picture, so there is room to stretch out.
  const one = (name, flip) => put(name, sx, sy + size * 0.045, size * 1.4, { flip, loop: "", shade: false });
  // Far away it is small, and keeps one look.
  if (size <= 21) return [{ ...one("frog_sits", left(0)), pace: "linear", held, at: timeline(HOPS)(times, spot) }];
  const ways = [false, true].filter((flip) => places.slice(1).some((_, i) => left(i) === flip));
  const looks = ways.flatMap((flip) => FROG.map((name) => one(name, flip)));
  const look = (pose, i) => ways.indexOf(left(i)) * FROG.length + pose;
  const turns = [[0, look(SITS, 0)], ...Array.from({ length: hops }, (_, i) => {
    const start = first + i * every;
    const sits = [[start + LEAP + 0.12, look(SITS, i)]];
    const rest = every - LEAP - CROUCH;
    if (rest > 0.7) sits.push([start + LEAP + rest * 0.55, look(BLINKS, i)], [start + LEAP + rest * 0.55 + 0.14, look(SITS, i)]);
    return [[start - CROUCH, look(CROUCHES, i)], [start, look(JUMPS, i)], [start + LEAP * 0.82, look(LANDS, i)], ...sits];
  }).flat()];
  return [together([inTurn(HOPS, looks, { turns, held: look(SITS, step(first + every * 0.8)) })], { pace: "linear", around: [sx, sy], held, at: timeline(HOPS)(times, spot) })];
};
// Up out of the river, over the bank and all along the sand. Every frog is the same painted frog.
const NEARBY = [
  [[[60, 116], [70, 128], [96, 136], [124, 140], [150, 138]], 20, 0.4, 1.7],
  [[[150, 112], [158, 128], [186, 134], [214, 130], [240, 136]], 19, 1.1, 1.8],
  [[[250, 114], [262, 130], [288, 138], [312, 134], [338, 140]], 20, 0.7, 1.9],
  [[[20, 150], [52, 154], [84, 150], [116, 156]], 25, 1.6, 1.8],
  [[[196, 158], [230, 162], [264, 156], [298, 162]], 26, 0.9, 1.6],
  [[[350, 178], [312, 182], [274, 178], [236, 184], [198, 180]], 32, 0.5, 1.5],
  [[[-20, 184], [22, 188], [62, 184], [102, 190], [142, 186]], 34, 0.8, 1.6],
  [[[16, 114], [26, 126], [46, 132], [64, 142]], 18, 2, 1.8],
  [[[196, 110], [206, 126], [226, 144], [246, 148]], 20, 2.6, 1.7],
  [[[332, 112], [326, 128], [306, 148], [288, 152]], 21, 2.3, 1.8],
  [[[-16, 164], [24, 168], [58, 170], [92, 168]], 28, 3.1, 1.7],
  [[[372, 194], [338, 196], [300, 194], [262, 198]], 36, 2.4, 1.7],
  [[[120, 168], [152, 172], [182, 168], [156, 164]], 27, 1.3, 1.9],
];
const frogsEverywhere = () => at("nile_shore",
  ...[[108, 104], [206, 100], [308, 106]].flatMap(([x, y], i) => splash(HOPS, [x, y], 0.5 + i * 0.7, { high: 14, wide: 18, drops: 7 })),
  ...NEARBY.filter(([[[, y]]]) => y < 160).flatMap((one) => frog(...one)),
  someone("potiphar", 326, { size: 100, y: 176, flip: true }),
  ...NEARBY.filter(([[[, y]]]) => y >= 160).flatMap((one) => frog(...one)),
);
const BED = `<path d="M150 194 V 158 H 318 V 194 M156 194 v6 M312 194 v6" fill="#a9713f" stroke="${INK}" stroke-width="2"/><path d="M146 160 C 150 144, 176 146, 200 146 H 296 C 318 146, 324 152, 322 162 V 176 C 280 182, 200 182, 146 174 Z" fill="#e8dcc0" stroke="${INK}" stroke-width="2"/><path d="M196 146 H 296 C 318 146, 324 152, 322 162 V 176 C 290 181, 240 182, 196 179 Z" fill="#3f6fa8" stroke="${INK}" stroke-width="2"/><path d="M222 146 V 181 M250 146 V 182 M278 146 V 181 M304 147 V 179" stroke="#e2b64a" stroke-width="4"/>`;
const frogsInBed = () => palace(
  paint(`<g transform="translate(0 -10)">${BED}</g>`),
  // Along the bed, down to the floor, and all around.
  ...frog([[166, 137], [194, 137], [222, 137], [194, 137], [222, 137]], 25, 0.8, 1.8), ...frog([[298, 138], [272, 138], [250, 138], [274, 138]], 22, 1.9, 2.3), ...frog([[312, 138], [338, 172], [346, 194]], 24, 3.2, 1.9),
  ...frog([[24, 176], [50, 180], [30, 186]], 22, 1.1, 2.2), ...frog([[334, 196], [300, 199], [262, 196], [224, 199], [188, 196]], 31, 0.6, 1.5), ...frog([[14, 198], [48, 199]], 30, 2.6, 2), ...frog([[140, 188], [166, 192], [142, 197]], 23, 1.4, 2.4),
  someone("pharaoh_troubled", 104, { size: 124 }),
);
// Small dark specks that wander in the air: swarms of gnats, and flies with wings.
const SWARM = 10;
const wander = (svg, i, wide = 26) => paint(svg, {
  pace: "linear",
  at: timeline(SWARM)(fromTo(0, SWARM, 40), (t) => {
    const turn = (2 * Math.PI * t) / SWARM;
    return [wide * Math.sin(turn * (1 + (i % 2)) + i * 1.7) - wide * Math.sin(i * 1.7), wide * 0.55 * Math.sin(turn * (2 + (i % 2)) + i) - wide * 0.55 * Math.sin(i)];
  }),
});
const gnat = (x, y) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#3b2c20"/>`;
const gnats = Array.from({ length: 8 }, (_, i) => wander(Array.from({ length: 13 }, (_, k) => gnat(((i * 46 + k * 61) % 356) + 2, ((i * 37 + k * 43) % 170) + 10)).join(""), i, 16));
const fly = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-3" cy="-3" rx="4.6" ry="2.2" transform="rotate(28 -3 -3)" fill="#e9f1f5" stroke="#5a5550" stroke-width=".6" opacity=".9"/><ellipse cx="3" cy="-3" rx="4.6" ry="2.2" transform="rotate(-28 3 -3)" fill="#e9f1f5" stroke="#5a5550" stroke-width=".6" opacity=".9"/><ellipse rx="2.6" ry="3.8" fill="#2f2822"/><circle cy="-4" r="2" fill="#5a2a1c"/></g>`;
const flies = Array.from({ length: 9 }, (_, i) => wander([0, 1, 2].map((k) => fly(((i * 83 + k * 127) % 330) + 14, ((i * 41 + k * 59) % 160) + 16, 0.7 + ((i + k) % 3) * 0.2)).join(""), i, 34));

/* ---------- Soot, hail and locusts ---------- */
const TOSS = 11;
const throwsSoot = () => palace(
  someone("elder_red", 40, { size: 110 }),
  put("moses_staff_raised", 118, 194, 120, still),
  ...[[150, 84, 30, -46, 2.6, 1.6], [156, 90, 66, -30, 2.2, 2], [150, 92, 104, -44, 2.8, 2.4], [156, 86, 140, -20, 2.4, 2.9]].map(([x, y, dx, dy, big, start]) =>
    puff(TOSS, [[x, y, 8], [x + 9, y - 4, 7], [x - 8, y - 3, 6], [x + 3, y - 10, 7]], [x, y], [dx, dy], big, start, 3.6, ["#54483f", "#85776b", "#a89a8c"])),
  someone("magician_plum", 222, { size: 108, ...LEFT }), someone("pharaoh_angry", 306, { size: 122, ...LEFT }),
);
// Hail, drawn twice as tall as the scene so that it can fall without an end (do-rain in picture-book.css).
const hail = Array.from({ length: 2 }, (_, half) => Array.from({ length: 24 }, (_, i) => `<circle cx="${((i * 59) % 210) + 150}" cy="${((i * 47) % 200) - half * 200}" r="${2.4 + (i % 3) * 0.9}"/>`).join("")).join("").replace(/^/, '<g fill="#f4f9ff" stroke="#8ea6bd" stroke-width=".9">') + "</g>";
const STORM = 10;
const BOLT = `<path d="M286 -4 L 268 34 L 282 32 L 262 74 L 300 28 L 285 30 L 302 -4 Z" fill="#fff6b8" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/>`;
const strikes = [2.2, 6.4];
const lightning = (svg, bright) => paint(svg, { held: [0, 0, bright > 0.5 ? 1 : 0], at: timeline(STORM)([0, ...strikes.flatMap((t) => [t - MOMENT, t, t + 0.5, t + 0.9]), STORM], (t) => [0, 0, strikes.some((s) => t >= s && t <= s + 0.5) ? bright : 0]) });
const hailFalls = () => at("hail", together([paint(hail, { loop: "rain" })], { within: [[152, 0], [360, 0], [360, 200], [150, 200]] }), lightning(BOLT, 1), lightning(`<rect x="146" y="-10" width="224" height="130" fill="#ffffff"/>`, 0.22));
// Places that look scattered, the same each time.
const scattered = (n, wide) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5; return (s - Math.floor(s)) * wide; };
// The painted locust, facing the way it flies.
const hopper = (x, y, s) => `<image href="img/kids/locust_flying.webp" x="${(x - 17 * s).toFixed(1)}" y="${(y - 17 * s).toFixed(1)}" width="${(34 * s).toFixed(1)}" height="${(34 * s).toFixed(1)}"/>`;
const WINDY = 12;
// Clouds of locusts blow across, one group after another; `way` is 1 to the left, -1 to the right.
// They keep above everyone's face.
const swarmPasses = (way, only = 7) => Array.from({ length: only }, (_, i) => {
  const from = way > 0 ? 380 : -150;
  const start = 0.2 + i * 1.15;
  const group = Array.from({ length: 9 }, (_, k) => hopper(from + scattered(k + i * 9, 150), 4 + scattered(k * 3 + i * 31 + 7, 26), (0.5 + ((k + i) % 4) * 0.16) * (1 - (i % 3) * 0.12))).join("");
  const goes = (t) => { const s = Math.min(1, Math.max(0, (t - start) / 4.6)); return [-way * 540 * s, 9 * Math.sin(t * 5 + i)]; };
  return paint(way > 0 ? group : `<g transform="translate(-20 0) scale(-1 1)">${Array.from({ length: 9 }, (_, k) => hopper(scattered(k + i * 9, 150), 10 + scattered(k * 3 + i * 31 + 7, 92), 0.5 + ((k + i) % 4) * 0.14)).join("")}</g>`, { pace: "linear", held: [-way * (190 + i * 40), 0], at: timeline(WINDY)([0, ...fromTo(start, start + 4.6, 24), WINDY], goes) });
});
const wind = (way) => paint(`<g fill="none" stroke="#fbf6e4" stroke-width="2.4" stroke-linecap="round" opacity=".75"><path d="M60 40 C 110 28, 150 50, 190 38 C 206 32, 200 20, 190 26"/><path d="M170 84 C 220 72, 260 94, 300 82 C 316 76, 310 64, 300 70"/><path d="M30 122 C 80 110, 120 132, 160 120"/></g>`, { pace: "linear", held: [0, 0, 1], at: timeline(WINDY)([0, 0.4, 3, 5.4, 6, 8.6, 11, WINDY], (t) => [-way * (t < 5.5 ? (t - 3) * 40 : (t - 8.6) * 40), 0, t === 3 || t === 8.6 ? 1 : 0]) });
const BARE = `<g fill="none" stroke="#7a5a34" stroke-linecap="round">${[[214, 176, 1], [262, 190, 1.15], [318, 178, 1]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 C -1 -16, 1 -28, 0 -44 M0 -18 l-12 -12 M0 -26 l12 -13 M-6 -24 l-7 0 M6 -33 l8 1" stroke-width="3.4"/>`).join("")}</g>`;
const westWind = () => at("nile_shore", paint(BARE), ...swarmPasses(-1), wind(-1), someone("moses_kneeling_prayer", 84, { size: 112 }));

/* ---------- Dark, and light ---------- */
const lightInside = () => at("home_room",
  paint(shine(180, 112, 170, "#ffe9a8", 0.7), { loop: "glow" }),
  someone("man_green", 58, { ...air, size: 108 }), someone("girl_joyful", 118, { ...air, size: 82 }), someone("young_woman_joyful_plum", 306, { ...air, size: 106, flip: true }), someone("boy_standing", 246, { ...air, size: 82, flip: true }),
  paint(table(182, 198, 128)), put("oil_lamp", 182, 176, 36, { ...air, ...still }), paint(shine(182, 154, 34, "#ffd978", 0.9), { loop: "flicker" }),
);

// The palace window at night.
const NIGHT = `<path d="M24 34 H 86 V 120 H 24 Z" fill="#22305e"/><circle cx="66" cy="54" r="8" fill="#f4f0dc"/><g fill="#fff6cf"><circle cx="36" cy="48" r="1.2"/><circle cx="48" cy="70" r="1"/><circle cx="34" cy="86" r="1.2"/><circle cx="76" cy="84" r="1"/></g>`;
/* ---------- Out of Egypt ---------- */
const MARCH = 14;
const CROWD = [["boy_standing", -46, 196, 80], ["donkey", -96, 194, 90], ["young_woman_joyful_gold", -150, 194, 106], ["sheep", -188, 196, 52], ["man_blue", -236, 194, 110], ["girl_joyful", -280, 196, 80], ["goat", -316, 196, 54], ["old_man_joyful", -362, 194, 106]];
const BACK = [["cow", -70, 162, 62], ["young_man_joyful_rust", -120, 162, 84], ["young_woman_joyful_plum", -166, 162, 82], ["ox", -218, 162, 62], ["man_green", -262, 162, 84], ["camel", -318, 162, 84]];
const marchOut = () => at("desert_road_dawn",
  paint(beam(300, 200, "#ffe2a4"), { loop: "glow" }),
  ...[...BACK, ["elder_red", 26, 194, 112], ...CROWD].map(([name, x, y, size], i) =>
    walking(MARCH, onFoot(MARCH, name, x + 60, y, size, [0.2, 13.4], { still: true }), [[0.2, x + 60, y], [13.4, x + 332, y]], { step: 0.5 + (i % 4) * 0.05, hop: 1.9, held: [200, 0] })),
  walking(MARCH, [put("moses_staff_solemn", 146, 194, 120, still)], [[0.2, 146, 194], [13.4, 418, 194]], { step: 0.6, hop: 1.7, held: [140, 0] }),
);

const PAGES = {
  "EXO.5": [
    { from: 1, words: "Moses and Aaron tell Pharaoh what the LORD says: “Let My people go.” “I do not know the LORD, and I will not let Israel go,” he answers.", seconds: 10, parts: before("pharaoh_talking", "moses_staff_solemn", { flip: false, mood: "blush" }) },
    { from: 7, words: "Pharaoh makes God’s people work even harder. Now they must find their own straw, and still make just as many bricks.", seconds: HAUL, parts: gatherStraw() },
    { from: 22, words: "Moses goes to God with his sadness. “Lord, why have You brought trouble upon this people?” he asks.", seconds: 10, parts: at("desert_dusk", paint(beam(180, 150), { loop: "glow" }), someone("moses_kneeling_prayer", 180, { size: 122 })) },
  ],
  "EXO.6": [
    { from: 1, words: "“Now you will see what I will do to Pharaoh,” the LORD tells Moses. God has heard His people, and He remembers His promise.", seconds: 11, parts: at("desert_road_dawn", paint(beam(180, 190), { loop: "glow" }), someone("moses_staff_solemn", 180, { size: 126 })) },
    { from: 9, words: "Moses tells the people. But they are so tired and so sad that they do not listen.", seconds: 10, parts: at("wilderness_desert_road", paint(BRICKS), someone("moses_staff_worried", 152, { size: 118 }), someone("man_blue_sad", 226, { size: 104, ...LEFT }), someone("young_woman_crying_rust", 284, { size: 102, mood: "cry", ...LEFT }), someone("youth_rust_sad", 336, { size: 92, ...LEFT })) },
  ],
  "EXO.7": [
    { from: 10, words: "Aaron throws down his staff in front of Pharaoh, and it becomes a snake!", seconds: 10, parts: palace(someone("moses_staff_solemn", 48, { size: 114 }), someone("elder_red", 112, { size: 112 }), put("serpent", 194, 196, 72, { ...LEFT, loop: "breathe" }), someone("pharaoh_troubled", 292, { size: 124, ...LEFT })) },
    { from: 11, words: "Pharaoh’s magicians make snakes too. But Aaron’s staff swallows up all of theirs! Still, Pharaoh will not listen.", seconds: BIG, parts: swallows() },
    { from: 20, words: "Aaron lifts his staff and strikes the river. All the water turns to blood, right in front of Pharaoh.", seconds: NILE, parts: riverTurnsRed() },
    { from: 24, words: "Nobody can drink from the river. The people of Egypt dig in the ground to find water. But Pharaoh still says no.", seconds: 10, parts: digForWater() },
  ],
  "EXO.8": [
    { from: 1, words: "Then frogs come up out of the river. Frogs, frogs, frogs! They hop all over Egypt.", seconds: HOPS, parts: frogsEverywhere() },
    { from: 3, words: "They even hop onto Pharaoh’s bed! He promises to let the people go if God takes the frogs away. But when they are gone, he changes his mind.", seconds: HOPS, parts: frogsInBed() },
    { from: 16, words: "Next, the dust turns into tiny gnats, all over the people and the animals.", seconds: SWARM, parts: at("gnats", ...gnats) },
    { from: 19, words: "“This is the finger of God,” Pharaoh’s own magicians tell him. But he will not listen.", seconds: 10, parts: palace(...gnats.slice(0, 3), someone("potiphar", 60, { size: 112 }), someone("magician_plum", 130, { size: 112 }), someone("pharaoh_angry", 282, { size: 124, ...LEFT })) },
    { from: 20, words: "Then thick swarms of flies fill the houses of Egypt. But there are no flies where God’s people live.", seconds: SWARM, parts: at("flies", ...flies) },
  ],
  "EXO.9": [
    { from: 1, words: "The animals of Egypt get sick and die. But not one animal that belongs to God’s people dies.", seconds: 10, parts: at("livestock_disease") },
    { from: 8, words: "Moses throws ashes high into the air. They blow over Egypt like dust, and painful sores break out on the people.", seconds: TOSS, parts: throwsSoot() },
    { from: 11, words: "Even the magicians are too sore to stand in front of Moses. But Pharaoh still will not listen.", seconds: 10, parts: at("boils") },
    { from: 23, words: "Moses stretches out his staff. Down come hail, thunder and lightning, the worst storm Egypt has ever seen!", seconds: STORM, parts: hailFalls() },
    { from: 27, words: "“This time I have sinned,” says Pharaoh. He promises to let the people go. But when the storm stops, he changes his mind again.", seconds: 11, parts: before("pharaoh_troubled") },
  ],
  "EXO.10": [
    { from: 13, words: "The wind blows all day and all night, and it brings locusts. They eat every green plant that is left.", seconds: WINDY, parts: at("locusts", ...swarmPasses(1)) },
    { from: 19, words: "Pharaoh says he is sorry, and Moses prays. God sends a strong wind, and it blows every locust away. But Pharaoh still says no.", seconds: WINDY, parts: westWind() },
    { from: 22, words: "Then it is dark in Egypt for three days. It is so dark that nobody can see anyone else.", seconds: 10, parts: at("darkness", paint(shine(148, 128, 44, "#ffcf6a", 0.5), { loop: "flicker" })) },
    { from: 23, words: "But where God’s people live, there is light in every home.", seconds: 10, parts: lightInside() },
  ],
  "EXO.11": [
    { from: 4, words: "Moses warns Pharaoh about the last and saddest trouble of all. The oldest son in every home of Egypt will die. But Pharaoh will not listen.", seconds: 10, parts: before("pharaoh_angry", "moses_staff_angry") },
  ],
  "EXO.12": [
    { from: 3, words: "God tells His people how to be safe. Each family chooses a lamb, a perfect one.", seconds: 10, parts: at("home_room", someone("father_red", 92, { size: 116 }), someone("boy_standing", 168, { size: 84 }), put("lamb", 226, 194, 58, LEFT), someone("young_woman_standing_plum", 298, { size: 108, ...LEFT })) },
    { from: 7, words: "They put some of the lamb’s blood around the door. God will see it, and He will pass over that house.", seconds: 10, parts: at("passover_doorway") },
    { from: 8, words: "That night they eat quickly, with their sandals on, ready to go. This meal is called the Passover.", seconds: 11, parts: [backdrop("home_night"), someone("father_red", 58, { ...air, size: 110 }), someone("girl_standing", 122, { ...air, size: 80 }), someone("man_green", 270, { ...air, size: 108, flip: true }), someone("youth_rust", 212, { ...air, size: 86, flip: true }), paint(table(170, 198, 250)), put("flatbread_plate", 170, 176, 46, { ...air, ...still }), someone("young_woman_standing_plum", 322, { size: 104, flip: true })] },
    { from: 29, words: "At midnight there is loud crying in Egypt, for in every home someone has died. God’s people are safe.", seconds: 11, parts: [backdrop("passover_mourning", { hush: true })], gentle: [backdrop("passover_doorway", { hush: true })] },
    { from: 31, words: "Pharaoh calls for Moses and Aaron in the night. “Get up, leave my people!” he says. “Go, worship the LORD as you have requested.”", seconds: 10, parts: [...palace(paint(NIGHT), someone("elder_red", 54, { size: 112 }), someone("moses_staff_solemn", 122, { size: 120 })), paint(shadow(0.42)), paint(shine(280, 120, 90, "#ffd98c", 0.55), { loop: "flicker" }), someone("pharaoh_troubled", 282, { size: 124, ...LEFT })] },
    { from: 37, words: "God’s people walk out of Egypt with their children, their animals and their bread. After 430 years, they are free!", seconds: MARCH, parts: marchOut() },
  ],
};
const PHARAOH = "Moses and Aaron ask Pharaoh to let God's people go. Pharaoh says no, again and again. God sends one trouble after another to Egypt, and still Pharaoh will not listen.";
const PASSOVER = "God's people mark their doorframes, and God passes over their homes. They eat the first Passover, dressed and ready for a long trip. That night Pharaoh lets them go, and they walk out of Egypt.";
export const letMyPeopleGo = (chapter) => storybook(chapter, chapter === "EXO.12" ? "passover" : "letgo", chapter === "EXO.12" ? PASSOVER : PHARAOH, PAGES[chapter]);
