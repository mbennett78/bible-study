// Zacchaeus (Luke 19:1-10): too short to see over the crowd, he climbs a sycamore-fig tree, and Jesus
// comes to his house.
import { backdrop, paint, put, someone, storybook } from "./picture-book.js";
import { fromTo, puff, timeline, walking } from "./real-motion.js";
import { shaded, shine } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false };
const street = (...parts) => [backdrop("ancient_city_street"), ...parts];
const TREE = [262, 192, 214]; // the sycamore: where its trunk stands, and its size
const sycamore = put("fig_tree_leaves", ...TREE, { ...air, loop: "" });
const UP = [262, 128, 104]; // where he sits in it
const perched = (options) => put("zacchaeus_perched_sycamore", ...UP, { ...air, loop: "", ...options });
const house = (...people) => [
  backdrop("home_room"),
  ...people.map(([name, x, options = {}]) => put(name, x, options.y || 178, options.size || 108, { ...air, loop: "breathe", ...options })),
  put("feast_table", 180, 207, 270, { ...air, loop: "" }),
];

const HERE = 11;
const jesusComes = () => street(
  ...[["jesus", 214, 116], ["peter_open", 152, 108], ["man_green", 98, 106], ["young_woman_joyful_gold", 44, 100]].map(([name, x, size], i) =>
    walking(HERE, [put(name, x - 260, 190, size)], [[0.3, x - 260, 190], [7 + i * 0.15, x, 190]], { step: 0.5 + i * 0.03, held: [260, 0] }),
  ),
  someone("boy_standing", 318, { size: 78, ...LEFT }),
);

// A silver coin, drawn; (0, 0) is its middle.
export const silver = (s = 1) => shaded(["#fbfbf6", "#cfd3d6", "#8f979d"], (fill) => `<g transform="scale(${s})"><circle r="10" fill="${fill}" stroke="#5e666c" stroke-width="1.4"/><circle r="7.2" fill="none" stroke="#7d868c" stroke-width=".9"/><path d="M-2.4 4.4 C -3.6 1, -3.4 -3.4, 0.6 -4.6 C 3 -4.2, 3 -2, 2.4 -.8 L 3.6 1 L 2 1.6 C 2.2 3.2, 1 3.4, .4 4.4 Z" fill="#7d868c"/></g>`);
const coinAt = (x, y, s) => `<g transform="translate(${x} ${y})">${silver(s)}</g>`;

// Coin after coin drops onto his pile.
const RICH = 11;
const PILE = Array.from({ length: 12 }, (_, i) => [[-33, 0], [-11, 1], [11, 0], [33, 1], [-22, -7], [0, -8], [22, -7], [-11, -15], [11, -15], [0, -22], [-30, -14], [31, -14]][i]);
const richMan = () => [
  backdrop("home_room"),
  put("zacchaeus_joyful", 104, 180, 112, { ...air, loop: "breathe" }),
  put("feast_table", 180, 207, 270, { ...air, loop: "" }),
  paint(`<rect x="76" y="128" width="216" height="30" rx="6" fill="#efe3c6" stroke="#9d8252" stroke-width="1.6"/>`),
  put("silver_coins", 120, 156, 58, { ...air, loop: "" }),
  ...PILE.map(([dx, dy], i) => {
    const [x, y, start] = [222 + dx, 146 + dy, 0.8 + i * 0.5];
    return paint(coinAt(x, y, 0.92), {
      pace: "linear",
      around: [x, y],
      at: timeline(RICH)([0, start, ...fromTo(start + 0.02, start + 0.55, 6), start + 0.7, start + 0.85, RICH], (t) => {
        const s = Math.max(0, Math.min(1, (t - start) / 0.55));
        return [0, t > start + 0.6 && t < start + 0.8 ? -4 : -96 * (1 - s * s), t <= start ? 0 : 1, 1, 150 * (1 - s)];
      }),
    });
  }),
];

// He hops, and hops again, but the people in front are too tall.
const HOPS = 10;
const jumps = [1, 1.9, 2.8, 4.8, 5.7, 6.6];
const tooShort = () => street(
  put("zacchaeus_standing_upward_gaze", 176, 176, 78, {
    loop: "",
    at: timeline(HOPS)([0, ...jumps.flatMap((j) => [j - 0.12, j, j + 0.2, j + 0.35, j + 0.5, j + 0.7]), HOPS], (t) => {
      const j = jumps.find((at) => t >= at - 0.13 && t <= at + 0.71);
      if (j === undefined) return [0, 0, 1, 1];
      const s = (t - j) / 0.7;
      return s < 0 ? [0, 2, 1, 0.96] : [0, -92 * s * (1 - s), 1, 1];
    }),
  }),
  ...[["man_green", 52, 122], ["young_woman_standing_gold", 122, 114], ["elder_red", 238, 122], ["man_blue", 308, 120]].map(([name, x, size]) => someone(name, x, { size, y: 194, flip: x > 180 })),
);

