// Jesus feeds more than five thousand people with a boy's five loaves and two fish, and walks on the sea to
// His friends in the boat (John 6:1-21).
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, timeline, walking } from "./real-motion.js";
import { boat, sail, shadow, shine, waves } from "./scenery.js";

const air = { shade: false };
const LEFT = { flip: true };
const hill = (parts) => [backdrop("hill_country_olive_fig_trees"), ...parts];
const grass = (parts) => [backdrop("green_pasture"), ...parts];
const philip = (mood, x, options = {}) => someone(`philip_apostle${mood}`, x, { size: 112, ...LEFT, ...options });
const lunch = (x, y, size) => put("five_loaves_two_fish", x, y, size, air);

// People walk along together, each with their own step: [name, x, y, size, options].
const crowd = (seconds, people, along, [from, to], held) =>
  people.map(([name, x, y, size, options], i) => walking(seconds, [put(name, x, y, size, options)], [[from, x, y], [to, x + along, y]], { step: 0.46 + (i % 4) * 0.04, hop: 3, held: [held, 0] }));

const FOLLOW = 11;
const follows = () => [
  backdrop("sea_of_galilee"),
  ...crowd(FOLLOW, [
    ["old_man_joyful", -52, 180, 100], ["young_woman_joyful_gold", 2, 184, 102], ["boy_standing", 46, 194, 78], ["man_green", 92, 184, 102], ["girl_joyful", 136, 194, 80], ["jesus", 206, 188, 118],
  ], 92, [0.3, 9.6], 60),
];

const ARRIVE = 11;
const looksUp = () => hill([
  someone("jesus", 76, { size: 120 }),
  philip("", 152),
  ...crowd(ARRIVE, [["young_woman_joyful_plum", 392, 180, 98, LEFT], ["man_green", 438, 184, 100, LEFT], ["girl_joyful", 480, 192, 76, LEFT], ["old_man_joyful", 524, 182, 98, LEFT]], -184, [0.5, 8.6], -150),
]);

const BRINGS = 10;
const bringsTheBoy = () => hill([
  someone("jesus", 76, { size: 120 }),
  walking(BRINGS, [put("andrew", 292, 190, 112, LEFT)], [[0.4, 292, 190], [5.6, 178, 190]], { step: 0.5, held: [-114, 0] }),
  walking(BRINGS, [put("boy_lunch", 366, 194, 86, LEFT), lunch(334, 198, 44)], [[0.4, 366, 194], [5.8, 274, 194]], { step: 0.4, held: [-92, 0] }),
]);

const GATHER = 11;
const gathers = () => grass([
  someone("jesus", 64, { size: 120 }),
  ...[["peter_open", 330, 188, 108, 0.5], ["andrew", 400, 192, 104, 1.1], ["john_apostle", 470, 188, 102, 1.7]].map(([name, x, y, size, start], i) =>
    walking(GATHER, [put(name, x, y, size, LEFT), put("bread_basket", x - 34, y + 6, 40, air)], [[start, x, y], [start + 7, x - 164 - i * 2, y]], { step: 0.48 + i * 0.05, held: [-164, 0] }),
  ),
]);

// Twelve baskets, one after the other.
const COUNT = 12;
const twelve = () => grass(
  Array.from({ length: 12 }, (_, i) => {
    const [x, y] = [48 + (i % 6) * 53, i < 6 ? 142 : 190];
    const start = 0.8 + i * 0.62;
    return put("bread_basket", x, y, 50, { ...air, at: timeline(COUNT)([0, start, start + 0.18, start + 0.34, start + 0.5, COUNT], (t) => (t <= start ? [0, 0, 0, 0.4] : [0, 0, 1, t < start + 0.3 ? 1.18 : t < start + 0.4 ? 0.94 : 1])) });
  }),
);

const ALONE = 11;
const goesUp = () => hill([walking(ALONE, [put("jesus", 116, 192, 116)], [[0.4, 116, 192, 1], [10, 262, 158, 0.62]], { step: 0.56, hop: 2.4, held: [146, -34, 1, 0.62] })]);

// The boat on the sea at night, rocked by the wind.
const CREW = [["james_son_of_zebedee_worried", -58, 82], ["peter_open_sad", -12, 90], ["john_apostle_sorrow", 38, 84, LEFT]];
const CALM = [["james_son_of_zebedee", -58, 82], ["peter_open", -12, 90], ["john_apostle", 38, 84, LEFT]];
const boatAt = (x, names, scale = 1, how = "torn") => [
  paint(sail(x, 140, 1.04 * scale, how)),
  ...names.map(([name, dx, size, options]) => put(name, x + dx * scale, 164, size * scale, { ...air, loop: "breathe", ...options })),
  paint(boat(x, 140, 1.04 * scale)),
];
const rocks = (seconds, x, strong) => ({
  pace: "linear",
  around: [x, 150],
  held: [0, 0, 1, 1, 0],
  at: timeline(seconds)(fromTo(0, seconds, seconds * 10), (t) => {
    const s = Math.min(1, t / 1.2, (seconds - t) / 1.2);
    return [s * strong * 0.5 * Math.sin(t * 1.3), s * strong * 0.7 * Math.sin(t * 2.1), 1, 1, s * strong * Math.sin(t * 1.7)];
  }),
});
const front = (kind) => paint(waves(kind, 162), { loop: "drift", wait: 8 });
const STORM = 11;
const storm = () => [
  backdrop("storm_sea"),
  together(boatAt(180, CREW), rocks(STORM, 180, 6)),
  front("storm_waves"),
];
const onTheSea = (along, names) => [
  backdrop("storm_sea"),
  paint(shine(300, 112, 92, "#fff6cf", 0.85), { loop: "glow" }),
  together(boatAt(112, names, 0.94), rocks(STORM, 112, along ? 5 : 2.5)),
  along
    ? walking(STORM, [put("jesus", 384, 172, 108, { ...air, ...LEFT })], [[0.3, 384, 172], [8.6, 288, 172]], { step: 0.6, hop: 2.4, held: [-96, 0] })
    : put("jesus", 276, 172, 112, { ...air, ...LEFT, loop: "breathe" }),
  front("storm_waves"),
];

