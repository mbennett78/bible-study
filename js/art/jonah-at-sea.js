// Jonah's ship in the storm (Jonah 1:4-16). The waves lift the ship and tip it, and everyone aboard
// goes with it. Jars go over the side. Then Jonah does too, with a splash, and the wild sea grows calm.
import { backdrop, paint, put, together } from "./picture-book.js";
import { MOMENT, ease, foam, fromTo, radians, splash, timeline } from "./real-motion.js";
import { beam, rain, waves } from "./scenery.js";

export const STORM_SECONDS = 12;
export const CARGO_SECONDS = 12;
export const OVERBOARD_SECONDS = 15;
const air = { shade: false };
const gone = [0, 0, 0];
const SHIP = [184, 172]; // the middle of the ship, at the water

// The ship is one drawing, 1400 wide. A view says where it lies in the scene; spot() finds a place on it.
const view = (x, y, wide) => ({ x, y, wide, spot: (across, down) => [x + (across * wide) / 1400, y + (down * wide) / 1400] });
export const WHOLE = view(-6, 9, 372);
export const CLOSE = view(-146, -44, 620); // near enough to see everyone's face
const OPEN = view(2, 15, 330); // cut open, to see below the deck
export const drawn = (name, { x, y, wide }) => paint(`<image href="img/kids/${name}.webp" x="${x}" y="${y}" width="${wide}" height="${(wide * 720) / 1400}"/>`);
// Someone standing on the deck, `across` the ship.
export const DECK = 430;
export const aboard = (at, name, across, size, options) => put(name, ...at.spot(across, DECK), size, { ...air, loop: "breathe", wait: across % 3, ...options });
const LEFT = { flip: true };

// Where the ship is on the waves at a time: up or down, and how far it tips. wild: how strong the storm is.
const tossed = (t, wild) => [2.5 * wild * Math.sin(t * 0.9), 6 * wild * Math.sin(t * 1.55), 1, 1, 6.5 * wild * Math.sin(t * 1.55 + 1.1)];
export const onTheWaves = (seconds, parts, wild = () => 1) =>
  together(parts, { pace: "linear", around: SHIP, held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, seconds * 8), (t) => tossed(t, wild(t))) });
// The waves in front heave the other way.
export const heaving = (seconds, wild = () => 1, y = 158) =>
  together([paint(waves("storm_waves", y), { loop: "drift", wait: 8 })], { pace: "linear", held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, seconds * 6), (t) => [0, -4 * wild(t) * Math.sin(t * 1.55 + 0.6)]) });
// Water breaking over the front of the ship each time it dips.
const breaking = (seconds, times) => [64, 300].flatMap((x, side) => {
  const mine = times.filter((_, i) => i % 2 === side);
  return mine.length ? splash(seconds, [x, 184], mine, { high: 34, wide: 40, drops: 8 }) : [];
});

// "Such a violent storm arose that the ship was in danger of breaking apart."
export const storm = (parts, at = WHOLE) => [
  backdrop("storm_sea"),
  paint(rain, { loop: "rain" }),
  onTheWaves(STORM_SECONDS, [drawn("jonah_ship_storm", at), ...parts], at === WHOLE ? undefined : () => 0.55),
  ...(at === WHOLE ? [...breaking(STORM_SECONDS, [1.6, 3.6, 5.7, 7.7, 9.7]), heaving(STORM_SECONDS)] : []),
];
export const theStorm = () => storm([aboard(WHOLE, "sailor_rope_worried", 470, 66), aboard(WHOLE, "ship_captain", 800, 66), aboard(WHOLE, "sailor_worried", 1010, 66, LEFT)]);

// He sails away, over a quiet sea.
export const SAILS_SECONDS = 12;
export const sailing = (parts, from) =>
  together([drawn("jonah_ship", WHOLE), ...parts], { pace: "linear", around: SHIP, held: [0, 0], at: timeline(SAILS_SECONDS)(fromTo(0, SAILS_SECONDS, 80), (t) => [from * (1 - ease(t / 7)), 1.8 * Math.sin(t * 1.3), 1, 1, 1.3 * Math.sin(t * 1.3 + 1)]) });
export const quietSea = (...parts) => [backdrop("calm_sea"), ...parts, paint(waves("calm_waves", 166), { loop: "drift", wait: 8 })];
export const runsAway = () => quietSea(sailing([aboard(WHOLE, "sailor_rope", 440, 66), aboard(WHOLE, "jonah", 960, 68)], -210));
export const sailorsThankful = () => quietSea(paint(beam(184, 170)), sailing([aboard(WHOLE, "sailor_rope", 440, 66), aboard(WHOLE, "bearded_man_kneeling", 800, 58), aboard(WHOLE, "ship_captain", 1010, 66, LEFT)], 0));

