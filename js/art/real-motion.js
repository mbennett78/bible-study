// Movement with weight, for the pages that play out a whole moment (js/art/goliath-falls.js,
// js/art/tablets-break.js): timelines written in seconds, dust that puffs up, and ground that shakes.
import { paint, put, together } from "./picture-book.js";

export const MOMENT = 0.002;
export const radians = (turn) => (turn * Math.PI) / 180;
export const fromTo = (from, to, steps) => Array.from({ length: steps + 1 }, (_, i) => from + ((to - from) * i) / steps);

// Slowly at first, faster, and slowly to a stop: from 0 to 1.
export const ease = (s) => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, s)))) / 2;

// A timeline (see picture-book.js) for a page of `seconds`, from times in seconds.
export const timeline = (seconds) => (times, look) => Object.fromEntries(times.map((t) => [`${+((t * 100) / seconds).toFixed(2)}`, look(t)]));

// Puffs of dust or spray, side by side: [x, y, size]. Their colors: edge, middle, light.
const DUST = ["#b58d5e", "#e9cfa0", "#f6e4c0"];
const cloud = (puffs, [edge, middle, light]) => {
  const round = (grow, color) => puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + grow}" fill="${color}"/>`).join("");
  return round(1.5, edge) + round(0, middle) + puffs.map(([x, y, r]) => `<circle cx="${x - r * 0.2}" cy="${y - r * 0.25}" r="${r * 0.62}" fill="${light}"/>`).join("");
};
// A puff that flies up from (x, y) at `start`, drifts by (dx, dy) as it grows `big`, and settles.
export const puff = (seconds, puffs, [x, y], [dx, dy], big, start, long = 1.9, colors = DUST) =>
  paint(cloud(puffs, colors), {
    pace: "linear",
    around: [x, y],
    at: timeline(seconds)([0, ...fromTo(start, start + long, 14), seconds], (t) => {
      const s = Math.min(1, Math.max(0, (t - start) / long));
      const out = 1 - (1 - s) ** 3;
      return [dx * out, dy * out, t < start || s === 1 ? 0 : Math.min(1, s * 14) * (1 - s ** 2), 0.7 + (big - 0.7) * out];
    }),
  });

// Drops of water thrown up from (x, y) at `start`: up, out, and down again, `high` at the most.
const HANGS = 1.15; // seconds in the air, for the highest
export const splash = (seconds, [x, y], start, { high = 70, wide = 80, drops = 16 } = {}) =>
  Array.from({ length: drops }, (_, i) => {
    const side = (i / (drops - 1)) * 2 - 1; // from the left to the right
    const up = high * (1 - 0.6 * side * side) * (0.62 + 0.38 * ((i * 7) % 5) / 4);
    const long = HANGS * Math.sqrt(up / high);
    const from = start + 0.02 * ((i * 5) % 7);
    const r = 1.6 + ((i * 3) % 4) * 0.8;
    return paint(`<path d="M${x} ${y - r * 2} C ${x + r * 0.7} ${y - r}, ${x + r} ${y - r * 0.4}, ${x + r} ${y} A ${r} ${r} 0 1 1 ${x - r} ${y} C ${x - r} ${y - r * 0.4}, ${x - r * 0.7} ${y - r}, ${x} ${y - r * 2} Z" fill="#f3f7ee" stroke="#4f9fb4" stroke-width=".7"/>`, {
      pace: "linear",
      around: [x, y],
      held: [0, 0, 0],
      at: timeline(seconds)([0, from - MOMENT, ...fromTo(from, from + long, 10), from + long + MOMENT, seconds], (t) => {
        const s = (t - from) / long;
        return s < 0 || s > 1 ? [0, 0, 0] : [side * wide * s, -4 * up * s * (1 - s), 1];
      }),
    });
  });
// Foam where the water breaks: many small soft bubbles, low and close together.
export const foam = (seconds, [x, y], start, wide = 40, drift = [0, -5]) => {
  const bubbles = Array.from({ length: 22 }, (_, i) => {
    const side = ((i * 13) % 22) / 10.5 - 1;
    return [x + side * wide, y - ((i * 7) % 5) * wide * 0.035 * (1.2 - Math.abs(side)), wide * (0.05 + ((i * 5) % 4) * 0.018) * (1.25 - 0.6 * Math.abs(side))];
  });
  return puff(seconds, bubbles, [x, y], drift, 1.25, start, 1.7, ["#d9ecec", "#f3f7ee", "#ffffff"]);
};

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

