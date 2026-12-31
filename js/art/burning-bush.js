// Moses and the burning bush (Exodus 3 and 4): the bush that does not burn up, the signs, and the way back to Egypt.
import { seenFrom } from "./camera.js";
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { makingBricks } from "./baby-moses.js";
import { onFoot, timeline, walking } from "./real-motion.js";
import { beam, shine, tent } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const desert = (...parts) => at("wilderness_desert_road", ...parts);

/* ---------- The bush ---------- */
// A painted bush in painted fire, on the right, with the path that leads up to it. The light of the fire flickers.
const placed = (x, y, s, svg) => `<g transform="translate(${x} ${y}) scale(${s})">${svg}</g>`;
const SPARKS = [[232, 34, 1.5], [266, 20, 1.7], [300, 38, 1.4], [250, 52, 1.2], [318, 62, 1.3]];
const holyGround = (...parts) => at(
  "burning_bush",
  paint(shine(268, 96, 104, "#ffd27a", 0.4), { loop: "flicker", light: true }),
  paint(SPARKS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffe08a"/>`).join(""), { loop: "twinkle", light: true }),
  ...parts,
);
// Nearer to the bush, for the moments when they talk.
const near = (name, options) => [together(holyGround(put(name, 122, 194, 124, options)), { around: [230, 150], at: { 0: [-34, -6, 1, 1.3] } })];
const SANDALS = put("sandals", 50, 199, 48, still);
const barefoot = (name, x = 122, options) => [SANDALS, someone(name, x, { size: 124, ...options })];

/* ---------- The flock ---------- */
const FLOCK = 13;
const leadsTheFlock = () => desert(
  put("mount_sinai", 276, 136, 150, { shade: false, loop: "" }),
  ...[[-6, 176, 44], [34, 190, 52], [-42, 192, 50], [78, 178, 44]].map(([x, y, size], i) =>
    walking(FLOCK, onFoot(FLOCK, i === 2 ? "goat" : "sheep", x - 60, y, size, [0.3 + i * 0.3, 8.6 + i * 0.3]), [[0.3 + i * 0.3, x - 60, y], [8.6 + i * 0.3, x + 52, y]], { step: 0.44 + i * 0.03, hop: 1.8, held: [112, 0] }),
  ),
  walking(FLOCK, [put("moses_staff_solemn", 84, 194, 122, still)], [[0.3, 84, 194], [8.6, 196, 194]], { step: 0.62, hop: 1.6, held: [112, 0] }),
);
const GOES = 11;
const goesToLook = () => holyGround(
  put("lamb", 40, 178, 46, LEFT), put("lamb", 78, 190, 50), put("goat", 16, 194, 50),
  walking(GOES, [put("moses_staff_solemn", 70, 194, 122, still)], [[1.4, 70, 194], [7, 162, 194]], { step: 0.62, hop: 1.6, held: [80, 0] }),
);

/* ---------- The signs ---------- */
// The staff lies along the ground, its crook to the right.
const STAFF = `<g fill="none" stroke-linecap="round"><path d="M-40 0 H 26 C 40 0, 42 -14, 32 -15 C 26 -15, 25 -9, 28 -8" stroke="#4a2c18" stroke-width="7.4"/><path d="M-40 0 H 26 C 40 0, 42 -14, 32 -15 C 26 -15, 25 -9, 28 -8" stroke="#a8743f" stroke-width="4.4"/></g>`;
// Seen only between two moments.
const shows = (seconds, from, to) => ({
  at: timeline(seconds)([0, from - 0.05, from + 0.05, to - 0.05, to + 0.05, seconds].filter((t, i, all) => t >= 0 && t <= seconds && all.indexOf(t) === i), (t) => [0, 0, t > from && t < to ? 1 : 0]),
});
const flash = (seconds, x, y, when) => paint(shine(x, y, 52, "#fff3b8", 1), { around: [x, y], held: [0, 0, 0], at: timeline(seconds)([0, when - 0.4, when, when + 1.1, seconds], (t) => [0, 0, t === when ? 1 : 0, t === when ? 1.1 : 0.6]) });
const SNAKE = 12;
const [DROPS, LANDS, TURNS] = [1.6, 2.2, 3.6];
const staffToSnake = () => holyGround(
  SANDALS,
  put("moses_barefoot", 122, 194, 124, { ...still, held: [0, 0, 0], ...shows(SNAKE, -1, DROPS) }),
  // He runs from it.
  walking(SNAKE, [put("moses_startled", 122, 194, 124, { ...still, held: [0, 0, 1], ...shows(SNAKE, DROPS, SNAKE + 1) })], [[TURNS + 0.3, 122, 194], [TURNS + 1.8, 66, 194]], { step: 0.3, hop: 5, held: [-56, 0] }),
  paint(placed(188, 192, 1, STAFF), {
    around: [188, 192],
    held: [0, 0, 0],
    at: timeline(SNAKE)([0, DROPS - 0.05, DROPS + 0.05, LANDS, LANDS + 0.14, LANDS + 0.28, TURNS, TURNS + 0.1, SNAKE], (t) => (t < DROPS ? [-46, -54, 0, 1, -76] : t < LANDS ? [-46, -54, 1, 1, -76] : [0, t > LANDS && t < LANDS + 0.2 ? -5 : 0, t > TURNS ? 0 : 1, 1, 0])),
  }),
  flash(SNAKE, 188, 176, TURNS),
  put("serpent", 188, 197, 74, { around: [188, 197], held: [0, 0, 1], at: timeline(SNAKE)([0, TURNS, TURNS + 0.1, TURNS + 0.9, SNAKE], (t) => [0, 0, t > TURNS ? 1 : 0, t > TURNS + 0.5 ? 1 : 0.6]) }),
);
const CATCH = 11;
const [REACHES, AGAIN] = [2.6, 4.2];
const snakeToStaff = () => holyGround(
  SANDALS,
  walking(CATCH, [put("moses_startled", 74, 194, 124, { ...still, held: [0, 0, 0], ...shows(CATCH, -1, AGAIN) })], [[0.8, 74, 194], [REACHES, 128, 194]], { step: 0.6, hop: 1.8, held: [0, 0] }),
  put("serpent", 200, 197, 74, { ...still, held: [0, 0, 0], ...shows(CATCH, -1, AGAIN) }),
  flash(CATCH, 176, 160, AGAIN),
  put("moses_barefoot", 128, 194, 124, { held: [0, 0, 1], ...shows(CATCH, AGAIN, CATCH + 1) }),
);
const HAND = 13;
const whiteHand = () => holyGround(
  SANDALS,
  put("moses_startled", 122, 194, 124, { ...still, held: [0, 0, 0], at: timeline(HAND)([0, 2.4, 3.2, 7.4, 8.4, HAND], (t) => [0, 0, t >= 3.2 && t <= 7.4 ? 0 : 1]) }),
  put("moses_startled_white_hand", 122, 194, 124, { ...still, held: [0, 0, 1], at: timeline(HAND)([0, 2.3, 2.4, 8.4, 8.5, HAND], (t) => [0, 0, t >= 2.4 && t <= 8.4 ? 1 : 0]) }),
  flash(HAND, 88, 118, 2.8),
  flash(HAND, 88, 118, 7.9),
);

/* ---------- Back to Egypt ---------- */
const ROAD = 13;
const family = [["donkey", 0, 88], ["boy_standing", -44, 80], ["samuel_boy", -80, 74], ["young_woman_joyful_gold", -126, 106]];
const setsOut = () => desert(
  ...family.map(([name, x, size], i) => walking(ROAD, onFoot(ROAD, name, x + 90, 193, size, [0.3 + i * 0.2, 9 + i * 0.2]), [[0.3 + i * 0.2, x + 90, 193], [9 + i * 0.2, x + 190, 193]], { step: 0.5 + i * 0.05, hop: 2, held: [100, 0] })),
  walking(ROAD, [put("moses_staff_solemn", 160, 194, 120, still)], [[0.3, 160, 194], [9, 260, 194]], { step: 0.62, hop: 1.6, held: [100, 0] }),
);
const MEET = 11;
const aaronComes = () => desert(
  put("mount_sinai", 180, 138, 150, { shade: false, loop: "" }),
  walking(MEET, [put("moses_staff_solemn", 70, 194, 120, still)], [[0.4, 70, 194], [4.6, 142, 194]], { step: 0.58, hop: 1.8, held: [72, 0] }),
  walking(MEET, [put("elder_red", 330, 194, 116, { ...LEFT, ...still })], [[0.4, 330, 194], [4.6, 206, 194]], { step: 0.44, hop: 2.4, held: [-124, 0] }),
);
const BOWS = 12;
const theyBow = () => desert(
  paint(beam(180, 220), { loop: "glow" }),
  someone("moses_staff_solemn", 60, { size: 118 }),
  ...[["young_man_kneeling_rust", 146], ["young_man_kneeling_blue", 214], ["young_man_kneeling_green", 282], ["young_man_kneeling_plum", 334]].map(([name, x], i) =>
    put(name, x, 192 + (i % 2) * 4, 88, { ...LEFT, ...still, around: [x, 192], held: [0, 0, 1, 1, -9], at: timeline(BOWS)([0, 1.6 + i * 0.5, 3.2 + i * 0.5, 8.6 + i * 0.2, 10.4 + i * 0.2, BOWS], (t) => [0, 0, 1, 1, t >= 3 && t <= 9.4 ? -14 : 0]) }),
  ),
);

const PAGES = {
  "EXO.3": [
    { from: 1, words: "Moses takes care of sheep for Jethro, his wife’s father. One day he leads them far across the desert, to Horeb, the mountain of God.", seconds: FLOCK, parts: leadsTheFlock() },
    { from: 2, words: "Moses sees a bush on fire. But look! It does not burn up. Its leaves are still green.", seconds: 10, parts: holyGround(put("lamb", 32, 178, 46), put("goat", 18, 196, 50), someone("moses_staff_solemn", 110, { size: 122 })) },
    { from: 3, words: "“I must go over and see this marvelous sight,” he says. “Why is the bush not burning up?”", seconds: GOES, parts: goesToLook() },
    { from: 4, words: "God calls to him from inside the bush, “Moses, Moses!” “Here I am,” Moses answers.", seconds: 10, parts: near("moses_staff_worried") },
    { from: 5, words: "“Take off your sandals,” God says, “for the place where you are standing is holy ground.” So Moses stands there in his bare feet.", seconds: 11, parts: holyGround(...barefoot("moses_barefoot")) },
    { from: 6, words: "“I am the God of your father, the God of Abraham, the God of Isaac, and the God of Jacob.” Moses hides his face. He is afraid to look at God.", seconds: 11, parts: holyGround(...barefoot("moses_hides_face", 126, { size: 118 })) },
    { from: 7, words: "God has seen how His people are hurting in Egypt. “I have heard them crying out,” He says. “I have come down to rescue them.”", ...makingBricks() },
    { from: 10, words: "“Therefore, go!” God says. “I am sending you to Pharaoh to bring My people the Israelites out of Egypt.”", seconds: 10, parts: holyGround(...barefoot("moses_barefoot")) },
    { from: 11, words: "“Who am I, that I should go to Pharaoh?” Moses asks. “I will surely be with you,” God says.", seconds: 10, parts: [seenFrom([180, 100, 1], [168, 104, 1.25], [backdrop("moses_kneels_by_bush")])] },
    { from: 13, words: "Moses asks what God’s name is. “I AM WHO I AM,” God says. He is the LORD. “This is My name forever.”", seconds: 11, parts: [...near("moses_hides_face", { ...still, loop: "breathe" }), paint(beam(250, 220, "#fff3c4"), { loop: "glow" })] },
    { from: 19, words: "God knows the king of Egypt will say no. But God will do great wonders there, and then the king will let His people go.", seconds: 10, parts: at("egypt_hall", someone("pharaoh_angry", 180, { size: 124 })) },
  ],
  "EXO.4": [
    { from: 1, words: "“What if they do not believe me or listen to my voice?” Moses asks.", seconds: 10, parts: holyGround(...barefoot("moses_barefoot_worried")) },
    { from: 2, words: "God tells him to throw his staff on the ground. It turns into a snake, and Moses runs from it!", seconds: SNAKE, parts: staffToSnake() },
    { from: 4, words: "“Stretch out your hand and grab it by the tail,” God says. Moses catches it, and it is a staff again.", seconds: CATCH, parts: snakeToStaff() },
    { from: 6, words: "Moses puts his hand inside his cloak. When he takes it out, it is sick and white as snow! He puts it back in, and God makes it well.", seconds: HAND, parts: whiteHand() },
    { from: 10, words: "“I am slow of speech and tongue,” Moses says. God asks him, “Who gave man his mouth?” God made him, and God will help him speak.", seconds: 11, parts: near("moses_barefoot_worried") },
    { from: 13, words: "“Please, Lord, send someone else.” Now God is angry with Moses. But He says that Moses’ brother, Aaron, will speak for him.", seconds: 11, parts: [seenFrom([112, 96, 2.1], [170, 100, 1.2], holyGround(...barefoot("moses_barefoot_worried")))] },
    { from: 18, words: "Moses asks Jethro if he may go back to his people. “Go in peace,” Jethro says.", seconds: 10, parts: desert(paint(tent(304, 172, 0.95)), put("lamb", 32, 190, 48), someone("moses_staff_solemn", 112, { size: 120 }), someone("old_man_joyful", 218, { size: 114, ...LEFT })) },
    { from: 20, words: "Moses sets out for Egypt with his wife, his sons and a donkey. In his hand is the staff of God.", seconds: ROAD, parts: setsOut() },
    { from: 27, words: "God sends Aaron into the desert to meet his brother. Aaron finds Moses at the mountain of God and kisses him.", seconds: MEET, parts: aaronComes() },
    { from: 28, words: "Moses tells Aaron everything God said, and all about the signs.", seconds: 10, parts: at("desert_dusk", put("campfire", 180, 196, 56, { loop: "flicker" }), someone("moses_staff_solemn", 104, { size: 120 }), someone("elder_red", 254, { size: 116, ...LEFT })) },
    { from: 29, words: "In Egypt they call the leaders of Israel together. Aaron tells them all that God said, and they see the signs.", seconds: 10, parts: desert(someone("moses_staff_solemn", 50, { size: 118 }), someone("elder_red", 116, { size: 114 }), someone("man_blue", 210, { size: 108, ...LEFT }), someone("old_man_joyful", 270, { size: 106, ...LEFT }), someone("man_green", 328, { size: 108, ...LEFT })) },
    { from: 31, words: "The people believe! The LORD has seen how much they are hurting. They bow down and worship Him.", seconds: BOWS, parts: theyBow() },
  ],
};
const LABELS = {
  "EXO.3": "Moses is watching his sheep when he sees a bush full of fire that does not burn up. God calls his name. Moses takes off his sandals and hides his face, and God sends him to bring His people out of Egypt.",
  "EXO.4": "God gives Moses signs: his staff becomes a snake and a staff again, and his hand turns white and is made well. Moses goes back to Egypt with his brother Aaron, and the people believe.",
};
export const burningBushStory = (chapter) => storybook(chapter, "bush", LABELS[chapter], PAGES[chapter]);