// "So they cast lots, and the lot fell on Jonah." Little stones fall on the deck; the last one stops at his feet.
export const theLot = () => {
  const move = timeline(STORM_SECONDS);
  const stone = (start, from, to, color) => {
    const [x, y] = CLOSE.spot(to, DECK + 3);
    const far = ((from - to) * CLOSE.wide) / 1400;
    return paint(`<ellipse cx="${x}" cy="${y}" rx="5.6" ry="4.2" fill="${color}" stroke="#4a3a30" stroke-width="1.2"/>`, {
      pace: "linear",
      held: [0, 0],
      at: move([0, start - MOMENT, ...fromTo(start, start + 1.5, 24), STORM_SECONDS], (t) => {
        const s = Math.min(1, Math.max(0, (t - start) / 1.5));
        const hop = s < 0.55 ? 46 * Math.sin(Math.PI * (0.35 + (0.65 * s) / 0.55)) : 9 * Math.sin((Math.PI * (s - 0.55)) / 0.45);
        return [far * (1 - s), -Math.max(0, hop), t < start ? 0 : 1];
      }),
    });
  };
  return storm([
    aboard(CLOSE, "sailor_rope_worried", 455, 100), aboard(CLOSE, "ship_captain", 640, 104, LEFT), aboard(CLOSE, "jonah_worried", 1010, 108, LEFT),
    stone(1, 560, 700, "#d8cbb4"), stone(2.4, 560, 760, "#8d7d70"), stone(3.8, 560, 950, "#f1e6cf"),
  ], CLOSE);
};
export const jonahTells = () => storm([aboard(CLOSE, "sailor_worried", 440, 100), aboard(CLOSE, "jonah", 720, 110), aboard(CLOSE, "ship_captain", 990, 104, LEFT)], CLOSE);

// "The men rowed hard to get back to dry land, but they could not."
const LOCKS = [315, 407, 503, 599, 703, 807, 915, 1027];
// The sailors who row: the drawing, whose oar it is, and where their fist is in the drawing.
const ROWERS = [["sailor_rope_rows", 407, 0.596, 0.755], ["ship_captain_rows", 599, 0.354, 0.596], ["sailor_rows", 1027, 0.55, 0.714]];
const HULL = 124.6; // the top of the ship's side; those who sit on the benches are hidden below it
const pull = (t) => 15 * Math.sin(t * 2.6); // how far the oars are turned
export const rowing = () => {
  const stroke = (at) => timeline(STORM_SECONDS)(fromTo(0, STORM_SECONDS, 96), at);
  const oar = (across) => {
    const [x, y] = WHOLE.spot(across, 462);
    return paint(`<path d="M${x} ${y} l-27 37" stroke="#4a2a12" stroke-width="4.4" stroke-linecap="round"/><path d="M${x - 22} ${y + 28} l-14 14 l-3 9 l8 1 l12 -17 Z" fill="#d58a3c" stroke="#4a2a12" stroke-width="1.2" stroke-linejoin="round"/><path d="M${x} ${y} l-27 37" stroke="#d99449" stroke-width="2.4" stroke-linecap="round"/>`, {
      pace: "linear", held: [0, 0], around: [x, y], at: stroke((t) => [0, 0, 1, 1, pull(t)]),
    });
  };
  // They sit facing the back of the ship, and lean with the end of the oar.
  const rower = ([name, across, fistX, fistY]) => {
    const [size, feet] = [68, 137];
    const [x, y] = WHOLE.spot(across, 462);
    const up = y - (feet - size * (1 - fistY));
    const aside = (up * 27) / 37;
    return put(name, x + aside - (fistX - 0.5) * size, feet, size, {
      ...air, ...LEFT, pace: "linear", held: [0, 0],
      at: stroke((t) => {
        const turn = radians(pull(t));
        return [aside * Math.cos(turn) + up * Math.sin(turn) - aside, aside * Math.sin(turn) - up * Math.cos(turn) + up];
      }),
    });
  };
  return storm([
    aboard(WHOLE, "jonah_worried", 850, 68),
    together(ROWERS.map(rower), { within: [[40, 20], [330, 20], [330, HULL], [40, HULL]] }),
    ...LOCKS.map(oar),
  ]);
};

// How far the ship has moved someone who stands on it at (x, y).
const carried = (t, [x, y]) => {
  const [dx, dy, , , turn] = tossed(t, 1);
  const [a, b, r] = [x - SHIP[0], y - SHIP[1], radians(turn)];
  return [dx + a * Math.cos(r) - b * Math.sin(r) - a, dy + a * Math.sin(r) + b * Math.cos(r) - b, turn];
};
// Something thrown over the side at `start`: up, over, and into the sea.
export const DIP = 171;
export const over = (seconds, name, size, start, [x, y], to, high, turns, long = 1.05) =>
  put(name, x, y, size, {
    ...air,
    pace: "linear",
    around: [x, y - size / 2],
    held: gone,
    at: timeline(seconds)([0, start - MOMENT, ...fromTo(start, start + long, 16), start + long + MOMENT, seconds], (t) => {
      const s = (t - start) / long;
      if (s < 0 || s > 1) return gone;
      const drop = DIP + size * 0.6 - y; // out of sight behind the waves
      const [dx, dy, turn] = carried(start, [x, y - size / 2]);
      return [(to - x) * s + dx * (1 - s), drop * s - 4 * high * s * (1 - s) + dy * (1 - s), 1, 1, turns * s + turn * (1 - s)];
    }),
  });

