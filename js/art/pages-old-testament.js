// The kids' picture books for the Old Testament. Tools: js/art/picture-book.js and scenery.js.
// Each page follows its passage, in order. God is never drawn as a person.
import { paint, pictureBook, put, someone, turningBook } from "./picture-book.js";
import {
  DESERT, EVENING, STORMY, altar, beam, cave, cityWall, flames, grain, hills, house, mountain, room, shadow, sky, table, tent, tower,
  water,
} from "./scenery.js";

// Moves used often: coming in from a side, going out, appearing, fading away.
const from = (dx, by = 45) => ({ "0": [dx], [`${by}-100`]: [0] });
const goes = (dx, start = 0) => ({ [`0-${start}`]: [0], "100": [dx] });
const shows = (start, end) => ({ [`0-${start}`]: [0, 0, 0], [`${end}-100`]: [0, 0, 1] });
const air = { shade: false };
const town = () => put("jerusalem_dusty_street", 180, 276, 340, { ...air, wide: true });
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
    { seconds: 10, parts: [paint(sky("day")), town(), someone("esther", 180, { size: 114 }), someone("man_green", 102, { size: 104 }), someone("youth_rust", 258, { size: 94, flip: true }), someone("ruth", 324, { size: 104, flip: true })] },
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
const palace = (at = null, night = false) =>
  paint(night ? room(["#4b5478", "#3a4163"], "#5a4a48", at, true) : room(["#ead0a6", "#cfa574"], "#8a5148", at));
const LIONS_DEN = [
  { verses: [1, 3], words: "King Darius trusts Daniel and plans to put him in charge of the whole kingdom.", seconds: 6, parts: [
    palace([180, 70]), someone("king_red", 112, { size: 124 }), someone("daniel", 244, { size: 112, flip: true, at: from(130, 45) }),
  ] },
  { verses: [4, 9], words: "Other leaders want Daniel in trouble. They get the king to sign a law: pray only to the king, or go to the lions.", seconds: 7, parts: [
    palace(), someone("king_red", 84, { size: 122 }), put("scroll_open", 150, 178, 50, { at: { "0-25": [70, 0, 0], "55-100": [0, 0, 1] } }),
    someone("man_green", 210, { size: 100, flip: true, at: from(180, 30) }), someone("elder_red", 268, { size: 102, flip: true, wait: 2, at: from(180, 38) }), someone("man_blue", 326, { size: 98, flip: true, wait: 4, at: from(180, 46) }),
  ] },
  { verses: [10, 11], words: "Daniel still prays to God by his open window, three times a day, just as before. The men find him there.", seconds: 8, parts: [
    paint(room(undefined, undefined, [180, 74])), put("oil_lamp", 46, 172, 38, { loop: "twinkle" }), put("daniel_worried", 160, 188, 112, { loop: "breathe", asleep: true }),
    someone("man_green", 334, { size: 96, flip: true, at: { "0-45": [110], "75-100": [0] } }), someone("elder_red", 286, { size: 98, flip: true, wait: 2, at: { "0-50": [160], "80-100": [0] } }),
  ] },
  { verses: [12, 15], words: "The men tell the king. He is very upset, and tries until sundown to save Daniel. But the law cannot be changed.", seconds: 7, parts: [
    paint(room(["#d9a886", "#b9826a"], "#7a4a48", [180, 70])), someone("king_red_sad", 100, { size: 124, loop: "walk", at: { "0": [-50], "35": [20], "70-100": [0] } }),
    someone("man_green", 236, { size: 100, flip: true }), someone("elder_red", 288, { size: 102, flip: true, wait: 2 }), someone("man_blue", 336, { size: 98, flip: true, wait: 4 }),
  ] },
  { verses: [16, 17], words: "Daniel is thrown into the lions’ den, and a stone covers the opening.", seconds: 9, parts: [
    paint(cave("#53618c")), paint(`<rect width="360" height="200" fill="#1c1a33" opacity=".45"/>`, { at: { "0-40": [0, 0, 0.3], "80-100": [0, 0, 1] } }),
    put("lion_fierce", 96, 150, 78, { loop: "breathe", wait: 2, at: creep(12, 2) }), put("lion_fierce", 266, 149, 76, { flip: true, loop: "breathe", wait: 4.4, at: creep(-12, 2) }),
    put("daniel_worried", 180, 180, 104, { loop: "breathe", wait: 1, at: { "0": [0, -150], "28-100": [0, 0] } }),
    put("lion_fierce", 50, 199, 100, { loop: "breathe", wait: 5.6, at: creep(30, 0) }), put("lion_fierce", 312, 199, 98, { flip: true, loop: "breathe", wait: 3.1, at: creep(-28, 0) }),
    paint(`<path d="M118 -6 h126 v16 q -20 20 -62 20 q -44 0 -64 -20 Z" fill="#8a6f5c" stroke="#4e3b33" stroke-width="3"/>`, { at: { "0-45": [-190], "75-100": [0] } }),
  ] },
  { verses: [18, 18], words: "The king will not eat, and he cannot sleep all night.", seconds: 8, parts: [
    palace([230, 74], true), put("oil_lamp", 316, 172, 42, { ...air, loop: "twinkle" }), someone("king_red_sad", 126, { size: 126, loop: "walk", at: { "0": [-20], "50": [40], "100": [0] } }),
  ] },
  { verses: [19, 20], words: "At first light the king hurries to the den. He calls out sadly to ask if God has kept Daniel safe.", seconds: 7, parts: [
    paint(sky("dawn") + hills(112)), put("sun", 60, 100, 74, { shade: false, loop: "twinkle", at: { "0": [0, 40], "60-100": [0, 0] } }), put("olive_tree", 40, 160, 96, { loop: "sway" }),
    put("stones", 296, 186, 104), put("stones", 340, 176, 70), someone("king_red_sad", 196, { size: 118, loop: "walk", at: from(-230, 60) }),
  ] },
  { verses: [21, 23], words: "Daniel is safe! God sent His angel to shut the lions’ mouths. The king is overjoyed.", seconds: 9, parts: [
    paint(cave()), paint(beam(180, 230), { at: shows(5, 40) }), put("lion", 70, 164, 78, { loop: "breathe", wait: 3, asleep: true }), put("lion", 296, 162, 76, { flip: true, loop: "breathe", wait: 1, asleep: true }),
    put("angel", 238, 168, 112, { ...air, flip: true, loop: "float", at: { "0-10": [0, -40, 0], "45-100": [0, 0, 1] } }), someone("daniel", 154, { size: 106 }),
    put("lion", 46, 200, 92, { loop: "breathe", wait: 5, asleep: true }), put("lion", 320, 200, 90, { flip: true, loop: "breathe", wait: 2, asleep: true }),
  ] },
  { verses: [24, 28], words: "King Darius tells everyone that Daniel’s God is the living God, who saves.", seconds: 7, parts: [
    palace([180, 70]), someone("king_red", 116, { size: 124 }), someone("daniel", 214, { size: 112 }), someone("man_blue", 290, { size: 98, flip: true, at: from(110, 40) }), someone("leah", 338, { size: 104, flip: true, at: from(110, 50) }),
  ] },
];
const lions = () =>
  turningBook("den", "Daniel and the lions, page by page", LIONS_DEN);

