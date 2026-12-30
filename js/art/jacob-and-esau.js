// Jacob and Esau (Genesis 25, 27 and 28): the twins, the stew, the blessing, and the stairway in Jacob's dream.
import { backdrop, changes, paint, put, someone, storybook } from "./picture-book.js";
import { timeline, walking } from "./real-motion.js";
import { beam, shaded, shadow, shine, starlight, tent } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const FAR = 300;
const INK = "#4a2c18";
const edge = `stroke="${INK}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"`;
const at = (place, ...parts) => [backdrop(place), ...parts];
const CAMP = "wilderness_desert_road";
const HILLS = "hill_country_olive_fig_trees";
const camp = (x = 180) => paint(tent(x, 172, 1.7));

// Inside a tent: cloth walls with an opening that looks out on the land, a pole on each side and a rug.
const CLOTH = shaded(["#c79a68", "#a87849", "#7d5433"], (cloth) => `<path fill-rule="evenodd" d="M-4 -4 H 364 V 172 H -4 Z M112 172 C 116 104, 146 58, 180 40 C 214 58, 244 104, 248 172 Z" fill="${cloth}"/>`)
  + `<path d="M180 40 C 168 26, 172 10, 180 -4 M150 62 C 118 40, 96 18, 84 -4 M210 62 C 242 40, 264 18, 276 -4 M128 100 C 84 78, 40 52, -4 40 M232 100 C 276 78, 320 52, 364 40 M116 140 C 76 130, 36 118, -4 112 M244 140 C 284 130, 324 118, 364 112" fill="none" stroke="#6f4a2c" stroke-width="1.6" opacity=".5"/>
  <path d="M-4 22 C 60 44, 116 40, 180 14 C 244 40, 300 44, 364 22 V 34 C 300 56, 244 52, 180 26 C 116 52, 60 56, -4 34 Z" fill="#9c3f2e" opacity=".75"/><path d="M-4 30 C 60 52, 116 48, 180 22 C 244 48, 300 52, 364 30" fill="none" stroke="#e8c98d" stroke-width="2" stroke-dasharray="5 5"/>
  <path d="M112 172 C 116 104, 146 58, 180 40 C 214 58, 244 104, 248 172" fill="none" ${edge}/><path d="M44 172 V 4 M316 172 V 4" stroke="#6f4424" stroke-width="6" stroke-linecap="round"/>
  <path d="M-4 166 H 364 V 204 H -4 Z" fill="#b08a5c"/><path d="M34 172 H 326 L 350 200 H 10 Z" fill="#9c3f2e" ${edge}/><path d="M46 177 H 314 L 330 195 H 30 Z" fill="none" stroke="#e8c98d" stroke-width="1.6"/><path d="${Array.from({ length: 9 }, (_, i) => `M${58 + i * 30} 186 l7 -5 l7 5 l-7 5 Z`).join(" ")}" fill="#e3b566"/>`;
const inTent = (...parts) => at(CAMP, paint(CLOTH), ...parts);

