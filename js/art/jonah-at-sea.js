// Jonah's ship in the storm (Jonah 1:4-16). The waves lift the ship and tip it, and everyone aboard
// goes with it. Jars go over the side. Then Jonah does too, with a splash, and the wild sea grows calm.
import { backdrop, paint, put, together } from "./picture-book.js";
import { MOMENT, foam, fromTo, radians, splash, timeline } from "./real-motion.js";
import { WOOD, rain, shaded, waves } from "./scenery.js";

export const STORM_SECONDS = 12;
export const CARGO_SECONDS = 12;
export const OVERBOARD_SECONDS = 15;
const air = { shade: false };
const gone = [0, 0, 0];
const SHIP = [184, 172]; // the middle of the ship, at the water

export const ship = () => shaded(WOOD, (wood) => `<path d="M84 128 C 92 168, 130 178, 182 178 C 236 178, 270 166, 284 122 C 262 138, 226 142, 182 142 C 138 142, 104 140, 84 128 Z" fill="${wood}" stroke="#5b3a1e" stroke-width="2" stroke-linejoin="round"/><path d="M92 146 C 130 160, 236 160, 276 142" fill="none" stroke="#6f4424" stroke-width="2"/>`);
const aboard = (name, x, size, flip) => put(name, x, 158, size, { ...air, flip });

// Where the ship is on the waves at a time: up or down, and how far it tips. wild: how strong the storm is.
const tossed = (t, wild) => [2.5 * wild * Math.sin(t * 0.9), 6 * wild * Math.sin(t * 1.55), 1, 1, 6.5 * wild * Math.sin(t * 1.55 + 1.1)];
const onTheWaves = (seconds, parts, wild = () => 1) =>
  together(parts, { pace: "linear", around: SHIP, held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, seconds * 8), (t) => tossed(t, wild(t))) });
// The waves in front heave the other way.
const heaving = (seconds, wild = () => 1) =>
  together([paint(waves("storm_waves", 158), { loop: "drift", wait: 8 })], { pace: "linear", held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, seconds * 6), (t) => [0, -4 * wild(t) * Math.sin(t * 1.55 + 0.6)]) });
// Water breaking over the front of the ship each time it dips.
const breaking = (seconds, times) => times.flatMap((t, i) => splash(seconds, [i % 2 ? 268 : 98, 158], t, { high: 44, wide: 34, drops: 10 }));

// "Such a violent storm arose that the ship was in danger of breaking apart."
const storm = (people, oars = []) => [
  backdrop("storm_sea"),
  paint(rain, { loop: "rain" }),
  onTheWaves(STORM_SECONDS, [...people, paint(ship()), ...oars]),
  ...breaking(STORM_SECONDS, [1.6, 3.6, 5.7, 7.7, 9.7]),
  heaving(STORM_SECONDS),
];
export const jonahAndSailors = () => storm([aboard("jonah_worried", 150, 86), aboard("man_blue_sad", 214, 80)]);
export const rowing = () => {
  // Two long oars, pulled back together.
  const pull = { pace: "linear", held: [0, 0] };
  const oar = (x) => paint(`<path d="M${x} 134 L ${x - 38} 190" stroke="#5b3a1e" stroke-width="5.4" stroke-linecap="round"/><path d="M${x} 134 L ${x - 38} 190" stroke="#b97b45" stroke-width="3" stroke-linecap="round"/><path d="M${x - 32} 180 l-8 14 l7 4 l7 -14 Z" fill="#b97b45" stroke="#5b3a1e" stroke-width="1.5" stroke-linejoin="round"/>`, { ...pull, around: [x, 140], at: timeline(STORM_SECONDS)(fromTo(0, STORM_SECONDS, 96), (t) => [0, 0, 1, 1, 13 * Math.sin(t * 2.6)]) });
  return storm([aboard("jonah_worried", 126, 78), aboard("man_blue_sad", 186, 80), aboard("man_green_sad", 236, 80, true)], [oar(172), oar(226)]);
};