// "They threw the ship's cargo into the sea... But Jonah had gone down to the lowest part of the vessel."
// First the sailors at work on the deck, then we go down to where he sleeps.
const BED = OPEN.spot(1066, 640);
const below = (seconds, parts, closer) => together(
  [
    backdrop("storm_sea"), paint(rain, { loop: "rain" }),
    onTheWaves(seconds, [drawn("jonah_ship_inside", OPEN), ...parts], () => 0.6),
    heaving(seconds, () => 0.6, 169),
  ],
  { pace: "linear", around: BED, held: [0, 0, 1, closer(seconds)], at: timeline(seconds)(fromTo(0, seconds, 60), (t) => [(closer(t) - 1) * -58, (closer(t) - 1) * -34, 1, closer(t)]) },
);
const inBed = (options) => put("jonah_asleep", BED[0], BED[1] + 6, 62, { ...air, loop: "breathe", ...options });
export const cargo = () => {
  const [x, y] = OPEN.spot(1120, DECK);
  return [below(CARGO_SECONDS, [
    inBed(), aboard(OPEN, "ship_captain", 470, 60), aboard(OPEN, "sailor_worried", 760, 60), aboard(OPEN, "sailor_rope_worried", 960, 60),
    ...[[0.8, "water_pitcher", 30, 341, 34], [2.4, "grain_basket", 34, 344, 30], [4, "water_pitcher", 30, 340, 36]].flatMap(([start, name, size, to, high]) => [
      over(CARGO_SECONDS, name, size, start, [x, y], to, high, 150),
      ...splash(CARGO_SECONDS, [to, DIP - 2], start + 0.95, { high: 34, wide: 22, drops: 10 }),
    ]),
  ], (t) => 1 + 1.15 * ease((t - 6) / 2.6))];
};
// "How can you sleep? Get up and call upon your God."
export const WAKES_SECONDS = 10;
export const captainWakesHim = () => {
  const wakes = timeline(WAKES_SECONDS);
  const UP = 5;
  return [below(WAKES_SECONDS, [
    inBed({ held: gone, at: wakes([0, UP, UP + 0.5, WAKES_SECONDS], (t) => [0, 0, t > UP ? 0 : 1]) }),
    put("jonah_worried", BED[0] - 2, BED[1] + 4, 45, { ...air, loop: "breathe", at: wakes([0, UP, UP + 0.5, WAKES_SECONDS], (t) => [0, 0, t > UP ? 1 : 0]) }),
    put("ship_captain", ...OPEN.spot(860, 662), 45, { ...air, ...LEFT, loop: "breathe" }),
  ], () => 2.15)];
};

// "Then they picked up Jonah and cast him into the sea, and the raging sea grew calm."
const THROWN = 2.4;
const JONAH_AT = WHOLE.spot(940, DECK);
const calmer = (t) => (t < THROWN + 2 ? 1 : Math.max(0.12, 1 - (t - THROWN - 2) / 5));
export const jonahOverboard = () => {
  const clearing = (seconds) => ({ pace: "linear", at: timeline(seconds)([0, THROWN + 2, THROWN + 6, seconds], (t) => [0, 0, t > THROWN + 3 ? 1 : 0]) });
  const fading = { pace: "linear", at: timeline(OVERBOARD_SECONDS)([0, THROWN + 1.5, THROWN + 4, OVERBOARD_SECONDS], (t) => [0, 0, t > THROWN + 3 ? 0 : 1]) };
  const jonah = timeline(OVERBOARD_SECONDS);
  return [
    backdrop("storm_sea"),
    backdrop("calm_sea", clearing(OVERBOARD_SECONDS)),
    together([paint(rain, { loop: "rain" })], fading),
    onTheWaves(OVERBOARD_SECONDS, [
      drawn("jonah_ship_storm", WHOLE),
      put("jonah_worried", ...JONAH_AT, 66, { ...air, held: gone, at: jonah([0, THROWN - MOMENT, THROWN, OVERBOARD_SECONDS], (t) => (t < THROWN ? [0, 0, 1] : gone)) }),
      aboard(WHOLE, "sailor_rope_worried", 640, 66),
      aboard(WHOLE, "ship_captain", 800, 66, LEFT),
    ], calmer),
    over(OVERBOARD_SECONDS, "jonah_worried", 66, THROWN, JONAH_AT, 306, 44, 80, 1.3),
    ...splash(OVERBOARD_SECONDS, [306, DIP - 6], THROWN + 1.1, { high: 86, wide: 48, drops: 20 }),
    ...splash(OVERBOARD_SECONDS, [306, DIP - 4], THROWN + 1.3, { high: 40, wide: 34, drops: 10 }),
    foam(OVERBOARD_SECONDS, [306, DIP - 4], THROWN + 1.12, 26),
    together([heaving(OVERBOARD_SECONDS, calmer)], { ...fading, held: gone }),
    paint(waves("calm_waves", 160), { loop: "drift", wait: 8, ...clearing(OVERBOARD_SECONDS) }),
  ];
};