/* ---------- The twins and the stew (Genesis 25) ---------- */
const BOW = `<path d="M0 -30 C 17 -20, 17 20, 0 30" fill="none" stroke="#7a4a26" stroke-width="3.4" stroke-linecap="round"/><path d="M0 -30 V 30" stroke="#efe3c8" stroke-width="1"/>`;
const bow = (x, y, turn = 14) => paint(`<g transform="translate(${x} ${y}) rotate(${turn}) scale(-1 1)">${BOW}</g>`);
const STEAM = `<path d="M-9 0 C -15 -8, -4 -14, -10 -24 M1 -3 C -5 -12, 7 -17, 1 -29 M11 0 C 5 -8, 17 -14, 11 -23" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>`;
const bowl = (food = "#b5502a") => `<path d="M-15 -7 H 15 C 14 3, 8 8, 0 8 C -8 8, -14 3, -15 -7 Z" fill="#b9793f" ${edge}/><ellipse cx="0" cy="-7" rx="15" ry="4.6" fill="${food}" ${edge}/><path d="M-6 -8 h2 M1 -6.4 h2 M6 -8 h2" stroke="#f0b45c" stroke-width="1.8" stroke-linecap="round"/>`;
const pot = (x, y) => [
  put("campfire", x, y + 4, 46, still), paint(shine(x, y - 8, 52, "#ffb545", 0.55), { loop: "glow" }),
  paint(`<g transform="translate(${x} ${y - 22})"><path d="M-22 -12 H 22 C 26 8, 14 18, 0 18 C -14 18, -26 8, -22 -12 Z" fill="#5d5049" ${edge}/><ellipse cx="0" cy="-12" rx="23" ry="6" fill="#b5502a" ${edge}/><path d="M-9 -13 h3 M1 -11 h3 M9 -13.5 h3" stroke="#f0b45c" stroke-width="2" stroke-linecap="round"/></g>`),
  paint(`<g transform="translate(${x} ${y - 38})">${STEAM}</g>`, { loop: "drift" }),
];
const HUNT = 11;
const growUp = () => at(HILLS,
  paint(tent(62, 170, 0.9)), someone("jacob_young", 112, { size: 104 }),
  walking(HUNT, [put("esau_young", 196, 194, 112, still), bow(168, 152)], [[1.6, 196, 194], [8.6, 292, 194]], { step: 0.55, hop: 2, held: [96, 0] }),
);
const HUNGRY = 11;
const comesHungry = () => at("hills_dusk",
  paint(tent(318, 170, 0.8)), ...pot(196, 190), someone("jacob_young", 270, { size: 110, ...LEFT }),
  walking(HUNGRY, [put("esau_young_worried", 100 - FAR, 194, 112, still), bow(72 - FAR, 152)], [[0.4, 100 - FAR, 194], [7.6, 112, 194]], { step: 0.7, hop: 1.6, held: [FAR + 12, 0] }),
);
const LEAVES = 12;
const goesAway = () => at("hills_dusk",
  paint(tent(62, 170, 0.8)), ...pot(166, 190), someone("jacob_young", 106, { size: 108 }), paint(`<g transform="translate(214 188)">${bowl("#7d4a30")}</g>`),
  walking(LEAVES, [put("esau_young", 254, 194, 112, still), bow(226, 152)], [[4.4, 254, 194], [11, 330, 194]], { step: 0.55, hop: 2, held: [40, 0] }),
);

/* ---------- The blessing (Genesis 27) ---------- */
const GOATS = 12;
const bringsGoats = () => at(CAMP,
  camp(292), someone("rebekah_standing", 292, { size: 110, ...LEFT }),
  walking(GOATS, [put("goat", 10 - FAR, 196, 62, still), put("goat", 66 - FAR, 198, 58, still)], [[0.6, 0, 194], [7.6, FAR + 84, 194]], { step: 0.42, hop: 1.8, inside: true, held: [FAR + 84, 0] }),
  walking(GOATS, [put("jacob_young_worried", 60 - FAR, 194, 110, still)], [[0.4, 60 - FAR, 194], [7.4, 50, 194]], { step: 0.52, hop: 1.8, held: [FAR - 10, 0] }),
);
const DRESSES = 12;
const goatSkins = () => at(CAMP,
  camp(180), someone("rebekah_joyful", 112, { size: 112 }),
  ...changes("jacob_young_worried", "jacob_in_skins", 224, [38, 48], { size: 114 }),
);
const BLESSES = 13;
const blesses = () => inTent(
  paint(beam(176, 190, "#ffe9b0"), { loop: "glow" }), someone("isaac_old", 126, { size: 122 }), someone("jacob_in_skins", 236, { size: 112, ...LEFT }),
);
const HUNTER = 12;
const hunterReturns = () => inTent(
  someone("isaac_old_worried", 270, { size: 120, ...LEFT }),
  walking(HUNTER, [put("esau_young", 70 - FAR, 196, 114, still), paint(`<g transform="translate(${106 - FAR} 158)">${bowl()}</g>`), paint(`<g transform="translate(${106 - FAR} 148) scale(.7)">${STEAM}</g>`)], [[0.6, 70 - FAR, 196], [6.6, 128, 196]], { step: 0.5, hop: 2.2, held: [FAR + 58, 0] }),
);