// Eve listens to the serpent and they eat what God had told them not to (3:1-6). They hide among
// the trees, and God calls to them (3:8-9).
const fall = () =>
  pictureBook("hiding", "In the garden, a serpent tricks Eve, and she and Adam eat the fruit God told them not to eat. Now they are afraid, and they hide among the trees. God comes and calls to them.", [
    { seconds: 9, parts: [
      paint(sky("day")), paint(hills(106, ["#c9d08a", "#9fb766", "#b7c873"])), put("fruit_tree", 262, 172, 150, { loop: "sway" }), put("wildflowers", 40, 188, 64, { loop: "sway" }),
      put("serpent", 326, 186, 72, { loop: "breathe" }), someone("adam", 92, { size: 108 }), someone("eve", 188, { size: 106 }), put("grass", 92, 200, 58, { loop: "sway" }), put("grass", 188, 200, 58, { loop: "sway", wait: 2 }),
    ] },
    { seconds: 13, parts: [
      paint(sky("dusk")), paint(hills(106, EVENING)), put("tree_grove", 60, 176, 130, { loop: "sway" }), put("tree_grove", 316, 172, 120, { loop: "sway", wait: 2 }), paint(beam(60, 120), { at: shows(30, 60) }),
      someone("adam_sad", 164, { ...air, size: 100 }), someone("eve_sad", 226, { ...air, size: 98 }), put("tree_grove", 196, 206, 92, air), put("grass", 130, 202, 74, { ...air, loop: "sway" }), put("grass", 264, 202, 74, { ...air, loop: "sway", wait: 2 }),
    ] },
  ]);

// Noah builds an altar (8:20), and God's bow in the cloud is the sign of His promise (9:12-16).
const rainbow = () =>
  pictureBook("bow", "Noah and his family stand on dry ground beside an altar. God puts a rainbow in the clouds, the sign of His promise never to flood the whole earth again.", [
    { seconds: 16, parts: [
      paint(sky("day")), put("rain_cloud", 60, 76, 80, { ...air, at: { "0": [0], "50-100": [-120, 0, 0] } }), put("rainbow", 180, 158, 210, { ...air, at: shows(15, 50) }), paint(hills(122)),
      paint(altar(180, 180, 0.8)), paint(flames(180, 142, 0.5), { loop: "flicker" }), someone("noah", 104, { size: 104 }), someone("man_green", 250, { flip: true, size: 98 }), someone("sarah", 40, { size: 92 }), someone("leah", 322, { size: 92, flip: true }),
    ] },
  ]);

// They build a tower to make a name for themselves; God mixes up their language, and they scatter
// (11:4-9).
const babel = () =>
  pictureBook("babel", "People build a tall tower to make themselves famous. God mixes up their language, and they cannot understand one another. They stop building and go off in every direction.", [
    { seconds: 9, parts: [paint(sky("day")), paint(hills(112, DESERT)), ...[2, 3, 4, 5].map((n, i) => paint(tower(190, 170, n), { at: i ? shows(12 + i * 18, 18 + i * 18) : undefined })), someone("man_green", 62, { size: 98 }), someone("joshua", 306, { size: 98, flip: true }), put("stones", 122, 196, 40)] },
    { seconds: 12, parts: [
      paint(sky("dusk")), paint(hills(112, DESERT)), paint(tower(190, 170, 5)),
      ...[["man_green_sad", 120, false, -190], ["youth_rust_sad", 166, false, -230], ["joshua_sad", 226, true, 210], ["ruth_sad", 280, true, 170]].map(([n, x, flip, dx], i) => someone(n, x, { flip: !flip, size: 92, loop: "walk", at: { [`0-${32 + i * 3}`]: [0], "100": [dx] } })),
      ...[[92, "△ ○"], [168, "□ ~"], [246, "◇ +"], [306, "∩ ∴"]].map(([x, t], i) => paint(`<path d="M${x - 24} 46 q 0 -16 24 -16 t 24 16 t -24 16 q -4 0 -8 -1 l -8 10 l 1 -13 q -9 -4 -9 -12" fill="#fff" stroke="#5b3a1e" stroke-width="1.8"/><text x="${x}" y="52" font-size="17" text-anchor="middle" fill="#5b3a1e">${t}</text>`, { at: { "0-6": [0, 0, 0], [`${12 + i * 4}-34`]: [0, 0, 1], "42-100": [0, 0, 0] } })),
    ] },
  ], 0);

