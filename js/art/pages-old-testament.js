// The kids' picture books for the Old Testament. Tools: js/art/picture-book.js and scenery.js.
// Each page follows its passage, in order. God is never drawn as a person.
import { paint, pictureBook, put, someone } from "./picture-book.js";
import {
  DESERT, EVENING, STORMY, altar, beam, cave, cityWall, flames, grain, hills, room, shadow, sky, tent, water,
} from "./scenery.js";

// Moves used often: coming in from a side, going out, appearing, fading away.
const from = (dx, by = 45) => ({ "0": [dx], [`${by}-100`]: [0] });
const goes = (dx, start = 0) => ({ [`0-${start}`]: [0], "100": [dx] });
const shows = (start, end) => ({ [`0-${start}`]: [0, 0, 0], [`${end}-100`]: [0, 0, 1] });
const air = { shade: false };
const SEA = ["#d9bd85", "#c9b27c", "#ecd3a0"]; // sandy shore

// Six days of making (Genesis 1): light, sky, land and plants, sun, moon and stars, fish and birds,
// then the animals. "Very good" (1:31).
const creation = () =>
  pictureBook("making", "Light shines over dark waters. Then come the sky, the land and the trees, the sun, moon and stars, the fish and the birds, and all the animals.", [
    { seconds: 7, parts: [
      paint(sky("night")), paint(water(120, "#24365f", "#4a66a0"), { loop: "drift" }),
      paint(shadow(0.75), { at: { "0-15": [0, 0, 1], "60-100": [0, 0, 0] } }),
      paint(beam(180, 330), { at: shows(20, 65) }),
    ] },
    { seconds: 8, parts: [
      paint(sky("day")), paint(hills(116)),
      put("white_cloud", 80, 66, 76, { ...air, loop: "drift" }), put("white_cloud", 280, 56, 60, { ...air, loop: "drift", wait: 6 }),
      put("fruit_tree", 90, 176, 112, { loop: "sway", at: { "0-8": [0, 0, 0, 0.2], "40-100": [0, 0, 1, 1] } }),
      put("palm_tree", 270, 172, 116, { loop: "sway", wait: 2, at: { "0-20": [0, 0, 0, 0.2], "55-100": [0, 0, 1, 1] } }),
      put("wildflowers", 184, 192, 64, { loop: "sway", at: { "0-35": [0, 0, 0, 0.2], "70-100": [0, 0, 1, 1] } }),
    ] },
    { seconds: 8, parts: [
      paint(sky("day")), paint(sky("night"), { at: shows(45, 65) }), paint(hills(140)),
      put("sun", 110, 104, 92, { ...air, loop: "twinkle", at: { "0": [0, 60], "30": [0, 0], "45": [0, 0, 1], "60-100": [-40, 30, 0] } }),
      put("full_moon", 262, 88, 66, { ...air, at: { "0-45": [0, 40, 0], "68-100": [0, 0, 1] } }),
      put("stars", 110, 84, 74, { ...air, loop: "twinkle", at: shows(58, 74) }), put("stars", 190, 60, 48, { ...air, loop: "twinkle", wait: 1.4, at: shows(64, 80) }),
    ] },
    { seconds: 9, parts: [
      paint(sky("day")), paint(water(104), { loop: "drift" }),
      put("whale", 104, 190, 92, { ...air, loop: "float", at: { "0": [-120, 10], "60-100": [0, 0] } }),
      put("fish", 226, 172, 46, { ...air, loop: "float", wait: 1, flip: true, at: from(160, 60) }), put("fish", 290, 194, 40, { ...air, loop: "float", wait: 2.3, flip: true, at: from(160, 70) }),
      put("dove", 250, 72, 56, { ...air, loop: "float", at: from(-200, 70) }), put("sparrow", 90, 66, 42, { ...air, loop: "float", wait: 1.5, at: from(-130, 60) }),
    ] },
    { seconds: 12, parts: [
      paint(sky("day")), paint(hills(108)),
      put("sun", 318, 62, 56, { ...air, loop: "twinkle" }), put("fruit_tree", 44, 162, 112, { loop: "sway" }),
      put("camel", 128, 164, 82, { loop: "breathe", at: from(-190, 40) }), put("horse", 214, 160, 76, { loop: "breathe", wait: 1, at: from(220, 45) }), put("cow", 300, 172, 78, { loop: "breathe", wait: 3, at: from(130, 40) }),
      put("lamb", 96, 196, 56, { loop: "breathe", wait: 2, at: from(-140, 55) }), put("fox", 164, 197, 52, { loop: "breathe", wait: 4, at: from(-200, 62) }), put("goat", 228, 197, 60, { loop: "breathe", wait: 5, at: from(180, 60) }), put("sparrow", 288, 197, 30, { loop: "breathe" }),
    ] },
  ]);

// Noah builds (6:14-22). His family brings food aboard, and all eight go in (6:21, 7:7); the animals
// go in two by two (7:8-9). Rain and flood (7:11-18). The dove and the olive leaf (8:11). They come
// out (8:18-19), and God sets His bow in the cloud (9:13).
const pair = (name, i, size) => [0, 1].map((n) =>
  put(name, 214, 190 + n * 4, size, { loop: "walk", wait: i + n * 0.3, at: { "0": [-260 - i * 62 - n * 34], [`${48 + i * 9}`]: [n * -20, 0, 1], [`${54 + i * 9}-100`]: [30, -8, 0, 0.7] } }));
