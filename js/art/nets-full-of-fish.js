// Peter lets down the nets, and they fill with so many fish that they begin to tear (Luke 5:4-10).
import { backdrop, paint, put, together } from "./picture-book.js";
import { MOMENT, ease, foam, fromTo, splash, timeline } from "./real-motion.js";
import { boat, sail, waves } from "./scenery.js";
import { boatOf } from "./walks-on-the-water.js";

const LEFT = { flip: true };
const air = { shade: false };
const quietWaves = (y = 168) => paint(waves("lake_waves", y), { loop: "drift", wait: 8 });

// The nets, as pictures: where each one's left top corner is, from the middle of its upper edge, and its size.
const NETS = { let_down: [-46.7, -6, 93.4, 65], full: [-69.4, -6, 138.9, 79], torn: [-69.4, -6, 138.9, 79], spread: [-85.5, -6, 171, 45] };
export const net = (kind, x, y) => {
  const [left, top, width, height] = NETS[kind];
  return `<image href="img/kids/net_${kind}.webp" x="${x + left}" y="${y + top}" width="${width}" height="${height}"/>`;
};

export const PULLS = 8;
const talking = (people) => () => [backdrop("calm_lake"), boatOf(PULLS, 178, 142, 1.12, people, () => 0.12), quietWaves()];
export const intoDeepWater = talking([["jesus", 122, 166, 108], ["peter", 226, 164, 98, LEFT]]);

// "But because You say so, I will let down the nets." (5:5)
export const LETS_DOWN = 9;
export const letsDownTheNets = () => {
  const [throws, wet] = [2.4, 3.5];
  const deep = (t) => (t < throws ? -54 : t < wet ? -54 + 54 * ease((t - throws) / (wet - throws)) : 0);
  return [
    backdrop("calm_lake"),
    boatOf(LETS_DOWN, 178, 142, 1.12, [["peter_sad", 118, 164, 98], ["jesus", 236, 166, 108, LEFT]], () => 0.14),
    together([paint(net("let_down", 122, 146))], { pace: "linear", around: [122, 146], within: [[0, 0], [360, 0], [360, 190], [0, 190]], held: [0, 0, 1, 1], at: timeline(LETS_DOWN)([0, throws, ...fromTo(throws + 0.1, wet, 6), LETS_DOWN], (t) => [0, deep(t) * 0.4, t <= throws ? 0 : 1, t <= throws ? 0.3 : 0.3 + 0.7 * ease((t - throws) / (wet - throws))]) }),
    ...splash(LETS_DOWN, [122, 178], wet, { high: 26, wide: 44, drops: 12 }), foam(LETS_DOWN, [122, 180], wet, 40), quietWaves(172),
  ];
};

// "They caught such a large number of fish that their nets began to tear." (5:6)
export const FILLS = 13;
const CATCH = [[-30, 24, 30], [4, 20, 28], [32, 26, 30], [-16, 38, 30], [20, 41, 32], [-40, 40, 26], [42, 42, 26], [0, 54, 30]];
export const netsFill = () => {
  const [x, y] = [150, 146];
  const lands = (i) => 1.2 + i * 0.75;
  // The boat leans over, lower and lower, under the weight.
  const heavy = (t) => ease((t - 1.2) / 7);
  const leans = (t) => [0, 7 * heavy(t) + 1.4 * Math.sin(t * 1.5), 1, 1, -4 * heavy(t) + 0.9 * Math.sin(t * 2.6) * heavy(t)];
  return [
    backdrop("calm_lake"),
    together([paint(sail(178, 142, 1.12, "furled")), put("peter_open", 122, 164, 98, { ...air, loop: "breathe" }), put("jesus", 238, 166, 108, { ...air, ...LEFT, loop: "breathe" }), paint(boat(178, 142, 1.12)),
      ...CATCH.map(([dx, dy, size], i) => put("fish", x + dx, y + dy - 4, size, { ...air, flip: i % 2 === 1, pace: "linear", held: [0, 0, 1, 1, 0], at: timeline(FILLS)([0, lands(i), ...fromTo(lands(i) + 0.3, FILLS, 28)], (t) => (t <= lands(i) ? [dx > 0 ? 26 : -26, 22, 0, 0.7, 0] : [0, 1.6 * Math.sin(t * 5 + i), 1, 1, 9 * Math.sin(t * 6 + i * 2)])) })),
      paint(net("full", x, y), { held: [0, 0, 0], at: timeline(FILLS)([0, 8.4, 8.4 + MOMENT, FILLS], (t) => [0, 0, t <= 8.4 ? 1 : 0]) }),
      paint(net("torn", x, y), { held: [0, 0, 1], at: timeline(FILLS)([0, 8.4, 8.4 + MOMENT, FILLS], (t) => [0, 0, t <= 8.4 ? 0 : 1]) }),
    ], { pace: "linear", around: [178, 176], held: leans(FILLS), at: timeline(FILLS)(fromTo(0, FILLS, 90), leans) }),
    ...splash(FILLS, [84, 188], [2, 6.8], { high: 26, wide: 24, drops: 8 }), ...splash(FILLS, [214, 188], [4.4, 9.4], { high: 26, wide: 24, drops: 8 }), quietWaves(174),
  ];
};

// "When Simon Peter saw this, he fell at Jesus' knees." (5:8)
const HEAP = [[196, 152, 34, 1], [222, 148, 34, 0], [250, 150, 36, 1], [208, 142, 32, 0], [236, 139, 34, 1], [270, 146, 30, 0]];
export const fallsAtHisKnees = () => {
  const peter = [
    ["peter_sad", 158, 164, 98, { ...LEFT, loop: "", at: { "0-18": [0, 0, 1], "27-100": [-4, 8, 0] } }],
    ["peter_kneeling_sorry", 152, 172, 92, { ...LEFT, loop: "breathe", at: { "0-18": [4, -8, 0], "27-100": [0, 0, 1] } }],
  ];
  return [
    backdrop("calm_lake"),
    boatOf(LETS_DOWN, 178, 148, 1.12, [["jesus", 92, 170, 110], ...HEAP.map(([x, y, size, flip], i) => ["fish", x, y, size, { flip: !!flip, loop: i % 2 ? "breathe" : "" }]), ...peter], () => 0.12),
    quietWaves(172),
  ];
};
