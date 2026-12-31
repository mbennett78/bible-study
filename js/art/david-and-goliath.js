// The story of David and Goliath (1 Samuel 17), up to the throw. Israel's soldiers wear blue, like the
// flags on their hill. The throw and the fall are in goliath-falls.js.
import { seenFrom } from "./baby-moses.js";
import { FALL_SECONDS, THROW_SECONDS, giantIsDown, stoneHits } from "./goliath-falls.js";
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { ease, fromTo, timeline, walking } from "./real-motion.js";
import { dreamCloud, shadow, shaded, starlight, tent } from "./scenery.js";

const LEFT = { flip: true };
const STILL = { loop: "" };
const ARMIES = "ancient_battle_armies_distance";
// Goliath, always angry: he only looks surprised when the stone hits.
const goliath = (x, y, size, options) => put("goliath", x, y, size, { still: true, loop: "breathe", ...LEFT, ...options });
const wash = (color, middle, edge) => paint(shaded([[color, middle], [color, edge]], (fill) => `<rect width="360" height="200" fill="${fill}"/>`));
// Slowly from one look to another, once, between two times.
const turnsTo = (seconds, from, to) => timeline(seconds)([0, ...fromTo(from, to, 6), seconds], (t) => [0, 0, ease((t - from) / (to - from))]);
const fadesOut = (seconds, from, to) => timeline(seconds)([0, ...fromTo(from, to, 6), seconds], (t) => [0, 0, 1 - ease((t - from) / (to - from))]);
// He shouts: he leans toward them and straightens up, a few times.
const SHOUTS = [[1.4, 3], [4, 5.4], [6.6, 8.2]];
const shouting = (seconds) => timeline(seconds)([0, ...SHOUTS.flatMap(([a, b]) => fromTo(a, b, 8)), seconds], (t) => {
  const now = SHOUTS.find(([a, b]) => t >= a && t <= b);
  const s = now ? Math.sin((Math.PI * (t - now[0])) / (now[1] - now[0])) : 0;
  return [-5 * s, 0, 1, 1 + 0.045 * s, -4 * s];
});
const camp = () => [backdrop("wilderness_desert_road"), paint(tent(304, 132, 0.62)), paint(tent(226, 122, 0.42)), paint(tent(66, 126, 0.5))];

const giantShouts = () => ({
  seconds: 10,
  parts: [
    seenFrom([200, 100, 1.12], [186, 108, 1.02], [
      backdrop(ARMIES),
      goliath(266, 186, 158, { pace: "linear", at: shouting(10) }),
      put("israel_soldier_worried", 118, 170, 74, { ...STILL }),
      put("israel_soldier_worried", 40, 188, 92, { loop: "breathe" }),
      put("israel_captain", 84, 198, 96, { loop: "breathe", wait: 1 }),
    ]),
  ],
});

const morningAndEvening = () => ({
  seconds: 14,
  parts: [
    backdrop(ARMIES),
    goliath(214, 150, 92, { pace: "linear", at: shouting(14) }),
    paint(tent(38, 176, 0.8)),
    put("israel_soldier_worried", 112, 192, 92, { loop: "breathe" }),
    put("israel_soldier_worried", 158, 197, 84, { loop: "breathe", wait: 1.5 }),
    paint(shadow(0.46), { at: turnsTo(14, 5, 12) }),
    paint(starlight(16, 40), { at: turnsTo(14, 9, 13) }),
  ],
});

const foodForHisBrothers = () => ({
  seconds: 12,
  parts: [
    seenFrom([170, 100, 1.04], [190, 118, 1.2], [
      backdrop("hill_country_olive_fig_trees"),
      someone("old_man_joyful", 92, { size: 122, talks: true }),
      someone("david_ready", 292, { size: 100, ...LEFT }),
      put("grain_basket", 158, 186, 54, STILL),
      put("bread_basket", 200, 178, 48, STILL),
      paint(cheeses(212, 191)),
    ]),
  ],
});
// Ten round cheeses in a pile on a cloth, in front of (x, y).
const cheeses = (x, y) =>
  `<ellipse cx="${x}" cy="${y + 3}" rx="42" ry="7" fill="#f4ead6" stroke="#5b3a1e" stroke-width="1.2"/>` +
  [4, 3, 2, 1]
    .map((many, row) =>
      Array.from(
        { length: many },
        (_, i) =>
          `<g transform="translate(${x + (i - (many - 1) / 2) * 16} ${y - row * 8.6}) scale(.8)"><path d="M-9.5 -7 V 0 C -9.5 5, 9.5 5, 9.5 0 V -7 Z" fill="#edc463" stroke="#5b3a1e" stroke-width="1.4"/><ellipse cy="-7" rx="9.5" ry="3.8" fill="#fbe6a4" stroke="#5b3a1e" stroke-width="1.4"/></g>`,
      ).join(""),
    )
    .join("");