const noah = () =>
  pictureBook("ark", "Noah builds a great ark. His family loads food, and the animals come two by two. Rain clouds roll in and the ark floats on the flood, safe. A dove brings an olive leaf. Then Noah, his family and the animals come out under a rainbow.", [
    { seconds: 8, parts: [
      paint(sky("day")), paint(hills(112)),
      put("white_cloud", 70, 58, 62, { ...air, loop: "drift" }), put("tree_grove", 40, 158, 92, { loop: "sway" }),
      put("noahs_ark", 230, 184, 178),
      someone("noah", 98, { size: 112 }),
    ] },
    { seconds: 10, parts: [
      paint(sky("day")), paint(hills(112)), put("sun", 40, 62, 56, { ...air, loop: "twinkle" }),
      put("noahs_ark", 250, 172, 172), paint(`<path d="M190 60 L 206 44 M300 58 L 322 40" stroke="#fff7cf" stroke-width="5" stroke-linecap="round"/>`, { loop: "twinkle" }),
      someone("noah", 40, { y: 176, size: 92 }), someone("man_green", 104, { y: 174, size: 88, at: from(-150, 50) }), someone("man_blue", 158, { y: 176, size: 88, at: from(-190, 60) }), someone("youth_rust", 330, { y: 178, size: 84, flip: true, at: from(110, 50) }),
      someone("sarah", 60, { size: 84, at: from(-120, 40) }), someone("rebekah", 142, { size: 84, at: from(-190, 50) }), someone("ruth", 226, { size: 84, at: from(210, 50) }), someone("leah", 304, { size: 84, flip: true, at: from(130, 40) }),
    ] },
    { seconds: 15, parts: [
      paint(sky("storm"), {}), paint(sky("day"), { at: { "0": [0, 0, 1], "80-100": [0, 0, 0] } }), paint(hills(112)),
      put("rain_cloud", 96, 84, 92, { ...air, loop: "drift", at: { "0": [-160, 0, 0], "40-100": [0, 0, 1] } }),
      put("noahs_ark", 240, 180, 178),
      ...pair("camel", 0, 72), ...pair("horse", 1, 68), ...pair("goat", 2, 58), ...pair("cow", 3, 66), ...pair("lamb", 4, 46),
      put("rain_cloud", 300, 74, 84, { ...air, loop: "drift", wait: 5, at: { "0": [160, 0, 0], "55-100": [0, 0, 1] } }),
      someone("noah", 326, { flip: true, size: 96 }),
    ] },
    { seconds: 11, parts: [
      paint(sky("storm")), paint(water(118, ...STORMY), { loop: "drift" }),
      put("ark", 180, 178, 150, { ...air, loop: "float" }),
      paint(water(160, ...STORMY), { loop: "drift", wait: 8 }),
      put("rain_cloud", 76, 88, 100, { ...air, loop: "drift" }), put("thunderstorm", 292, 86, 100, { ...air, loop: "drift", wait: 7 }), put("rain_cloud", 184, 62, 78, { ...air, loop: "drift", wait: 4 }),
      put("raindrops", 60, 146, 40, { ...air, loop: "float" }), put("raindrops", 314, 150, 40, { ...air, loop: "float", wait: 1.6 }),
    ] },
    { seconds: 9, parts: [
      paint(sky("dusk")), paint(water(130), { loop: "drift" }), put("ark", 118, 184, 150, { ...air, loop: "float" }), paint(water(172), { loop: "drift", wait: 8 }),
      put("dove_olive", 236, 96, 72, { ...air, flip: true, loop: "float", at: { "0": [150, -40], "75-100": [0, 0] } }),
    ] },
    { seconds: 14, parts: [
      paint(sky("day")), paint(hills(118)), put("rainbow", 180, 150, 188, { ...air, at: shows(15, 50) }),
      put("noahs_ark", 316, 156, 100), someone("noah", 180, { size: 100 }), someone("man_green", 122, { y: 178, size: 88 }), someone("youth_rust", 244, { y: 178, size: 84, flip: true }),
      put("camel", 48, 172, 82, { loop: "breathe", at: goes(-14, 40) }), put("lamb", 84, 198, 46, { loop: "breathe", wait: 2 }), put("fox", 280, 198, 48, { loop: "breathe", wait: 3 }), put("dove", 70, 70, 44, { ...air, loop: "float" }),
    ] },
  ]);

// God shows Abram the stars: so many will his children be (15:5).
const stars = () =>
  pictureBook("stars", "Abram stands outside his tent at night and looks up. The sky fills with more stars than anyone could count.", [
    { seconds: 7, parts: [paint(sky("dusk")), paint(hills(120, EVENING)), paint(tent(276, 174, 1.1)), someone("abraham_sad", 128)] },
    { seconds: 13, parts: [
      paint(sky("night")), put("crescent_moon", 318, 60, 46, air),
      ...[[60, 60, 60, 5], [180, 48, 52, 15], [250, 84, 56, 25], [96, 104, 40, 35], [30, 108, 40, 45], [214, 112, 34, 52]].map(([x, y, size, t], i) => put("stars", x, y, size, { ...air, loop: "twinkle", wait: i * 0.7, at: shows(t, t + 14) })),
      paint(hills(136, EVENING)), paint(tent(300, 180, 0.9)), someone("abraham", 150),
    ] },
  ]);

// Isaac is born to Abraham and Sarah in their old age; she says God has made her laugh (21:1-6).
const isaacBorn = () =>
  pictureBook("isaacborn", "Abraham and Sarah are very old. At last they hold their baby boy, Isaac, and they are full of joy.", [
    { seconds: 7, parts: [paint(sky("dusk")), paint(hills(118, EVENING)), paint(tent(282, 178, 1.15)), put("olive_tree", 40, 164, 96, { loop: "sway" }), someone("abraham_sad", 118), someone("sarah_sad", 196)] },
    { seconds: 13, parts: [
      paint(sky("dawn")), paint(hills(118)), paint(tent(180, 176, 1.9)), put("sun", 40, 66, 58, { ...air, loop: "twinkle" }),
      someone("abraham", 92, { size: 114 }), someone("sarah", 268, { flip: true, size: 122 }),
      put("baby_basket", 182, 198, 88, { loop: "sway", at: shows(4, 22) }), put("lamb", 332, 196, 44, { loop: "breathe" }),
    ] },
  ]);