// Pharaoh dreams of seven fat cows and seven thin ones (41:1-4). Joseph says the answer comes from
// God (41:16, 25-36), and he is put in charge and stores up grain (41:41-49).
const herd = (name, y, wait) => [0, 1, 2, 3, 4, 5, 6].map((i) => put(name, 172 + (i % 4) * 46 + (i > 3 ? 22 : 0), y + (i > 3 ? 26 : 0), 40, { ...air, loop: "breathe", wait: wait + i * 0.7 }));
const dreams = () =>
  pictureBook("cows", "Pharaoh dreams of seven fat cows and seven thin cows, and he is troubled. Joseph tells him the meaning, which comes from God. Pharaoh puts Joseph in charge, and he stores up grain so people will have food.", [
    { seconds: 12, parts: [
      paint(room(["#4b5478", "#3a4163"], "#5a4a48")), someone("king_red_sad", 74, { asleep: true, size: 116 }), paint(`<path d="M150 92 C 118 60, 160 14, 206 26 C 230 4, 296 6, 312 26 C 356 28, 368 86, 336 104 C 344 150, 280 164, 244 146 C 200 164, 144 146, 150 92 Z" fill="#dff0f4" stroke="#fff" stroke-width="3"/><circle cx="126" cy="104" r="7" fill="#dff0f4"/><circle cx="112" cy="112" r="4" fill="#dff0f4"/>`),
      ...herd("cow", 70, 0), ...herd("cow_thin", 118, 1).map((cow) => ({ ...cow, at: shows(38, 55) })),
    ] },
    { seconds: 9, parts: [paint(room(["#e8cf9a", "#c9a263"], "#8d5c4a")), someone("king_red_sad", 252, { flip: true, size: 118 }), someone("man_blue", 118, { size: 110, at: from(-120, 35) })] },
    { seconds: 10, parts: [paint(sky("day")), paint(hills(106)), paint(grain(140), { loop: "sway" }), paint(house(270, 176, 1.05)), someone("man_blue", 130, { size: 114 }), someone("youth_rust", 48, { size: 92 }), ...[196, 226, 256, 286].map((x, i) => put("water_pitcher", x, 198, 38, { at: shows(15 + i * 12, 24 + i * 12) }))] },
  ]);

// Joseph weeps and tells his brothers who he is; they are afraid. He forgives them (45:1-15; 50:15-21).
const forgive = () =>
  pictureBook("forgive", "Joseph's brothers are afraid when they learn who he is. Joseph cries. He tells them not to be afraid, for God used it all to save lives, and he hugs them.", [
    { seconds: 9, parts: [paint(room(["#e8cf9a", "#c9a263"], "#8d5c4a")), someone("man_blue_sad", 262, { flip: true, size: 116 }), someone("man_green_sad", 126, { size: 104 }), someone("youth_rust_sad", 72, { size: 92 }), someone("joshua_sad", 28, { size: 104 })] },
    { seconds: 12, parts: [paint(room(["#e8cf9a", "#c9a263"], "#8d5c4a", [320, 74])), someone("joshua", 60, { size: 106 }), someone("man_green", 126, { size: 106 }), someone("youth_rust", 184, { size: 98, asleep: true }), someone("man_blue", 224, { flip: true, size: 114, asleep: true, at: from(60, 35) })] },
  ]);

// Moses and Aaron ask Pharaoh to let the people go, and he will not (5:1-2). Trouble after trouble
// comes to Egypt; locusts are one of them (10:12-15).
const pharaoh = () =>
  pictureBook("letgo", "Moses and Aaron ask Pharaoh to let God's people go. Pharaoh says no. Troubles come to Egypt, with hail and locusts, and still he will not listen.", [
    { seconds: 10, parts: [paint(room(["#e8cf9a", "#c9a263"], "#8d5c4a")), someone("elder_red", 128, { size: 112 }), someone("man_green", 58, { size: 104 }), someone("king_red_angry", 272, { size: 120, at: { "0-30": [0], "45-100": [16] } })] },
    { seconds: 13, parts: [
      paint(sky("storm")), paint(hills(112, DESERT)), put("palm_tree", 40, 164, 116, { loop: "sway" }), paint(cityWall(268, 156, 150, 70)), put("thunderstorm", 90, 84, 88, { ...air, loop: "drift" }), put("rain_cloud", 290, 74, 84, { ...air, loop: "drift", wait: 5 }), someone("king_red_sad", 186, { size: 112 }),
      ...[[60, 196], [120, 188], [250, 192], [306, 198], [340, 176], [230, 110]].map(([x, y], i) => put("locust", x, y, 34, { ...air, flip: i % 2 === 1, loop: "float", wait: i * 0.7, at: { [`0-${25 + i * 5}`]: [i % 2 ? 120 : -120, -40, 0], [`${45 + i * 5}-100`]: [0, 0, 1] } })),
    ] },
  ]);

// The doorframes are marked (12:22-23), and families eat the first Passover, ready to leave (12:8-11).
const passover = () =>
  pictureBook("passover", "It is night in Egypt. God's people have marked their doorframes, and God passes over their homes. Inside, a family eats together, dressed and ready for a long trip.", [
    { seconds: 9, parts: [paint(sky("night")), put("full_moon", 180, 62, 44, air), put("stars", 306, 58, 46, { ...air, loop: "twinkle" }), paint(hills(122, EVENING)), paint(house(88, 180, 1, "#a8463e")), paint(house(268, 180, 1, "#a8463e"))] },
    { seconds: 12, parts: [paint(room(["#c9a57c", "#a37e58"], "#7d5a40", [320, 70], true)), put("oil_lamp", 180, 74, 36, { ...air, loop: "twinkle" }), someone("elder_red", 60, { ...air, size: 108 }), someone("samuel_boy", 124, { ...air, size: 80 }), someone("man_green", 270, { ...air, size: 108, flip: true }), someone("youth_rust", 212, { ...air, size: 86, flip: true }), paint(table(170, 198, 250)), someone("leah", 332, { size: 104, flip: true })] },
  ]);