// A bird in the air: along a line of places [time, x, y], with a beat of its wings all the way.
// The birds have three drawings (img/kids/<name>_wings_up, _out and _down), shown in turn so the wings beat.
// until: when it is gone, in through a door or window.
export const flying = (name, seconds, size, places, flip, until = seconds + 1) => {
  const [, sx, sy] = places[0];
  const where = (t) => {
    const i = Math.max(1, places.findIndex(([when]) => when >= t));
    const [[t0, x0, y0], [t1, x1, y1]] = [places[i - 1], places[i]];
    const s = (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, (t - t0) / (t1 - t0))))) / 2;
    return [x0 + (x1 - x0) * s - sx, y0 + (y1 - y0) * s - sy - 2 * Math.sin(t * 5), t < until ? 1 : 0, 1, 3 * Math.sin(t * 5 + 1)];
  };
  const wings = ["up", "out", "down"].map((wing) => put(`${name}_wings_${wing}`, sx, sy, size, { shade: false, flip, loop: `wings-${wing}` }));
  return together(wings, { pace: "linear", around: [sx, sy - size / 2], at: timeline(seconds)(fromTo(0, seconds, seconds * 8), where) });
};

// Parts that walk along a line of places [time, x, y, size], as one. The first is where they stand now;
// they step while they go from one place to the next, and rest when two places are the same.
// inside: they come out of a door (at the start) or go into one (at the end), so they show only between.
export const walking = (seconds, parts, places, { step = 0.52, hop = 3.4, inside = "", held } = {}) => {
  const [, sx, sy] = places[0];
  const where = (t) => {
    const next = places.findIndex(([when]) => when >= t);
    const i = next < 0 ? places.length - 1 : Math.max(1, next);
    const [[t0, x0, y0, s0 = 1], [t1, x1, y1, s1 = 1]] = [places[i - 1], places[i]];
    const s = Math.min(1, Math.max(0, (t - t0) / (t1 - t0 || 1)));
    const size = s0 + (s1 - s0) * s;
    const goes = x0 !== x1 || y0 !== y1;
    const beat = (t / step) * Math.PI;
    const shows = (inside === "end" && t > places.at(-1)[0] - 0.05) || (inside === "start" && t < places[0][0] + 0.05) ? 0 : 1;
    return [x0 + (x1 - x0) * s - sx, y0 + (y1 - y0) * s - sy - (goes ? hop * size * Math.abs(Math.sin(beat)) : 0), shows, size, goes ? 2.6 * Math.sin(beat) : 0];
  };
  return together(parts, { pace: "linear", around: [sx, sy], held: held || where(seconds * 0.45), at: timeline(seconds)(fromTo(0, seconds, Math.round(seconds * 9)), where) });
};

// An animal with two walking drawings (img/kids/<name>_walk_a and _b) at (x, y), changing legs at every step
// between two times. They are drawn facing right.
export const legs = (seconds, name, x, y, size, [start, end], { step = 0.34, flip = false, ...options } = {}) => {
  const from = Math.max(0, start);
  const steps = Math.ceil((end - from) / step);
  const times = [0, ...Array.from({ length: steps + 1 }, (_, i) => [from + i * step, from + i * step + MOMENT]).flat(), seconds].filter((t) => t <= seconds);
  const leg = (t) => (t <= from || t > from + steps * step ? 0 : Math.floor((t - from - MOMENT / 2) / step) % 2);
  return ["a", "b"].map((which, i) => put(`${name}_walk_${which}`, x, y, size, { flip, loop: "", ...options, held: [0, 0, i ? 0 : 1], at: timeline(seconds)(times, (t) => [0, 0, leg(t) === i ? 1 : 0]) }));
};
// That animal goes from place to place, as in walking().
export const strides = (seconds, name, places, size, { step = 0.34, flip = false, hop = 0.7, held } = {}) => {
  const [[start, x, y], end] = [places[0], places.at(-1)[0]];
  return walking(seconds, legs(seconds, name, x, y, size, [start, end], { step, flip }), places, { step: step * 2, hop, held });
};
// Seconds a step takes, for the animals that have walking drawings.
export const STEP = { horse: 0.4, camel: 0.46, goat: 0.3, cow: 0.4, sheep: 0.28, donkey: 0.36, lion: 0.4, fox: 0.26, pig_adult: 0.3, ox: 0.42 };
// Whoever walks between two times, for walking(): an animal moves its legs, everyone else is one drawing.
export const onFoot = (seconds, name, x, y, size, times, options) =>
  STEP[name] ? legs(seconds, name, x, y, size, times, { step: STEP[name], ...options }) : [put(name, x, y, size, { loop: "", ...options })];

// People and animals on a journey together, each on their own feet: [name, x, size, y]. They all go `far`
// to the right between two times; x is where each one starts.
export const traveling = (seconds, who, far, [start, end], { step = 0.5, hop = 1.8, held = far } = {}) =>
  who.map(([name, x, size, y = 194], i) =>
    walking(seconds, onFoot(seconds, name, x, y, size, [start, end]), [[start, x, y], [end, x + far, y]], { step: step * (1 + 0.05 * ((i * 2) % 3)), hop, held: [held, 0] }));
