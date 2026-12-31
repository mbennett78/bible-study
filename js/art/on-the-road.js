// A long walk down one road. The road is painted in parts that follow one another, and the view moves
// along it: what is far off grows slowly, and the stones and trees close by come nearer and go past.
import { backdrop, paint, together } from "./picture-book.js";
import { fromTo, onFoot, timeline } from "./real-motion.js";
import { shadow } from "./scenery.js";

// Each part of the road, and the point where it meets the sky.
export const GREEN_ROAD = [["orchard_road", 243, 68], ["hills_road", 187, 62], ["river_road", 140, 70]];
export const DESERT_ROAD = [["desert_palm_road", 160, 71], ["desert_bend", 260, 79], ["desert_oasis", 125, 73]];
const CLOSER = 1.6; // how much nearer they come before the next part begins
const FADE = 0.9;

const view = (seconds, parts, stops) =>
  parts.map(([place, x, y], i) => {
    const share = stops / parts.length;
    const [from, to] = [i * share - (i ? FADE / 2 : 0), (i + 1) * share + FADE / 2];
    const near = (t) => CLOSER ** ((Math.min(stops, Math.max(from, t)) - from) / share);
    const times = [0, ...(i ? [from, from + FADE] : []), ...fromTo(Math.max(0, from), Math.min(to, stops), 14), Math.min(to, seconds) + 0.02, seconds];
    return backdrop(place, {
      pace: "linear",
      around: [x, y],
      held: [0, 0, i ? 0 : 1],
      at: timeline(seconds)([...new Set(times)].filter((t) => t >= 0 && t <= seconds).sort((a, b) => a - b), (t) => [0, 0, (i && t <= from) || (i < parts.length - 1 && t > to) ? 0 : 1, near(t)]),
    });
  });

// who: [name, x, size, y], and `carries` and `behind`, more parts that go with them, in front or behind. They walk where they are while the road
// goes by, and stop at the end. `night` is what shines in a night sky (shapes, as in scenery.js); `behind` are those who follow far off.
export const downTheRoad = (seconds, parts, who, { step = 0.55, hop = 1.8, night = "", behind = [] } = {}) => {
  const stops = seconds - 0.8;
  return [
    ...view(seconds, parts, stops),
    ...(night ? [paint(shadow(0.58)), paint(night, { loop: "glow" })] : []),
    ...behind,
    ...who.map(([name, x, size, y = 194, carries = [], behind = []], i) => {
      const beat = step * (1 + 0.06 * ((i * 2) % 3));
      const at = (t) => {
        const s = ((t + i * 0.17) / beat) * Math.PI;
        return t >= stops ? [0, 0, 1, 1, 0] : [5 * Math.sin(t * 0.5 + i), -hop * Math.abs(Math.sin(s)), 1, 1, 2.2 * Math.sin(s)];
      };
      return together([...behind, ...onFoot(seconds, name, x, y, size, [0, stops]), ...carries], { pace: "linear", around: [x, y], at: timeline(seconds)(fromTo(0, seconds, Math.round(seconds * 9)), at) });
    }),
  ];
};
