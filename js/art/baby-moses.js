// The story of baby Moses (Exodus 1:1 to 2:10): the brickyard in Egypt, the brave midwives, and the
// covered basket among the reeds, which stays shut until Pharaoh's daughter opens it (2:6).
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { ease, fromTo, timeline, walking } from "./real-motion.js";
import { shaded } from "./scenery.js";

const LEFT = { flip: true };
const AIR = { shade: false };
const STILL = { loop: "" };

// The picture seen from closer by, or slowly coming closer. A view is [x, y, zoom]: the spot of the scene in
// the middle, and how much larger. It never shows past the edge of the scene.
const view = ([x, y, zoom]) => {
  const [wide, high] = [180 * (zoom - 1), 100 * (zoom - 1)];
  return [Math.max(-wide, Math.min(wide, (180 - x) * zoom)), Math.max(-high, Math.min(high, (100 - y) * zoom)), 1, zoom];
};
export const seenFrom = (from, to, parts) => together(parts, { around: [180, 100], held: view(to), at: { "0": view(from), "100": view(to) } });

// A wash of light or shade over the whole scene, darker toward its edges, so what matters stands out.
const mood = (color, middle, edge) => shaded([[color, middle], [color, edge]], (fill) => `<rect width="360" height="200" fill="${fill}"/>`);

// People far off, small and close together, in twos and threes.
const FAR = ["man_green", "young_woman_standing_gold", "youth_rust", "man_blue", "young_woman_standing_rust", "old_man_joyful", "boy_standing", "girl_standing"];
const farOff = (places) => places.map(([x, y, size], i) => put(FAR[(i * 3) % FAR.length], x, y, size, { still: true, flip: i % 2 === 1, loop: i % 3 ? "" : "breathe" }));

const GROWS = 12;
const arrive = (people, from, start, end) => {
  const [, x, y] = people[0];
  return walking(GROWS, people.map(([name, at, down, size, options]) => put(name, at + from, down, size, { ...STILL, ...options })), [[start, x + from, y], [end, x, y]], { step: 0.6, hop: 1.4, held: [-from, 0] });
};
const familyGrows = () => ({
  seconds: GROWS,
  parts: [
    backdrop("green_pasture"),
    ...farOff([[118, 116, 30], [132, 119, 32], [146, 115, 29], [196, 114, 29], [210, 118, 32], [240, 116, 30], [256, 119, 33], [270, 115, 29]]),
    arrive([["man_blue", 88, 142, 62], ["young_woman_standing_rust", 114, 146, 62], ["girl_standing", 134, 144, 46]], -190, 0.8, 6.4),
    arrive([["man_green", 262, 144, 64, LEFT], ["young_woman_standing_blue", 288, 146, 60, LEFT], ["boy_standing", 308, 143, 46, LEFT]], 170, 2.2, 8),
    someone("old_man_joyful", 70, { y: 194, size: 112 }),
    someone("young_woman_standing_gold", 178, { y: 186, size: 104 }),
    someone("man_blue", 232, { y: 188, size: 104, ...LEFT }),
    someone("boy_standing", 128, { y: 197, size: 76 }),
    someone("youth_rust", 292, { y: 196, size: 88, ...LEFT }),
  ],
});

const kingIsAfraid = () => ({
  seconds: 11,
  parts: [
    seenFrom([170, 100, 1.08], [112, 112, 1.5], [
      backdrop("palace_windows"),
      put("pharaoh_troubled", 104, 190, 124, { ...LEFT, loop: "breathe" }),
    ]),
    paint(mood("#3a2140", 0, 0.32)),
  ],
});

// The brickyard: one lays bricks, others carry them and the clay, and the overseer gives orders.
const WORKS = 13;
const effort = (start, beat) => timeline(WORKS)(fromTo(0, WORKS, WORKS * 6), (t) => {
  const s = (((t - start) % beat) + beat) % beat / beat; // down to the wall, a while there, and back
  return [0, 0, 1, 1, 5.5 * (ease(s * 3) - ease((s - 0.55) * 3))];
});
const carries = (name, [from, to], y, size, [start, end], options = {}) =>
  walking(WORKS, [put(name, from, y, size, { ...STILL, ...options })], [[start, from, y], [end, to, y]], { step: 0.72, hop: 1.1, held: [(to - from) / 2, 0] });
const makingBricks = () => ({
  seconds: WORKS,
  parts: [
    backdrop("egypt_brickyard"),
    put("man_lays_bricks", 58, 139, 48, { ...STILL, at: effort(1.4, 3.4), pace: "linear", around: [44, 139] }),
    carries("man_lifts_brick", [252, 104], 146, 60, [0.3, 9.6], LEFT),
    put("man_lays_bricks", 176, 142, 50, { ...STILL, at: effort(2.2, 3.9), pace: "linear", around: [162, 142] }),
    carries("woman_carries_clay", [392, 206], 174, 86, [0.6, 10.4], LEFT),
    put("egyptian_overseer", 316, 190, 112, { ...LEFT, loop: "nod" }),
    put("man_lays_bricks", 94, 199, 104, { ...STILL, at: effort(0.4, 3.8), pace: "linear", around: [60, 199] }),
    paint(mood("#d9822b", 0, 0.22)),
  ],
});

