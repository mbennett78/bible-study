// The good Samaritan (Luke 10:25-37), and Martha and Mary (10:38-42). The hurt man never smiles, and the
// robbers are only seen running away.
import { seenFrom } from "./camera.js";
import { backdrop, paint, put, someone, storybook } from "./picture-book.js";
import { LOVE_NEIGHBOR } from "./pages-whole-passages.js";
import { drawScene } from "./pages-short-stories.js";
import { puff, walking } from "./real-motion.js";
import { shaded, shine } from "./scenery.js";

const air = { shade: false };
const road = () => backdrop("desert_bend");
const hurt = (x = 236, y = 196, size = 106) => put("samaritan_injured_traveler_reclining", x, y, size, { loop: "breathe" });
const samaritan = (x, options = {}) => someone("samaritan_standing", x, { size: 106, ...options });
const donkey = (x, options = {}) => put("samaritan_donkey_with_pack", x, 192, 106, { loop: "breathe", ...options });

// Jesus and the man who asks Him, in the finished painting; the view moves from one to the other.
const asking = (from, to) => [seenFrom(from, to, [backdrop("jesus_greatest_commandments")])];

// The robbers run off with a bag, and the dust settles behind them.
const RUN = 9;
const robbers = () => [
  road(),
  hurt(),
  ...[["reuben_angry", 150, 0.4], ["james_son_of_zebedee_angry", 92, 0.2]].flatMap(([name, x, start], i) => [
    walking(RUN, [put(name, x, 188 + i * 4, 100, { flip: true })], [[start, x, 188 + i * 4], [start + 3.6, x - 230, 188 + i * 4]], { step: 0.28, hop: 6, held: [0, 0] }),
    ...[0, 1, 2].map((n) => puff(RUN, [[x - n * 44 - 8, 190, 5], [x - n * 44, 187, 7], [x - n * 44 + 8, 190, 5]], [x - n * 44, 190], [11, -7], 1.7, start + 0.4 + n * 0.7, 1.4)),
  ]),
];

// Someone comes along the far side of the road, stops to look, and walks on.
const PASSES = 11;
const passesBy = (name, from, to, sees) => [
  road(),
  walking(PASSES, [put(name, from, 150, 80)], [[0.3, from, 150], [3.6, sees, 150], [5.4, sees, 150], [10.2, to, 150]], { step: 0.5, held: [sees - from, 0] }),
  hurt(),
];

const COMES = 11;
const stops = () => [
  road(),
  hurt(270),
  walking(COMES, [put("samaritan_donkey_with_pack", -96, 192, 106)], [[0.3, -96, 192], [5.6, 58, 192]], { step: 0.5, held: [154, 0] }),
  walking(COMES, [put("samaritan_troubled", -20, 192, 106)], [[0.3, -20, 192], [5.6, 134, 192], [6.6, 134, 192], [8, 172, 194]], { step: 0.44, held: [192, 2] }),
];

const TRIP = 12;
// The rope from the donkey's halter to his hand.
const leadRope = paint(`<path d="M79 127 Q 90 158 109 164" fill="none" stroke="#5a3413" stroke-width="3" stroke-linecap="round"/><path d="M79 127 Q 90 158 109 164" fill="none" stroke="#b27a3f" stroke-width="1.6" stroke-linecap="round"/>`);
const toTheInn = () => [
  backdrop("desert_palm_road"),
  walking(TRIP, [put("samaritan_donkey_with_pack", 42, 192, 116), put("samaritan_injured_traveler_reclining", 30, 143, 66, air), leadRope], [[0.3, 42, 192], [11, 196, 190]], { step: 0.62, hop: 2.4, held: [90, 0] }),
  walking(TRIP, [put("samaritan_standing", 122, 194, 106)], [[0.3, 122, 194], [11, 276, 192]], { step: 0.55, held: [90, 0] }),
];

