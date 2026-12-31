// Rebekah (Genesis 24): Abraham's servant goes a long way to find a wife for Isaac, and God leads him to
// Rebekah, who runs to water all his camels.
import { DESERT_ROAD, downTheRoad } from "./on-the-road.js";
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, MOMENT, onFoot, splash, timeline, walking } from "./real-motion.js";
import { beam, dreamCloud, shaded, shine, table, tent } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false };
const still = { loop: "" };
const SERVANT = "abrahams_servant";
const at = (place, ...parts) => [backdrop(place), ...parts];
const WELL = "rocky_spring_oasis";
const evening = paint(`<rect width="360" height="200" fill="#d9772f" opacity=".16"/>`);
const jar = (x, y, size, options) => put("water_pitcher", x, y, size, { ...air, ...still, ...options });
const GOLD = `stroke="#8a5a14" stroke-width="1.2"`;
const GIFTS = `<g fill="none"><ellipse cx="-9" cy="0" rx="6" ry="4" stroke="#8a5a14" stroke-width="4.600"/><ellipse cx="-9" cy="0" rx="6" ry="4" stroke="#f3c843" stroke-width="2.600"/><ellipse cx="8" cy="1" rx="6" ry="4" stroke="#8a5a14" stroke-width="4.600"/><ellipse cx="8" cy="1" rx="6" ry="4" stroke="#f3c843" stroke-width="2.600"/></g><circle cx="0" cy="-6" r="3" fill="#ffe07a" ${GOLD}/>`;

const ROAD = 14;
const longTrip = () => downTheRoad(ROAD, DESERT_ROAD, [["camel_saddled", 46, 104, 184], ["camel_saddled", 138, 112, 190], [SERVANT, 236, 116]]);

// Rebekah comes down to the spring with the jar on her shoulder (24:15).
const COMES = 11;
const comesWithJar = () => at(WELL, evening,
  put("camel_saddled", 322, 184, 96, { loop: "breathe" }), someone("abrahams_servant_amazed", 254, { y: 194, size: 112, ...LEFT }),
  walking(COMES, [jar(-58, 128, 40), ...onFoot(COMES, "rebekah", -40, 194, 108, [0.4, 6])], [[0.4, -40, 194], [6, 126, 194]], { step: 0.6, hop: 1.2, held: [166, 0] }),
);

// The drinking trough, and the water that rises in it each time she pours.
const TROUGH = [236, 176];
const trough = shaded(["#d8c7a6", "#b7a27d", "#8c7754"], (stone) => `<path d="M196 160 H276 L282 194 H190 Z" fill="${stone}" stroke="#4e3a22" stroke-width="2" stroke-linejoin="round"/><path d="M200 160 H272 L269 167 H203 Z" fill="#5fb4cf" stroke="#4e3a22" stroke-width="1.600"/><path d="M194 178 h84 M216 178 v16 M250 178 v16 M232 168 v10" stroke="#4e3a22" stroke-width="1.200" opacity=".6"/>`);
// She fills the jar at the spring, runs over, pours it out, and runs back for more (24:20).
const WATERS = 14;
const RUNS = [[0.6, 2.4], [6.6, 8.4]]; // from the spring to the trough
const BACK = [[4.6, 6.2], [10.6, 12.2]];
const watersCamels = () => {
  const [spring, pours] = [84, 178];
  const move = timeline(WATERS);
  const run = ([from, to], left) => {
    const [a, b] = left ? [pours, spring] : [spring, pours];
    const goes = walking(WATERS, [jar(a + (left ? 16 : -16), 132, 36), ...onFoot(WATERS, "rebekah", a, 194, 104, [from, to], left ? LEFT : {})], [[from, a, 194], [to, b, 194]], { step: 0.44, hop: 2.4, held: [0, 0, 0] });
    // She is seen only from the moment she starts until she is there.
    const seen = (t) => (t > from && t <= to ? 1 : 0);
    const steps = [0, from, from + MOMENT, ...fromTo(from, to, Math.round((to - from) * 10)).slice(1), to + MOMENT, WATERS];
    return { ...goes, at: timeline(WATERS)(steps, (t) => { const s = Math.min(1, Math.max(0, (t - from) / (to - from))); const beat = (t / 0.44) * Math.PI; return [(b - a) * s, -2.4 * Math.abs(Math.sin(beat)), seen(t), 1, 2.6 * Math.sin(beat)]; }) };
  };
  const rests = [[0, RUNS[0][0], spring], [RUNS[0][1], BACK[0][0], pours], [BACK[0][1], RUNS[1][0], spring], [RUNS[1][1], BACK[1][0], pours], [BACK[1][1], WATERS, spring]];
  const waits = rests.map(([from, to, x], i) => put("rebekah_standing", x, 194, 104, { ...(x === spring ? LEFT : {}), loop: "", held: [0, 0, i === 1 ? 1 : 0], at: move([0, from, from + MOMENT, to, to + MOMENT, WATERS], (t) => [0, 0, (t > from || !from) && t <= to ? 1 : 0]) }));
  const tips = [RUNS[0][1], RUNS[1][1]].map((from) =>
    jar(pours + 24, 160, 34, { around: [pours + 18, 148], pace: "linear", held: [0, 0, 0], at: move([0, from, from + MOMENT, from + 0.6, from + 1.9, from + 2.15, from + 2.2, WATERS], (t) => [0, 0, t > from && t < from + 2.18 ? 1 : 0, 1, t < from + 0.4 || t > from + 2 ? 0 : 92]) }));
  const pour = [RUNS[0][1], RUNS[1][1]].map((from) =>
    paint(`<path d="M${pours + 38} 146 C ${pours + 47} 148, ${pours + 48} 156, ${pours + 47} 164 h7 C ${pours + 56} 154, ${pours + 52} 143, ${pours + 40} 141 Z" fill="#8fd3e6" stroke="#4f9fb4" stroke-width="1"/>`, { held: [0, 0, 0], at: move([0, from + 0.6, from + 0.75, from + 1.8, from + 1.9, WATERS], (t) => [0, 0, t > from + 0.7 && t < from + 1.85 ? 1 : 0]) }));
  return at(WELL, evening,
    put("camel_saddled", 252, 168, 88, { loop: "nod", wait: 1 }), put("camel_saddled", 324, 188, 108, { loop: "nod", wait: 3 }),
    paint(trough), run(RUNS[0]), run(BACK[0], true), run(RUNS[1]), run(BACK[1], true), ...waits, ...pour, ...tips,
    ...splash(WATERS, [TROUGH[0] - 6, 162], [RUNS[0][1], RUNS[1][1]].map((from) => from + 0.9), { high: 16, wide: 22, drops: 8 }),
  );
};

