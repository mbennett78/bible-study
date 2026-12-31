// Crossing the Red Sea (Exodus 13:3 to 15:21), from the finished paintings of the sea. The LORD goes ahead
// in a pillar of cloud, and of fire by night (13:21). Pharaoh's army always comes from the left, and the sea
// is always on the right.
import { seenFrom } from "./camera.js";
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { ease, foam, fromTo, puff, shaking, timeline, walking } from "./real-motion.js";
import { shaded } from "./scenery.js";

const LEFT = { flip: true };
const STILL = { loop: "" };
const during = (t, start, end) => ease((t - start) / (end - start));

// A drawing that is wider or taller than it is square: x is its middle, y its foot.
const picture = (name, x, y, wide, high, options = {}) =>
  paint(`<image href="img/kids/${name}.webp" x="${x - wide / 2}" y="${y - high}" width="${wide}" height="${high}"/>`, { around: [x, y], ...options });
const turned = (name, x, y, wide, high, options = {}) =>
  paint(`<image href="img/kids/${name}.webp" x="${-x - wide / 2}" y="${y - high}" width="${wide}" height="${high}" transform="scale(-1 1)"/>`, { around: [x, y], ...options });

// Many people, in one picture. They go along by small steps, or stand and look.
const people = (mood, x, y, wide, options) => picture(`israel_crowd_${mood}`, x, y, wide, wide / 4, options);
const goAlong = (seconds, [dx, dy, grows = 0], beat = 0.62, late = 0) => ({
  pace: "linear",
  held: [0, 0],
  at: timeline(seconds)(fromTo(0, seconds, seconds * 7), (t) => {
    const s = during(t, 0, seconds);
    return [dx * (s - 1), dy * (s - 1) - 0.9 * Math.abs(Math.sin(((t + late) / beat) * Math.PI)), 1, 1 + grows * (s - 1)];
  }),
});
const stir = (seconds, late = 0) => ({ pace: "linear", held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, seconds * 4), (t) => [0.5 * Math.sin(t * 0.9 + late), -0.5 * Math.abs(Math.sin(t * 0.7 + late))]) });
const appears = (seconds, start, end, most = 1) => ({ pace: "linear", at: timeline(seconds)([0, ...fromTo(start, end, 8), seconds], (t) => [0, 0, most * during(t, start, end)]) });

// --- The LORD goes ahead of them (13:3-22)
const pillar = (name, x, y, high, options) => picture(name, x, y, high * 0.467, high, options);
const billows = (seconds) => ({ pace: "linear", held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, seconds * 3), (t) => [1.6 * Math.sin(t * 0.55), 0, 1, 1 + 0.012 * Math.sin(t * 0.8)]) });
const flickers = (seconds) => ({ pace: "linear", held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, seconds * 9), (t) => [0.9 * Math.sin(t * 5.1), 0, 0.94 + 0.06 * Math.sin(t * 8.7), 1 + 0.018 * Math.sin(t * 6.3) + 0.012 * Math.sin(t * 11)]) });
const firelight = (x, y, size, strong = 0.5) => shaded([["#ffcf7a", strong], ["#ff9d3c", strong * 0.4], ["#ff9d3c", 0]], (fill) => `<circle cx="${x}" cy="${y}" r="${size}" fill="${fill}"/>`, { round: true });

const REMEMBER = 11;
const remember = () => ({
  seconds: REMEMBER,
  parts: [
    seenFrom([180, 100, 1], [196, 118, 1.14], [
      backdrop("desert_hills"),
      people("calm", 84, 176, 330, stir(REMEMBER)),
      put("girl_standing", 34, 197, 72, { loop: "breathe", wait: 1 }),
      put("boy_standing", 78, 199, 70, { loop: "breathe", wait: 3 }),
      put("martha_serving", 216, 192, 96, { ...LEFT, loop: "breathe", wait: 2 }),
      put("moses_staff_solemn", 284, 190, 126, { ...LEFT, loop: "nod" }),
    ]),
  ],
});

