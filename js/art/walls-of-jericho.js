// The walls of Jericho (Joshua 6): once around the city each day for six days, seven times on the seventh,
// a long blast of the rams' horns, a great shout, and the wall falls down where it stands.
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, shaking, timeline, walking } from "./real-motion.js";
import { army, beam, crowd, shaded, shine, starlight, tent } from "./scenery.js";

const air = { shade: false };
const LEFT = { flip: true };
const jericho = (...parts) => [backdrop("ancient_fortress_gate"), ...parts];

// A ram's horn at a priest's lips. (x, y) and size are the priest's own.
const horn = (x, y, size) => shaded(["#f3e2ba", "#d9b780", "#a97a45"], (bone) => `<g transform="translate(${x + size * 0.1} ${y - size * 0.675}) scale(${size / 136}) rotate(-24)"><path d="M-2 -1 C 5 9, 20 11, 29 -14 L 43 -10 C 35 19, 9 23, -3 4 Z" fill="${bone}" stroke="#5b3a1e" stroke-width="2" stroke-linejoin="round"/><path d="M8 9 l 4 7 M16 8 l 5 8 M23 2 l 9 5" stroke="#8a5f33" stroke-width="1.2" fill="none"/><ellipse cx="36" cy="-12" rx="7.4" ry="2.8" transform="rotate(16 36 -12)" fill="#5b3a1e"/></g>`);
const priest = (x, y, size, options) => [put("priest_marching", x, y, size, options), paint(horn(x, y, size))];
// The sound, going out from a horn again and again.
const sound = (seconds, x, y, start, times = 5) =>
  [0, 1, 2].map((ring) => {
    const r = 7 + ring * 7;
    const beats = Array.from({ length: times }, (_, i) => start + ring * 0.22 + i * 1.5);
    return paint(`<path d="M${x - r * 0.5} ${y - r * 0.9} A ${r} ${r} 0 0 1 ${x + r} ${y - r * 0.1}" fill="none" stroke="#fff7d8" stroke-width="2.4" stroke-linecap="round"/>`, {
      held: [0, 0, 1],
      at: timeline(seconds)([0, ...beats.flatMap((t) => [t, t + 0.35, t + 0.95]), seconds], (t) => [0, 0, beats.some((beat) => Math.abs(t - beat - 0.35) < 0.01) ? 1 : 0]),
    });
  });

// "Praise Him with the sound of the horn; praise Him with the harp and lyre." (Psalm 150:3)
export const PRAISE = 11;
export const hornAndHarp = () => [
  backdrop("green_pasture"),
  ...priest(92, 194, 112, { loop: "" }),
  ...sound(PRAISE, 134, 112, 1),
  put("harp", 196, 194, 62, { loop: "" }),
  someone("david", 268, { size: 112, ...LEFT }),
];

// The people in a line: soldiers first, then the priests with their horns, the ark, and the rest behind.
const LINE = [
  ["joshua_armored_neutral", 0, 1],
  ["israel_soldier", -32, 0.94],
  ["israel_soldier", -62, 0.94],
  ...Array.from({ length: 7 }, (_, i) => ["priest", -98 - i * 27, 0.92]),
  ["ark", -318, 1.42],
  ["man_blue", -380, 0.98],
  ["youth_rust", -412, 0.9],
];
const march = (seconds, [from, to], y, size, { quiet, stop = 0.92 } = {}) =>
  LINE.map(([who, behind, tall], i) => {
    const [x, s] = [from + (behind * size) / 78, size * tall];
    const low = y + (i % 2) * 2;
    const parts = who === "priest" ? (quiet ? [put("priest_marching", x, low, s)] : priest(x, low, s)) : [put(who === "ark" ? "priests_carry_ark" : who, x, low, s)];
    return walking(seconds, parts, [[0.3, x, low], [seconds * stop, x + to - from, low]], { step: quiet ? 0.7 : 0.48 + (i % 3) * 0.03, hop: quiet ? 1.6 : 2.6, held: [(to - from) * 0.9, 0] });
  });

// One small picture for each day, or each time around.
const count = (seconds, n, draw, start, gap) =>
  Array.from({ length: n }, (_, i) => {
    const [x, y, when] = [180 + (i - (n - 1) / 2) * 25, 18, start + i * gap];
    return paint(draw(x, y), { around: [x, y], at: timeline(seconds)([0, when, when + 0.25, when + 0.5, seconds], (t) => (t <= when ? [0, 0, 0, 0.4] : [0, 0, 1, t < when + 0.4 ? 1.25 : 1])) });
  });
