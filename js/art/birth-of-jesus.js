// The birth of Jesus (Luke 1-2), from Zechariah in the temple to Jesus at twelve. Each page follows its
// passage, in order. God the Father is never drawn as a person.
import { downTheRoad, GREEN_ROAD } from "./on-the-road.js";
import { backdrop, changes, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, timeline, walking } from "./real-motion.js";
import { beam, shaded, shine } from "./scenery.js";

const air = { shade: false };
const INK = "#5b2e16";
const shows = (start, end) => ({ [`0-${start}`]: [0, 0, 0], [`${end}-100`]: [0, 0, 1] });
const leaves = (start, end) => ({ [`0-${start}`]: [0, 0, 1], [`${end}-100`]: [0, 0, 0] });
// An angel in a light that grows; with `goes`, both fade away again near the end of the page.
const angel = (x, y, { goes = false, flip = false, size = 114 } = {}) => {
  const at = goes ? leaves(55, 85) : { "0-6": [0, -8, 0], "26-100": [0, 0, 1] };
  return [paint(beam(x, 170), { at: goes ? leaves(60, 92) : shows(4, 22) }), put("angel_standing", x, y, size, { ...air, flip, at })];
};
// Walking to a place and staying there: [name, from, to, options], each with their own step.
const comes = (seconds, people, y = 190) =>
  people.map(([name, from, to, { size = 104, start = 0.4 + (from % 5) * 0.12, long = 6, ...options } = {}], i) =>
    walking(seconds, [put(name, from, y + (options.low || 0), size, options)], [[start, from, y + (options.low || 0)], [start + long, to, y + (options.low || 0)]], { step: 0.5 + (i % 3) * 0.05, held: [to - from, 0] }));

// The small golden altar in the temple, with incense burning on it.
const ALTAR = [186, 166];
const goldAltar = (x, y) => shaded(["#ffe08a", "#e2aa3a", "#a8741f"], (gold) =>
  `<g transform="translate(${x} ${y})" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M-17 0 L -15 -40 H 15 L 17 0 Z" fill="${gold}"/><path d="M-21 -40 L -21 -52 L -15 -46 H 15 L 21 -52 V -40 Z" fill="${gold}"/><path d="M-20 0 H 20 V 6 H -20 Z" fill="${gold}"/><path d="M-10 -8 V -32 H 10 V -8 Z" fill="none" stroke-width="1.4"/><path d="M-9 -46 C -6 -52, 6 -52, 9 -46 Z" fill="#e2622a" stroke-width="1.2"/></g>`);
// Its smoke: soft wisps, one after another, that widen as they rise.
const incense = (seconds) => {
  const [x, y] = [ALTAR[0], ALTAR[1] - 52];
  const [long, every] = [4.4, 0.8]; // each has two wisps, one a little after the other
  return Array.from({ length: Math.floor(seconds / every) }, (_, i) => {
    const start = i * every;
    const from = Math.max(0, start - 0.01);
    return paint(shine(x - 2, y, 10, "#ffffff", 1) + shine(x + 3, y + 11, 9, "#ffffff", 0.9), {
      pace: "linear",
      around: [x, y],
      held: i < 5 ? [(i % 2 ? 4 : -4) * i * 0.6, -14 * i - 4, 1 - i * 0.18, 0.6 + i * 0.2] : [0, 0, 0],
      at: timeline(seconds)([0, from, ...fromTo(start + 0.01, start + long, 14).filter((t) => t < seconds), seconds], (t) => {
        const age = Math.max(0, Math.min(1, (t - start) / long));
        return [7 * Math.sin(age * 6 + i), -66 * age, t <= start || age === 1 ? 0 : Math.min(1, age * 8) * (1 - age ** 2), 0.6 + 1.1 * age];
      }),
    });
  });
};
const temple = (seconds) => [backdrop("ancient_temple_interior"), paint(goldAltar(...ALTAR)), ...incense(seconds)];

