// Jesus is alive! (Matthew 28): the earthquake, the angel and the stone, the women who hurry away and meet
// Jesus, the guards, and the mountain in Galilee.
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { drawScene } from "./pages-short-stories.js";
import { fromTo, puff, timeline, walking } from "./real-motion.js";
import { beam, shine } from "./scenery.js";

const air = { shade: false };
const LEFT = { flip: true };
const mary = (mood, x, options = {}) => someone(`mary_magdalene_${mood}`, x, { size: 106, ...options });
const otherMary = (mood, x, options = {}) => someone(`young_woman_${mood}_blue`, x, { size: 104, ...options });

// The two women come along the road, sad and slow.
const COME = 11;
const toTheTomb = () => [
  backdrop("desert_road_dawn"),
  walking(COME, [put("young_woman_worried_blue", 40, 188, 104)], [[0.3, 40, 188], [10, 178, 188]], { step: 0.62, hop: 2.2, held: [90, 0] }),
  walking(COME, [put("mary_magdalene_worried", 104, 192, 106)], [[0.3, 104, 192], [10, 242, 192]], { step: 0.6, hop: 2.2, held: [90, 0] }),
];

// The ground shakes, grows stronger, and grows still again.
const QUAKE = 9;
const trembling = {
  pace: "linear",
  around: [180, 100],
  held: [0, 0, 1, 1.035],
  at: timeline(QUAKE)([0, ...fromTo(1.6, 6.4, 120), QUAKE], (t) => {
    const strong = t < 1.6 || t > 6.4 ? 0 : 2.4 * Math.sin((Math.PI * (t - 1.6)) / 4.8);
    return [strong * 0.6 * Math.sin(t * 41), strong * Math.sin(t * 33), 1, 1.035];
  }),
};
const dust = (x, y, start) => puff(QUAKE, [[x - 9, y, 5], [x, y - 3, 7], [x + 9, y, 5]], [x, y], [0, -9], 1.8, start, 1.8);
const earthquake = () => [
  together([backdrop("tomb_closed"), someone("roman_tomb_guard_a_frightened", 132, { size: 108 }), someone("roman_tomb_guard_b_alert", 326, { size: 106, flip: true })], trembling),
  dust(226, 122, 2.4), dust(292, 124, 3.1), dust(60, 178, 2.8), dust(222, 184, 3.8),
];

// The angel comes down in the light and rolls the stone away from the door.
const ROLL = 12;
const DOOR = [257, 118];
const STONE = 84;
const AWAY = 76;
const part = (t, from, to) => { const s = Math.min(1, Math.max(0, (t - from) / (to - from))); return s * s * (3 - 2 * s); };
// The stone rolls to the left between two times, with dust under it.
export const stoneRolls = (seconds, from, to) => {
  const stone = (t) => { const s = part(t, from, to); return [-AWAY * s, 5 * s, 1, 1, (-AWAY * s * 360) / (Math.PI * STONE * 0.94)]; };
  return [
    put("tomb_round_stone", ...DOOR, STONE, { ...air, pace: "linear", around: [DOOR[0], DOOR[1] - STONE / 2], held: stone(seconds), at: timeline(seconds)([0, ...fromTo(from, to, 50), seconds], stone) }),
    ...[0, 1, 2].map((n) => puff(seconds, [[236 - n * 24, 122, 4], [243 - n * 24, 120, 5], [250 - n * 24, 122, 4]], [243 - n * 24, 122], [8, -6], 1.6, from + 0.8 + n * 0.9, 1.4)),
  ];
};
// How far the stone has gone at the time t, for whoever pushes it.
export const stonePushed = (t, from, to) => -AWAY * part(t, from, to);
const rollsAway = () => {
  const down = (t) => { const s = part(t, 0.6, 3.8); return [0, -150 * (1 - s) + 1.5 * Math.sin(t * 2) * (1 - s), t > 4.1 ? 0 : 1]; };
  const lands = (t) => [0, 0, part(t, 3.8, 4.1)];
  const moment = timeline(ROLL);
  return [
    backdrop("tomb_open_without_stone"),
    paint(beam(306, 120), { at: { "0-4": [0, 0, 0], "22-100": [0, 0, 1] } }),
    ...stoneRolls(ROLL, 5, 8.6),
    someone("roman_tomb_guard_a_frightened", 74, { size: 104 }),
    someone("roman_tomb_guard_b_alert", 150, { size: 102 }),
    put("angel_flying", 306, 158, 104, { ...air, flip: true, pace: "linear", held: [0, 0, 0], at: moment(fromTo(0, ROLL, 96), down) }),
    put("angel_standing", 306, 160, 100, { ...air, flip: true, at: moment([0, 3.8, 4.1, ROLL], lands) }),
  ];
};

