// David's stone and Goliath's fall (1 Samuel 17:48-52), moving the way the real things do. The sling
// goes round faster and faster and lets the stone go at the top of the circle. The stone flies in a low
// curve and hits. Goliath rocks, then falls like a giant: dust flies, the ground shakes and cracks. On
// the next page the Philistines run away and Israel is glad.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { fallenGiant } from "./scenery.js";

const INK = "#5b3a1e";
// When each thing happens, in seconds.
export const THROW_SECONDS = 15;
export const FALL_SECONDS = 12;
const [LIFT, GO, HIT, LAND, TIP, THUD] = [1.2, 5, 5.5, 6.05, 8.1, 8.95];

const radians = (turn) => (turn * Math.PI) / 180;
const fromTo = (from, to, steps) => Array.from({ length: steps + 1 }, (_, i) => from + ((to - from) * i) / steps);
// A timeline (see picture-book.js) from times in seconds.
const at = (seconds, times, look) => Object.fromEntries(times.map((t) => [`${+((t * 100) / seconds).toFixed(2)}`, look(t)]));
const throwing = (times, look) => at(THROW_SECONDS, times, look);
// Not there until `when`, or gone from then on.
const MOMENT = 0.002;
const appears = (when, look = [0, 0, 1]) => throwing([0, when - MOMENT, when, THROW_SECONDS], (t) => (t < when ? [0, 0, 0] : look));

// --- David and his sling
const FEET = [96, 187];
const HAND = [137, 142];
const LONG = 33; // from his hand to the stone
const inHand = (svg) => `<g transform="translate(${HAND.join(" ")})">${svg}</g>`;
const cords = (d) => `<path d="${d}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#b97b45" stroke-width="1.3" stroke-linecap="round" fill="none"/>`;
const pouch = (y) => `<path d="M-6 ${y - 5} C -6 ${y + 6}, 6 ${y + 6}, 6 ${y - 5} C 3 ${y - 1}, -3 ${y - 1}, -6 ${y - 5} Z" fill="#a8682f" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`;
const PEBBLE = `<ellipse rx="4.4" ry="3.9" fill="#9a938a" stroke="${INK}" stroke-width="1.2"/><ellipse cx="-1.2" cy="-1.3" rx="1.5" ry="1" fill="#c9c3b8"/>`;
// Both cords held, with the stone in the pouch; and one cord let go, so it hangs open.
const LOADED = inHand(`${cords(`M0 0 C -5 12, -6 20, -6 ${LONG - 5} M0 0 C 5 12, 6 20, 6 ${LONG - 5}`)}<g transform="translate(0 ${LONG - 3})">${PEBBLE}</g>${pouch(LONG)}`);
const EMPTY = inHand(cords(`M0 0 C -2 12, 1 20, 0 ${LONG - 9} C 1 ${LONG - 2}, 4 ${LONG + 3}, 2 ${LONG + 8}`) + pouch(LONG - 4));
// The blur a fast sling leaves behind it.
const point = (turn) => `${(-Math.sin(turn) * LONG).toFixed(1)} ${(Math.cos(turn) * LONG).toFixed(1)}`;
const BLUR = inHand([[1.5, 0.16], [0.9, 0.2], [0.45, 0.24]].map(([back, strength]) => `<path d="M${point(-back)} A ${LONG} ${LONG} 0 0 1 ${point(0)}" fill="none" stroke="#8a6242" stroke-width="7" opacity="${strength}"/>`).join(""));

