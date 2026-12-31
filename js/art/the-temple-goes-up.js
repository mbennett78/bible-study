// Solomon's temple goes up, a piece at a time, for seven years (1 Kings 6:37-38).
import { backdrop, paint, someone } from "./picture-book.js";
import { fromTo, puff, timeline } from "./real-motion.js";

const LEFT = { flip: true };
export const GOES_UP = 14;
const DOWN = 34; // how much lower it stands than in the painting it was cut from
// Each piece: its picture, its place, when it comes, and from how far.
const PIECES = [
  ["temple_base", [116.3, 76.6, 192, 44.7], 0.8, 14],
  ["temple_walls", [167, 37.8, 116, 52], 3.8, 16],
  ["temple_roof", [178.7, 17.4, 92.7, 22.4], 6.8, -14],
];
const stands = ([name, [x, y, w, h], when, from]) =>
  paint(`<image href="img/kids/${name}.webp" x="${x}" y="${y + DOWN}" width="${w}" height="${h}" preserveAspectRatio="none"/>`, {
    pace: "linear", around: [x + w / 2, y + DOWN + h],
    at: timeline(GOES_UP)([0, ...fromTo(when, when + 1.6, 8), GOES_UP], (t) => {
      const s = Math.min(1, Math.max(0, (t - when) / 1.6));
      return [0, from * (1 - s) ** 2, Math.min(1, s * 1.8)];
    }),
  });
export const templeGoesUp = () => [
  backdrop("hill_country_olive_fig_trees"),
  ...PIECES.map(stands),
  ...PIECES.map(([, [x, y, w, h], when, from]) => {
    const lands = y + DOWN + h - (from < 0 ? 2 : 4);
    return puff(GOES_UP, [[x + w * 0.2, lands, 6], [x + w * 0.5, lands + 1, 7], [x + w * 0.8, lands, 6]], [x + w / 2, lands], [0, -5], 1.7, when + 1.1, 1.8);
  }),
  someone("man_blue", 122, { size: 88, y: 180, bows: true, start: 1 }), someone("youth_rust", 312, { size: 78, y: 178, ...LEFT, bows: true, start: 3.6 }),
  someone("solomon", 62, { size: 116 }),
  someone("old_man_joyful", 232, { size: 96, ...LEFT, hops: true, start: 9 }), someone("young_woman_joyful_gold", 280, { size: 94, ...LEFT, hops: true, start: 9.4 }), 
];

// Hiram's logs, tied together in rafts, float down the sea past the men who watch (1 Kings 5:8-9).
export const ON_THE_SEA = 14;
const log = (y, x) =>
  `<path d="M${x} ${y - 3.4} H ${x + 62} C ${x + 65} ${y - 3}, ${x + 65} ${y + 3}, ${x + 62} ${y + 3.4} H ${x} Z" fill="#a5613c"/><ellipse cx="${x}" cy="${y}" rx="2.4" ry="3.4" fill="#e2b483"/>`;
const RAFT = `<g stroke="#4f2c18" stroke-width="1.2" stroke-linejoin="round"><path d="M-6 9 C 10 13, 56 13, 74 8" fill="none" stroke="#eaf7fb" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>${log(-4, 6)}${log(1, 3)}${log(6, 0)}<path d="M20 -8 L 15 10 M52 -8 L 47 10" fill="none" stroke="#e8d5a4" stroke-width="2.2"/></g>`;
const floats = (x, y, size) =>
  paint(`<g transform="translate(${x} ${y}) scale(${size})">${RAFT}</g>`, {
    pace: "linear", around: [x, y],
    at: timeline(ON_THE_SEA)(fromTo(0, ON_THE_SEA, 14), (t) => [(t / ON_THE_SEA) * 88, Math.sin(t * 1.6 + x) * 1.1, 1, 1]),
  });
export const logsAtSea = () => [
  backdrop("sea_of_galilee"),
  floats(150, 84, 0.62),
  floats(62, 98, 0.95),
  someone("man_green", 60, { size: 108 }),
  someone("man_blue", 306, { size: 106, flip: true }),
];
