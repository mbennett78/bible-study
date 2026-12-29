// David's sling (1 Samuel 17:49), moving the way a real one does: it hangs from his hand, goes round
// faster and faster, lets the stone go at the top of the circle and swings out. The stone flies in a
// low curve, hits, and drops to the ground.
import { paint, put, someone } from "./picture-book.js";

const INK = "#5b3a1e";
const LONG = 33; // from his hand to the stone
const FEET = [96, 187];
const HAND = [137, 142];
// When each thing happens, in percent of the page.
const [LIFT, GO, HIT, LAND] = [10, 42, 46, 50.5];

const cord = `stroke="${INK}" stroke-width="2.6" stroke-linecap="round" fill="none"`;
const cordLight = `stroke="#b97b45" stroke-width="1.3" stroke-linecap="round" fill="none"`;
const pouch = (y) => `<path d="M-6 ${y - 5} C -6 ${y + 6}, 6 ${y + 6}, 6 ${y - 5} C 3 ${y - 1}, -3 ${y - 1}, -6 ${y - 5} Z" fill="#a8682f" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`;
const pebble = `<ellipse rx="4.4" ry="3.9" fill="#9a938a" stroke="${INK}" stroke-width="1.2"/><ellipse cx="-1.2" cy="-1.3" rx="1.5" ry="1" fill="#c9c3b8"/>`;
const inHand = (svg) => `<g transform="translate(${HAND.join(" ")})">${svg}</g>`;
// Both cords held, with the stone in the pouch.
const loaded = inHand([cord, cordLight].map((look) => `<path d="M0 0 C -5 12, -6 20, -6 ${LONG - 5} M0 0 C 5 12, 6 20, 6 ${LONG - 5}" ${look}/>`).join("") + `<g transform="translate(0 ${LONG - 3})">${pebble}</g>${pouch(LONG)}`);
// One cord let go, so it hangs open.
const empty = inHand([cord, cordLight].map((look) => `<path d="M0 0 C -2 12, 1 20, 0 ${LONG - 9} C 1 ${LONG - 2}, 4 ${LONG + 3}, 2 ${LONG + 8}" ${look}/>`).join("") + pouch(LONG - 4));
// The blur a fast sling leaves behind it.
const point = (turn, long) => `${(-Math.sin(turn) * long).toFixed(1)} ${(Math.cos(turn) * long).toFixed(1)}`;
const blur = inHand([[1.5, 0.16], [0.9, 0.2], [0.45, 0.24]].map(([back, strength]) => `<path d="M${point(-back, LONG)} A ${LONG} ${LONG} 0 0 1 ${point(0, LONG)}" fill="none" stroke="#8a6242" stroke-width="7" opacity="${strength}"/>`).join(""));

const radians = (turn) => (turn * Math.PI) / 180;
const between = (from, to, steps) => Array.from({ length: steps + 1 }, (_, i) => from + ((to - from) * i) / steps);

// How far David leans: back while he winds up, forward as he lets go.
function lean(t) {
  if (t < LIFT) return 0;
  if (t < GO - 3) return -5 * Math.sin((Math.PI / 2) * ((t - LIFT) / (GO - 3 - LIFT)));
  if (t < GO + 1) return -5 + 12 * ((t - GO + 3) / 4);
  return 7 * Math.exp(-(t - GO - 1) / 9);
}
// Where his hand goes as he leans, from where it was drawn.
function hand(t) {
  const [x, y] = [HAND[0] - FEET[0], HAND[1] - FEET[1]];
  const turn = radians(lean(t));
  return [x * Math.cos(turn) - y * Math.sin(turn) - x, x * Math.sin(turn) + y * Math.cos(turn) - y];
}
// The turn of the sling: a little swing, then four rounds and a half, each quicker than the last.
const LET_GO = 4 * 360 + 172;
function spin(t) {
  if (t < LIFT) return -7 * Math.sin((t / LIFT) * Math.PI);
  return LET_GO * ((t - LIFT) / (GO - LIFT)) ** 2.1;
}
// After the throw it swings on and comes to rest, hanging down.
const settle = (t) => LET_GO + 188 + 95 * Math.exp(-(t - GO) / 7) * Math.sin((t - GO) / 1.9) - 188 * Math.exp(-(t - GO) / 1.6);

