// Paul's shipwreck (Acts 27), on the same painted ship as Jonah's: a storm that lasts two weeks, an
// angel's promise, a meal on deck, and then everyone comes safely to land.
import { CLOSE, DECK, DIP, WHOLE, aboard, drawn, heaving, onTheWaves, over, quietSea, sailing, storm } from "./jonah-at-sea.js";
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { MOMENT, ease, foam, fromTo, springs, splash, timeline, walking } from "./real-motion.js";
import { beam, shadow, shine } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false };
const still = { loop: "" };
const SECONDS = 12;
const night = paint(shadow(0.4));
const near = (who, size = 104) => who.map(([name, across, options]) => aboard(CLOSE, name, across, size, options));

const setsSail = () => quietSea(sailing([aboard(WHOLE, "sailor_rope", 420, 66), aboard(WHOLE, "soldier_standing", 760, 68), aboard(WHOLE, "paul", 960, 68)], -210));

// He walks over from the soldier's side to his friends in Sidon (27:3).
const visitsFriends = () => [backdrop("ancient_city_street"),
  someone("soldier_standing", 52, { size: 108 }),
  someone("young_woman_joyful_gold", 252, { size: 106, ...LEFT }), someone("man_green", 318, { size: 108, ...LEFT }),
  walking(SECONDS, [put("paul", 104, 195, 110, still)], [[1, 104, 195], [4, 186, 195]], { step: 0.55, hop: 1.6, held: [82, 0] }),
];
// In the harbor, before they sail on (27:9-12).
const warnsThem = () => [backdrop("calm_sea"),
  onTheWaves(SECONDS, [drawn("jonah_ship", CLOSE), aboard(CLOSE, "soldier_standing", 480, 104), aboard(CLOSE, "paul_sad", 730, 108), aboard(CLOSE, "ship_captain", 1010, 104, LEFT)], () => 0.22)];

const wildWind = () => storm([aboard(WHOLE, "sailor_rope_worried", 440, 66), aboard(WHOLE, "soldier_standing", 740, 66), aboard(WHOLE, "paul_sad", 900, 68), aboard(WHOLE, "sailor_worried", 1040, 66, LEFT)]);
const throwsCargo = () => {
  const [x, y] = WHOLE.spot(1090, DECK);
  return [
    ...storm([aboard(WHOLE, "ship_captain", 600, 66), aboard(WHOLE, "sailor_rope_worried", 860, 66), aboard(WHOLE, "sailor_worried", 1010, 66)]).slice(0, -1),
    ...[[1.2, "grain_basket", 34, 336, 34], [3.6, "water_pitcher", 32, 330, 38], [6, "grain_basket", 34, 338, 30]].flatMap(([start, name, size, to, high]) => [
      over(SECONDS, name, size, start, [x, y], to, high, 150),
      ...splash(SECONDS, [to, DIP - 2], start + 0.95, { high: 38, wide: 24, drops: 10 }),
    ]),
    heaving(SECONDS),
  ];
};
const noHope = () => [...storm(near([["man_blue_sad", 460], ["youth_rust_sad", 640], ["sailor_worried", 1010, LEFT]]), CLOSE), paint(shadow(0.22))];

// "Last night an angel of the God to whom I belong stood beside me." (27:23)
const ANGEL = [226, 100];
const angelComes = () => {
  const appears = { held: [0, 0, 1], at: timeline(SECONDS)([0, 1.6, 3.4, SECONDS], (t) => [0, 0, t > 2 ? 1 : 0]) };
  return [...storm([], CLOSE), night,
    paint(shine(...ANGEL, 118, "#ffe9a8", 1), { ...appears, loop: "glow" }),
    onTheWaves(SECONDS, [aboard(CLOSE, "paul", 600, 108), together([aboard(CLOSE, "angel_standing", 850, 122, LEFT)], appears)], () => 0.55)];
};
const beBrave = () => storm(near([["youth_rust", 450], ["paul", 660, { size: 110 }], ["soldier_standing", 860, LEFT], ["sailor_worried", 1040, LEFT]], 100), CLOSE);

