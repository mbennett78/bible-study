// Walks, rides and a rolled stone in the Gospels and Acts: people go along a road that passes by them
// (js/art/on-the-road.js).
import { seenFrom } from "./camera.js";
import { DESERT_ROAD, GREEN_ROAD, downTheRoad } from "./on-the-road.js";
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { fromTo, strides, timeline } from "./real-motion.js";
import { beam } from "./scenery.js";
import { stonePushed, stoneRolls } from "./jesus-is-alive.js";

const air = { shade: false, loop: "" };

export const WALK = 12;
// "As they entered the village": Jesus and His friends on the way to Jerusalem (Luke 17:11).
export const toJerusalem = () => downTheRoad(WALK, GREEN_ROAD, [["john_apostle", 86, 106], ["peter_open", 154, 110], ["jesus", 236, 120]]);
// "And as they were on their way, they were cleansed." (17:14)
export const madeWell = () => downTheRoad(WALK, GREEN_ROAD, [["thomas_red", 34, 86, 168], ["levi", 88, 88, 166], ["friend_red", 154, 88, 167], ["reuben", 218, 88, 166], ["benjamin", 280, 86, 168], ["old_man_joyful", 52, 104, 188], ["man_green", 116, 108], ["young_man_joyful_rust", 184, 106, 189], ["sick_man_standing_joyful", 248, 108], ["youth_rust", 312, 94, 190]], { step: 0.42, hop: 3 });
// "Beginning with Moses and all the Prophets, He explained to them." (24:27)
export const toEmmaus = () => downTheRoad(WALK, GREEN_ROAD, [["friend_gold", 92, 112], ["jesus", 176, 122], ["friend_red", 266, 110]], { step: 0.66 });
// "He goes on ahead of them, and his sheep follow him." (John 10:4)
export const sheepFollow = () => downTheRoad(WALK, GREEN_ROAD, [["lamb", 44, 50, 190], ["lamb", 92, 56, 197], ["lamb", 146, 54, 189], ["jesus", 238, 122]], { step: 0.6, hop: 2 });

// The Ethiopian rides home, reading, and Philip runs up to the chariot (Acts 8:27-30).

export const ridesHome = () => downTheRoad(WALK, DESERT_ROAD, [["chariot_reader", 190, 300, 196]], { hop: 0.7 });
export const runsUp = () => downTheRoad(WALK, DESERT_ROAD, [["chariot_reader", 236, 276, 192], ["philip_evangelist", 62, 106, 196]], { step: 0.32, hop: 2.4 });

// The chariot stands still by the road, and Philip climbs up and sits with the man (Acts 8:30-35).
const PHILIP = "philip_evangelist";
const chariotWaits = (who) => [backdrop("desert_bend"), put(`${who}_walk_a`, 226, 196, 292, { loop: "" })];
export const asksTheReader = () => [seenFrom([180, 100, 1], [168, 104, 1.06], [...chariotWaits("chariot_reader"), someone(PHILIP, 46, { size: 112, y: 197, talks: true })])];
export const sitsWithHim = () => [seenFrom([180, 100, 1], [146, 84, 1.35], chariotWaits("chariot_two"))];
export const tellsTheGoodNews = () => [seenFrom([146, 80, 1.65], [156, 88, 1.3], chariotWaits("chariot_two"))];

// "So they took away the stone. Then Jesus lifted His eyes upward." (John 11:41)
export const takeAwayTheStone = () => {
  const [from, to] = [1.6, 6.4];
  const pushes = (t) => [stonePushed(t, from, to), -0.8 * Math.abs(Math.sin(t * 5)) * (t > from && t < to ? 1 : 0), 1, 1, t > from - 0.4 && t < to ? -5 : 0];
  return [
    backdrop("tomb_open_without_stone"), paint(beam(74, 130), { at: { "0-55": [0, 0, 0], "72-100": [0, 0, 1] } }),
    ...stoneRolls(WALK, from, to),
    together([put("man_green", 312, 160, 88, { flip: true, loop: "" })], { pace: "linear", around: [312, 160], held: pushes(WALK), at: timeline(WALK)([0, ...fromTo(1.2, 6.6, 54), WALK], pushes) }),
    someone("jesus_praying", 74, { size: 118 }), someone("mary_of_bethany_listening", 138, { size: 98 }),
  ];
};

// "Even the dogs came and licked his sores." (Luke 16:21) The rich man looks away.
export const dogsCome = () => [
  backdrop("village_road"),
  strides(WALK, "dog", [[0.8, -40, 192], [5, 78, 188]], 82, { step: 0.3, held: [118, -4] }),
  strides(WALK, "dog", [[1.8, 236, 160], [5.6, 206, 184]], 72, { step: 0.3, flip: true, held: [-30, 24] }),
  someone("sick_man_sitting_begging", 146, { size: 104 }),
  someone("rich_young_man", 300, { size: 114 }),
];

// "The hired hand is not the shepherd. When he sees the wolf coming, he runs away." (John 10:12)
export const wolfComes = () => {
  const [sees, gone] = [4.2, 7.4];
  const runs = (t) => { const s = Math.min(1, Math.max(0, (t - sees) / (gone - sees))); return [170 * s * s, s && s < 1 ? -3 * Math.abs(Math.sin(t * 11)) : 0, 1, 1, s && s < 1 ? 5 : 0]; };
  const huddle = (t, i) => { const s = Math.min(1, Math.max(0, (t - 3.6) / 1.4)); return [[22, 0, -20][i] * s, 0, 1, 1, t > 3.6 ? 1.6 * Math.sin(t * 15 + i) : 0]; };
  const times = fromTo(0, WALK, 110);
  return [
    backdrop("desert_dusk"),
    strides(WALK, "wolf", [[1, -44, 176], [6.4, 64, 180]], 74, { step: 0.32, held: [108, 4] }),
    ...[[150, 58, 193], [186, 62, 198], [222, 56, 192]].map(([x, size, y], i) => together([put("lamb", x, y, size, air)], { pace: "linear", around: [x, y], held: huddle(WALK, i), at: timeline(WALK)(times, (t) => huddle(t, i)) })),
    together([someone("youth_rust_sad", 278, { size: 100 })], { pace: "linear", around: [278, 194], held: runs(5.4), at: timeline(WALK)(times, runs) }),
  ];
};

// "They loaded their donkeys with worn-out sacks and old wineskins, cracked and mended." (Joshua 9:4)
const oldSacks = (x, y) => paint([[-24, 0], [2, 2]].map(([dx, dy]) => `<image href="img/kids/grain_sack.webp" x="${x + dx}" y="${y + dy}" width="30" height="23" style="filter:saturate(.55) brightness(.86)"/>`).join(""));
export const gibeonSetsOff = () => downTheRoad(WALK, DESERT_ROAD, [
  ["man_green_patched", 66, 110], ["donkey", 160, 90, 192, [oldSacks(150, 128)]], ["youth_rust_patched", 238, 96], ["donkey", 312, 82, 188, [oldSacks(303, 130)]],
], { hop: 1.2 });
