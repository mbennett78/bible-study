// Jesus' stories of the seeds: the path, the rocks, the good soil, the weeds, the yeast and the net
// (Matthew 13, Mark 4, Luke 8).
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { ease, fromTo, timeline } from "./real-motion.js";
import { shine, sun, table, wheat } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
export const SOWS = 11;
const farmer = (x, options) => someone("young_man_standing", x, { size: 112, ...options });
const sways = (y, kind, high, wait = 0) => paint(wheat(y, kind, high), { loop: "sway", wait });

// "Some fell along the path, and the birds came and devoured it." (13:4)
const SEEDS = [[186, 190], [204, 194], [222, 188], [238, 194], [256, 190], [274, 195], [292, 190]];
export const birdsEat = () => {
  const eaten = (i) => 4.4 + i * 0.7;
  const drops = (i) => 0.6 + i * 0.22;
  return [
    backdrop("desert_road_dawn"), farmer(110, { bows: true }),
    ...SEEDS.map(([x, y], i) => paint(`<ellipse cx="${x}" cy="${y}" rx="2.300" ry="1.500" fill="#e2b04a" stroke="#7d5520" stroke-width=".7"/>`, {
      pace: "linear", held: [0, 0, 0], at: timeline(SOWS)([0, drops(i), ...fromTo(drops(i) + 0.05, drops(i) + 0.7, 6), eaten(i), eaten(i) + 0.05, SOWS], (t) => {
        const s = Math.min(1, Math.max(0, (t - drops(i)) / 0.7));
        return [(134 - x) * (1 - s), (150 - y) * (1 - s) ** 2 - 20 * Math.sin(Math.PI * s), t <= drops(i) || t > eaten(i) ? 0 : 1];
      }),
    })),
    ...[[0, 200, 178], [1, 246, 186], [2, 288, 180]].flatMap(([i, x, y]) => bird(i, x, y + 8)),
  ];
};
// A sparrow comes down out of the sky, hops along and pecks at the seeds.
const bird = (i, x, y) => {
  const down = 3 + i * 0.4;
  const look = (t) => {
    const s = ease((t - down + 1.6) / 1.6);
    if (t < down) return [110 * (1 - s) + 30, -150 * (1 - s), 1, 1, 8 * (1 - s)];
    const beat = (t - down) * 2.6 + i;
    const along = Math.min(1, (t - down) / 5);
    return [30 - 34 * along, -3 * Math.max(0, Math.sin(beat * 2)), 1, 1, -22 * Math.max(0, Math.sin(beat)) ** 2];
  };
  return [put("sparrow", x, y, 32, { ...still, flip: false, shade: false, pace: "linear", around: [x, y - 6], held: look(SOWS), at: timeline(SOWS)(fromTo(0, SOWS, 90), look) })];
};