const RUN = 9;
const runs = () => street(
  sycamore,
  ...[0.9, 1.7, 2.5, 3.3].map((t, i) => puff(RUN, [[34 + i * 44, 184, 7], [26 + i * 44, 187, 5]], [30 + i * 44, 188], [-14, -6], 1.7, t, 1.5)),
  walking(RUN, [put("zacchaeus_joyful", -40, 190, 88)], [[0.3, -40, 190], [4.6, 186, 190]], { step: 0.24, hop: 6, held: [226, 0] }),
);

// Up the trunk, one pull after another, and into the leaves.
const CLIMB = 11;
const climbs = () => street(
  sycamore,
  put("zacchaeus_standing_upward_gaze", 246, 188, 84, {
    loop: "",
    held: [6, -62, 0],
    at: timeline(CLIMB)([0, 1, ...fromTo(1.05, 6, 24), 6.35, CLIMB], (t) => {
      const pulls = Math.min(5, Math.max(0, t - 1));
      const s = pulls % 1;
      const up = pulls === 5 ? 5 : Math.floor(pulls) + (s < 0.55 ? s / 0.55 : 1 - 0.1 * Math.sin((Math.PI * (s - 0.55)) / 0.45));
      return [Math.min(6, up * 1.6), -up * 12.4, t > 6.3 ? 0 : 1, 1, pulls > 0 && pulls < 5 ? 5 * Math.sin(pulls * Math.PI * 2) : 0];
    }),
  }),
  perched({ at: timeline(CLIMB)([0, 5.95, 6.3, 6.6, 6.9, 7.2, CLIMB], (t) => [0, 0, t < 6 ? 0 : 1, 1, t > 6.2 && t < 7 ? (t < 6.7 ? 2.5 : -1.5) : 0]) }),
);

const waits = () => street(
  sycamore,
  perched({ loop: "sway" }),
  ...[["man_green", 60, 104], ["young_woman_standing_gold", 118, 100]].map(([name, x, size]) => someone(name, x, { size, ...LEFT })),
);

const CALL = 13;
const calls = () => street(
  sycamore,
  perched(),
  ...[["jesus", 158, 116], ["peter_open", 92, 106], ["man_green", 38, 104]].map(([name, x, size], i) =>
    walking(CALL, [put(name, x - 210, 191, size)], [[0.3, x - 210, 191], [5 + i * 0.2, x, 191]], { step: 0.5 + i * 0.03, held: [210, 0] }),
  ),
);

// Down he comes, much faster than he went up, and he lands with a bounce.
const DOWN = 9;
const hurriesDown = () => street(
  sycamore,
  perched({ held: [0, 0, 0], at: { "0-13": [0, 0, 1], "16-100": [0, 0, 0] } }),
  put("zacchaeus_joyful", 226, 192, 90, {
    pace: "linear",
    loop: "",
    at: timeline(DOWN)([0, 1.1, 1.4, ...fromTo(1.6, 2.7, 9), 2.9, 3.1, 3.3, DOWN], (t) => {
      const s = Math.min(1, Math.max(0, (t - 1.6) / 1.1));
      const bounce = t > 2.8 && t < 3.2 ? -7 : 0;
      return [30 * (1 - s), -66 * (1 - s * s) + bounce, t < 1.2 ? 0 : 1, 1, s > 0 && s < 1 ? 6 * Math.sin(s * 9) : 0];
    }),
  }),
  puff(DOWN, [[212, 188, 7], [226, 190, 8], [240, 188, 7]], [226, 190], [0, -5], 1.8, 2.7, 1.6),
  someone("jesus", 134, { size: 116 }),
  someone("peter_open", 68, { size: 106 }),
);

const HOME = 10;
const goHome = () => [
  backdrop("flat_roof_home"),
  ...[["zacchaeus_joyful", 158, 88], ["jesus", 222, 114], ["peter_open", 288, 106]].map(([name, x, size], i) =>
    walking(HOME, [put(name, x + 190, 190, size, LEFT)], [[0.3, x + 190, 190], [5.6 + i * 0.2, x, 190]], { step: 0.44 + i * 0.05, held: [-190, 0] }),
  ),
];

