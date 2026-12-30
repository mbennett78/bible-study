// The story of Samson (Judges 13-16): the angel in the flame, the lion and the honey, the ropes that snap,
// the city gates, Delilah, and the falling pillars. The fighting and his blindness are told gently.
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, puff, shaking, splash, timeline, walking } from "./real-motion.js";
import { beam, flames, grain, shaded, shadow, shine } from "./scenery.js";

const air = { shade: false };
const INK = "#5b2e16";
const shows = (start, end) => ({ [`0-${start}`]: [0, 0, 0], [`${end}-100`]: [0, 0, 1] });
const clamp = (s) => Math.min(1, Math.max(0, s));
const ease = (s) => (1 - Math.cos(Math.PI * clamp(s))) / 2;
const strong = (x, size = 122, options = {}) => someone("samson_strong", x, { size, ...options });

// --- The angel goes up in the flame of the offering (13:19-20).
const OFFERING = 12;
const RISES = 4;
const offering = () => {
  const [x, y] = [262, 148];
  const move = timeline(OFFERING);
  const rock = `<path d="M${x - 44} 184 C ${x - 50} 166, ${x - 38} 150, ${x - 20} 150 C ${x - 6} 144, ${x + 18} 145, ${x + 28} 151 C ${x + 44} 154, ${x + 50} 172, ${x + 44} 184 Z" fill="#a99c8b" stroke="${INK}" stroke-width="2"/><path d="M${x - 30} 160 l 14 6 M${x + 12} 158 l 12 8 M${x - 10} 174 l 16 -3" stroke="#7d7062" stroke-width="2" fill="none"/>`;
  return [
    backdrop("hill_country_olive_fig_trees"),
    paint(shine(x, 90, 120, "#fff0b8", 0.7), { at: move([0, RISES, RISES + 2.5, OFFERING], (t) => [0, 0, t <= RISES ? 0.15 : 1]) }),
    together([paint(flames(x, y + 4, 0.62), { loop: "flicker" })], { pace: "linear", around: [x, y + 4], held: [0, 0, 1, 2], at: move(fromTo(0, OFFERING, 24), (t) => [0, 0, 1, 0.75 + 1.35 * ease((t - RISES + 0.6) / 2.4)]) }),
    put("angel_standing", x, y + 2, 104, { ...air, pace: "linear", held: [0, -34, 1], at: move([0, ...fromTo(RISES, OFFERING - 1.4, 24), OFFERING], (t) => { const s = clamp((t - RISES) / 6.6); const beside = 1 - ease(s * 5); return [62 * beside + 3 * Math.sin(s * 9) * (1 - beside), 36 * beside - 168 * s * s, 1 - s ** 4]; }) }),
    paint(rock),
    someone("man_blue", 66, { size: 106 }),
    someone("young_woman_standing_gold", 138, { size: 104 }),
  ];
};