// Stars high in the sky, two halves that shine in turn.
const stars = (half) => Array.from({ length: 17 }, (_, i) => `<circle cx="${(i * 131 + half * 67 + 9) % 352}" cy="${4 + ((i * 29 + half * 13) % 27)}" r="${0.7 + (i % 3) * 0.4}" fill="#fff8dc"/>`).join("");
const night = () => [backdrop("hills_night"), ...[0, 1].map((half) => paint(stars(half), { loop: "twinkle", wait: half * 1.5 }))];
// Bethlehem at night on a far hill at (x, y), with lamps in its windows.
const HOMES = [[-44, 3, 17, 12], [-29, -2, 15, 16], [-15, 0, 19, 13], [2, -5, 16, 19], [16, -1, 18, 14], [32, 3, 15, 10]];
const farTown = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  HOMES.map(([a, b, w, h], i) => `<path d="M${a} ${b + 5} h${w} v${-h - 5} h${-w} Z" fill="${i % 2 ? "#6f6a94" : "#5f5b84"}" stroke="#34325c" stroke-width="1.4"/><rect x="${a + w / 2 - 2}" y="${b - h + 4}" width="4" height="5" fill="#ffd777"/>`).join("") +
  `<path d="M-52 6 C -30 0, 30 0, 52 6 C 40 12, -40 12, -52 6 Z" fill="#48506a"/></g>`;
const flock = (...sheep) => sheep.map(([x, y, size, flip]) => put("lamb", x, y, size, { loop: "breathe", flip, wait: (x * 0.07) % 5 }));
const fire = (x, y, size = 40) => [paint(shine(x, y - 14, 46, "#ffb04a", 0.5), { loop: "ember" }), put("campfire", x, y, size, { loop: "flicker" })];

const heavenlyHost = () => {
  // They come all at once, and stay in the air, each moving a little.
  const angels = [[180, 92, 78], [96, 84, 66], [266, 82, 66], [40, 62, 50], [322, 60, 50], [138, 50, 44], [224, 48, 44]];
  return [
    ...night(),
    paint(shine(180, 56, 200, "#ffdf8c", 0.85), { at: shows(5, 16) }),
    // They come into sight a few at a time.
    ...[0, 1, 2].map((turn) => together(angels.map(([x, y, size], i) => put("angel_flying", x, y, size, { ...air, flip: x > 180, loop: "float", wait: i * 0.6 })).filter((_, i) => i % 3 === turn), { at: { [`0-${7 + turn * 2}`]: [0, -10, 0], [`${15 + turn * 2}-100`]: [0, 0, 1] } })),
    ...[["man_green", 62], ["young_man_standing", 124], ["elder_red", 236]].map(([name, x]) => someone(name, x, { y: 194, size: 74 })),
    ...flock([184, 196, 42], [292, 194, 44, true], [328, 198, 36, true]),
  ];
};

const HURRY = 11;
const hurry = () => [
  ...night(),
  paint(farTown(206, 62, 0.72)),
  paint(shine(206, 58, 44, "#ffdc8a", 0.45), { loop: "ember" }),
  // Down the hill, smaller as they go.
  ...[["young_man_standing", 104, 92, 0.3], ["man_green", 44, 102, 0.9], ["elder_red", -20, 100, 1.2]].map(([name, x, size, start], i) =>
    walking(HURRY, [put(name, x, 194, size)], [[start, x, 194], [start + 8.4, 214 - i * 18, 116 + i * 4, 0.3]], { step: 0.36, hop: 5 })),
];

const people = (seconds) => [
  backdrop("village_road"),
  ...comes(seconds, [["man_blue", -40, 236, { long: 8, size: 100 }], ["young_woman_standing_gold", -90, 172, { long: 8, size: 98 }], ["old_man_worried", -150, 108, { long: 8.4, size: 100 }], ["samaritan_donkey_with_pack", 30, 318, { long: 7.6, size: 104 }], ["youth_rust", -210, 44, { long: 8.8, size: 92 }]]),
];