// Abraham's servant prays by the well (24:11-14). Rebekah gives him a drink and waters all ten camels
// (24:18-20). She rides to meet Isaac in the field, and he loves her (24:63-67).
const rebekah = () =>
  pictureBook("rebekah", "Abraham's servant prays beside a well. Rebekah comes with her water jar, gives him a drink, and waters his camels too. Then she travels to meet Isaac in the field at evening.", [
    { seconds: 8, parts: [
      paint(sky("dusk")), paint(hills(116, DESERT)), put("palm_tree", 330, 160, 110, { loop: "sway" }),
      put("camel", 58, 168, 90, { loop: "breathe" }), put("camel", 118, 178, 86, { loop: "breathe", wait: 3 }), put("cistern", 262, 192, 84), someone("elder_red", 184, { asleep: true }),
    ] },
    { seconds: 11, parts: [
      paint(sky("dusk")), paint(hills(116, DESERT)), put("palm_tree", 330, 160, 110, { loop: "sway" }),
      put("cistern", 178, 178, 76), someone("elder_red", 96), someone("rebekah", 254, { flip: true, size: 124, at: from(150, 35) }),
      put("camel", 34, 196, 84, { loop: "breathe" }), put("water_pitcher", 152, 198, 38, { at: shows(45, 58) }),
    ] },
    { seconds: 11, parts: [
      paint(sky("dusk")), paint(hills(116)), paint(grain(150)), put("sun", 60, 104, 60, { ...air, loop: "twinkle" }),
      put("camel", 326, 180, 100, { loop: "breathe", at: from(120, 50) }), someone("man_blue", 116, { at: from(-60, 60) }), someone("rebekah", 236, { flip: true, size: 124, at: from(150, 60) }),
    ] },
  ]);

// Jacob's dream on his way: a stairway to heaven, with angels (28:11-15).
const ladder = () =>
  pictureBook("ladder", "Jacob walks alone and lies down with a stone for a pillow. He dreams of a stairway reaching up to heaven, with angels going up and down.", [
    { seconds: 8, parts: [paint(sky("dusk")), paint(hills(118, DESERT)), put("stones", 300, 180, 70), someone("jacob_sad", 160, { loop: "walk", at: { "0": [-190], "80-100": [20] } })] },
    { seconds: 14, parts: [
      paint(sky("night")), put("stars", 60, 70, 60, { ...air, loop: "twinkle" }), put("stars", 306, 62, 54, { ...air, loop: "twinkle", wait: 1.2 }), paint(hills(130, EVENING)),
      paint(beam(206, 150), { at: shows(10, 35) }),
      paint(`<path d="M150 176 L 196 0 M262 176 L 216 0 ${Array.from({ length: 9 }, (_, i) => `M${153 + i * 4.8} ${166 - i * 18} H ${259 - i * 4.8}`).join(" ")}" stroke="#ffe9a8" stroke-width="5" stroke-linecap="round" fill="none"/>`, { at: shows(12, 38) }),
      put("angel", 194, 104, 58, { ...air, loop: "float", at: { "0-20": [6, 60, 0], "40": [0, 40, 1], "100": [4, -20, 1] } }), put("angel", 222, 88, 48, { ...air, flip: true, loop: "float", wait: 2, at: { "0-25": [-4, -40, 0], "45": [0, -20, 1], "100": [0, 50, 1] } }),
      put("stones", 48, 192, 56), someone("jacob", 86, { asleep: true, size: 92, y: 192 }),
    ] },
  ]);

// Jacob bows, afraid of the brother he had wronged. Esau runs to meet him, and they weep (33:1-4).
const brothers = () =>
  pictureBook("brothers", "Jacob comes slowly toward his brother Esau, worried. Esau runs to meet him, and the two brothers hug.", [
    { seconds: 8, parts: [
      paint(sky("day")), paint(hills(112)), put("olive_tree", 326, 156, 100, { loop: "sway" }),
      someone("rachel_sad", 40, { size: 88 }), someone("leah_sad", 96, { size: 88 }), someone("jacob_sad", 172, { at: { "0": [-50], "60": [0], "75-100": [0, 0, 1, 1, 12] } }),
      someone("joshua", 316, { flip: true, y: 176, size: 74 }),
    ] },
    { seconds: 14, parts: [
      paint(sky("day")), paint(hills(112)), put("olive_tree", 326, 156, 100, { loop: "sway" }), put("sun", 60, 60, 54, { ...air, loop: "twinkle" }),
      someone("joshua", 206, { flip: true, size: 114, at: from(190, 30) }), someone("jacob", 152, { size: 112, asleep: true }),
      someone("rachel", 44, { size: 88 }), someone("leah", 94, { size: 88 }), put("lamb", 300, 194, 52, { loop: "breathe" }),
    ] },
  ]);