// --- The young lion (14:5-6): it roars, it leaps, and Samson is stronger.
const LION = 9;
const lionRoars = () => {
  const move = timeline(LION);
  return [
    backdrop("hill_country_olive_fig_trees"),
    put("grapevine_growing", 332, 176, 92),
    put("lion_fierce", 252, 190, 98, { flip: true, pace: "linear", held: [0, 0, 1, 1], at: move(fromTo(0, LION, 90), (t) => {
      const near = ease((t - 0.6) / 1.4);
      const roar = [3, 6].reduce((sum, at) => sum + (t > at && t < at + 1.3 ? Math.sin((Math.PI * (t - at)) / 1.3) : 0), 0);
      return [46 * (1 - near) + roar * 1.1 * Math.sin(t * 44), -5 * Math.abs(Math.sin(t * 6)) * (near > 0 && near < 1 ? 1 : 0), 1, 0.9 + 0.1 * near + 0.09 * roar];
    }) }),
    strong(96),
  ];
};
const FIGHT = 10;
const lionBeaten = () => {
  const move = timeline(FIGHT);
  const [meets, over] = [1.5, 4.2];
  const dust = [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 186 + ((i * 29) % 56) - 28; return puff(FIGHT, [[x - 12, 150, 13], [x, 138, 16], [x + 13, 152, 14], [x, 164, 15]], [x, 156], [(i % 2 ? 1 : -1) * 22, -14], 1.6, meets + 0.1 + i * 0.36, 1.5); });
  return [
    backdrop("hill_country_olive_fig_trees"),
    paint(beam(140, 150), { at: move([0, over, over + 1.6, FIGHT], (t) => [0, 0, t <= over ? 0 : 1]) }),
    put("lion_fierce", 262, 190, 98, { flip: true, pace: "linear", held: [0, 0, 0], at: move([0, 0.7, ...fromTo(0.8, meets, 8), over - 0.6, over, FIGHT], (t) => { const s = clamp((t - 0.8) / (meets - 0.8)); return [-62 * s, -46 * Math.sin(Math.PI * s * 0.8), t >= over - 0.6 ? 0 : 1, 1, 14 * Math.sin(Math.PI * s)]; }) }),
    put("lion_fierce", 270, 194, 98, { flip: true, asleep: true, at: move([0, over - 0.6, over, FIGHT], (t) => [0, 0, t < over ? 0 : 1]) }),
    together([strong(140)], { pace: "linear", around: [140, 187], at: move(fromTo(0, FIGHT, 80), (t) => { const at = t > meets && t < over ? 1 : 0; return [at * 5 * Math.sin(t * 17), at * -3 * Math.abs(Math.sin(t * 13)), 1, 1, at * 4 * Math.sin(t * 15)]; }) }),
    ...dust,
  ];
};

