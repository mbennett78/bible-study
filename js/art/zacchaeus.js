// Zacchaeus (Luke 19:1-10): too short to see over the crowd, he climbs a sycamore-fig tree, and Jesus
// comes to his house.
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { dent, ease, fromTo, puff, springs, timeline, walking } from "./real-motion.js";
import { crowd, shaded, shine } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false };
const street = (...parts) => [backdrop("ancient_city_street"), ...parts];

// The sycamore-fig is in three layers, so its leaves can shake: leaves behind, wood, and leaves in front.
const TREE = [256, 193.5, 240];
const FOOT = [247, 192];
const FORK = [252, 122];
// `pulls`, [when, how much], are the moments it is climbed or jumped from (see springs). Whoever is up in
// it (`inside`) moves with the wood.
const sycamore = (seconds, pulls = [], inside = []) => {
  const layer = (name, where, bend) =>
    put(`sycamore_${name}`, ...TREE, { ...air, loop: "", pace: "linear", at: timeline(seconds)(fromTo(0, seconds, seconds * 8), (t) => [0, 0, 1, 1, bend(t)]), around: where });
  const wind = (t) => 0.5 * Math.sin(t * 1.1);
  const trunk = (t) => 0.32 * springs(pulls, t);
  return [
    together([layer("leaves_behind", FORK, (t) => 0.8 * springs(pulls, t) + wind(t)), put("sycamore_wood", ...TREE, { ...air, loop: "" }), ...inside, layer("leaves", FORK, (t) => 1.25 * springs(pulls, t - 0.06) + wind(t - 0.5))], {
      pace: "linear",
      around: FOOT,
      at: timeline(seconds)(fromTo(0, seconds, seconds * 8), (t) => [0, 0, 1, 1, trunk(t)]),
    }),
    ...pulls.flatMap(([when, strong], i) => (strong < 1 || i % 2 ? [] : [leafFalls(seconds, i % 4 ? 178 + ((i * 23) % 30) : 304 + ((i * 17) % 28), 106 + ((i * 13) % 14), when + 0.2, i % 4 ? 1 : -1)])),
  ];
};
// A leaf shaken loose at `when` floats down from (x, y), turning from side to side.
const leafFalls = (seconds, x, y, when, side) => {
  const long = 2.6;
  return paint(`<path d="M${x} ${y - 6} C ${x + 5} ${y - 7}, ${x + 7} ${y - 1}, ${x + 3} ${y + 2} C ${x + 3} ${y + 5}, ${x - 3} ${y + 5}, ${x - 3} ${y + 2} C ${x - 7} ${y - 1}, ${x - 5} ${y - 7}, ${x} ${y - 6} Z M${x} ${y - 5} V ${y + 8}" fill="#86a13d" stroke="#4d5f22" stroke-width="1"/>`, {
    pace: "linear",
    around: [x, y],
    held: [side * 10, 190 - y, 1, 0.8, 70],
    at: timeline(seconds)([0, when, ...fromTo(when + 0.02, when + long, 16), seconds], (t) => {
      const s = Math.min(1, Math.max(0, (t - when) / long));
      return [side * 10 * s + 9 * Math.sin(s * 9) * (1 - s), (190 - y) * s ** 1.25, t <= when ? 0 : 1, 0.8, 70 * s + 26 * Math.sin(s * 9) * (1 - s)];
    }),
  });
};

// Zacchaeus holds the tree with both hands. His hands always meet the wood: this is where it runs, from
// the ground up to the fork he sits in, [y, x].
const SITS = [262, 134, 90];
const WOOD = [[164, 248.6], [134, 250], [127, 257], [120, 261.5], [111, 269.5], [99, 275], [92, 277.4]];
const GROUND = 72; // how far below his seat the ground is
const onTree = (up) => {
  const y = 164 - GROUND * up;
  const i = Math.max(1, WOOD.findIndex(([at]) => at <= y + 0.01));
  const [[y0, x0], [y1, x1]] = [WOOD[i - 1], WOOD[i]];
  return [x0 + ((x1 - x0) * (y - y0)) / (y1 - y0) - 277.4, GROUND * (1 - up)];
};
const perched = put("zacchaeus_climbing", ...SITS, { ...air, loop: "breathe" });
const house = (...people) => [
  backdrop("home_room"),
  ...people.map(([name, x, options = {}]) => put(name, x, options.y || 178, options.size || 108, { ...air, loop: "breathe", ...options })),
  put("feast_table", 180, 207, 270, { ...air, loop: "" }),
];

const HERE = 11;
const many = (mood = "calm") => paint(crowd(180, 152, 330, mood));
const jesusComes = () => street(
  many("glad"),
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
  many("glad"),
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
  ...sycamore(RUN),
  ...[0.9, 1.7, 2.5, 3.3].map((t, i) => puff(RUN, [[34 + i * 38, 184, 7], [26 + i * 38, 187, 5]], [30 + i * 38, 188], [-14, -6], 1.7, t, 1.5)),
  walking(RUN, [put("zacchaeus_joyful", -40, 192, 90)], [[0.3, -40, 192], [4.6, 176, 192]], { step: 0.24, hop: 6, held: [216, 0] }),
);

