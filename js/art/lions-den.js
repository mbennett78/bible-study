// Daniel in the lions' den (Daniel 6:16-17), with real weight: he drops in from the opening and lands
// in a puff of dust, and the lions start. Then the great stone grinds over the opening, a little at a
// time, and drops into its place: the den shakes, dust trickles down, and the light goes out.
import { backdrop, paint, put, together } from "./picture-book.js";
import { MOMENT, fromTo, puff, shaking, timeline } from "./real-motion.js";

export const DEN_SECONDS = 14;
// When each thing happens, in seconds.
const [DROP, LANDS] = [1.4, 2.05];
const PUSHES = [4.2, 5.4, 6.6]; // each time they push the stone
const [SHUT, DARK] = [7.6, 9];

const den = timeline(DEN_SECONDS);
const HIGH = 150; // how far he falls

// Down he comes, faster and faster; his knees give a little, and he stands up.
function falling(t) {
  if (t < DROP) return [0, -HIGH, 0];
  if (t < LANDS) return [0, -HIGH * (1 - ((t - DROP) / (LANDS - DROP)) ** 2), Math.min(1, (t - DROP) / 0.1)];
  const s = t - LANDS;
  return [0, 0, 1, 1 - 0.09 * Math.exp(-s / 0.16) * Math.cos(s * 14)];
}
const gone = [0, 0, 0];
const afraid = (at) => put("daniel_troubled", 180, 184, 114, { still: true, pace: "linear", held: gone, at });
// A lion lifts its head and shoulders with a start, `late` seconds after he lands.
const startled = (late) => {
  const from = LANDS + late;
  return { pace: "linear", at: den([0, ...fromTo(from, from + 0.5, 10), DEN_SECONDS], (t) => [0, 0, 1, 1 + (t > from && t < from + 0.5 ? 0.045 * Math.sin((Math.PI * (t - from)) / 0.5) : 0)]) };
};
const lion = (x, y, size, wait, late, flip) => put("lion_fierce", x, y, size, { flip, loop: "", wait, ...startled(late) });

// The stone moves with each push, and stops again. At the end it drops the last bit.
const pushed = (t) => {
  const far = PUSHES.reduce((sum, start) => {
    const s = Math.min(1, Math.max(0, (t - start) / 0.95));
    return sum + s * s * (3 - 2 * s);
  }, 0);
  const last = Math.min(1, Math.max(0, (t - SHUT + 0.18) / 0.18));
  return [-84 * (1 - far / PUSHES.length), -3 * (1 - last ** 2)];
};

// Grit falling from the edge of the opening, from `start`, a little behind one another.
const grit = (start, spots) =>
  [0, 1].map((turn) => {
    const mine = spots.filter((_, i) => i % 2 === turn);
    const from = start + mine[0][1];
    return paint(mine.map(([x, late, r]) => `<circle cx="${x}" cy="${44 - late * 60}" r="${r}" fill="#c79a63" stroke="#7a5231" stroke-width=".6"/>`).join(""), {
      pace: "linear",
      held: [0, 0, 0],
      at: den([0, from - MOMENT, ...fromTo(from, from + 0.75, 8), from + 0.75 + MOMENT, DEN_SECONDS], (t) => (t < from || t > from + 0.75 ? [0, 0, 0] : [0, 140 * ((t - from) / 0.75) ** 2, 1])),
    });
  });

export const daniel = () => [
  together(
    [
      backdrop("lions_den"),
      put("den_stone", 175.7, 67.5, 97, { shade: false, pace: "linear", at: den([0, ...fromTo(PUSHES[0], SHUT, 70), DEN_SECONDS], pushed) }),
      // Behind the edge of the opening while he falls, so he comes out from under it.
      afraid({ ...den([0, ...fromTo(DROP, LANDS, 14)], falling), ...den([LANDS + 2 * MOMENT, DEN_SECONDS], () => gone) }),
      backdrop("lions_den_rim"),
      backdrop("lions_den_covered", { at: den([0, PUSHES[0], SHUT, DARK, DEN_SECONDS], (t) => [0, 0, t <= PUSHES[0] ? 0 : t <= SHUT ? 0.55 : 1]) }),
      lion(92, 146, 88, 2, 0.12),
      lion(270, 146, 86, 4.4, 0.2, true),
      afraid({ ...den([0, LANDS - MOMENT, ...fromTo(LANDS, LANDS + 1, 24), LANDS + 1.4], (t) => (t < LANDS ? gone : falling(t))), ...den([LANDS + 1.8, DEN_SECONDS], () => gone) }),
      put("daniel_troubled", 180, 184, 114, { loop: "breathe", wait: 3, held: [0, 0, 1], at: den([0, LANDS + 1.4, LANDS + 1.8, DEN_SECONDS], (t) => [0, 0, t > LANDS + 1.5 ? 1 : 0]) }),
      puff(DEN_SECONDS, [[158, 184, 9], [172, 187, 11], [190, 187, 11], [204, 184, 9]], [180, 187], [0, -6], 1.7, LANDS - 0.04, 1.5),
      ...PUSHES.flatMap((start, i) => grit(start + 0.2, [[138 + i * 14, 0, 1.7], [160 + i * 12, 0.22, 1.3]])),
      ...grit(SHUT, [[136, 0.02, 2.2], [152, 0.16, 1.6], [171, 0.05, 2.4], [188, 0.24, 1.5], [206, 0.1, 2.1], [218, 0.3, 1.5]]),
      lion(61, 201, 118, 5.6, 0),
      lion(300, 201, 116, 3.1, 0.07, true),
    ],
    shaking(DEN_SECONDS, SHUT, 2.6),
  ),
];