// The people grumble, hungry in the desert (16:2-3). In the morning bread from God lies on the
// ground, thin as frost, and each one gathers enough (16:13-18).
const manna = () =>
  pictureBook("manna", "God's people are hungry in the desert. In the morning small white flakes cover the ground. It is bread from God, and everyone gathers enough to eat.", [
    { seconds: 8, parts: [paint(sky("dusk")), paint(hills(108, DESERT)), paint(tent(308, 168, 0.95)), someone("man_green_sad", 74, { size: 104 }), someone("elder_red_sad", 238, { flip: true, size: 108 }), someone("youth_rust_sad", 130, { size: 90 }), someone("ruth_sad", 182, { size: 90 })] },
    { seconds: 13, parts: [
      paint(sky("dawn")), put("sun", 50, 76, 60, { ...air, loop: "twinkle" }), paint(hills(108, DESERT)), paint(tent(308, 168, 0.95)),
      paint(Array.from({ length: 46 }, (_, i) => `<ellipse cx="${(i * 83) % 356}" cy="${150 + ((i * 37) % 48)}" rx="5" ry="2.6" fill="#fffdf2" stroke="#d9c79c" stroke-width=".8"/>`).join(""), { at: shows(5, 30) }),
      someone("man_green", 84, { size: 104 }), someone("elder_red", 226, { flip: true, size: 108 }), someone("youth_rust", 144, { size: 88 }), someone("rebekah", 312, { size: 104, flip: true }), put("lamb", 32, 196, 40, { loop: "breathe" }),
    ] },
  ]);

// Thunder and cloud on Mount Sinai (19:16-20); Moses comes down with the two tablets (34:29).
const tablets = () =>
  pictureBook("tablets", "Thunder and thick clouds cover Mount Sinai, and the people tremble. God gives Moses the Ten Commandments on two stone tablets, and Moses carries them down to the people.", [
    { seconds: 11, parts: [
      paint(sky("storm")), paint(hills(120, DESERT)), paint(mountain(190, 162, 1.05)), paint(beam(190, 90), { at: shows(25, 50) }), someone("moses", 190, { ...air, y: 74, size: 46, at: shows(30, 48) }),
      put("thunderstorm", 104, 86, 84, { ...air, loop: "drift" }), put("rain_cloud", 280, 74, 76, { ...air, loop: "drift", wait: 6 }), someone("man_green_sad", 60, { size: 88 }), someone("youth_rust_sad", 112, { size: 78 }), someone("ruth_sad", 316, { size: 90, flip: true }),
    ] },
    { seconds: 12, parts: [paint(sky("dawn")), paint(hills(116, DESERT)), paint(mountain(250, 150, 0.85)), paint(beam(180, 130)), someone("moses", 180, { size: 120, at: { "0": [40, -50, 1, 0.6], "45-100": [0, 0, 1, 1] } }), someone("man_green", 62, { size: 98 }), someone("joshua", 300, { flip: true, size: 100 }), someone("leah", 112, { size: 78 })] },
  ]);

// Three hundred men with horns, jars and torches; the jars break, they shout, and the army flees
// (7:16-22).
const gideon = () =>
  pictureBook("gideon", "At night Gideon and his few men stand around a big camp, each with a jar that hides a torch. They break the jars, the lights blaze, they shout, and the enemy army runs away.", [
    { seconds: 9, parts: [paint(sky("night")), put("stars", 80, 60, 50, { ...air, loop: "twinkle" }), paint(hills(118, EVENING)), ...[60, 130, 200, 270, 330].map((x, i) => paint(tent(x, 138 + (i % 2) * 6, 0.42))), ...[["joshua", 180], ["man_green", 104], ["youth_rust", 256]].flatMap(([n, x]) => [someone(n, x, { size: 98 }), put("water_pitcher", x + 34, 192, 32)])] },
    { seconds: 13, parts: [
      paint(sky("night")), paint(hills(118, EVENING)), ...[60, 130, 200, 270, 330].map((x, i) => paint(tent(x, 138 + (i % 2) * 6, 0.42))),
      ...[["joshua", 180], ["man_green", 104], ["youth_rust", 256], ["man_blue", 34], ["elisha", 316]].flatMap(([n, x], i) => [someone(n, x, { size: 98 }), put("water_pitcher", x + 34, 192, 32, { at: { "0-12": [0, 0, 1], "18-100": [0, 6, 0, 0.6, 50] } }), paint(`<path d="M${x + 34} 178 v-34" stroke="#6f4424" stroke-width="5" stroke-linecap="round"/>${flames(x + 34, 148, 0.42)}`, { loop: "flicker", wait: i * 0.2, at: shows(14, 20) })]),
    ] },
  ]);

// A chariot and horses of fire, and Elijah goes up in a whirlwind; Elisha picks up his cloak (2:11-13).
const elisha = () =>
  pictureBook("whirlwind", "Elijah and Elisha walk together. A chariot and horses of fire appear, and Elijah goes up to heaven in a whirlwind. Elisha calls out to him, and then picks up his cloak.", [
    { seconds: 8, parts: [paint(sky("day")), paint(hills(110, DESERT)), put("jordan_river", 292, 158, 116, { ...air, wide: true }), someone("elijah", 176, { size: 110, loop: "walk", at: from(-70, 95) }), someone("elisha", 98, { size: 106, loop: "walk", at: from(-70, 95) })] },
    { seconds: 14, parts: [
      paint(sky("dusk")), put("wind", 70, 84, 78, { ...air, loop: "float" }), put("wind", 310, 120, 70, { ...air, flip: true, loop: "float", wait: 1.5 }),
      ...[paint(flames(226, 128, 0.9), { loop: "flicker" }), paint(flames(288, 124, 0.8), { loop: "flicker", wait: 0.4 }), put("elijah", 220, 104, 72, air), put("chariot", 226, 134, 88, air), put("horse", 296, 130, 74, air)].map((part) => ({ ...part, at: { "0-15": [0, 40], "90-100": [30, -120, 0.4] } })),
      paint(hills(136, DESERT)), someone("elisha_sad", 104, { size: 110 }), put("blanket", 186, 198, 44, { ...air, at: { "0-40": [40, -110, 0], "46": [40, -100, 1], "72-100": [0, 0, 1] } }),
    ] },
  ]);