const terribleOrder = () => ({
  seconds: 13,
  parts: [
    seenFrom([180, 100, 1], [196, 106, 1.14], [
      backdrop("palace_throne"),
      put("pharaoh_angry", 252, 172, 118, { flip: true, mood: "blush", loop: "breathe" }),
      put("martha_concerned", 74, 194, 104, { loop: "breathe", wait: 1.2 }),
      put("young_woman_worried_blue", 126, 198, 106, { loop: "breathe" }),
    ]),
    paint(mood("#2b1b3d", 0.04, 0.42)),
  ],
});

const babiesLive = () => ({
  seconds: 11,
  parts: [
    seenFrom([180, 100, 1], [180, 112, 1.16], [
      backdrop("home_room_2"),
      put("hebrew_mother_with_baby", 180, 192, 112, { loop: "breathe" }),
      put("young_woman_standing_blue", 104, 195, 106, { loop: "breathe", wait: 1.4 }),
      put("martha_serving", 262, 196, 104, { ...LEFT, loop: "breathe", wait: 2.6 }),
    ]),
    paint(mood("#f2a44a", 0, 0.2)),
  ],
});

const hidden = () => ({
  seconds: 11,
  parts: [
    seenFrom([190, 104, 1.05], [172, 112, 1.34], [
      backdrop("home_night"),
      put("young_woman_plum_with_baby", 150, 194, 122, { loop: "breathe" }),
      put("girl_standing", 226, 196, 88, { ...LEFT, loop: "breathe", wait: 1.5 }),
    ]),
    paint(mood("#141a3c", 0, 0.45)),
  ],
});

const TARS = 11;
const tarPot = shaded(["#a8683c", "#7c4a2c", "#4f2c18"], (clay) => `<ellipse cx="276" cy="190" rx="25" ry="4.500" fill="#2b170c" opacity=".3"/><path d="M256 164 C 250 192, 302 192, 296 164 Z" fill="${clay}" stroke="#4b2a15" stroke-width="1.600"/><ellipse cx="276" cy="164" rx="20" ry="5.400" fill="#1d1410" stroke="#4b2a15" stroke-width="1.600"/><path d="M284 164 L302 138" stroke="#8a5a2e" stroke-width="3.400" stroke-linecap="round"/>`);
const makesTheBasket = () => ({
  seconds: TARS,
  parts: [
    seenFrom([180, 110, 1.06], [186, 126, 1.3], [
      backdrop("home_room"),
      put("young_woman_standing_plum", 186, 186, 122, { loop: "nod" }),
      put("moses_basket_plain", 186, 200, 98),
      put("moses_basket_tarred", 186, 200, 98, { ...AIR, held: [0, 0, 1], at: { "0-18": [0, 0, 0], "78-100": [0, 0, 1] } }),
      paint(tarPot),
    ]),
    paint(mood("#7a4a1e", 0, 0.24)),
  ],
});

// The basket at (x, y): the baby in it, and the cover, which opens and shuts from its left side.
// open: how far, from 0 (shut) to 1, at each time.
const basket = (seconds, x, y, size, open, baby = "moses_basket_asleep") => [
  put(baby, x, y, size, STILL),
  put("moses_basket_lid", x, y, size, { ...AIR, ...STILL, pace: "linear", around: [x - size * 0.37, y - size * 0.4], held: [0, 0, 1, 1, -96 * open(seconds)], at: timeline(seconds)(fromTo(0, seconds, seconds * 8), (t) => [0, 0, 1, 1, -96 * open(t)]) }),
];
const bobs = (seconds, x, y, parts, from = 0) =>
  together(parts, { pace: "linear", around: [x, y], held: [0, 0], at: timeline(seconds)(fromTo(0, seconds, seconds * 8), (t) => { const s = ease((t - from) / 1.5); return [0, 1.3 * s * Math.sin(t * 1.7), 1, 1, 1.9 * s * Math.sin(t * 1.3 + 1)]; }) });
const reeds = (...places) => places.map(([x, y, size], i) => put("papyrus_reeds", x, y, size, { ...AIR, loop: "sway", wait: i * 1.7 }));

