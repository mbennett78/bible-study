// The widow's little bit of oil fills every jar (2 Kings 4:1-7): one jar after another, and when there are no
// more jars, the oil stops. Written like the pages in pages-short-stories.js.
import { backdrop, inTurn, paint, put, someone, together } from "./picture-book.js";
import { pagesOf } from "./pages-short-stories.js";
import { timeline } from "./real-motion.js";
import { shine } from "./scenery.js";

const LEFT = { flip: true };
const JAR = { y: 199, loop: "" };
const still = { loop: "", shade: false };

const POURS = 16;
const FILLS = 2.6; // seconds for each jar
const EMPTY = [120, 176, 232, 288];
// She goes along the row and pours into each jar, while a son brings the last one.
const fillsEveryJar = () => {
  const stands = EMPTY.map((x) => x - 31);
  const go = (i) => 0.6 + i * (FILLS + 0.9);
  const x = (t) => {
    const i = Math.max(0, stands.findLastIndex((_, k) => t >= go(k) - 0.0001));
    const next = stands[i + 1];
    const s = next === undefined ? 0 : Math.min(1, Math.max(0, (t - go(i) - FILLS) / 0.9));
    return stands[i] + ((next ?? stands[i]) - stands[i]) * s;
  };
  const walks = EMPTY.flatMap((_, i) => [go(i), go(i) + FILLS, ...(i < 3 ? [go(i) + FILLS + 0.45] : [])]);
  const turns = [[0, 1], ...EMPTY.flatMap((_, i) => [[go(i) + 0.1, 0], [go(i) + FILLS - 0.1, 1]])];
  return [
    backdrop("home_room"),
    someone("samuel_boy", 334, { size: 80, y: 172, hops: true, start: 13 }),
    ...EMPTY.map((jar) => put("small_jar", jar, 203, 29, still)),
    ...EMPTY.map((jar, i) => paint(shine(jar, 174, 16, "#ffe27a", 0.8), { at: timeline(POURS)([0, go(i) + 1.2, go(i) + FILLS, POURS], (t) => [0, 0, t >= go(i) + FILLS ? 1 : 0]) })),
    together([inTurn(POURS, ["mother_pours", "mother_with_jug"].map((name) => put(name, stands[0], 194, 128, still)), { turns, held: 0 })], {
      pace: "linear", around: [stands[0], 194], held: [0, 0], at: timeline(POURS)([0, ...walks, POURS], (t) => [x(t) - stands[0], 0]),
    }),
  ];
};

export const jarsOfOil = () => pagesOf([
  [1, "A widow cannot pay what she owes, and she may lose her two sons.", "flat_roof_home",
    [["elisha_sad", 252, 114, LEFT], ["young_woman_crying_rust", 122, 110, { mood: "cry", talks: true }], ["samuel_boy_sad", 36, 74], ["youth_rust_sad", 186, 78, { y: 182 }]]],
  [2, "“What do you have in the house?” Elisha asks. She has nothing but a jar of oil.", "home_room",
    [["young_woman_worried_rust", 100, 110, { talks: true, start: 4 }], ["small_jar", 166, 32, { y: 197, loop: "" }], ["elisha_talking", 244, 116, { ...LEFT, talks: true }]]],
  [3, "Elisha tells her to borrow empty jars from all her neighbors. “Do not gather just a few,” he says.", "ancient_city_street",
    [["young_woman_standing_rust", 74, 110, { comes: -1 }], ["samuel_boy", 134, 78, { comes: -1 }], ...[[196, 40], [226, 38], [254, 40]].map(([x, size]) => ["water_pitcher", x, size, { ...JAR, y: 180 }]), ["water_pitcher", 178, 48, JAR], ["small_jar", 211, 33, JAR], ["water_pitcher", 242, 46, JAR], ["small_jar", 272, 31, JAR], ["old_woman_standing", 308, 104, { ...LEFT, talks: true }]]],
  [5, "She pours her little bit of oil, and it fills every jar.", { seconds: POURS, parts: fillsEveryJar() }],
  [6, "“Bring me another,” she says to her son. But there are no more jars, and the oil stops.", "home_room",
    [["mother_with_jug", 84, 122, { talks: true }], ...[138, 174, 210, 246].map((x) => ["small_jar", x, 32, JAR]), ["samuel_boy", 306, 84, { ...LEFT, y: 186 }]]],
  [7, "“Go, sell the oil, and pay your debt,” Elisha tells her. There is enough left for her and her sons to live on!", "flat_roof_home",
    [["elisha_talking", 72, 116, { talks: true }], ["young_woman_joyful_rust", 176, 110, LEFT], ...[214, 238].map((x) => ["small_jar", x, 28, JAR]), ["samuel_boy", 276, 80, { ...LEFT, hops: true }], ["youth_rust", 326, 84, { ...LEFT, hops: true, start: 2 }]]],
]);
