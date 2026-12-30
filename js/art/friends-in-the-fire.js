// Shadrach, Meshach and Abednego (Daniel 3): they will not bow to the gold statue, and God keeps them
// safe in the fire.
import { backdrop, changes, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, timeline, walking } from "./real-motion.js";
import { beam, shaded, shine } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false };
const FRIENDS = ["shadrach", "meshach", "abednego"];
const three = (mood, xs, options) => FRIENDS.map((name, i) => someone(`${name}_${mood}`, xs[i], { size: 104, ...options }));

// The king's gold statue (3:1), standing 160 units tall at (0, 0).
const STATUE = shaded(["#ffeaa0", "#e6b23a", "#8f6114"], (gold) => `<g transform="translate(-65 -182)"><g stroke="#6f4a10" stroke-width="1.6" stroke-linejoin="round" fill="${gold}"><path d="M34 182 v-9 h62 v9 Z M41 173 v-10 h48 v10 Z"/><path d="M50 163 C 51 140, 51 128, 49 112 H 81 C 79 128, 79 140, 80 163 Z"/><path d="M42 92 C 42 80, 54 76, 65 76 C 76 76, 88 80, 88 92 C 88 104, 82 114, 65 114 C 48 114, 42 104, 42 92 Z"/><path d="M53 58 C 53 46, 77 46, 77 58 V 66 C 77 80, 53 80, 53 66 Z"/><path d="M50 57 C 50 36, 80 36, 80 57 Z"/></g><path d="M46 100 C 56 90, 74 90, 84 100 M50 106 C 60 98, 70 98, 80 106 M57 116 V 162 M65 116 V 162 M73 116 V 162 M50 57 H 80 M59 65 h3 M68 65 h3 M61 71 h8" fill="none" stroke="#6f4a10" stroke-width="1.2" stroke-linecap="round" opacity=".7"/></g>`);
const statue = (x, y, s) => paint(`<g transform="translate(${x} ${y}) scale(${s})">${STATUE}</g>`);
const glint = (x, y, r) => paint(shine(x, y, r, "#fffbe0", 0.95), { loop: "twinkle" });
const plain = (...parts) => [backdrop("wilderness_desert_road"), ...parts];

const COME = 11;
const leadersCome = () => plain(
  statue(78, 176, 1.12),
  glint(70, 32, 13),
  ...[["official_plum", 154, 104], ["elder_red", 208, 104], ["man_blue", 262, 104], ["reuben", 316, 104]].map(([name, x, size], i) =>
    walking(COME, [put(name, x + 230, 188 + (i % 2) * 5, size, LEFT)], [[0.3, x + 230, 188], [5 + i * 0.5, x, 188]], { step: 0.48 + (i % 3) * 0.04, held: [-230, 0] }),
  ),
);

// Notes rising from the instruments.
const note = (x, y, two) => `<g transform="translate(${x} ${y})" fill="#7a2f5c" stroke="#fff3d8" stroke-width="1" paint-order="stroke"><ellipse cx="0" cy="0" rx="4.4" ry="3.3" transform="rotate(-18)"/><path d="M3 -1 V -17 h2 V -1 Z"/>${two ? `<ellipse cx="13" cy="-2" rx="4.4" ry="3.3" transform="rotate(-18 13 -2)"/><path d="M16 -3 V -19 h2 V -3 Z M3 -17 L 18 -20 v4 L 3 -13 Z"/>` : `<path d="M5 -17 c 6 2, 7 6, 4 10 c 1 -4, -1 -6, -4 -6 Z"/>`}</g>`;
const music = (seconds, spots) =>
  spots.map(([x, y, start], i) =>
    paint(note(x, y, i % 2), {
      held: [0, -20, 1],
      around: [x, y],
      at: timeline(seconds)([0, start, ...fromTo(start + 0.1, start + 3, 8), seconds], (t) => {
        const s = Math.max(0, Math.min(1, (t - start) / 3));
        return [(i % 2 ? 7 : -7) * Math.sin(s * 5), -56 * s, s === 0 || s === 1 ? 0 : Math.min(1, (1 - s) * 3), 0.8 + s * 0.4, 10 * Math.sin(s * 6)];
      }),
    }),
  );
