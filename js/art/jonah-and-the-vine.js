// Outside Nineveh (Jonah 4): Jonah's little shelter, the vine that grows up in a night, the worm, and the hot wind.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { ease, fromTo, timeline } from "./real-motion.js";
import { beam, shaded, sun } from "./scenery.js";

const FOOT = [262, 196]; // where the vine comes out of the ground
const STEM = "M262 196 C 272 150, 262 110, 246 76 C 226 46, 190 40, 152 50";
const LEAVES = [[265, 160, 0.7, 15], [264, 136, 0.75, 195], [259, 108, 0.9, 10], [244, 72, 0.95, 20], [247, 76, 0.9, -45], [226, 56, 0.95, -80], [222, 54, 0.8, 95], [194, 48, 1, -110], [196, 50, 0.8, 80], [168, 48, 0.95, -100], [158, 50, 0.9, 160], [156, 50, 0.95, -150]];
const leaf = ([x, y, size, turn], fill, edge) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})"><path d="M0 0 C 4 -22, 22 -28, 34 -20 C 48 -18, 54 -6, 58 0 C 54 6, 48 18, 34 20 C 22 28, 4 22, 0 0 Z" fill="${fill}" stroke="${edge}" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 0 H46 M18 0 L 32 -13 M18 0 L 32 13" fill="none" stroke="#f0ecc0" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round"/></g>`;
const vine = ([light, dark, deep, edge, stem], leaves = LEAVES) =>
  shaded([light, dark], (a) => shaded([dark, deep], (b) => `<path d="${STEM}" fill="none" stroke="#5b3a1e" stroke-width="11" stroke-linecap="round"/><path d="${STEM}" fill="none" stroke="${stem}" stroke-width="7" stroke-linecap="round"/>${leaves.map((l, i) => leaf(l, i % 2 ? b : a, edge)).join("")}`, { x2: 1 }), { x2: 1 });
const GREEN = vine(["#a3bd63", "#6f9443", "#456c30", "#3f4d22", "#6f8f3c"]);
// Dried up: smaller, brown leaves that hang down.
const DRY = vine(["#dcbf82", "#bd9553", "#977040", "#5b4326", "#8a6a3c"], LEAVES.map(([x, y, size, turn], i) => [x, y, size * 0.7, 90 + ((turn + 720) % 40) - 20 + (i % 3) * 6]));

// The city far away, inside its walls.
const NINEVEH = shaded(["#efd3a0", "#cfa468"], (wall) => {
  const tower = (x, w, h) => `<path d="M${x} 104 v${-h} h${w} v${h} Z" fill="${wall}" stroke="#6b4a2c" stroke-width="1"/><path d="M${x} ${104 - h} ${`v-3 h${w / 5} v3 h${w / 5} `.repeat(3).slice(0, -7)}" fill="${wall}" stroke="#6b4a2c" stroke-width="1"/><path d="M${x + 1} ${110 - h} h${w - 2}" stroke="#3f6f9c" stroke-width="2.2"/>`;
  return `${tower(196, 14, 26)}${tower(222, 18, 34)}<path d="M176 104 v-14 h84 v14 Z" fill="${wall}" stroke="#6b4a2c" stroke-width="1"/><path d="M176 95 h84" stroke="#3f6f9c" stroke-width="2"/>${tower(172, 12, 20)}${tower(252, 12, 20)}<path d="M212 104 v-7 a6 6 0 0 1 12 0 v7 Z" fill="#5b3a24"/>`;
});
// A few poles with branches on top.
const SHELTER = `<path d="M34 194 L 40 92 M132 194 L 126 92" stroke="#5b3a1e" stroke-width="7" stroke-linecap="round"/><path d="M34 194 L 40 92 M132 194 L 126 92" stroke="#a4764a" stroke-width="4" stroke-linecap="round"/><path d="M22 96 L 144 96" stroke="#5b3a1e" stroke-width="8" stroke-linecap="round"/><path d="M22 96 L 144 96" stroke="#a4764a" stroke-width="5" stroke-linecap="round"/>${Array.from({ length: 15 }, (_, i) => `<path d="M${18 + i * 9} ${95 - (i % 3) * 2} q ${4 + (i % 4)} -14 ${14 + (i % 3) * 2} -${15 + (i % 4) * 2}" fill="none" stroke="#6b5a2c" stroke-width="4.6" stroke-linecap="round"/><path d="M${18 + i * 9} ${95 - (i % 3) * 2} q ${4 + (i % 4)} -14 ${14 + (i % 3) * 2} -${15 + (i % 4) * 2}" fill="none" stroke="${i % 2 ? "#b9a45a" : "#9c8f4a"}" stroke-width="3" stroke-linecap="round"/>`).join("")}`;
const outside = (...parts) => [backdrop("desert_hills"), paint(NINEVEH), paint(SHELTER), ...parts];
const jonah = (name, x = 176, options) => someone(name, x, { y: 194, size: 106, ...options });

