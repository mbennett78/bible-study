// Ruth stays with Naomi, gathers barley in the field of Boaz, and becomes the great-grandmother of King David (Ruth 1-4).
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { MOMENT, fromTo, timeline, traveling, walking } from "./real-motion.js";
import { beam, shine } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const cries = { mood: "cry" };
const INK = "#5b3a1e";
const at = (place, ...parts) => [backdrop(place), ...parts];
const ROAD = "wilderness_desert_road";
const FIELD = "barley_field";
const HOME = "home_room";
const NIGHT = "hills_night";
const RUTH = "young_woman_standing_blue";
const RUTH_GLAD = "young_woman_joyful_blue";
const RUTH_SAD = "young_woman_worried_blue";
const NAOMI = "old_woman_standing";
const NAOMI_SAD = "old_woman_grieving";
const ORPAH = "young_woman_worried_rust";
const BOAZ = "man_green";

/* ---------- Things in the pictures ---------- */
const sheaf = (x, y = 188, size = 58) => put("sheaf_standing", x, y, size, still);
const stalk = (x, y, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path d="M0 0 Q -3 -15 2 -28" fill="none" stroke="#b98524" stroke-width="2.200" stroke-linecap="round"/><ellipse cx="3" cy="-32" rx="3.400" ry="7.500" fill="#edc04f" stroke="#a97a1f" stroke-width="1"/></g>`;
const heap = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-62 0 C -44 -8, -24 -46, 0 -48 C 26 -46, 44 -8, 62 0 Q 0 9 -62 0 Z" fill="#dfae48" stroke="${INK}" stroke-width="1.800"/><g fill="#f6d680">${Array.from({ length: 34 }, (_, i) => `<ellipse cx="${(((i * 37) % 80) - 40) * (0.35 + ((i * 7) % 10) / 16)}" cy="${-5 - ((i * 7) % 10) * 3.1}" rx="2.600" ry="1.300" transform="rotate(${(i * 40) % 90 - 45} ${(((i * 37) % 80) - 40) * (0.35 + ((i * 7) % 10) / 16)} ${-5 - ((i * 7) % 10) * 3.1})"/>`).join("")}</g></g>`;
const cloth = (x, y) => `<path d="M${x - 58} ${y - 12} h116 l 16 20 h-148 Z" fill="#e9d6ad" stroke="${INK}" stroke-width="1.800" stroke-linejoin="round"/><path d="M${x - 66} ${y - 2} h132" stroke="#b9713f" stroke-width="2" opacity=".6"/>`;

/* ---------- Ruth 1 ---------- */
const TRIP = 13;
const FAR = 330;
const leaveBethlehem = () => at(ROAD, ...traveling(TRIP, [["man_blue", 286 - FAR, 112], [NAOMI, 214 - FAR, 106], ["young_man_standing", 142 - FAR, 104], ["youth_rust", 76 - FAR, 96]], FAR, [0.2, 10.6]));
const setOutForHome = () => at(ROAD, ...traveling(TRIP, [[NAOMI, 254 - FAR, 108], [RUTH, 172 - FAR, 106], [ORPAH, 92 - FAR, 106]], FAR, [0.2, 10.6]));
const GOES = 12;
const orpahGoes = () => at("desert_dusk",
  someone(NAOMI_SAD, 120, { size: 110, ...cries }), someone(RUTH_SAD, 176, { size: 108, ...LEFT, ...cries }),
  walking(GOES, [put(ORPAH, 236, 194, 106, { ...still, ...cries })], [[1.600, 236, 194], [8.600, 420, 194]], { step: 0.6, hop: 1.600, held: [62, 0] }),
);
const ARRIVE = 13;
const arriveTogether = () => at(FIELD,
  someone("young_woman_standing_gold", 292, { size: 102, ...LEFT }), someone("young_woman_standing_plum", 340, { size: 102, ...LEFT }),
  ...traveling(ARRIVE, [[NAOMI, 196 - 270, 108], [RUTH, 124 - 270, 106]], 270, [0.2, 8.600]),
);

/* ---------- Ruth 2 ---------- */
const PICKS = 12;
const TIMES = [1.200, 4.600, 8];
// She bends down to each stalk, picks it up and lays it in her basket.
const gathers = () => at(FIELD, sheaf(38, 176, 62), someone("servant_female_basket", 312, { size: 92, y: 172 }),
  together([put(RUTH, 170, 194, 110, still)], {
    around: [170, 194], held: [0, 0, 1, 1, 0],
    at: timeline(PICKS)([0, ...TIMES.flatMap((t) => [t, t + 0.900, t + 1.300, t + 2.200]), PICKS], (t) => [0, 0, 1, 1, TIMES.some((s) => t >= s + 0.800 && t <= s + 1.400) ? 24 : 0]),
  }),
  put("grain_basket", 116, 196, 54, still),
  ...TIMES.map((start, i) => paint(stalk(0, 0), {
    around: [0, 0], pace: "linear", held: [232 + i * 8, 194, i ? 1 : 0, 1, 70],
    at: timeline(PICKS)([0, start + 1.100, ...fromTo(start + 1.200, start + 2.600, 8), start + 2.600 + MOMENT, PICKS], (t) => {
      const s = Math.max(0, Math.min(1, (t - start - 1.200) / 1.400));
      const from = 224 + i * 10;
      return [from + (118 - from) * s, 194 - 14 * Math.sin(Math.PI * s) - 24 * s, t > start + 2.600 ? 0 : 1, 1, 78 - 78 * s];
    }),
  })),
);
const COMES = 12;
const boazArrives = () => at(FIELD, someone("youth_rust", 214, { size: 96, ...LEFT }), sheaf(262), someone("servant_female_basket", 318, { size: 98, ...LEFT }),
  ...traveling(COMES, [[BOAZ, 110 - 200, 116]], 200, [0.300, 5.600]),
);
const DROPS = 12;
const FALLS = [1.400, 3.600, 5.800, 8];
const leaveSomeForRuth = () => at(FIELD, someone("youth_rust", 112, { size: 98 }), sheaf(152, 190, 64), someone(RUTH_GLAD, 292, { size: 108, ...LEFT }),
  ...FALLS.map((start, i) => paint(stalk(0, 0), {
    around: [0, 0], pace: "linear", held: [184 + i * 17, 195, 1, 1, 84],
    at: timeline(DROPS)([0, start, start + MOMENT, ...fromTo(start + 0.100, start + 1, 6), DROPS], (t) => {
      const s = Math.max(0, Math.min(1, (t - start) / 1));
      return [158 + (26 + i * 17) * s, 160 + 35 * s * s, t > start ? 1 : 0, 1, 10 + 74 * s];
    }),
  })),
);

/* ---------- Ruth 3 ---------- */
const TOSS = 12;
// A wooden fork with a long handle, held at (0, 0).
const FORK = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-14 -6 L 52 26 M52 26 q 12 -3 24 4 M52 26 q 9 4 20 13 M52 26 q 3 9 12 20" stroke="${INK}" stroke-width="6.400"/><path d="M-14 -6 L 52 26 M52 26 q 12 -3 24 4 M52 26 q 9 4 20 13 M52 26 q 3 9 12 20" stroke="#b07b42" stroke-width="3.600"/></g>`;
const THROWS = [0.800, 3.400, 6, 8.600];
const winnows = () => at("hills_dusk",
  paint(heap(232, 190, 0.900)), someone(BOAZ, 128, { size: 118 }),
  paint(FORK, { around: [0, 0], held: [146, 146, 1, 1, 0], at: timeline(TOSS)([0, ...THROWS.flatMap((t) => [t - 0.300, t + 0.150, t + 1.100]), TOSS], (t) => [146, 146, 1, 1, THROWS.some((s) => Math.abs(t - s - 0.150) < 0.010) ? -42 : 0]) }),
  ...THROWS.flatMap((start) => [
    // The good grain is heavy and falls back on the heap,
    paint(`<g fill="#f1c95c" stroke="#a97a1f" stroke-width=".600">${Array.from({ length: 22 }, (_, i) => `<ellipse cx="${Math.round(5.2 * Math.sqrt(i) * Math.cos(i * 2.4))}" cy="${Math.round(4 * Math.sqrt(i) * Math.sin(i * 2.4))}" rx="3.600" ry="2.200"/>`).join("")}</g>`, {
      around: [0, 0], pace: "linear", held: [0, 0, 0],
      at: timeline(TOSS)([0, start, start + MOMENT, ...fromTo(start + 0.100, start + 1.500, 9), start + 1.500 + MOMENT, TOSS], (t) => {
        const s = Math.max(0, Math.min(1, (t - start) / 1.500));
        return [196 + 34 * s, 146 - 260 * s * (0.940 - s), t > start && t <= start + 1.500 ? 1 : 0];
      }),
    }),
    // and the wind blows the light chaff away.
    paint(`<g stroke="#f5e6b8" stroke-width="1.400" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M${Math.round(8 * Math.sqrt(i) * Math.cos(i * 2.4))} ${Math.round(5 * Math.sqrt(i) * Math.sin(i * 2.4))} l5 -2"/>`).join("")}</g>`, {
      around: [0, 0], held: [0, 0, 0],
      at: timeline(TOSS)([0, start + 0.500, start + 0.600, start + 1.600, start + 2.500, TOSS], (t) => [t < start + 0.700 ? 216 : t < start + 2 ? 286 : 370, t < start + 0.700 ? 96 : 78, t > start + 0.550 && t < start + 2 ? 0.900 : 0]),
    }),
  ]),
);
const QUIET = 12;
const sleepsByTheGrain = () => at(NIGHT,
  paint(shine(292, 30, 60, "#eaf0ff", 0.500), { loop: "glow" }), paint(heap(66, 176, 0.900)),
  put("jacob_asleep", 156, 194, 150, { loop: "breathe" }),
  walking(QUIET, [put(RUTH, 390, 194, 102, { ...still, ...LEFT })], [[0.800, 390, 194], [7, 286, 194]], { step: 0.900, hop: 0.800, held: [-104, 0] }),
);
const POURS = 11;
const poursBarley = () => at("desert_road_dawn",
  someone(BOAZ, 112, { size: 116 }), someone(RUTH_GLAD, 258, { size: 108, ...LEFT }), put("grain_basket", 184, 196, 66, still),
  paint(shine(184, 164, 40, "#ffe9a8", 0.500), { loop: "glow" }),
);

/* ---------- Ruth 4 ---------- */
const SANDAL = `<g stroke="${INK}" stroke-width="1.600" stroke-linejoin="round"><path d="M-15 4 C -17 -2, -8 -3, 0 -2 C 8 -1, 17 -3, 16 3 C 15 8, -13 9, -15 4 Z" fill="#a8713f"/><path d="M-8 -1 C -7 -9, 0 -9, 2 -1 M4 -1 L 11 -6 L 13 0" fill="none" stroke="#6f4424" stroke-width="2.400"/></g>`;
const DEAL = 12;
const givesHisSandal = () => at("ancient_fortress_gate",
  someone(BOAZ, 118, { size: 116 }), someone("man_blue", 226, { size: 112, ...LEFT }), someone("elder_red", 318, { size: 108, ...LEFT }),
  paint(SANDAL, { around: [0, 0], held: [190, 124], at: timeline(DEAL)([0, 2, 3.600, 6.400, DEAL], (t) => [t < 3 ? 204 : 190, t < 3 ? 190 : 124, 1]) }),
);

const PAGES = {
  "RUT.1": [
    { from: 1, words: "There is not enough food in Bethlehem. So Naomi, her husband and their two sons go to live in the land of Moab.", seconds: TRIP, parts: leaveBethlehem() },
    { from: 3, words: "Naomi’s husband dies there. Her sons marry Orpah and Ruth, but later her sons die too. Naomi is very sad.", seconds: 11, hush: true, parts: at("hills_dusk", someone(ORPAH, 82, { size: 108 }), someone(NAOMI_SAD, 180, { size: 112, ...cries }), someone(RUTH_SAD, 278, { size: 108, ...LEFT })) },
    { from: 6, words: "Then Naomi hears that the LORD has given her people food again. She sets out for home, and Orpah and Ruth go with her.", seconds: TRIP, parts: setOutForHome() },
    { from: 8, words: "On the way Naomi stops. Go back to your own mothers, she tells them. She kisses them, and they all cry.", seconds: 11, parts: at("desert_dusk", someone(ORPAH, 84, { size: 108, ...cries }), someone(NAOMI_SAD, 180, { size: 112, ...cries }), someone(RUTH_SAD, 276, { size: 108, ...LEFT, ...cries })) },
    { from: 14, words: "Orpah kisses Naomi goodbye and goes home. But Ruth holds on to Naomi and will not let go.", seconds: GOES, parts: orpahGoes() },
    { from: 16, words: "“Wherever you go, I will go,” says Ruth, “and wherever you live, I will live; your people will be my people, and your God will be my God.”", seconds: 12, parts: at("desert_dusk", paint(beam(180, 190), { loop: "glow" }), someone(NAOMI, 138, { size: 114 }), someone(RUTH, 222, { size: 112, ...LEFT })) },
    { from: 19, words: "So they walk on together, all the way to Bethlehem. “Can this be Naomi?” ask the women. The barley is just ready to cut.", seconds: ARRIVE, parts: arriveTogether() },
  ],
  "RUT.2": [
    { from: 2, words: "Ruth wants to find food for them both. She will go to the fields and pick up the grain the workers leave behind.", seconds: 10, parts: at(HOME, someone(RUTH, 128, { size: 112 }), someone(NAOMI, 236, { size: 112, ...LEFT })) },
    { from: 3, words: "She bends down and picks up one stalk after another, all day long. The field belongs to a man named Boaz.", seconds: PICKS, parts: gathers() },
    { from: 4, words: "Here comes Boaz! “The LORD be with you,” he says to his workers. “The LORD bless you,” they answer.", seconds: COMES, parts: boazArrives() },
    { from: 5, words: "Boaz asks who the young woman is. She came back with Naomi, they tell him, and she has worked hard since morning.", seconds: 11, parts: at(FIELD, someone(BOAZ, 104, { size: 118 }), someone("youth_rust", 190, { size: 98, ...LEFT }), someone(RUTH, 312, { size: 94, y: 178, ...LEFT })) },
    { from: 8, words: "Boaz is kind to Ruth. Stay in my field, he tells her, where you will be safe. When you are thirsty, drink from our water jars.", seconds: 11, parts: at(FIELD, someone(BOAZ, 110, { size: 118 }), put("water_pitcher", 180, 196, 50, still), someone(RUTH_GLAD, 254, { size: 110, ...LEFT })) },
    { from: 14, words: "At mealtime he calls her over to eat with them. There is bread and roasted grain, and she has some left over for Naomi.", seconds: 11, parts: at(FIELD, sheaf(326, 176, 64), someone(RUTH_GLAD, 92, { size: 108 }), someone(BOAZ, 272, { size: 114, ...LEFT }), paint(cloth(182, 188)), put("flatbread_plate", 182, 194, 50, still)) },
    { from: 15, words: "Then Boaz tells his workers to drop some stalks on purpose, so that Ruth will find plenty!", seconds: DROPS, parts: leaveSomeForRuth() },
    { from: 18, words: "Ruth brings home a big load of barley. Naomi is so glad! Boaz is a close relative, she says. He is one who can help them.", seconds: 11, parts: at(HOME, someone(RUTH_GLAD, 108, { size: 112 }), put("grain_basket", 180, 196, 68, still), someone(NAOMI, 256, { size: 112, ...LEFT })) },
  ],
  "RUT.3": [
    { from: 1, words: "Naomi wants Ruth to have a happy home of her own. She tells her to put on her best clothes and go to see Boaz.", seconds: 11, parts: at(HOME, someone(NAOMI, 128, { size: 112 }), someone(RUTH, 236, { size: 112, ...LEFT })) },
    { from: 2, words: "Boaz is working with his barley. He tosses it up, and the wind blows the chaff away. The good grain falls back down.", seconds: TOSS, parts: winnows() },
    { from: 7, words: "That night Boaz lies down to sleep beside his heap of grain. Ruth comes very quietly and waits at his feet.", seconds: QUIET, parts: sleepsByTheGrain() },
    { from: 8, words: "In the middle of the night Boaz wakes up. Someone is there! “Who are you?” he asks. “I am your servant Ruth,” she says.", seconds: 11, parts: at(NIGHT, paint(heap(52, 178, 0.800)), someone("man_green_sad", 146, { size: 116 }), someone(RUTH, 262, { size: 108, ...LEFT })) },
    { from: 9, words: "She asks him to take care of her, as a close relative can. “Do not be afraid, my daughter,” says Boaz. He will do all he can.", seconds: 11, parts: at(NIGHT, paint(beam(190, 180, "#dfe6ff"), { loop: "glow" }), paint(heap(52, 178, 0.800)), someone(BOAZ, 146, { size: 116 }), someone(RUTH_GLAD, 250, { size: 108, ...LEFT })) },
    { from: 15, words: "Before it is light, he gives her barley to carry home, six measures of it! He does not want her to go home with empty hands.", seconds: POURS, parts: poursBarley() },
    { from: 16, words: "Ruth tells Naomi everything. Now wait, says Naomi. Boaz will not rest until he has settled it today.", seconds: 11, parts: at(HOME, someone(RUTH_GLAD, 108, { size: 112 }), put("grain_basket", 180, 196, 62, still), someone(NAOMI, 252, { size: 112, ...LEFT })) },
  ],
  "RUT.4": [
    { from: 1, words: "Boaz goes to the town gate. Another man is an even closer relative, so Boaz asks him first, in front of the elders.", seconds: 11, parts: at("ancient_fortress_gate", someone(BOAZ, 82, { size: 116 }), someone("man_blue", 172, { size: 112, ...LEFT }), someone("elder_red", 252, { size: 108, ...LEFT }), someone("old_man_joyful", 320, { size: 106, ...LEFT })) },
    { from: 6, words: "The other man cannot do it. He takes off his sandal and gives it to Boaz. In those days, that was how people made a promise sure.", seconds: DEAL, parts: givesHisSandal() },
    { from: 9, words: "Now Boaz can marry Ruth and take care of the family! “We are witnesses,” say the elders and all the people.", seconds: 11, parts: at("ancient_fortress_gate", someone("young_woman_joyful_gold", 52, { size: 102 }), someone(BOAZ, 136, { size: 118 }), someone("elder_red", 232, { size: 110, ...LEFT }), someone("old_man_joyful", 312, { size: 108, ...LEFT })) },
    { from: 13, words: "Boaz and Ruth are married, and the LORD gives them a baby boy!", seconds: 10, parts: at(HOME, paint(beam(184, 170), { loop: "glow" }), someone(RUTH_GLAD, 112, { size: 110 }), put("baby_in_basket", 184, 198, 74, still), someone(BOAZ, 262, { size: 118, ...LEFT })) },
    { from: 16, words: "Naomi holds the baby close and takes care of him. She was so sad before. Now her neighbors praise the LORD with her!", seconds: 11, parts: at(HOME, someone("young_woman_joyful_gold", 76, { size: 108 }), someone("sarah_infant_isaac", 180, { size: 124 }), someone("young_woman_joyful_plum", 284, { size: 108, ...LEFT })) },
    { from: 17, words: "They name him Obed. When he grows up he will have a son named Jesse, and Jesse will be the father of King David!", seconds: 11, parts: at("hills_dusk", paint(shine(184, 120, 110, "#fff0b8", 0.700), { loop: "glow" }), someone(RUTH_GLAD, 106, { size: 110 }), put("baby_in_basket", 184, 198, 74, still), someone(BOAZ, 262, { size: 116, ...LEFT })) },
  ],
};
const LABELS = {
  "RUT.1": "Naomi has lost her husband and her sons. Ruth will not leave her, and they walk to Bethlehem together, just when the barley is ready.",
  "RUT.2": "Ruth picks up the grain that the workers leave behind. The field belongs to Boaz, who is kind to her, and she brings a big load of barley home to Naomi.",
  "RUT.3": "Boaz sleeps beside his heap of grain. Ruth asks him to take care of her as a close relative, and he sends her home with barley.",
  "RUT.4": "At the town gate a man gives Boaz his sandal. Boaz and Ruth are married, and Naomi holds their baby, Obed, the grandfather of King David.",
};
export const ruthAndBoaz = (chapter) => storybook(chapter, `ruth-${chapter.slice(4)}`, LABELS[chapter], PAGES[chapter]);