const flute = (x, y, turn) => shaded(["#e9c58c", "#c08a4c", "#7f5427"], (wood) => `<g transform="translate(${x} ${y}) rotate(${turn})"><rect x="-26" y="-3" width="52" height="6" rx="3" fill="${wood}" stroke="#4f3216" stroke-width="1.3"/><path d="M-10 0 h.1 M-2 0 h.1 M6 0 h.1 M14 0 h.1" stroke="#3a2410" stroke-width="2.4" stroke-linecap="round"/></g>`);
const horn = (x, y) => shaded(["#f3e2ba", "#d9b780", "#a97a45"], (bone) => `<path d="M${x} ${y} C ${x + 9} ${y + 12}, ${x + 30} ${y + 14}, ${x + 42} ${y - 18} L ${x + 60} ${y - 12} C ${x + 50} ${y + 26}, ${x + 14} ${y + 30}, ${x - 2} ${y + 6} Z" fill="${bone}" stroke="#5b3a1e" stroke-width="2" stroke-linejoin="round"/><ellipse cx="${x + 51}" cy="${y - 15}" rx="9.4" ry="3.6" transform="rotate(18 ${x + 51} ${y - 15})" fill="#5b3a1e"/>`);
const tellsThem = () => plain(
  statue(52, 172, 0.9),
  someone("man_green", 134, { size: 114 }),
  put("harp", 214, 190, 62, { ...air, loop: "breathe" }),
  paint(horn(250, 164), { loop: "breathe" }),
  paint(flute(300, 122, -24), { loop: "breathe" }),
  ...music(11, [[214, 122, 0.8], [292, 132, 1.8], [316, 104, 2.8], [232, 116, 4.4], [284, 126, 5.4], [330, 100, 6.4]]),
);

// The music plays and everyone goes down.
const BOW = 11;
const bowDown = () => plain(
  statue(180, 150, 0.96),
  glint(174, 28, 12),
  ...music(BOW, [[60, 84, 0.4], [296, 88, 1], [102, 78, 1.8], [262, 80, 2.6], [40, 88, 4], [322, 86, 4.8], [90, 80, 6], [280, 82, 6.8]]),
  ...[["official_plum", 40, 188, "plum"], ["young_man_standing", 98, 194, "green"], ["man_blue", 266, 194, "blue"], ["reuben", 322, 188, "green"]].flatMap(([name, x, y, clothes], i) => {
    const when = 2 + i * 0.25;
    return [
      put(name, x, y, 100, { loop: "", flip: x > 180, held: [0, 6, 0], at: timeline(BOW)([0, when, when + 0.5, when + 0.7, BOW], (t) => (t <= when ? [0, 0, 1] : t < when + 0.6 ? [0, 14, 1, 0.94] : [0, 14, 0, 0.94])) }),
      put(`young_man_kneeling_${clothes}`, x, y + 4, 84, { ...air, loop: "breathe", flip: x > 180, at: timeline(BOW)([0, when + 0.4, when + 0.7, BOW], (t) => [0, 0, t > when + 0.5 ? 1 : 0]) }),
    ];
  }),
);