// "He made himself a shelter and sat in its shade to see what would happen to the city."
export const waitsAndWatches = () => outside(jonah("jonah_angry", 84, { size: 96, y: 192 }));

// "It grew up to provide shade over Jonah's head."
export const VINE_SECONDS = 12;
export const vineGrows = () => {
  const move = timeline(VINE_SECONDS);
  const grown = (t) => 0.06 + 0.94 * ease((t - 0.6) / 5);
  return outside(
    jonah("jonah", 176, { at: move([0, 5.6, 6, VINE_SECONDS], (t) => [0, 0, t > 5.8 ? 0 : 1]), held: [0, 0, 0] }),
    jonah("jonah_relieved", 176, { at: move([0, 5.6, 6, VINE_SECONDS], (t) => [0, 0, t > 5.8 ? 1 : 0]) }),
    together([paint(GREEN, { loop: "sway" })], { pace: "linear", around: FOOT, held: [0, 0], at: move(fromTo(0, VINE_SECONDS, 60), (t) => [0, 0, 1, grown(t), 4 * Math.sin(t * 2.2) * (1 - ease((t - 0.6) / 6))]) }),
  );
};

// "God appointed a worm that attacked the plant so that it withered." It comes along the ground, inch by inch.
export const WORM_SECONDS = 13;
const WORM = `<g stroke="#5d6f24" stroke-width="1.2">${[0, 6, 12, 18].map((x, i) => `<circle cx="${x}" cy="${-5 - (i === 1 || i === 2 ? 2 : 0)}" r="5" fill="${i % 2 ? "#c9d86a" : "#b3c653"}"/>`).join("")}<circle cx="25" cy="-8" r="6.4" fill="#d7e47c"/></g><circle cx="27" cy="-9.4" r="1.5" fill="#33261a"/><path d="M25.6 -5.4 q 2 1.6 4 .2" fill="none" stroke="#33261a" stroke-width=".9" stroke-linecap="round"/><path d="M23 -14 l-1.6 -4 M27 -14.2 l1 -4" stroke="#5d6f24" stroke-width="1.1" stroke-linecap="round"/>`;
export const wormComes = () => {
  const move = timeline(WORM_SECONDS);
  const EATS = 4.6;
  const DRIES = 6.6;
  const times = fromTo(0, WORM_SECONDS, 100);
  const droops = (t) => ease((t - DRIES) / 4);
  const hangs = (t) => [0, 0, 1, 1 - 0.08 * droops(t), 3 * droops(t)];
  return outside(
    jonah("jonah", 170),
    together([
      paint(GREEN, { pace: "linear", held: [0, 0, 0], at: move([0, DRIES, DRIES + 3, WORM_SECONDS], (t) => [0, 0, t > DRIES ? 0 : 1]) }),
      paint(DRY, { pace: "linear", at: move([0, DRIES - 0.6, DRIES + 1.6, WORM_SECONDS], (t) => [0, 0, t > DRIES ? 1 : 0]) }),
    ], { pace: "linear", around: FOOT, at: move(times, hangs) }),
    // Three leaves come loose and drift down.
    ...[[196, 50, 7.6, -14, 1], [244, 72, 8.6, 20, 0.9], [168, 48, 9.4, -10, 0.8]].map(([x, y, start, drift, size]) =>
      paint(leaf([x, y, size * 0.45, 30], "#a57f45", "#5b4326"), {
        pace: "linear", around: [x, y], held: [drift, 180 - y, 1, 1, 60],
        at: move([0, start - 0.01, ...fromTo(start, start + 3, 20), WORM_SECONDS], (t) => { const s = Math.min(1, Math.max(0, (t - start) / 3)); return [drift * s + 12 * Math.sin(s * 9) * (1 - s), (180 - y) * s, t < start ? 0 : 1, 1, 60 * s + 24 * Math.sin(s * 9) * (1 - s)]; }),
      })),
    together([paint(`<g transform="translate(330 196) scale(-1.15 1.15)">${WORM}</g>`)], {
      pace: "linear", around: [316, 196], held: [-26, 0],
      at: move(times, (t) => {
        const s = Math.min(1, t / EATS);
        const inch = Math.abs(Math.sin(t * 4)) * (s < 1 ? 1 : 0);
        const bite = t > EATS && t < DRIES + 2 ? 2.2 * Math.abs(Math.sin(t * 7)) : 0;
        return [40 - 66 * s - bite, 0, 1, 1 - 0.09 * inch, 0];
      }),
    }),
  );
};

