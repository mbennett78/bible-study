// Four friends bring a man who cannot walk to Jesus, down through the roof (Mark 2:1-12).
import { backdrop, changes, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, timeline, walking } from "./real-motion.js";
import { shaded, shine } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false };
const inside = (...parts) => [backdrop("home_room"), ...parts];
const outside = (...parts) => [backdrop("flat_roof_home"), ...parts];
const crowd = [["man_green", 52, 104], ["young_woman_standing_gold", 100, 98], ["elder_red", 150, 104], ["man_blue", 202, 102]];

const NEWS = 11;
const theyCome = () => outside(
  ...[["young_man_standing", 60, 98], ["young_woman_joyful_gold", 112, 100], ["man_green", 166, 106], ["girl_joyful", 214, 78], ["old_man_joyful", 262, 104], ["man_blue", 316, 104]].map(([name, x, size], i) =>
    walking(NEWS, [put(name, x + 300, 190 + (i % 2) * 4, size, LEFT)], [[0.3, x + 300, 190], [4.6 + i * 0.5, x, 190]], { step: 0.36 + (i % 3) * 0.04, held: [-300, 0] }),
  ),
);

// The man on his mat, held up by a pole on each side; one friend at each corner.
const carried = (x, y) => [
  put("man_green_sad", x - 62, y - 8, 104, { loop: "" }),
  put("man_blue_sad", x + 62, y - 8, 104, { loop: "", ...LEFT }),
  paint(`<path d="M${x - 74} ${y - 44} H ${x + 74}" stroke="#5b3a1e" stroke-width="5.4" stroke-linecap="round"/><path d="M${x - 74} ${y - 44.6} H ${x + 74}" stroke="#a8743f" stroke-width="3" stroke-linecap="round"/>`),
  put("sick_man_lying_on_mat", x, y - 38, 84, { ...air, loop: "" }),
  paint(`<path d="M${x - 86} ${y - 34} H ${x + 86}" stroke="#5b3a1e" stroke-width="6" stroke-linecap="round"/><path d="M${x - 86} ${y - 34.7} H ${x + 86}" stroke="#b98048" stroke-width="3.4" stroke-linecap="round"/>`),
  put("young_man_troubled_gold", x - 92, y + 4, 104, { loop: "" }),
  put("youth_rust_sad", x + 92, y + 4, 104, { loop: "", ...LEFT }),
];
const CARRY = 12;
const fourFriends = () => [
  backdrop("ancient_city_street"),
  walking(CARRY, carried(-130, 188), [[0.3, -130, 188], [7.4, 184, 188]], { step: 0.62, hop: 1.8, held: [314, 0] }),
];
const noWayIn = () => outside(...crowd.map(([name, x, size]) => someone(name, x, { size, y: 176 })), together(carried(272, 192)));

// On top of the flat roof: clay and branches come away, and the hole grows.
const DIG = 13;
const digs = [1, 2, 3, 4, 5, 6, 7];
const clod = (x, y, s) => shaded(["#e6c48c", "#c2935a", "#8a6036"], (clay) => `<path d="M${x - 7 * s} ${y + 2 * s} L ${x - 5 * s} ${y - 4 * s} L ${x + 1 * s} ${y - 6 * s} L ${x + 7 * s} ${y - 2 * s} L ${x + 6 * s} ${y + 4 * s} L ${x - 2 * s} ${y + 5 * s} Z" fill="${clay}" stroke="#5e3f22" stroke-width="1.2" stroke-linejoin="round"/>`);
const thrown = (seconds, x, y, far, start, s = 1) =>
  paint(clod(x, y, s), {
    pace: "linear",
    around: [x, y],
    held: [far, 6, 1],
    at: timeline(seconds)([0, start, ...fromTo(start + 0.02, start + 0.75, 8), seconds], (t) => {
      const p = Math.max(0, Math.min(1, (t - start) / 0.75));
      return [far * p, 6 * p - 130 * p * (1 - p), t <= start ? 0 : 1, 1, far * 4 * p];
    }),
  });
