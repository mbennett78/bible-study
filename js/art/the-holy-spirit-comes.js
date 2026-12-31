// The day of Pentecost (Acts 2): the Holy Spirit comes, Peter tells the crowd about Jesus, and
// about three thousand people are baptized.
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { fromTo, timeline, traveling } from "./real-motion.js";
import { crowd as manyPeople, shine } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const TOWN = "ancient_city_street";
// The street full of people from many lands.
const fullTown = (mood, ...parts) => at(TOWN, paint(manyPeople(180, 150, 340, mood)), ...parts);
const INK = "#4a2c18";

/* ---------- The house ---------- */
const WIND = 12;
// Long soft curls of air that sweep through the room.
const gust = (y, s) => `<path transform="translate(0 ${y}) scale(${s})" d="M-150 6 C -100 -12, -50 14, 4 0 C 40 -10, 58 -26, 40 -36 C 26 -42, 14 -28, 26 -20" fill="none" stroke="#fffaf0" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>`;
const windFills = () => at("pentecost_waiting",
  ...[[44, 1, 0.4], [92, 0.8, 1.6], [26, 0.7, 2.8], [120, 1, 4], [62, 0.9, 5.4], [104, 0.75, 6.6], [36, 1, 7.8]].map(([y, s, start]) =>
    paint(gust(y, s), {
      held: [70 + y * 1.7, 0, y > 90 || y < 30 ? 0.8 : 0],
      at: timeline(WIND)([0, start, ...fromTo(start + 0.1, start + 3.4, 8), WIND], (t) => {
        const run = Math.max(0, Math.min(1, (t - start) / 3.4));
        return [-70 + run * 600, 9 * Math.sin(run * 7), run === 0 || run === 1 ? 0 : 0.9];
      }),
    }),
  ),
);
const FIRE = 13;
// Where the flames come to rest, one above each head: x, y and size.
const FLAMES = [[47.8, 51.5, 13], [86.6, 56, 13], [120.200, 43.500, 13], [167.800, 63, 17], [211, 46.500, 13], [254.600, 56.500, 12], [292.800, 49.500, 13], [24.200, 81, 17], [109.800, 92, 15], [263.800, 96, 16], [330.300, 78, 16]];
const flamesRest = () => at("pentecost_waiting",
  paint(shine(180, 8, 120, "#ffe9ae", 0.35), { held: [0, 0, 1], at: timeline(FIRE)([0, 1, 4, FIRE], (t) => [0, 0, t < 2 ? 0 : 1]) }),
  ...FLAMES.map(([x, y, size], i) => {
    const start = 1 + (i % 4) * 0.35;
    return put("small_flame", x, y, size * 1.15, {
      shade: false, ...still, around: [x, y], held: [0, 0, 1],
      at: timeline(FIRE)([0, start, start + 0.3, ...fromTo(start + 0.4, start + 2.6, 4), ...fromTo(start + 3, FIRE, 16)], (t) => {
        const fall = Math.max(0, Math.min(1, (t - start) / 2.6));
        const flicker = 1 + 0.09 * Math.sin(t * 5 + i * 1.7);
        return [(x - 180) * -0.3 * (1 - fall), -34 * (1 - fall) ** 2, t <= start ? 0 : 1, flicker, 3 * Math.sin(t * 3.1 + i)];
      }),
    });
  }),
);

// Some of the other eleven, close behind Peter.
const theEleven = () => together([["matthew", 20, 86], ["philip_apostle", 62, 88], ["andrew", 112, 88], ["thomas_red", 186, 86]].map(([name, x, size]) => put(name, x, 164, size, { loop: "" })));

/* ---------- The crowd ---------- */
const RUN = 12;
const theyCome = () => fullTown("calm",
  ...traveling(RUN, [["young_man_standing_gold", 24 - 230, 98, 184], ["nicodemus", 84 - 230, 106], ["young_woman_worried_plum", 142 - 230, 94, 186]], 230, [0.2, 4.6], { held: 230 }),
  ...traveling(RUN, [["father_red_sad", 222 + 230, 106, 186], ["ethiopian_eunuch_questioning", 282 + 230, 108], ["reuben_worried", 336 + 230, 100, 184]], -230, [0.8, 5.4], { held: -230, flip: true }),
);
const HEAR = 12;
// A word for God in three of the crowd's languages: Latin, Greek and Hebrew.
const says = (word, x, y, w, tail) => `<path d="M${x - 5} ${y + 8} L ${x + tail} ${y + 22} L ${x + 6} ${y + 8} Z" fill="#fffdf6" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="${x}" cy="${y}" rx="${w}" ry="12" fill="#fffdf6" stroke="${INK}" stroke-width="1.5"/><path d="M${x - 4} ${y + 9} h9" stroke="#fffdf6" stroke-width="4"/><text x="${x}" y="${y + 4.8}" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}" font-family="Georgia, 'Times New Roman', serif">${word}</text>`;
const ownWords = () => fullTown("glad",
  ...[["Deus", 62, 60, 25, 6, 0.6], ["Θεός", 142, 48, 25, -4, 1.8], ["אלהים", 226, 62, 27, -8, 3]].map(([word, x, y, w, tail, start]) =>
    paint(says(word, x, y, w, tail), { held: [0, 0, 1], at: timeline(HEAR)([0, start, start + 0.4, HEAR], (t) => [0, 0, t <= start ? 0 : 1]) })),
  someone("john_apostle", 66, { y: 188, size: 104 }), someone("peter_open", 136, { size: 112 }), someone("mary_magdalene_joyful", 208, { y: 188, size: 100 }),
  someone("ethiopian_eunuch_questioning", 274, { size: 108, ...LEFT }), someone("nicodemus", 332, { y: 188, size: 104, ...LEFT }),
);
const crowd = () => [someone("nicodemus", 232, { y: 186, size: 98, ...LEFT }), someone("ethiopian_eunuch", 292, { size: 104, ...LEFT }), someone("young_woman_standing_plum", 340, { y: 188, size: 92, ...LEFT })];