// --- Bees and honey (14:8-9).
const HONEY = 11;
const bee = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="-1.5" cy="-3.4" rx="2.6" ry="3.4" fill="#ffffff" opacity=".85" stroke="${INK}" stroke-width=".5"/><ellipse cx="2" cy="-3.4" rx="2.4" ry="3.2" fill="#ffffff" opacity=".85" stroke="${INK}" stroke-width=".5"/><ellipse rx="4.6" ry="3.1" fill="#f7c531" stroke="${INK}" stroke-width="1"/><path d="M-1.2 -3 V 3 M1.6 -2.8 V 2.8" stroke="${INK}" stroke-width="1.3"/></g>`;
const bees = (seconds, [cx, cy]) =>
  Array.from({ length: 8 }, (_, i) => {
    const [wide, high, fast, from] = [20 + ((i * 11) % 28), 9 + ((i * 7) % 15), 1.1 + ((i * 3) % 5) * 0.22, i * 0.9];
    const where = (t) => [wide * Math.sin(t * fast + from) + 5 * Math.sin(t * 3.7 + i), high * Math.sin(t * fast * 1.7 + from * 2) - 4, 1];
    return paint(bee(cx, cy), { pace: "linear", around: [cx, cy], held: where(2), at: timeline(seconds)(fromTo(0, seconds, seconds * 7), where) });
  });
const comb = (x, y, s = 1) => {
  const cells = [[0, 0], [9, 0], [18, 0], [4.5, 7.8], [13.5, 7.8], [22.5, 7.8], [0, 15.6], [9, 15.6], [18, 15.6]];
  return `<g transform="translate(${x} ${y}) scale(${s})">${cells.map(([a, b], i) => `<path d="M${a} ${b - 5.2} l 4.5 2.6 v 5.2 l -4.5 2.6 l -4.5 -2.6 v -5.2 Z" fill="${i % 3 ? "#f3b32c" : "#ffd666"}" stroke="#a8691a" stroke-width="1.2"/>`).join("")}<path d="M9 21 q 2.4 7 0 9 q -2.4 -2 0 -9" fill="#f7bd3a" stroke="#a8691a" stroke-width=".8"/></g>`;
};
const honey = () => [
  backdrop("hill_country_olive_fig_trees"),
  put("lion_fierce", 254, 188, 92, { flip: true, asleep: true, still: true }),
  paint(comb(262, 152, 1.15)),
  put("grass", 312, 194, 44),
  put("grass", 208, 197, 34),
  strong(112),
  ...bees(HONEY, [266, 136]),
];

// --- Foxes in the grain (15:4-5).
const FOXES = 11;
const foxes = () => [
  backdrop("hills_dusk"),
  ...[[64, 5.2], [132, 4.2], [204, 3.2], [286, 2.2]].map(([x, start]) => together([paint(flames(x, 172, 0.5), { loop: "flicker" })], { around: [x, 172], at: timeline(FOXES)([0, start, start + 2, FOXES], (t) => [0, 0, t <= start ? 0 : 1, t <= start ? 0.3 : 1]) })),
  ...[[0.2, 150], [1.1, 158], [2, 152], [2.8, 160]].map(([start, y], i) =>
    walking(FOXES, [paint(`<path d="M-62 ${y + 6} q -10 -4 -15 -10" stroke="#7a4c28" stroke-width="2.4" fill="none"/>`), paint(flames(-78, y - 2, 0.2), { loop: "flicker" }), put("fox", -40, y + 28, 50, { still: true })], [[start, -40, y + 28], [start + 6.4, 420, y + 28]], { step: 0.44, hop: 11, held: [90 + i * 88, 0] })),
  paint(grain(158)), paint(`<g transform="translate(7 0)">${grain(172)}</g>`),
];

// --- Ropes round his chest and arms that snap at `when` and fly apart (15:13-14, 16:8-12).
const ropes = (seconds, x, y, size, when) => {
  const px = (a) => x + (a - 0.5) * size;
  const py = (b) => y + (b - 1) * size;
  const move = timeline(seconds);
  return [0.46, 0.54, 0.62, 0.7].flatMap((b, i) =>
    [-1, 1].map((side) => {
      const [x0, x1, y0] = [px(0.545), px(0.545 + side * (0.17 - i * 0.012)), py(b)];
      const line = `M${x0} ${y0 + 5} Q ${(x0 + x1) / 2} ${y0 + 6} ${x1} ${y0 - 2 + i}`;
      const svg = `<path d="${line}" stroke="${INK}" stroke-width="5.4" stroke-linecap="round" fill="none"/><path d="${line}" stroke="#d8b47a" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="${line}" stroke="#a87c42" stroke-width="3.4" stroke-dasharray="1.2 3.2" fill="none"/>`;
      const falls = 0.75 + i * 0.05;
      const down = y - y0 - 9 + i * 2;
      return paint(svg, { shade: false, pace: "linear", around: [(x0 + x1) / 2, y0 + 3], at: move([0, ...fromTo(when - 1.4, when, 12), ...fromTo(when + 0.02, when + falls, 12), seconds], (t) => {
        if (t < when - 1.4) return [0, 0, 1];
        if (t <= when) return [0.9 * Math.sin(t * 40), 0, 1, 1 + 0.04 * clamp((t - when + 1.4) / 1.4)];
        const s = clamp((t - when) / falls);
        return [side * (26 + i * 9) * s, -34 * 4 * s * (1 - s) * (1 - i * 0.18) + down * s * s, 1, 1, side * (150 - i * 40) * s];
      }) });
    }),
  );
};
const ROPES = 10;
const [ROPED_AT, SNAP] = [[196, 190, 126], 4.4];
const snaps = (seconds) => {
  const [x, y, size] = ROPED_AT;
  // He strains against them, and then he is free.
  return [
    together([strong(x, size, { y, loop: "" })], { pace: "linear", around: [x, y], at: timeline(seconds)([0, ...fromTo(SNAP - 1.4, SNAP, 24), SNAP + 0.3, seconds], (t) => [t > SNAP - 1.4 && t < SNAP ? 0.9 * Math.sin(t * 40) : 0, 0, 1, t >= SNAP - 0.05 && t < SNAP + 0.2 ? 1.04 : 1]) }),
    ...ropes(seconds, x, y, size, SNAP),
  ];
};

// --- The jawbone, and the enemies who run (15:15).
const BATTLE = 10;
const battle = () => {
  const runs = [["soldier_standing", 236, 0.9], ["roman_tomb_guard_a_alert", 292, 0.6], ["soldier_standing", 336, 0.3]];
  return [
    backdrop("wilderness_desert_road"),
    strong(92, 126),
    // The jawbone in his hand.
    paint(`<g transform="translate(124 103) rotate(-28)"><path d="M0 0 C 8 -6, 22 -8, 32 -16 C 37 -17, 38 -11, 34 -7 C 26 0, 14 6, 2 7 Z" fill="#f4ead2" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 -4 l 1.4 -4 l 2.4 3 l 1.6 -4 l 2.4 3 l 1.8 -4 l 2.2 3" fill="#fffaf0" stroke="${INK}" stroke-width="1"/></g>`),
    ...runs.map(([name, x, start], i) => walking(BATTLE, [put(name, x, 190 + i, 98)], [[start, x, 190 + i], [start + 4.6, x + 190, 190 + i]], { step: 0.3, hop: 5, held: [0, 0] })),
    ...runs.flatMap(([, x, start]) => [0, 1, 2, 3].map((n) => puff(BATTLE, [[x + n * 40 - 8, 188, 5], [x + n * 40, 185, 7], [x + n * 40 + 8, 188, 5]], [x + n * 40, 188], [-12, -7], 1.7, start + 0.4 + n * 0.95, 1.3))),
  ];
};