/* ---------- The furnace ---------- */
// Its painted front (img/kids/furnace_front.webp) stands at the right; people walk about in its mouth.
const [FX, FS] = [156, 204]; // where the front begins, and its size
const at = (x, y) => [FX + (x * FS) / 1000, (y * FS) / 1000 - 3];
const MOUTH = [[78, 938], [78, 540], [100, 420], [150, 315], [225, 230], [320, 170], [420, 140], [515, 133], [610, 140], [710, 170], [805, 230], [880, 315], [932, 420], [953, 540], [953, 938]].map(([x, y]) => at(x, y));
const FLOOR = at(0, 938)[1];
// One tongue of fire: a round belly, and a tip that curls over. Its heart is brighter.
const lick = (x, y, w, h, bend) => {
  const p = (dx, up) => `${(x + dx * w + bend * up * up * w).toFixed(1)} ${(y - up * h).toFixed(1)}`;
  return `M${p(-0.8, 0)} C ${p(-1.35, 0.22)}, ${p(-1.1, 0.42)}, ${p(-0.55, 0.58)} C ${p(-0.1, 0.72)}, ${p(-0.35, 0.86)}, ${p(0.1, 1)} C ${p(0.25, 0.86)}, ${p(0.75, 0.78)}, ${p(0.7, 0.56)} C ${p(1.0, 0.62)}, ${p(1.05, 0.7)}, ${p(1.0, 0.76)} C ${p(1.5, 0.5)}, ${p(1.45, 0.2)}, ${p(0.85, 0)} Z`;
};
const flames = (n, height, phase, colors) =>
  shaded(colors, (fire) =>
    Array.from({ length: n }, (_, i) => {
      const [x, w, h, bend] = [MOUTH[0][0] + ((i + 0.5) * 179) / n, 96 / n, height * (0.76 + 0.24 * Math.sin(i * 2.4 + phase)), i % 2 ? 0.5 : -0.5];
      return `<path d="${lick(x, FLOOR + 4, w, h, bend)}" fill="${fire}"/><path d="${lick(x, FLOOR + 4, w * 0.5, h * 0.55, bend)}" fill="#fff0a0" opacity=".5"/>`;
    }).join(""),
  );
const HOT = ["#fff2a0", "#ffb92e", "#f06a12"];
const DEEP = ["#ffa42a", "#e4560f", "#a82a0a"];
// Two drawings of each row of flames, changing places, so the fire keeps moving.
const burning = (n, height, colors, big = {}) => [
  paint(flames(n, height, 0, colors), { ...big, loop: "flicker" }),
  paint(flames(n + 1, height * 0.92, 2, colors), { ...big, loop: "sway" }),
];
const front = (within, { wall = [], before = [] } = {}) => [
  backdrop("stone_hall"),
  paint(`<rect width="360" height="200" fill="#3a1c0c" opacity=".38"/>`),
  ...wall,
  together(within, { within: MOUTH }),
  paint(`<image href="img/kids/furnace_front.webp" x="${FX}" y="-3" width="${FS}" height="${FS}" preserveAspectRatio="none"/>`),
  paint(shine(FX - 6, 130, 92, "#ff9a3a", 0.5), { loop: "flicker" }),
  ...before,
];
const glow = paint(shaded(["#7c1f08", "#d9500f", "#ffbe3c"], (fire) => `<rect x="150" y="0" width="210" height="200" fill="${fire}"/>`));

// Hotter, and hotter: seven times, one bar for each.
const HEAT = 14;
const hotter = Array.from({ length: 7 }, (_, i) => 1 + i * 1.35);
const sevenTimes = () => {
  const [mx] = at(515, 0);
  const grows = {
    around: [mx, FLOOR + 3],
    at: timeline(HEAT)([0, ...hotter.flatMap((t) => [t, t + 0.35]), HEAT], (t) => {
      const n = hotter.filter((when) => t > when + 0.1).length;
      return [0, 0, 1, 0.34 + n * 0.11];
    }),
  };
  const row = (n, h, colors) => together(burning(n, h, colors), grows);
  return front([paint(`<rect x="150" y="0" width="210" height="200" fill="#3b1408"/>`), paint(shine(mx, 170, 130, "#ff7a1c", 0.95), grows), row(5, 158, DEEP), row(6, 112, HOT)], {
    before: [
      someone("nebuchadnezzar_angry", 62, { size: 124, y: 190, mood: "blush" }),
      ...hotter.map((when, i) => {
        const [x, y] = [24 + i * 17, 24];
        return paint(`<g transform="translate(${x} ${y})"><path d="M-6.4 8 C -8 0, -2 -2, 0 -12 C 3 -4, 8 0, 6.4 8 C 4 12, -4 12, -6.4 8 Z" fill="#ff8a1c" stroke="#8a2f0a" stroke-width="1.3"/><path d="M-3 8 C -4 4, 0 2, 0 -3 C 2 2, 4 4, 3 8 Z" fill="#ffe27a"/></g>`, { around: [x, y], at: timeline(HEAT)([0, when, when + 0.25, when + 0.5, HEAT], (t) => (t <= when ? [0, 0, 0, 0.4] : [0, 0, 1, t < when + 0.4 ? 1.35 : 1])) });
      }),
    ],
  });
};

