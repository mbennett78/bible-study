// Water that parts into two walls, for the Jordan (2 Kings 2:8, 2:14).
import { paint, put, together } from "./picture-book.js";
import { fromTo, timeline } from "./real-motion.js";
import { waves } from "./scenery.js";

export const smooth = (s) => s * s * (3 - 2 * s);
export const part = (t, start, end) => Math.min(1, Math.max(0, (t - start) / (end - start)));

// Half of the sea, ending in a wall of water. `open`: how far apart the halves are at a time, from 0
// (closed) to 1; `high`: how tall the wall stands.
const SHORE = 176;
// The water's edge on the sand.
const edge = (from, to) => fromTo(from, to, 24).map((x) => [x, SHORE - 6 + 2.2 * Math.sin(x / 13) + 1.1 * Math.sin(x / 5)]);
export function half(seconds, side, open, high, sunk = 6) {
  const times = fromTo(0, seconds, seconds * 8);
  const move = timeline(seconds);
  const [from, to] = side < 0 ? [-30, 181] : [179, 390];
  const shore = edge(from, to);
  const swell = (t) => 0.8 * Math.sin(t * 1.7 + side);
  // The end of the water stays behind the wall.
  const back = (t) => 30 * Math.min(1, open(t) * 9) + 96 * open(t);
  const [wall, x] = side < 0 ? ["parted_sea_left_wall", 150] : ["parted_sea_right_wall", 210];
  return [
    together(
      [
        together([paint(waves("calm_waves", 100), { loop: "drift" })], { within: [[from, 0], [to, 0], ...[...shore].reverse()] }),
        paint(`<path d="M${shore.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" L ")}" fill="none" stroke="#f3f7ee" stroke-width="3.4" stroke-linecap="round" opacity=".9"/>`),
      ],
      { pace: "linear", at: move(times, (t) => [side * back(t), swell(t)]) },
    ),
    put(wall, x, SHORE, 158, { shade: false, wide: true, pace: "linear", at: move(times, (t) => [side * 96 * open(t), swell(t), Math.min(1, high(t) * sunk), 0.12 + 0.88 * high(t)]) }),
  ];
}