const dust = (x, side, start) =>
  paint(shine(x, 144, 15, "#ecd3a2", 0.95), {
    around: [x, 144],
    held: [0, 0, 0],
    at: timeline(DIG)([0, start, start + 0.3, start + 0.8, start + 1.5, DIG], (t) => {
      const s = Math.max(0, t - start);
      return [side * s * 8, -s * 10, s === 0 || s > 1.4 ? 0 : s < 0.4 ? 1 : 0.6, 0.6 + Math.min(s, 1.5) * 0.9];
    }),
  });
const bends = (mine, lean) => ({ loop: "", at: timeline(DIG)([0, ...digs.filter((_, i) => i % 2 === mine).flatMap((d) => [d - 0.35, d, d + 0.35]), DIG], (t) => (digs.some((d) => Math.abs(t - d) < 0.01) ? [0, 2, 1, 1, lean] : [0, 0, 1, 1, 0])) });
const HOLE = `M118 150 L 128 138 L 150 133 L 176 135 L 204 131 L 228 137 L 243 149 L 232 160 L 206 165 L 180 162 L 152 166 L 130 160 Z`;
const openRoof = () => [
  backdrop("hill_country_olive_fig_trees"),
  paint(shaded(["#f0d7a4", "#ddb880", "#c0915a"], (clay) => `<path d="M-4 112 H 364 V 204 H -4 Z" fill="${clay}"/><path d="M-4 104 H 364 V 118 H -4 Z" fill="#e9cc96" stroke="#7d5630" stroke-width="1.6"/><path d="M30 104 v14 M84 104 v14 M140 104 v14 M196 104 v14 M250 104 v14 M306 104 v14" stroke="#b98d58" stroke-width="1.2"/><path d="M24 136 l 10 4 M310 176 l 12 -3 M60 186 l 9 3 M286 132 l 8 3 M330 146 l 6 4" stroke="#a87b48" stroke-width="1.6" stroke-linecap="round"/>`)),
  put("man_green_sad", 128, 134, 88, { loop: "breathe" }),
  put("man_blue_sad", 234, 134, 88, { loop: "breathe", ...LEFT }),
  paint(`<path d="${HOLE}" fill="#3a2414" stroke="#8a6036" stroke-width="4" stroke-linejoin="round"/><path d="M134 142 L 228 156 M128 154 L 214 136" stroke="#6b4526" stroke-width="5" stroke-linecap="round"/>`, {
    around: [180, 149],
    at: timeline(DIG)([0, ...digs.flatMap((d) => [d + 0.05, d + 0.3]), DIG], (t) => {
      const n = digs.filter((d) => t > d + 0.1).length;
      return [0, 0, n ? 1 : 0, 0.2 + n * 0.1];
    }),
  }),
  ...digs.flatMap((d, i) => {
    const side = i % 2 ? 1 : -1;
    const x = 180 + side * (14 + i * 7);
    return [thrown(DIG, x, 148, side * (34 + (i % 3) * 14), d, 1 + (i % 3) * 0.25), dust(x, side, d)];
  }),
  put("young_man_troubled_gold", 92, 194, 92, bends(0, 9)),
  put("youth_rust_sad", 272, 195, 92, { ...bends(1, -9), ...LEFT }),
];

