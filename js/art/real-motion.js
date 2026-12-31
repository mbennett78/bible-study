// Movement with weight, for the pages that play out a whole moment (js/art/goliath-falls.js,
// js/art/tablets-break.js): timelines written in seconds, dust that puffs up, and ground that shakes.
import { drawsNothing, inTurn, paint, put, together } from "./picture-book.js";
import { shaded } from "./scenery.js";

export const MOMENT = 0.002;
export const radians = (turn) => (turn * Math.PI) / 180;
export const fromTo = (from, to, steps) => Array.from({ length: steps + 1 }, (_, i) => from + ((to - from) * i) / steps);

// Slowly at first, faster, and slowly to a stop: from 0 to 1.
export const ease = (s) => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, s)))) / 2;

// A timeline (see picture-book.js) for a page of `seconds`, from times in seconds.
export const timeline = (seconds) => (times, look) => (drawsNothing() ? {} : Object.fromEntries(times.map((t) => [`${+((t * 100) / seconds).toFixed(2)}`, look(t)])));

// Puffs of dust or spray, side by side: [x, y, size]. Their colors: far edge, middle, light. Each one is a
// few soft clouds with no outline, thick in the middle and fading out.
const DUST = ["#b58d5e", "#e9cfa0", "#f6e4c0"];
const LOBES = [[0, 0, 1.25], [-0.75, 0.2, 0.85], [0.75, 0.15, 0.9], [-0.3, -0.55, 0.8], [0.4, -0.5, 0.75]];
const num = (n) => Number(n.toFixed(1));
const cloud = (puffs, [edge, middle, light]) =>
  shaded([[light, 0.8], [middle, 0.55], [edge, 0]], (fill) => puffs.map(([x, y, r], i) => LOBES.map(([dx, dy, s]) => `<circle cx="${(x + (i % 2 ? -dx : dx) * r).toFixed(1)}" cy="${(y + dy * r).toFixed(1)}" r="${(r * s).toFixed(1)}" fill="${fill}"/>`).join("")).join(""), { round: true });
// A puff that flies up from (x, y) at `start` (or at each of several times), drifts by (dx, dy) as it
// grows `big`, and settles.
const last = (starts, t) => [starts].flat().filter((start) => t >= start - 0.0001).pop() ?? [starts].flat()[0];
export const puff = (seconds, puffs, [x, y], [dx, dy], big, start, long = 1.9, colors = DUST) =>
  paint(cloud(puffs, colors), {
    pace: "linear",
    around: [x, y],
    at: timeline(seconds)([0, ...[start].flat().flatMap((begins) => [begins - MOMENT, ...fromTo(begins, begins + long, 14)]).filter((t) => t > 0 && t < seconds), seconds], (t) => {
      const s = Math.min(1, Math.max(0, (t - last(start, t)) / long));
      const out = 1 - (1 - s) ** 3;
      return [dx * out, dy * out, s === 0 || s === 1 ? 0 : Math.min(1, s * 14) * (1 - s ** 2), 0.7 + (big - 0.7) * out];
    }),
  });

// The ground gives a little where something heavy lands at `when`: a shallow hollow `wide` across at
// (x, y), with small creases round it. It stays.
export const dent = (seconds, [x, y], when, wide = 30, dark = "#8a6238") => {
  const line = (d, w) => `<path d="${d}" fill="none" stroke="${dark}" stroke-width="${w}" stroke-linecap="round"/>`;
  const r = wide / 2;
  const creases = [[-1.15, -0.1, -1.6, -0.22], [-1, 0.2, -1.42, 0.42], [-0.45, 0.36, -0.6, 0.62], [0.5, 0.36, 0.68, 0.6], [1.02, 0.18, 1.45, 0.36], [1.15, -0.12, 1.62, -0.26]]
    .map(([x0, y0, x1, y1], i) => line(`M${x + x0 * r} ${y + y0 * r} L ${x + ((x0 + x1) / 2) * r} ${y + (((y0 + y1) / 2) + (i % 2 ? 0.07 : -0.07)) * r} L ${x + x1 * r} ${y + y1 * r}`, 1.1)).join("");
  return paint(
    `<g opacity=".62"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.26}" fill="${dark}" opacity=".42"/>${line(`M${x - r} ${y} A ${r} ${r * 0.28} 0 0 0 ${x + r} ${y}`, 1.6)}${creases}</g>`,
    { pace: "linear", around: [x, y], at: timeline(seconds)([0, when, when + 0.16, seconds], (t) => (t <= when ? [0, 0, 0, 0.5] : [0, 0, 1, 1])) },
  );
};