export const goodSamaritan = (chapter) =>
  storybook(chapter, "samaritan", "A man lies hurt beside the road, and others walk past him. A Samaritan stops, takes care of him, and brings him on his donkey to an inn to rest.", [
    { from: 25, words: "A man asks Jesus, “What must I do to inherit eternal life?” Jesus asks him what is written in the Law.", seconds: 11, parts: asking([180, 100, 1], [172, 92, 1.22]) },
    { from: 27, words: "“Love the Lord your God with all your heart and with all your soul and with all your strength and with all your mind,”", seconds: 12, parts: asking([196, 98, 1.5], [222, 88, 2.05]) },
    { from: 27, words: "“and ‘Love your neighbor as yourself.’” Jesus tells him that he is right.", seconds: 11, parts: drawScene(LOVE_NEIGHBOR) },
    { from: 29, words: "“And who is my neighbor?” the man asks. So Jesus tells him a story.", seconds: 10, parts: asking([222, 88, 2], [122, 80, 1.8]) },
    { from: 30, words: "A man is going down the road from Jerusalem to Jericho. Robbers hurt him, take his clothes, and run away.", seconds: RUN, parts: [seenFrom([130, 104, 1.02], [220, 126, 1.35], robbers())] },
    { from: 31, words: "A priest comes down the same road. He sees the man, but he passes by on the other side.", seconds: PASSES, parts: passesBy("samaritan_priest_passing_by", -40, 420, 150) },
    { from: 32, words: "Then a Levite comes. He sees the hurt man too, and he also passes by on the other side.", seconds: PASSES, parts: passesBy("samaritan_levite_passing_by", 400, -50, 320) },
    { from: 33, words: "But then a Samaritan comes. When he sees the man, he feels so sorry for him, and he stops!", seconds: COMES, parts: stops() },
    { from: 34, words: "He puts oil and wine on the man’s wounds and wraps them in bandages.", seconds: 11, parts: [seenFrom([236, 116, 1.6], [186, 100, 1.02], [backdrop("good_samaritan")])] },
    { from: 34, words: "He puts the man on his own animal and takes him to an inn.", seconds: TRIP, parts: toTheInn() },
    { from: 34, words: "At the inn, the Samaritan takes care of him.", seconds: 10, parts: [seenFrom([180, 100, 1], [172, 122, 1.34], [
      backdrop("home_night"), paint(shine(306, 146, 60, "#ffcf7a", 0.6), { loop: "ember" }), put("lamp_on_table", 306, 192, 54),
      paint(shaded(["#d9b98a", "#b98e5a", "#8a6236"], (mat) => `<path d="M128 184 H 262 L 276 200 H 116 Z" fill="${mat}" stroke="#5b3a1e" stroke-width="1.8" stroke-linejoin="round"/>`)),
      hurt(200, 195, 112), put("samaritan_kneeling_helping", 112, 196, 104, { loop: "breathe" }), put("samaritan_linen_oil", 270, 199, 34, { loop: "" }),
    ])] },
    { from: 35, words: "The next day he gives the innkeeper two coins. “Take care of him,” he says. He will come back and pay for anything more.", seconds: 11, parts: [
      backdrop("village_road"), donkey(62), samaritan(168), someone("man_blue", 260, { flip: true, size: 106 }), paint([[234, 127], [239, 125]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.3" fill="#d9dde2" stroke="#5b2e16" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="1.7" fill="none" stroke="#8d949c" stroke-width=".9"/>`).join(""), { loop: "glow" }),
    ] },
    { from: 36, words: "“Which of these three do you think was a neighbor to the man who fell into the hands of robbers?” Jesus asks.", seconds: 11, parts: [seenFrom([180, 100, 1], [226, 128, 1.4], [
      road(), put("samaritan_priest_passing_by", 40, 138, 58, { loop: "" }), put("samaritan_levite_passing_by", 118, 146, 62, { loop: "" }), hurt(284, 194, 106), put("samaritan_kneeling_helping", 196, 195, 102, { loop: "breathe" }),
    ])] },
    { from: 37, words: "“The one who showed him mercy,” the man says. Jesus tells him, “Go and do likewise.”", seconds: 10, parts: asking([222, 88, 1.9], [150, 92, 1.36]) },
    { from: 38, words: "“Mary has chosen the good portion, and it will not be taken away from her,” Jesus says.", seconds: 11, parts: [backdrop("mary_martha_listening")] },
  ]);