// How far the ship has moved someone who stands on it at (x, y).
const carried = (t, [x, y]) => {
  const [dx, dy, , , turn] = tossed(t, 1);
  const [a, b, r] = [x - SHIP[0], y - SHIP[1], radians(turn)];
  return [dx + a * Math.cos(r) - b * Math.sin(r) - a, dy + a * Math.sin(r) + b * Math.cos(r) - b, turn];
};
// Something thrown over the side at `start`: up, over, and into the sea.
const DIP = 171;
const over = (seconds, name, size, start, [x, y], to, high, turns, long = 1.05) =>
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

// "They threw the ship's cargo into the sea to lighten the load."
export const cargo = () => [
  backdrop("storm_sea"),
  paint(rain, { loop: "rain" }),
  onTheWaves(CARGO_SECONDS, [aboard("man_blue_sad", 148, 82), aboard("man_green_sad", 220, 82), paint(ship())]),
  ...[[1.2, "water_pitcher", 34, 318, 40], [3.6, "grain_basket", 40, 326, 34], [6, "water_pitcher", 34, 312, 44], [8.4, "grain_basket", 40, 322, 36]].flatMap(([start, name, size, to, high]) => [
    over(CARGO_SECONDS, name, size, start, [250, 136], to, high, 150),
    ...splash(CARGO_SECONDS, [to, DIP - 4], start + 0.92, { high: 40, wide: 26, drops: 10 }),
  ]),
  heaving(CARGO_SECONDS),
];

// "Then they picked up Jonah and cast him into the sea, and the raging sea grew calm."
const THROWN = 2.4;
const calmer = (t) => (t < THROWN + 2 ? 1 : Math.max(0.12, 1 - (t - THROWN - 2) / 5));
export const jonahOverboard = () => {
  const clearing = (seconds) => ({ pace: "linear", at: timeline(seconds)([0, THROWN + 2, THROWN + 6, seconds], (t) => [0, 0, t > THROWN + 3 ? 1 : 0]) });
  const fading = { pace: "linear", at: timeline(OVERBOARD_SECONDS)([0, THROWN + 1.5, THROWN + 4, OVERBOARD_SECONDS], (t) => [0, 0, t > THROWN + 3 ? 0 : 1]) };
  const jonah = timeline(OVERBOARD_SECONDS);
  return [
    backdrop("storm_sea"),
    backdrop("calm_sea", clearing(OVERBOARD_SECONDS)),
    together([paint(rain, { loop: "rain" })], fading),
    // Behind the side of the ship, so he comes up over it.
    over(OVERBOARD_SECONDS, "jonah_worried", 78, THROWN, [232, 158], 322, 48, 62, 1.3),
    onTheWaves(OVERBOARD_SECONDS, [
      put("jonah_worried", 232, 158, 78, { ...air, held: gone, at: jonah([0, THROWN - MOMENT, THROWN, OVERBOARD_SECONDS], (t) => (t < THROWN ? [0, 0, 1] : gone)) }),
      aboard("man_blue_sad", 136, 80),
      aboard("man_green_sad", 186, 80),
      paint(ship()),
    ], calmer),
    ...splash(OVERBOARD_SECONDS, [318, DIP - 6], THROWN + 1.1, { high: 86, wide: 48, drops: 20 }),
    ...splash(OVERBOARD_SECONDS, [318, DIP - 4], THROWN + 1.3, { high: 40, wide: 34, drops: 10 }),
    foam(OVERBOARD_SECONDS, [318, DIP - 4], THROWN + 1.12, 26),
    together([heaving(OVERBOARD_SECONDS, calmer)], { ...fading, held: gone }),
    paint(waves("calm_waves", 160), { loop: "drift", wait: 8, ...clearing(OVERBOARD_SECONDS) }),
  ];
};
