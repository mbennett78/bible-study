// The iron ax head falls into the Jordan, and floats (2 Kings 6:5-7).
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { MOMENT, foam, fromTo, splash, timeline } from "./real-motion.js";

const LEFT = { flip: true };
const EDGE = 'stroke="#4a3220" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
const IRON = `<path d="M-12 -7 C -4 -5, 3 -6, 10 -11 C 15 -5, 15 7, 10 13 C 3 7, -4 6, -12 8 Z" fill="#8f979d" ${EDGE}/><path d="M9 -8 C 12 -3, 12 5, 9 10" fill="none" stroke="#dfe5e8" stroke-width="2"/><ellipse cx="-7" cy="0" rx="2.4" ry="4.6" fill="#4a3a30"/>`;
const HANDLE = `<path d="M0 6 C 1 -10, -1 -24, 1 -38" fill="none" stroke="#4a2c18" stroke-width="6" stroke-linecap="round"/><path d="M0 6 C 1 -10, -1 -24, 1 -38" fill="none" stroke="#a8703c" stroke-width="3.6" stroke-linecap="round"/>`;
const WATER = [92, 86]; // where it falls in
const arc = (from, to, high, start, end) => (t) => {
  const s = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return [from[0] + (to[0] - from[0]) * s, from[1] + (to[1] - from[1]) * s - high * 4 * s * (1 - s)];
};
// Something thrown into the water: it turns over in the air and goes under where it lands.
const thrown = (seconds, shape, from, to, high, start, end, turns) => {
  const path = arc(from, to, high, start, end);
  return paint(shape, { pace: "linear", around: [0, 0], held: [...to, 0, 1, turns], at: timeline(seconds)([0, start, start + MOMENT, ...fromTo(start, end, 14).slice(1), end + MOMENT, seconds], (t) => [...path(t), t > start && t <= end ? 1 : 0, 1, turns * Math.min(1, Math.max(0, (t - start) / (end - start)))]) });
};

export const SINKS = 10;
export const ironSinks = () => {
  const [flies, lands] = [2.4, 3.3];
  const swing = (t) => (t < 1 || t > flies ? 0 : -26 * Math.sin(((t - 1) / (flies - 1)) * Math.PI));
  return [backdrop("nile_shore"),
    ...splash(SINKS, WATER, lands, { high: 34, wide: 44, drops: 9 }), foam(SINKS, WATER, lands + 0.1, 30, [0, 2]),
    thrown(SINKS, IRON, [176, 108], WATER, 26, flies, lands, -420),
    together([someone("youth_rust_sad", 142, { size: 100, loop: "" }), paint(`<g transform="translate(166 150)">${HANDLE}</g>`), paint(`<g transform="translate(167 112)">${IRON}</g>`, { held: [0, 0, 0], at: timeline(SINKS)([0, flies, flies + MOMENT, SINKS], (t) => [0, 0, t <= flies ? 1 : 0]) })], { pace: "linear", around: [142, 194], held: [0, 0], at: timeline(SINKS)(fromTo(0, SINKS, 40), (t) => [0, 0, 1, 1, swing(t) * 0.5]) }),
    someone("elisha", 240, { size: 114, ...LEFT }), someone("young_man_standing", 312, { size: 108, ...LEFT }),
  ];
};

export const FLOATS = 13;
export const ironFloats = () => {
  const [throws, lands, rises] = [2, 3, 4.6];
  const shore = [150, 116];
  const bob = (t) => (t < rises ? [0, 12, 0] : [Math.min(1, Math.max(0, (t - rises - 0.6) / 3.6)) * (shore[0] - WATER[0]), Math.min(1, Math.max(0, (t - rises - 0.6) / 3.6)) * (shore[1] - WATER[1]) + 1.6 * Math.sin(t * 3.2), 1, 1, 5 * Math.sin(t * 2.3)]);
  return [backdrop("nile_shore"),
    ...splash(FLOATS, WATER, lands, { high: 26, wide: 36, drops: 7 }), foam(FLOATS, WATER, lands + 0.1, 26, [0, 2]),
    // Up it comes, and it drifts to the bank.
    together([paint(`<g transform="translate(${WATER.join(" ")})"><g transform="rotate(-8)">${IRON}</g><path d="M-22 6 q 6 -4 11 0 t 11 0 t 11 0 t 11 0" fill="none" stroke="#e8f6fb" stroke-width="2.4" stroke-linecap="round" opacity=".9"/><path d="M-17 11 q 6 -3 10 0 t 10 0 t 10 0" fill="none" stroke="#bfe3f0" stroke-width="1.8" stroke-linecap="round" opacity=".8"/></g>`)], { pace: "linear", around: WATER, held: bob(FLOATS), at: timeline(FLOATS)([0, rises - 0.3, ...fromTo(rises, FLOATS, 44)], bob) }),
    foam(FLOATS, WATER, rises, 26, [0, 2]),
    thrown(FLOATS, `<path d="M-14 0 H 14" stroke="#4a2c18" stroke-width="5.4" stroke-linecap="round"/><path d="M-14 0 H 14 M2 0 l 6 -6" stroke="#96653a" stroke-width="3" stroke-linecap="round"/>`, [214, 122], WATER, 30, throws, lands, -300),
    someone("elisha", 246, { size: 114, ...LEFT, talks: true, start: 1 }),
    someone("youth_rust", 176, { size: 98, ...LEFT, bows: true, start: 9 }),
    put("young_man_joyful_rust", 316, 194, 104, { ...LEFT, hops: true, start: 5.4 }),
  ];
};