const TRAVELS = 13;
const throughTheDesert = () => ({
  seconds: TRAVELS,
  parts: [
    backdrop("desert_bend"),
    people("calm", 176, 128, 150, goAlong(TRAVELS, [46, 4], 0.7)),
    people("calm", 78, 178, 360, goAlong(TRAVELS, [70, 0], 0.66, 0.3)),
    walking(TRAVELS, [put("moses_staff_solemn", 206, 193, 118, STILL)], [[0, 206, 193], [TRAVELS - 1.6, 286, 193]], { step: 0.66, hop: 1.6, held: [80, 0] }),
  ],
});

// Joseph's bones (Genesis 50:25-26), in a covered chest that four men carry on poles.
const CHEST = 13;
const wood = (d, fill) => `<path d="${d}" fill="${fill}" stroke="#4a2f1d" stroke-width="1.8" stroke-linejoin="round"/>`;
const josephsChest = `<defs><linearGradient id="chest-cloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e6c8"/><stop offset="1" stop-color="#cfae7c"/></linearGradient></defs>
  ${wood("M92 146 L 240 146 L 240 150 L 92 150 Z", "#8a5a34")}
  ${wood("M124 122 L 208 122 L 212 147 L 120 147 Z", "#a56c3c")}
  ${wood("M122 113 C 140 108, 192 108, 210 113 L 214 134 C 206 131, 200 138, 192 134 C 184 130, 178 138, 168 134 C 158 130, 150 138, 142 134 C 134 131, 126 137, 118 134 Z", "url(#chest-cloth)")}
  <path d="M120 124 C 140 119, 192 119, 212 124" fill="none" stroke="#2f5f8f" stroke-width="3.2"/><path d="M119 128.5 C 140 123.5, 192 123.5, 213 128.5" fill="none" stroke="#c8963c" stroke-width="1.6"/>`;
const josephGoesHome = () => ({
  seconds: CHEST,
  parts: [
    backdrop("desert_road_dawn"),
    people("calm", 40, 138, 190, goAlong(CHEST, [34, 0], 0.74)),
    walking(
      CHEST,
      [put("levi", 112, 179, 84, STILL), put("judah", 218, 179, 84, STILL), paint(josephsChest), put("simeon", 96, 191, 92, STILL), put("reuben", 232, 191, 92, STILL)],
      [[0.4, 166, 191], [CHEST - 2, 194, 191]],
      { step: 0.8, hop: 1.1, held: [28, 0] },
    ),
    walking(CHEST, [put("moses_staff_solemn", 284, 193, 118, STILL)], [[0.2, 284, 193], [CHEST - 2, 316, 193]], { step: 0.8, hop: 1.3, held: [32, 0] }),
  ],
});

const GUIDED = 13;
const cloudGoesAhead = () => ({
  seconds: GUIDED,
  parts: [
    backdrop("desert_hills"),
    pillar("pillar_of_cloud", 286, 152, 172, billows(GUIDED)),
    people("calm", 92, 150, 200, goAlong(GUIDED, [30, 0], 0.7)),
    people("calm", 40, 193, 400, goAlong(GUIDED, [44, 0], 0.66, 0.2)),
    walking(GUIDED, [put("moses_staff_solemn", 196, 195, 104, STILL)], [[0, 196, 195], [GUIDED - 2, 230, 195]], { step: 0.66, hop: 1.5, held: [34, 0] }),
  ],
});

const NIGHT = 13;
const fireGoesAhead = () => ({
  seconds: NIGHT,
  parts: [
    backdrop("desert_night"),
    paint(firelight(278, 96, 180, 0.5)),
    pillar("pillar_of_fire_tall", 278, 168, 186, flickers(NIGHT)),
    people("night", 100, 152, 210, stir(NIGHT, 1)),
    people("night", 62, 197, 420, stir(NIGHT)),
    someone("moses_staff_solemn", 222, { y: 195, size: 106 }),
    paint(firelight(250, 160, 120, 0.2)),
  ],
});

