// The birth of Jesus (Luke 1-2), from Zechariah in the temple to Jesus at twelve. Each page follows its
// passage, in order. God the Father is never drawn as a person.
import { seenFrom } from "./camera.js";
import { downTheRoad, GREEN_ROAD } from "./on-the-road.js";
import { backdrop, changes, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, timeline, walking } from "./real-motion.js";
import { beam, crowd, shine } from "./scenery.js";

const air = { shade: false };
const LEFT = { flip: true };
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
const goldAltar = put("incense_altar", ALTAR[0], ALTAR[1] + 8, 96, { loop: "", shade: false });
// Its smoke: soft wisps, one after another, that widen as they rise.
const incense = (seconds) => {
  const [x, y] = [ALTAR[0], ALTAR[1] - 60];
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
const temple = (seconds) => [backdrop("ancient_temple_interior"), goldAltar, ...incense(seconds)];

// Stars high in the sky, two halves that shine in turn.
const stars = (half) => Array.from({ length: 17 }, (_, i) => `<circle cx="${(i * 131 + half * 67 + 9) % 352}" cy="${4 + ((i * 29 + half * 13) % 27)}" r="${0.7 + (i % 3) * 0.4}" fill="#fff8dc"/>`).join("");
const night = () => [backdrop("hills_night"), ...[0, 1].map((half) => paint(stars(half), { loop: "twinkle", wait: half * 1.5 }))];
// Bethlehem at night on a far hill, with lamps in its windows. x: its left side, foot: where it stands.
const town = (x, foot, wide) => paint(`<image href="img/kids/bethlehem_night.webp" x="${x}" y="${foot - wide * 0.34}" width="${wide}" height="${wide * 0.343}"/>`);
const flock = (...sheep) => sheep.map(([x, y, size, flip]) => put("lamb", x, y, size, { loop: "breathe", flip, wait: (x * 0.07) % 5 }));
const fire = (x, y, size = 40) => [paint(shine(x, y - 14, 46, "#ffb04a", 0.5), { loop: "ember" }), put("campfire", x, y, size, { loop: "flicker" })];

// More and more angels, like the first one, all over the sky above the same shepherds.
const HOST = [[206, 44, 50, true], [322, 104, 54], [172, 76, 44], [334, 44, 38, true], [96, 40, 40], [232, 18, 34], [132, 22, 34, true], [218, 92, 34, true]];
const heavenlyHost = () => [
  seenFrom([220, 80, 1.24], [180, 84, 1.04], [
    backdrop("shepherds_hear_angel"),
    paint(shine(200, 40, 200, "#ffdf8c", 0.45), { at: shows(5, 16) }),
    // They come into sight a few at a time.
    ...[0, 1, 2].map((turn) => together(HOST.map(([x, y, size, flip], i) => put("angel_of_the_lord", x, y, size, { ...air, flip, loop: "float", wait: i * 0.6 })).filter((_, i) => i % 3 === turn), { at: { [`0-${7 + turn * 6}`]: [0, -10, 0], [`${17 + turn * 6}-100`]: [0, 0, 1] } })),
  ]),
];

// Mary and Joseph beside the manger, with the baby in it.
const byTheManger = () => [someone("mary_gentle", 142, { y: 172, size: 102 }), someone("joseph", 222, { ...LEFT, y: 174, size: 110 }), put("jesus_manger", 182, 192, 78, { loop: "breathe", asleep: true })];

const HURRY = 11;
const hurry = () => [
  seenFrom([170, 104, 1.06], [214, 92, 1.3], [
    ...night(),
    paint(shine(252, 76, 52, "#ffdc8a", 0.4), { loop: "ember" }),
    town(200, 92, 112),
    // Down the hill, smaller as they go.
    ...[["shepherd_blue", 108, 86, 0.3], ["shepherd_red", 44, 98, 0.9], ["shepherd_old", -20, 94, 1.2]].map(([name, x, size, start], i) =>
      walking(HURRY, [put(name, x, 194, size, { loop: "" })], [[start, x, 194], [start + 8.4, 236 - i * 20, 112 + i * 4, 0.32]], { step: 0.36, hop: 4, held: [236 - i * 20 - x, 112 + i * 4 - 194, 1, 0.32] })),
  ]),
];

const people = (seconds) => [
  backdrop("village_road"),
  ...comes(seconds, [["man_blue", -40, 236, { long: 8, size: 100 }], ["young_woman_standing_gold", -90, 172, { long: 8, size: 98 }], ["old_man_worried", -150, 108, { long: 8.4, size: 100 }], ["samaritan_donkey_with_pack", 30, 318, { long: 7.6, size: 104 }], ["youth_rust", -210, 44, { long: 8.8, size: 92 }]]),
];

export const beforeTheBirth = (chapter) =>
  storybook(chapter, "news", "An angel tells Zechariah that he will have a son, John. The angel comes to Mary too. She is troubled at first, and the angel tells her not to be afraid. She will have a son, Jesus. Mary visits Elizabeth, and they are full of joy. Then John is born.", [
    { from: 5, words: "Zechariah is a priest. He and his wife Elizabeth obey God. They are old, and they have no children.", seconds: 9, parts: [seenFrom([180, 100, 1], [180, 122, 1.3], [backdrop("home_room"), someone("zechariah_priest_neutral", 142, { size: 114 }), someone("elizabeth_prayerful_gratitude", 222, { size: 108, ...LEFT })])] },
    { from: 8, words: "One day, Zechariah is chosen to burn incense in the temple. An angel stands beside the altar! Zechariah is afraid.", seconds: 12, parts: [seenFrom([130, 100, 1.2], [184, 100, 1.04], [
      ...temple(10), ...angel(262, 170, LEFT), someone("zechariah_priest_neutral", 100, { size: 114, at: leaves(24, 29) }), someone("zechariah_startled", 100, { size: 114, at: shows(23, 28) }),
    ])] },
    { from: 13, words: "“Do not be afraid, Zechariah,” the angel says. God has heard his prayer. He and Elizabeth will have a son named John.", seconds: 12, parts: [seenFrom([184, 100, 1.04], [184, 104, 1.24], [
      ...temple(12), paint(beam(262, 170), { loop: "glow" }), put("angel_standing", 262, 170, 114, { ...air, loop: "float" }), someone("zechariah_startled", 100, { size: 114 }),
    ])] },
    { from: 18, words: "Zechariah does not believe it. So he cannot speak until it comes true! Outside, he makes signs with his hands.", seconds: 11, parts: [seenFrom([180, 100, 1.02], [170, 110, 1.2], [
      backdrop("temple_courtyard"), put("man_blue_sad", 236, 172, 84, { ...LEFT, loop: "breathe" }), put("old_woman_standing", 196, 164, 76, { ...LEFT, loop: "breathe", wait: 1 }), put("youth_rust_sad", 280, 188, 90, { ...LEFT, loop: "breathe", wait: 2 }), put("young_woman_standing_gold", 322, 170, 82, { ...LEFT, loop: "breathe" }), someone("zechariah_startled", 104, { size: 118, y: 194 }),
    ])] },
    { from: 26, words: "God sends the angel Gabriel to Nazareth, to a young woman named Mary. She is troubled. What could his greeting mean?", seconds: 12, parts: [seenFrom([160, 100, 1.1], [190, 104, 1.14], [
      backdrop("home_room_2"), ...changes("mary", "mary_frightened", 128, 34, { size: 112 }), ...angel(244, 178),
    ])] },
    { from: 30, words: "“Do not be afraid, Mary,” the angel says. She will have a son, Jesus. He is the Son of God, and He will be King forever.", seconds: 12, parts: [seenFrom([190, 104, 1.14], [178, 108, 1.34], [
      backdrop("home_room_2"), paint(beam(244, 170), { loop: "glow" }), ...changes("mary_concerned", "mary_gentle", 128, 46, { size: 112 }), put("angel_standing", 244, 178, 114, { ...air, loop: "float" }),
    ])] },
    { from: 38, words: "“I am the Lord’s servant,” Mary answers. She believes what God has said. Then the angel leaves.", seconds: 11, parts: [seenFrom([178, 112, 1.34], [152, 122, 1.4], [
      backdrop("home_room_2"), ...changes("mary_gentle", "mary_praises", 128, 62, { size: 112 }), ...angel(244, 178, { goes: true }),
    ])] },
    { from: 39, words: "Mary hurries to the hill country to see Elizabeth.", seconds: 11, parts: downTheRoad(11, GREEN_ROAD, [["mary", 176, 118]], { step: 0.72, hop: 1.6 }) },
    { from: 40, words: "When Elizabeth hears Mary, the baby inside her jumps for joy! Elizabeth is so happy that Mary has come.", seconds: 11, parts: [seenFrom([200, 100, 1.02], [186, 112, 1.24], [
      backdrop("flat_roof_home"), someone("elizabeth_greeting_mary", 134, { size: 112 }), ...comes(11, [["mary_speaks", 400, 232, { size: 104, long: 3.4, ...LEFT }]]),
    ])] },
    { from: 46, words: "Mary praises God: “My soul magnifies the Lord, and my spirit rejoices in God my Savior!”", seconds: 11, parts: [seenFrom([176, 104, 1.14], [196, 116, 1.42], [
      backdrop("flat_roof_home"), paint(shine(212, 90, 96, "#fff3c4", 0.6), { loop: "shine" }), someone("elizabeth_prayerful_gratitude", 132, { size: 108, y: 186 }), someone("mary_praises", 216, { size: 114 }),
    ])] },
    { from: 57, words: "Elizabeth’s baby is born! Her neighbors and family are glad with her. What will his name be?", seconds: 11, parts: [seenFrom([180, 100, 1], [180, 112, 1.16], [
      backdrop("home_room"), someone("elizabeth_prayerful_gratitude", 112, { size: 112, y: 186 }), put("baby_in_basket", 172, 196, 66, { loop: "breathe" }), ...comes(11, [["old_man_joyful", 440, 302, { long: 3.2, ...LEFT, size: 104, low: 4 }], ["young_woman_joyful_gold", 390, 244, { long: 3, ...LEFT, size: 98, low: -6 }]]),
    ])] },
    { from: 62, words: "Zechariah writes, “His name is John.” At once he can talk again, and he praises God!", seconds: 11, parts: [seenFrom([150, 108, 1.36], [186, 108, 1.12], [
      backdrop("home_room"), someone("elizabeth_prayerful_gratitude", 262, { size: 108, y: 186, ...LEFT }), someone("zechariah_writing_tablet", 118, { size: 114, at: leaves(55, 62) }), someone("zechariah_thankful", 118, { size: 114, at: shows(53, 60) }), put("baby_in_basket", 196, 197, 68, { loop: "breathe" }),
    ])] },
  ]);

export const jesusIsBorn = (chapter) =>
  storybook(chapter, "birth", "Mary and Joseph travel to Bethlehem. Baby Jesus is born and laid in a manger. Shepherds in the fields are afraid when an angel comes, but the news is good, and they hurry to see the baby. Simeon and Anna thank God for Him. Later, when He is twelve, Jesus sits with the teachers in the temple.", [
    { from: 1, words: "Caesar wants all the people counted. Everyone goes to their own town.", seconds: 11, parts: people(11) },
    { from: 4, words: "Mary and Joseph travel to Bethlehem. Mary is going to have her baby soon.", seconds: 9, parts: [seenFrom([150, 100, 1.12], [204, 100, 1.04], [backdrop("mary_joseph_journey_bethlehem")])] },
    { from: 6, words: "Baby Jesus is born! Mary wraps Him up and lays Him in a manger, because there is no room for them in the inn.", seconds: 11, parts: [
      seenFrom([180, 100, 1.02], [150, 104, 1.2], [backdrop("mary_holds_baby_jesus")]),
      together([seenFrom([176, 104, 1.04], [180, 124, 1.3], [backdrop("stable_night"), ...byTheManger()])], { at: shows(46, 53) }),
    ] },
    { from: 8, words: "That night, shepherds are in the fields nearby, watching over their sheep.", seconds: 11, parts: [seenFrom([200, 100, 1], [172, 112, 1.2], [
      ...night(), town(236, 76, 92), put("shepherd_old", 226, 176, 92, { ...LEFT, loop: "breathe", wait: 1 }), put("shepherd_blue", 146, 158, 78, { ...LEFT, loop: "breathe", wait: 2 }), ...flock([284, 170, 38], [322, 180, 46, true], [44, 172, 40], [268, 184, 46, true]), ...fire(156, 184, 42), someone("shepherd_red", 92, { size: 104, y: 192 }), ...flock([34, 197, 52], [208, 198, 50]),
    ])] },
    { from: 9, words: "An angel comes in bright light, and the shepherds are afraid. “Do not be afraid!” he says. A Savior has been born.", seconds: 12, parts: [seenFrom([206, 90, 1.1], [180, 100, 1], [backdrop("shepherds_hear_angel")])] },
    { from: 13, words: "Many angels praise God: “Glory to God in the highest, and on earth peace to men on whom His favor rests!”", seconds: 12, parts: heavenlyHost() },
    { from: 15, words: "“Let us go to Bethlehem,” the shepherds say. They hurry off to find the baby.", seconds: HURRY, parts: hurry() },
    { from: 16, words: "They find Mary and Joseph, and the baby lying in the manger, just as the angel told them.", seconds: 11, parts: [seenFrom([180, 100, 1], [178, 118, 1.2], [
      backdrop("stable_night"), ...byTheManger(), ...comes(11, [["shepherd_old", -60, 86, { long: 3.6, size: 100, low: -14 }], ["shepherd_blue", -110, 44, { long: 4, size: 98, low: 2 }], ["shepherd_red", 410, 276, { ...LEFT, long: 3.4, size: 104, low: 2 }]]),
    ])] },
    { from: 17, words: "The shepherds tell people about Jesus, and everyone is amazed. Then they go back to their sheep, praising God.", seconds: 11, parts: [seenFrom([180, 100, 1], [184, 108, 1.14], [
      backdrop("village_road"), someone("young_woman_joyful_blue", 312, { size: 92, y: 176, ...LEFT }), someone("young_woman_joyful_gold", 226, { size: 94, y: 180, ...LEFT }), someone("old_man_joyful", 276, { size: 106, y: 195, ...LEFT }), ...comes(11, [["shepherd_blue", -60, 104, { long: 4, size: 88, low: -22 }], ["shepherd_old", -110, 62, { long: 4, size: 96, low: -8 }], ["shepherd_red", -30, 146, { long: 4, size: 106 }]]),
    ])] },
    { from: 22, words: "Mary and Joseph bring Jesus to the temple. Simeon has waited a long time to see Him. He and Anna thank God.", seconds: 11, parts: [seenFrom([90, 100, 1.4], [206, 100, 1.14], [backdrop("simeon_anna_baby")])] },
    { from: 39, words: "They go home to Nazareth. Jesus grows strong and wise, and God’s grace is on Him.", seconds: 10, parts: [seenFrom([180, 100, 1], [150, 100, 1.16], [backdrop("joseph_carpentry")])] },
    { from: 41, words: "When Jesus is twelve, they go to Jerusalem for the Passover. On the way home, Mary and Joseph can’t find Him!", seconds: 11, parts: [
      backdrop("desert_palm_road"), paint(crowd(180, 150, 340, "calm")), ...changes("mary", "mary_sad", 146, 34, { size: 104 }), ...changes("joseph", "joseph_sad", 214, 34, { size: 108 }), someone("man_blue", 296, { size: 92 }), someone("old_woman_standing", 62, { size: 94 }),
    ] },
    { from: 45, words: "They hurry back to Jerusalem and look for Him.", seconds: 11, parts: [
      backdrop("ancient_city_street"), ...comes(11, [["joseph_sad", -30, 214, { long: 6, size: 108 }], ["mary_sad", -90, 146, { long: 6, size: 104 }]]),
    ] },
    { from: 46, words: "After three days, they find Him in the temple with the teachers. Everyone is amazed at how much He understands.", seconds: 11, parts: [backdrop("boy_jesus_temple")] },
    { from: 48, words: "“Did you not know that I had to be in My Father’s house?” Jesus asks. Then He goes home with them and obeys them.", seconds: 11, parts: [
      backdrop("temple_courtyard"), someone("mary", 120, { size: 106 }), put("jesus_boy", 184, 192, 84, { loop: "breathe" }), someone("joseph", 250, { size: 110, flip: true }),
    ] },
  ], 2);
