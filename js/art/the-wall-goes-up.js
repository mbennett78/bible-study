// Nehemiah rides around Jerusalem's broken wall by night, and the wall goes up (Nehemiah 2:12-6:16).
import { feast, seated } from "./pages-short-stories.js";
import { backdrop, paint, put, someone } from "./picture-book.js";
import { legs, puff, timeline, walking } from "./real-motion.js";
import { crowd, moon, shine, starlight } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
// The top of the wall, for people to walk on.
export const wallTop = (y) => `<image href="img/kids/city_wall_whole.webp" x="-6" y="${y}" width="372" height="124"/>`;

const RIDES = 14;
const ridesByNight = () => {
  const far = 400;
  const y = 196;
  const rider = [put("nehemiah_points", -56, y - 26, 92, { ...still, shade: false }), ...legs(RIDES, "donkey", -50, y, 104, [0.4, 11.5], { step: 0.42 })];
  // He stops to look, and then rides on.
  return [backdrop("wall_ruined"), paint('<rect width="360" height="200" fill="#1c1a33" opacity=".5"/>'), paint(starlight(26, 40), { loop: "glow" }), paint(moon(306, 24, 11)),
    paint(shine(306, 40, 120, "#cdd8ff", 0.28)),
    walking(RIDES, rider, [[0.4, -50, y], [11.5, -50 + far * 0.62, y]], { step: 0.42, hop: 1, held: [far * 0.62, 0] }),
    walking(RIDES, [put("youth_rust", -110, y - 6, 88, still)], [[0.6, -110, y - 6], [11.5, 112, y - 6]], { step: 0.48, hop: 1.8, held: [222, 0] }),
  ];
};

// The wall as it is now, painted across the whole scene: "ruined", "rising" or "finished".
const NIGHT = { dark: 0.42, front: starlight(26, 40) };
const helpers = [["woman_carries_stones", 74, 102, { comes: -1 }], ["wall_builder", 292, 96, { y: 190 }]];

const FINISHED = 13;
const wallIsFinished = () => {
  const when = 2.2;
  return [
    backdrop("wall_rising"),
    { ...backdrop("wall_finished"), at: timeline(FINISHED)([0, when, when + 1.4, FINISHED], (t) => [0, 0, t <= when ? 0 : 1]) },
    paint(crowd(180, 150, 340, "glad")),
    puff(FINISHED, [[60, 112, 7], [130, 114, 8], [230, 114, 8], [310, 112, 7]], [180, 114], [0, -8], 1.8, when + 0.4, 2),
    someone("nehemiah_joyful", 180, { size: 118, hops: true, start: 5 }),
    someone("old_man_joyful", 52, { size: 104, hops: true, start: 4.6 }), someone("young_woman_joyful_gold", 114, { size: 102, hops: true, start: 5.4 }),
    someone("girl_joyful", 248, { size: 82, hops: true, start: 5 }), someone("young_man_joyful_rust", 310, { size: 104, ...LEFT, hops: true, start: 4.8 }),
  ];
};