// --- Pharaoh comes after them (14:5-20)
export const KING_SECONDS = 10;
export const kingChangesHisMind = () => [
  seenFrom([180, 100, 1.05], [214, 104, 1.42], [
    backdrop("palace_throne"),
    put("egyptian_overseer", 118, 186, 104, { loop: "nod" }),
    put("pharaoh_angry", 232, 190, 126, { ...LEFT, loop: "breathe" }),
  ]),
  paint(shaded([["#3a2140", 0], ["#3a2140", 0.3]], (fill) => `<rect width="360" height="200" fill="${fill}"/>`)),
];

// A chariot with its driver and two horses, bumping along the ground.
const rolls = (seconds, from, to, start, end, { quick = 7, grows = 0 } = {}) => ({
  pace: "linear",
  held: [0, 0],
  at: timeline(seconds)(fromTo(0, seconds, seconds * 12), (t) => {
    const s = during(t, start, end);
    return [(from - to) * (1 - s), -1.5 * Math.abs(Math.sin(t * quick)), 1, 1 + grows * (s - 1), 1.1 * Math.sin(t * quick * 1.3 + start)];
  }),
});
const chariot = (x, y, wide, options) => picture("war_chariot", x, y, wide, wide * 0.661, options);
const dust = (seconds, x, y, size, starts) => puff(seconds, [[x - size * 0.5, y - 3, size * 0.09], [x - size * 0.38, y - 6, size * 0.12], [x - size * 0.24, y - 3, size * 0.09]], [x - size * 0.4, y - 3], [-size * 0.35, -size * 0.1], 1.8, starts, 1.7);
export const HURRY_SECONDS = 11;
export const chariotsHurry = () => [
  backdrop("wilderness_desert_road"),
  picture("egyptian_army", 150, 140, 420, 92, rolls(HURRY_SECONDS, 60, 150, 0, HURRY_SECONDS, { quick: 5 })),
  dust(HURRY_SECONDS, 262, 160, 120, [0.4, 4.4, 8.4]),
  chariot(268, 164, 122, rolls(HURRY_SECONDS, 150, 268, 0, HURRY_SECONDS - 0.5)),
  dust(HURRY_SECONDS, 122, 194, 176, [1.6, 5.4, 9]),
  chariot(126, 199, 178, rolls(HURRY_SECONDS, -70, 126, 0, HURRY_SECONDS - 1, { quick: 6.2 })),
];

export const AFRAID_SECONDS = 11;
export const armyBehindThem = () => [
  seenFrom([180, 100, 1], [168, 100, 1.1], [
    backdrop("red_sea_camp"),
    picture("egyptian_army", 12, 114, 190, 42, rolls(AFRAID_SECONDS, -90, 12, 0, AFRAID_SECONDS, { quick: 5, grows: 0.2 })),
    turned("israel_crowd_worried", 246, 197, 292, 73, stir(AFRAID_SECONDS)),
    put("old_man_worried", 330, 197, 92, { ...LEFT, loop: "breathe", wait: 1 }),
    put("leah_worried", 268, 198, 96, { ...LEFT, loop: "breathe", wait: 3 }),
    put("girl_scared", 222, 199, 70, { ...LEFT, loop: "breathe" }),
    put("reuben_worried", 172, 197, 96, { ...LEFT, loop: "breathe", wait: 2 }),
  ]),
];

export const STILL_SECONDS = 12;
export const doNotBeAfraid = () => [
  seenFrom([180, 100, 1.06], [214, 104, 1.3], [
    backdrop("red_sea_camp"),
    people("worried", 78, 194, 292, stir(STILL_SECONDS)),
    put("girl_scared", 40, 198, 72, { loop: "breathe", wait: 1 }),
    put("reuben_worried", 92, 196, 100, { loop: "breathe", wait: 2 }),
    put("martha_concerned", 150, 197, 94, { loop: "breathe", wait: 4 }),
    put("moses_staff_solemn", 270, 192, 134, { ...LEFT, loop: "nod" }),
  ]),
];

