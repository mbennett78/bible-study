// The donkey sees the angel in the road three times, and Balaam doesn't (Numbers 22:22-30).
import { backdrop, paint, put, together } from "./picture-book.js";
import { fromTo, legs, puff, timeline, walking } from "./real-motion.js";
import { shaded, shine } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };

const angel = (x, y, size) => [paint(shine(x, y - size * 0.56, size * 0.8, "#fff0bc", 0.85), { loop: "glow" }), put("angel_standing_serious", x, y, size, { ...LEFT, loop: "breathe" })];
const balaam = (seconds, mood, places) => walking(seconds, [put(`joshua${mood}`, places[0][1], places[0][2], 108, still)], places, { step: 0.5, hop: 1.8 });

// "The donkey saw the angel... and turned off the path and went into a field."
export const TURNS = 13;
export const turnsAside = () => {
  const stops = 3.4;
  return [backdrop("green_pasture"),
    paint(shaded(["#dcc08a", "#c9a669"], (dust) => `<path d="M-10 200 C 60 176, 170 172, 370 160 V 186 C 250 190, 150 194, 110 204 Z" fill="${dust}" opacity=".85"/>`)),
    ...angel(304, 178, 118),
    walking(TURNS, [
      together(legs(TURNS, "donkey", -50, 192, 88, [0.2, stops]), { held: [0, 0, 0], at: timeline(TURNS)([0, stops, stops + 0.05, TURNS], (t) => [0, 0, t <= stops ? 1 : 0]) }),
      together([put("donkey_worried", -50, 192, 88, still)], { held: [0, 0, 1], at: timeline(TURNS)([0, stops, stops + 0.05, TURNS], (t) => [0, 0, t <= stops ? 0 : 1]) }),
    ], [[0.2, -50, 192], [stops, 196, 186], [5, 196, 186], [5.8, 184, 186], [9.2, 92, 140, 0.68]], { step: 0.36, hop: 2, held: [142, -52, 1, 0.68] }),
    puff(TURNS, [[180, 186, 5], [190, 183, 7], [200, 186, 5]], [190, 186], [10, -6], 1.8, 5.6, 1.6),
    balaam(TURNS, "", [[0.4, -110, 196], [stops + 0.3, 122, 194], [TURNS, 122, 194]]),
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
  const hurts = 5;
  const donkey = [[0.3, 60, 190], [3, 150, 186], [4.2, 150, 186], [hurts, 128, 164], [SQUEEZES, 128, 164]];
  return [backdrop("hill_country_olive_fig_trees"),
    paint(wall(-8, 252, 108, 4)),
    ...angel(300, 182, 120),
    walking(SQUEEZES, [put("donkey_worried", 60, 190, 96, still)], donkey, { step: 0.4, hop: 1.4, held: [68, -26] }),
    puff(SQUEEZES, [[96, 150, 4], [104, 146, 5]], [100, 150], [-6, -8], 1.6, hurts, 1.4),
    // His foot is hurt: he hops on the other one.
    walking(SQUEEZES, [together([put("joshua_angry", -20, 198, 108, still)], { pace: "linear", around: [-20, 198], held: [0, 0], at: timeline(SQUEEZES)(fromTo(0, SQUEEZES, 84), (t) => (t < hurts + 0.2 || t > hurts + 3 ? [0, 0] : [0, -5 * Math.abs(Math.sin((t - hurts) * 6)), 1, 1, 7])) })], [[0.3, -20, 198], [3.4, 82, 198], [SQUEEZES, 82, 198]], { step: 0.5, hop: 1.8, held: [102, 0] }),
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