// He takes hold of the trunk and pulls himself up, one reach after another. The tree bends to every pull,
// and its leaves shake.
const CLIMB = 13;
const [GRABS, PULLS, PULL] = [1.7, 7, 1.05];
const climbs = () => {
  const top = GRABS + 0.4 + PULLS * PULL;
  const up = (t) => {
    const n = Math.min(PULLS, Math.max(0, (t - GRABS - 0.4) / PULL));
    const s = n % 1;
    // A strong pull, and then he slips back just a little before the next.
    return n === PULLS ? 1 : (Math.floor(n) + (s < 0.5 ? 1.08 * ease(s / 0.5) : 1.08 - 0.08 * ease((s - 0.5) / 0.3))) / PULLS;
  };
  const climber = put("zacchaeus_climbing", ...SITS, {
    ...air,
    loop: "",
    pace: "linear",
    held: [0, 0, 1],
    at: timeline(CLIMB)([0, GRABS - 0.01, ...fromTo(GRABS, top, 90), CLIMB], (t) => {
      const n = (t - GRABS - 0.4) / PULL;
      const [x, y] = onTree(Math.min(1, up(t)));
      return [x, y, t < GRABS ? 0 : 1, 1, n > 0 && n < PULLS ? 3.5 * Math.sin(n * Math.PI) * Math.sin((n % 1) * Math.PI) : 0];
    }),
  });
  return street(
    ...sycamore(CLIMB, [[GRABS, 0.6], ...Array.from({ length: PULLS }, (_, i) => [GRABS + 0.45 + i * PULL, 1.1 + i * 0.16])], [climber]),
    ...[2.2, 3.2].map((t) => puff(CLIMB, [[236, 189, 5], [246, 190, 6]], [241, 190], [-5, -5], 1.6, t, 1.2)),
    walking(CLIMB, [put("zacchaeus_standing_upward_gaze", 176, 192, 90, { loop: "" })], [[0.5, 176, 192], [GRABS, 226, 192]], { step: 0.36, hop: 3, inside: "end", held: [50, 0, 0] }),
  );
};

const WAITS = 10;
const waits = () => street(
  many("glad"),
  ...sycamore(WAITS, [[1, 0.7], [4.5, 0.6]], [perched]),
  ...[["man_green", 44, 104], ["young_woman_standing_gold", 104, 100]].map(([name, x, size]) => someone(name, x, { size, ...LEFT })),
);

const CALL = 13;
const calls = () => street(
  many("glad"),
  ...sycamore(CALL, [[5.6, 0.9]], [perched]),
  ...[["jesus", 166, 116], ["peter_open", 98, 106], ["man_green", 40, 104]].map(([name, x, size], i) =>
    walking(CALL, [put(name, x - 210, 194, size)], [[0.3, x - 210, 194], [5 + i * 0.2, x, 194]], { step: 0.5 + i * 0.03, held: [210, 0] }),
  ),
);

// Down he comes, much faster than he went up. He jumps the last bit: the tree springs back, and the ground
// gives a little under his feet.
const DOWN = 10;
const [SLIDES, JUMPS, LANDS] = [1, 2.6, 3.05];
const hurriesDown = () => {
  const low = 0.42; // how high up he lets go
  const [lx, ly] = onTree(low);
  return street(
    ...sycamore(DOWN, [[SLIDES, 1.2], [1.6, 1], [2.1, 1], [JUMPS, 2.6]], [
      put("zacchaeus_climbing", ...SITS, {
        ...air,
        loop: "",
        pace: "linear",
        held: [0, 0, 0],
        at: timeline(DOWN)([0, ...fromTo(SLIDES, JUMPS, 26), JUMPS + 0.01, DOWN], (t) => {
          const s = Math.min(1, Math.max(0, (t - SLIDES) / (JUMPS - SLIDES)));
          const [x, y] = onTree(1 - (1 - low) * s);
          return [x, y, t > JUMPS ? 0 : 1, 1, s > 0 && s < 1 ? 3 * Math.sin(s * 14) : 0];
        }),
      }),
    ]),
    dent(DOWN, [214, 191], LANDS, 34),
    puff(DOWN, [[196, 188, 8], [214, 191, 8], [232, 188, 8]], [214, 191], [0, -5], 1.9, LANDS, 1.7),
    put("zacchaeus_joyful", 214, 192, 90, {
      pace: "linear",
      loop: "",
      around: [214, 192],
      at: timeline(DOWN)([0, JUMPS, ...fromTo(JUMPS + 0.01, LANDS, 8), LANDS + 0.12, LANDS + 0.3, LANDS + 0.5, DOWN], (t) => {
        const s = Math.min(1, Math.max(0, (t - JUMPS) / (LANDS - JUMPS)));
        const settles = t > LANDS && t < LANDS + 0.2 ? 0.93 : 1;
        return [(48 + lx) * (1 - s), -(GROUND - ly + 4) * (1 - s * s) - 16 * Math.sin(Math.PI * s), t <= JUMPS ? 0 : 1, settles, 9 * (1 - s)];
      }),
    }),
    someone("jesus", 126, { size: 116 }),
    someone("peter_open", 58, { size: 106 }),
  );
};