export const fiveLoaves = (chapter) =>
  storybook(chapter, "loaves", "A boy gives his small lunch of five loaves and two fish. Jesus thanks God, and there is enough for a crowd of thousands, with twelve baskets left over. That night He walks on the sea to His friends.", [
    { from: 1, words: "A big crowd follows Jesus to the other side of the lake. They have seen Him heal people who were sick.", seconds: FOLLOW, parts: follows() },
    { from: 3, words: "Jesus goes up on a mountain and sits down with His disciples.", seconds: 10, parts: hill([someone("jesus_sitting_talking", 172, { size: 108 }), someone("peter_open", 72, { size: 108 }), someone("andrew", 258, { size: 108, ...LEFT }), someone("john_apostle", 320, { size: 106, ...LEFT })]) },
    { from: 5, words: "He looks up and sees all the people coming. “Where can we buy bread for these people to eat?” He asks Philip. He already knows what He is going to do.", seconds: ARRIVE, parts: looksUp() },
    { from: 7, words: "Philip thinks about how much it would cost. Even two hundred silver coins would not buy a small piece for everyone!", seconds: 11, parts: hill([someone("jesus", 104, { size: 120 }), philip("_worried", 226, { size: 118 })]) },
    { from: 8, words: "Andrew says, “Here is a boy with five barley loaves and two small fish.”", seconds: BRINGS, parts: bringsTheBoy() },
    { from: 9, words: "“But what difference will these make among so many?” Andrew asks.", seconds: 10, parts: grass([someone("boy_lunch", 82, { size: 118 }), lunch(186, 196, 116), someone("andrew", 292, { size: 124, ...LEFT })]) },
    { from: 10, words: "“Have the people sit down,” Jesus says. There is plenty of soft grass. About five thousand men are there!", seconds: 11, parts: grass([someone("jesus", 84, { size: 122 }), someone("boy_lunch", 160, { size: 84 }), lunch(210, 197, 46), someone("peter_open", 270, { size: 110, ...LEFT }), someone("andrew", 328, { size: 106, ...LEFT })]) },
    { from: 11, words: "Jesus takes the bread and the fish, and He thanks God for them.", seconds: 11, parts: [backdrop("feeding_five_thousand")] },
    { from: 11, words: "Then He gives bread and fish to all the people, as much as they want!", seconds: 11, parts: [backdrop("feeding_distribution_baskets")] },
    { from: 12, words: "Everyone eats until they are full.", seconds: 10, parts: grass([someone("old_man_joyful", 48, { size: 108 }), someone("young_woman_joyful_gold", 114, { size: 108 }), put("loaves_and_fish", 172, 196, 52, air), someone("girl_joyful", 222, { size: 84 }), someone("man_green", 278, { size: 108, ...LEFT }), someone("boy_lunch", 330, { size: 84, ...LEFT })]) },
    { from: 12, words: "“Gather the pieces that are left over, so that nothing will be wasted,” Jesus tells His disciples.", seconds: GATHER, parts: gathers() },
    { from: 13, words: "They fill one basket, and another, and another. Twelve baskets!", seconds: COUNT, parts: twelve() },
    { from: 13, words: "Twelve full baskets are left over, and it all came from five loaves of bread!", seconds: 11, parts: [backdrop("feeding_twelve_baskets_leftovers")] },
    { from: 14, words: "The people see what Jesus has done. “Truly this is the Prophet who is to come into the world,” they say.", seconds: 11, parts: hill([someone("old_man_joyful", 66, { size: 108 }), someone("young_woman_joyful_gold", 134, { size: 108 }), someone("girl_joyful", 194, { size: 86 }), someone("man_green", 254, { size: 108, ...LEFT }), someone("boy_lunch", 312, { size: 82, ...LEFT })]) },
    { from: 15, words: "Jesus knows they want to make Him king by force. So He goes up the mountain again, by Himself.", seconds: ALONE, parts: goesUp() },
    { from: 16, words: "In the evening His disciples get into a boat to cross the sea. It is dark, and Jesus has not come to them yet.", seconds: 11, parts: [backdrop("calm_sea"), paint(shadow(0.5)), together(boatAt(180, CALM, 1, "up"), rocks(11, 180, 1.6)), front("calm_waves"), paint(shadow(0.28))] },
    { from: 18, words: "A strong wind begins to blow, and the waves get rough.", seconds: STORM, parts: storm() },
    { from: 19, words: "Then they see Jesus coming near the boat. He is walking on the sea! They are terrified.", seconds: STORM, parts: onTheSea(true, CREW) },
    { from: 20, words: "But Jesus says to them, “It is I; do not be afraid.”", seconds: STORM, parts: onTheSea(false, CALM) },
    { from: 21, words: "They are glad to take Him into the boat. And at once the boat reaches the shore where they are going!", seconds: 11, parts: [backdrop("sea_of_galilee"), someone("jesus", 104, { size: 122 }), someone("peter_open", 188, { size: 110, ...LEFT }), someone("john_apostle", 250, { size: 106, ...LEFT }), someone("james_son_of_zebedee", 310, { size: 104, ...LEFT })] },
  ]);