// Rope around one of them; (x, y) are the feet.
const bound = (x, y, size) => [0.3, 0.36, 0.42].map((up) => `<path d="M${x - size * 0.155} ${y - size * up} q ${size * 0.155} ${size * 0.05} ${size * 0.31} 0" fill="none" stroke="#5e3c1c" stroke-width="3.6" stroke-linecap="round"/><path d="M${x - size * 0.155} ${y - size * up} q ${size * 0.155} ${size * 0.05} ${size * 0.31} 0" fill="none" stroke="#dcb273" stroke-width="2.2" stroke-linecap="round"/>`).join("");
const tied = (x, y, size, i) => [put(`${FRIENDS[i]}_calm`, x, y, size, { ...air, loop: "" }), paint(bound(x, y, size))];
const TIE = 10;
const tiesThem = () => [
  backdrop("stone_hall"),
  someone("soldier_standing", 58, { size: 116 }),
  ...[136, 206, 276].flatMap((x, i) => [
    put(`${FRIENDS[i]}_calm`, x, 190, 108, { loop: "" }),
    paint(bound(x, 190, 108), { at: timeline(TIE)([0, 1.2 + i * 1.2, 1.7 + i * 1.2, TIE], (t) => [0, t > 1.5 + i * 1.2 ? 0 : -6, t > 1.5 + i * 1.2 ? 1 : 0]) }),
  ]),
  someone("soldier_standing", 330, { size: 112, ...LEFT }),
];

// Into the fire, one after another. Sparks go up where they land.
const FALL = 11;
const spark = (seconds, x, y, dx, high, start) =>
  paint(`<circle cx="${x}" cy="${y}" r="2.1" fill="#ffe58a" stroke="#f07a1c" stroke-width=".8"/>`, {
    pace: "linear",
    held: [0, 0, 0],
    at: timeline(seconds)([0, start, ...fromTo(start + 0.02, start + 1.1, 7), seconds], (t) => {
      const s = Math.max(0, Math.min(1, (t - start) / 1.1));
      return [dx * s, -high * 4 * s * (1 - s * 0.62), s === 0 || s === 1 ? 0 : 1 - s * 0.6];
    }),
  });
const intoTheFire = () => {
  const [mx] = at(515, 0);
  return front(
    [
      glow,
      ...burning(5, 150, DEEP),
      ...[-48, 0, 48].map((dx, i) => {
        const [x, start] = [mx + dx, 0.8 + i * 0.7];
        return together(tied(x, FLOOR - 4, 84, i), {
          pace: "linear",
          around: [x, FLOOR - 4],
          at: timeline(FALL)([0, start, ...fromTo(start + 0.05, start + 0.75, 7), start + 0.95, start + 1.15, FALL], (t) => {
            const s = Math.max(0, Math.min(1, (t - start) / 0.75));
            return [-70 * (1 - s), t > start + 0.8 && t < start + 1.1 ? -4 : -190 * (1 - s * s), 1, 1, -26 * (1 - s)];
          }),
        });
      }),
      ...burning(8, 40, HOT),
      ...[-48, 0, 48].flatMap((dx, i) => [-22, -9, 8, 20].map((far, k) => spark(FALL, mx + dx, FLOOR - 8, far, 16 + k * 5, 1.5 + i * 0.7 + k * 0.06))),
    ],
    { before: [someone("nebuchadnezzar_angry", 66, { size: 122, y: 190 })] },
  );
};