const day = (x, y) => `<g stroke="#b9781f" stroke-width="1.4" stroke-linecap="round"><path d="M${x} ${y - 11} v 22 M${x - 11} ${y} h 22 M${x - 7.8} ${y - 7.8} l 15.6 15.6 M${x + 7.8} ${y - 7.8} l -15.6 15.6"/><circle cx="${x}" cy="${y}" r="6.6" fill="#ffd45a"/></g>`;
const round = (x, y) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="${x}" cy="${y}" r="9.6" fill="#fff3cf" stroke="#8a5f33" stroke-width="1.4"/><path d="M${x + 4.6} ${y - 2.6} A 5.4 5.4 0 1 0 ${x + 5} ${y + 2}" stroke="#a8432a" stroke-width="2"/><path d="M${x + 5.6} ${y - 6} v 4 h -4" stroke="#a8432a" stroke-width="1.8"/></g>`;

// Seven priests, one after another.
const SEVEN = 11;
const seven = () => [
  backdrop("wilderness_desert_road"),
  ...Array.from({ length: 7 }, (_, i) => {
    const [x, y] = [334 - i * 46, 190 + (i % 2) * 5];
    return walking(SEVEN, priest(x - 340, y, 96), [[0.3, x - 340, y], [6.6 + i * 0.1, x, y]], { step: 0.48 + (i % 3) * 0.03, held: [340, 0] });
  }),
];

const BLAST = 12;
const longBlast = () => jericho(
  paint(army(180, 152, 330)),
  ...[[52, 192, 118], [140, 196, 118], [228, 192, 118]].flatMap(([x, y, size], i) => [...priest(x, y, size), ...sound(BLAST, x + size * 0.46, y - size * 0.8, 0.8 + i * 0.3)]),
  put("joshua_armored_battle_ready", 314, 194, 104, { ...LEFT, loop: "breathe" }),
);

// The wall falls. Each piece: its picture, where it stands, how far down it goes, and which way it leans.
const FALL = 14;
const PIECES = [
  [1, 28.3, 65.5, 60.7, 45.7, 34, -4, 4.4],
  [2, 86.3, 38.5, 93, 78.3, 58, 5, 3.9],
  [3, 172, 18.4, 63.7, 99.7, 80, -6, 3.2],
  [4, 222.7, 28, 74.3, 90.5, 70, 4, 3.6],
  [5, 291, 11.5, 69, 106.6, 84, 7, 4.2],
];
const RUMBLE = 2;
const crumbles = ([n, x, y, w, h, down, lean, start]) =>
  paint(`<image href="img/kids/jericho_wall_${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`, {
    pace: "linear",
    around: [x + w / 2, y + h],
    at: timeline(FALL)([0, ...fromTo(RUMBLE, start, 14), ...fromTo(start + 0.1, start + 1.7, 16), FALL], (t) => {
      if (t <= RUMBLE) return [0, 0, 1, 1, 0];
      if (t <= start) return [1.1 * Math.sin(t * 31), 0, 1, 1, 0.5 * Math.sin(t * 23)];
      const s = Math.min(1, (t - start) / 1.7);
      return [0, down * s * s, 1, 1, lean * s ** 1.5];
    }),
  });
// Dust, rolling up soft and thick from where each piece lands, then thinning away.
const dust = ([, x, , w, , , , start]) =>
  [0, 1].map((i) => {
    const px = x + w * (0.25 + i * 0.5);
    const late = start + 0.35 + i * 0.3;
    return paint(shine(px - w * 0.14, 113, 32, "#d8b47c", 0.95) + shine(px + w * 0.14, 119, 38, "#e9cf9f", 0.95), {
      around: [px, 122],
      at: timeline(FALL)([0, late, late + 0.6, late + 1.8, late + 3.4, late + 5.2, FALL], (t) => {
        const s = Math.max(0, t - late);
        return [(i ? 1 : -1) * Math.min(s, 4) * 2.4, -Math.min(s, 5) * 7, s === 0 || s > 5 ? 0 : s < 2 ? 1 : (5.2 - s) / 3.4, 0.5 + Math.min(s, 5) * 0.42];
      }),
    });
  });
