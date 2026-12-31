// How a page is seen: the whole scene, a part of it from close by, or slowly from one to the other.
import { EYES } from "./blinking-eyes.js";

// A view is [x, y, zoom]: the spot of the scene in the middle, and how much larger it is. It never shows past the
// edge of the scene.
const view = ([x, y, zoom]) => {
  const [wide, high] = [180 * (zoom - 1), 100 * (zoom - 1)];
  return [Math.max(-wide, Math.min(wide, (180 - x) * zoom)), Math.max(-high, Math.min(high, (100 - y) * zoom)), 1, zoom];
};
// still: what to show when nothing moves.
export const seenFrom = (from, to, parts, still = to) => ({
  group: parts,
  around: [180, 100],
  held: view(still),
  at: { 0: view(from), 100: view(to) },
});

// The faces in a finished painting, the largest first, each as the spot just below its eyes.
const faces = (place) =>
  (EYES[place] || [])
    .map((face) => {
      const [x1, y1, wide1, , x2, y2, wide2] = face.split(" ").map(Number);
      return { size: wide1 + wide2, spot: [(x1 + x2) / 2, (y1 + y2) / 2 + 14] };
    })
    .sort((a, b) => b.size - a.size)
    .map(({ spot }) => spot);

// A page with one finished painting and nothing else comes slowly closer to the people in it. Where the same
// painting is on another page of the story, that page starts close to a face instead, so no two pages look
// the same. before: how many pages have shown it already.
export function lookCloser(parts, before) {
  const [painting] = parts;
  if (parts.length !== 1 || !painting.place || painting.at) return parts;
  const people = faces(painting.place);
  const whole = [180, 100, 1];
  if (!before) return painting.hush ? parts : [seenFrom(whole, [...(people[0] || [180, 100]), 1.14], parts, whole)];
  const spot = people[(before - 1) % (people.length || 1)] || [180, 100];
  return [painting.hush ? seenFrom([...spot, 1.5], [...spot, 1.5], parts) : seenFrom([...spot, 1.7], [...spot, 1.3], parts)];
}

/* ---------- A page with people who stand and talk ---------- */
// The people of a page, when that is all there is in front of the painting and nobody walks in or out: anything
// drawn over them, or a movement of its own, means the page was put together by hand and stays as it is.
const cast = (parts) => {
  const first = parts.findIndex(({ name }) => name);
  const people = first < 0 ? [] : parts.slice(first);
  const changesFace = ({ at, x }) => !at || people.some((other) => !other.at && other.x === x);
  return parts[0].place && people.every((one) => one.name && changesFace(one)) ? people : [];
};

// Three or more people never stand in a straight row: beside the main one, the largest, every other person stands a
// little farther back and the next a little nearer. Whoever has a place of their own (y) keeps it.
const ROW = 187;
export function inGroups(parts) {
  const people = cast(parts);
  const row = people.filter(({ y, at }) => y === ROW && !at);
  if (row.length < 3) return parts;
  const main = row.reduce((most, { size }, i) => (size > row[most].size ? i : most), 0);
  const placed = people.map((one) => {
    const beside = one.y === ROW ? Math.abs(row.findIndex(({ x }) => x === one.x) - main) : 0;
    if (!beside) return one;
    return beside % 2 ? { ...one, y: 178, size: Math.round(one.size * 0.94) } : { ...one, y: 192 };
  });
  return [...parts.slice(0, parts.length - people.length), ...placed.sort((a, b) => a.y - b.y)];
}

// Where to look from to see the people from close by, [x, y, zoom]. Nothing when they fill the scene already, or when
// more than light is drawn behind them.
function closeTo(parts) {
  const people = cast(parts);
  const scenery = parts.slice(1, parts.length - people.length).some(({ light }) => !light);
  if (!people.length || scenery || people.some(({ comes, goes }) => comes || goes)) return undefined;
  const edges = people.flatMap(({ x, size }) => [x - size * 0.42, x + size * 0.42]);
  const [left, right] = [Math.max(0, Math.min(...edges)), Math.min(360, Math.max(...edges))];
  const zoom = Math.min(1.5, 360 / (right - left + 16), 200 / (214 - Math.min(...people.map(({ y, size }) => y - size))));
  return zoom < 1.14 ? undefined : [(left + right) / 2, 200, zoom];
}
// Pages in the same place take turns: the whole place, and then its people from close by, so a talk that goes on
// for some pages isn't seen from one spot all the time. When Jesus puts His hand on someone, that is always seen
// from close by.
export function comeNear(parts, seenWhole) {
  const closer = (seenWhole || parts.some(({ name }) => name === "jesus_heals")) && closeTo(parts);
  return closer ? [{ group: parts, around: [180, 100], at: { 0: view(closer) } }] : parts;
}
