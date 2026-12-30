// Jacob wrestles all night, and limps away at sunrise with a new name (Genesis 32:22-32).
import { backdrop, paint, put, together } from "./picture-book.js";
import { fromTo, puff, timeline } from "./real-motion.js";
import { shine } from "./scenery.js";

const air = { shade: false, loop: "" };
export const WRESTLES = 14;
export const wrestles = () => {
  const dawn = 10;
  const pushes = (t) => 15 * Math.sin(t * 0.95) + 5 * Math.sin(t * 2.3);
  const times = fromTo(0, WRESTLES, 84);
  // Each leans into the other; whoever is pushed back leans less.
  const leans = (side) => (t) => [pushes(t), -1.4 * Math.abs(Math.sin(t * 3.1 + side)), 1, 1, side * (9 + 4 * Math.sin(t * 0.95 + (side > 0 ? 0 : Math.PI)))];
  // An arm that reaches out and holds on: sleeve, cuff and hand, from the shoulder to (hx, hy).
  const arm = (x, y, hx, hy, sleeve, edge) => {
    const [mx, my] = [x + (hx - x) * 0.72, y + (hy - y) * 0.72];
    const limb = (to, w, color) => `<path d="M${x} ${y} Q ${(x + to[0]) / 2} ${(y + to[1]) / 2 + 5} ${to[0]} ${to[1]}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
    return paint(`${limb([hx, hy], 9.4, "#5b3420")}${limb([hx, hy], 7.4, "#e0a878")}${limb([mx, my], 15, edge)}${limb([mx, my], 12.4, sleeve)}<circle cx="${hx}" cy="${hy}" r="5.6" fill="#e0a878" stroke="#5b3420" stroke-width="1.3"/>`);
  };
  const holds = (name, x, y, size, side, flip, reach) =>
    together([put(name, x, y, size, { ...air, flip }), reach], { pace: "linear", around: [x, y], held: leans(side)(2), at: timeline(WRESTLES)(times, leans(side)) });
  return [
    backdrop("hills_dusk"), backdrop("hills_night", { held: [0, 0, 1], at: timeline(WRESTLES)([0, dawn, WRESTLES - 0.6, WRESTLES], (t) => [0, 0, t <= dawn ? 1 : 0]) }),
    paint(`<ellipse cx="188" cy="193" rx="66" ry="6" fill="#2c2438" opacity=".34"/>`),
    holds("young_man_standing", 228, 192, 122, -1, true, arm(214, 143, 180, 138, "#e9d9b6", "#5b3420")), holds("jacob_wrestling", 154, 194, 124, 1, false, arm(168, 147, 209, 150, "#efe0c0", "#5b3420")),
    ...[2, 5.2, 8.4].map((when, i) => puff(WRESTLES, [[170, 192, 5], [184, 194, 6], [200, 192, 5]], [184, 193], [i % 2 ? 14 : -14, -5], 1.9, when, 1.8)),
  ];
};

// "The sun rose above him... and he was limping because of his hip."
export const LIMPS = 13;
export const limps = () => {
  const stops = 11.4;
  const beat = 1.5; // two uneven steps: a slow, careful one on the sore side
  const walks = (t) => {
    if (t >= stops) return [170, 0, 1, 1, 0];
    const s = (t % beat) / beat;
    const sore = s < 0.62;
    const p = sore ? s / 0.62 : (s - 0.62) / 0.38;
    return [(170 * t) / stops, -(sore ? 1 : 3.4) * Math.sin(p * Math.PI), 1, 1, sore ? 7 * Math.sin(p * Math.PI) : -2 * Math.sin(p * Math.PI)];
  };
  return [
    backdrop("desert_road_dawn"),
    paint(shine(250, 58, 74, "#fff0b4", 0.95), { pace: "linear", held: [0, 0], at: timeline(LIMPS)([0, 9, LIMPS], (t) => [0, t >= 9 ? 0 : 26, t >= 9 ? 1 : 0.4]) }),
    together([put("jacob", 84, 194, 124, { loop: "" })], { pace: "linear", around: [84, 194], held: [86, 0], at: timeline(LIMPS)([...fromTo(0, stops, 76), LIMPS], walks) }),
  ];
};