const setsOut = () => ({
  seconds: 12,
  parts: [
    backdrop("hills_dusk"),
    paint(shadow(0.42), { at: fadesOut(12, 1, 8) }),
    put("lamb", 34, 166, 40, { loop: "breathe" }),
    put("man_green", 74, 186, 106, { loop: "breathe" }),
    put("lamb", 122, 176, 44, { loop: "breathe", wait: 1.4 }),
    put("lamb", 44, 196, 50, { loop: "breathe", wait: 2.6, flip: true }),
    put("lamb", 104, 197, 48, { loop: "breathe", wait: 0.7 }),
    walking(12, [put("david_with_bread", 186, 190, 94, STILL)], [[2, 186, 190], [9.6, 296, 160, 0.66]], { step: 0.5, hop: 1.6, held: [60, -16, 1, 0.82] }),
  ],
});

// "When all the men of Israel saw Goliath, they fled from him in great fear." David stays.
const theyRunAway = () => {
  const S = 11;
  const flee = (name, x, y, size, from) => walking(S, [put(name, x, y, size, { ...STILL, ...LEFT })], [[from, x, y], [from + (x + 60) / 52, -60, y + 4]], { step: 0.34, hop: 4, held: [0, 0] });
  return {
    seconds: S,
    parts: [
      backdrop(ARMIES),
      goliath(296, 176, 146, { pace: "linear", at: shouting(S) }),
      flee("israel_soldier_runs", 206, 166, 76, 2.2),
      flee("israel_soldier_runs", 164, 172, 80, 1.5),
      flee("israel_soldier_runs", 226, 182, 88, 3.1),
      someone("david_ready_sad", 132, { y: 192, size: 94 }),
      flee("israel_soldier_runs", 76, 198, 92, 1.9),
    ],
  };
};

const asksTheSoldiers = () => ({
  seconds: 11,
  parts: [
    seenFrom([180, 100, 1.02], [176, 116, 1.2], [
      ...camp(),
      put("israel_soldier", 196, 162, 84, { loop: "breathe", ...LEFT, wait: 1 }),
      someone("david_ready", 92, { size: 96, y: 186, talks: true }),
      put("campfire", 164, 192, 44, { loop: "flicker" }),
      put("israel_soldier_worried", 246, 178, 98, { loop: "breathe", ...LEFT }),
      put("israel_soldier", 302, 194, 104, { loop: "breathe", ...LEFT, wait: 2 }),
    ]),
  ],
});

const eliabIsAngry = () => ({
  seconds: 10,
  parts: [
    seenFrom([180, 100, 1.04], [178, 112, 1.34], [
      ...camp(),
      put("israel_soldier_worried", 60, 160, 78, { loop: "breathe" }),
      someone("israel_captain_angry", 134, { size: 128, y: 192, talks: true }),
      someone("david_nervous", 236, { size: 92, y: 191, ...LEFT }),
    ]),
  ],
});

// King Saul in his tent camp, with a guard.
const withTheKing = (from, to, parts) => seenFrom(from, to, [backdrop("wilderness_desert_road"), paint(tent(74, 150, 1.15)), paint(tent(312, 128, 0.6)), put("israel_soldier", 24, 184, 88, { loop: "breathe" }), ...parts]);
const iWillGo = () => ({
  seconds: 10,
  parts: [withTheKing([180, 100, 1.02], [186, 116, 1.26], [someone("saul_talking", 112, { size: 126 }), someone("david_determined_sling", 226, { size: 92, ...LEFT, talks: true, start: 3.4 })])],
});
const youAreJustABoy = () => ({
  seconds: 11,
  parts: [
    withTheKing([180, 100, 1.02], [180, 100, 1.08], [
      paint(dreamCloud("valley_empty_hill", 244, 60, [146, 88]), { at: turnsTo(11, 3.4, 5.4) }),
      put("goliath", 244, 98, 84, { still: true, loop: "", shade: false, at: turnsTo(11, 3.8, 5.8) }),
      someone("saul_sad", 112, { size: 126 }),
      someone("david_determined_sling", 204, { size: 88, ...LEFT }),
    ]),
  ],
});

