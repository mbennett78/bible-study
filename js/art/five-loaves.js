// Jesus feeds more than five thousand people with a boy's five loaves and two fish, and walks on the sea to
// His friends in the boat (John 6:1-21).
import { seenFrom } from "./baby-moses.js";
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, timeline, walking } from "./real-motion.js";
import { boat, sail, shadow, shine, waves } from "./scenery.js";

const air = { shade: false };
const LEFT = { flip: true };
const hill = (parts) => [backdrop("hill_country_olive_fig_trees"), ...parts];
const grass = (parts) => [backdrop("green_pasture"), ...parts];
const philip = (mood, x, options = {}) => someone(`philip_apostle${mood}`, x, { size: 112, ...LEFT, ...options });
const lunch = (x, y, size) => put("five_loaves_two_fish", x, y, size, air);

// More and more people come over the hill, in the distance.
const people = (x, y, wide) => paint(`<image href="img/kids/israel_crowd_calm.webp" x="${x}" y="${y - wide / 4}" width="${wide}" height="${wide / 4}"/>`);
const ARRIVE = 11;
const comes = (part, from, to) => together([part], { held: [0, 0], at: { "0-3": [from, 0], [`${to}-100`]: [0, 0] } });
const looksUp = () => [
  seenFrom([110, 104, 1.3], [196, 98, 1.04], hill([
    comes(people(186, 134, 170), 60, 80),
    comes(people(204, 150, 230), 90, 88),
    someone("jesus", 70, { size: 120 }),
    philip("", 140),
  ])),
];

const BRINGS = 10;
const bringsTheBoy = () => hill([
  people(196, 146, 220),
  someone("jesus", 76, { size: 120 }),
  walking(BRINGS, [put("andrew", 292, 190, 112, LEFT)], [[0.4, 292, 190], [5.6, 178, 190]], { step: 0.5, held: [-114, 0] }),
  walking(BRINGS, [put("boy_lunch", 366, 194, 86, LEFT), lunch(334, 198, 44)], [[0.4, 366, 194], [5.8, 274, 194]], { step: 0.4, held: [-92, 0] }),
]);

const GATHER = 11;
const gathers = () => grass([
  people(130, 142, 250),
  someone("jesus", 64, { size: 120 }),
  ...[["peter_open", 330, 188, 108, 0.5], ["andrew", 400, 192, 104, 1.1], ["john_apostle", 470, 188, 102, 1.7]].map(([name, x, y, size, start], i) =>
    walking(GATHER, [put(name, x, y, size, LEFT), put("bread_basket", x - 3, y - 20, 42, air)], [[start, x, y], [start + 7, x - 164 - i * 2, y]], { step: 0.48 + i * 0.05, held: [-164, 0] }),
  ),
]);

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
    { from: 1, words: "A big crowd follows Jesus to the other side of the lake. They have seen Him heal people who were sick.", seconds: 11, parts: [seenFrom([284, 78, 1.9], [186, 100, 1.02], [backdrop("jesus_shore_crowds")])] },
    { from: 3, words: "Jesus goes up on a mountain and sits down with His disciples.", seconds: 10, parts: [seenFrom([96, 70, 2.1], [82, 84, 1.7], [backdrop("sermon_on_mount")])] },
    { from: 5, words: "He looks up and sees all the people coming. “Where can we buy bread for these people to eat?” He asks Philip. He already knows what He is going to do.", seconds: ARRIVE, parts: looksUp() },
    { from: 7, words: "Philip thinks about how much it would cost. Even two hundred silver coins would not buy a small piece for everyone!", seconds: 11, parts: [seenFrom([180, 100, 1.04], [204, 104, 1.36], hill([people(206, 142, 200), someone("jesus", 104, { size: 120 }), philip("_worried", 226, { size: 118 })]))] },
    { from: 8, words: "Andrew says, “Here is a boy with five barley loaves and two small fish.”", seconds: BRINGS, parts: bringsTheBoy() },
    { from: 9, words: "“But what difference will these make among so many?” Andrew asks.", seconds: 10, parts: [seenFrom([196, 150, 2.6], [196, 128, 1.75], [backdrop("feeding_five_thousand")])] },
    { from: 10, words: "“Have the people sit down,” Jesus says. There is plenty of soft grass. About five thousand men are there!", seconds: 11, parts: [seenFrom([276, 66, 2.2], [214, 88, 1.3], [backdrop("feeding_five_thousand")])] },
    { from: 11, words: "Jesus takes the bread and the fish, and He thanks God for them.", seconds: 11, parts: [seenFrom([120, 84, 1.7], [180, 100, 1], [backdrop("feeding_five_thousand")])] },
    { from: 11, words: "Then He gives bread and fish to all the people, as much as they want!", seconds: 11, parts: [seenFrom([116, 56, 1.9], [180, 100, 1], [backdrop("feeding_distribution_baskets")])] },
    { from: 12, words: "Everyone eats until they are full.", seconds: 10, parts: [seenFrom([84, 126, 1.9], [268, 122, 1.6], [backdrop("feeding_distribution_baskets")])] },
    { from: 12, words: "“Gather the pieces that are left over, so that nothing will be wasted,” Jesus tells His disciples.", seconds: GATHER, parts: gathers() },
    { from: 13, words: "They fill one basket, and another, and another. Twelve baskets!", seconds: 12, parts: [seenFrom([80, 150, 2.1], [282, 150, 2.1], [backdrop("feeding_twelve_baskets_leftovers")])] },
    { from: 13, words: "Twelve full baskets are left over, and it all came from five loaves of bread!", seconds: 11, parts: [seenFrom([180, 70, 1.6], [180, 100, 1], [backdrop("feeding_twelve_baskets_leftovers")])] },
    { from: 14, words: "The people see what Jesus has done. “Truly this is the Prophet who is to come into the world,” they say.", seconds: 11, parts: [seenFrom([272, 100, 1.7], [190, 100, 1.05], [backdrop("sermon_on_mount")])] },
    { from: 15, words: "Jesus knows they want to make Him king by force. So He goes up the mountain again, by Himself.", seconds: ALONE, parts: goesUp() },
    { from: 16, words: "In the evening His disciples get into a boat to cross the sea. It is dark, and Jesus has not come to them yet.", seconds: 11, parts: [backdrop("calm_sea"), paint(shadow(0.5)), together(boatAt(180, CALM, 1, "up"), rocks(11, 180, 1.6)), front("calm_waves"), paint(shadow(0.28))] },
    { from: 18, words: "A strong wind begins to blow, and the waves get rough.", seconds: STORM, parts: storm() },
    { from: 19, words: "Then they see Jesus coming near the boat. He is walking on the sea! They are terrified.", seconds: STORM, parts: onTheSea(true, CREW) },
    { from: 20, words: "But Jesus says to them, “It is I; do not be afraid.”", seconds: STORM, parts: onTheSea(false, CALM) },
    { from: 21, words: "They are glad to take Him into the boat. And at once the boat reaches the shore where they are going!", seconds: 11, parts: [seenFrom([180, 100, 1], [180, 112, 1.2], [
      backdrop("sea_of_galilee"), someone("james_son_of_zebedee", 292, { size: 98, y: 176, ...LEFT }), someone("john_apostle", 244, { size: 102, y: 184, ...LEFT }), someone("peter_open", 180, { size: 112, y: 194, ...LEFT }), someone("jesus", 104, { size: 122 }),
    ])] },
  ]);