/* ---------- The stairway (Genesis 28) ---------- */
const JOURNEY = 12;
const longWalk = () => at("desert_dusk",
  walking(JOURNEY, [put("jacob_sad", 20, 194, 116, still)], [[0.3, 20, 194], [11.4, 262, 194]], { step: 0.6, hop: 2, held: [160, 0] }),
);
const SUNSET = 11;
const liesDown = () => at("desert_night",
  paint(starlight(), { loop: "twinkle" }), paint(shadow(0.3), { held: [0, 0, 0.5], at: timeline(SUNSET)([0, SUNSET], (t) => [0, 0, t < 1 ? 0 : 1]) }),
  put("jacob_asleep_on_stone", 180, 202, 176, { loop: "breathe" }),
);
// The stairway narrows as it climbs: [half its width, height] at each step.
const STEPS = Array.from({ length: 17 }, (_, i) => [62 * 0.905 ** i, 186 - 196 * (1 - 0.905 ** i) / (1 - 0.905 ** 17)]);
const STAIRWAY = shaded([["#fffbe6", 0.95], ["#ffe9a8", 0.9], ["#f2c766", 0.88]], (gold) => STEPS.slice(0, -1).map(([w, y], i) => {
  const [w2, y2] = STEPS[i + 1];
  return `<path d="M${216 - w} ${y.toFixed(1)} H ${216 + w} L ${216 + w2} ${(y - (y - y2) * 0.42).toFixed(1)} H ${216 - w2} Z" fill="#fff8d8" opacity=".95"/><path d="M${216 - w2} ${(y - (y - y2) * 0.42).toFixed(1)} H ${216 + w2} V ${y2.toFixed(1)} H ${216 - w2} Z" fill="${gold}" stroke="#d9a441" stroke-width=".7"/>`;
}).join(""));
const DREAM = 16;
const angel = (x, y, s, x2, y2, s2, flip) => walking(DREAM, [put("angel_standing", x, y, 76, { ...still, flip })], [[0, x, y, s], [DREAM, x2, y2, s2]], { step: 0.8, hop: 1.4, held: [(x2 - x) / 2, (y2 - y) / 2, 1, (s + s2) / 2] });
const heaven = () => [
  backdrop("hills_night"), paint(starlight(), { loop: "twinkle" }), paint(shine(216, 0, 130, "#fff3c4", 0.95), { loop: "glow" }), paint(beam(216, 150)), paint(STAIRWAY),
];
const dream = () => [
  ...heaven(),
  angel(230, 44, 0.38, 240, 118, 0.7, true), angel(204, 92, 0.6, 210, 22, 0.28), angel(236, 120, 0.72, 252, 180, 0.98, true), angel(182, 178, 0.98, 198, 84, 0.56),
  put("jacob_asleep_on_stone", 86, 202, 150, { loop: "breathe" }),
];
const PROMISE = 14;
const promise = () => [
  ...heaven(), paint(beam(150, 260, "#fff3c4"), { held: [0, 0, 1], at: timeline(PROMISE)([0, 1, 4, PROMISE], (t) => [0, 0, t < 2 ? 0 : 1]) }),
  put("jacob_asleep_on_stone", 86, 202, 150, { loop: "breathe" }),
];
const ROCK = `<path d="M-15 0 C -19 -20, -17 -48, -9 -60 C -4 -66, 7 -65, 11 -57 C 18 -42, 19 -18, 15 0 Z" fill="#a89b8a" ${edge}/><path d="M-9 -58 C -13 -40, -13 -20, -10 -3" fill="none" stroke="#c9bdaa" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M4 -46 l5 7 l-3 7 M2 -20 l6 5" fill="none" stroke="#776a5c" stroke-width="1.6"/>`;
const OIL = `<path d="M-8 -60 C -4 -66, 7 -65, 11 -57 C 12 -48, 8 -46, 7 -34 C 6 -28, 3 -28, 2 -36 C 1 -44, -2 -44, -3 -30 C -4 -22, -8 -24, -8 -34 Z" fill="#f2c14a" opacity=".85"/>`;
const PILLAR = 13;
const setsUpStone = () => at("desert_road_dawn",
  someone("jacob", 146, { size: 122 }),
  paint(ROCK, { around: [0, 0], held: [226, 194, 1, 0.84, 0], at: timeline(PILLAR)([0, 1, 3.4, PILLAR], (t) => [226, t < 2 ? 184 : 194, 1, 0.84, t < 2 ? 88 : 0]) }),
  paint(`<g transform="translate(226 194) scale(.84)">${OIL}</g>`, { held: [0, 0, 1], at: timeline(PILLAR)([0, 6.8, 8.6, PILLAR], (t) => [0, 0, t < 7 ? 0 : 1]) }),
  paint('<path d="M211 122 C 219 123, 224 129, 225 142" fill="none" stroke="#f2c14a" stroke-width="3.4" stroke-linecap="round"/>', { held: [0, 0, 0], at: timeline(PILLAR)([0, 6, 6.3, 9.6, 10, PILLAR], (t) => [0, 0, t > 6.1 && t < 9.8 ? 1 : 0]) }),
  paint(`<path d="M-8 -12 C -15 -2, -12 14, 0 14 C 12 14, 15 -2, 8 -12 L 7 -18 H -7 Z" fill="#c4703c" ${edge}/><path d="M-6 -13 H 6" stroke="${INK}" stroke-width="1.4"/>`, { around: [0, 0], held: [190, 130, 0, 0.8, 0], at: timeline(PILLAR)([0, 4.2, 4.6, 5.2, 6, 9.8, 10.6, 11.2, 11.6, PILLAR], (t) => [t > 5.5 && t < 10 ? 196 : 186, t > 5.5 && t < 10 ? 122 : 142, t < 4.4 || t > 11.4 ? 0 : 1, 0.8, t > 5.5 && t < 10 ? 78 : 0]) }),
);