// Jacob gives Joseph a special coat (37:3). His brothers throw him in an empty pit (37:23-24), and
// he is taken to Egypt (37:28).
const joseph = () =>
  pictureBook("coat", "Jacob gives Joseph a beautiful coat. Joseph's brothers are jealous. They put him in an empty pit, and he is afraid. Then traders with camels take him far away to Egypt.", [
    { seconds: 8, parts: [paint(sky("day")), paint(hills(114)), paint(tent(300, 170, 1.1)), someone("elder_red", 100), someone("joseph_colorful_coat", 194, { size: 104 }), put("lamb", 270, 196, 48, { loop: "breathe" })] },
    { seconds: 10, parts: [
      paint(sky("day")), paint(hills(112, DESERT)), put("stones", 330, 160, 60),
      someone("samuel_boy_sad", 180, { ...air, y: 176, size: 88 }), put("cistern", 180, 198, 98),
      someone("youth_rust", 70, { flip: true, size: 98, at: goes(-26, 50) }), someone("man_green", 292, { size: 112, at: goes(26, 50) }), someone("man_blue", 340, { y: 178, size: 100, at: goes(26, 55) }),
    ] },
    { seconds: 12, parts: [
      paint(sky("dusk")), paint(hills(116, DESERT)), put("sun", 300, 92, 58, { ...air, loop: "twinkle" }), put("palm_tree", 330, 160, 90, { loop: "sway" }),
      put("camel", 246, 182, 106, { flip: true, loop: "walk", at: { "0": [-80], "100": [40] } }), someone("youth_rust", 176, { loop: "walk", size: 98, at: { "0": [-80], "100": [40] } }), someone("samuel_boy_sad", 110, { loop: "walk", size: 86, at: { "0": [-80], "100": [40] } }), put("camel", 38, 186, 100, { flip: true, loop: "walk", wait: 0.4, at: { "0": [-80], "100": [40] } }),
    ] },
  ]);

// A mother hides her baby in a basket among the reeds, and his sister watches (2:3-4). Pharaoh's
// daughter finds him crying and is sorry for him (2:5-6), and his own mother nurses him (2:8-9).
const babyMoses = () =>
  pictureBook("basket", "A mother sets her baby in a basket among the reeds, sad to let him go, while his sister watches. The king's daughter finds the baby. His own mother gets to care for him.", [
    { seconds: 9, parts: [
      paint(sky("day")), paint(hills(96)), paint(water(136), { loop: "drift" }),
      put("baby_moses", 226, 186, 72, { ...air, loop: "float" }), put("grass", 318, 196, 76, { loop: "sway" }), someone("leah_sad", 96, { size: 124 }), someone("rachel_sad", 306, { ...air, y: 158, size: 68, flip: true }), put("grass", 292, 168, 52, { loop: "sway", wait: 1 }),
    ] },
    { seconds: 9, parts: [
      paint(sky("day")), paint(hills(96)), paint(water(136), { loop: "drift" }), put("palm_tree", 330, 150, 104, { loop: "sway" }),
      put("baby_moses", 150, 192, 78, { ...air, loop: "float", at: from(-60, 60) }), someone("esther", 250, { flip: true, size: 116, at: from(130, 45) }), put("grass", 40, 196, 80, { loop: "sway" }),
    ] },
    { seconds: 11, parts: [
      paint(sky("day")), paint(hills(110)), put("palm_tree", 36, 160, 110, { loop: "sway" }), put("sun", 318, 60, 52, { ...air, loop: "twinkle" }),
      someone("esther", 100), someone("leah", 250, { flip: true, size: 126 }), put("baby_basket", 176, 197, 70, { loop: "sway" }), someone("rachel", 326, { size: 88, flip: true }),
    ] },
  ]);

// The bush burns and is not burned up; Moses takes off his sandals and hides his face (3:1-6).
const bush = () =>
  pictureBook("bush", "Moses cares for sheep in the desert. He sees a bush full of fire that does not burn up. He takes off his sandals, for the ground is holy, and he covers his face.", [
    { seconds: 8, parts: [
      paint(sky("day")), paint(hills(104, DESERT)), put("lamb", 60, 186, 58, { loop: "breathe" }), put("lamb", 112, 197, 54, { loop: "breathe", wait: 2 }), someone("elder_red", 190),
      put("olive_tree", 312, 168, 76, air), paint(flames(312, 164, 0.8), { loop: "flicker" }),
    ] },
    { seconds: 13, parts: [
      paint(sky("dusk")), paint(hills(104, DESERT)), paint(beam(262, 170)),
      put("olive_tree", 262, 180, 116), paint(flames(238, 158, 0.8), { loop: "flicker" }), paint(flames(286, 160, 0.8), { loop: "flicker", wait: 1 }), paint(flames(262, 140, 0.9), { loop: "flicker", wait: 2 }),
      someone("elder_red_sad", 112, { at: { "0-40": [0], "60-100": [0, 0, 1, 1, 7] }, asleep: true }), put("sandals", 176, 197, 34, { at: shows(25, 40) }), put("lamb", 32, 194, 50, { loop: "breathe" }),
    ] },
  ]);