// How far David leans: back while he winds up, forward as he lets go.
function lean(t) {
  if (t < LIFT) return 0;
  if (t < GO - 0.36) return -5 * Math.sin((Math.PI / 2) * ((t - LIFT) / (GO - 0.36 - LIFT)));
  if (t < GO + 0.12) return -5 + 12 * ((t - GO + 0.36) / 0.48);
  return 7 * Math.exp(-(t - GO - 0.12) / 1.1);
}
// The thud lifts him, and the stone, off the ground for a moment.
const jump = (t, high) => (t > THUD && t < THUD + 0.36 ? -high * Math.sin((Math.PI * (t - THUD)) / 0.36) : 0);
// Where his hand goes, from where it was drawn.
function hand(t) {
  const [x, y] = [HAND[0] - FEET[0], HAND[1] - FEET[1]];
  const turn = radians(lean(t));
  return [x * Math.cos(turn) - y * Math.sin(turn) - x, x * Math.sin(turn) + y * Math.cos(turn) - y + jump(t, 4)];
}
// The turn of the sling: a little swing, then four rounds and a half, each quicker than the last.
const LET_GO = 4 * 360 + 172;
const spin = (t) => (t < LIFT ? -7 * Math.sin((t / LIFT) * Math.PI) : LET_GO * ((t - LIFT) / (GO - LIFT)) ** 2.1);
// After the throw it swings on, and comes to rest hanging down.
const settle = (t) => LET_GO + 188 + 95 * Math.exp(-(t - GO) / 0.84) * Math.sin((t - GO) / 0.23) - 188 * Math.exp(-(t - GO) / 0.19);

function david() {
  const winding = fromTo(0, GO, 60);
  const steady = { pace: "linear", around: HAND };
  const turning = (strength) => ({ ...throwing(winding, (t) => [...hand(t), strength(t), 1, spin(t)]), ...throwing([GO + MOMENT, THROW_SECONDS], () => [0, 0, 0, 1, LET_GO]) });
  return [
    paint(BLUR, { ...steady, at: turning((t) => Math.max(0, Math.min(1, (t - 2.9) / 1.4))) }),
    paint(LOADED, { ...steady, at: turning(() => 1) }),
    paint(EMPTY, { ...steady, at: { ...throwing([0, GO - MOMENT], () => [0, 0, 0, 1, LET_GO]), ...throwing(fromTo(GO, THROW_SECONDS, 140), (t) => [...hand(t), 1, 1, settle(t)]) } }),
    put("david_throwing", ...FEET, 112, { pace: "linear", at: throwing(fromTo(0, THROW_SECONDS, 160), (t) => [0, jump(t, 4), 1, 1, lean(t)]) }),
  ];
}

// The stone in the air, hitting his forehead at (hx, hy), then dropping and rolling a little.
function stone([hx, hy], ground) {
  const [startX, startY] = [0, 1].map((i) => HAND[i] + hand(GO)[i] + [-Math.sin(radians(LET_GO)), Math.cos(radians(LET_GO))][i] * LONG);
  const flying = (t) => {
    const s = (t - GO) / (HIT - GO);
    return [startX + (hx - startX) * s, startY + (hy - startY) * s - 18 * Math.sin(Math.PI * s)];
  };
  const dropping = (t) => {
    const s = (t - HIT) / (LAND - HIT);
    return [hx - 62 * s, hy - 22 * s + (ground - hy + 22) * s * s];
  };
  const rolling = (t) => {
    const s = Math.min(1, (t - LAND) / 0.5);
    return [hx - 62 - 10 * s * (2 - s), ground - 4 * Math.abs(Math.sin(s * Math.PI * 1.5)) * (1 - s) + jump(t, 6)];
  };
  const times = [...fromTo(GO, HIT, 10), ...fromTo(HIT, LAND, 12), ...fromTo(LAND, LAND + 0.5, 8), ...fromTo(THUD, THUD + 0.36, 8), THROW_SECONDS];
  const place = (t) => (t <= HIT ? flying(t) : t <= LAND ? dropping(t) : rolling(t));
  return paint(PEBBLE, {
    pace: "linear",
    around: [0, 0],
    held: [hx, hy, 1],
    at: { ...throwing([0, GO - MOMENT], () => [startX, startY, 0]), ...throwing(times, (t) => [...place(t), 1, 1, Math.min(t - GO, 1.5) * 300]) },
  });
}

