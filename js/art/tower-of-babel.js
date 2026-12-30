// The tower of Babel goes up step by step (Genesis 11:3-4).
import { backdrop, paint, put, someone } from "./picture-book.js";
import { puff } from "./real-motion.js";
import { tower } from "./scenery.js";

const LEFT = { flip: true };

// A pile of new bricks; (x, y) is the middle of its foot.
const BRICKS = ["#d9a062", "#c98a4e", "#e3b075", "#cf9558"];
export const bricks = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="42" ry="4" fill="#3a2414" opacity=".25"/>${[4, 3, 2].flatMap((n, row) =>
  Array.from({ length: n }, (_, i) => {
    const left = (i - n / 2) * 19;
    const top = -(row + 1) * 10;
    return `<path d="M${left} ${top} l 4 -4 h 18 l -4 4 Z" fill="#efc793" stroke="#5b3a1e" stroke-width="1" stroke-linejoin="round"/><rect x="${left}" y="${top}" width="18" height="10" rx="1.5" fill="${BRICKS[(i + row * 2) % 4]}" stroke="#5b3a1e" stroke-width="1.2"/>`;
  }),
).join("")}</g>`;

export const RISES = 14;
export const towerRises = () => {
  const [x, y] = [184, 174];
  // Each step settles into place, with a little dust where it lands.
  const step = (n) => {
    const start = (n - 1) * 3;
    const at = (second) => +((second / RISES) * 100).toFixed(1);
    return n === 1 ? paint(tower(x, y, 1)) : paint(tower(x, y, n), { at: { [`0-${at(start)}`]: [0, -7, 0], [at(start + 0.5)]: [0, -4, 1], [`${at(start + 1)}-100`]: [0, 0, 1] } });
  };
  const dust = (n) => puff(RISES, [[x - 50 + n * 9, y - n * 24 + 26, 4], [x, y - n * 24 + 26, 5], [x + 50 - n * 9, y - n * 24 + 26, 4]], [x, y - n * 24 + 28], [8, -5], 1.6, (n - 1) * 3 + 0.9, 1.3);
  return [backdrop("wilderness_desert_road"),
    step(1), step(2), dust(2), step(3), dust(3), step(4), dust(4),
    paint(bricks(286, 184, 0.9)),
    someone("man_green", 54, { size: 100, talks: true, start: 1 }),
    someone("youth_rust", 108, { size: 88, bows: true, start: 3 }),
    someone("joshua", 336, { size: 100, ...LEFT, bows: true, start: 5.5 }),
    put("water_pitcher", 238, 195, 34, { loop: "" }),
  ];
};
