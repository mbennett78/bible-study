// The tower of Babel goes up step by step (Genesis 11:3-4).
import { backdrop, paint, put, someone } from "./picture-book.js";
import { WORKS, carries, effort } from "./baby-moses.js";
import { seenFrom } from "./camera.js";
import { puff } from "./real-motion.js";
import { tower, prop } from "./scenery.js";

// A pile of new bricks; (x, y) is the middle of its foot.
export const bricks = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${prop("bricks", -46, -38, 92, 46)}</g>`;

export const RISES = WORKS;
export const towerRises = () => {
  const [x, y] = [184, 174];
  // Each step settles into place, with a little dust where it lands.
  const step = (n) => {
    const start = (n - 1) * 3;
    const at = (second) => +((second / RISES) * 100).toFixed(1);
    return n === 1 ? paint(tower(x, y, 1)) : paint(tower(x, y, n), { at: { [`0-${at(start)}`]: [0, -7, 0], [at(start + 0.5)]: [0, -4, 1], [`${at(start + 1)}-100`]: [0, 0, 1] } });
  };
  const dust = (n) => puff(RISES, [[x - 50 + n * 9, y - n * 24 + 26, 4], [x, y - n * 24 + 26, 5], [x + 50 - n * 9, y - n * 24 + 26, 4]], [x, y - n * 24 + 28], [8, -5], 1.6, (n - 1) * 3 + 0.9, 1.3);
  // Everyone works: some lay bricks beside the tower, and others bring them more.
  const lays = (px, py, size, start, options) => put("man_lays_bricks", px, py, size, { loop: "", at: effort(start, 3.6), pace: "linear", around: [px - size * 0.3, py], ...options });
  return [seenFrom([184, 138, 1.45], [180, 100, 1], [
    backdrop("wilderness_desert_road"),
    lays(100, 162, 46, 1.6), lays(268, 164, 46, 2.8, { flip: true }),
    step(1), step(2), dust(2), step(3), dust(3), step(4), dust(4),
    carries("man_lifts_brick", [-40, 122], 178, 62, [0.3, 8.6]),
    carries("woman_carries_clay", [400, 246], 180, 62, [1.4, 10.6], { flip: true }),
    paint(bricks(300, 192, 0.9)),
    someone("joshua", 338, { size: 100, flip: true, talks: true, start: 5.5 }),
    lays(70, 197, 92, 0.6),
  ])];
};