// "God appointed a scorching east wind, and the sun beat down on Jonah's head."
export const WIND_SECONDS = 11;
const HOT = `<rect width="360" height="200" fill="#f08a2a" opacity=".17"/>`;
export const hotWind = () => {
  const move = timeline(WIND_SECONDS);
  const gust = (y, start, wide, curl) => paint(`<path d="M0 ${y} q ${wide * 0.25} -9 ${wide * 0.5} 0 t ${wide * 0.5} -1 q 12 -3 11 ${-curl} q -2 -7 -9 -4" fill="none" stroke="#fff3d6" stroke-width="3.2" stroke-linecap="round" opacity=".85"/>`, {
    pace: "linear", held: [120, 0, 0.6],
    at: move([0, start - 0.01, ...fromTo(start, start + 3, 12), WIND_SECONDS], (t) => { const s = Math.min(1, Math.max(0, (t - start) / 3)); return [380 - 560 * s, 5 * Math.sin(s * 7), s <= 0 || s >= 1 ? 0 : Math.min(1, 4 * s, 4 * (1 - s))]; }),
  });
  return outside(
    paint(HOT), paint(sun(150, 32, 26, "#ffcf5a"), { loop: "glow" }), paint(`<circle cx="150" cy="32" r="19" fill="#ffdf6e" stroke="#f0a53a" stroke-width="2"/>`),
    together([paint(DRY)], { pace: "linear", around: FOOT, held: [0, 0, 1, 0.92, 3], at: move(fromTo(0, WIND_SECONDS, 80), (t) => [0, 0, 1, 0.92, -3 + 3 * Math.sin(t * 2.4) + 1.4 * Math.sin(t * 5.1)]) }),
    ...[[70, 0.4, 90, 9], [120, 1.6, 120, 11], [92, 3.4, 100, 8], [148, 4.8, 110, 11], [76, 6.4, 120, 9], [128, 7.6, 90, 9]].map((g) => gust(...g)),
    jonah("jonah_angry", 176, { mood: "blush" }),
  );
};
// "Should I not care about the great city of Nineveh?"
export const godCares = () => [
  backdrop("desert_hills"),
  paint(beam(96, 120)),
  paint(`<g transform="translate(-128 -57) scale(1.55)">${NINEVEH}</g>`),
  ...[["man_blue", 176, 30], ["girl_joyful", 192, 24], ["young_woman_standing_gold", 238, 30], ["boy_standing", 254, 24]].map(([name, x, size]) => put(name, x, 118, size, { loop: "breathe", wait: x % 4 })),
  ...[["cow", 206, 132, 32], ["goat", 236, 138, 26], ["lamb", 262, 134, 24], ["donkey", 176, 138, 32]].map(([name, x, y, size]) => put(name, x, y, size, { loop: "breathe", wait: x % 4 })),
  jonah("jonah", 92, { size: 116 }),
];