// How far something springy is bent at the time t, when it was pulled at each of these moments
// ([when, how much]): it swings back and forth and settles.
export const springs = (pulls, t) =>
  pulls.reduce((sum, [when, strong]) => (t < when ? sum : sum + strong * Math.exp((when - t) / 0.55) * Math.sin((t - when) * 10)), 0);

// Drops of water thrown up from (x, y) at `start` (or at each of several times, when it breaks in the
// same place again): up, out, and down again, `high` at the most. Drops that
// fly the same way are one moving piece, which spreads out as it goes: a phone can't keep up with a
// piece for every drop.
const HANGS = 1.15; // seconds in the air, for the highest
const TOGETHER = 5; // drops in a piece, or about that
const drop = (x, y, r) => `<path d="M${num(x)} ${num(y - r * 2)} C ${num(x + r * 0.7)} ${num(y - r)}, ${num(x + r)} ${num(y - r * 0.4)}, ${num(x + r)} ${num(y)} A ${num(r)} ${num(r)} 0 1 1 ${num(x - r)} ${num(y)} C ${num(x - r)} ${num(y - r * 0.4)}, ${num(x - r * 0.7)} ${num(y - r)}, ${num(x)} ${num(y - r * 2)} Z" fill="#f3f7ee" stroke="#4f9fb4" stroke-width=".7"/>`;
export const splash = (seconds, [x, y], start, { high = 70, wide = 80, drops = 16 } = {}) => {
  const pieces = Math.max(1, Math.min(3, Math.round(drops / TOGETHER)));
  return Array.from({ length: pieces }, (_, p) => {
    const mine = Array.from({ length: drops }, (_, i) => i).filter((i) => Math.min(pieces - 1, Math.floor((i / drops) * pieces)) === p);
    const side = ((p + 0.5) / pieces) * 2 - 1; // from the left to the right
    const up = high * (1 - 0.6 * side * side) * (p % 2 ? 0.96 : 0.8);
    const long = HANGS * Math.sqrt(up / high);
    const from = [start].flat().map((begins) => begins + 0.04 * ((p * 3) % 4));
    // Where each drop is beside the middle of its piece, once the piece has spread out.
    const art = mine.map((i) => {
      const [along, r] = [(i / (drops - 1)) * 2 - 1 - side, 1.6 + ((i * 3) % 4) * 0.8];
      return drop(x + along * wide * 0.8, y + (((i * 7) % 5) / 4 - 0.5) * up * 0.5, r);
    }).join("");
    return paint(art, {
      pace: "linear",
      around: [x, y],
      held: [0, 0, 0],
      at: timeline(seconds)([0, ...from.flatMap((begins) => [begins - MOMENT, ...fromTo(begins, begins + long, 10), begins + long + MOMENT]).filter((t) => t > 0 && t < seconds), seconds], (t) => {
        const s = (t - last(from, t)) / long;
        return s < 0 || s > 1 ? [0, 0, 0, 0.3] : [side * wide * s, -4 * up * s * (1 - s), Math.min(1, (1 - s) * 6), 0.3 + 0.7 * Math.min(1, s * 1.6)];
      }),
    });
  });
};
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
  const wings = ["up", "out", "down", "out"].map((wing) => put(`${name}_wings_${wing}`, sx, sy, size, { shade: false, flip, loop: "" }));
  return together([inTurn(seconds, wings, { every: 0.15, held: 1 })], { pace: "linear", around: [sx, sy - size / 2], at: timeline(seconds)(fromTo(0, seconds, seconds * 8), where) });
};