const PEOPLE = 14;
const manyBaptized = () => at("peter_baptizing_believers",
  // Rings spread on the water around them, and light plays on it.
  ...[0.4, 3.4, 6.4, 9.4].map((start) => paint(`<ellipse cx="120" cy="172" rx="60" ry="10" fill="none" stroke="#e6f7fa" stroke-width="1.500"/>`, {
    around: [120, 172], held: [0, 0, 0],
    at: timeline(PEOPLE)([0, start, start + 0.3, start + 3.4, PEOPLE], (t) => [0, 0, t > start && t < start + 1 ? 0.7 : 0, t <= start ? 1 : t > start + 1 ? 1.7 : 1.05]),
  })),
);

const PAGES = [
  { from: 1, words: "It is the day of Pentecost, a big feast in Jerusalem. The friends of Jesus are all together in one house.", seconds: 9, parts: at("pentecost_waiting") },
  { from: 2, words: "Suddenly there is a sound from heaven, like a mighty rushing wind! It fills the whole house.", seconds: WIND, parts: windFills() },
  { from: 3, words: "What look like little flames of fire come to rest on each of them. They are all filled with the Holy Spirit!", seconds: FIRE, parts: flamesRest() },
  { from: 5, words: "People from many lands are staying in Jerusalem. They hear the sound, and a crowd comes together.", seconds: RUN, parts: theyCome() },
  { from: 6, words: "The friends of Jesus tell about the wonders of God, and everyone hears it in his own language! “What does this mean?” the people ask.", seconds: HEAR, parts: ownWords() },
  { from: 13, words: "Some people make fun of them. But Peter stands up with the other eleven, and he speaks in a loud voice.", seconds: 11, parts: fullTown("calm", theEleven(), someone("john_apostle", 40, { y: 184, size: 98 }), someone("james_son_of_zebedee", 86, { y: 184, size: 100 }), someone("peter_open", 148, { size: 120 }), someone("man_green_angry", 250, { size: 108, ...LEFT }), someone("official_plum", 312, { size: 106, ...LEFT })) },
  { from: 16, words: "He tells them what God said through the prophet Joel: “And everyone who calls on the name of the Lord will be saved.”", seconds: 11, parts: fullTown("calm", someone("peter_open", 118, { size: 134 }), ...crowd()) },
  { from: 22, words: "Peter tells them about Jesus. He died on the cross. “But God raised Him from the dead,” and His friends have seen Him!", seconds: 11, parts: at("empty_tomb_sunrise") },
  { from: 37, words: "The people are very sorry. “Brothers, what shall we do?” they ask.", seconds: 10, parts: fullTown("worried", someone("peter_open_sad", 92, { size: 120 }), someone("father_red_sad", 196, { size: 112, ...LEFT }), someone("young_woman_worried_plum", 256, { size: 100, ...LEFT }), someone("reuben_worried", 316, { size: 110, ...LEFT })) },
  { from: 38, words: "“Repent and be baptized, every one of you, in the name of Jesus Christ for the forgiveness of your sins,” says Peter.", seconds: 11, parts: fullTown("calm", someone("peter_open", 132, { size: 134 }), ...crowd()) },
  { from: 38, words: "“And you will receive the gift of the Holy Spirit.” The promise is for them, for their children, and for people far away.", seconds: 11, parts: fullTown("calm", someone("peter_open", 78, { size: 118 }), someone("young_woman_joyful_gold", 176, { size: 102, ...LEFT }), someone("girl_joyful", 224, { size: 72, ...LEFT }), someone("boy_standing", 262, { size: 74, ...LEFT }), someone("ethiopian_eunuch", 318, { size: 108, ...LEFT })) },
  { from: 41, words: "Those who believe are baptized. About three thousand people are added that day!", seconds: PEOPLE, parts: manyBaptized() },
  { from: 42, words: "They keep learning from the apostles. They pray, break bread and spend time together.", seconds: 11, parts: at("early_believers_corinth_home") },
  { from: 44, words: "They share everything. Some even sell what they have, so that they can help anyone who is in need.", seconds: 11, parts: at(TOWN, someone("silas", 78, { size: 108 }), put("bread_basket", 128, 193, 46), someone("young_man_ragged", 184, { size: 100, ...LEFT }), someone("mary_magdalene_joyful", 252, { size: 102 }), put("grain_basket", 300, 193, 48), someone("old_woman_standing", 338, { size: 96, ...LEFT })) },
  { from: 46, words: "Every day they meet at the temple and eat together in their homes, with glad hearts, praising God. And every day more people are saved.", seconds: 11, parts: at("temple_courtyard", paint(manyPeople(180, 150, 340, "glad")), someone("john_apostle", 44, { size: 102 }), someone("young_woman_joyful_plum", 98, { size: 98 }), someone("peter_open", 166, { size: 116 }), someone("young_man_joyful_rust", 232, { size: 102, ...LEFT }), someone("girl_joyful", 276, { size: 70, ...LEFT }), someone("silas", 324, { size: 106, ...LEFT })) },
];
export const theHolySpiritComes = (chapter) =>
  storybook(chapter, "pentecost", "The friends of Jesus are together in one house. A sound like a strong wind fills it, and what looks like little flames rests on each of them. Then Peter tells the crowd about Jesus. Many believe and are baptized, and they share all they have.", PAGES);