// --- Water from the hollow place (15:18-19).
const WATER = 11;
const water = () => {
  const opens = 3.4;
  const [x, y] = [254, 172];
  const pool = shaded(["#bfe9ee", "#6fbfd0", "#3f8fae"], (blue) => `<ellipse cx="${x}" cy="${y + 8}" rx="62" ry="13" fill="#8a7458" stroke="${INK}" stroke-width="2"/><ellipse cx="${x}" cy="${y + 7}" rx="54" ry="9.5" fill="${blue}"/><path d="M${x - 34} ${y + 6} q 8 -3 16 0 M${x + 6} ${y + 10} q 9 -3 18 0" stroke="#e9fbff" stroke-width="1.6" fill="none"/>`);
  return [
    backdrop("wilderness_desert_road"),
    paint(beam(x, 130), { at: shows(20, 34) }),
    together([paint(pool)], { pace: "linear", around: [x, y + 8], at: timeline(WATER)([0, opens, ...fromTo(opens + 0.1, opens + 2.2, 8), WATER], (t) => [0, 0, t <= opens ? 0 : 1, 0.25 + 0.75 * ease((t - opens) / 2.2)]) }),
    ...[0, 1.1, 2.3, 3.7, 5.2].flatMap((more, i) => splash(WATER, [x, y + 4], opens + 0.1 + more, { high: 62 - i * 9, wide: 42, drops: 11 })),
    strong(110, 122),
  ];
};