const LAYS = 13;
const amongTheReeds = () => ({
  seconds: LAYS,
  parts: [
    seenFrom([170, 120, 1.12], [184, 112, 1.3], [
      backdrop("river_bank"),
      ...reeds([228, 126, 62]),
      together([
        put("young_woman_worried_plum", 108, 178, 104, { loop: "breathe", at: { "0-66": [0, 0, 1], "70-100": [0, 0, 0] } }),
        put("young_woman_crying_plum", 108, 178, 104, { ...AIR, loop: "breathe", held: [0, 0, 1], at: { "0-64": [0, 0, 0], "67-100": [0, 0, 1] } }),
      ], { pace: "linear", around: [108, 178], held: [16, -10], at: timeline(LAYS)(fromTo(0, LAYS, LAYS * 8), (t) => { const s = ease((t - 4.4) / 2); return [16 * s, -10 * s]; }) }),
      // She shuts the cover, and then sets the basket down in the water among the reeds.
      together(basket(LAYS, 138, 176, 58, (t) => 1 - ease((t - 1.8) / 1.8)), { pace: "linear", around: [138, 176], held: [44, -36, 1, 0.92], at: timeline(LAYS)(fromTo(0, LAYS, LAYS * 8), (t) => { const s = ease((t - 4.4) / 3.2); return [44 * s, -36 * s + 1.1 * ease((t - 7.6) / 1.5) * Math.sin(t * 1.7), 1, 1 - 0.08 * s, 1.8 * ease((t - 7.6) / 1.5) * Math.sin(t * 1.3 + 1)]; }) }),
      ...reeds([152, 146, 46], [214, 150, 58]),
    ]),
    paint(mood("#27406b", 0.03, 0.3)),
  ],
});

const RIVER = 12;
const sisterWatches = () => ({
  seconds: RIVER,
  parts: [
    seenFrom([184, 100, 1.04], [176, 98, 1.16], [
      backdrop("river_bank"),
      ...reeds([134, 122, 48]),
      bobs(RIVER, 160, 128, [put("moses_basket_covered", 160, 128, 42, { ...AIR, ...STILL })]),
      ...reeds([186, 134, 44]),
      put("girl_scared", 262, 196, 96, { ...LEFT, loop: "breathe" }),
      ...reeds([226, 208, 86], [300, 212, 104]),
    ]),
  ],
});

const princessSees = () => ({
  seconds: RIVER,
  parts: [
    seenFrom([200, 104, 1.06], [176, 108, 1.16], [
      backdrop("river_bank"),
      ...reeds([84, 124, 48]),
      bobs(RIVER, 112, 130, [put("moses_basket_covered", 112, 130, 42, { ...AIR, ...STILL })]),
      ...reeds([140, 138, 46]),
      // They come down to the river, and then she sends her servant to the basket.
      walking(RIVER, [put("pharaohs_daughter", 400, 184, 114, { ...LEFT, ...STILL })], [[0.2, 400, 184], [4.6, 254, 184]], { step: 0.7, hop: 1, held: [-146, 0] }),
      walking(RIVER, [put("servant_female_basket", 452, 192, 104, { ...LEFT, ...STILL })], [[0.2, 452, 192], [4.6, 308, 192], [6.4, 308, 192], [10.6, 176, 184]], { step: 0.6, hop: 1.2, held: [-276, -8] }),
    ]),
  ],
});

const OPENS = 12;
const heIsCrying = () => ({
  seconds: OPENS,
  parts: [
    seenFrom([176, 112, 1.2], [168, 122, 1.5], [
      backdrop("river_bank"),
      ...reeds([60, 138, 62]),
      put("pharaohs_daughter", 194, 172, 116, { ...LEFT, loop: "breathe", at: { "0-38": [0, 0, 1], "41-100": [0, 0, 0] } }),
      put("pharaohs_daughter_surprised", 194, 172, 116, { ...LEFT, ...AIR, loop: "breathe", held: [0, 0, 1], at: { "0-36": [0, 0, 0], "39-100": [0, 0, 1] } }),
      put("servant_female_basket", 258, 176, 100, { ...LEFT, loop: "breathe", wait: 2 }),
      // He cries so hard that the basket shakes.
      together(basket(OPENS, 146, 190, 84, (t) => ease((t - 1.6) / 2), "moses_basket_crying"), { pace: "linear", around: [146, 190], held: [0, 0], at: timeline(OPENS)(fromTo(0, OPENS, OPENS * 12), (t) => [0, 0, 1, 1, 1.1 * ease((t - 3.4) / 1) * Math.sin(t * 13) * Math.max(0, Math.sin(t * 2.1))]) }),
    ]),
    paint(mood("#2a3f66", 0, 0.26)),
  ],
});

const sisterHasAnIdea = () => ({
  seconds: 12,
  parts: [
    seenFrom([176, 104, 1.08], [180, 116, 1.26], [
      backdrop("river_bank"),
      ...reeds([44, 146, 70]),
      put("pharaohs_daughter_with_baby", 128, 184, 118, { loop: "breathe" }),
      walking(12, [put("girl_standing", 330, 192, 88, { ...LEFT, ...STILL })], [[0.4, 330, 192], [3.4, 222, 192]], { step: 0.5, hop: 1.4, held: [-108, 0] }),
    ]),
  ],
});