// A widow is about to lose her sons (4:1). She pours, and the oil fills every jar (4:3-7).
const oil = () =>
  pictureBook("oil", "A widow may lose her two sons, for she cannot pay what she owes. Elisha tells her to borrow empty jars. She pours her little bit of oil, and it fills every jar.", [
    { seconds: 9, parts: [paint(sky("day")), paint(hills(112)), paint(house(306, 170, 0.95)), someone("elisha", 240, { flip: true, size: 110 }), someone("rebekah_sad", 122, { size: 122 }), someone("samuel_boy_sad", 36, { size: 74 }), someone("isaac_sad", 188, { size: 70, y: 180 })] },
    { seconds: 14, parts: [
      paint(room()), someone("rebekah", 92, { size: 128 }), someone("samuel_boy", 330, { size: 80, y: 172 }), someone("isaac", 196, { size: 78, y: 170 }),
      ...[160, 198, 236, 274, 312].flatMap((x, i) => [put("water_pitcher", x, 198, 48), paint(`<ellipse cx="${x - 4}" cy="153" rx="9" ry="3.2" fill="#f2c94c"/><path d="M${x - 4} 144 v-10 M${x - 13} 147 l-5 -7 M${x + 5} 147 l5 -7" stroke="#ffe680" stroke-width="2.4" stroke-linecap="round"/>`, { at: shows(12 + i * 13, 20 + i * 13) })]),
    ] },
  ]);

// Naaman goes away angry, his servants talk with him, and he dips seven times (5:9-14).
const naaman = () => {
  const dips = Object.fromEntries(Array.from({ length: 7 }, (_, i) => [[`${4 + i * 11}`, [0, 0]], [`${9.5 + i * 11}`, [0, 48]]]).flat());
  return pictureBook("naaman", "Naaman is sick, and he is upset when Elisha sends word to wash in the Jordan River. His servants talk with him. He dips in the water seven times and is healed.", [
    { seconds: 9, parts: [paint(sky("day")), paint(hills(110, DESERT)), paint(house(310, 168, 0.95)), put("horse", 40, 180, 90, { loop: "breathe" }), someone("joshua_sad", 196, { size: 110, flip: true }), someone("youth_rust", 116, { size: 92 }), someone("man_blue", 286, { size: 88, flip: true, y: 180 })] },
    { seconds: 21, parts: [
      paint(sky("day")), paint(hills(94)), put("palm_tree", 30, 142, 100, { loop: "sway" }), put("tree_grove", 326, 140, 90, { loop: "sway", wait: 2 }), someone("youth_rust", 98, { y: 146, size: 72 }), paint(water(134), { loop: "drift" }),
      someone("joshua_sad", 200, { ...air, y: 190, size: 112, at: { ...dips, "81": [0, 0, 1], "84-100": [0, 0, 0] } }), someone("joshua", 200, { ...air, y: 190, size: 112, at: { "0-80": [0, 0, 0], "84-100": [0, 0, 1] } }),
      paint(water(164), { loop: "drift", wait: 8 }), paint(`<path d="M200 66 v-18 M160 78 l-12 -14 M240 78 l12 -14" stroke="#ffe680" stroke-width="4" stroke-linecap="round"/>`, { loop: "twinkle", at: shows(84, 90) }),
    ] },
  ]);
};

// Nehemiah looks at the broken wall by night (2:12-15), then everyone helps build it (2:17-18; 4:6).
const wall = () =>
  pictureBook("rebuild", "Nehemiah rides around Jerusalem at night and looks over the broken wall. Then the people work side by side, and the wall goes up again.", [
    { seconds: 9, parts: [paint(sky("night")), put("full_moon", 300, 60, 42, air), paint(hills(118, EVENING)), ...[[70, 158, 60, 40], [200, 158, 80, 26], [318, 158, 60, 48]].map(([x, y, w, h]) => paint(cityWall(x, y, w, h, false))), put("stones", 136, 168, 56), put("stones", 262, 170, 60, { flip: true }), put("donkey_foal", 134, 196, 78, { loop: "breathe" }), someone("man_green_sad", 200, { size: 106 })] },
    { seconds: 14, parts: [
      paint(sky("day")), paint(hills(112)), put("sun", 40, 58, 50, { ...air, loop: "twinkle" }), ...[36, 58, 82].map((h, i) => paint(cityWall(180, 158, 280, h, i > 0), { at: i ? shows(8 + i * 24, 18 + i * 24) : undefined })),
      someone("man_green", 60, { y: 194, size: 100 }), someone("youth_rust", 128, { y: 196, size: 84 }), put("stones", 176, 197, 40), someone("man_blue", 232, { y: 194, size: 96, flip: true }), someone("leah", 312, { size: 96, flip: true }),
    ] },
  ]);

// The Book of the Law is found (22:8) and read to the king, who grieves (22:10-11). He reads it to
// all the people (23:2-3).
const josiah = () =>
  pictureBook("josiah", "A lost scroll of God's Law is found in the temple. King Josiah hears it and tears his robe, because the people have not obeyed God. He reads it to everyone, and they promise to follow the Lord.", [
    { seconds: 8, parts: [paint(room(["#efe0c4", "#dcc094"], "#a98763")), someone("elder_red", 112, { size: 110 }), put("scroll_open", 184, 192, 56), paint(beam(184, 90)), someone("man_blue", 254, { flip: true, size: 108 })] },
    { seconds: 9, parts: [paint(room(["#d6c2d8", "#b7a0bd"], "#8f7364")), someone("youth_rust", 112, { size: 98 }), someone("solomon_sad", 246, { flip: true, size: 120 })] },
    { seconds: 11, parts: [paint(sky("day")), town(), someone("solomon", 180, { y: 176, size: 118 }), put("scroll_open", 180, 199, 40), someone("elder_red", 60, { size: 98 }), someone("man_green", 300, { flip: true, size: 98 }), someone("ruth", 112, { size: 78 }), someone("samuel_boy", 246, { size: 72, y: 197, flip: true })] },
  ]);