// A lion is after the lambs, and David runs in between.
const FIGHT = 12;
const keepsTheLambSafe = () => ({
  seconds: FIGHT,
  parts: [
    seenFrom([190, 100, 1.05], [176, 112, 1.28], [
      backdrop("green_pasture"),
      put("lamb", 80, 164, 40, { loop: "breathe", wait: 1 }),
      put("lamb", 100, 184, 50, { loop: "breathe" }),
      put("lion_fierce", 270, 186, 116, { loop: "breathe" }),
      walking(FIGHT, [put("david_determined_sling", 40, 190, 104, { ...STILL, at: fadesOut(FIGHT, 4.2, 4.5) , held: [0, 0, 0] })], [[0.8, 40, 190], [3.6, 164, 192]], { step: 0.36, hop: 3.4, held: [124, 2] }),
      put("david_braced_sling", 164, 192, 104, { ...STILL, at: turnsTo(FIGHT, 4.2, 4.5) }),
    ]),
  ],
});

// Saul's armor is much too big and heavy: David sways, takes two small steps, and takes it off again.
const ARMOR = 13;
const tooHeavy = () => ({
  seconds: ARMOR,
  parts: [
    withTheKing([180, 100, 1.04], [190, 112, 1.24], [
      someone("saul_sad", 124, { size: 126 }),
      put("commander_with_sword_worried", 222, 192, 100, {
        ...STILL,
        pace: "linear",
        held: [0, 0, 0],
        at: timeline(ARMOR)([0, ...fromTo(1.5, 7, 44), 8, 8.8, ARMOR], (t) => (t < 1.5 || t > 7 ? [t > 7 ? 12 : 0, 0, t > 8 ? 0 : 1] : [Math.min(12, (t - 1.5) * 2.4), -1.2 * Math.abs(Math.sin((t - 1.5) * 2.6)), 1, 1, 5 * Math.sin((t - 1.5) * 2.6) * Math.sin((Math.PI * (t - 1.5)) / 5.5)])),
      }),
      someone("david_ready", 234, { size: 92, ...LEFT, still: true, at: turnsTo(ARMOR, 7.8, 8.7) }),
    ]),
  ],
});

// He bends down to the water five times, and each time one stone goes into his bag.
const PICKS = 13;
const BENDS = [1.4, 3.5, 5.6, 7.7, 9.8];
const DOWN = 0.9;
const bent = (t) => {
  const from = BENDS.find((b) => t >= b && t <= b + 1.9);
  return from === undefined ? 0 : Math.sin((Math.PI * (t - from)) / 1.9) ** 0.8;
};
const PEBBLES = [[268, 150], [279, 145], [288, 152], [276, 156], [262, 143]];
const picksStones = () => ({
  seconds: PICKS,
  parts: [
    seenFrom([240, 112, 1.5], [246, 116, 1.64], [
      backdrop("stream_ford"),
      ...PEBBLES.map(([x, y], i) => paint(`<g transform="translate(${x} ${y})"><ellipse rx="5" ry="3.8" fill="#a9a298" stroke="#5b3a1e" stroke-width="1.1"/><ellipse cx="-1.4" cy="-1.2" rx="1.8" ry="1" fill="#d6d0c5"/></g>`, { held: [0, 0, 0], at: timeline(PICKS)([0, BENDS[i] + DOWN, BENDS[i] + DOWN + 0.15, PICKS], (t) => [0, 0, t > BENDS[i] + DOWN ? 0 : 1]) })),
      put("david_determined_sling", 240, 160, 84, { ...STILL, pace: "linear", at: timeline(PICKS)([0, ...BENDS.flatMap((b) => fromTo(b, b + 1.9, 14)), PICKS], (t) => [3 * bent(t), 5 * bent(t), 1, 1, 21 * bent(t)]) }),
    ]),
    wash("#f0a050", 0.16, 0.3),
  ],
});

