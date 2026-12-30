// Psalm 23, all of it, a line to a page. David, who kept his father's sheep, walks through the psalm with
// his own small flock. The Lord Himself is never drawn: only light. The words are in pages-whole-passages.js.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { fromTo, onFoot, timeline, walking } from "./real-motion.js";
import { beam, shadow, shaded, shine, starlight } from "./scenery.js";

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
    walking(seconds, [put("david", from, y, size)], [[start, from, y, 1], [stop, to, y + up, end]], { step: 0.52, held: stay }),
  ];
};

// A lamb folds its legs and settles into the grass.
const settles = (seconds, x, y, size, start, options) => {
  const down = size * 0.15;
  const blades = Array.from({ length: 13 }, (_, i) => {
    const at = x - size * 0.46 + i * size * 0.077;
    return `M${at} ${y + 5} q ${(i % 3) - 1} -7, ${(i % 3) * 2 - 2} -${11 + (i % 4) * 2.4}`;
  }).join(" ");
  return [
    put("lamb", x, y, size, { ...options, held: [0, down], at: timeline(seconds)([0, start, ...fromTo(start + 0.2, start + 1.3, 6), seconds], (t) => {
      const s = Math.min(1, Math.max(0, (t - start) / 1.3));
      return [0, down * s * s * (3 - 2 * s)];
    }) }),
    paint(`<ellipse cx="${x}" cy="${y + 7}" rx="${size * 0.52}" ry="7" fill="#96a83c"/><path d="${blades}" fill="none" stroke="#7d9433" stroke-width="2.6" stroke-linecap="round"/><path d="${blades}" fill="none" stroke="#a9ba4b" stroke-width="1.1" stroke-linecap="round"/>`),
  ];
};

// Small glints that come and go on the water.
const glints = [[232, 112], [262, 118], [296, 113], [330, 119], [206, 116], [281, 108]].map(([x, y], i) => paint(`<path d="M${x - 8} ${y} q 8 -3 16 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`, { loop: "twinkle", wait: i }));

// A shepherd's staff and his rod, leaning on a rock.
const STAFF = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M250 194 L 278 92 C 283 70, 312 74, 306 94 C 304 102, 297 102, 294 98" stroke="#4d2f19" stroke-width="8"/><path d="M250 194 L 278 92 C 283 70, 312 74, 306 94 C 304 102, 297 102, 294 98" stroke="#a8703f" stroke-width="5"/><path d="M276 195 L 300 128" stroke="#4d2f19" stroke-width="9"/><path d="M276 195 L 300 128" stroke="#8a5a30" stroke-width="6"/><path d="M299 131 L 303 119" stroke="#4d2f19" stroke-width="15"/><path d="M299 131 L 303 119" stroke="#8a5a30" stroke-width="11.5"/></g>`;

// Oil, in a small jar beside him; drops of gold on his head.
const OIL = shaded(["#d79a62", "#b87443", "#8a5230"], (clay) => `<path d="M196 170 h64 v8 h-64 Z M204 178 h8 v18 h-8 Z M244 178 h8 v18 h-8 Z" fill="#9a6234" stroke="#5b3a1e" stroke-width="1.8" stroke-linejoin="round"/><path d="M222 142 h12 v6 c 12 4, 14 22, 0 22 h-12 c -14 0, -12 -18, 0 -22 Z" fill="${clay}" stroke="#5b3a1e" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="228" cy="142" rx="7.4" ry="2.6" fill="#e9b93f" stroke="#5b3a1e" stroke-width="1.6"/>`);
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
// Wine over the front of the rim in soft drips: [x, how far down, half its width] for each one.
const spill = (drips, start) => {
  const edge = (x) => 88 + 11 * Math.sqrt(Math.max(0, 1 - ((x - 180) / 52) ** 2)); // the front of the rim
  const shape = drips.map(([x, low, w]) => `L ${x - w * 1.7} ${edge(x - w * 1.7) + 5} C ${x - w} ${edge(x) + 7}, ${x - w} ${edge(x) + 14}, ${x - w} ${low - w} A ${w} ${w} 0 0 0 ${x + w} ${low - w} C ${x + w} ${edge(x) + 14}, ${x + w} ${edge(x) + 7}, ${x + w * 1.7} ${edge(x + w * 1.7) + 5}`).join(" ");
  const light = drips.map(([x, low, w]) => `M ${x - w * 0.3} ${edge(x) + 10} V ${low - w * 1.4}`).join(" ");
  return paint(`<path d="M132 86 ${shape} L 228 86 Q 180 112 132 86 Z" fill="#8c1c3f" stroke="#4d0c22" stroke-width="1.6" stroke-linejoin="round"/><path d="${light}" fill="none" stroke="#d0708c" stroke-width="2" stroke-linecap="round" opacity=".8"/>`, {
    around: [180, 90],
    at: timeline(OVER)([0, start, start + 1.3, OVER], (t) => [0, 0, t > start ? 1 : 0]),
  });
};
const cup = [
  backdrop("home_room"),
  paint(shadow(0.12)),
  paint(`<rect x="60" y="170" width="240" height="30" fill="#9a6234" stroke="#5b3a1e" stroke-width="2"/><path d="M60 178 H300" stroke="#6f4424" stroke-width="1.6"/>`),
  paint(shine(180, 96, 92, "#ffe9a8", 0.8), { loop: "glow" }),
  paint(`<ellipse cx="180" cy="176" rx="70" ry="7" fill="#7d1636"/><path d="M130 174 q 20 -3 42 0" fill="none" stroke="#c96a86" stroke-width="1.6" stroke-linecap="round"/>`, { around: [180, 176], at: timeline(OVER)([0, 5, 8.6, OVER], (t) => [0, 0, t > 5 ? 1 : 0, t > 8 ? 1 : 0.4]) }),
  put("cup_wine", 180, 180, 130, { ...air, loop: "" }),
  spill([[148, 108, 5], [170, 112, 6], [194, 110, 5], [213, 107, 4]], 1.6),
  spill([[148, 128, 6], [170, 142, 7], [194, 124, 6], [213, 134, 5]], 3.2),
  spill([[148, 158, 7], [170, 178, 8], [194, 146, 7], [213, 174, 6]], 4.8),
];