// Trapped at the sea and afraid (14:9-12), Moses stretches out his hand and the water stands like a
// wall on each side (14:21-22). In the morning they are safe on the far shore (14:29-30).
const seaWall = (side) => `<path d="${side < 0 ? "M-200 0 H 84 C 104 20, 70 44, 96 70 S 66 126, 92 156 L 70 200 H -200 Z" : "M560 0 H 276 C 256 20, 290 44, 264 70 S 294 126, 268 156 L 290 200 H 560 Z"}" fill="#5fa6c8" stroke="#fff" stroke-width="3" stroke-opacity=".8"/>${[30, 66, 104, 144].map((y) => `<path d="${side < 0 ? `M6 ${y} q 16 -9 32 0 q 14 8 28 0` : `M294 ${y} q 16 -9 32 0 q 14 8 28 0`}" fill="none" stroke="#b5dcea" stroke-width="3" stroke-linecap="round"/>`).join("")}`;
const sea = () =>
  pictureBook("redsea", "God's people are afraid. The sea is in front of them and chariots are behind. Moses lifts his staff, and the sea opens like two walls of water. Everyone walks through on dry ground and is safe.", [
    { seconds: 9, parts: [
      paint(sky("dusk")), paint(hills(104, SEA)), paint(`<g transform="translate(262 0)">${water(128)}</g>`),
      put("chariot", 42, 150, 50, { flip: false, at: from(-60, 80) }), put("horse", 84, 150, 40, { loop: "walk", at: from(-60, 80) }),
      someone("man_green_sad", 120, { size: 94 }), someone("elder_red_sad", 228, { size: 106 }), someone("ruth_sad", 60, { size: 94 }), someone("rachel_sad", 172, { size: 92 }),
    ] },
    { seconds: 15, parts: [
      paint(sky("dawn")), paint(`<rect y="96" width="360" height="104" fill="#dcc18d"/>`),
      paint(seaWall(-1), { at: { "0-12": [92], "45-100": [0] } }), paint(seaWall(1), { at: { "0-12": [-92], "45-100": [0] } }),
      someone("man_green", 160, { loop: "walk", size: 82, at: { "0-40": [0, 60, 0], "50": [0, 30, 1], "100": [6, -30, 1, 0.75] } }), someone("youth_rust", 206, { loop: "walk", size: 78, at: { "0-48": [0, 60, 0], "58": [0, 30, 1], "100": [-6, -24, 1, 0.78] } }), put("lamb", 184, 196, 40, { loop: "walk", at: { "0-56": [0, 40, 0], "64": [0, 20, 1], "100": [0, -10, 1, 0.85] } }),
      someone("elder_red", 70, { y: 197, size: 116 }),
    ] },
    { seconds: 9, parts: [
      paint(sky("dawn")), put("sun", 180, 92, 74, { ...air, loop: "twinkle" }), paint(water(92), { loop: "drift" }), paint(hills(118, SEA)),
      someone("elder_red", 180, { size: 112 }), someone("man_green", 104, { size: 96 }), someone("youth_rust", 254, { size: 92, flip: true }), someone("ruth", 46, { size: 100 }), someone("leah", 316, { size: 100, flip: true }),
    ] },
  ]);

// Miriam takes her tambourine, and all the women dance and sing to the Lord (15:20-21).
const miriam = () =>
  pictureBook("miriam", "Safe beside the sea, Miriam plays her tambourine. The women dance and sing to thank God.", [
    { seconds: 16, parts: [
      paint(sky("dawn")), put("sun", 300, 82, 70, { ...air, loop: "twinkle" }), paint(water(96), { loop: "drift" }), paint(hills(122, SEA)), put("palm_tree", 28, 168, 112, { loop: "sway" }),
      someone("elder_red", 316, { y: 180, size: 88, flip: true }),
      someone("leah", 78, { loop: "sway", size: 108, at: { "0": [-20], "50": [12], "100": [-20] } }), someone("rebekah", 262, { loop: "sway", flip: true, size: 108, at: { "0": [16], "50": [-14], "100": [16] } }),
      someone("miriam", 172, { size: 136, loop: "sway" }),
    ] },
  ]);

// The priests carry the ark of the covenant into the full river, and the water stops (3:14-17).
const jordan = () =>
  pictureBook("jordan", "The Jordan River is full to its banks. Priests step in carrying the ark of the covenant, the water stops, and all the people walk across on dry ground.", [
    { seconds: 8, parts: [
      paint(sky("day")), paint(hills(96)), paint(water(142), { loop: "drift" }), put("palm_tree", 330, 142, 96, { loop: "sway" }),
      someone("man_blue", 66, { y: 164, size: 90, at: from(-120, 70) }), someone("elder_red", 206, { y: 164, size: 90, at: from(-120, 70) }), put("ark_of_the_covenant", 136, 158, 76, { ...air, at: from(-120, 70) }), someone("joshua", 276, { y: 160, size: 88 }),
    ] },
    { seconds: 14, parts: [
      paint(sky("day")), paint(hills(96, SEA)), paint(`<path d="M250 200 C 240 170, 262 120, 250 92 C 280 70, 330 74, 420 84 V 200 Z" fill="#5fa6c8" stroke="#fff" stroke-width="3"/><path d="M274 110 q 14 -8 28 0 M280 140 q 14 -8 28 0 M270 172 q 14 -8 28 0" stroke="#b5dcea" stroke-width="3" fill="none"/>`, { at: { "0": [-120], "35-100": [0] } }),
      someone("man_blue", 116, { y: 150, size: 76 }), someone("elder_red", 226, { y: 150, size: 76 }), put("ark_of_the_covenant", 172, 146, 64, air),
      someone("joshua", 60, { size: 96, loop: "walk", at: { "30": [-90], "70-100": [0] } }), someone("youth_rust", 128, { size: 84, loop: "walk", at: { "30": [-170], "80-100": [0] } }), someone("ruth", 196, { size: 88, at: { "30": [-250], "88-100": [0] } }), put("lamb", 244, 197, 42, { loop: "walk", at: { "30": [-290], "92-100": [0] } }),
    ] },
  ]);

// Around Jericho once a day, and seven times on the seventh; a shout, and the wall falls (6:12-20).
const walls = () =>
  pictureBook("jericho", "Joshua and the people march around the strong walls of Jericho with the ark of the covenant. On the seventh day they shout, and the walls fall down.", [
    { seconds: 11, parts: [
      paint(sky("day")), paint(hills(112)), paint(cityWall(180, 154, 210, 92)),
      someone("joshua", 250, { loop: "walk", size: 86, y: 194, at: { "0": [-170], "100": [70] } }), someone("man_blue", 180, { loop: "walk", size: 78, y: 194, at: { "0": [-170], "100": [70] } }), put("ark_of_the_covenant", 126, 188, 58, { ...air, loop: "walk", at: { "0": [-170], "100": [70] } }), someone("elder_red", 72, { loop: "walk", size: 78, y: 194, at: { "0": [-170], "100": [70] } }),
    ] },
    { seconds: 12, parts: [
      paint(sky("dawn")), paint(hills(112)),
      ...[[110, -14, -34], [180, 6, 20], [250, 16, 36]].map(([x, dx, turn], i) => paint(cityWall(x, 154, 70, 92, i === 1), { at: { [`0-${24 + i * 5}`]: [0], [`${46 + i * 5}-100`]: [dx, 74, 0, 0.9, turn / 4] } })),
      put("stones", 110, 166, 74, { at: shows(40, 52) }), put("rocky_ground", 186, 172, 88, { at: shows(44, 56) }), put("stones", 256, 166, 76, { flip: true, at: shows(48, 60) }),
      someone("joshua", 62, { y: 196, size: 106 }), someone("youth_rust", 134, { y: 198, size: 88 }), someone("man_green", 300, { y: 197, size: 98, flip: true }),
    ] },
  ]);

