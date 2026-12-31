// What people do on a page, written with them in the picture (js/art/picture-book.js):
//   comes: -1 or 1, walks in from the left or the right   goes: -1 or 1, walks out that way
//   talks: true, leans and nods as they speak             hops: true, jumps for joy
//   shakes: true, trembles                                bows: true, leans down and up again
// start: the second it begins. When nothing moves, everyone stands where the picture puts them.
import { together } from "./picture-book.js";
import { animalWalks, ease, fromTo, onFoot, paceOf, timeline, walking } from "./real-motion.js";

const DOING = ["comes", "goes", "talks", "hops", "shakes", "bows"];
const acts = (part) => DOING.some((what) => part[what]);

const PACE = 46; // how far someone walks in a second

// Everyone who comes or goes the same way walks together, so they keep their places beside each other.
const outside = ({ size }, side) => (side < 0 ? -size * 0.55 : 360 + size * 0.55);
// One who jumps for joy on a page that is written out part by part. start: the second they begin.
export const jumpsForJoy = (part, seconds, start, beat) => act({ ...part, hops: true, start, beat }, seconds, 0);

export function actTogether(parts, seconds) {
  const far = (what, side) => Math.max(0, ...parts.filter((part) => part[what] === side).map((part) => Math.abs(outside(part, side) - part.x)));
  // When everybody would be gone, they stop near the edge instead, so the page is never left empty.
  const someoneStays = parts.some((part) => part.name && !part.goes && part.loop !== "");
  const edge = (side) => {
    const xs = parts.filter((part) => part.goes === side).map(({ x }) => x);
    return Math.max(24, side < 0 ? Math.min(...xs) - 46 : 314 - Math.max(...xs));
  };
  // Nobody jumps at the same moment as someone else.
  let jumping = 0;
  parts = parts.map((part) => { if (!part.hops) return part; const nth = jumping++; return { ...part, start: (part.start ?? 0.8) + (nth % 3) * 0.23, beat: 0.6 + (nth % 3) * 0.07 }; });
  return parts.map((part) => (acts(part) ? act(part, seconds, part.comes ? far("comes", part.comes) : part.goes ? (someoneStays ? far("goes", part.goes) : edge(part.goes)) : 0) : part));
}

function act(part, seconds, far) {
  const { comes, goes, talks, hops, shakes, bows, beat = 0.6, start = comes ? 0.3 : goes ? seconds * 0.4 : 0.8, ...who } = part;
  const { name, x, y, size, flip } = who;
  const feet = { pace: "linear", around: [x, y] };
  if (comes || goes) {
    const side = comes || goes;
    const away = x + side * far;
    const end = Math.min(seconds - 1.5, start + far / PACE);
    const pace = paceOf(name);
    const step = pace ? pace * 1.9 : 0.56;
    const [first, last] = comes ? [away, x] : [x, away];
    const heads = last > first; // to the right
    const animal = animalWalks(seconds, name, first, y, size, [start, end], { flip: !heads });
    const parts = animal || (pace ? onFoot(seconds, name, first, y, size, [start, end], { flip: !heads, stands: { ...who, x: first, loop: "" } }) : [{ ...who, x: first, loop: "" }]);
    return walking(seconds, parts, [[start, first, y], [end, last, y]], { step, hop: pace ? 0.8 : 1.8, held: comes ? [last - first, 0] : [0, 0] });
  }
  const during = (look) => together([{ ...who, loop: hops ? "" : who.loop }], { ...feet, held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, Math.round(seconds * (hops || shakes ? 10 : 5))), look) });
  const turn = flip ? -1 : 1;
  const rests = (t, long) => ease((t - start) / long) * ease((seconds - 0.6 - t) / long); // begins and ends softly
  if (talks) return during((t) => (t < start || t > seconds - 0.6 ? [0, 0] : [0, 0, 1, 1, turn * rests(t, 0.7) * (1.6 * Math.max(0, Math.sin((t - start) * 1.9)) + 0.9 * Math.sin((t - start) * 3.1))]));
  if (hops) return during((t) => [0, t < start || t > start + 7 * beat ? 0 : -9 * Math.abs(Math.sin(((t - start) / beat) * Math.PI)) * (1 - (t - start) / 6)]);
  if (shakes) return during((t) => [t < start ? 0 : 0.9 * rests(t, 0.9) * Math.sin(t * 27), 0]);
  if (!bows) return part;
  // Down, a while there, and up again.
  return during((t) => { const s = ease((t - start) / 1.1) - ease((t - start - 3.4) / 1.2); return [0, 0, 1, 1, turn * (/kneel|praying/.test(name) ? 14 : 9) * s]; });
}