const shines = (x, y = 116) => paint(shine(x, y, 96, "#fffbe6", 0.95), { loop: "glow" });
const openTomb = () => backdrop("empty_tomb_sunrise");

// The guards shake, and down they go.
const FALL = 9;
const guard = (name, x, start, size, flip) => {
  const shake = (t) => {
    const down = t < start ? 0 : Math.min(1, (t - start) / 0.55);
    return [t < start ? 1.5 * Math.sin(t * 34) : 0, 0, down < 0.99 ? 1 : 0, 1, (flip ? 1 : -1) * 78 * down * down];
  };
  const fallen = name === "a" ? "roman_tomb_guard_a_fallen" : "roman_tomb_guard_b_fallen";
  return [
    put(name === "a" ? "roman_tomb_guard_a_frightened" : "roman_tomb_guard_b_alert", x, 186, size, { flip, pace: "linear", held: [0, 0, 0], at: timeline(FALL)([...fromTo(0, start, Math.round(start * 20)), ...fromTo(start + 0.05, start + 0.55, 10), FALL], shake) }),
    put(fallen, x + (flip ? 26 : -26), 192, size * 1.06, { flip, at: timeline(FALL)([0, start + 0.42, start + 0.55, FALL], (t) => [0, 0, t < start + 0.5 ? 0 : 1]) }),
    puff(FALL, [[x - 26, 190, 5], [x, 187, 7], [x + 26, 190, 5]], [x, 190], [0, -7], 1.8, start + 0.45, 1.5),
  ];
};
const guardsFall = () => [openTomb(), shines(290), put("angel_standing", 290, 162, 104, { ...air, flip: true, loop: "breathe" }), ...guard("a", 92, 3, 104, false), ...guard("b", 196, 3.8, 102, false)];

// They run to tell the others, afraid and full of joy.
const RUN = 9;
const hurry = () => [
  backdrop("hill_country_olive_fig_trees"),
  walking(RUN, [put("young_woman_joyful_blue", -30, 188, 104)], [[0.2, -30, 188], [7.6, 236, 188]], { step: 0.27, hop: 6, held: [180, 0] }),
  walking(RUN, [put("mary_magdalene_joyful", 44, 192, 106)], [[0.2, 44, 192], [7.6, 312, 192]], { step: 0.26, hop: 6, held: [190, 0] }),
];

const MEET = 11;
const greetings = () => [
  backdrop("hill_country_olive_fig_trees"),
  shines(262, 118),
  someone("jesus", 262, { size: 120, flip: true }),
  walking(MEET, [put("young_woman_joyful_blue", -34, 188, 104)], [[0.4, -34, 188], [4, 96, 188]], { step: 0.3, hop: 5, held: [130, 0] }),
  walking(MEET, [put("mary_magdalene_joyful", 40, 192, 106)], [[0.4, 40, 192], [4, 170, 192]], { step: 0.29, hop: 5, held: [130, 0] }),
];

const SMALL_TABLE = `<g stroke="#5b2e16" stroke-width="1.8" stroke-linejoin="round"><path d="M184 172 v20 h5 v-20 Z M213 172 v20 h5 v-20 Z" fill="#8f5a30"/><path d="M178 166 h46 v7 h-46 Z" fill="#b97b45"/></g>`;
const leaders = (parts) => [backdrop("stone_hall"), ...parts];
const FRIENDS = [["andrew", 42, 104], ["peter_open", 96, 108], ["john_apostle", 264, 106, LEFT], ["matthew", 318, 104, LEFT]];
const mountain = () => drawScene(["hill_country_olive_fig_trees", [["jesus", 180, 124], ...FRIENDS], { light: 180 }]);

// The friends climb the hill road to the mountain.
const CLIMB = 11;
const toGalilee = () => [
  backdrop("hill_country_olive_fig_trees"),
  ...["matthew", "john_apostle", "andrew", "peter_open"].map((name, i) =>
    walking(CLIMB, [put(name, 24 + i * 58, 188 + (i % 2) * 4, 100)], [[0.3, 24 + i * 58, 188 + (i % 2) * 4], [10, 134 + i * 58, 188 + (i % 2) * 4]], { step: 0.5 + i * 0.03, hop: 2.6, held: [70, 0] }),
  ),
];