// --- Goliath's fall
// The ground he hits: a dent, with cracks running out from it. x, y: the middle.
const crackedGround = (x, y) => {
  const cracks = ["M-88 6 l-14 5 l-5 9 l-17 5 M-107 20 l4 8", "M-52 24 l-9 9 l3 7 l-12 9", "M34 27 l5 9 l-5 6 l8 9", "M78 16 l13 7 l3 9 l13 4 M94 32 l-6 7", "M96 -4 l14 -2 l8 5 l12 -2", "M-98 -8 l-13 -4 l-7 3 l-11 -5"].join(" ");
  return `<g transform="translate(${x} ${y})" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <ellipse rx="112" ry="27" fill="#8a5f38" opacity=".35"/><ellipse cy="2" rx="101" ry="22" fill="#6e4829" opacity=".4"/>
    <path d="M-110 3 C -96 34, 96 34, 110 3" stroke="#f0cf94" stroke-width="2.4" opacity=".8"/>
    <path d="${cracks}" stroke="#f0cf94" stroke-width="4" opacity=".55" transform="translate(.6 1.4)"/><path d="${cracks}" stroke="#4a2e18" stroke-width="2.2"/></g>`;
};
// Puffs of dust, side by side: [x, y, size].
const dust = (puffs) => {
  const round = (grow, color) => puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + grow}" fill="${color}"/>`).join("");
  return round(1.5, "#b58d5e") + round(0, "#e9cfa0") + puffs.map(([x, y, r]) => `<circle cx="${x - r * 0.2}" cy="${y - r * 0.25}" r="${r * 0.62}" fill="#f6e4c0"/>`).join("");
};
const puff = (puffs, [x, y], [dx, dy], big, start = THUD - 0.12, long = 1.9) =>
  paint(dust(puffs), {
    pace: "linear",
    around: [x, y],
    at: throwing([0, ...fromTo(start, start + long, 14), THROW_SECONDS], (t) => {
      const s = Math.min(1, Math.max(0, (t - start) / long));
      const out = 1 - (1 - s) ** 3;
      return [dx * out, dy * out, t < start || s === 1 ? 0 : Math.min(1, s * 14) * (1 - s ** 2), 0.7 + (big - 0.7) * out];
    }),
  });

function giant(x, y, size) {
  // Hit, he rocks back and forth, more and more; then he tips over, slowly at first.
  const rocking = [[HIT, 0], [HIT + 0.2, 6], [HIT + 0.95, -4], [HIT + 1.65, 6.5], [TIP, 0]];
  const falling = fromTo(TIP, THUD, 14).map((t) => [t, -54 * ((t - TIP) / (THUD - TIP)) ** 2.4]);
  const turns = Object.fromEntries([...rocking, ...falling]);
  // He tips over his left foot (30 from his middle), so it stays on the ground.
  const overFoot = (turn) => (turn < 0 ? [30 * (Math.cos(radians(turn)) - 1), 30 * Math.sin(radians(turn))] : [0, 0]);
  const standing = { size, y, flip: true };
  return [
    someone("goliath", x, { ...standing, still: true, held: [0, 0, 0], at: throwing([0, HIT, HIT + MOMENT, THROW_SECONDS], (t) => [0, 0, t <= HIT ? 1 : 0]) }),
    someone("goliath_surprised", x, {
      ...standing,
      loop: "",
      held: [0, 0, 1],
      at: { ...throwing([0, HIT], () => [0, 0, 0]), ...throwing([HIT + MOMENT], () => [0, 0, 1]), ...throwing(Object.keys(turns).map(Number).filter((t) => t > HIT).sort((a, b) => a - b), (t) => [...overFoot(turns[t]), 1, 1, turns[t]]), ...throwing([THUD + MOMENT, THROW_SECONDS], () => [...overFoot(-54), 0, 1, -54]) },
    }),
  ];
}

