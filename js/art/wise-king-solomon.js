// Wise King Solomon (1 Kings 3): God gives him a wise heart, and then he finds out who a baby's real
// mother is. The king's order (3:25) is told as the words that brought the truth out, and nobody
// comes near the baby with the sword.
import { pouringHorn } from "./david-is-chosen.js";
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { MOMENT, timeline, traveling, walking } from "./real-motion.js";
import { altar, beam, crowd, dreamCloud, flames, shine, tent } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const HALL = "stone_hall";
const MOTHER = "young_woman_worried_plum";
const OTHER = "young_woman_worried_gold";

// He sleeps in a tent at Gibeon, where he went to worship (3:4-5).
const asleep = (...dream) => at("hills_night", paint(tent(120, 190, 1.6, true)), put("solomon_asleep", 116, 201, 150, { loop: "breathe", shade: false }), ...dream);
const CLOUD = [250, 66];
const inDream = (...people) => together([paint(dreamCloud("ancient_city_street", ...CLOUD, [70, 146])), ...people], { loop: "drift" });

const WALKS = 11;
const goesToGibeon = () => at("hill_country_olive_fig_trees",
  paint(altar(288, 192, 0.9)), paint(flames(288, 152, 0.5), { loop: "flicker" }),
  ...traveling(WALKS, [["solomon", 176 - 190, 120], ["man_blue", 92 - 190, 106], ["youth_rust", 36 - 190, 94]], 190, [0.3, 6.5]),
);

// The king on his throne, where he hears the two mothers.
const judge = () => someone("solomon_on_throne", 76, { y: 190, size: 148, ...LEFT });

// The baby sleeps in his basket all through it.
const baby = (x) => put("baby_in_basket", x, 197, 56, { loop: "breathe" });
const COMES = 11;
const mothersCome = () => at(HALL,
  judge(),
  ...[[MOTHER, 196 + 190, 108, 0.3], [OTHER, 312 + 190, 108, 0.6]].map(([name, x, size, start]) =>
    walking(COMES, [put(name, x, 194, size, { ...LEFT, ...still }), ...(name === OTHER ? [] : [put("baby_in_basket", x - 4, 172, 46, { ...still, shade: false })])], [[start, x, 194], [start + 5.4, x - 190, 194]], { step: 0.54, hop: 1.4, held: [-190, 0] }),
  ),
);

const SWORD = 12;
const swordIsBrought = () => at(HALL,
  judge(), baby(226),
  someone(MOTHER, 270, { ...LEFT }), someone(OTHER, 330, { ...LEFT }),
  walking(SWORD, [put("commander_with_sword", -40, 194, 108, still)], [[1.2, -40, 194], [5.6, 172, 194]], { step: 0.52, hop: 1.8, held: [206, 0] }),
);

// She runs to stand in front of her baby, and begs the king to let the other woman have him.
const BEGS = 12;
const REACHED = 3.4;
const motherLovesHim = () => {
  const shows = (after) => timeline(BEGS)([0, REACHED, REACHED + MOMENT, BEGS], (t) => [0, 0, t > REACHED === after ? 1 : 0]);
  return at(HALL,
    judge(), someone("soldier_standing", 156, { size: 106, y: 188 }),
    someone(OTHER, 330, { ...LEFT }), baby(262),
    together([walking(BEGS, [put(MOTHER, 290, 195, 110, { ...LEFT, ...still })], [[1, 290, 195], [3.2, 216, 195]], { step: 0.32, hop: 3, held: [-74, 0] })], { held: [0, 0, 0], at: shows(false) }),
    put("young_woman_crying_plum", 216, 195, 110, { ...LEFT, loop: "breathe", held: [0, 0, 1], at: shows(true) }),
  );
};