// Four of them, walking about, and the ropes are gone.
const WALK = 13;
const strolls = (parts, x, shift, start) => {
  const s = [0, shift, shift, 0, 0];
  return walking(WALK, parts, [[0, x, FLOOR - 3], [start, x, FLOOR - 3], [start + 2.6, x + s[1], FLOOR - 3], [start + 4.4, x + s[2], FLOOR - 3], [start + 7, x + s[3], FLOOR - 3], [WALK, x, FLOOR - 3]], { step: 0.6, hop: 2.4, held: [0, 0] });
};
const fourInTheFire = (before) => {
  const y = FLOOR - 3;
  return front(
    [
      glow,
      ...burning(5, 156, DEEP),
      paint(shine(312, 104, 66, "#fffbe0", 0.95), { loop: "glow" }),
      strolls([put("shadrach_joyful", 206, y, 82, { ...air, loop: "" })], 206, 10, 1),
      strolls([put("fourth_in_the_fire", 312, y + 4, 112, { ...air, loop: "" }), put("abednego_joyful", 279, y, 82, { ...air, loop: "" })], 312, -8, 1.6),
      strolls([put("meshach_joyful", 242, y, 82, { ...air, loop: "" })], 242, 8, 1.3),
      ...burning(9, 30, HOT),
    ],
    { before },
  );
};

const OUT = 12;
const comeOut = () => {
  const [mx] = at(515, 0);
  return front([glow, ...burning(5, 150, DEEP), ...burning(8, 44, HOT)], {
    before: [
      someone("nebuchadnezzar_awed", 42, { size: 112, y: 188 }),
      ...FRIENDS.map((name, i) => {
        const x = 122 + i * 70;
        const start = 0.8 + i * 1.5;
        const from = mx - 40 + i * 26;
        return walking(OUT, [put(`${name}_joyful`, from, FLOOR, 76, { ...air, loop: "", ...LEFT })], [[start, from, FLOOR, 1], [start + 4, x, 195, 1.32]], { step: 0.46, inside: "start", held: [x - from, 195 - FLOOR, 1, 1.32] });
      }),
    ],
  });
};