// Nobody is at full speed at once: they set off, walk on, and slow down before they stop. For a walk from
// time a to b this gives where in it they are at the time t, and how fast they go, from 0 to 1.
// Whoever is already walking when the page shows them (out of a door, or into one) doesn't slow there.
const GETS_GOING = 0.4; // seconds
const strolls = (t, a, b, [slowStart, slowEnd]) => {
  const long = b - a;
  const s = Math.min(long, Math.max(0, t - a));
  const [up, down] = [slowStart, slowEnd].map((slow) => (slow ? Math.min(GETS_GOING, long / 4) : 0));
  const speed = long / (long - (up + down) / 2);
  if (s < up) return [a + (speed * s * s) / (2 * up), s / up];
  if (s > long - down) return [b - (speed * (long - s) ** 2) / (2 * down), (long - s) / down];
  return [a + speed * (s - up / 2), 1];
};

// Parts that walk along a line of places [time, x, y, size], as one. The first is where they stand now;
// they step while they go from one place to the next, and rest when two places are the same.
// inside: they come out of a door (at the start) or go into one (at the end), so they show only between.
export const walking = (seconds, parts, places, { step = 0.52, hop = 3.4, inside = "", held } = {}) => {
  const [, sx, sy] = places[0];
  // From where they set off to where they stop, over all the places they only pass.
  const moves = (i) => i > 0 && i < places.length && (places[i][1] !== places[i - 1][1] || places[i][2] !== places[i - 1][2]);
  const walks = places.flatMap((_, i) => (moves(i) && !moves(i - 1) ? [[i - 1, places.findIndex((_, k) => k >= i && !moves(k + 1))]] : []));
  const where = (now) => {
    const walk = walks.find(([from, to]) => now > places[from][0] && now < places[to][0]);
    const [t, fast] = walk ? strolls(now, places[walk[0]][0], places[walk[1]][0], [inside !== "start" || walk[0] > 0, inside !== "end" || walk[1] < places.length - 1]) : [now, 1];
    const next = places.findIndex(([when]) => when >= t);
    const i = next < 0 ? places.length - 1 : Math.max(1, next);
    const [[t0, x0, y0, s0 = 1], [t1, x1, y1, s1 = 1]] = [places[i - 1], places[i]];
    const s = Math.min(1, Math.max(0, (t - t0) / (t1 - t0 || 1)));
    const size = s0 + (s1 - s0) * s;
    const goes = x0 !== x1 || y0 !== y1;
    const beat = (now / step) * Math.PI;
    const shows = (inside === "end" && now > places.at(-1)[0] - 0.05) || (inside === "start" && now < places[0][0] + 0.05) ? 0 : 1;
    return [x0 + (x1 - x0) * s - sx, y0 + (y1 - y0) * s - sy - (goes ? hop * fast * size * Math.abs(Math.sin(beat)) : 0), shows, size, goes ? 2.6 * fast * Math.sin(beat) : 0];
  };
  return together(parts, { pace: "linear", around: [sx, sy], held: held || where(seconds * 0.45), at: timeline(seconds)(fromTo(0, seconds, Math.round(seconds * 9)), where) });
};