// The pillar moves from in front of them to behind them, dark on one side and bright on the other (14:19-20).
export const BETWEEN_SECONDS = 14;
export const cloudBetweenThem = () => {
  const goes = timeline(BETWEEN_SECONDS)(fromTo(0, BETWEEN_SECONDS, 60), (t) => [178 * (1 - during(t, 0.8, 7)) + 1.2 * Math.sin(t * 0.6), 0]);
  return [
    backdrop("red_sea_camp_night"),
    picture("egyptian_army_night", 6, 152, 270, 59.2),
    together([pillar("pillar_of_cloud", 142, 158, 196), pillar("pillar_of_fire_tall", 152, 158, 188, { ...appears(BETWEEN_SECONDS, 5.6, 9, 0.82) })], { pace: "linear", held: [0, 0], at: goes }),
    paint(firelight(196, 120, 150, 0.42), appears(BETWEEN_SECONDS, 5.6, 9)),
    turned("israel_crowd_night", 292, 197, 292, 73, stir(BETWEEN_SECONDS)),
    put("moses_staff_solemn", 214, 196, 104, { ...LEFT, loop: "breathe" }),
    put("boy_standing", 332, 199, 68, { ...LEFT, loop: "breathe", wait: 2 }),
  ];
};

// --- The sea opens, and they cross (14:21-22)
// The east wind, in long soft lines that sweep by.
export const OPENS_SECONDS = 15;
const part = (t, start, end) => Math.min(1, Math.max(0, (t - start) / (end - start)));
const wind = (start, y, long) =>
  paint(shaded([["#fff", 0.42], ["#fff", 0]], (fill) => `<ellipse cx="${long / 2}" cy="${y}" rx="${long / 2}" ry="2.6" fill="${fill}"/>`, { round: true }), {
    pace: "linear",
    held: [0, 0, 0],
    at: timeline(OPENS_SECONDS)([0, ...fromTo(start, start + 1.8, 10), OPENS_SECONDS], (t) => [400 - 620 * part(t, start, start + 1.8), 0, Math.sin(Math.PI * part(t, start, start + 1.8))]),
  });
const unit = 1 / 3; // the paintings are 1080 wide, the scene 360
const piece = (name, x, y, wide, high, options) => paint(`<image href="img/kids/${name}.webp" x="${x * unit}" y="${y * unit - 1.3}" width="${wide * unit}" height="${high * unit}"/>`, options);
export const seaOpens = () => {
  const times = fromTo(0, OPENS_SECONDS, 90);
  const move = timeline(OPENS_SECONDS);
  const rises = (t) => 1 - during(t, 2.4, 8.6);
  const wall = (side) => ({ pace: "linear", held: [0, 0], at: move(times, (t) => [0, 118 * rises(t) + 0.7 * Math.sin(t * 1.7 + side)]) });
  const drains = (side) => ({ pace: "linear", held: [side * 190, 6, 0], at: move(times, (t) => [side * 190 * during(t, 4.4, 11.6), 6 * during(t, 4.4, 11) + 0.8 * Math.sin(t * 1.5), 1 - during(t, 9, 11.8)]) });
  return [
    backdrop("red_sea_floor"),
    // The walls rise out of the water, so they show only above the shore.
    together([piece("sea_wall_left", 0, 0, 630, 440, wall(-1)), piece("sea_wall_right", 670, 0, 410, 440, wall(1))], { within: [[0, 0], [360, 0], [360, 146], [0, 146]] }),
    piece("night_sea_left", 0, 288, 600, 178, drains(-1)),
    piece("night_sea_right", 480, 288, 600, 178, drains(1)),
    foam(OPENS_SECONDS, [180, 122], 4.4, 50),
    ...[[0.6, 40, 170], [1.7, 78, 130], [3.1, 22, 190], [4.7, 62, 150], [6.4, 34, 180], [8.2, 84, 140]].map(([start, y, long]) => wind(start, y, long)),
    people("night", 34, 204, 300, stir(OPENS_SECONDS)),
    someone("moses_staff_raised", 132, { y: 197, size: 128 }),
  ];
};