// The heaps of broken blocks where the wall stood.
const BLOCKS = [[0, 0, 17, 10, -4], [15, 1, 14, 9, 9], [-15, 1, 13, 9, -12], [7, -8, 15, 9, 14], [-8, -8, 14, 8, -18], [27, 3, 10, 7, 24], [-27, 3, 10, 7, -8], [0, -15, 12, 8, 32]];
const heap = (x, y, size) =>
  shaded(["#f6dca6", "#e2b877", "#b98548"], (stone) => `<g transform="translate(${x} ${y}) scale(${size})" stroke="#7d5630" stroke-width="1.1" stroke-linejoin="round">${[...BLOCKS].reverse().map(([bx, by, w, h, turn]) => `<rect x="${bx - w / 2}" y="${by - h}" width="${w}" height="${h}" rx="1.6" transform="rotate(${turn} ${bx} ${by - h / 2})" fill="${stone}"/>`).join("")}</g>`);
const HEAPS = [[62, 120, 0.72], [104, 122, 0.9], [146, 121, 0.95], [190, 123, 1.15], [238, 122, 1], [284, 123, 1.2], [332, 122, 1.15]];
const heaps = () => [paint(HEAPS.map((spot) => heap(...spot)).join(""))];
// They rise into sight in three groups, a moment apart.
const rubble = () => [0, 1, 2].map((turn) => paint(HEAPS.filter((_, i) => i % 3 === turn).map((spot) => heap(...spot)).join(""), { at: timeline(FALL)([0, 5 + turn * 0.25, 5.7 + turn * 0.25, FALL], (t) => (t > 5.6 ? [0, 0, 1] : [0, 12, 0])) }));
const watchers = [["joshua_armored_battle_ready", 54, 192, 88], ["old_man_joyful", 116, 194, 80], ["young_woman_joyful_gold", 246, 193, 80, LEFT], ["girl_joyful", 290, 194, 62, LEFT], ["man_green", 332, 193, 82, LEFT]];
const wallsFall = () => [
  together([
    backdrop("wilderness_desert_road"),
    ...PIECES.map(crumbles),
    backdrop("jericho_front"),
    ...rubble(),
    ...PIECES.flatMap(dust),
    ...watchers.map(([name, x, y, size, options]) => put(name, x, y, size, { loop: "breathe", still: true, ...options })),
  ], shaking(FALL, 4.4, 3.2)),
];
const ruins = (...parts) => [
  backdrop("wilderness_desert_road"),
  paint(PIECES.map(([n, x, y, w, h, down, lean]) => `<image href="img/kids/jericho_wall_${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" transform="translate(0 ${down}) rotate(${lean} ${x + w / 2} ${y + h})"/>`).join("")),
  backdrop("jericho_front"),
  ...heaps(),
  ...parts,
];

const IN = 11;
const charge = () => ruins(
  ...[["joshua_armored_battle_ready", 40, 194, 104, 220, 150], ["man_green", -20, 197, 98, 164, 156], ["man_blue", -70, 194, 96, 116, 152], ["youth_rust", -112, 198, 86, 74, 160]].map(([name, x, y, size, tx, ty], i) =>
    walking(IN, [put(name, x, y, size)], [[0.3 + i * 0.25, x, y, 1], [6.4 + i * 0.25, tx, ty, 0.62]], { step: 0.34 + i * 0.02, hop: 4, held: [tx - x, ty - y, 1, 0.62] }),
  ),
);

const OUT = 12;
const rahab = () => ruins(
  ...[["spy_blue", 96, 150, 60, 84, 194], ["rahab_joyful", 126, 146, 58, 152, 192], ["old_man_joyful", 150, 144, 56, 208, 196], ["old_woman_standing", 172, 144, 54, 258, 192], ["man_green", 196, 142, 56, 316, 194]].map(([name, x, y, size, tx, ty], i) =>
    walking(OUT, [put(name, x, y, size)], [[0.4 + i * 0.3, x, y, 1], [6.2 + i * 0.3, tx, ty, 1.82]], { step: 0.44 + i * 0.03, held: [tx - x, ty - y, 1, 1.82] }),
  ),
);

