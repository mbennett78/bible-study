// Two nights when prison doors opened: an angel leads Peter out (Acts 12), and the ground shakes while
// Paul and Silas are singing (Acts 16).
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { SAILS_SECONDS, WHOLE, aboard, quietSea, sailing } from "./jonah-at-sea.js";
import { MOMENT, ease, fromTo, puff, shaking, timeline, traveling, walking } from "./real-motion.js";
import { shaded, shadow, shine, starlight } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const night = (dark = 0.42) => paint(shadow(dark));

/* ---------- An iron gate that swings ---------- */
const IRON = "#2b2629";
const EDGE = "#77686a";
// A doorway in a wall. (x, y) is the middle of its sill; `beyond` is what lies on the other side.
const arch = (x, y, w, h, beyond) => `M${x - w / 2} ${y} V ${y - h + w * 0.4} Q ${x - w / 2} ${y - h} ${x} ${y - h} T ${x + w / 2} ${y - h + w * 0.4} V ${y} Z`.replace(/^/, '<path d="') + `" fill="${beyond}" stroke="#3a2a26" stroke-width="5" stroke-linejoin="round"/>`;
// The gate itself, hung on the left side, `open` from 0 (shut) to 1 (wide open, toward us).
const leaf = (x, y, w, h, open) => {
  const angle = open * 1.36;
  const wide = w * Math.cos(angle);
  const nearer = 0.16 * Math.sin(angle);
  const hinge = x - w / 2;
  const spot = (across, up) => {
    const tall = h - w * 0.4 * (Math.abs(across - 0.5) * 2) ** 2.4; // round at the top, like the arch
    return [hinge + wide * across, y + h * nearer * across * 0.35 - tall * up * (1 + nearer * across)];
  };
  const line = (points, width, color) => `<path d="M${points.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join(" L ")}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const bars = [0, 0.2, 0.4, 0.6, 0.8, 1].map((across) => [spot(across, 0.02), spot(across, 0.98)]);
  const bands = [0.06, 0.4, 0.68].map((up) => [0, 0.25, 0.5, 0.75, 1].map((across) => spot(across, up)));
  const rim = [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1].map((across) => spot(across, 0.98));
  const all = [...bars, ...bands, rim];
  const [lx, ly] = spot(0.9, 0.42);
  return all.map((p) => line(p, 3.6, IRON)).join("") + all.map((p) => line(p.map(([a, b]) => [a - 0.6, b - 0.6]), 0.9, EDGE)).join("") + `<rect x="${(lx - 3.4 * Math.cos(angle)).toFixed(1)}" y="${(ly - 5).toFixed(1)}" width="${(6.8 * Math.cos(angle) + 1).toFixed(1)}" height="10" rx="1" fill="${IRON}" stroke="${EDGE}" stroke-width=".8"/>`;
};
// It swings open from `start`, by itself. Drawn turn by turn, so it narrows the way a real gate does.
const TURNS = 14;
const swings = (seconds, [x, y, w, h], start, long = 2.2) =>
  Array.from({ length: TURNS + 1 }, (_, i) => {
    const begins = i ? start + ((i - 0.5) * long) / TURNS : 0;
    const ends = i < TURNS ? start + ((i + 0.5) * long) / TURNS : seconds;
    const times = [0, ...(i ? [begins, begins + MOMENT] : []), ...(i < TURNS ? [ends, ends + MOMENT] : []), seconds];
    return paint(leaf(x, y, w, h, ease(i / TURNS)), { held: [0, 0, i === TURNS ? 1 : 0], at: timeline(seconds)(times, (t) => [0, 0, (i && t <= begins) || (i < TURNS && t > ends) ? 0 : 1]) });
  });

/* ---------- Peter's prison ---------- */
const DOOR = [150, 164, 62, 112];
const HALL = "#17131d";
const cell = (...parts) => at("prison_cell", paint(arch(...DOOR, HALL)), ...parts);
const shut = paint(leaf(...DOOR, 0));
// A chain that hangs between two points.
const chain = ([x0, y0], [x1, y1], sag = 9) => {
  const links = 13;
  const spots = fromTo(0, 1, links).map((s) => [x0 + (x1 - x0) * s, y0 + (y1 - y0) * s + 4 * sag * s * (1 - s)]);
  return spots.slice(1).map(([x, y], i) => {
    const [px, py] = spots[i];
    const turn = (Math.atan2(y - py, x - px) * 180) / Math.PI;
    return `<ellipse cx="${((x + px) / 2).toFixed(1)}" cy="${((y + py) / 2).toFixed(1)}" rx="${(Math.hypot(x - px, y - py) * 0.66).toFixed(1)}" ry="${i % 2 ? 1 : 2}" transform="rotate(${turn.toFixed(0)} ${((x + px) / 2).toFixed(1)} ${((y + py) / 2).toFixed(1)})" fill="none" stroke="#9a9298" stroke-width="1.300"/>`;
  }).join("");
};
const cuff = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.600" fill="none" stroke="#4a4348" stroke-width="3.200"/><ellipse cx="${x}" cy="${y - 0.5}" rx="5" ry="3.600" fill="none" stroke="#a8a0a6" stroke-width="1"/>`;
const SLEEPERS = [put("roman_tomb_guard_a_fallen", 62, 199, 104, { loop: "breathe" }), put("roman_tomb_guard_b_fallen", 300, 199, 104, { ...LEFT, loop: "breathe" })];
const sentry = (x, flip) => put("soldier_standing", x, 172, 88, { flip, loop: "breathe" });

const SLEEPS = 11;
const asleepInChains = () => cell(shut, sentry(214, true), ...SLEEPERS,
  put("peter_asleep", 184, 201, 126, { loop: "breathe" }),
  paint(chain([112, 189], [94, 190], 5) + chain([236, 187], [262, 190], 5) + cuff(113, 189) + cuff(235, 187)),
);

// "Suddenly an angel of the Lord appeared and a light shone in the cell... And the chains fell off his wrists." (12:7)
const WAKES = 13;
const COMES = 1.2;
const UP = 4.8;
const OFF = 7;
const FLOOR = 188;
const chainsFall = () => {
  const move = timeline(WAKES);
  const swap = (shows) => ({ held: [0, 0, shows ? 1 : 0], at: move([0, UP, UP + 0.35, WAKES], (t) => [0, 0, t > UP === shows ? 1 : 0]) });
  // Each cuff drops, bounces once and lies still, with a little spin.
  const drop = (x, y, side) => {
    const far = FLOOR - y;
    const fall = 0.42;
    return paint(cuff(0, 0) + chain([side * 4, 1], [side * 26, 3], 4), {
      pace: "linear", around: [0, 0], held: [x + side * 9, FLOOR, 1, 1, side * 8],
      at: move([0, UP, UP + 0.35, OFF, ...fromTo(OFF, OFF + 1.1, 16), WAKES], (t) => {
        const s = Math.max(0, t - OFF);
        const down = s < fall ? far * (s / fall) ** 2 : far - (s < fall + 0.34 ? 9 * Math.sin((Math.PI * (s - fall)) / 0.34) : 0);
        const over = Math.min(1, s / (fall + 0.34));
        return [x + side * 9 * over, y + down, t > UP ? 1 : 0, 1, side * (70 - 62 * over)];
      }),
    });
  };
  return cell(shut,
    paint(shine(236, 104, 150, "#ffe9ae", 0.95), { loop: "glow", held: [0, 0, 1], at: move([0, COMES, COMES + 0.8, WAKES], (t) => [0, 0, t > COMES ? 1 : 0]) }),
    ...SLEEPERS,
    together([put("peter_asleep", 160, 201, 126, { ...still })], swap(false)),
    together([put("peter_open", 158, 197, 112, { ...still })], swap(true)),
    drop(129, 154, -1), drop(188, 154, 1),
    put("angel_standing", 238, 192, 124, { ...LEFT, loop: "breathe", held: [0, 0, 1], at: move([0, COMES, COMES + 0.8, WAKES], (t) => [0, 0, t > COMES ? 1 : 0]) }),
  );
};

// "They passed the first and second guards." The guards don't stir.
const PASS = 12;
const pastTheGuards = () => at("prison_cell",
  put("roman_tomb_guard_a_fallen", 88, 172, 92, { loop: "breathe" }), put("roman_tomb_guard_b_fallen", 232, 172, 92, { loop: "breathe" }),
  together([paint(shine(150, 120, 110, "#ffe9ae", 0.85), { loop: "glow" })], { pace: "linear", held: [90, 0], at: timeline(PASS)([0, 0.3, 11, PASS], (t) => [-170 + 330 * Math.min(1, Math.max(0, (t - 0.3) / 10.7)), 0]) }),
  ...traveling(PASS, [["peter_open", 72 - 170, 108, 197], ["angel_standing", 150 - 170, 120, 197]], 330, [0.3, 11], { step: 0.6, hop: 1.6, held: 210 }),
);

// "They came to the iron gate leading to the city, which opened for them by itself." (12:10)
const OUT = 15;
const GATE = [257.500, 116, 42, 56];
const gateOpens = () => {
  const opens = 1.2;
  const leaves = 11.2;
  const coming = (start, x, y) => [[start, 258, 118, 0.42], [start + 1.6, 250, 128, 0.5], [start + 6.4, x, y, 1]];
  const withAngel = (part) => together([walking(OUT, [part], coming(3.4, 206, 196), { step: 0.55, hop: 1.4, inside: "start", held: [206 - 258, 78, 1, 1] })],
    { held: [0, 0, 1], at: timeline(OUT)([0, leaves, leaves + 0.9, OUT], (t) => [0, 0, t > leaves ? 0 : 1]) });
  return [
    backdrop("ancient_fortress_gate"), night(0.5), paint(starlight(20, 40), { loop: "glow" }),
    paint(arch(...GATE, HALL)), paint(shine(258, 96, 34, "#ffe2a0", 0.75), { loop: "glow", held: [0, 0, 1], at: timeline(OUT)([0, opens, opens + 2, OUT], (t) => [0, 0, t > opens ? 1 : 0.35]) }),
    ...swings(OUT, GATE, opens),
    withAngel(paint(shine(258, 62, 90, "#ffe9ae", 0.8), { loop: "glow" })),
    walking(OUT, [put("peter_open", 258, 118, 110, { ...still })], coming(4.4, 118, 194), { step: 0.55, hop: 2, inside: "start", held: [118 - 258, 76, 1, 1] }),
    withAngel(put("angel_standing", 258, 118, 122, { ...still })),
  ];
};

/* ---------- At Mary's house ---------- */
// We see both sides of the door: Rhoda in the house, and Peter out in the dark street.
const KNOCKS = 12;
const WALL = 196;
const peterKnocks = () => {
  const runs = 6.4;
  const knock = [0.8, 1.15, 1.5, 3.6, 3.95, 4.3, 8.4, 8.75, 9.1];
  return [
    backdrop("ancient_city_street"), night(0.5), paint(starlight(16, 40)),
    together([backdrop("home_night")], { within: [[0, 0], [WALL, 0], [WALL, 200], [0, 200]] }),
    paint(shaded(["#8d7355", "#6f573f", "#4e3b2d"], (clay) => `<path d="M${WALL - 7} 0 h15 v200 h-15 Z" fill="${clay}" stroke="#3a2a20" stroke-width="1.800"/>`, { x2: 1, y2: 0 }) + `<path d="M${WALL - 4} 74 h10 v122 h-10 Z" fill="#9a6436" stroke="#3f2816" stroke-width="1.800"/><path d="M${WALL - 4} 92 h10 M${WALL - 4} 172 h10" stroke="#2f2a2c" stroke-width="4"/><circle cx="${WALL + 8.5}" cy="136" r="3" fill="none" stroke="#2f2a2c" stroke-width="1.800"/>`),
    // He leans to the door and taps it.
    together([put("peter_open", 236, 196, 112, { ...LEFT, ...still })], { around: [236, 196], pace: "linear", held: [0, 0], at: timeline(KNOCKS)([0, ...knock.flatMap((t) => [t - 0.13, t, t + 0.13]), KNOCKS], (t) => (knock.some((k) => Math.abs(k - t) < 0.02) ? [-3.5, 0, 1, 1, -3] : [0, 0, 1, 1, 0])) }),
    paint(`<g fill="none" stroke="#ffe9b4" stroke-width="2" stroke-linecap="round"><path d="M${WALL - 11} 132 q -5 6 0 12 M${WALL - 17} 128 q -8 10 0 20"/></g>`, { held: [0, 0, 1], at: timeline(KNOCKS)([0, ...knock.flatMap((t) => [t, t + 0.05, t + 0.24, t + 0.3]), KNOCKS], (t) => [0, 0, knock.some((k) => t > k + 0.02 && t < k + 0.26) ? 1 : 0]) }),
    // She knows his voice, hops for joy, and runs to tell the others.
    together([walking(KNOCKS, [put("young_woman_joyful_gold", 142, 194, 104, { ...still })], [[0, 142, 194], [4.7, 142, 194], [5.1, 142, 188], [5.5, 142, 194], [runs, 142, 194], [9.4, -50, 194]], { step: 0.3, hop: 3, held: [0, 0] })], { within: [[0, 0], [WALL - 8, 0], [WALL - 8, 200], [0, 200]] }),
  ];
};
const TELLS = 11;
const tellsThem = () => at("home_night",
  someone("mary", 176, { size: 106, ...LEFT }), someone("man_green", 250, { size: 108, ...LEFT }), someone("old_woman_standing", 318, { size: 102, ...LEFT }),
  walking(TELLS, [put("young_woman_joyful_gold", -40, 195, 106, still)], [[0.2, -40, 195], [2.8, 92, 195]], { step: 0.3, hop: 3, held: [132, 0] }),
);
const comesIn = () => at("home_night", paint(shine(296, 110, 90, "#ffe2a0", 0.6), { loop: "glow" }),
  someone("young_woman_joyful_gold", 54, { size: 108 }), someone("mary", 116, { size: 104 }), someone("man_green", 184, { size: 104 }),
  walking(TELLS, [put("peter_open", 400, 196, 112, { ...LEFT, ...still })], [[0.6, 400, 196], [4.4, 282, 196]], { step: 0.5, hop: 2, held: [-118, 0] }),
);

export const peterSetFree = (chapter) =>
  storybook(chapter, "freed", "Peter sleeps in a dark prison, in chains. An angel comes in a bright light and wakes him, and the chains fall off. The iron gate opens by itself, and he walks out free. His friends, who were praying for him, are amazed to see him.", [
    { from: 1, words: "King Herod puts Peter in prison, and many soldiers guard him.", seconds: 9, parts: cell(shut, someone("soldier_standing", 76, { size: 114 }), someone("peter_open_sad", 188, { size: 108 }), someone("soldier_standing", 292, { size: 114, ...LEFT })) },
    { from: 5, words: "Peter’s friends in the church keep praying to God for him.", seconds: 9, parts: at("home_night", someone("young_man_kneeling_rust", 92, { size: 98 }), someone("mary_sad", 180, { size: 106 }), someone("old_woman_standing", 272, { size: 104, ...LEFT })) },
    { from: 6, words: "It is night. Peter is asleep between two soldiers, with chains on his hands. More guards watch the door.", seconds: SLEEPS, parts: asleepInChains() },
    { from: 7, words: "Suddenly an angel stands there, and light shines in the prison! The angel wakes Peter up, and the chains fall off his hands.", seconds: WAKES, parts: chainsFall() },
    { from: 8, words: "“Get dressed and put on your sandals,” the angel says. “Wrap your cloak around you and follow me.”", seconds: 10, parts: [backdrop("peter_angel_freed_prison")] },
    { from: 9, words: "Peter follows the angel out. He thinks it must be a dream! They walk past one guard, and then another.", seconds: PASS, parts: pastTheGuards() },
    { from: 10, words: "They come to the big iron gate, and it opens all by itself! They walk down the street, and then the angel is gone.", seconds: OUT, parts: gateOpens() },
    { from: 11, words: "Now Peter knows that it is real. “The Lord has sent His angel and rescued me,” he says.", seconds: 10, parts: at("ancient_city_street", night(0.4), paint(starlight(18, 40)), paint(shine(180, 110, 100, "#ffe9ae", 0.45), { loop: "glow" }), someone("peter_open", 180, { size: 118 })) },
    { from: 13, words: "Peter knocks at the gate of a house. A servant girl named Rhoda hears his voice. She is so happy that she forgets to let him in!", seconds: KNOCKS, parts: peterKnocks() },
    { from: 14, words: "“Peter is standing at the gate!” Rhoda tells everyone. They do not believe her, but Peter keeps on knocking.", seconds: TELLS, parts: tellsThem() },
    { from: 16, words: "His friends have been praying for him, and they are amazed to see him.", seconds: TELLS, parts: comesIn() },
    { from: 17, words: "Peter waves his hand to ask them to be quiet. He tells them how the Lord brought him out of prison.", seconds: 11, parts: at("home_night", paint(shine(102, 110, 90, "#ffe2a0", 0.6), { loop: "glow" }), someone("peter_open", 102, { size: 114 }), someone("mary", 204, { size: 106, ...LEFT }), someone("young_woman_joyful_gold", 264, { size: 104, ...LEFT }), someone("man_green", 322, { size: 106, ...LEFT })) },
  ]);

/* ---------- Paul and Silas ---------- */
// "Suddenly a strong earthquake shook the foundations of the prison. At once all the doors flew open and
// everyone's chains came loose." (16:26)
const QUAKE = 13;
const quake = () => {
  const S = QUAKE;
  const HITS = 1.4;
  const AGAIN = [HITS, HITS + 1.1, HITS + 2.2];
  const swap = (shows) => ({ held: [0, 0, shows ? 1 : 0], at: timeline(S)([0, HITS + 0.5, HITS + 0.8, S], (t) => [0, 0, t > HITS + 0.6 === shows ? 1 : 0]) });
  const loose = (x, i) => paint(chain([0, 0], [i % 2 ? 20 : -20, 30], 3) + cuff(i % 2 ? 21 : -21, 33), {
    pace: "linear", around: [0, 0], held: [x, 178, 1, 1, i % 2 ? -52 : 52],
    at: timeline(S)([0, ...fromTo(HITS + 0.4 + i * 0.3, HITS + 1.3 + i * 0.3, 12), S], (t) => {
      const s = Math.max(0, t - (HITS + 0.4 + i * 0.3));
      const fall = Math.min(1, s / 0.5);
      return [x, 96 + 82 * fall ** 2 - (s > 0.5 && s < 0.85 ? 8 * Math.sin((Math.PI * (s - 0.5)) / 0.35) : 0), 1, 1, (i % 2 ? -52 : 52) * fall];
    }),
  });
  const stone = (x, when, size) => paint(`<path d="M${-size} 0 l${size * 0.5} ${-size * 0.8} l${size} ${-size * 0.1} l${size * 0.6} ${size * 0.8} l${-size * 0.8} ${size * 0.5} Z" fill="#8d6d56" stroke="#3a2a26" stroke-width="1.200" stroke-linejoin="round"/>`, {
    pace: "linear", around: [0, 0], held: [x, 188, 1, 1, 70],
    at: timeline(S)([0, ...fromTo(when, when + 1, 12), S], (t) => {
      const s = Math.max(0, t - when);
      const fall = Math.min(1, s / 0.62);
      return [x + 6 * Math.min(1, s), -14 + 202 * fall ** 2 - (s > 0.62 && s < 0.95 ? 7 * Math.sin((Math.PI * (s - 0.62)) / 0.33) : 0), 1, 1, 70 * Math.min(1, s)];
    }),
  });
  let scene = cell(...swings(S, DOOR, HITS + 0.4, 0.9),
    ...[116, 214].map((x) => paint(`<circle cx="${x}" cy="94" r="4" fill="none" stroke="#5d5559" stroke-width="2.200"/>`)), loose(116, 0), loose(214, 1),
    ...[[84, HITS + 0.3, 4], [232, HITS + 0.8, 5], [326, HITS + 1.5, 4]].map((s) => stone(...s)),
    together([put("paul_praying", 184, 196, 98, still)], swap(false)), together([put("paul", 184, 196, 110, still)], swap(true)),
    together([put("silas", 262, 196, 108, { ...LEFT, ...still })], swap(false)), together([put("silas_worried", 262, 196, 108, { ...LEFT, ...still })], swap(true)),
    ...[[60, 190], [150, 184], [320, 190]].flatMap(([x, y], i) => puff(S, [[x - 12, y, 7], [x, y - 4, 10], [x + 12, y, 7]], [x, y], [8, -14], 2.2, HITS + 0.3 + i * 0.4, 2.4)),
  );
  // It shakes, and shakes again, each time a little less.
  AGAIN.forEach((when, i) => (scene = [together(scene, shaking(S, when, [6, 4, 2][i]))]));
  return scene;
};
const jailer = (mood, x, options) => someone(`jailer_${mood}`, x, { size: 116, ...options });
const jailed = () => cell(shut, someone("paul_sad", 206, { size: 110 }), someone("silas_worried", 274, { size: 108 }), jailer("worried", 88));
// "Then he brought them out and asked, 'Sirs, what must I do to be saved?'" (16:30)
const DRAGGED = 11;
const dragged = () => at("ancient_city_street", ...traveling(DRAGGED, [["soldier_standing", 312 - 240, 114], ["silas_worried", 238 - 240, 108], ["paul_sad", 168 - 240, 110], ["man_blue_angry", 88 - 240, 110]], 240, [0.2, 9], { step: 0.5 }));
const whatMustIDo = () => [backdrop("ancient_city_street"), night(0.5), paint(starlight(20, 40), { loop: "glow" }), paint(shine(90, 140, 70, "#ffcf7a", 0.5), { loop: "ember" }), jailer("worried", 92), someone("paul", 214, { size: 114, ...LEFT }), someone("silas", 292, { size: 112, ...LEFT })];

export const singingInPrison = (chapter) =>
  storybook(chapter, "singing", "Lydia hears about Jesus beside a river, and she believes. Later Paul and Silas are locked in prison, and at midnight they sing and pray to God. The ground shakes and the doors fly open. The jailer is afraid, but Paul tells him no one has left. The jailer believes in Jesus and feeds them at his home.", [
    { from: 11, words: "Paul and his friends sail across the sea to tell more people about Jesus. They come to a city called Philippi.", seconds: SAILS_SECONDS, parts: quietSea(sailing([aboard(WHOLE, "silas", 640, 64), aboard(WHOLE, "paul", 830, 66), aboard(WHOLE, "timothy", 990, 62)], -210)) },
    { from: 13, words: "Paul sits by a river and tells the women there about Jesus. Lydia, who sells purple cloth, listens and believes.", seconds: 11, parts: [backdrop("lydia_river")] },
    { from: 15, words: "Lydia and her family are baptized. “Come and stay at my house,” she tells Paul and his friends.", seconds: 10, parts: at("flat_roof_home", someone("young_woman_joyful_plum", 126, { size: 110 }), someone("paul", 224, { size: 112, ...LEFT }), someone("silas", 294, { size: 110, ...LEFT })) },
    { from: 18, words: "In the city there is a servant girl with a bad spirit that troubles her. Paul tells it to leave her in the name of Jesus Christ, and it does!", seconds: 11, parts: at("ancient_city_street", paint(shine(236, 120, 90, "#fff3c4", 0.6), { loop: "glow" }), someone("paul", 116, { size: 114 }), someone("young_woman_standing_gold", 236, { size: 104, ...LEFT })) },
    { from: 19, words: "The men who own her are angry, because now they cannot use her to make money. They drag Paul and Silas to the rulers.", seconds: DRAGGED, parts: dragged() },
    { from: 23, words: "Paul and Silas are beaten and put in prison, even though they did nothing wrong. The jailer has to guard them.", seconds: 10, parts: jailed() },
    { from: 25, words: "Paul and Silas are locked in prison with their feet fastened. At midnight they pray and sing to God.", seconds: 11, parts: [backdrop("paul_silas_praying_in_prison")] },
    { from: 26, words: "Suddenly the ground shakes! All the doors fly open, and everyone’s chains come loose.", seconds: QUAKE, parts: quake() },
    { from: 28, words: "The jailer thinks that everyone has run away. But Paul calls out, “Do not harm yourself! We are all here!”", seconds: 11, parts: [backdrop("paul_silas_earthquake")] },
    { from: 30, words: "The jailer asks, “Sirs, what must I do to be saved?” They tell him, “Believe in the Lord Jesus and you will be saved, you and your household.”", seconds: 12, parts: whatMustIDo() },
    { from: 33, words: "That same night the jailer washes their sore backs. Then he and his whole family are baptized.", seconds: 11, parts: at("home_night", jailer("joyful", 98), put("water_pitcher", 160, 194, 46, still), someone("paul", 220, { size: 112, ...LEFT }), someone("silas", 288, { size: 110, ...LEFT })) },
    { from: 34, words: "The jailer believes in Jesus, and he feeds them at his home.", seconds: 10, parts: at("home_night", ...[["paul", 84], ["silas", 148], ["jailer_joyful", 214], ["young_woman_joyful_blue", 276]].map(([name, x]) => someone(name, x, { size: 108, y: 178, shade: false, flip: x > 180 })), put("feast_table", 180, 207, 270, { shade: false })) },
    { from: 40, words: "In the morning the rulers let Paul and Silas go free. They go back to Lydia’s house to cheer up the other believers.", seconds: 11, parts: at("flat_roof_home", ...traveling(11, [["silas", 84 - 160, 110], ["paul", 154 - 160, 112]], 160, [0.3, 5], { step: 0.55 }), someone("young_woman_joyful_plum", 252, { size: 108, ...LEFT }), someone("man_green", 318, { size: 106, ...LEFT })) },
  ]);