export const CROSS_SECONDS = 16;
export const everyoneCrosses = () => [
  backdrop("red_sea_entry"),
  paint(firelight(215, 92, 74, 0.8), flickers(CROSS_SECONDS)),
  people("night", 215, 112, 44, goAlong(CROSS_SECONDS, [0, 6, 0.3], 0.8)),
  people("night", 212, 130, 104, goAlong(CROSS_SECONDS, [2, 10, 0.32], 0.74, 0.2)),
  people("night", 200, 162, 224, goAlong(CROSS_SECONDS, [-4, 16, 0.3], 0.7, 0.4)),
  walking(CROSS_SECONDS, [put("youth_rust", 262, 170, 66, STILL), put("old_woman_standing", 292, 176, 78, STILL)], [[0, 276, 176, 0.88], [CROSS_SECONDS - 2, 282, 186, 1.02]], { step: 0.74, hop: 1.2 }),
  walking(CROSS_SECONDS, [put("moses_staff_solemn", 214, 182, 108, STILL)], [[0, 214, 182, 0.86], [CROSS_SECONDS - 2, 220, 194, 1.08]], { step: 0.7, hop: 1.6 }),
  walking(
    CROSS_SECONDS,
    [put("hebrew_mother_with_baby", 124, 186, 88, STILL), put("reuben", 72, 194, 104, STILL), put("boy_standing", 112, 199, 70, STILL)],
    [[0, 98, 196, 0.86], [CROSS_SECONDS - 2, 104, 199, 1.03]],
    { step: 0.66, hop: 1.5 },
  ),
];

// --- Pharaoh's army in the sea (14:23-28)
export const PURSUE_SECONDS = 11;
export const armyFollows = () => [seenFrom([176, 90, 1], [214, 140, 1.22], [backdrop("egyptians_in_the_sea")])];

// "He caused their chariot wheels to wobble": they jolt, stick, and jolt again, and some turn back.
export const WOBBLE_SECONDS = 12;
const wobbling = (late, strong = 1) => ({
  pace: "linear",
  held: [0, 0, 1, 1, -5],
  at: timeline(WOBBLE_SECONDS)(fromTo(0, WOBBLE_SECONDS, 150), (t) => {
    const jolt = Math.max(0, Math.sin((t + late) * 1.7)) ** 0.7;
    return [2 * jolt * Math.sin(t * 3), -1.6 * jolt * Math.abs(Math.sin(t * 12)), 1, 1, strong * (-3.5 + 4.5 * jolt * Math.sin(t * 8.5))];
  }),
});
// Its wheel leans one way and the other, deep in the wet sand.
const loose = {
  pace: "linear",
  held: [0, 0, 1, 1, 16],
  at: timeline(WOBBLE_SECONDS)(fromTo(0, WOBBLE_SECONDS, 90), (t) => [0.8 * Math.sin(t * 3.1), 0, 1, 1, 20 * Math.sin(t * 2.6) + 4 * Math.sin(t * 6.1)]),
};
const wetSand = (x, y, wide) => paint(`<image href="img/kids/wet_sand.webp" x="${x - wide / 2}" y="${y}" width="${wide}" height="${(wide * 0.262).toFixed(1)}"/>`);
export const wheelsWobble = () => [
  backdrop("red_sea_dawn"),
  picture("egyptian_army", 214, 128, 100, 22),
  turned("war_chariot", 278, 160, 100, 66, wobbling(2.2, -2.6)),
  chariot(106, 158, 100, wobbling(1, 2.2)),
  wetSand(90, 143, 116),
  wetSand(290, 145, 120),
  together(
    [picture("war_chariot_body", 196, 196, 172, 113.7), paint('<image href="img/kids/war_wheel.webp" x="110" y="132.2" width="27.7" height="49.9"/>', { around: [123.4, 157.6], ...loose })],
    { around: [190, 190], ...wobbling(0, 1.7) },
  ),
  wetSand(166, 163, 230),
  ...[0.7, 4.4, 8.1].map((start) => puff(WOBBLE_SECONDS, [[112, 184, 8], [126, 187, 10], [142, 186, 8]], [126, 186], [-14, -7], 1.7, start, 1.6)),
];