const MOTHER = 13;
const ownMother = () => ({
  seconds: MOTHER,
  parts: [
    seenFrom([184, 104, 1.05], [170, 116, 1.28], [
      backdrop("river_bank"),
      ...reeds([44, 146, 70]),
      put("pharaohs_daughter_with_baby", 122, 184, 118, { loop: "breathe", at: { "0-56": [0, 0, 1], "59-100": [0, 0, 0] } }),
      put("pharaohs_daughter", 122, 184, 118, { ...AIR, loop: "breathe", held: [0, 0, 1], at: { "0-54": [0, 0, 0], "57-100": [0, 0, 1] } }),
      // The girl brings their mother by the river, and the baby goes to her arms.
      walking(MOTHER, [put("girl_standing", 360, 194, 86, { ...LEFT, ...STILL })], [[0.2, 360, 194], [4.4, 254, 194]], { step: 0.5, hop: 1.4, held: [-106, 0] }),
      together([walking(MOTHER, [put("young_woman_standing_plum", 400, 186, 108, { ...LEFT, ...STILL })], [[1, 400, 186], [6.2, 190, 186]], { step: 0.6, hop: 1.2, held: [-210, 0] })], { held: [0, 0, 0], at: { "0-56": [0, 0, 1], "59-100": [0, 0, 0] } }),
      put("young_woman_plum_with_baby", 190, 186, 108, { ...AIR, loop: "breathe", held: [0, 0, 1], at: { "0-54": [0, 0, 0], "57-100": [0, 0, 1] } }),
    ]),
    paint(mood("#f2a44a", 0, 0.16)),
  ],
});

const drawnFromTheWater = () => ({
  seconds: 12,
  parts: [
    seenFrom([180, 100, 1], [176, 112, 1.2], [
      backdrop("palace_windows"),
      put("young_woman_standing_plum", 88, 188, 108, { loop: "breathe" }),
      walking(12, [put("samuel_boy", 122, 196, 76, STILL)], [[1.2, 122, 196], [4.6, 188, 196]], { step: 0.5, hop: 1.3, held: [66, 0] }),
      put("pharaohs_daughter", 246, 190, 118, { ...LEFT, loop: "breathe", wait: 1.4 }),
    ]),
    paint(mood("#f2a44a", 0, 0.2)),
  ],
});

export const IN_EGYPT = [
  [1, "Jacob’s family grows and grows in Egypt. Now the land is full of them!", familyGrows],
  [8, "Then a new king rules Egypt, and he does not know about Joseph. He looks at God’s people, and he is afraid. There are so many of them!", kingIsAfraid],
  [11, "So he makes them his slaves. Day after day they make bricks, carry heavy loads, and build cities for Pharaoh. The work is very hard.", makingBricks],
  [15, "Then Pharaoh gives a terrible order: the baby boys must not live! But two midwives, Shiphrah and Puah, honor God. They do not obey the king.", terribleOrder],
  [20, "They help the mothers, and the babies live! God is good to the midwives and gives them families of their own.", babiesLive],
];
export const babyMosesPages = () => [
  { from: 1, words: "One Hebrew mother has a beautiful baby boy. Pharaoh wants to hurt the baby boys, so she hides him for three months. Shh!", ...hidden() },
  { from: 3, words: "Soon he is too big to hide. So she takes a basket made of reeds, and covers it with tar to keep the water out.", ...makesTheBasket() },
  { from: 3, words: "She lays her baby inside and shuts the cover. Then she sets the basket among the reeds by the river.", ...amongTheReeds() },
  { from: 4, words: "His sister stands a little way off and watches. What will happen to him?", ...sisterWatches() },
  { from: 5, words: "Pharaoh’s daughter comes down to the river to bathe. Look! She sees a basket in the reeds, and she sends her servant to get it.", ...princessSees() },
  { from: 6, words: "She opens it, and there is a baby, and he is crying! She feels sorry for him. “This is one of the Hebrew children,” she says.", ...heIsCrying() },
  { from: 7, words: "His sister has an idea! She asks if she should find a Hebrew woman to feed the baby. “Go ahead,” Pharaoh’s daughter tells her.", ...sisterHasAnIdea() },
  { from: 8, words: "The girl gets the baby’s own mother! Now she can hold him in her arms again, and Pharaoh’s daughter will even pay her to take care of him.", ...ownMother() },
  { from: 10, words: "When he is older, his mother brings him to Pharaoh’s daughter, and he becomes her son. She names him Moses. “I drew him out of the water,” she says.", ...drawnFromTheWater() },
];
