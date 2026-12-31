// The donkey sees the angel in the road three times, and Balaam doesn't (Numbers 22:22-30).
import { backdrop, paint, put } from "./picture-book.js";
import { fromTo, puff, strides, timeline } from "./real-motion.js";
import { shaded, shine } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };

const angel = (x, y, size) => [paint(shine(x, y - size * 0.56, size * 0.8, "#fff0bc", 0.85), { loop: "glow" }), put("angel_sword", x, y, size, { loop: "breathe" })];
const RIDER = 150;
const TROT = { step: 0.34, hop: 1.4 };

// "The donkey saw the angel... and turned off the path and went into a field."
export const TURNS = 12;
export const turnsAside = () => {
  const [sees, turns] = [3.6, 5.2];
  return [backdrop("green_pasture"),
    paint(shaded(["#dcc08a", "#c9a669"], (dust) => `<path d="M-10 200 C 60 176, 170 172, 370 160 V 186 C 250 190, 150 194, 110 204 Z" fill="${dust}" opacity=".85"/>`)),
    ...angel(312, 176, 122),
    strides(TURNS, "balaam_riding", [[0.2, -80, 192], [sees, 176, 188], [turns, 176, 188]], RIDER, { ...TROT, inside: "end" }),
    puff(TURNS, [[176, 188, 5], [188, 185, 7], [200, 188, 5]], [190, 188], [12, -6], 1.8, sees, 1.6),
    strides(TURNS, "balaam_riding", [[turns - 0.1, 176, 188], [9.4, 70, 140, 0.62]], RIDER, { ...TROT, flip: true, inside: "start", held: [-106, -48, 1, 0.62] }),
    puff(TURNS, [[186, 188, 5], [200, 185, 7], [212, 188, 5]], [200, 188], [14, -8], 1.9, turns, 1.7),
  ];
};

// "...a narrow passage between two vineyards, with walls on both sides."
const COLORS = ["#d8c09a", "#c9ac80", "#e0cca8", "#bfa27a", "#d2b68c"];
const wall = (from, to, top, rows) => {
  const stones = [];
  for (let r = 0; r < rows; r++) {
    for (let x = from - (r % 2) * 11, i = 0; x < to; i++) {
      const w = 17 + ((i * 7 + r * 5) % 13);
      const y = top + r * 12 + ((i * 5 + r * 3) % 4) - 2;
      stones.push(`<path d="M${x + 3} ${y + 1} q ${w / 2 - 2} -4 ${w - 6} 0 q 5 2 4 7 q -1 5 -6 5 q ${-(w - 14) / 2} 2 ${-(w - 14)} 0 q -6 0 -5 -6 q 0 -5 5 -6 Z" fill="${COLORS[(i * 3 + r * 2) % 5]}" stroke="#7a5c3a" stroke-width="1.3" stroke-linejoin="round"/>`);
      x += w;
    }
  }
  return `<path d="M${from} ${top + 5} H ${to} V ${top + rows * 12} H ${from} Z" fill="#8a6d49"/>${stones.reverse().join("")}`;
};
export const SQUEEZES = 12;
export const pressesTheWall = () => {
  const [sees, hurts] = [3.4, 5];
  const mark = (d) => `<path d="${d}" fill="none" stroke="#c8452f" stroke-width="2.4" stroke-linecap="round"/>`;
  return [backdrop("hill_country_olive_fig_trees"),
    paint(wall(-8, 252, 108, 4)),
    ...angel(306, 182, 122),
    strides(SQUEEZES, "balaam_riding", [[0.3, -60, 194], [sees, 168, 192], [sees + 0.7, 168, 192], [hurts, 142, 168]], RIDER, { ...TROT, held: [202, -26] }),
    puff(SQUEEZES, [[96, 156, 4], [104, 152, 5]], [100, 156], [-8, -8], 1.6, hurts, 1.4),
    // His foot is hurt.
    paint(mark("M100 124 l -7 -4 M 99 132 l -8 1 M 103 140 l -6 5"), { held: [0, 0, 1], at: timeline(SQUEEZES)([0, hurts, hurts + 0.1, 9, 9.6, SQUEEZES], (t) => [0, 0, t > hurts && t <= 9 ? 1 : 0]) }),
    paint(wall(-8, 34, 188, 2) + wall(238, 372, 190, 2)),
  ];
};

// "She lay down under Balaam... Then the LORD opened the donkey's mouth."
export const SPEAKS = 13;
export const sheSpeaks = () => {
  const [lies, speaks] = [2.4, 5.6];
  const [x, y] = [128, 178];
  const low = (t) => 24 * Math.min(1, Math.max(0, (t - lies) / 1.2));
  const look = (t) => [0, low(t), 1, 1, t > speaks && t < 11.6 ? 2.6 * Math.sin((t - speaks) * 4.2) : 0, y + 1];
  return [backdrop("wilderness_desert_road"),
    ...angel(318, 170, 104),
    paint(`<ellipse cx="${x}" cy="${y}" rx="40" ry="6" fill="#5b3a1e" opacity=".28"/>`),
    put("donkey_worried", x, y, 104, { ...still, shade: false, pace: "linear", around: [x, y - 20], held: look(SPEAKS), at: timeline(SPEAKS)(fromTo(0, SPEAKS, 78), look) }),
    puff(SPEAKS, [[96, 180, 5], [128, 182, 6], [160, 180, 5]], [128, 180], [9, -5], 1.7, lies + 1, 1.6),
    put("joshua_angry", 232, 194, 112, { ...LEFT, ...still, held: [0, 0, 0], at: timeline(SPEAKS)([0, speaks, speaks + 0.4, SPEAKS], (t) => [0, 0, t <= speaks ? 1 : 0]) }),
    put("joshua_puzzled", 232, 194, 112, { ...LEFT, ...still, at: timeline(SPEAKS)([0, speaks, speaks + 0.4, SPEAKS], (t) => [0, 0, t <= speaks ? 0 : 1]) }),
  ];
};