// Ruth will not leave Naomi (1:16-17). She gathers grain, and Boaz is kind (2:8-16). A baby is born,
// and Naomi holds him (4:13-16).
const ruth = () =>
  pictureBook("ruth", "Naomi is sad and far from home, and Ruth stays with her. Ruth gathers grain, and Boaz is kind to her. Later Ruth and Boaz have a baby, and Naomi holds him close.", [
    { seconds: 9, parts: [paint(sky("dusk")), paint(hills(112, DESERT)), put("stones", 40, 176, 60), someone("naomi_sad", 210, { size: 124 }), someone("ruth_sad", 128, { size: 122 })] },
    { seconds: 9, parts: [paint(sky("day")), paint(hills(108)), put("sun", 50, 60, 54, { ...air, loop: "twinkle" }), paint(grain(146), { loop: "sway" }), someone("man_green", 262, { flip: true, y: 184, size: 112 }), someone("ruth", 118, { size: 126 }), paint(grain(182))] },
    { seconds: 12, parts: [paint(room(undefined, undefined, [60, 78])), someone("man_green", 296, { flip: true, size: 116 }), someone("ruth", 226, { flip: true, size: 120 }), someone("naomi", 96, { size: 130 }), put("baby_basket", 160, 200, 74, { loop: "sway" })] },
  ]);

// Hannah weeps and prays for a child (1:10-13), and Eli blesses her (1:17). Samuel is born (1:20).
const hannah = () =>
  pictureBook("hannah", "Hannah is very sad. She prays to God for a child, and Eli the priest tells her to go in peace. Then God gives her a baby boy, Samuel.", [
    { seconds: 11, parts: [paint(room(["#d8c3a0", "#b99a70"], "#8d6b47")), put("oil_lamp", 312, 150, 38, { ...air, loop: "twinkle" }), someone("hannah_sad", 206, { size: 138 }), someone("elder_red", 88, { size: 104, at: from(-120, 60) })] },
    { seconds: 11, parts: [paint(room(undefined, undefined, [286, 78])), someone("hannah", 146, { size: 138 }), put("baby_basket", 234, 200, 82, { loop: "sway", at: shows(3, 18) })] },
  ]);

// Samuel hears his name in the night and runs to Eli three times (3:3-8). Then he answers the Lord,
// ready to listen (3:10).
const samuel = () =>
  pictureBook("samuel", "In the night, young Samuel hears someone call his name. He runs to Eli, but Eli did not call. It is God who calls, and Samuel listens.", [
    { seconds: 7, parts: [paint(room(["#4b5478", "#3a4163"], "#5a4a48")), put("oil_lamp", 300, 160, 48, { ...air, loop: "twinkle" }), someone("samuel_boy", 160, { asleep: true }), put("blanket", 160, 200, 64)] },
    { seconds: 8, parts: [paint(room(["#4b5478", "#3a4163"], "#5a4a48")), put("oil_lamp", 40, 160, 44, { ...air, loop: "twinkle" }), someone("elder_red", 266, { flip: true }), someone("samuel_boy", 150, { loop: "walk", size: 92, at: from(-190, 60) })] },
    { seconds: 11, parts: [paint(room(["#4b5478", "#3a4163"], "#5a4a48")), paint(beam(180, 190), { at: shows(10, 45) }), put("oil_lamp", 300, 160, 48, { ...air, loop: "twinkle" }), someone("samuel_boy", 180, { size: 114 })] },
  ]);

// David, the youngest, keeps the sheep (16:11). Samuel anoints him with oil (16:13). Later he plays
// for King Saul, who feels better (16:23).
const anointing = () =>
  pictureBook("anointing", "Young David cares for the sheep. Samuel pours oil on him, for God has chosen him. Later David plays his harp for troubled King Saul, and the king is calmed.", [
    { seconds: 8, parts: [paint(sky("day")), paint(hills(108)), put("tree_grove", 316, 150, 96, { loop: "sway" }), someone("david", 180, { size: 112 }), put("lamb", 92, 188, 64, { loop: "breathe" }), put("lamb", 262, 196, 58, { flip: true, loop: "breathe", wait: 2 }), put("lamb", 36, 168, 44, { loop: "breathe", wait: 3 })] },
    { seconds: 9, parts: [paint(sky("day")), paint(hills(108)), paint(beam(214, 120), { at: shows(25, 55) }), someone("man_blue", 42, { y: 172, size: 84 }), someone("man_green", 320, { y: 172, size: 84, flip: true }), someone("elder_red", 128, { size: 114 }), someone("david", 214, { size: 104 })] },
    { seconds: 10, parts: [paint(room(["#c9b3d2", "#a58fb0"], "#7d6457")), someone("king_red_sad", 256, { flip: true, size: 118, at: { "0-55": [0, 0, 1], "70-100": [0, 0, 0] } }), someone("king_red", 256, { flip: true, size: 118, asleep: true, at: shows(55, 70) }), someone("david", 112, { size: 106 })] },
  ]);