// Down he comes. The ropes run out through his friends' hands as the bed goes down, so each one always
// points from its corner of the bed to the hands that hold it.
const LOWER = 13;
const HIGH = 42;
const down = (t) => {
  const s = Math.min(1, Math.max(0, (t - 1) / 7.4));
  // Hand under hand: a little at a time.
  return -HIGH * (1 - s) + (s > 0 && s < 1 ? 1.1 * Math.sin(s * Math.PI * 14) : 0);
};
const beats = [0, 1, ...fromTo(1.1, 8.4, 36), LOWER];
const ROPES = [[153.4, 106, 129.6, 49.5], [163, 74, 165, 51.6], [173.6, 74, 167.6, 51.6], [230, 92, 235.4, 52.4], [247, 107.4, 268.4, 60.4]];
const rope = ([x, y, hx, hy]) => {
  const long = Math.hypot(hx - x, hy - y);
  const [ex, ey] = [x + ((hx - x) / long) * (long + 12), y + ((hy - y) / long) * (long + 12)];
  const aim = (dy) => (Math.atan2(hy - y - dy, hx - x) * 180) / Math.PI;
  return together(
    [paint(`<path d="M${x} ${y} L ${ex} ${ey}" stroke="#6a4420" stroke-width="3.4"/><path d="M${x} ${y} L ${ex} ${ey}" stroke="#d9ab66" stroke-width="2.3"/><path d="M${x} ${y} L ${ex} ${ey}" stroke="#9a6a35" stroke-width="2.3" stroke-dasharray=".7 2.1"/>`, { pace: "linear", around: [x, y], at: timeline(LOWER)(beats, (t) => [0, down(t), y + down(t) > hy + 2 ? 1 : 0, 1, aim(down(t)) - aim(0)]) })],
    { within: [[0, hy], [360, hy], [360, 200], [0, 200]] },
  );
};
const bed = paint(`<image href="img/kids/man_on_bed_ropes.webp" x="144" y="67.76" width="112" height="64.47" preserveAspectRatio="none"/>`, { pace: "linear", at: timeline(LOWER)(beats, (t) => [0, down(t)]) });
const lowered = () => [backdrop("opened_roof"), paint(shine(200, 60, 90, "#fff3c4", 0.35), { loop: "glow" }), ...ROPES.slice(1, 4).map(rope), bed, rope(ROPES[0]), rope(ROPES[4])];

const lying = (x, options) => put("sick_man_lying_on_mat", x, 195, 98, { loop: "", ...options });
const RISE = 11;
const getsUp = () => inside(
  someone("elder_red", 60, { size: 100, y: 178 }),
  someone("young_woman_standing_gold", 116, { size: 96, y: 176 }),
  someone("jesus", 296, { size: 116, ...LEFT }),
  lying(200, { at: timeline(RISE)([0, 3.2, 3.6, RISE], (t) => [0, 0, t > 3.3 ? 0 : 1]), held: [0, 0, 0] }),
  paint(`<path d="M150 188 L 250 188 L 258 196 L 144 196 Z" fill="#d9b36c" stroke="#7d5630" stroke-width="1.6" stroke-linejoin="round"/><path d="M152 192 H 254" stroke="#a87b3e" stroke-width="1.4" stroke-dasharray="4 3"/>`, { at: timeline(RISE)([0, 3.1, 3.4, RISE], (t) => [0, 0, t > 3.2 ? 1 : 0]) }),
  put("sick_man_standing_joyful", 200, 192, 110, {
    ...air,
    around: [200, 192],
    at: timeline(RISE)([0, 3.2, 3.6, 4.6, 5, 5.3, 5.6, RISE], (t) => (t < 3.3 ? [0, 6, 0, 0.88] : t < 4 ? [0, 4, 1, 0.92, -9] : t < 4.8 ? [0, 0, 1, 1.04, 2] : t < 5.2 ? [0, -9, 1, 1] : [0, 0, 1, 1])),
  }),
);