const HOME = 11;
const runsHome = () => at("village_road",
  someone("old_woman_standing", 300, { size: 108, ...LEFT }), someone("man_green", 236, { size: 114, ...LEFT }),
  walking(HOME, onFoot(HOME, "rebekah", -30, 195, 108, [0.3, 3.6]), [[0.3, -30, 195], [3.6, 146, 195]], { step: 0.44, hop: 3, held: [176, 0] }),
);

const rider = (x, y) => put("rebekah_hands_folded", x, y, 92, { ...air, ...still });
const ridesAway = () => downTheRoad(ROAD, DESERT_ROAD, [["camel_saddled", 72, 126, 192, [], [rider(66, 142)]], ["young_woman_joyful_gold", 168, 100], [SERVANT, 262, 116]]);

// He looks up, and there are the camels, far off and coming closer (24:63).
const SEES = 12;
const FIELD = "hills_dusk";
const isaacSees = () => at(FIELD,
  walking(SEES, [...onFoot(SEES, "camel_saddled", -10, 140, 34, [0, SEES - 1])], [[0, -10, 140], [SEES - 1, 150, 158, 1.9]], { step: 0.92, hop: 0.6, held: [90, 10, 1, 1.5] }),
  walking(SEES, [...onFoot(SEES, "camel_saddled", -60, 138, 34, [0, SEES - 1])], [[0, -60, 138], [SEES - 1, 82, 154, 1.8]], { step: 0.92, hop: 0.6, held: [80, 10, 1, 1.4] }),
  someone("isaac_grown", 268, { size: 116, ...LEFT }),
);
const MEETS = 11;
const theyMeet = () => at(FIELD,
  put("camel_saddled", 52, 186, 112, { loop: "breathe" }), someone(SERVANT, 116, { size: 108 }),
  someone("rebekah_hands_folded", 188, { size: 110 }),
  walking(MEETS, [put("isaac_grown", 380, 195, 114, { ...LEFT, ...still })], [[0.6, 380, 195], [5.4, 272, 195]], { step: 0.55, hop: 1.6, held: [-108, 0] }),
);