const HOME = 10;
const goHome = () => [
  backdrop("flat_roof_home"),
  ...[["zacchaeus_joyful", 158, 88], ["jesus", 222, 114], ["peter_open", 288, 106]].map(([name, x, size], i) =>
    walking(HOME, [put(name, x + 190, 190, size, LEFT)], [[0.3, x + 190, 190], [5.6 + i * 0.2, x, 190]], { step: 0.44 + i * 0.05, held: [-190, 0] }),
  ),
];

// Four heaps of coins go across the table, one after another, to the man he cheated.
const FOUR = 11;
const fourfold = () => [
  backdrop("home_room"),
  someone("jesus", 180, { y: 172, size: 106 }),
  put("zacchaeus_joyful", 88, 178, 104, { ...air, loop: "breathe" }),
  put("man_green", 280, 178, 108, { ...air, ...LEFT, loop: "breathe" }),
  put("feast_table", 180, 207, 270, { ...air, loop: "" }),
  paint(`<rect x="76" y="128" width="216" height="30" rx="6" fill="#efe3c6" stroke="#9d8252" stroke-width="1.6"/>`),
  ...[156, 188, 220, 252].map((x, i) => {
    const start = 1.4 + i * 1.8;
    return put("silver_coins", x, 156, 40, { ...air, loop: "", held: [0, 0, 1], at: timeline(FOUR)([0, start - 0.4, start, start + 1.3, FOUR], (t) => [t <= start ? 108 - x : 0, 0, t < start ? 0 : 1]) });
  }),
];

export const zacchaeus = (chapter) =>
  storybook(chapter, "zacchaeus", "Zacchaeus is too short to see over the crowd, so he climbs a tree. Jesus looks up and says He is coming to his house. Zacchaeus is glad, and he promises to give back what he took.", [
    { from: 1, words: "Jesus comes to the city of Jericho. He is passing through, and a crowd is there to see Him.", seconds: HERE, parts: jesusComes() },
    { from: 2, words: "A man named Zacchaeus lives there. He is a chief tax collector, and he is very, very rich.", seconds: RICH, parts: richMan() },
    { from: 3, words: "Zacchaeus wants to see who Jesus is. But he is short, and he cannot see over the crowd!", seconds: HOPS, parts: tooShort() },
    { from: 4, words: "So he runs on ahead of everyone, as fast as he can.", seconds: RUN, parts: runs() },
    { from: 4, words: "He finds a sycamore tree. Up, up, up he climbs!", seconds: CLIMB, parts: climbs() },
    { from: 4, words: "Now he can see. Jesus is about to come this way.", seconds: WAITS, parts: waits() },
    { from: 5, words: "Jesus comes to the tree and looks up. “Zacchaeus, hurry down, for I must stay at your house today.”", seconds: CALL, parts: calls() },
    { from: 6, words: "Jesus knows his name! Zacchaeus hurries down.", seconds: DOWN, parts: hurriesDown() },
    { from: 6, words: "He welcomes Jesus with joy.", seconds: HOME, parts: goHome() },
    { from: 7, words: "But the people who see it begin to grumble. “He has gone to be the guest of a sinful man!” they say.", seconds: 10, parts: [backdrop("flat_roof_home"), someone("elder_red_sad", 178, { size: 112, ...LEFT }), someone("man_blue_angry", 246, { size: 110, ...LEFT }), someone("young_woman_worried_gold", 312, { size: 102, ...LEFT })] },
    { from: 8, words: "Zacchaeus stands up. “Look, Lord, half of my possessions I give to the poor,” he says.", seconds: 11, parts: house(["peter_open", 82], ["jesus", 150], ["zacchaeus_joyful", 252, { ...LEFT, size: 100, y: 174 }]) },
    { from: 8, words: "“And if I have cheated anyone, I will repay it fourfold.” For every coin he took, he will give back four!", seconds: FOUR, parts: fourfold() },
    { from: 9, words: "Jesus says to him, “Today salvation has come to this house, because this man too is a son of Abraham.”", seconds: 10, parts: house(["jesus", 138], ["zacchaeus_joyful", 220, { ...LEFT, size: 96 }]) },
    { from: 10, words: "“For the Son of Man came to seek and to save the lost.”", seconds: 11, parts: [backdrop("hills_dusk"), paint(shine(180, 96, 110, "#fff0c0", 0.75), { loop: "glow" }), someone("jesus", 180, { size: 130 }), someone("zacchaeus_joyful", 104, { size: 96 }), someone("girl_joyful", 252, { size: 82, ...LEFT }), someone("old_man_joyful", 312, { size: 106, ...LEFT })] },
  ]);