export const jesusIsAlive = (chapter) =>
  storybook(chapter, "risen", "Early in the morning, two women come to the tomb, sad. An angel rolls the stone away and tells them Jesus has risen. Then they meet Jesus, alive, and they are full of joy.", [
    { from: 1, words: "It is early in the morning, on the first day of the week. Mary Magdalene and the other Mary go to see the tomb.", seconds: COME, parts: toTheTomb() },
    { from: 2, words: "Suddenly there is a great earthquake!", seconds: QUAKE, parts: earthquake() },
    { from: 2, words: "An angel of the Lord comes down from heaven and rolls the stone away.", seconds: ROLL, parts: rollsAway() },
    { from: 3, words: "The angel shines like lightning, and his clothes are white as snow.", seconds: 9, parts: [openTomb(), shines(180, 108), put("angel_standing", 180, 190, 146, { ...air, loop: "breathe" })] },
    { from: 4, words: "The guards are so afraid of him that they shake. Then they fall down like dead men.", seconds: FALL, parts: guardsFall() },
    { from: 5, words: "“Do not be afraid,” the angel tells the women, “for I know that you are looking for Jesus, who was crucified.”", seconds: 11, parts: [openTomb(), shines(286), mary("worried", 116), otherMary("worried", 52), put("angel_standing", 286, 188, 116, { ...air, flip: true, loop: "breathe" })] },
    { from: 6, words: "“He is not here; He has risen, just as He said! Come, see the place where He lay.”", seconds: 11, parts: [openTomb(), paint(beam(262, 90), { loop: "glow" }), someone("mary_magdalene_awe", 116, { size: 104 }), otherMary("joyful", 50), put("angel_standing", 326, 188, 112, { ...air, flip: true, loop: "breathe" })] },
    { from: 7, words: "“Then go quickly and tell His disciples, ‘He has risen from the dead and is going ahead of you into Galilee. There you will see Him.’”", seconds: 12, parts: [openTomb(), shines(286), mary("joyful", 122), otherMary("joyful", 52), put("angel_standing", 286, 188, 116, { ...air, flip: true, loop: "breathe" })] },
    { from: 8, words: "The women hurry away and run to tell the disciples. They are afraid, and full of joy too!", seconds: RUN, parts: hurry() },
    { from: 9, words: "Suddenly Jesus meets them! “Greetings!” He says.", seconds: MEET, parts: greetings() },
    { from: 9, words: "Jesus is alive! The women come to Him, hold on to His feet, and worship Him.", seconds: 12, parts: [backdrop("hill_country_olive_fig_trees"), shines(214, 116), someone("jesus", 214, { size: 126, flip: true }), someone("mary_magdalene_awe", 142, { y: 194, size: 98 }), otherMary("joyful", 62)] },
    { from: 10, words: "“Do not be afraid,” says Jesus. “Go and tell My brothers to go to Galilee. There they will see Me.”", seconds: 11, parts: [backdrop("risen_jesus_tomb_sunrise")] },
    { from: 11, words: "Some of the guards go into the city. They tell the chief priests everything that happened.", seconds: 10, parts: leaders([someone("zechariah_priest_neutral", 82, { size: 114 }), someone("elder_red", 152, { size: 108 }), someone("roman_tomb_guard_a_frightened", 244, { size: 108, flip: true }), someone("roman_tomb_guard_b_alert", 312, { size: 108, flip: true })]) },
    { from: 12, words: "The leaders give them a lot of money to say that the disciples took Jesus’ body in the night. But that is not true.", seconds: 11, parts: leaders([someone("zechariah_priest_neutral", 78, { size: 114 }), someone("elder_red", 154, { size: 112 }), someone("roman_tomb_guard_a_alert", 248, { size: 108, flip: true }), someone("roman_tomb_guard_b_alert", 314, { size: 108, flip: true }), paint(SMALL_TABLE), put("silver_coins", 201, 168, 24, air)]) },
    { from: 16, words: "The eleven disciples go to Galilee, to the mountain where Jesus told them to go.", seconds: CLIMB, parts: toGalilee() },
    { from: 17, words: "When they see Jesus, they worship Him. But some of them are not sure.", seconds: 11, parts: mountain() },
    { from: 18, words: "Jesus comes to them and says, “All authority in heaven and on earth has been given to Me.”", seconds: 11, parts: drawScene(["hill_country_olive_fig_trees", [["jesus", 116, 132], ["peter_open", 214, 110, LEFT], ["john_apostle", 270, 106, LEFT], ["andrew", 324, 104, LEFT]], { light: 116 }]) },
    { from: 19, words: "“Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,”", seconds: 12, parts: [backdrop("peter_baptizing_believers")] },
    { from: 20, words: "“and teaching them to obey all that I have commanded you. And surely I am with you always, even to the end of the age.”", seconds: 12, parts: mountain() },
  ]);