// --- The gates of Gaza on his shoulders (16:3).
const GATES = 12;
const gates = () => {
  const door = (x) => `<path d="M${x} -74 h34 v74 h-34 Z" fill="#8a5a33" stroke="${INK}" stroke-width="2"/><path d="M${x + 11} -74 v74 M${x + 23} -74 v74" stroke="#5f3a1e" stroke-width="1.5"/><path d="M${x} -58 h34 M${x} -16 h34" stroke="#4b4038" stroke-width="5"/>`;
  const gate = (x, y) => `<g transform="translate(${x} ${y}) rotate(-9)">${door(-35)}${door(1)}<path d="M-42 -82 h7 v88 h-7 Z M35 -82 h7 v88 h-7 Z" fill="#6f4526" stroke="${INK}" stroke-width="2"/><path d="M-46 -42 h92 v8 h-92 Z" fill="#a8703f" stroke="${INK}" stroke-width="1.8"/></g>`;
  const places = [[0.4, 40, 196], [9.6, 262, 132, 0.56], [GATES, 262, 132, 0.56]];
  return [
    backdrop("hills_night"),
    paint(Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 131 + 9) % 352}" cy="${4 + ((i * 29) % 27)}" r="${0.7 + (i % 3) * 0.4}" fill="#fff8dc"/>`).join(""), { loop: "twinkle" }),
    paint(`<path d="M118 200 C 170 176, 206 134, 262 128 C 306 126, 336 140, 366 152 V 204 H 118 Z" fill="#34472f"/><path d="M118 200 C 170 176, 206 134, 262 128 C 306 126, 336 140, 366 152" fill="none" stroke="#4b6240" stroke-width="3"/>`),
    walking(GATES, [paint(gate(40, 138)), strong(40, 118, { y: 196, loop: "" })], places, { step: 0.6, hop: 3 }),
  ];
};

// --- His hair is cut (16:19-20): locks of it lie on the floor.
const HAIR = 10;
const lock = (x, y, turn) => `<path transform="translate(${x} ${y}) rotate(${turn})" d="M0 0 C 8 -9, 16 5, 25 -3 C 20 7, 9 8, 0 0 Z" fill="#4a2c1c" stroke="#2f1a10" stroke-width="1.2"/>`;
const haircut = () => [
  backdrop("home_night"),
  someone("delilah", 92, { size: 116 }),
  ...[[178, 186, 10, 0], [236, 190, -24, 0.7], [150, 188, 24, 1.3], [272, 186, 170, 1.9], [204, 194, 5, 2.5]].map(([x, y, turn, start]) =>
    paint(lock(x, y, turn), { ...air, pace: "linear", around: [x + 12, y], at: timeline(HAIR)([0, ...fromTo(start + 0.3, start + 2.3, 12), HAIR], (t) => { const s = clamp((t - start - 0.3) / 2); return [9 * Math.sin(s * 8) * (1 - s), -96 * (1 - s), t < start + 0.3 ? 0 : 1, 1, 60 * Math.sin(s * 6) * (1 - s)]; }) })),
  someone("samson_weak", 212, { size: 118 }),
];

// --- Grinding grain in the prison (16:21-22): the upper stone goes round, and he with it.
const GRIND = 10;
const grinding = () => {
  const [x, y] = [214, 178];
  const push = (t) => 13 * Math.sin((t * 2 * Math.PI) / 5);
  const swings = (parts, share) => together(parts, { pace: "linear", around: [x, y], held: [0, 0], at: timeline(GRIND)(fromTo(0, GRIND, 60), (t) => [push(t) * share, 0]) });
  const stone = (cy, rx, h, light, dark) => `<path d="M${x - rx} ${cy} v${h} a ${rx} ${rx * 0.24} 0 0 0 ${rx * 2} 0 v${-h} Z" fill="${dark}" stroke="${INK}" stroke-width="2"/><ellipse cx="${x}" cy="${cy}" rx="${rx}" ry="${rx * 0.24}" fill="${light}" stroke="${INK}" stroke-width="2"/>`;
  return [
    backdrop("lions_den"),
    paint(shadow(0.36)),
    paint(stone(y - 6, 48, 16, "#b7aa98", "#8f8272") + stone(y - 22, 36, 14, "#cbbfad", "#9d907f") + `<ellipse cx="${x}" cy="${y - 22}" rx="8" ry="2.4" fill="#5d5146"/>`),
    swings([paint([-22, 6, 24].map((a) => `<path d="M${x + a} ${y - 24} q 3 -3 7 0" stroke="#7d7062" stroke-width="1.6" fill="none"/>`).join(""))], 0.9),
    put("grain_basket", 306, 194, 58),
    swings([paint(`<path d="M128 142 L ${x - 14} ${y - 28}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M128 142 L ${x - 14} ${y - 28}" stroke="#a8703f" stroke-width="5" stroke-linecap="round"/>`), someone("samson_blind", 112, { size: 116, loop: "" })], 1),
  ];
};