// "It sprang up quickly, because the soil was shallow. But when the sun rose, the seedlings were
// scorched, and they withered because they had no root." (13:5-6)
export const DRIES = 13;
const SPROUTS = [[84, 190, 1], [112, 196, 0.85], [142, 187, 0.95], [244, 192, 1], [272, 197, 0.9], [300, 188, 1], [180, 198, 0.8]];
const sprout = (x, y, s, [stem, leaf, edge]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C 1 -10, -1 -18, 0 -26" fill="none" stroke="${edge}" stroke-width="4" stroke-linecap="round"/><path d="M0 0 C 1 -10, -1 -18, 0 -26" fill="none" stroke="${stem}" stroke-width="2.400" stroke-linecap="round"/>${[[-1, -12, 14], [1, -17, 15], [-1, -25, 11], [1, -26, 11]].map(([side, at, long]) => `<path d="M0 ${at} C ${side * long * 0.4} ${at - 9}, ${side * long} ${at - 9}, ${side * long * 1.15} ${at - 3} C ${side * long * 0.8} ${at + 2}, ${side * long * 0.3} ${at + 2}, 0 ${at} Z" fill="${leaf}" stroke="${edge}" stroke-width="1"/>`).join("")}</g>`;
const FRESH = ["#6f9a3c", "#93bf55", "#44602c"];
const DRY = ["#a8874c", "#cbab68", "#74572c"];
export const noRoots = () => {
  const [hot, dry] = [5.4, 9.6];
  const rises = (t) => ease((t - 3.6) / 3.6);
  return [
    backdrop("wilderness_desert_road"),
    paint(sun(286, 34, 17, "#ffe08a"), { pace: "linear", around: [286, 34], held: [0, 0, 1, 1.35], at: timeline(DRIES)([0, ...fromTo(3.6, 7.2, 10), DRIES], (t) => [-60 * (1 - rises(t)), 44 * (1 - rises(t)), 1, 0.9 + 0.45 * rises(t)]) }),
    paint(shine(286, 34, 190, "#ffd98a", 0.75), { held: [0, 0, 1], at: timeline(DRIES)([0, 3.6, 7.2, DRIES], (t) => [0, 0, t <= 3.6 ? 0 : 1]) }),
    ...[[60, 198, 74], [214, 199, 84], [326, 197, 70]].map(([x, y, size]) => put("rocky_ground", x, y, size, still)),
    ...SPROUTS.flatMap(([x, y, s], i) => {
      const up = 0.6 + i * 0.22;
      const look = (green) => (t) => {
        const grown = 0.15 + 0.85 * ease((t - up) / 1.9);
        const droops = ease((t - hot - i * 0.12) / (dry - hot));
        const brown = Math.min(1, Math.max(0, (t - hot - 0.8) / 2.6));
        return [0, 0, t < up ? 0 : green ? 1 - Math.max(0, brown - 0.6) / 0.4 : Math.min(1, brown / 0.6), grown * (1 - 0.22 * droops), (i % 2 ? 1 : -1) * 66 * droops + (droops ? 0 : 1.6 * Math.sin(t * 2 + i))];
      };
      return [FRESH, DRY].map((colors) => { const l = look(colors === FRESH); return paint(sprout(x, y, s, colors), { pace: "linear", around: [x, y], held: l(DRIES), at: timeline(DRIES)(fromTo(0, DRIES, 52), l) }); });
    }),
  ];
};

// Clumps of wheat close to us, on both sides.
const clump = (x, y, high) => `<image href="img/kids/wheat_clump.webp" x="${x}" y="${y - high}" width="${high * 1.375}" height="${high}"/>`;
const CLUMPS = [[-14, 78], [58, 66], [252, 66], [292, 78]];
// Wheat that comes up out of the ground at `y`, from `start` to `end`.
const growsUp = (seconds, y, high, [start, end], parts = [sways(y, "wheat_row", high)]) =>
  together([together(parts, { pace: "linear", held: [0, 0], at: timeline(seconds)([0, ...fromTo(start, end, 14), seconds], (t) => [0, high * 0.92 * (1 - ease((t - start) / (end - start)))]) })], { within: [[0, 0], [360, 0], [360, y - 1], [0, y - 1]] });
// "Still other seed fell on good soil and produced a crop." (13:8)
export const goodSoil = () => [
  backdrop("green_pasture"),
  growsUp(SOWS, 166, 84, [0.8, 5.4]),
  farmer(180, { hops: true, start: 6 }),
  growsUp(SOWS, 205, 78, [1.6, 6.2], CLUMPS.map(([x, high], i) => paint(clump(x, 205, high), { loop: "sway", wait: i }))),
];

// "But while everyone was asleep, his enemy came and sowed weeds among the wheat, and slipped away." (13:25)
export const enemyComes = () => {
  const walks = (t) => [-150 + 330 * ease(t / 10), -1.8 * Math.abs(Math.sin(t * 5.6))];
  const throws = [1.8, 3.4, 5, 6.6, 8.2];
  return [
    backdrop("hills_night"), night(sways(164, "wheat_green", 66)),
    together([someone("man_blue_angry", 110, { size: 110 })], { pace: "linear", held: walks(SOWS), at: timeline(SOWS)(fromTo(0, SOWS, 90), walks) }),
    ...throws.flatMap((start, k) => [0, 1, 2, 3].map((i) => {
      const x = 110 + walks(start)[0] + 34;
      return paint(`<ellipse cx="${x}" cy="140" rx="2" ry="1.400" fill="#4a3a52" stroke="#1f1826" stroke-width=".6"/>`, { pace: "linear", held: [0, 0, 0], at: timeline(SOWS)([0, start, ...fromTo(start + 0.05, start + 0.8, 6), start + 0.85, SOWS], (t) => { const s = (t - start) / 0.8; return s <= 0 || s > 1 ? [0, 0, 0] : [(14 + i * 9) * s, -14 * Math.sin(Math.PI * s) + (40 + (k % 2) * 6) * s * s, 1]; }) });
    })),
    night(sways(206, "wheat_green", 58, 1)),
  ];
};
const night = (part) => ({ ...part, svg: `<g style="filter:brightness(.5) saturate(.8)">${part.svg}</g>` });

// "Let both grow together until the harvest." (13:30): the weeds stand among the ripe wheat.
const WEEDS = [18, 52, 92, 268, 306, 340];
export const growTogether = () => [
  backdrop("green_pasture"), sways(166, "wheat_row", 84),
  someone("old_man_joyful", 150, { size: 112, talks: true }), someone("youth_rust", 222, { size: 96, ...LEFT }),
  ...CLUMPS.map(([x, high], i) => paint(clump(x, 205, high), { loop: "sway", wait: i })),
  ...WEEDS.map((x, i) => paint(sprout(x, 203, 0.95, ["#4f6b45", "#6d8a5c", "#2c3f2a"]), { loop: "sway", wait: i * 0.4 })),
];

// The dough rises (13:33).
export const RISES = 11;
export const yeast = () => [
  backdrop("home_room"), someone("young_woman_joyful_gold", 116, { size: 114 }), paint(table(228, 194, 118)),
  paint(`<ellipse cx="228" cy="150" rx="33" ry="17" fill="#ecd3a2" stroke="#a8814e" stroke-width="1.500"/><path d="M206 145 q 10 -8 24 -5 M232 143 q 12 1 18 8 M214 154 q 8 -5 16 -3" fill="none" stroke="#fbeccb" stroke-width="2" stroke-linecap="round"/>`, { pace: "linear", around: [228, 168], held: [0, 0, 1, 1.28], at: timeline(RISES)([0, ...fromTo(1.5, 8, 16), RISES], (t) => [0, 0, 1, 0.62 + 0.66 * ease((t - 1.5) / 6.5)]) }),
  paint(`<path d="M190 146 C 192 172, 208 169, 228 169 C 248 169, 264 172, 266 146 C 250 154, 206 154, 190 146 Z" fill="#b8693f" stroke="#5f3018" stroke-width="1.800" stroke-linejoin="round"/><path d="M194 153 C 212 160, 244 160, 262 153" fill="none" stroke="#e3a878" stroke-width="2.200"/>`),
];

// "When it was full, the men pulled it ashore. Then they sat down and sorted the good fish into
// containers." (13:48)
const basket = (x, y) => `<path d="M${x - 25} ${y - 24} L ${x - 19} ${y} Q ${x} ${y + 5} ${x + 19} ${y} L ${x + 25} ${y - 24} Q ${x} ${y - 16} ${x - 25} ${y - 24} Z" fill="#c08a4a" stroke="#6b431f" stroke-width="1.800" stroke-linejoin="round"/>${[-15, -9, -3].map((d) => `<path d="M${x - 25 - d / 6} ${y + d} q ${x > 0 ? 25 : 25} 7 ${50 + d / 3} 0" fill="none" stroke="#7d5226" stroke-width="1.200"/>`).join("")}`;
export const SORTS = 12;
export const sortsFish = () => {
  const tosses = [[158, 190, 2], [186, 194, 4.8], [204, 188, 7.6]];
  const [bx, by] = [282, 196];
  return [
    backdrop("sea_of_galilee"), someone("andrew", 78, { size: 112 }), someone("james_son_of_zebedee", 326, { size: 112, ...LEFT }),
    paint(`<path d="M112 196 Q 126 176 176 178 Q 232 176 240 197 Q 178 206 112 196 Z" fill="#8a6a40" opacity=".28"/>`),
    ...[[134, 190, 32], [170, 184, 32], [218, 190, 32]].map(([x, y, size], i) => put("fish", x, y, size, { shade: false, flip: i === 1, pace: "linear", around: [x, y - 8], held: [0, 0], at: timeline(SORTS)(fromTo(0, SORTS, 60), (t) => [0, -1.6 * Math.abs(Math.sin(t * 4 + i)), 1, 1, 7 * Math.sin(t * 5 + i * 2)]) })),
    ...tosses.map(([x, y, start], i) => put("fish", x, y, 32, { shade: false, flip: i === 1, pace: "linear", around: [x, y - 8], held: [bx - x, by - 14 - y, 1, 0.8, 70], at: timeline(SORTS)([0, start, ...fromTo(start + 0.06, start + 0.9, 10), SORTS], (t) => { const s = Math.min(1, Math.max(0, (t - start) / 0.9)); return [(bx - x) * s, (by - 14 - y) * s - 30 * Math.sin(Math.PI * s), 1, 1 - 0.2 * s, 70 * s]; }) })),
    paint(`<g fill="none"><path d="M108 197 Q 126 172 176 174 Q 234 172 244 198" stroke="#8d6d42" stroke-width="3"/><path d="M108 197 Q 126 172 176 174 Q 234 172 244 198 Q 178 208 108 197" stroke="#f5e8c8" stroke-width="1.700"/><path d="${Array.from({ length: 9 }, (_, i) => `M${116 + i * 14} 198 L ${132 + i * 12} ${177 + (i % 2)} M${236 - i * 14} 198 L ${220 - i * 12} ${177 + (i % 2)}`).join(" ")}" stroke="#f5e8c8" stroke-width="1" opacity=".85"/></g>`),
    paint(basket(bx, by)),
  ];
};