const PAGES = {
  "GEN.25": [
    { from: 21, words: "Isaac and Rebekah have no children. Isaac prays for Rebekah, and God hears his prayer. She is going to have twins!", seconds: 10, parts: at(CAMP, camp(180), paint(beam(180, 180), { loop: "glow" }), someone("old_man_joyful", 118, { size: 118 }), someone("rebekah_joyful", 238, { size: 110, ...LEFT })) },
    { from: 22, words: "The babies push and push inside her. God tells Rebekah that two nations will come from her sons, and the older will serve the younger.", seconds: 11, parts: at(HILLS, paint(beam(180, 170), { loop: "glow" }), someone("rebekah_worried", 180, { size: 122 })) },
    { from: 25, words: "Esau is born first. He is red and hairy all over! Then comes his brother, holding on to Esau’s heel. They name him Jacob.", seconds: 11, parts: at(CAMP, camp(180), someone("old_man_joyful", 62, { size: 116 }), someone("rebekah_joyful", 302, { size: 110, ...LEFT }), put("baby_esau_in_basket", 150, 198, 70, { loop: "sway" }), put("baby_in_basket", 216, 198, 66, { loop: "sway", wait: 2 })) },
    { from: 27, words: "The boys grow up. Esau loves the open fields, and he is a good hunter. Jacob is quiet and likes to stay near the tents.", seconds: HUNT, parts: growUp() },
    { from: 29, words: "One day Jacob is cooking red stew. Esau comes in from the field, tired and very, very hungry. “Let me eat some of that red stew,” he says.", seconds: HUNGRY, parts: comesHungry() },
    { from: 31, words: "“First sell me your birthright,” says Jacob. That is the special place of the firstborn son. Esau is so hungry that he says yes.", seconds: 11, parts: [backdrop("esau_sells_birthright")] },
    { from: 34, words: "Esau eats the bread and stew, and then he gets up and goes away. He acts as if his birthright does not matter at all.", seconds: LEAVES, parts: goesAway() },
  ],
  "GEN.27": [
    { from: 1, words: "Now Isaac is old, and his eyes are too weak to see. He asks Esau to hunt and cook his favorite food. Then he will bless Esau.", seconds: 11, parts: inTent(someone("isaac_old", 116, { size: 122 }), someone("esau_young", 248, { size: 116, ...LEFT }), bow(276, 152, 166)) },
    { from: 5, words: "Rebekah hears every word. She wants Jacob to get the blessing, so she makes a plan. “Listen to my voice,” she tells Jacob.", seconds: 10, parts: at(CAMP, camp(180), someone("rebekah_standing", 124, { size: 112 }), someone("jacob_young_worried", 238, { size: 114, ...LEFT })) },
    { from: 11, words: "Jacob is worried. Esau’s arms are hairy, and his are smooth! What if his father touches him? But he goes and gets two young goats.", seconds: GOATS, parts: bringsGoats() },
    { from: 15, words: "Rebekah cooks the food. She dresses Jacob in Esau’s best clothes, and puts goat skins on his hands and neck so he will feel hairy.", seconds: DRESSES, parts: goatSkins() },
    { from: 18, words: "“I am Esau,” Jacob tells his father. That is a lie. Isaac touches him. “The voice is the voice of Jacob, but the hands are the hands of Esau.”", seconds: 13, parts: [backdrop("jacob_receives_isaac_blessing")] },
    { from: 26, words: "Isaac eats the food and smells Esau’s clothes. So he gives Jacob the blessing: “May God give to you the dew of heaven and the richness of the earth.”", seconds: BLESSES, parts: blesses() },
    { from: 30, words: "Jacob has just left when Esau comes home with his tasty food. “Who are you?” asks Isaac. Isaac shakes all over. He knows he was tricked.", seconds: HUNTER, parts: hunterReturns() },
    { from: 34, words: "Esau cries out loud. “Bless me too, O my father!” But the blessing has already been given to Jacob.", seconds: 11, parts: [backdrop("esau_discovers_blessing", { hush: true })] },
    { from: 41, words: "Esau is very angry. He plans to kill his brother Jacob one day.", seconds: 9, parts: at("hills_dusk", someone("esau_young_angry", 180, { size: 126, mood: "blush" })) },
    { from: 42, words: "Rebekah finds out. “Flee at once to my brother Laban,” she tells Jacob. He must stay there until Esau is not angry anymore.", seconds: 10, parts: at(CAMP, camp(180), someone("rebekah_worried", 124, { size: 112 }), someone("jacob_young_worried", 238, { size: 114, ...LEFT })) },
  ],
  "GEN.28": [
    { from: 1, words: "Isaac blesses Jacob and sends him far away, to find a wife in his mother’s family.", seconds: 10, parts: inTent(someone("isaac_old", 116, { size: 122 }), someone("jacob_sad", 246, { size: 118, ...LEFT })) },
    { from: 10, words: "Jacob walks and walks, a long way from home. He is all alone.", seconds: JOURNEY, parts: longWalk() },
    { from: 11, words: "The sun goes down. Jacob puts a stone under his head for a pillow, and he lies down to sleep.", seconds: SUNSET, parts: liesDown() },
    { from: 12, words: "Jacob has a dream! He sees a stairway from the earth all the way up to heaven, and God’s angels are going up and down on it.", seconds: DREAM, parts: dream() },
    { from: 13, words: "God speaks from the top. “I am with you, and I will watch over you wherever you go, and I will bring you back to this land.”", seconds: PROMISE, parts: promise() },
    { from: 16, words: "Jacob wakes up, amazed and afraid. “Surely the LORD is in this place, and I was unaware of it.”", seconds: 10, parts: at("desert_night", paint(starlight(), { loop: "twinkle" }), paint(shine(180, 120, 120, "#fff3c4", 0.5), { loop: "glow" }), someone("jacob_sad", 180, { size: 124 })) },
    { from: 18, words: "Early in the morning, Jacob stands his stone up tall and pours oil on top. He names the place Bethel, and that means “house of God.”", seconds: PILLAR, parts: setsUpStone() },
    { from: 20, words: "Jacob makes a promise. If God brings him safely home, the LORD will be his God, and he will give God a tenth of all he has.", seconds: 11, parts: at("desert_road_dawn", paint(shine(180, 40, 150, "#ffe9a8", 0.8), { loop: "glow" }), paint(`<g transform="translate(236 194) scale(.84)">${ROCK}${OIL}</g>`), someone("jacob", 148, { size: 122 })) },
  ],
};
const LABELS = {
  "GEN.25": "Isaac and Rebekah have twin boys, Esau and Jacob. Esau loves to hunt, and Jacob stays by the tents. One day Esau is so hungry that he trades his birthright to Jacob for some stew.",
  "GEN.27": "Isaac is old and cannot see. Jacob pretends to be his brother Esau, and he gets the blessing. Esau comes home and cries, and then he is angry, so Jacob has to go away.",
  "GEN.28": "Jacob walks alone and lies down with a stone for a pillow. He dreams of a stairway reaching up to heaven, with angels going up and down. God promises to be with him.",
};
const NAMES = { "GEN.25": "stew", "GEN.27": "blessing", "GEN.28": "ladder" };
export const jacobAndEsau = (chapter) => storybook(chapter, NAMES[chapter], LABELS[chapter], PAGES[chapter]);