const GIVES = 11;
const PAGES = [
  { from: 1, words: "Abraham is very old now. He wants his son Isaac to marry someone from his own family, and they live far away.", seconds: 11, parts: at("hills_dusk", paint(tent(78, 172, 0.95)), someone("abraham", 172, { size: 120 }), someone(SERVANT, 268, { size: 116, ...LEFT })) },
  { from: 7, words: "He sends the servant he trusts the most. God will send His angel ahead of you, Abraham tells him.", seconds: 11, parts: at("hills_dusk", paint(tent(78, 172, 0.95)), paint(beam(220, 190), { loop: "glow" }), someone("abraham", 172, { size: 120 }), someone("abrahams_servant_praying", 268, { size: 114, ...LEFT })) },
  { from: 10, words: "The servant takes ten camels and many good gifts. It is a long, long way to go.", seconds: ROAD, parts: longTrip() },
  { from: 11, words: "One evening he comes to a well outside the town. The camels rest, and the servant prays to God for help.", seconds: 11, parts: at(WELL, evening, put("camel_saddled", 262, 176, 92, { loop: "breathe" }), put("camel_saddled", 326, 188, 104, { loop: "breathe", wait: 3 }), paint(beam(170, 130), { loop: "glow" }), someone("abrahams_servant_praying", 168, { y: 194, size: 112 })) },
  { from: 13, words: "How will he know the right girl? He asks God to let her give him a drink, and offer water to his camels too.", seconds: 11, parts: at(WELL, evening, someone("abrahams_servant_praying", 88, { y: 194, size: 114 }), together([paint(dreamCloud("desert_palm_road", 248, 72, [126, 104])), jar(218, 104, 44), put("camel_saddled", 278, 106, 56, { ...air, loop: "breathe" })], { loop: "drift" })) },
  { from: 15, words: "He is still praying when Rebekah comes, with a water jar on her shoulder!", seconds: COMES, parts: comesWithJar() },
  { from: 17, words: "The servant runs to her and asks for a little water. “Drink, my lord,” she says, and she quickly gives him some.", seconds: 11, parts: [backdrop("rebekah_well_camels")] },
  { from: 19, words: "Then she runs to get water for his camels too! She runs back and forth, until every camel has had enough.", seconds: WATERS, parts: watersCamels() },
  { from: 22, words: "The servant gives her a gold ring and two gold bracelets. He asks who her father is. She is from Abraham’s own family!", seconds: GIVES, parts: at(WELL, evening, put("camel_saddled", 322, 184, 100, { loop: "breathe" }), someone("rebekah_laughing", 130, { y: 194, size: 110 }), someone("abrahams_servant_joyful", 228, { y: 194, size: 114, ...LEFT }), paint(shine(194, 122, 22, "#ffe9a8", 0.9), { loop: "glow" }), paint(`<g transform="translate(194 122) scale(.9)">${GIFTS}</g>`)) },
  { from: 26, words: "He bows down and thanks God. The LORD has led him all the way to the right place.", seconds: 11, parts: at(WELL, evening, put("camel_saddled", 306, 186, 104, { loop: "breathe" }), paint(beam(180, 150), { loop: "glow" }), someone("abrahams_servant_praying", 180, { y: 195, size: 116 })) },
  { from: 28, words: "Rebekah runs home to tell her family all about it. Her brother Laban hurries out to bring the servant to their house.", seconds: HOME, parts: runsHome() },
  { from: 33, words: "They give him food, but he will not eat yet. First he tells them how God answered his prayer.", seconds: 11, parts: at("home_room", someone("man_green", 66, { y: 180, size: 110 }), someone("rebekah_standing", 130, { y: 180, size: 104 }), someone("abrahams_servant_joyful", 226, { y: 180, size: 112, ...LEFT }), someone("old_woman_standing", 308, { y: 180, size: 104, ...LEFT }), paint(table(184, 198, 250)), put("flatbread_plate", 160, 174, 34, air), put("cup_wine", 214, 173, 18, air)) },
  { from: 50, words: "This is from the LORD, they say. Rebekah may go with you and marry Isaac! The servant gives them beautiful presents.", seconds: 11, parts: at("home_room", someone("old_man_joyful", 54, { size: 108 }), someone("man_green", 122, { size: 112 }), someone("rebekah_joyful", 206, { size: 108 }), put("silver_coins", 252, 196, 34, still), someone("abrahams_servant_joyful", 306, { size: 114, ...LEFT })) },
  { from: 58, words: "In the morning they ask Rebekah, “Will you go with this man?” “I will go,” she says.", seconds: 11, parts: at("home_room_2", someone("old_woman_standing", 62, { size: 108 }), someone("man_green", 130, { size: 112 }), someone("rebekah_hands_folded", 214, { size: 110, ...LEFT }), someone(SERVANT, 302, { size: 114, ...LEFT })) },
  { from: 61, words: "So Rebekah says goodbye to her family. She rides away on a camel, all the way to a new land.", seconds: ROAD, parts: ridesAway() },
  { from: 63, words: "One evening, Isaac goes out to the field to think. He looks up, and he sees camels coming!", seconds: SEES, parts: isaacSees() },
  { from: 64, words: "Rebekah sees Isaac too. She gets down from her camel and covers herself with her veil, and he comes to meet her.", seconds: MEETS, parts: theyMeet() },
  { from: 67, words: "Isaac marries Rebekah, and he loves her. He had been sad since his mother died, and now he is comforted.", seconds: 11, parts: at("green_pasture", paint(tent(292, 176, 1)), paint(shine(152, 124, 100, "#ffe9a8", 0.6), { loop: "glow" }), someone("isaac_grown", 116, { size: 116 }), someone("rebekah_laughing", 200, { size: 110, ...LEFT })) },
];

export const rebekahAtTheWell = (chapter) =>
  storybook(chapter, "rebekah", "Abraham's servant prays beside a well. Rebekah comes with her water jar, gives him a drink, and runs to water all his camels. Then she rides a long way to meet Isaac in the field at evening.", PAGES);
