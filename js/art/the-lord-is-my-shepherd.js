// Psalm 23, all of it, a line to a page. David, who kept his father's sheep, walks through the psalm with
// his own small flock. The Lord Himself is never drawn: only light. The words are in pages-whole-passages.js.
import { seenFrom } from "./camera.js";
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { fromTo, onFoot, timeline, walking } from "./real-motion.js";
import { beam, shadow, shine, starlight, prop } from "./scenery.js";

const air = { shade: false };
const LEFT = { flip: true };
const shows = (start, end) => ({ [`0-${start}`]: [0, 0, 0], [`${end}-100`]: [0, 0, 1] });

// David walks ahead, and his sheep trot after him. Sheep: [how far behind him, y, size].
const FLOCK = [[-68, 194, 58], [-122, 199, 54], [-168, 192, 46]];
const flock = (seconds, from, to, { size = 114, y = 190, sheep = FLOCK, end = 1, up = 0, held } = {}) => {
  const along = to - from;
  const [start, stop] = [0.4, seconds * 0.74];
  const stay = held ?? [along, up, 1, end];
  return [
    ...sheep.map(([behind, low, big], i) =>
      walking(seconds, onFoot(seconds, "sheep", from + behind, low, big * 1.04, [start + 0.3 * (i + 1), stop + 0.3 * (i + 1)]), [[start + 0.3 * (i + 1), from + behind, low], [stop + 0.3 * (i + 1), to + behind * end, low + up]].map((p, k) => [...p, k ? end : 1]), { step: 0.56 + i * 0.03, hop: 0.9, held: [to + behind * end - from - behind, stay[1], 1, end] }),
    ),
    walking(seconds, [put("david_shepherd", from, y, size)], [[start, from, y, 1], [stop, to, y + up, end]], { step: 0.52, held: stay }),
  ];
};

// Small glints that come and go on the water.
const glints = [[232, 112], [262, 118], [296, 113], [330, 119], [206, 116], [281, 108]].map(([x, y], i) => paint(`<path d="M${x - 8} ${y} q 8 -3 16 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`, { loop: "twinkle", wait: i }));

// Oil, in a small jar beside him; drops of gold on his head.
const OIL = prop("shepherd_oil", 192, 135.4, 72, 64.6);
const POUR = 10;
const drops = [[104, 0.8], [118, 1.7], [110, 2.7], [124, 3.6], [112, 4.6]].map(([x, start]) =>
  paint(`<path d="M${x} 26 c 3.4 5, 5 8, 0 11 c -5 -3, -3.4 -6, 0 -11 Z" fill="#f0c04a" stroke="#b98420" stroke-width=".8"/>`, {
    pace: "linear",
    held: [0, 0, 0],
    at: timeline(POUR)([0, start, start + 0.1, ...fromTo(start + 0.2, start + 1, 6), start + 1.1, POUR], (t) => (t <= start || t > start + 1.05 ? [0, 0, 0] : [0, 48 * Math.min(1, Math.max(0, (t - start - 0.1) / 0.9)) ** 2, 1])),
  }),
);

// The cup fills to the brim, and runs over.
const OVER = 11;
// Wine over the front of the rim, a little farther down each time.
const picture = (name, x, y, width, height) => `<image href="img/kids/${name}.webp" x="${x}" y="${y}" width="${width}" height="${height}"/>`;
const spill = (stage, start) =>
  paint(picture(`cup_overflows_${stage}`, 125, 82, 110, 106), { at: timeline(OVER)([0, start, start + 1.3, OVER], (t) => [0, 0, t > start ? 1 : 0]) });
const cup = [
  backdrop("home_room"),
  paint(shadow(0.12)),
  paint(prop("wide_table", 56, 166, 248, 45)),
  paint(shine(180, 96, 92, "#ffe9a8", 0.8), { loop: "glow" }),
  paint(picture("cup_pool", 104, 167, 152, 21), { around: [180, 176], at: timeline(OVER)([0, 5, 8.6, OVER], (t) => [0, 0, t > 5 ? 1 : 0, t > 8 ? 1 : 0.4]) }),
  put("cup_wine", 180, 180, 130, { ...air, loop: "" }),
  spill(1, 1.6),
  spill(2, 3.2),
  spill(3, 4.8),
];