// Three friends come to sit with Job in his grief, and for seven days no one speaks (2:11-13).
const jobFriends = () =>
  pictureBook("jobfriends", "Job has lost so much, and he is very sad. Three friends come from far away and sit with him quietly.", [
    { seconds: 16, parts: [paint(sky("dusk")), paint(hills(110, DESERT)), put("stones", 334, 174, 60), someone("job_sad", 256, { size: 112 }), someone("elder_red_sad", 60, { size: 104, at: from(-160, 30) }), someone("man_green_sad", 124, { size: 104, at: from(-170, 35) }), someone("elisha_sad", 184, { size: 100, at: from(-180, 40) })] },
  ]);

// God answers Job out of the whirlwind (38:1) and tells of the sea, the stars and the animals (38-41).
const jobStorm = () =>
  pictureBook("jobstorm", "God speaks to Job out of a great storm. He tells of the sea, the stars and the wild animals He made. Job listens.", [
    { seconds: 10, parts: [paint(sky("storm")), put("thunderstorm", 84, 88, 100, { ...air, loop: "drift" }), put("rain_cloud", 280, 80, 96, { ...air, loop: "drift", wait: 6 }), paint(hills(118, EVENING)), put("wind", 60, 140, 80, { ...air, loop: "float" }), put("wind", 310, 146, 76, { ...air, flip: true, loop: "float", wait: 2 }), paint(beam(180, 150)), someone("job_sad", 180, { size: 112 })] },
    { seconds: 13, parts: [
      paint(sky("night")), put("stars", 70, 66, 60, { ...air, loop: "twinkle" }), put("stars", 180, 50, 46, { ...air, loop: "twinkle", wait: 1 }), put("stars", 296, 70, 56, { ...air, loop: "twinkle", wait: 2 }), paint(water(112, "#2f4a78", "#6d8bb8"), { loop: "drift" }), put("whale", 294, 158, 70, { ...air, loop: "float" }), paint(hills(136, EVENING)),
      someone("job", 180, { size: 108 }), put("lion", 70, 194, 84, { loop: "breathe" }), put("horse", 270, 196, 78, { loop: "breathe", wait: 2, at: from(120, 45) }), put("goat", 330, 198, 58, { flip: true, loop: "breathe", wait: 3, at: from(90, 50) }),
    ] },
  ]);

// God blesses the end of Job's life more than the beginning (42:12-17).
const jobHappy = () =>
  pictureBook("jobhappy", "God gives Job back more than he had before. His home is full of family, and his animals fill the fields.", [
    { seconds: 16, parts: [paint(sky("day")), put("sun", 316, 58, 54, { ...air, loop: "twinkle" }), paint(hills(108)), paint(house(60, 160, 0.85)), put("camel", 316, 164, 84, { loop: "breathe" }), put("donkey_foal", 262, 160, 66, { loop: "breathe", wait: 2 }), someone("job", 170, { size: 116 }), someone("sarah", 96, { size: 98 }), someone("samuel_boy", 224, { size: 78 }), someone("rachel", 284, { size: 92, flip: true }), put("lamb", 334, 199, 42, { loop: "breathe" })] },
  ]);

// The king is furious that three men will not bow (3:13-19). In the fire he sees four, walking and
// unharmed (3:24-25). They come out without a singed hair (3:26-27).
const furnace = () =>
  pictureBook("furnace", "Three friends will not bow to the king's gold statue, and the king is furious. They are thrown into a blazing furnace. The king sees a fourth one with them in the fire, and they are not hurt. They come out safe.", [
    { seconds: 9, parts: [
      paint(sky("day")), paint(hills(110, DESERT)), paint(`<path d="M44 176 V 158 h44 v18 Z M50 158 V 76 q 16 -10 32 0 V 158 Z M56 70 a10 11 0 1 1 20 0 v6 h-20 Z" fill="#f2c94c" stroke="#a97a1f" stroke-width="2.2" stroke-linejoin="round"/>`),
      someone("king_red_angry", 134, { size: 114 }), someone("man_green_sad", 222, { size: 100, flip: true }), someone("youth_rust_sad", 276, { size: 90, flip: true }), someone("man_blue_sad", 328, { size: 98, flip: true }),
    ] },
    { seconds: 13, parts: [
      paint(sky("dusk")), paint(hills(112, DESERT)), paint(`<path d="M92 192 V 70 Q 226 -10 356 70 V 192 Z" fill="#8a6f5c" stroke="#5b3a1e" stroke-width="2.4"/><path d="M112 192 V 92 Q 226 24 338 92 V 192 Z" fill="#7a2f1c"/>`),
      ...[136, 186, 236, 286, 318].map((x, i) => paint(flames(x, 192, 1.15), { loop: "flicker", wait: i * 0.25 })), paint(beam(260, 90), { at: shows(35, 55) }), put("angel", 264, 184, 100, { ...air, loop: "breathe", at: shows(35, 55) }),
      ...[["man_green", 146, 0], ["youth_rust", 192, 1], ["man_blue", 312, 2]].map(([n, x]) => someone(n, x, { ...air, size: 88, y: 190 })), ...[126, 222, 292, 334].map((x, i) => paint(flames(x, 198, 0.5), { loop: "flicker", wait: i * 0.3 })), someone("king_red_sad", 46, { size: 108 }),
    ] },
    { seconds: 9, parts: [paint(sky("day")), paint(hills(110, DESERT)), put("sun", 316, 56, 50, { ...air, loop: "twinkle" }), someone("king_red", 78, { size: 114 }), someone("man_green", 180, { size: 106, flip: true }), someone("youth_rust", 240, { size: 94, flip: true }), someone("man_blue", 302, { size: 104, flip: true })] },
  ]);

