// Movement with weight, for the pages that play out a whole moment (js/art/goliath-falls.js,
// js/art/tablets-break.js): timelines written in seconds, dust that puffs up, and ground that shakes.
import { paint } from "./picture-book.js";

export const MOMENT = 0.002;
export const radians = (turn) => (turn * Math.PI) / 180;
export const fromTo = (from, to, steps) => Array.from({ length: steps + 1 }, (_, i) => from + ((to - from) * i) / steps);

// A timeline (see picture-book.js) for a page of `seconds`, from times in seconds.
export const timeline = (seconds) => (times, look) => Object.fromEntries(times.map((t) => [`${+((t * 100) / seconds).toFixed(2)}`, look(t)]));

// Puffs of dust, side by side: [x, y, size].
const dust = (puffs) => {
  const round = (grow, color) => puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + grow}" fill="${color}"/>`).join("");
  return round(1.5, "#b58d5e") + round(0, "#e9cfa0") + puffs.map(([x, y, r]) => `<circle cx="${x - r * 0.2}" cy="${y - r * 0.25}" r="${r * 0.62}" fill="#f6e4c0"/>`).join("");
};
// Dust that flies up from (x, y) at `start`, drifts by (dx, dy) as it grows `big`, and settles.
export const puff = (seconds, puffs, [x, y], [dx, dy], big, start, long = 1.9) =>
  paint(dust(puffs), {
    pace: "linear",
    around: [x, y],
    at: timeline(seconds)([0, ...fromTo(start, start + long, 14), seconds], (t) => {
      const s = Math.min(1, Math.max(0, (t - start) / long));
      const out = 1 - (1 - s) ** 3;
      return [dx * out, dy * out, t < start || s === 1 ? 0 : Math.min(1, s * 14) * (1 - s ** 2), 0.7 + (big - 0.7) * out];
    }),
  });

// The whole scene shakes when something heavy lands at `when`. It is drawn a little larger, so its edges
// never show.
const LARGER = 1.035;
export const shaking = (seconds, when, strong = 3) => ({
  pace: "linear",
  around: [180, 100],
  held: [0, 0, 1, LARGER],
  at: timeline(seconds)([0, ...fromTo(when, when + 1.3, 40), seconds], (t) => {
    const s = t - when;
    const strength = s < 0 ? 0 : strong * Math.exp(-s / 0.28);
    return [strength * 0.5 * Math.sin(s * 47), strength * Math.sin(s * 38), 1, LARGER];
  }),
});