const enemies = [[312, 146], [340, 149]].map(([x, y], i) => put("soldier_standing", x, y, 46, { ...LEFT, loop: "breathe", wait: i }));

const scene = (seconds, ...parts) => ({ seconds, parts });
export const SHEPHERD = {
  shepherd: scene(11, backdrop("green_pasture"), ...flock(11, 40, 236, { size: 116 })),
  pastures: scene(11, backdrop("green_pasture"), someone("david", 288, { size: 110, ...LEFT }), ...settles(11, 208, 178, 56, 1, LEFT), ...settles(11, 142, 186, 66, 2.2), ...settles(11, 62, 182, 58, 3.4)),
  waters: scene(11, backdrop("rocky_spring_oasis"), ...glints, ...flock(11, 20, 196, { size: 110, sheep: FLOCK.slice(0, 2) })),
  soul: scene(10, backdrop("hills_dusk"), paint(beam(180, 180)), someone("david", 206, { size: 124 }), walking(10, onFoot(10, "sheep", 40, 196, 66, [0.4, 4.4]), [[0.4, 40, 196], [4.4, 138, 196]], { step: 0.3, hop: 2.6, held: [98, 0] })),
  paths: scene(12, backdrop("wilderness_desert_road"), ...flock(12, 110, 262, { size: 112, end: 0.5, up: -66 })),
  valley: scene(12, backdrop("dark_valley"), paint(shadow(0.2)), ...flock(12, 30, 206, { size: 110, sheep: FLOCK.slice(0, 2) })),
  withMe: scene(11, backdrop("dark_valley"), paint(beam(186, 210), { at: shows(5, 45) }), paint(shine(186, 130, 110, "#ffeeb8", 0.7), { at: shows(5, 45) }), someone("david", 186, { size: 118 }), put("lamb", 116, 196, 60, { loop: "breathe" }), put("lamb", 254, 197, 54, { ...LEFT, loop: "breathe", wait: 2 })),
  staff: scene(10, backdrop("dark_valley"), paint(starlight(26, 70), { loop: "glow" }), paint(beam(200, 200)), someone("david", 112, { size: 118 }), put("lamb", 184, 196, 62, { ...LEFT, loop: "breathe" }), put("stones", 306, 196, 148, air), paint(STAFF)),
  table: scene(10, backdrop("hills_dusk"), paint(beam(160, 170)), ...enemies, someone("david", 72, { size: 116 }), put("feast_table", 196, 198, 178, { ...air, loop: "" })),
  oil: scene(POUR, backdrop("home_room"), paint(beam(114, 120)), paint(shine(114, 98, 56, "#ffe08a", 0.8), { loop: "glow" }), paint(OIL), someone("david", 114, { size: 124 }), ...drops),
  cup: scene(OVER, ...cup),
  goodness: scene(12, backdrop("desert_road_dawn"), paint(shine(300, 60, 120, "#fff0b8", 0.7), { loop: "glow" }), ...flock(12, 40, 246, { size: 116 })),
  house: scene(12, backdrop("hills_dusk"), paint(beam(236, 190)), together([put("tabernacle_sanctuary", 252, 178, 176, { ...air, loop: "" })]), ...flock(12, 10, 112, { size: 112, sheep: [[-54, 197, 50]] })),
};