// God tells Abram to go, and he sets out with Sarai, Lot and all they had; he builds an altar and
// pitches his tent (Genesis 12:1-8).
const abram = () =>
  pictureBook("abram", "God tells Abram to leave his home and go to a land He will show him. Abram sets out with Sarai, his nephew Lot and all they have. In the new land he builds an altar to the Lord.", [
    { seconds: 8, parts: [paint(sky("dawn")), paint(hills(112, DESERT)), paint(house(292, 168, 1)), paint(beam(130, 170), { at: shows(12, 40) }), someone("abraham", 130, { size: 116 })] },
    { seconds: 11, parts: [
      paint(sky("day")), paint(hills(110, DESERT)), put("sun", 316, 56, 52, { ...air, loop: "twinkle" }), put("camel", 58, 178, 104, { loop: "walk", at: from(-150, 80) }),
      someone("abraham", 246, { size: 112, loop: "walk", at: from(-150, 80) }), someone("timothy", 186, { size: 98, loop: "walk", wait: 1.3, at: from(-150, 80) }), someone("sarah", 122, { size: 104, loop: "walk", wait: 0.6, at: from(-150, 80) }),
    ] },
    { seconds: 11, parts: [paint(sky("dusk")), paint(hills(112)), put("olive_tree", 40, 164, 118, { loop: "sway" }), paint(tent(306, 172, 0.95)), paint(altar(196, 188, 1)), paint(beam(150, 150), { at: shows(15, 40) }), someone("abraham", 116, { size: 112 }), someone("sarah", 268, { size: 96 })] },
  ]);

// Rahab hides two spies on her roof among the flax (Joshua 2:4-6), lets them down by a rope from her
// window in the wall (2:15), and ties a scarlet cord there (2:21).
const flax = (x) => `<path d="M${x} 204 l-9 -58 M${x + 6} 204 v-62 M${x + 12} 204 l9 -58 M${x + 3} 204 l-3 -60 M${x + 9} 204 l4 -60" stroke="#c9b25a" stroke-width="5" stroke-linecap="round"/><path d="M${x - 5} 178 h22" stroke="#8a6a2f" stroke-width="4"/>`;
const wallWindow = `<path d="M206 92 v-24 a24 24 0 0 1 48 0 v24 Z" fill="#6b4630" stroke="#5b3a1e" stroke-width="2.4"/>`;
const rahab = () =>
  pictureBook("rahab", "Rahab hides two men of Israel on her roof, under stalks of flax. She helps them climb down a rope from her window in the city wall. She asks them to keep her family safe, and ties a red cord in the window.", [
    { seconds: 9, parts: [paint(sky("night")), put("stars", 290, 58, 54, { ...air, loop: "twinkle" }), paint(`<path d="M0 156 H 360 V 200 H 0 Z" fill="#c9a263"/><path d="M0 156 h360" stroke="#5b3a1e" stroke-width="2.4"/>`), someone("man_green_sad", 214, { size: 88, y: 200 }), someone("man_blue_sad", 280, { size: 88, y: 200 }), paint([176, 206, 238, 268, 300, 326].map(flax).join(""), { at: { "0-10": [-60, 0, 0], "50-100": [0, 0, 1] } }), someone("deborah", 96, { size: 118 })] },
    { seconds: 11, parts: [paint(sky("night")), put("crescent_moon", 60, 66, 46, air), paint(cityWall(230, 200, 220, 150, false)), paint(wallWindow), put("deborah", 230, 92, 40, air), paint(hills(140, EVENING)), someone("man_blue", 118, { size: 84 }), paint(`<path d="M230 90 V 190" stroke="#b08a52" stroke-width="3"/>`), put("man_green", 230, 168, 74, { ...air, at: { "0-10": [0, -44, 0], "18": [0, -44, 1], "80-100": [0, 20, 1] } })] },
    { seconds: 9, parts: [paint(sky("day")), put("sun", 60, 60, 54, { ...air, loop: "twinkle" }), paint(cityWall(230, 200, 220, 150, false)), paint(wallWindow), put("deborah", 230, 92, 40, air), paint(`<path d="M214 90 q -4 22 2 40 q 5 18 -1 34" fill="none" stroke="#c0392b" stroke-width="5" stroke-linecap="round"/>`, { at: shows(15, 40) }), paint(hills(150))] },
  ]);

// Jonathan makes a covenant with David and gives him his robe (1 Samuel 18:3-4). When David must
// go away to be safe, they weep, and part in peace (20:41-42).
const friends = () =>
  pictureBook("friends", "Jonathan loves David as a friend, and gives him his own robe. Later David is in danger and has to go away. The two friends cry, and promise to stay friends always.", [
    { seconds: 10, parts: [paint(room(["#e8d3a8", "#d3b57f"], "#a97c4f", [180, 72])), someone("man_blue", 108, { size: 112 }), someone("david", 254, { flip: true, size: 108 }), put("blanket", 254, 200, 60, { at: { "0-15": [-100, -30, 0], "25": [-90, -30, 1], "65-100": [0, 0, 1] } })] },
    { seconds: 12, parts: [paint(sky("dusk")), paint(hills(110)), put("stones", 316, 170, 80), put("olive_tree", 34, 160, 104, { loop: "sway" }), someone("man_blue_sad", 144, { size: 112, at: from(-60, 40) }), someone("david_sad", 212, { flip: true, size: 108, at: from(60, 40) })] },
  ]);