// --- He pushes the pillars, and the temple falls (16:29-30).
const PUSH = 10;
const pushes = () => {
  const gives = 3.2;
  const chip = (x, size, start) => paint(`<path d="M${x} -20 l ${size} ${-size * 0.5} l ${size * 0.8} ${size * 0.7} l ${-size * 0.5} ${size} l ${-size} ${-size * 0.2} Z" fill="#d9b483" stroke="${INK}" stroke-width="1.6"/>`, { ...air, pace: "linear", around: [x + size * 0.5, -20], held: [0, 0, 0], at: timeline(PUSH)([0, ...fromTo(start, start + 1.1, 12), PUSH], (t) => { const s = clamp((t - start) / 1.1); return [0, 208 * s * s, t < start ? 0 : 1, 1, 170 * s]; }) });
  return [
    together([backdrop("samson_pillars")], shaking(PUSH, gives, 4)),
    ...[[42, 15, 0.2], [300, 17, 0.5], [92, 10, 0.9], [262, 12, 1.3], [20, 20, 1.7], [326, 13, 2.1], [70, 14, 2.6]].flatMap(([x, size, more]) => [
      chip(x, size, gives + more),
      puff(PUSH, [[x - 6, 192, 7], [x + 4, 188, 9], [x + 14, 192, 7]], [x + 4, 192], [0, -12], 1.9, gives + more + 1.05, 1.9),
    ]),
  ];
};