const enemies = [[312, 146], [340, 149]].map(([x, y], i) => put("soldier_standing", x, y, 46, { ...LEFT, loop: "breathe", wait: i }));

const scene = (seconds, ...parts) => ({ seconds, parts });
export const SHEPHERD = {
  shepherd: scene(11, backdrop("green_pasture"), ...flock(11, 40, 236, { size: 116 })),
  pastures: scene(11, seenFrom([180, 100, 1], [170, 120, 1.36], [
    backdrop("green_pasture"), put("sheep_resting", 236, 170, 50, { ...LEFT, loop: "breathe", wait: 2 }), someone("david", 288, { size: 110, ...LEFT }), put("sheep_resting", 80, 182, 60, { loop: "breathe", wait: 1 }), put("sheep_resting", 172, 194, 78, { loop: "breathe" }),
  ])),
  waters: scene(11, backdrop("rocky_spring_oasis"), ...glints, ...flock(11, 20, 196, { size: 110, sheep: FLOCK.slice(0, 2) })),
  soul: scene(10, seenFrom([180, 100, 1], [186, 124, 1.4], [
    backdrop("hills_dusk"), paint(beam(180, 180)), someone("david", 206, { size: 124 }), put("sheep_resting", 128, 198, 72, { loop: "breathe" }),
  ])),
  paths: scene(12, backdrop("wilderness_desert_road"), ...flock(12, 110, 262, { size: 112, end: 0.5, up: -66 })),
  valley: scene(12, backdrop("dark_valley"), paint(shadow(0.2)), ...flock(12, 30, 206, { size: 110, sheep: FLOCK.slice(0, 2) })),
  withMe: scene(11, seenFrom([180, 100, 1], [186, 116, 1.26], [
    backdrop("dark_valley"), paint(beam(186, 210), { at: shows(5, 45) }), paint(shine(186, 130, 110, "#ffeeb8", 0.7), { at: shows(5, 45) }), put("lamb", 252, 186, 52, { ...LEFT, loop: "breathe", wait: 2 }), someone("david_ready", 186, { size: 118 }), put("lamb", 128, 197, 60, { loop: "breathe" }),
  ])),
  staff: scene(10, seenFrom([180, 100, 1], [172, 112, 1.34], [
    backdrop("dark_valley"), paint(starlight(26, 70), { loop: "glow" }), paint(beam(180, 220)), put("lamb", 262, 180, 50, { ...LEFT, loop: "breathe", wait: 2 }), put("david_shepherd", 162, 194, 124, { loop: "breathe" }), put("lamb", 226, 197, 62, { ...LEFT, loop: "breathe" }),
  ])),
  table: scene(10, backdrop("hills_dusk"), paint(beam(160, 170)), ...enemies, put("david_glad", 176, 176, 104, { ...air, loop: "breathe" }), put("feast_table", 176, 206, 240, { ...air, loop: "" })),
  oil: scene(POUR, seenFrom([180, 100, 1], [122, 104, 1.7], [
    backdrop("home_room"), paint(beam(114, 120)), paint(shine(114, 92, 62, "#ffe08a", 0.85), { loop: "glow" }), paint(OIL), someone("david_glad", 114, { size: 124 }), ...drops,
  ])),
  cup: scene(OVER, seenFrom([180, 104, 1], [180, 118, 1.3], cup)),
  goodness: scene(12, backdrop("desert_road_dawn"), paint(shine(300, 60, 120, "#fff0b8", 0.7), { loop: "glow" }), ...flock(12, 40, 246, { size: 116 })),
  house: scene(12, backdrop("hills_dusk"), paint(beam(236, 190)), together([put("tabernacle_sanctuary", 252, 178, 176, { ...air, loop: "" })]), ...flock(12, 10, 112, { size: 112, sheep: [[-54, 197, 50]] })),
};