// Ravens bring Elijah bread and meat by the brook (1 Kings 17:4-6); a widow shares her last flour,
// and the jar and the jug never run out (17:10-16).
const raven = `<path d="M-13 0 C -8 -9, 6 -10, 12 -3 L 21 0 L 12 3 C 4 9, -8 8, -13 3 L -24 6 Z" fill="#2f3244"/><path d="M-3 -4 C -10 -18, -20 -20, -25 -17 C -16 -12, -12 -6, -8 0 Z" fill="#454a63"/><circle cx="10" cy="-2" r="1.6" fill="#fff"/><ellipse cx="25" cy="3" rx="7" ry="4.4" fill="#d9a05a" stroke="#a86d3c" stroke-width="1.2"/>`;
const ravens = () =>
  pictureBook("ravens", "There is no rain. Elijah hides by a brook, and ravens bring him food. Then he meets a widow with only a little flour and oil left. She makes bread for him, and God keeps the jar and the jug from running out.", [
    { seconds: 11, parts: [
      paint(sky("day")), paint(hills(110, DESERT)), put("jordan_river", 268, 176, 130, { ...air, wide: true }), someone("elijah", 122, { size: 112 }),
      ...[[218, 62, 10, 55], [280, 92, 30, 75], [246, 122, 45, 90]].map(([x, y, start, end], i) => paint(`<g transform="translate(${x} ${y}) scale(-1.25 1.25)">${raven}</g>`, { loop: "float", wait: i * 1.1, at: { [`0-${start}`]: [170, -70, 1], [`${end}-100`]: [-30, 0, 1] } })),
    ] },
    { seconds: 9, parts: [paint(sky("dusk")), paint(hills(110, DESERT)), paint(cityWall(280, 164, 180, 84)), someone("elijah", 74, { size: 112 }), someone("leah_sad", 208, { flip: true, size: 116 }), someone("samuel_boy_sad", 296, { size: 74 })] },
    { seconds: 11, parts: [paint(room()), someone("elijah", 74, { size: 112, y: 182 }), someone("samuel_boy", 204, { size: 82, y: 172 }), someone("leah", 296, { size: 122 }), paint(table(160, 200, 150)), put("water_pitcher", 220, 178, 44), paint(`<path d="M208 128 v-10 M194 134 l-7 -8 M232 134 l7 -8" stroke="#ffe680" stroke-width="3" stroke-linecap="round"/>`, { loop: "twinkle", at: shows(15, 30) })] },
  ]);

export const OLD_TESTAMENT_PAGES = {
  creation: { caption: "God made everything, and it was very good", draw: creation },
  fall: { caption: "Adam and Eve hide, and God calls to them", draw: fall },
  ark: { caption: "God keeps Noah and his family safe", draw: noah },
  rainbow: { caption: "God sets His rainbow in the clouds as a promise", draw: rainbow },
  babel: { caption: "God mixes up the language of the builders at Babel", draw: babel },
  abram: { caption: "Abram goes where God leads him", draw: abram },
  stars: { caption: "God promises Abram a family as many as the stars", draw: stars },
  isaacborn: { caption: "God keeps His promise, and Isaac is born", draw: isaacBorn },
  rebekah: { caption: "God leads the way to Rebekah", draw: rebekah },
  ladder: { caption: "God promises to be with Jacob wherever he goes", draw: ladder },
  brothers: { caption: "Jacob and Esau hug again", draw: brothers },
  joseph: { caption: "Joseph is taken far from home", draw: joseph },
  dreams: { caption: "Joseph explains Pharaoh’s dreams", draw: dreams },
  forgive: { caption: "Joseph forgives his brothers", draw: forgive },
  basket: { caption: "Baby Moses is kept safe", draw: babyMoses },
  bush: { caption: "God speaks to Moses from the burning bush", draw: bush },
  pharaoh: { caption: "Moses and Aaron ask Pharaoh to let God’s people go", draw: pharaoh },
  passover: { caption: "God’s people share the first Passover supper", draw: passover },
  sea: { caption: "God opens a way through the sea", draw: sea },
  miriam: { caption: "Miriam and the women sing to the Lord", draw: miriam },
  manna: { caption: "God sends bread from heaven in the desert", draw: manna },
  tablets: { caption: "God gives Moses the Ten Commandments", draw: tablets },
  jordan: { caption: "God’s people cross the Jordan on dry ground", draw: jordan },
  rahab: { caption: "Rahab helps two men of Israel", draw: rahab },
  walls: { caption: "The walls of Jericho fall down", draw: walls },
  gideon: { caption: "God helps Gideon and his few men", draw: gideon },
  ruth: { caption: "Ruth stays with Naomi, and God cares for them", draw: ruth },
  hannah: { caption: "Hannah prays, and God gives her Samuel", draw: hannah },
  samuel: { caption: "Samuel listens when God calls", draw: samuel },
  anointing: { caption: "God chooses David", draw: anointing },
  friends: { caption: "David and Jonathan are true friends", draw: friends },
  solomon: { caption: "Solomon asks God for wisdom", draw: solomon },
  elijah: { caption: "Elijah prays, and God answers with fire", draw: elijah },
  ravens: { caption: "God feeds Elijah, and a widow and her son", draw: ravens },
  elisha: { caption: "Elijah goes up to heaven in a whirlwind", draw: elisha },
  oil: { caption: "God fills every jar with oil for the widow", draw: oil },
  naaman: { caption: "Naaman dips seven times in the Jordan and is healed", draw: naaman },
  josiah: { caption: "King Josiah hears God’s Word read aloud", draw: josiah },
  wall: { caption: "Nehemiah and the people rebuild Jerusalem’s wall", draw: wall },
  esther: { caption: "Esther is brave for her people", draw: esther },
  jobfriends: { caption: "Three friends come to sit with Job in his sadness", draw: jobFriends },
  jobstorm: { caption: "God speaks to Job out of the storm", draw: jobStorm },
  jobhappy: { caption: "God blesses Job again", draw: jobHappy },
  furnace: { caption: "God keeps three friends safe in the fire", draw: furnace },
  lions: { caption: "God keeps Daniel safe from the lions", draw: lions },
  jonah: { caption: "Jonah prays, and God gives him another chance", draw: jonah },
};