// Solomon asks God, in a dream, for a heart that knows right from wrong (3:5-9), and wakes (3:15).
const solomon = () =>
  pictureBook("solomon", "Young King Solomon dreams at night. He asks God for wisdom to care for the people well. God is pleased.", [
    { seconds: 12, parts: [paint(room(["#3f4a75", "#303a60"], "#54464a", [70, 78], true)), paint(beam(200, 190), { at: shows(20, 60) }), someone("solomon", 200, { asleep: true, size: 122 }), put("oil_lamp", 318, 176, 44, { loop: "twinkle" })] },
    { seconds: 10, parts: [paint(room(undefined, undefined, [70, 78])), someone("solomon", 190, { size: 122 }), someone("man_green", 296, { flip: true, size: 98 }), put("scroll_open", 118, 196, 44)] },
  ]);

// Elijah repairs the Lord's altar and pours on water; fire falls from heaven (18:30-39).
const elijah = () =>
  pictureBook("elijah", "Elijah builds God's altar of stones and pours water all over it. He prays, and fire comes down from heaven. The people see that the Lord is God.", [
    { seconds: 9, parts: [paint(sky("day")), paint(hills(106)), paint(altar(226, 186, 1.25)), put("water_pitcher", 262, 124, 46, { ...air, at: { "0-20": [40, -30, 0], "40": [0, -10, 1], "60-100": [-8, -10, 1, 1, -50] } }), someone("elijah", 116, { size: 114 })] },
    { seconds: 14, parts: [
      paint(sky("dusk")), paint(hills(106)), paint(beam(206, 90, "#ffd98a"), { at: shows(18, 30) }), paint(altar(206, 178, 1.25)),
      paint(flames(206, 130, 1.25), { loop: "flicker", at: { "0-18": [0, -190, 0], "34-100": [0, 0, 1] } }), someone("elijah", 100, { size: 110 }),
      someone("man_green", 296, { size: 90, flip: true, at: { "0-40": [0], "60-100": [0, 4, 1, 1, -14] } }), someone("man_blue", 342, { size: 86, flip: true, y: 180, at: { "0-45": [0], "64-100": [0, 4, 1, 1, -12] } }),
    ] },
  ]);

// Mordecai, outside the palace, and Esther, inside, send word to each other (4:8-16). She goes to the king, and he holds out the scepter
// (5:1-2). Her people are saved, with gladness and joy (8:16-17).
const esther = () =>
  pictureBook("esther", "Queen Esther, inside the palace, and Mordecai, outside, are worried for their people. Esther is brave and goes to the king, and he welcomes her. Her people are safe, and they are glad.", [
    { seconds: 8, parts: [paint(room(["#d6c2d8", "#b7a0bd"], "#8f7364")), paint(`<g transform="translate(-186 0)">${sky("day")}${hills(112)}</g><path d="M166 200 V 0 h18 V 200 Z" fill="#d8bb86" stroke="#5b3a1e" stroke-width="2"/>`), someone("esther_sad", 268, { size: 116 }), someone("man_green_sad", 88, { size: 110 })] },
    { seconds: 10, parts: [paint(room(["#e8cf9a", "#c9a263"], "#8d5c4a")), paint(`<path d="M242 188 V 70 H 336 V 188" fill="#a8463e" stroke="#5b3a1e" stroke-width="2"/><path d="M236 72 h106" stroke="#e8b84a" stroke-width="8" stroke-linecap="round"/>`), someone("king_red", 290, { flip: true, size: 118 }), paint(`<path d="M250 146 L 206 128" stroke="#e8b84a" stroke-width="5" stroke-linecap="round"/><circle cx="204" cy="127" r="6" fill="#ffd96a" stroke="#5b3a1e" stroke-width="1.6"/>`, { at: shows(45, 60) }), someone("esther_sad", 118, { size: 112, at: { "0": [-120, 0, 1], "50": [0, 0, 1], "62-100": [0, 0, 0] } }), someone("esther", 118, { size: 112, at: shows(50, 62) })] },
    { seconds: 10, parts: [paint(sky("day")), put("jerusalem_dusty_street", 180, 276, 340, { ...air, wide: true }), someone("esther", 180, { size: 114 }), someone("man_green", 102, { size: 104 }), someone("youth_rust", 258, { size: 94, flip: true }), someone("ruth", 324, { size: 104, flip: true })] },
  ]);

// Jonah sails the other way; a storm (1:3-4). A great fish swallows him, and he prays (1:17-2:1). On
// dry land (2:10) he goes to Nineveh, and the people turn from doing wrong (3:3-10).
const jonah = () =>
  pictureBook("jonah", "Jonah runs away from God on a ship, and a storm comes. A great fish swallows him, and inside it he prays. God brings him back to land, and Jonah tells the city of Nineveh to turn back to God. They listen.", [
    { seconds: 9, parts: [
      paint(sky("storm")), put("rain_cloud", 80, 82, 92, { ...air, loop: "drift" }), put("thunderstorm", 296, 84, 92, { ...air, loop: "drift", wait: 6 }), paint(water(130, ...STORMY), { loop: "drift" }),
      put("jonah", 150, 158, 86, { ...air, loop: "float" }), put("man_blue_sad", 214, 158, 80, { ...air, loop: "float" }), paint(SHIP, { loop: "float" }), paint(water(172, ...STORMY), { loop: "drift", wait: 8 }),
    ] },
    { seconds: 11, parts: [
      paint(`<rect width="360" height="200" fill="#2f6f93"/><path d="M60 0 L 20 200 M150 0 L 130 200 M250 0 L 262 200" stroke="#8fc6dd" stroke-width="20" opacity=".16"/>`),
      put("whale", 200, 192, 190, { ...air, loop: "float" }), paint(`<ellipse cx="216" cy="140" rx="34" ry="33" fill="#ffe9b4" opacity=".92" stroke="#fff7dd" stroke-width="3"/>`, { loop: "float", at: shows(25, 45) }), put("jonah", 216, 168, 56, { ...air, loop: "float", asleep: true, at: shows(28, 48) }),
      put("fish", 44, 90, 36, { ...air, loop: "float", wait: 2 }), put("fish", 330, 186, 32, { ...air, flip: true, loop: "float", wait: 1 }),
    ] },
    { seconds: 8, parts: [paint(sky("dawn")), paint(water(104), { loop: "drift" }), put("whale", 270, 158, 100, { ...air, flip: true, loop: "float", at: goes(80, 40) }), paint(hills(134, SEA)), put("sun", 60, 74, 60, { ...air, loop: "twinkle" }), someone("jonah", 124, { size: 110 })] },
    { seconds: 11, parts: [paint(sky("day")), paint(hills(112)), paint(cityWall(250, 158, 220, 100)), someone("jonah", 82, { size: 114 }), someone("king_red_sad", 196, { size: 100 }), someone("man_green_sad", 260, { size: 92, flip: true }), someone("ruth_sad", 322, { size: 100, flip: true })] },
  ]);