export const wallsOfJericho = (chapter) =>
  storybook(chapter, "jericho", "Joshua and the people march around the strong walls of Jericho with the ark of the covenant. On the seventh day they shout, and the walls fall down.", [
    { from: 1, words: "The gates of Jericho are shut up tight because of God’s people. No one goes out, and no one comes in.", seconds: 10, parts: jericho(put("joshua_armored_neutral", 92, 194, 112, { loop: "breathe" })) },
    { from: 2, words: "The LORD tells Joshua that He is giving him the city. “March around the city with all the men of war, circling the city one time. Do this for six days.”", seconds: 12, parts: [backdrop("desert_road_dawn"), paint(beam(180, 180)), paint(shine(180, 40, 110, "#fff3c4", 0.7), { loop: "glow" }), someone("joshua_armored_prayer", 180, { size: 122 })] },
    { from: 4, words: "Seven priests will walk in front of the ark with seven rams’ horns. Can you count them?", seconds: SEVEN, parts: seven() },
    { from: 5, words: "On the seventh day there will be a long blast of the horn. Then everyone must give a mighty shout, and the wall will fall down!", seconds: 11, parts: [backdrop("wilderness_desert_road"), paint(crowd(190, 154, 340)), put("joshua_armored_neutral", 72, 192, 118, { loop: "breathe" }), someone("man_green", 178, { size: 108, ...LEFT }), someone("young_woman_standing_gold", 236, { size: 104, ...LEFT }), someone("boy_standing", 284, { size: 80, ...LEFT }), someone("man_blue", 328, { size: 106, ...LEFT })] },
    { from: 8, words: "Off they go! The soldiers walk first. The priests blow their horns, and the ark of the LORD comes behind them.", seconds: 14, parts: jericho(...march(14, [30, 470], 192, 80)) },
    { from: 10, words: "But no one may say a word. Joshua tells them, “Do not let one word come out of your mouth until the day I tell you to shout.” Shhh!", seconds: 12, parts: jericho(paint(crowd(180, 152, 330)), put("joshua_armored_neutral", 62, 194, 114, { loop: "breathe" }), ...["man_green", "young_woman_standing_rust", "girl_standing", "man_blue"].map((name, i) => someone(name, 168 + i * 50, { size: name.startsWith("girl") ? 80 : 104, ...LEFT }))) },
    { from: 11, words: "They go around the city one time. Then they go back to their camp and sleep.", seconds: 10, parts: [backdrop("desert_night"), paint(starlight(28, 76), { loop: "glow" }), paint(tent(64, 134, 0.62, true)), paint(tent(300, 136, 0.66, true)), paint(tent(182, 130, 0.46, true)), paint(tent(112, 168, 0.98, true)), paint(tent(272, 172, 1.05, true)), paint(shine(188, 180, 60, "#ffb454", 0.5), { loop: "flicker" }), put("campfire", 188, 196, 46, air)] },
    { from: 14, words: "The next day they do it again. One, two, three, four, five, six! They go around once each day for six days.", seconds: 13, parts: jericho(...march(13, [60, 350], 180, 62), ...count(13, 6, day, 0.8, 1.8)) },
    { from: 15, words: "On the seventh day they get up at dawn. This time they go around the city seven times!", seconds: 14, parts: jericho(paint(`<rect width="360" height="200" fill="#e8743a" opacity=".3"/>`, { at: { "0-10": [0, 0, 1], "60-100": [0, 0, 0] } }), ...march(14, [60, 350], 180, 62), ...count(14, 7, round, 0.8, 1.6)) },
    { from: 16, words: "The priests blow a long blast on the horns. “Shout!” says Joshua. “For the LORD has given you the city!”", seconds: BLAST, parts: longBlast() },
    { from: 20, words: "All the people give a great shout. And the wall falls down!", seconds: FALL, parts: wallsFall() },
    { from: 20, words: "The big, strong wall is gone. Everyone goes straight into the city, just as the LORD said.", seconds: IN, parts: charge() },
    { from: 22, words: "Joshua remembers the promise to Rahab. The two spies bring her out, with her father and mother and all her family. They are safe!", seconds: OUT, parts: rahab() },
    { from: 25, words: "Rahab helped God’s people, and now she lives with them.", seconds: 10, parts: [backdrop("hills_dusk"), paint(tent(296, 158, 1.05)), someone("rahab_joyful", 148, { size: 120 }), someone("girl_joyful", 216, { size: 86, ...LEFT }), someone("old_woman_standing", 78, { size: 106 })] },
    { from: 27, words: "The LORD is with Joshua, and people all through the land hear about it.", seconds: 10, parts: [backdrop("desert_road_dawn"), paint(beam(180, 180)), paint(crowd(180, 156, 350, "glad")), put("joshua_armored_neutral", 180, 194, 136, { loop: "breathe" })] },
  ]);