// "They dropped four anchors from the stern and prayed for daybreak." The stern is where the little house is.
const ANCHOR = `<g fill="none" stroke="#3c3a3d" stroke-width="3.4" stroke-linecap="round"><path d="M0 -17 V 5 M-6 -11 H 6 M-10 -3 C -9 7, 9 7, 10 -3"/><circle cx="0" cy="-20" r="2.6" stroke-width="2.200"/></g>`;
const anchorsDrop = () => {
  const drops = [[1.2, 66], [2.6, 46], [4, 88], [5.4, 28]];
  const from = 122;
  return [
    ...storm([aboard(WHOLE, "ship_captain", 420, 66, { ...LEFT, loop: "" }), aboard(WHOLE, "sailor_rope_worried", 560, 66, { ...LEFT, loop: "" }), aboard(WHOLE, "paul_praying", 830, 58), aboard(WHOLE, "young_man_kneeling_blue", 1010, 58, { ...LEFT, loop: "" })]).slice(0, -1),
    ...drops.flatMap(([start, x]) => {
      const fall = (t) => Math.min(1, Math.max(0, (t - start) / 0.8)) ** 1.8;
      const times = [0, start - MOMENT, ...fromTo(start, start + 0.8, 14), SECONDS];
      return [
        paint(`<path d="M${x} ${from - 78} V ${from}" stroke="#c9a26a" stroke-width="2.200"/>`, { pace: "linear", held: [0, 60], at: timeline(SECONDS)(times, (t) => [0, 78 * fall(t), t < start ? 0 : 1, 1, 0, from + 78]) }),
        paint(ANCHOR, { pace: "linear", around: [0, 0], held: [x, 210, 0], at: timeline(SECONDS)(times, (t) => [x, from + 78 * fall(t), t < start ? 0 : 1]) }),
        ...splash(SECONDS, [x, DIP], start + 0.62, { high: 36, wide: 20, drops: 8 }),
      ];
    }),
    heaving(SECONDS), night,
  ];
};
const eats = () => {
  const [sky, ...ship] = storm([
    ...near([["youth_rust", 455], ["soldier_standing", 860, LEFT], ["sailor_rope", 1050, LEFT]], 100), aboard(CLOSE, "paul", 650, 110),
    put("flatbread_plate", ...CLOSE.spot(755, DECK + 6), 30, air),
  ], CLOSE);
  return [sky, paint(beam(150, 190, "#ffe0a0"), { loop: "glow" }), ...ship];
};

