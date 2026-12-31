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

// Where to look from to see these people from close by, [x, y, zoom]: cast is [name, x, size, options], as in
// drawScene (pages-short-stories.js). Nothing when someone walks in or out, or when they fill the scene already.
export function closeTo(cast) {
  if (!cast.length || cast.some(([, , , { comes, goes } = {}]) => comes || goes)) return undefined;
  const edges = cast.flatMap(([, x, size]) => [x - size * 0.42, x + size * 0.42]);
  const [left, right] = [Math.max(0, Math.min(...edges)), Math.min(360, Math.max(...edges))];
  const top = Math.min(...cast.map(([, , size, { y = 187 } = {}]) => y - size));
  const zoom = Math.min(1.5, 360 / (right - left + 16), 200 / (200 - top + 14));
  return zoom < 1.14 ? undefined : [(left + right) / 2, 200, zoom];
}
// Pages in the same place take turns: the whole place, and then its people from close by, so a talk that goes on
// for some pages isn't seen from one spot all the time.
export function comeNear(parts, seenWhole) {
  const { closer } = parts[0] || {};
  return closer && seenWhole ? [{ group: parts, around: [180, 100], at: { 0: view(closer) } }] : parts;
}