// "In the morning, Moses stretches out his hand": first Moses, then the sea he looks at.
export const RETURNS_SECONDS = 13;
const TURNS = 4.4;
export const seaReturns = () => [
  seenFrom([150, 76, 1.5], [168, 82, 1.42], [backdrop("red_sea_waters_return")]),
  together(
    [backdrop("sea_comes_back")],
    { pace: "linear", around: [180, 100], held: [0, 0, 1, 1.02], at: comesDown() },
  ),
];
function comesDown() {
  const { at } = shaking(RETURNS_SECONDS, TURNS + 1.5, 2.6);
  const shown = timeline(RETURNS_SECONDS)([0, ...fromTo(TURNS - 0.9, TURNS + 0.3, 8)], (t) => [0, 0, during(t, TURNS - 0.9, TURNS + 0.3), 1.035]);
  const last = Math.max(...Object.keys(shown).map(Number));
  return { ...shown, ...Object.fromEntries(Object.entries(at).filter(([k]) => Number(k) > last)) };
}

export const COVERS_SECONDS = 11;
export const seaIsStill = () => [seenFrom([250, 84, 1.4], [180, 100, 1], [backdrop("red_sea_waters_return")])];

// --- On the other side, in the morning (14:31 to 15:21)
export const TRUST_SECONDS = 11;
export const theyTrustHim = () => [
  seenFrom([180, 100, 1], [150, 112, 1.16], [
    backdrop("red_sea_morning"),
    people("glad", 84, 196, 292, stir(TRUST_SECONDS)),
    put("girl_standing", 28, 198, 74, { loop: "breathe", wait: 1 }),
    put("simeon", 78, 196, 102, { loop: "breathe", wait: 3 }),
    put("old_woman_standing", 128, 198, 90, { loop: "breathe", wait: 2 }),
    put("moses_staff_solemn", 214, 193, 126, { loop: "breathe" }),
  ]),
];

export const SONG_SECONDS = 13;
const sways = (late, wide = 3) => ({ ...STILL, pace: "linear", held: [0, 0], at: timeline(SONG_SECONDS)(fromTo(0, SONG_SECONDS, 90), (t) => [2.4 * Math.sin(t * 1.5 + late), -2.2 * Math.abs(Math.sin(t * 1.5 + late)), 1, 1, wide * Math.sin(t * 1.5 + late)]) });
export const miriamSings = () => [
  seenFrom([180, 100, 1.14], [180, 100, 1], [
    backdrop("red_sea_morning"),
    people("glad", 186, 190, 292, stir(SONG_SECONDS)),
    put("leah_joyful", 66, 194, 96, sways(0.4)),
    put("girl_joyful", 114, 198, 72, sways(1.7, 4)),
    put("young_woman_joyful_gold", 306, 194, 96, { ...LEFT, ...sways(2.6) }),
    put("girl_standing", 262, 198, 70, { ...LEFT, ...sways(3.4, 4) }),
    put("miriam", 186, 202, 124, sways(1, 2.4)),
  ]),
];

// The first pages of the book, for pagesOf().
export const GOD_LEADS = [
  [3, "Moses tells the people to remember the day God brought them out of Egypt. Every year they will eat bread made without yeast.", remember],
  [17, "God does not take them the short way, where they might see war and turn back. He leads them through the desert.", throughTheDesert],
  [19, "Moses takes the bones of Joseph along. Long ago, Joseph had asked to be carried home.", josephGoesHome],
  [21, "By day the LORD goes ahead of them in a tall cloud, to show them the way.", cloudGoesAhead],
  [22, "By night He goes ahead of them in a tall fire, to give them light. He never leaves them.", fireGoesAhead],
];