export const furnace = (chapter) =>
  storybook(chapter, "furnace", "Three friends will not bow to the king's gold statue, and the king is furious. They are thrown into a blazing furnace. The king sees a fourth one with them in the fire, and they are not hurt. They come out safe.", [
    { from: 1, words: "King Nebuchadnezzar makes a gold statue. It is huge! It stands about ninety feet tall.", seconds: 10, parts: plain(statue(236, 190, 1.24), glint(228, 28, 15), someone("nebuchadnezzar_awed", 104, { size: 84 }), someone("official_plum", 160, { size: 66, ...LEFT })) },
    { from: 3, words: "All the leaders of the land come and stand in front of it.", seconds: COME, parts: leadersCome() },
    { from: 4, words: "A man calls out, “As soon as you hear the sound of the horn, flute, zither, lyre, harp, pipes, and all kinds of music, you must fall down and worship.”", seconds: 11, parts: tellsThem() },
    { from: 7, words: "The music plays, and down they all go! They bow to the statue.", seconds: BOW, parts: bowDown() },
    { from: 8, words: "But three friends do not bow. Shadrach, Meshach and Abednego worship only God.", seconds: 10, parts: plain(statue(52, 172, 0.9), ...three("calm", [150, 222, 294], { size: 116 })) },
    { from: 12, words: "Some men go and tell the king that the three friends “have refused to serve your gods or worship the golden statue.”", seconds: 10, parts: [backdrop("palace_throne"), someone("nebuchadnezzar_startled", 98, { size: 120 }), someone("reuben", 216, { size: 108, ...LEFT }), someone("official_plum", 290, { size: 108, ...LEFT })] },
    { from: 13, words: "The king is furious! He sends for the three friends. “Is it true?” he asks.", seconds: 10, parts: [backdrop("palace_throne"), someone("nebuchadnezzar_angry", 84, { size: 122, mood: "blush" }), ...three("calm", [192, 254, 316], LEFT)] },
    { from: 15, words: "He gives them one more chance to bow. If they do not, he will throw them into a furnace of fire. “Then what god will be able to deliver you from my hands?” he says.", seconds: 11, parts: [backdrop("palace_throne"), paint(`<rect width="360" height="200" fill="#2c1440" opacity=".28"/>`), someone("nebuchadnezzar_angry", 180, { size: 148, y: 196 })] },
    { from: 17, words: "The friends are brave. They tell the king that the God they serve “is able to deliver us from the blazing fiery furnace.”", seconds: 11, parts: [backdrop("palace_windows"), paint(beam(200, 170)), ...three("calm", [116, 188, 260], { size: 118 })] },
    { from: 18, words: "“But even if He does not,” they say, “we will not serve your gods or worship the golden statue you have set up.”", seconds: 11, parts: [backdrop("palace_windows"), someone("nebuchadnezzar_angry", 70, { size: 118 }), ...three("calm", [180, 246, 312], LEFT)] },
    { from: 19, words: "Now the king is even angrier. Make the furnace hotter, he says. Hotter! Seven times hotter!", seconds: HEAT, parts: sevenTimes() },
    { from: 20, words: "He tells his strongest soldiers to tie up the three friends.", seconds: TIE, parts: tiesThem() },
    { from: 23, words: "And they are thrown into the blazing fire.", seconds: FALL, parts: intoTheFire() },
    { from: 24, words: "All at once the king jumps up. “Did we not throw three men, firmly bound, into the fire?” he asks.", seconds: 10, parts: fourInTheFire([...changes("nebuchadnezzar_angry", "nebuchadnezzar_startled", 64, 12, { size: 122, y: 190 }).slice(1), someone("nebuchadnezzar_angry", 64, { size: 122, y: 190, held: [0, 0, 0], at: { "0-12": [0, 0, 1], "16-100": [0, 0, 0] } })]) },
    { from: 25, words: "“Look!” he says. “I see four men, unbound and unharmed, walking around in the fire—and the fourth looks like a son of the gods!”", seconds: WALK, parts: fourInTheFire([someone("nebuchadnezzar_startled", 64, { size: 122, y: 190 })]) },
    { from: 26, words: "“Shadrach, Meshach, and Abednego, servants of the Most High God, come out!” he calls. And out they walk!", seconds: OUT, parts: comeOut() },
    { from: 27, words: "Everyone gathers around to look. Not one hair is burned. Their clothes are fine, and they do not even smell like fire!", seconds: 10, parts: [backdrop("stone_hall"), someone("official_plum", 42, { size: 104 }), ...three("joyful", [118, 182, 246]), someone("elder_red", 316, { size: 104, ...LEFT })] },
    { from: 28, words: "“Blessed be the God of Shadrach, Meshach, and Abednego,” says the king. God “has sent His angel and delivered His servants who trusted in Him.”", seconds: 11, parts: plain(paint(beam(180, 180)), someone("nebuchadnezzar_awed", 76, { size: 118 }), ...three("joyful", [176, 242, 308])) },
    { from: 30, words: "Then the king gives the three friends even more important work to do in Babylon.", seconds: 10, parts: [backdrop("palace_throne"), someone("nebuchadnezzar_awed", 88, { size: 120 }), ...three("joyful", [196, 256, 316])] },
  ]);