export const beforeTheBirth = (chapter) =>
  storybook(chapter, "news", "An angel tells Zechariah that he will have a son, John. The angel comes to Mary too. She is troubled at first, and the angel tells her not to be afraid. She will have a son, Jesus. Mary visits Elizabeth, and they are full of joy. Then John is born.", [
    { from: 5, words: "Zechariah is a priest. He and his wife Elizabeth obey God. They are old, and they have no children.", seconds: 9, parts: [backdrop("home_room"), someone("zechariah_priest_neutral", 124, { size: 114 }), someone("elizabeth_prayerful_gratitude", 236, { size: 110 })] },
    { from: 8, words: "One day, Zechariah is chosen to burn incense in the temple. An angel stands beside the altar! Zechariah is afraid.", seconds: 12, parts: [
      ...temple(12), ...angel(262, 170), someone("zechariah_priest_neutral", 100, { size: 114, at: leaves(24, 29) }), someone("zechariah_startled", 100, { size: 114, at: shows(23, 28) }),
    ] },
    { from: 13, words: "“Do not be afraid, Zechariah,” the angel says. God has heard his prayer. He and Elizabeth will have a son named John.", seconds: 12, parts: [
      ...temple(12), paint(beam(262, 170), { loop: "glow" }), put("angel_standing", 262, 170, 114, { ...air, flip: true, loop: "float" }), someone("zechariah_startled", 100, { size: 114 }),
    ] },
    { from: 18, words: "Zechariah does not believe it. So he cannot speak until it comes true! Outside, he makes signs with his hands.", seconds: 11, parts: [
      backdrop("temple_courtyard"), someone("zechariah_startled", 96, { size: 114 }), someone("man_blue_sad", 212, { size: 98, flip: true }), someone("old_woman_standing", 268, { size: 98 }), someone("youth_rust_sad", 324, { size: 92, flip: true }),
    ] },
    { from: 26, words: "God sends the angel Gabriel to Nazareth, to a young woman named Mary. She is troubled. What could his greeting mean?", seconds: 12, parts: [
      backdrop("home_room"), ...angel(254, 178, { flip: true }), ...changes("mary", "mary_sad", 112, 30, { size: 108 }),
    ] },
    { from: 30, words: "“Do not be afraid, Mary,” the angel says. She will have a son, Jesus. He is the Son of God, and He will be King forever.", seconds: 12, parts: [backdrop("mary_angel_annunciation")] },
    { from: 38, words: "“I am the Lord’s servant,” Mary answers. She believes what God has said. Then the angel leaves.", seconds: 11, parts: [backdrop("home_room"), ...angel(254, 178, { flip: true, goes: true }), someone("mary", 112, { size: 108 })] },
    { from: 39, words: "Mary hurries to the hill country to see Elizabeth.", seconds: 11, parts: downTheRoad(11, GREEN_ROAD, [["mary", 176, 118]], { step: 0.72, hop: 1.6 }) },
    { from: 40, words: "When Elizabeth hears Mary, the baby inside her jumps for joy! Elizabeth is so happy that Mary has come.", seconds: 11, parts: [
      backdrop("flat_roof_home"), someone("elizabeth_greeting_mary", 132, { size: 114 }), ...comes(11, [["mary", 400, 238, { size: 106, long: 3.4 }]]),
    ] },
    { from: 46, words: "Mary praises God: “My soul magnifies the Lord, and my spirit rejoices in God my Savior!”", seconds: 11, parts: [
      backdrop("flat_roof_home"), paint(shine(200, 90, 96, "#fff3c4", 0.6), { loop: "shine" }), someone("mary", 200, { size: 118 }), someone("elizabeth_prayerful_gratitude", 110, { size: 112 }),
    ] },
    { from: 57, words: "Elizabeth’s baby is born! Her neighbors and family are glad with her. What will his name be?", seconds: 11, parts: [
      backdrop("home_room"), someone("elizabeth_prayerful_gratitude", 104, { size: 112 }), put("baby_in_basket", 178, 198, 72, { loop: "sway" }), ...comes(11, [["young_woman_joyful_gold", 390, 250, { long: 3, flip: true, size: 102 }], ["old_man_joyful", 440, 310, { long: 3.2, flip: true, size: 102 }]]),
    ] },
    { from: 62, words: "Zechariah writes, “His name is John.” At once he can talk again, and he praises God!", seconds: 11, parts: [
      backdrop("home_room"), someone("zechariah_writing_tablet", 98, { size: 114, at: leaves(55, 62) }), someone("zechariah_thankful", 98, { size: 114, at: shows(53, 60) }), someone("elizabeth_prayerful_gratitude", 268, { size: 112 }), put("baby_in_basket", 182, 198, 74, { loop: "sway" }),
    ] },
  ]);