// How the whole valley shakes when he lands. It is drawn a little larger, so its edges never show.
const shaking = (t) => {
  const s = t - THUD;
  const strength = s < 0 ? 0 : 3 * Math.exp(-s / 0.28);
  return [strength * 0.5 * Math.sin(s * 47), strength * Math.sin(s * 38), 1, 1.035];
};

const DOWN = [257, 191, 0.92]; // between his feet, once he lies there, and his size
const MIDDLE = [257, 157];
const hidden = [0, 0, 0];

// "It hits Goliath on the forehead!"
export const stoneHits = () => [
  together(
    [
      backdrop("ancient_battle_armies_distance"),
      paint(crackedGround(...MIDDLE), { held: hidden, at: appears(THUD) }),
      ...giant(284, 192, 168),
      paint(fallenGiant(...DOWN), { held: hidden, at: appears(THUD) }),
      puff([[170, 168, 17], [150, 176, 13], [188, 176, 15]], [170, 172], [-34, -6], 1.5),
      puff([[318, 168, 17], [340, 176, 13], [300, 176, 15]], [318, 172], [30, -6], 1.5),
      puff([[206, 150, 21], [238, 140, 25], [272, 146, 23], [224, 172, 18], [258, 174, 20], [290, 168, 17]], [246, 168], [0, -10], 1.45),
      ...david(),
      stone([283, 58], 193),
    ],
    { pace: "linear", around: [180, 100], held: [0, 0, 1, 1.035], at: throwing([0, ...fromTo(THUD, THUD + 1.3, 40), THROW_SECONDS], shaking) },
  ),
];

// --- The two armies, cut from the same painting
// Above the hill on the right, so the Philistines run off behind it.
const OVER_THE_HILL = [[235, 0], [360, 0], [360, 60.3], [333.5, 59.7], [314.5, 63.1], [301.3, 67.3], [284.2, 72.2], [271, 76.4], [257.7, 82], [239.1, 83.4], [235, 83.4]];
const crowd = (times, look) => at(FALL_SECONDS, times, look);
// They jump, then turn and run.
const fleeing = (t) => {
  if (t < 0.7) return hidden.with(2, 1);
  if (t < 1.1) return [0, -4 * Math.sin((Math.PI * (t - 0.7)) / 0.4), 1];
  const s = Math.max(0, (t - 1.5) / 4);
  return [135 * s ** 1.5, -1.6 * Math.abs(Math.sin(s * 34)) * Math.min(1, s * 8), 1];
};
// They jump for joy, lower and lower.
const cheering = (t) => [0, t < 1.6 || t > 7.2 ? 0 : -3.4 * (1 - (t - 1.6) / 7) * Math.abs(Math.sin(((t - 1.6) * Math.PI) / 0.56)), t < 1.6 ? 0 : 1];

// "Goliath falls facedown on the ground."
export const giantIsDown = () => [
  together(
    [
      backdrop("valley_empty_hill"),
      together([backdrop("valley_philistines", { pace: "linear", at: crowd([...fromTo(0, 5.6, 112), FALL_SECONDS], (t) => fleeing(Math.min(t, 5.5))) })], { within: OVER_THE_HILL }),
      backdrop("valley_israel_glad", { pace: "linear", at: crowd([0, 1.6 - MOMENT, ...fromTo(1.6, 7.2, 100), FALL_SECONDS], cheering) }),
      paint(crackedGround(...MIDDLE)),
      paint(fallenGiant(...DOWN)),
      someone("david_determined_sling", 96, { size: 112 }),
      paint(`<g transform="translate(211 193)">${PEBBLE}</g>`),
    ],
    { around: [180, 100], at: { 0: [0, 0, 1, 1.035], 100: [0, 0, 1, 1.035] } },
  ),
];