// The mat, rolled up under his arm.
const rolled = (x, y, s) => shaded(["#f0d49a", "#d2a65f", "#94682f"], (straw) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(-14) translate(${-x} ${-y})"><rect x="${x - 25}" y="${y - 6.5}" width="50" height="13" rx="6.5" fill="${straw}" stroke="#6a4420" stroke-width="1.5"/><path d="M${x - 11} ${y - 6.5} v13 M${x + 11} ${y - 6.5} v13" stroke="#8a4a2a" stroke-width="2.4"/><ellipse cx="${x + 22}" cy="${y}" rx="3" ry="5" fill="#b98a47" stroke="#6a4420" stroke-width="1"/></g>`);
const withMat = (x, y, size, options) => [put("sick_man_standing_joyful", x, y, size, { loop: "", ...options }), paint(rolled(x, y - size * 0.34, size / 114))];
const OUT = 12;
const walksOut = () => outside(
  ...[["old_man_joyful", 40, 104], ["young_woman_joyful_gold", 92, 100], ["man_green", 300, 104, LEFT], ["man_blue", 340, 102, LEFT]].map(([name, x, size, options]) => someone(name, x, { size, y: 180, ...options })),
  walking(OUT, withMat(84, 166, 74), [[0.5, 84, 166, 1], [6.2, 204, 194, 1.5]], { step: 0.46, hop: 4, held: [120, 28, 1, 1.5] }),
);

export const roof = (chapter) =>
  storybook(chapter, "roof", "The house is so full that no one else can get in. Four friends open the roof and lower down a man who cannot walk. Jesus forgives his sins and tells him to get up, and the man walks.", [
    { from: 1, words: "Jesus is back in the town of Capernaum. When people hear that He is home, they hurry to see Him.", seconds: NEWS, parts: theyCome() },
    { from: 2, words: "So many people come that the house is full. There is no more room, not even outside the door! Jesus speaks God’s word to them.", seconds: 10, parts: inside(someone("young_man_standing", 112, { size: 94, y: 176 }), someone("elder_red", 304, { size: 96, y: 176, flip: true }), someone("jesus", 208, { size: 112 }), someone("young_woman_standing_gold", 44, { size: 98 }), someone("boy_standing", 150, { size: 76, y: 194 }), someone("man_blue", 325, { size: 100, flip: true }), someone("girl_standing", 266, { size: 74, y: 194, flip: true })) },
    { from: 3, words: "Then four men come, carrying a man who cannot walk.", seconds: CARRY, parts: fourFriends() },
    { from: 4, words: "They want to bring him to Jesus. But they cannot get through the crowd. What can they do?", seconds: 10, parts: noWayIn() },
    { from: 4, words: "They have an idea! They go up on the flat roof, right above Jesus, and make a big opening in it.", seconds: DIG, parts: openRoof() },
    { from: 4, words: "Down, down, down they lower him on his mat, right in front of Jesus!", seconds: LOWER, parts: lowered() },
    { from: 5, words: "Jesus sees how much they believe. “Son, your sins are forgiven,” He tells the man.", seconds: 10, parts: inside(someone("jesus", 104, { size: 118 }), lying(206, LEFT), someone("elder_red", 312, { size: 104, y: 180, ...LEFT })) },
    { from: 6, words: "Some teachers of the law are sitting there. They think to themselves, “Who can forgive sins but God alone?”", seconds: 10, parts: [backdrop("home_room_2"), someone("zechariah_priest_neutral", 92, { size: 116 }), someone("elder_red_sad", 182, { size: 112 }), someone("man_blue_angry", 272, { size: 112, ...LEFT })] },
    { from: 8, words: "They did not say it out loud, but Jesus knows. “Why are you thinking these things in your hearts?” He asks.", seconds: 10, parts: [backdrop("home_room_2"), someone("jesus", 96, { size: 120 }), someone("elder_red_sad", 208, { size: 110, ...LEFT }), ...changes("man_blue_angry", "man_blue_sad", 288, 45, { size: 110, ...LEFT })] },
    { from: 10, words: "He wants them to know that He “has authority on earth to forgive sins.” So He looks at the man who cannot walk.", seconds: 10, parts: inside(paint(shine(130, 100, 100, "#fff0c0", 0.7), { loop: "glow" }), someone("jesus", 116, { size: 128 }), lying(238, LEFT)) },
    { from: 11, words: "“I tell you, get up, pick up your mat, and go home.” And right away, the man gets up!", seconds: RISE, parts: getsUp() },
    { from: 12, words: "He picks up his mat and walks out in front of them all.", seconds: OUT, parts: walksOut() },
    { from: 12, words: "Everyone is amazed. They praise God and say, “We have never seen anything like this!”", seconds: 10, parts: outside(someone("old_man_joyful", 60, { size: 110 }), ...withMat(152, 190, 114), someone("young_woman_joyful_gold", 236, { size: 108, ...LEFT }), someone("girl_joyful", 306, { size: 86, ...LEFT })) },
  ]);