const FOUR = 11;
const fourfold = () => {
  const [x, y, s] = [104, 108, 2.3];
  const back = [[196, 78], [252, 78], [196, 134], [252, 134]];
  return [
    backdrop("home_room"),
    paint(`<rect width="360" height="200" fill="#4a2d18" opacity=".35"/>`),
    paint(shine(224, 106, 100, "#fff0b8", 0.8), { loop: "glow" }),
    paint(coinAt(x, y, s)),
    paint(`<path d="M138 108 h 18 m -7 -7 l 8 7 l -8 7" fill="none" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
    ...back.map(([bx, by], i) => {
      const start = 1.6 + i * 1.3;
      return paint(coinAt(bx, by, s), {
        around: [bx, by],
        at: timeline(FOUR)([0, start, start + 0.02, start + 0.45, start + 0.75, FOUR], (t) => (t <= start ? [x - bx, y - by, 0, 0.6] : t < start + 0.4 ? [x - bx, y - by, 1, 0.6] : [0, 0, 1, t < start + 0.6 ? 1.16 : 1])),
      });
    }),
  ];
};

export const zacchaeus = (chapter) =>
  storybook(chapter, "zacchaeus", "Zacchaeus is too short to see over the crowd, so he climbs a tree. Jesus looks up and says He is coming to his house. Zacchaeus is glad, and he promises to give back what he took.", [
    { from: 1, words: "Jesus comes to the city of Jericho. He is passing through, and a crowd is there to see Him.", seconds: HERE, parts: jesusComes() },
    { from: 2, words: "A man named Zacchaeus lives there. He is a chief tax collector, and he is very, very rich.", seconds: RICH, parts: richMan() },
    { from: 3, words: "Zacchaeus wants to see who Jesus is. But he is short, and he cannot see over the crowd!", seconds: HOPS, parts: tooShort() },
    { from: 4, words: "So he runs on ahead of everyone, as fast as he can.", seconds: RUN, parts: runs() },
    { from: 4, words: "He finds a sycamore tree. Up, up, up he climbs!", seconds: CLIMB, parts: climbs() },
    { from: 4, words: "Now he can see. Jesus is about to come this way.", seconds: 10, parts: waits() },
    { from: 5, words: "Jesus comes to the tree and looks up. “Zacchaeus, hurry down, for I must stay at your house today.”", seconds: CALL, parts: calls() },
    { from: 6, words: "Jesus knows his name! Zacchaeus hurries down.", seconds: DOWN, parts: hurriesDown() },
    { from: 6, words: "He welcomes Jesus with joy.", seconds: HOME, parts: goHome() },
    { from: 7, words: "But the people who see it begin to grumble. “He has gone to be the guest of a sinful man!” they say.", seconds: 10, parts: [backdrop("flat_roof_home"), someone("elder_red_sad", 178, { size: 112, ...LEFT }), someone("man_blue_angry", 246, { size: 110, ...LEFT }), someone("young_woman_worried_gold", 312, { size: 102, ...LEFT })] },
    { from: 8, words: "Zacchaeus stands up. “Look, Lord, half of my possessions I give to the poor,” he says.", seconds: 11, parts: house(["peter_open", 82], ["jesus", 150], ["zacchaeus_joyful", 252, { ...LEFT, size: 100, y: 174 }]) },
    { from: 8, words: "“And if I have cheated anyone, I will repay it fourfold.” For every coin he took, he will give back four!", seconds: FOUR, parts: fourfold() },
    { from: 9, words: "Jesus says to him, “Today salvation has come to this house, because this man too is a son of Abraham.”", seconds: 10, parts: house(["jesus", 138], ["zacchaeus_joyful", 220, { ...LEFT, size: 96 }]) },
    { from: 10, words: "“For the Son of Man came to seek and to save the lost.”", seconds: 11, parts: [backdrop("hills_dusk"), paint(shine(180, 96, 110, "#fff0c0", 0.75), { loop: "glow" }), someone("jesus", 180, { size: 130 }), someone("zacchaeus_joyful", 104, { size: 96 }), someone("girl_joyful", 252, { size: 82, ...LEFT }), someone("old_man_joyful", 312, { size: 106, ...LEFT })] },
  ]);