// The ship runs for the beach, hits the sand and stops with a jolt; then the waves pound it (27:39-41).
const HIT = 5;
const SAND = `<path d="M206 200 C 240 160, 296 142, 372 134 V 200 Z" fill="#e2bd7c" stroke="#a97f45" stroke-width="1.600"/><path d="M286 160 C 306 151, 332 146, 366 143" fill="none" stroke="#f3dca8" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
const runsAground = () => [
  backdrop("storm_sea"), paint(beam(300, 200, "#ffe9bd")), paint(SAND),
  together([drawn("jonah_ship", WHOLE), aboard(WHOLE, "sailor_rope_worried", 440, 66), aboard(WHOLE, "soldier_standing", 760, 66), aboard(WHOLE, "paul_sad", 930, 68)], {
    pace: "linear", around: [330, 176], held: [-10, 0, 1, 0.9, -4],
    at: timeline(SECONDS)(fromTo(0, SECONDS, SECONDS * 9), (t) => {
      const sails = Math.min(1, t / HIT);
      return [-150 + 140 * sails, t < HIT ? 3 * Math.sin(t * 2) : 0, 1, 0.9, (t < HIT ? 3 * Math.sin(t * 1.9) : -4 * ease((t - HIT) / 0.4)) + 2.2 * springs([[HIT, 1.6], [7.4, 0.8], [9.6, 0.8]], t)];
    }),
  }),
  foam(SECONDS, [318, 172], HIT, 34), ...splash(SECONDS, [316, 172], HIT, { high: 60, wide: 44, drops: 14 }),
  ...splash(SECONDS, [36, 168], [7.4, 9.6], { high: 90, wide: 46, drops: 16 }),
  heaving(SECONDS, (t) => (t < HIT ? 0.6 : 0.9), 166),
];

// Those who can swim jump first; the rest hold on to boards (27:43-44).
const BOARD = (x, y) => paint(`<path d="M${x - 26} ${y} l50 -5 l3 8 l-50 6 Z" fill="#a9713d" stroke="#5a371f" stroke-width="1.600" stroke-linejoin="round"/><path d="M${x - 18} ${y + 3} l34 -4" stroke="#7d4f28" stroke-width="1.200"/>`);
const swims = (parts, [x, y], from, far, pace) =>
  together(parts, { pace: "linear", around: [x, y], held: [far * 0.6, 0], at: timeline(SECONDS)(fromTo(0, SECONDS, 84), (t) => [far * Math.min(1, Math.max(0, (t - from) / (SECONDS - from))), 3 * Math.sin(t * 1.7 + pace), t < from ? 0 : 1, 1, 3 * Math.sin(t * 1.7 + pace + 1)]) });
const inWater = (name, x, y, size, options) => together([put(name, x, y + size * 0.4, size, { ...air, ...still, ...options })], { held: [0, 0, 1, 1, 0, y], at: timeline(SECONDS)([0, SECONDS], () => [0, 0, 1, 1, 0, y]) });
const jumps = [[1, "sailor_rope", 268, 1010], [3.4, "youth_rust", 214, 900]];
const everyoneSwims = () => [
  backdrop("storm_sea"), paint(beam(300, 200, "#ffe9bd")), paint(SAND),
  together([
    drawn("jonah_ship_storm", WHOLE), aboard(WHOLE, "soldier_standing", 640, 66), aboard(WHOLE, "paul", 760, 68),
    ...jumps.map(([when, name, , across]) => put(name, ...WHOLE.spot(across, DECK), 66, { ...air, ...still, held: [0, 0, 0], at: timeline(SECONDS)([0, when - MOMENT, when, SECONDS], (t) => [0, 0, t < when ? 1 : 0]) })),
  ], { around: [330, 176], held: [-70, 0, 1, 0.78, -4], at: timeline(SECONDS)([0, SECONDS], () => [-70, 0, 1, 0.78, -4]) }),
  ...jumps.map(([when, name, to]) => over(SECONDS, name, 52, when, [to - 40, 118], to, 20, 60, 1)),
  heaving(SECONDS, () => 0.5, 150),
  ...jumps.flatMap(([when, name, to]) => [
    ...splash(SECONDS, [to, 164], when + 0.75, { high: 52, wide: 34, drops: 14 }),
    swims([inWater(name, to, 174, 56)], [to, 174], when + 1.05, to > 240 ? 66 : 40, when),
  ]),
  swims([inWater("sailor_worried", 60, 178, 60), BOARD(66, 176)], [60, 178], 0, 110, 0.4),
  swims([inWater("young_man_standing", 150, 188, 60), BOARD(156, 186)], [150, 188], 0, 24, 2),
];

const PAGES = [
  { from: 1, words: "Paul is a prisoner, and he has to go to Rome. An officer named Julius takes him there on a ship.", seconds: SECONDS, parts: setsSail() },
  { from: 3, words: "The next day they stop at a town called Sidon. Julius is kind to Paul and lets him visit his friends.", seconds: SECONDS, parts: visitsFriends() },
  { from: 9, words: "The trip is slow, and the stormy time of year has come. Paul warns them that it is not safe to go on. They do not listen.", seconds: SECONDS, parts: warnsThem() },
  { from: 14, words: "Whoosh! A wild wind rushes down on them. They cannot steer the ship, so the storm pushes them along.", seconds: SECONDS, parts: wildWind() },
  { from: 18, words: "The waves toss the ship up and down. The men throw things into the sea to make it lighter.", seconds: SECONDS, parts: throwsCargo() },
  { from: 20, words: "For many days they cannot see the sun or the stars. They stop hoping that they will be saved.", seconds: SECONDS, parts: noHope() },
  { from: 23, words: "But in the night, God sends an angel to stand beside Paul. “Do not be afraid, Paul,” the angel says.", seconds: SECONDS, parts: angelComes() },
  { from: 25, words: "Paul tells the others to be brave. The ship will be lost, but every one of them will live. “I believe God,” he says.", seconds: SECONDS, parts: beBrave() },
  { from: 27, words: "Two weeks go by. One night the sailors can tell that land is near. They drop four anchors and pray for morning.", seconds: SECONDS, parts: anchorsDrop() },
  { from: 33, words: "Paul tells everyone to eat. He takes bread and thanks God in front of them all. Now they feel braver, and they eat too.", seconds: SECONDS, parts: eats() },
  { from: 39, words: "In the morning they see a beach! They sail toward it, but, crunch! The ship gets stuck in the sand, and the waves start to break it.", seconds: SECONDS, parts: runsAground() },
  { from: 43, words: "Julius wants to keep Paul safe. He tells everyone who can swim to jump in first. The others hold on to boards.", seconds: SECONDS, parts: everyoneSwims() },
  { from: 44, words: "All 276 of them come safely to land. Not one person is lost, just as God promised!", seconds: SECONDS, parts: [backdrop("paul_shipwreck")] },
];

export const paulsShipwreck = (chapter) =>
  storybook(chapter, "shipwreck", "Paul sails through a terrible storm, and the people on the ship are afraid. At night an angel tells Paul not to be afraid. The ship breaks apart on the sand, and every person gets safely to shore.", PAGES);