const PAGES = [
  { from: 3, words: "Solomon is the new king, and he loves the LORD. He goes to a place called Gibeon to worship God.", seconds: WALKS, parts: goesToGibeon() },
  { from: 5, words: "That night, God speaks to Solomon in a dream. He tells Solomon to ask for whatever he wants!", seconds: 11, parts: asleep(paint(beam(110, 170), { loop: "glow" })) },
  { from: 7, words: "Solomon could ask for anything. He says he feels like a little child, and there are so many people to take care of.", seconds: 12, parts: asleep(inDream(
    ...[["man_green", 206], ["young_woman_standing_rust", 230], ["old_man_joyful", 296], ["boy_standing", 316, 26]].map(([name, x, size = 34]) => put(name, x, 104, size, { shade: false, loop: "breathe" })),
    put("solomon_sad", 262, 106, 46, { shade: false, loop: "breathe" }),
  )) },
  { from: 9, words: "So he asks God for a wise heart, to know what is right and what is wrong.", seconds: 11, parts: asleep(inDream(paint(shine(254, 76, 44, "#fff3c4", 0.9), { loop: "glow" }), put("solomon", 254, 108, 62, { shade: false, loop: "breathe" }))) },
  { from: 10, words: "God is pleased. He gives Solomon a wise heart. He promises him riches and honor too, and Solomon did not even ask for them!", seconds: 12, parts: asleep(inDream(paint(shine(254, 70, 58, "#ffe9a8", 1), { loop: "glow" }), put("silver_coins", 214, 106, 26, { shade: false }), put("solomon_arm_out", 254, 108, 62, { shade: false, loop: "breathe" }), put("feast_table", 306, 108, 36, { shade: false })), paint(beam(110, 170), { loop: "glow" })) },
  { from: 15, words: "Solomon wakes up. It was a dream! He goes home to Jerusalem, worships God, and gives a feast for everyone who works for him.", seconds: 12, parts: at(HALL, someone("man_blue", 74, { y: 180, size: 104 }), someone("solomon", 180, { y: 178, size: 122 }), someone("youth_rust", 252, { y: 180, size: 92, ...LEFT }), someone("old_man_joyful", 316, { y: 180, size: 102, ...LEFT }), put("feast_table", 184, 207, 270, { shade: false })) },
  { from: 16, words: "One day two women come to the king. They live in the same house, and each of them had a new baby boy.", seconds: COMES, parts: mothersCome() },
  { from: 19, words: "In the night, one of the babies died. Now both women say that the baby who is alive is theirs. Who is telling the truth?", seconds: 12, parts: at(HALL, judge(), someone(MOTHER, 176, { size: 108 }), baby(234), someone("young_woman_worried_gold", 308, { ...LEFT })) },
  { from: 24, words: "Solomon asks for a sword. He says to give half of the baby to each woman. What will the real mother say?", seconds: SWORD, parts: swordIsBrought() },
  { from: 26, words: "No! cries the real mother. She loves her baby so much that she would give him away to keep him safe.", seconds: BEGS, parts: motherLovesHim() },
  { from: 27, words: "Now the king knows. Do not hurt the baby, he says. Give him to her. She is his mother!", seconds: 11, parts: at(HALL, paint(shine(226, 130, 84, "#fff0b8", 0.7), { loop: "glow" }), judge(), someone("young_woman_plum_with_baby", 226, { y: 194, size: 114, ...LEFT }), someone("soldier_standing", 318, { ...LEFT })) },
  { from: 28, words: "Everyone in Israel hears about it. They are amazed at their king, because they can see that God has made him wise.", seconds: 12, parts: at("ancient_city_street", someone("solomon_arm_out", 180, { y: 184, size: 124 }), someone("young_woman_plum_with_baby", 96, { y: 196, size: 104 }), someone("youth_rust", 40, { y: 194, size: 90 }), someone("old_man_joyful", 262, { y: 196, size: 104, ...LEFT }), someone("girl_joyful", 322, { y: 197, size: 82, ...LEFT })) },
];

export const wiseKingSolomon = (chapter) =>
  storybook(chapter, "solomon", "Young King Solomon asks God for a wise heart, and God is pleased. Then two women both say that a baby is theirs, and Solomon finds the real mother, who loves him most.", PAGES);

// Zadok the priest pours the oil, the trumpet sounds, and everyone is glad (1 Kings 1:39).
export const kingIsAnointed = () => [
  backdrop("ancient_city_street"),
  paint(crowd(180, 150, 340, "glad")),
  put("priest_trumpet", 42, 178, 96, { loop: "breathe" }),
  someone("young_man_joyful_rust", 276, { size: 104, flip: true }),
  someone("girl_joyful", 330, { size: 82, flip: true }),
  put("solomon_kneeling_prince", 190, 198, 98, { loop: "" }),
  put("elder_red", 118, 176, 140, { flip: true, loop: "" }),
  ...pouringHorn(118, 176, 140),
];