// An animal or person with two walking drawings (img/kids/<name>_walk_a and _b) at (x, y), changing legs
// at every step between two times. They are drawn facing right. stands: the drawing they have before the
// first step and after the last, such as put("jesus", ...); without it they rest in the first walking one.
export const legs = (seconds, name, x, y, size, [start, end], { step = 0.34, flip = false, stands, ...options } = {}) => {
  const from = Math.max(0, start);
  const steps = Math.ceil((end - from) / step);
  const rest = stands ? 2 : 0;
  const turns = [[0, rest], ...Array.from({ length: steps + 1 }, (_, i) => [from + i * step, i < steps ? i % 2 : rest])].filter(([t]) => t <= seconds);
  const looks = ["a", "b"].map((which) => put(`${name}_walk_${which}`, x, y, size, { flip, loop: "", ...options }));
  return [inTurn(seconds, stands ? [...looks, stands] : looks, { turns, held: rest })];
};
// That animal goes from place to place, as in walking().
export const strides = (seconds, name, places, size, { step = 0.34, flip = false, hop = 0.7, held, inside } = {}) => {
  const [[start, x, y], end] = [places[0], places.at(-1)[0]];
  return walking(seconds, legs(seconds, name, x, y, size, [start, end], { step, flip }), places, { step: step * 2, hop, held, inside });
};
// Seconds a step takes, for the animals and people that have walking drawings.
export const STEP = { horse: 0.4, solomon_riding: 0.38, camel: 0.46, camel_saddled: 0.46, goat: 0.3, cow: 0.4, sheep: 0.28, donkey: 0.36, lion: 0.4, fox: 0.26, wolf: 0.32, pig_adult: 0.3, ox: 0.42, donkey_saddled: 0.38, jesus: 0.42, joseph: 0.42, moses_staff: 0.44, moses_younger: 0.44, paul: 0.42, ruth: 0.36, mary: 0.36, rebekah: 0.3, rebekah_jar: 0.36, abrahams_servant: 0.44 };
// Those who stand in one drawing and walk in others: the name of the walking ones.
const WALKS_AS = { lamb: "sheep", jesus: "jesus", joseph: "joseph", mary: "mary", paul: "paul", paul_calm: "paul", ruth: "ruth", moses_staff_solemn: "moses_staff", moses_staff_raised: "moses_staff", moses_younger_worried: "moses_younger" };
// Animals that stand in one drawing and walk in others: [the walking ones, how much larger those are
// drawn to be the same animal, and whether they stand facing left].
const STANDS = { lamb: ["sheep", 1.1], camel: ["camel", 1.05, true], camel_saddled: ["camel_saddled", 1.26, true], cow: ["cow_brown", 1.12], ox: ["ox", 1.1], goat: ["goat", 1.1], donkey: ["donkey", 1.02], donkey_saddled: ["donkey_saddled", 0.86], pig_adult: ["pig_adult", 1] };
// (A chariot and its horse are one drawing with the rider inside, such as chariot_joseph, and so are the oxen and their wagon.)
export const paceOf = (name) => STEP[WALKS_AS[name] || name] || { chariot: 0.32, ox: 0.44 }[/^(chariot|ox)_/.exec(name)?.[1]];
// An animal that walks in or out, and stands and looks around before or after.
export const animalWalks = (seconds, name, x, y, size, times, { flip, ...options }) => {
  if (!STANDS[name]) return null;
  const [walks, larger, left] = STANDS[name];
  const stands = put(name, x, y, size, { ...options, flip: left ? !flip : flip });
  return legs(seconds, walks, x, y, size * larger, times, { step: paceOf(name), flip, stands });
};
// Whoever walks between two times, for walking(): those with walking drawings move their legs, and people
// stand again when they get there. stands: how they stand, if not just as they walk.
export const onFoot = (seconds, name, x, y, size, times, { stands, ...options } = {}) => {
  const rest = WALKS_AS[name] && (stands || put(name, x, y, size, { loop: "", ...options }));
  return paceOf(name) ? legs(seconds, WALKS_AS[name] || name, x, y, size, times, { step: paceOf(name), stands: rest, ...options }) : [put(name, x, y, size, { loop: "", ...options })];
};

// People and animals on a journey together, each on their own feet: [name, x, size, y]. They all go `far`
// to the right between two times; x is where each one starts.
export const traveling = (seconds, who, far, [start, end], { step = 0.5, hop = 1.8, held = far } = {}) =>
  who.map(([name, x, size, y = 194], i) =>
    walking(seconds, onFoot(seconds, name, x, y, size, [start, end]), [[start, x, y], [end, x + far, y]], { step: step * (1 + 0.05 * ((i * 2) % 3)), hop, held: [held, 0] }));