export const jesusIsBorn = (chapter) =>
  storybook(chapter, "birth", "Mary and Joseph travel to Bethlehem. Baby Jesus is born and laid in a manger. Shepherds in the fields are afraid when an angel comes, but the news is good, and they hurry to see the baby. Simeon and Anna thank God for Him. Later, when He is twelve, Jesus sits with the teachers in the temple.", [
    { from: 1, words: "Caesar wants all the people counted. Everyone goes to their own town.", seconds: 11, parts: people(11) },
    { from: 4, words: "Mary and Joseph travel to Bethlehem. Mary is going to have her baby soon.", seconds: 9, parts: [backdrop("mary_joseph_journey_bethlehem")] },
    { from: 6, words: "Baby Jesus is born! Mary wraps Him up and lays Him in a manger, because there is no room for them in the inn.", seconds: 11, parts: [backdrop("jesus_birth_manger")] },
    { from: 8, words: "That night, shepherds are in the fields nearby, watching over their sheep.", seconds: 11, parts: [
      ...night(), ...fire(150, 186, 44), someone("man_green", 88, { size: 104 }), someone("elder_red", 214, { size: 102, flip: true }), ...flock([276, 178, 46], [322, 188, 54, true], [30, 194, 50], [262, 198, 50]),
    ] },
    { from: 9, words: "An angel comes in bright light, and the shepherds are afraid. “Do not be afraid!” he says. A Savior has been born.", seconds: 12, parts: [backdrop("shepherds_hear_angel")] },
    { from: 13, words: "Many angels praise God: “Glory to God in the highest, and on earth peace to men on whom His favor rests!”", seconds: 12, parts: heavenlyHost() },
    { from: 15, words: "“Let us go to Bethlehem,” the shepherds say. They hurry off to find the baby.", seconds: HURRY, parts: hurry() },
    { from: 16, words: "They find Mary and Joseph, and the baby lying in the manger, just as the angel told them.", seconds: 11, parts: [backdrop("shepherds_visit_baby_jesus")] },
    { from: 17, words: "The shepherds tell people about Jesus, and everyone is amazed. Then they go back to their sheep, praising God.", seconds: 11, parts: [
      backdrop("village_road"), ...comes(11, [["man_green", -30, 128, { long: 4, size: 104 }], ["elder_red", -90, 66, { long: 4, size: 102 }]]), someone("young_woman_joyful_gold", 222, { size: 100, flip: true }), someone("old_man_joyful", 278, { size: 102, flip: true }), someone("young_woman_joyful_blue", 330, { size: 98, flip: true }),
    ] },
    { from: 22, words: "Mary and Joseph bring Jesus to the temple. Simeon has waited a long time to see Him. He and Anna thank God.", seconds: 11, parts: [backdrop("simeon_anna_baby")] },
    { from: 39, words: "They go home to Nazareth. Jesus grows strong and wise, and God’s grace is on Him.", seconds: 10, parts: [backdrop("joseph_carpentry")] },
    { from: 41, words: "When Jesus is twelve, they go to Jerusalem for the Passover. On the way home, Mary and Joseph can’t find Him!", seconds: 11, parts: [
      backdrop("desert_road_dawn"), ...changes("mary", "mary_sad", 146, 34, { size: 104 }), ...changes("joseph", "joseph_sad", 214, 34, { size: 108 }), someone("man_blue", 296, { size: 92 }), someone("old_woman_standing", 62, { size: 94 }),
    ] },
    { from: 45, words: "They hurry back to Jerusalem and look for Him.", seconds: 11, parts: [
      backdrop("ancient_city_street"), ...comes(11, [["joseph_sad", -30, 214, { long: 6, size: 108 }], ["mary_sad", -90, 146, { long: 6, size: 104 }]]),
    ] },
    { from: 46, words: "After three days, they find Him in the temple with the teachers. Everyone is amazed at how much He understands.", seconds: 11, parts: [backdrop("boy_jesus_temple")] },
    { from: 48, words: "“Did you not know that I had to be in My Father’s house?” Jesus asks. Then He goes home with them and obeys them.", seconds: 11, parts: [
      backdrop("temple_courtyard"), someone("mary", 120, { size: 106 }), put("jesus_boy", 184, 192, 84, { loop: "breathe" }), someone("joseph", 250, { size: 110, flip: true }),
    ] },
  ], 2);