// "Then the men of Israel and Judah charged forward with a shout."
const CHARGE = 11;
const charge = (name, x, y, size, from, to) => walking(CHARGE, [put(name, x, y, size, STILL)], [[from, x, y], [from + (to - x) / 50, to, y]], { step: 0.36, hop: 4, held: [to - x, 0] });
const theyShout = () => ({
  seconds: CHARGE,
  parts: [
    backdrop("valley_empty_hill"),
    backdrop("valley_israel_glad"),
    charge("israel_soldier_runs", -50, 146, 58, 0.4, 268),
    charge("israel_soldier_runs", -96, 152, 62, 0.8, 216),
    charge("israel_captain_shouts", -60, 164, 82, 1.6, 160),
    charge("israel_soldier_runs", -110, 172, 78, 1.2, 318),
    charge("israel_soldier_runs", -60, 196, 96, 3, 300),
    charge("israel_captain_shouts", -80, 197, 104, 3.4, 218),
    someone("david_ready", 74, { size: 104, y: 193 }),
  ],
});

export const davidPages = () => [
  {
    from: 1,
    words: "God’s people stand on one hill. Their enemies, the Philistines, stand on another hill. The valley is in between.",
    seconds: 12,
    parts: [together([backdrop(ARMIES)], { around: [180, 40], at: { 0: [0, 0, 1, 1], 100: [0, 0, 1, 1.12] } })],
  },
  { from: 4, words: "A giant named Goliath shouts at God’s people, and they are afraid.", ...giantShouts() },
  {
    from: 15,
    words: "David’s three oldest brothers are in the army. David is the youngest. He goes back and forth, from King Saul to his father’s sheep.",
    seconds: 10,
    parts: [seenFrom([180, 100, 1], [140, 116, 1.14], [backdrop("david_calls_his_sheep")])],
  },
  { from: 16, words: "Every morning and every evening, Goliath comes out again. He does this for forty days!", ...morningAndEvening() },
  { from: 17, words: "Jesse, David’s father, gives him roasted grain and ten loaves of bread to take to his brothers. There are ten cheeses for their commander too.", ...foodForHisBrothers() },
  { from: 20, words: "David gets up early. He leaves the sheep with a keeper, and off he goes!", ...setsOut() },
  { from: 23, words: "David is talking with his brothers when Goliath shouts again. The soldiers run away. They are so scared!", ...theyRunAway() },
  { from: 26, words: "David asks the soldiers about Goliath. Who is he, to “defy the armies of the living God”?", ...asksTheSoldiers() },
  { from: 28, words: "Eliab, David’s oldest brother, is angry with him for coming. But David only asked a question.", ...eliabIsAngry() },
  { from: 31, words: "King Saul hears about David and sends for him. “Your servant will go and fight him!” David says.", ...iWillGo() },
  { from: 33, words: "“You are just a boy,” Saul tells David. Goliath has been a fighter since he was young.", ...youAreJustABoy() },
  { from: 34, words: "David has fought lions and bears to save his father’s lambs. The LORD kept him safe then, and He will keep him safe now.", ...keepsTheLambSafe() },
  { from: 38, words: "Saul puts his own armor and bronze helmet on David. But David is not used to them, and he cannot walk! So he takes them off.", ...tooHeavy() },
  { from: 40, words: "David picks five smooth stones from the stream.", ...picksStones() },
  {
    from: 41,
    words: "Goliath comes closer with his spear and shield. David says he comes in the name of the LORD.",
    seconds: 10,
    parts: [seenFrom([180, 100, 1], [186, 104, 1.1], [backdrop("david_faces_goliath")]), wash("#f0a050", 0.14, 0.26)],
  },
  { from: 48, words: "David runs to meet him and slings a stone. It hits Goliath on the forehead!", seconds: THROW_SECONDS, parts: stoneHits() },
  { from: 49, words: "Down goes the giant! Goliath falls facedown on the ground.", seconds: FALL_SECONDS, parts: giantIsDown() },
  { from: 52, words: "God’s people shout. God has saved them!", ...theyShout() },
];