const line = (times, look) => Object.fromEntries(times.map((t) => [`${+t.toFixed(2)}`, look(t)]));

// The parts of the page: the giant stands at x, `size` tall on the ground at y; hits is his forehead.
export function slingThrow({ giant: [x, y, size], hits: [hx, hy] }) {
  const winding = between(0, GO, 60);
  const after = between(GO, 100, 90);
  const [startX, startY] = [HAND[0] + hand(GO)[0] - Math.sin(radians(LET_GO)) * LONG, HAND[1] + hand(GO)[1] + Math.cos(radians(LET_GO)) * LONG];
  // The stone in the air (a low curve), then down to the ground.
  const flight = (t) => {
    const s = (t - GO) / (HIT - GO);
    return [startX + (hx - startX) * s, startY + (hy - startY) * s - 18 * Math.sin(Math.PI * s)];
  };
  const drop = (t) => {
    const s = (t - HIT) / (LAND - HIT);
    return [hx - 62 * s, hy - 22 * s + (y + 1 - hy + 22) * s * s];
  };
  const roll = (t) => {
    const s = Math.min(1, (t - LAND) / 4);
    return [hx - 62 - 10 * s * (2 - s), y + 1 - 4 * Math.abs(Math.sin(s * Math.PI * 1.5)) * (1 - s)];
  };
  const stone = {
    ...line([...between(GO, HIT, 10), ...between(HIT, LAND, 12).slice(1)], (t) => [...(t <= HIT ? flight(t) : drop(t)), 1, 1, (t - GO) * 60]),
    ...line([...between(LAND, LAND + 4, 8), 100], (t) => [...roll(t), 1, 1, 450 - Math.min(4, t - LAND) * 45]),
  };
  // Goliath's head goes back, he sways, and he starts to tip.
  const sway = { [HIT]: [0, 0, 1], [HIT + 1.5]: [0, 0, 1, 1, 6], [HIT + 6]: [0, 0, 1, 1, 1], [HIT + 11]: [0, 0, 1, 1, 5], [HIT + 17]: [0, 0, 1, 1, 0], [HIT + 24]: [0, 0, 1, 1, 3], 100: [0, 0, 1, 1, 0] };
  const steady = { pace: "linear", around: HAND };
  return [
    someone("goliath", x, { size, y, flip: true, still: true, at: { [`0-${HIT}`]: [0, 0, 1], [`${HIT + 0.01}-100`]: [0, 0, 0] } }),
    someone("goliath_surprised", x, { size, y, flip: true, at: { [`0-${HIT - 0.01}`]: [0, 0, 0], ...sway } }),
    paint(blur, { ...steady, at: { ...line(winding, (t) => [...hand(t), Math.max(0, Math.min(1, (t - 24) / 12)), 1, spin(t)]), [`${GO + 0.01}-100`]: [0, 0, 0, 1, LET_GO] } }),
    paint(loaded, { ...steady, at: { ...line(winding, (t) => [...hand(t), 1, 1, spin(t)]), [`${GO + 0.01}-100`]: [0, 0, 0, 1, LET_GO] } }),
    paint(empty, { ...steady, at: { [`0-${GO - 0.01}`]: [0, 0, 0, 1, LET_GO], ...line(after, (t) => [...hand(t), 1, 1, settle(t)]) } }),
    put("david_throwing", FEET[0], FEET[1], 112, { pace: "linear", at: line(between(0, 100, 100), (t) => [0, 0, 1, 1, lean(t)]) }),
    paint(pebble, { pace: "linear", around: [0, 0], at: { [`0-${GO - 0.01}`]: [startX, startY, 0], ...stone } }),
  ];
}