const SHIP = `<path d="M84 128 C 92 168, 130 178, 182 178 C 236 178, 270 166, 284 122 C 262 138, 226 142, 182 142 C 138 142, 104 140, 84 128 Z" fill="#a86d3c" stroke="#5b3a1e" stroke-width="2.4" stroke-linejoin="round"/><path d="M92 146 C 130 160, 236 160, 276 142" fill="none" stroke="#6f4424" stroke-width="2"/>`;


// Daniel prays at his window three times a day (6:10). He is put in the lions' den (6:16). The lions
// are fierce, and creep toward him; then God shuts their mouths, and they come no closer (6:22). At
// first light the king runs to the den, and Daniel is safe (6:19-23).
const creep = (dx, dy) => ({ "0-8": [0, 0], "44": [dx, dy], "56-100": [dx * 0.55, dy * 0.55] });
const lions = () =>
  pictureBook("den", "Daniel prays by his open window. In the dark den, fierce lions creep toward him, and he prays with a worried face. A light shines down, and the lions stop and come no closer. In the morning the king hurries over, and Daniel is safe.", [
    { seconds: 8, parts: [
      paint(room(undefined, undefined, [256, 78])),
      put("oil_lamp", 60, 172, 40, { loop: "twinkle" }),
      put("daniel", 176, 188, 118, { loop: "breathe" }),
      put("scroll_open", 316, 184, 44),
    ] },
    { seconds: 20, parts: [
      paint(cave("#53618c")),
      paint(`<rect width="360" height="200" fill="#1c1a33" opacity=".45"/>`, { at: { "0-46": [0, 0, 1], "60-100": [0, 0, 0.25] } }),
      put("lion_fierce", 96, 150, 78, { loop: "breathe", wait: 2, at: creep(12, 2) }),
      put("lion_fierce", 266, 149, 76, { flip: true, loop: "breathe", wait: 4.4, at: creep(-12, 2) }),
      paint(beam(180, 170), { at: { "0-46": [0, 0, 0], "60-100": [0, 0, 1] } }),
      put("daniel_worried", 180, 178, 104, { loop: "breathe", wait: 1 }),
      put("lion_fierce", 50, 199, 100, { loop: "breathe", wait: 5.6, at: creep(30, 0) }),
      put("lion_fierce", 312, 199, 98, { flip: true, loop: "breathe", wait: 3.1, at: creep(-28, 0) }),
    ] },
    { seconds: 12, parts: [
      paint(sky("dawn") + hills(112)),
      put("sun", 60, 100, 74, { shade: false, loop: "twinkle", at: { "0": [0, 40], "60-100": [0, 0] } }),
      put("olive_tree", 330, 160, 96, { loop: "sway" }),
      put("stones", 258, 178, 60),
      put("daniel", 206, 186, 110, { loop: "breathe", wait: 1 }),
      put("solomon", 116, 188, 116, { loop: "walk", at: { "0": [-150], "45-100": [0] } }),
    ] },
  ], 1);

export const OLD_TESTAMENT_PAGES = {
  creation: { caption: "God made everything, and it was very good", draw: creation },
  ark: { caption: "God keeps Noah and his family safe", draw: noah },
  stars: { caption: "God promises Abram a family as many as the stars", draw: stars },
  isaacborn: { caption: "God keeps His promise, and Isaac is born", draw: isaacBorn },
  rebekah: { caption: "God leads the way to Rebekah", draw: rebekah },
  ladder: { caption: "God promises to be with Jacob wherever he goes", draw: ladder },
  brothers: { caption: "Jacob and Esau hug again", draw: brothers },
  joseph: { caption: "Joseph is taken far from home", draw: joseph },
  basket: { caption: "Baby Moses is kept safe", draw: babyMoses },
  bush: { caption: "God speaks to Moses from the burning bush", draw: bush },
  sea: { caption: "God opens a way through the sea", draw: sea },
  miriam: { caption: "Miriam and the women sing to the Lord", draw: miriam },
  jordan: { caption: "God’s people cross the Jordan on dry ground", draw: jordan },
  walls: { caption: "The walls of Jericho fall down", draw: walls },
  ruth: { caption: "Ruth stays with Naomi, and God cares for them", draw: ruth },
  hannah: { caption: "Hannah prays, and God gives her Samuel", draw: hannah },
  samuel: { caption: "Samuel listens when God calls", draw: samuel },
  anointing: { caption: "God chooses David", draw: anointing },
  solomon: { caption: "Solomon asks God for wisdom", draw: solomon },
  elijah: { caption: "Elijah prays, and God answers with fire", draw: elijah },
  esther: { caption: "Esther is brave for her people", draw: esther },
  lions: { caption: "God keeps Daniel safe from the lions", draw: lions },
  jonah: { caption: "Jonah prays, and God gives him another chance", draw: jonah },
};