// Written like the other pages in pages-full-stories.js: chapter: [its name, its pages].
export const NEHEMIAH = {
  "NEH.1": ["Nehemiah cries for Jerusalem and prays", [
    [1, "Nehemiah works for the king of Persia, far from home. His brother comes from Jerusalem to see him.", "persian_palace_room",
      [["nehemiah_with_cup", 120, 118], ["man_blue", 234, 110, { ...LEFT, comes: 1 }]]],
    [3, "The news is sad. The walls of Jerusalem are broken down, and the gates are burned. Nehemiah sits down and cries.", "palace_night",
      [["nehemiah_praying", 126, 110, { shakes: true }], ["man_blue_sad", 242, 110, LEFT]]],
    [5, "For days he does not eat, and he prays. He asks God to forgive His people, and to help him when he talks to the king.", "palace_night",
      [["nehemiah_praying", 180, 114, { bows: true }]], { light: 180 }],
  ]],
  "NEH.2": ["Nehemiah rides out to see the wall", [
    [1, "Nehemiah brings the king his cup of wine. The king can see that something is wrong. He asks why Nehemiah looks so sad.", "persian_palace_room",
      [["nehemiah_with_cup", 116, 118, { comes: -1 }], ["king_red", 246, 122, LEFT]]],
    [3, "Nehemiah tells him about the broken city. The king asks what he wants. Nehemiah prays to God, and then he asks to go and build it again.", "persian_palace_room",
      [["nehemiah_praying", 116, 110, { talks: true, start: 3 }], ["king_red", 246, 122, LEFT]], { light: 116 }],
    [8, "The king says yes! He gives Nehemiah letters to carry with him, because God is helping Nehemiah.", "persian_palace_room",
      [["king_red_arm_out", 112, 122, { talks: true }], ["nehemiah_joyful", 244, 118, { ...LEFT, hops: true, start: 3 }]]],
    [12, "Nehemiah rides around Jerusalem at night and looks over the broken wall.", { seconds: RIDES, parts: ridesByNight() }],
    [17, "Nehemiah asks the people to help, and they start to build.", "wall_ruined",
      [["nehemiah_points", 92, 118, { talks: true }], ["man_lifts_brick", 194, 108, LEFT], ["young_woman_joyful_gold", 252, 104, { ...LEFT, hops: true, start: 5 }], ["youth_rust", 312, 94, { ...LEFT, hops: true, start: 5.5 }]], { many: "calm" }],
  ]],
  "NEH.3": ["Everyone builds the wall", [
    [1, "The priests build one gate. Next to them another family builds, and another, all the way around the city.", "wall_ruined",
      [["zechariah_priest_neutral", 66, 110, { bows: true }], ["wall_builder", 156, 96, { y: 190 }], ["nehemiah_lifts_stone", 286, 118, { ...LEFT, comes: 1 }]]],
    [8, "A man who works with gold builds a part. So does a man who makes perfume. Everyone helps.", "wall_ruined",
      [["rich_young_man", 66, 106], ["wall_builder", 172, 96, { y: 190 }], ["man_lifts_brick", 292, 108, { ...LEFT, comes: 1 }]]],
    [12, "One man, Shallum, builds with his daughters. They work hard too!", "wall_rising",
      [["woman_carries_stones", 84, 106, { comes: -1 }], ["young_woman_joyful_plum", 176, 104, { talks: true, start: 5 }], ["wall_builder", 278, 98, { y: 190 }]]],
  ]],
  "NEH.4": ["Building with a guard", [
    [1, "Sanballat hears that the wall is being built again. He is very angry, and he makes fun of the builders.", "wall_ruined",
      [["man_green_angry", 60, 112, { mood: "blush", talks: true }], ["elder_red", 130, 110, { talks: true, start: 4 }], ["wall_builder", 306, 94, { y: 190 }]]],
    [4, "Nehemiah prays. The people keep on working hard, and soon the wall is half as high as it should be.", "wall_rising",
      [["nehemiah_praying", 184, 108], ...helpers], { light: 184 }],
    [7, "Their enemies plan to come and fight. So the people pray to God, and they put guards on watch day and night.", "wall_rising",
      [["young_man_kneeling_rust", 70, 100], ["nehemiah_praying", 156, 108], ["soldier_standing", 254, 108], ["soldier_standing", 320, 108, LEFT]], NIGHT],
    [14, "Nehemiah tells everyone not to be afraid, but to remember the Lord, who is great.", "wall_rising",
      [["nehemiah_joyful", 84, 118, { talks: true }], ["young_man_standing", 186, 108, { ...LEFT, comes: 1 }], ["young_woman_standing_rust", 248, 106, { ...LEFT, comes: 1 }], ["boy_standing", 304, 84, { ...LEFT, comes: 1 }]], { many: "worried" }],
    [16, "Half of the workers build, and half of them stand guard.", "wall_rising",
      [["woman_carries_stones", 60, 102, { comes: -1 }], ["wall_builder", 146, 94, { y: 190 }], ["soldier_standing", 254, 110], ["soldier_standing", 320, 110, LEFT]]],
    [20, "When they hear the horn, they are to run to that place. Nehemiah says that God will fight for them.", "wall_rising",
      [["nehemiah_points", 110, 120, { talks: true }], ["man_lifts_brick", 240, 108, { ...LEFT, comes: 1, start: 3 }], ["youth_rust", 304, 94, { ...LEFT, comes: 1, start: 3 }]]],
    [21, "They work from the first light of dawn until the stars come out.", "wall_rising",
      [["wall_builder", 92, 98, { y: 190 }], ["woman_carries_stones", 196, 100], ["nehemiah_lifts_stone", 298, 114, LEFT]], NIGHT],
  ]],
  "NEH.5": ["Nehemiah helps the poor", [
    [1, "Some families are so poor that they have to sell their fields and houses to buy food.", "ancient_city_street",
      [["young_woman_crying_rust", 110, 108, { mood: "cry", talks: true }], ["boy_standing", 172, 82], ["young_man_troubled", 256, 106, { ...LEFT, bows: true }]]],
    [6, "Nehemiah is angry when he hears about it. He thinks it over, and then he speaks to the rich people.", "ancient_city_street", [["nehemiah_stern", 180, 120]]],
    [9, "He tells them that this is not right, and to give it all back. They say that they will.", "ancient_city_street",
      [["nehemiah_points", 100, 118, { talks: true }], ["rich_young_man_sad", 216, 108, { ...LEFT, bows: true, start: 5 }], ["old_man_worried", 290, 108, LEFT]]],
    [14, "Nehemiah is the governor, but he does not take the extra food. He shares his own table with many people.", "home_room",
      [["nehemiah_joyful", 180, 112, { y: 184, shade: false }], ...seated(["old_woman_standing", 58], ["young_man_standing", 116], ["young_woman_joyful_plum", 242], ["old_man_joyful", 302]), feast("feast_table_2")]],
  ]],
  "NEH.6": ["The wall is finished", [
    [2, "Sanballat wants the work to stop. He sends Nehemiah a message to come and meet him, but he is planning to hurt him.", "wall_rising",
      [["nehemiah_lifts_stone", 92, 116], ["youth_rust_scroll", 216, 96, { ...LEFT, comes: 1 }]]],
    [3, "Nehemiah will not go. He is doing a great work, he says, and he cannot come down. Four times they ask, and four times he says no.", "wall_rising",
      [["nehemiah_points", 92, 118, { talks: true }], ["youth_rust_scroll", 216, 96, { goes: 1, start: 5 }]]],
    [9, "They try to scare the builders. Nehemiah prays and asks God to make his hands strong.", "wall_rising", [["nehemiah_praying", 180, 112, { bows: true }]], { light: 180 }],
    [15, "In fifty-two days, the wall is finished!", { seconds: FINISHED, parts: wallIsFinished() }],
    [16, "Even their enemies can see that God helped them do it.", "wall_finished",
      [["man_green_sad", 48, 104], ["elder_red_sad", 110, 106], ["nehemiah_joyful", 222, 118], ["young_woman_joyful_gold", 288, 104, { ...LEFT, hops: true }], ["boy_standing", 334, 82, LEFT]], { light: 230 }],
  ]],
};