export const samsonStory = (chapter) => {
  const page = (book, from, words, seconds, parts) => ({ from: { [`JDG.${book}`]: from }, words, seconds, parts });
  return storybook(chapter, "samson", "An angel promises a baby boy who will be set apart for God. Samson grows up, and God makes him very strong. His enemies trick him and cut his hair, and his strength is gone. He prays, and God makes him strong once more.", [
    page(13, 2, "Manoah and his wife have no children. The angel of the LORD comes to her and says she will have a son!", 11, [
      backdrop("hill_country_olive_fig_trees"), paint(beam(250, 170), { at: shows(5, 25) }), put("angel_standing", 250, 180, 112, { ...air, flip: true, at: { "0-6": [0, -8, 0], "26-100": [0, 0, 1] } }), someone("young_woman_standing_gold", 120, { size: 110 }),
    ]),
    page(13, 5, "Her boy will be set apart for God. His hair must never be cut. She runs to tell Manoah!", 10, [
      backdrop("flat_roof_home"), someone("man_blue", 244, { size: 108, flip: true }), walking(10, [put("young_woman_joyful_gold", -30, 190, 106)], [[0.3, -30, 190], [3.6, 156, 190]], { step: 0.36, held: [186, 0] }),
    ]),
    page(13, 19, "The angel comes back. Manoah gives an offering on a rock. The flame goes up to the sky, and the angel goes up in it!", OFFERING, offering()),
    page(13, 24, "Baby Samson is born. He grows up, and the LORD blesses him.", 9, [backdrop("home_room"), someone("man_blue", 92, { size: 108 }), someone("young_woman_joyful_gold", 268, { size: 108, flip: true }), put("baby_in_basket", 180, 198, 78, { loop: "sway" })]),
    page(14, 5, "One day, on the way to Timnah, a young lion comes roaring at Samson!", LION, lionRoars()),
    page(14, 6, "The Spirit of the LORD comes on Samson, and he is stronger than the lion. He has nothing in his hands!", FIGHT, lionBeaten()),
    page(14, 8, "Later he goes back to look at the dead lion. Bees have made honey in it! He eats some and shares it with his parents.", HONEY, honey()),
    page(14, 12, "At his wedding feast he tells a riddle: “Out of the eater came something to eat, and out of the strong came something sweet.”", 11, [
      backdrop("home_room_2"), ...[["young_man_standing_blue", 70], ["samson_strong", 150], ["young_woman_standing_plum", 228], ["youth_rust", 298]].map(([name, x]) => someone(name, x, { size: name === "samson_strong" ? 116 : 104, y: 178, shade: false })), put("feast_table", 180, 207, 270, air),
    ]),
    page(14, 16, "No one can guess it. His wife cries until he tells her the answer. Then she tells the others, and Samson is very angry.", 10, [backdrop("home_room_2"), someone("young_woman_crying_plum", 118, { size: 110 }), strong(238, 122, { flip: true })]),
    page(15, 4, "Samson ties torches to the tails of foxes. They run through the fields of his enemies, and the grain burns.", FOXES, foxes()),
    page(15, 14, "Men tie Samson up with two new ropes. But the Spirit of the LORD comes on him, and the ropes break!", ROPES, [
      backdrop("wilderness_desert_road"), someone("man_green_sad", 70, { size: 102 }), someone("soldier_standing", 312, { size: 104, flip: true }), ...snaps(ROPES),
    ]),
    page(15, 15, "With only the jawbone of a donkey, Samson beats a thousand men.", BATTLE, battle()),
    page(15, 18, "Now Samson is very thirsty. He calls to the LORD, and God opens the ground. Water comes out, and he is strong again.", WATER, water()),
    page(16, 3, "In the middle of the night, Samson pulls up the gates of the city of Gaza. He carries them to the top of a hill!", GATES, gates()),
    page(16, 4, "Samson loves a woman named Delilah. His enemies promise her silver if she finds out why he is so strong.", 10, [backdrop("home_room_2"), someone("delilah", 112, { size: 114 }), someone("king_red", 218, { size: 118, flip: true }), someone("soldier_standing", 306, { size: 106, flip: true })]),
    page(16, 9, "She ties him up while men hide in her room. “Samson, the Philistines are here!” she calls. He snaps the ropes like thread!", ROPES, [backdrop("home_room_2"), someone("delilah", 78, { size: 114 }), ...snaps(ROPES)]),
    page(16, 16, "Delilah asks him again, day after day. At last he tells her: his hair has never been cut, because he belongs to God.", 10, [backdrop("home_room_2"), someone("delilah", 112, { size: 114 }), strong(246, 122, { flip: true })]),
    page(16, 19, "While Samson sleeps, his hair is cut. When he wakes up, his strength is gone. The LORD has left him.", HAIR, haircut()),
    page(16, 21, "Now Samson cannot see. His enemies make him grind grain in the prison. But his hair begins to grow again.", GRIND, grinding()),
    page(16, 25, "The Philistines bring Samson to their temple to laugh at him. A servant leads him by the hand to the pillars.", 11, [
      backdrop("stone_hall"), someone("king_red", 262, { size: 106, flip: true }), someone("young_man_joyful_rust", 324, { size: 98, flip: true }),
      walking(11, [put("samson_blind", -76, 192, 116), put("youth_rust", -26, 194, 92)], [[0.3, -76, 192], [7, 76, 192]], { step: 0.75, held: [152, 0] }),
    ]),
    page(16, 28, "Samson prays, “O Lord GOD, please remember me. Strengthen me, O God, just once more.”", 11, [backdrop("stone_hall"), paint(beam(180, 110), { at: shows(20, 45) }), someone("samson_praying", 180, { size: 118 })]),
    page(16, 29, "He pushes the two great pillars with all his might, and the temple falls.", PUSH, pushes()),
    page(16, 31, "Samson has died, and so have his enemies. His family comes and takes him home to be buried.", 9, [backdrop("samson_temple_ruins", { hush: true })]),
  ]);
};
