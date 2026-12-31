// The kids' picture stories told in one scene: a chapter, what it shows, and who is there.
// Each follows its passage. God is never drawn as a person.
//   [chapter, name for screen readers, words under the picture, painted place, people and things, options]
//   people: [name, x, size, { y, flip, mood ... }], as `someone` takes them (js/art/picture-book.js);
//   becomes: the face they change to on the page
import { pressOn, theRace } from "./the-letters.js";
import { backdrop, changes, paint, someone, storybook } from "./picture-book.js";
import { FIRE_PILLAR, army, beam, crowd, moon, rain, shaded, starlight, sun } from "./scenery.js";

const LEFT = { flip: true };

// A meal the way people ate then: a low table with bread, fruit and clay cups of wine, and everyone
// seated on the floor behind it.
export const feast = (table = "feast_table", x = 180) => [table, x, 270, { y: 207, loop: "", shade: false }];
export const seated = (...people) =>
  people.map(([name, x, options]) => [name, x, 108, { y: 178, shade: false, ...options }]);

const SCENES = [
  // Genesis
  [
    "GEN.5",
    "Enoch walks with God",
    "This chapter tells the families from Adam to Noah. One man, Enoch, walked with God, and God took him away.",
    "hills_dusk",
    [["elder_red", 180, 118]],
    { light: 180 },
  ],
  [
    "GEN.10",
    "Noah’s family grows",
    "Noah’s sons, Shem, Ham and Japheth, have children and grandchildren. Their families spread out and become many nations.",
    "hill_country_olive_fig_trees",
    [
      ["man_blue", 62, 110],
      ["boy_standing", 114, 84],
      ["man_green", 176, 112],
      ["girl_standing", 232, 84, LEFT],
      ["young_man_standing_gold", 292, 110, LEFT],
    ],
  ],
  [
    "GEN.23",
    "Abraham buys a field to bury Sarah",
    "Sarah lives to be 127 years old, and then she dies. Abraham is very sad, and he cries for her.",
    "hills_dusk",
    [["abraham_sad", 180, 124, { mood: "cry", bows: true }]],
  ],
  [
    "GEN.34",
    "A sad day for Dinah’s family",
    "Someone does a great wrong to Jacob’s daughter, Dinah. Her brothers are very angry, and they do wrong too.",
    "hills_dusk",
    [
      ["young_woman_crying_plum", 110, 112, { mood: "cry" }],
      ["jacob_sad", 200, 116],
      ["man_green_sad", 284, 108, LEFT],
    ],
    { hush: true },
  ],
  [
    "GEN.36",
    "Esau’s big family",
    "Esau and Jacob have too many animals to share one land. Esau moves to the hill country, and his family grows into a nation.",
    "wilderness_desert_road",
    [
      ["esau_reunion", 128, 116],
      ["camel", 226, 104],
      ["goat", 306, 66],
    ],
  ],
  // Exodus to Deuteronomy
  [
    "EXO.21",
    "Rules for being fair",
    "God gives Moses rules so that people will treat one another fairly, and make things right when someone gets hurt.",
    "wilderness_desert_road",
    [
      ["moses_staff_solemn", 112, 120],
      ["man_blue", 214, 108, LEFT],
      ["young_woman_standing_rust", 278, 108, LEFT],
    ],
  ],
  [
    "EXO.22",
    "Be kind to those in need",
    "God tells His people to give back what they take, and to be kind to strangers, widows and children without parents.",
    "wilderness_desert_road",
    [
      ["man_green", 90, 112],
      ["bread_basket", 150, 48, { y: 194, loop: "" }],
      ["old_woman_standing", 216, 108, LEFT],
      ["boy_standing", 274, 84, LEFT],
    ],
  ],
  [
    "EXO.23",
    "A day to rest",
    "People may work for six days, and rest on the seventh. Even the ox, the donkey and the workers get to rest.",
    "green_pasture",
    [
      ["ox", 100, 96],
      ["donkey", 206, 96],
      ["youth_rust", 288, 98, LEFT],
    ],
  ],
  [
    "EXO.25",
    "A golden ark for God’s tent",
    "God tells Moses how to make a special tent and a golden ark, so that He can live among His people.",
    "desert_night",
    [
      ["moses_kneeling_prayer", 108, 118, { bows: true }],
      ["ark_of_covenant_gold", 244, 128, { loop: "" }],
    ],
    { light: 244 },
  ],
  [
    "EXO.26",
    "A tent for God",
    "God tells Moses just how to make His tent, with curtains of blue, purple and red.",
    "wilderness_desert_road",
    [
      ["tabernacle_sanctuary", 214, 190, { y: 190, loop: "" }],
      ["moses_staff_solemn", 62, 112, { talks: true }],
    ],
  ],
  [
    "EXO.28",
    "Special clothes for Aaron",
    "Skilled workers make beautiful clothes for Aaron, the priest. The names of Israel’s twelve tribes go over his heart.",
    "wilderness_desert_road",
    [
      ["woman_brings_thread", 84, 108, { talks: true }],
      ["moses_staff_solemn", 172, 116],
      ["aaron_priest", 266, 116, LEFT],
    ],
  ],
  [
    "EXO.37",
    "Bezalel makes the ark",
    "Bezalel is a skilled worker. He makes the ark out of wood and covers it with pure gold, just as God said.",
    "wilderness_desert_road",
    [
      ["young_man_standing_gold", 96, 114, { bows: true }],
      ["ark_of_covenant_gold", 220, 116, { y: 186, loop: "" }],
    ],
  ],
  [
    "EXO.39",
    "Everything is ready",
    "The work on God’s tent is finished. Moses looks at all of it. They did it just as God said, so he blesses them.",
    "wilderness_desert_road",
    [
      ["moses_staff_solemn", 92, 118, { talks: true }],
      ["woman_brings_gifts", 180, 104, LEFT],
      ["man_blue", 246, 108, { ...LEFT, hops: true }],
      ["servant_male_jug", 308, 104, LEFT],
    ],
  ],
  [
    "LEV.16",
    "A day to be made clean",
    "Once a year, the priest asks God to forgive all the people. A goat is sent far away, to show that their sins are carried off.",
    "desert_dusk",
    [
      ["aaron_priest", 110, 116],
      ["goat", 252, 80],
    ],
  ],
  [
    "LEV.23",
    "Days to celebrate",
    "God gives His people special days each year to rest, to remember and to be glad together.",
    "hill_country_olive_fig_trees",
    [
      ["girl_joyful", 70, 88, { hops: true }],
      ["young_woman_joyful_gold", 134, 110],
      ["man_green", 214, 110, LEFT],
      ["vegetable_basket", 274, 56, { y: 194, loop: "" }],
      ["boy_standing", 320, 84, { ...LEFT, hops: true }],
    ],
  ],
  [
    "LEV.25",
    "A year to rest and start again",
    "Every seventh year the land rests. Every fiftieth year, people get their family land back, and servants go free.",
    "hill_country_olive_fig_trees",
    [
      ["old_man_joyful", 100, 112],
      ["young_man_joyful_rust", 176, 110],
      ["young_woman_joyful_plum", 248, 108, LEFT],
      ["girl_joyful", 306, 84, LEFT],
    ],
  ],
  [
    "NUM.1",
    "Counting the people",
    "God tells Moses and Aaron to count the men of Israel who can serve in the army. There are more than six hundred thousand!",
    "wilderness_desert_road",
    [
      ["wilderness_tents", 180, 104, { y: 142, shade: false, loop: "" }],
      ["moses_staff_solemn", 92, 116],
      ["aaron_priest", 160, 110],
      ["man_blue", 236, 104, LEFT],
      ["man_green", 296, 106, LEFT],
    ],
  ],
  [
    "NUM.24",
    "Balaam blesses Israel",
    "The king of Moab wants Balaam to curse Israel. Balaam can only say what God tells him, so he blesses them instead.",
    "hills_dusk",
    [
      ["king_red_angry", 104, 118, { mood: "blush", shakes: true }],
      ["joshua", 226, 116, { ...LEFT, talks: true }],
    ],
  ],
  [
    "NUM.35",
    "Safe cities",
    "God tells Moses that the people must choose six safe cities. If someone dies because of an accident, the one who did it can run there.",
    "wilderness_desert_road",
    [
      ["wilderness_tents", 226, 104, { y: 150, shade: false, loop: "" }],
      ["moses_staff_solemn", 128, 122, { bows: true, start: 4 }],
    ],
    { light: 128 },
  ],
  [
    "DEU.1",
    "Moses tells the story again",
    "The people are close to the land God promised. Moses reminds them of the long trip, and how God carried them like a father carries his son.",
    "desert_road_dawn",
    [
      ["moses_staff_solemn", 106, 120, { talks: true }],
      ["man_blue", 206, 106, LEFT],
      ["boy_standing", 256, 84, LEFT],
      ["young_woman_standing_blue", 312, 108, LEFT],
    ],
    { many: "calm" },
  ],
  [
    "DEU.4",
    "Never forget what you have seen",
    "Moses says to be careful never to forget what God has done, and to teach it to children and grandchildren.",
    "hill_country_olive_fig_trees",
    [
      ["old_man_joyful", 110, 114, { talks: true }],
      ["girl_standing", 180, 86, LEFT],
      ["boy_standing", 232, 86, { ...LEFT, hops: true }],
    ],
  ],
  [
    "DEU.6",
    "Teach God’s words to your children",
    "Moses tells the people to love God with all their heart, and to talk about His words with their children, at home and along the road.",
    "home_room",
    [
      ["man_green", 132, 122, { talks: true }],
      ["boy_standing", 204, 88, { ...LEFT, hops: true }],
      ["girl_standing", 252, 88, LEFT],
      ["young_woman_standing_rust", 324, 112, LEFT],
    ],
  ],
  [
    "DEU.15",
    "Open your hand",
    "God tells His people to be generous. If someone near them is poor, they should open their hand and help.",
    "ancient_city_street",
    [
      ["old_man_joyful", 110, 114, { comes: -1 }],
      ["vegetable_basket", 172, 54, { y: 194, loop: "" }],
      ["sick_man_sitting_begging", 246, 100, LEFT],
    ],
  ],
  [
    "DEU.28",
    "Blessings for listening",
    "Moses tells the people that good will come if they listen to God, and trouble if they turn away from Him.",
    "hill_country_olive_fig_trees",
    [
      ["moses_staff_solemn", 104, 120, { talks: true }],
      ["man_blue", 214, 108, LEFT],
      ["young_woman_standing_rust", 282, 108, LEFT],
    ],
    { many: "calm" },
  ],
  [
    "DEU.30",
    "Choose life",
    "Moses says that God’s words are not too hard or too far away. He asks the people to choose life, and to love the LORD.",
    "hills_dusk",
    [
      ["moses_staff_solemn", 104, 120, { talks: true }],
      ["man_green", 210, 108, LEFT],
      ["girl_standing", 264, 84, { ...LEFT, hops: true }],
      ["boy_standing", 312, 84, LEFT],
    ],
    { many: "calm" },
  ],
  [
    "DEU.32",
    "Moses’ song",
    "Moses sings a song for the people. He says that God is a Rock, and that He cares for them like an eagle with its young.",
    "hills_dusk",
    [
      ["moses_staff_solemn", 120, 120, { talks: true }],
      ["joshua", 206, 114, LEFT],
      ["man_blue", 286, 106, LEFT],
    ],
    { many: "calm" },
  ],
  [
    "DEU.33",
    "Moses blesses each tribe",
    "Before he dies, Moses blesses the tribes of Israel one by one.",
    "hills_dusk",
    [
      ["moses_staff_solemn", 100, 120, { talks: true }],
      ["man_green", 200, 108, { ...LEFT, bows: true }],
      ["man_blue", 258, 106, LEFT],
      ["young_man_standing_gold", 314, 108, LEFT],
    ],
    { light: 100, many: "calm" },
  ],
  // Joshua to 2 Chronicles
  [
    "JOS.20",
    "Safe cities",
    "Later, when the people live in their own land, God tells Joshua that it is time to choose the safe cities.",
    "hills_dusk",
    [["joshua", 180, 118, { bows: true }]],
    { light: 180 },
  ],
  [
    "JDG.5",
    "Deborah sings",
    "Deborah and Barak sing a song to thank God for helping His people. Then the land has peace for forty years.",
    "hills_dusk",
    [
      ["deborah_standing", 130, 110, { talks: true }],
      ["joshua_armored_neutral", 250, 116, { ...LEFT, talks: true, start: 3 }],
    ],
  ],
  [
    "2SA.22",
    "David’s song of thanks",
    "God has saved King David from all his enemies. David sings a song of thanks. The LORD is like a strong rock, he sings, and He saves him.",
    "hills_dusk",
    [
      ["david_king_joyful", 150, 122, { talks: true }],
      ["harp", 222, 62, { y: 190, loop: "" }],
    ],
  ],
  [
    "2CH.3",
    "Solomon starts the temple",
    "In Jerusalem, on Mount Moriah, Solomon begins to build a beautiful house for God.",
    "hills_dusk",
    [
      ["solomon", 100, 118, { talks: true }],
      ["man_blue", 200, 108, { ...LEFT, bows: true }],
      ["temple_foundation", 290, 130, { loop: "" }],
    ],
  ],
  // Ezra to Esther
  [
    "EST.10",
    "Mordecai helps his people",
    "Mordecai becomes second only to the king. He works for the good of his people and speaks up for them.",
    "palace_throne",
    [
      ["king_red", 118, 122],
      ["mordecai_royal", 236, 116, LEFT],
    ],
  ],
  // Psalms to Song of Solomon
  [
    "PSA.4",
    "Sleeping in peace",
    "David says he can lie down and sleep in peace, because the LORD keeps him safe.",
    "home_night",
    [["david", 180, 112]],
  ],
  [
    "PSA.16",
    "God shows the way of life",
    "David says that God is always beside him. God shows him the way of life, and being near Him brings joy.",
    "wilderness_desert_road",
    [["david", 180, 116]],
  ],
  [
    "PSA.18",
    "God is my rock",
    "David thanks the LORD for saving him. He calls God his rock, his fortress and his shield.",
    "hill_country_olive_fig_trees",
    [
      ["stones", 246, 110, { loop: "" }],
      ["david_king_joyful", 138, 120],
    ],
  ],
  [
    "PSA.19",
    "The sky tells about God",
    "Day and night, the sky shows how great God is. Its message goes out to all the world.",
    "green_pasture",
    [
      ["sun", 182, 72, { y: 78, shade: false, loop: "glow" }],
      ["girl_joyful", 130, 94, { hops: true }],
      ["boy_standing", 186, 90, { hops: true, start: 2 }],
    ],
  ],
  [
    "PSA.24",
    "The earth is the LORD’s",
    "The earth and everything in it belong to the LORD. Open the gates, so the King of glory may come in!",
    "ancient_fortress_gate",
    [
      ["young_man_joyful_rust", 90, 110],
      ["girl_joyful", 152, 88],
      ["old_man_joyful", 308, 110, LEFT],
    ],
  ],
  [
    "PSA.27",
    "God is my light",
    "David says that the LORD is his light, so he does not need to be afraid. He waits for God with a strong heart.",
    "hills_dusk",
    [
      ["lamp_on_table", 230, 56, { y: 194, loop: "" }],
      ["david", 160, 116],
    ],
    { light: 180 },
  ],
  [
    "PSA.32",
    "The joy of being forgiven",
    "David kept quiet about his sin, and it hurt inside. He told God the truth, and God forgave him.",
    "stone_hall",
    [["david_king_joyful", 180, 122]],
    { light: 180 },
  ],
  [
    "PSA.33",
    "Sing with the harp",
    "Sing for joy to the LORD, and play for Him on the harp! He spoke, and the heavens were made.",
    "hills_night",
    [
      ["stars", 280, 60, { y: 72, shade: false, loop: "twinkle" }],
      ["david", 170, 116],
    ],
  ],
  [
    "PSA.34",
    "Taste and see",
    "Taste and see that the LORD is good, David says. People who run to Him for safety are blessed!",
    "hill_country_olive_fig_trees",
    [
      ["david", 128, 114, { talks: true }],
      ["vegetable_basket", 200, 56, { y: 194, loop: "" }],
      ["girl_standing", 262, 86, { ...LEFT, comes: 1 }],
    ],
  ],
  [
    "PSA.40",
    "God lifts me up",
    "David waited for the LORD, and God heard him. He lifted him out of the mud and set his feet on a rock.",
    "rocky_spring_oasis",
    [["david", 190, 114]],
    { light: 190 },
  ],
  [
    "PSA.42",
    "Thirsty for God",
    "As a deer longs for streams of water, the one who sings this song longs for God.",
    "rocky_spring_oasis",
    [["man_green_sad", 214, 112, LEFT]],
  ],
  [
    "PSA.51",
    "A clean heart",
    "David has done wrong and is sorry. He asks God to wash him and give him a clean heart.",
    "stone_hall",
    [["david_king_kneeling_sorry", 180, 122]],
    { light: 180 },
  ],
  [
    "PSA.63",
    "Thirsty in the desert",
    "David is in a dry desert with no water. He says he is thirsty for God, and he thinks about Him all through the night.",
    "desert_dusk",
    [["david", 180, 116]],
  ],
  [
    "PSA.67",
    "All the nations sing",
    "May God be kind to us and bless us, so that people everywhere will know His ways. Let all the nations be glad and sing!",
    "green_pasture",
    [
      ["old_man_joyful", 62, 108],
      ["young_woman_joyful_blue", 130, 108],
      ["girl_joyful", 192, 86],
      ["ethiopian_eunuch", 254, 112, LEFT],
      ["young_man_joyful_rust", 320, 106, LEFT],
    ],
  ],
  [
    "PSA.84",
    "A sparrow finds a home",
    "Even a sparrow finds a home near God’s altar. One day in God’s house is better than a thousand anywhere else.",
    "temple_courtyard",
    [
      ["sparrow", 244, 30, { y: 192, loop: "" }],
      ["young_woman_joyful_gold", 130, 108],
      ["boy_standing", 188, 84],
    ],
  ],
  [
    "PSA.90",
    "Teach us to count our days",
    "Moses prays that God has always been a home for His people. He asks God to help us use our days wisely.",
    "hills_dusk",
    [["moses_kneeling_prayer", 180, 118]],
  ],
  [
    "PSA.91",
    "Safe under His wings",
    "God is a place to rest and hide. He tells His angels to watch over His people.",
    "hills_night",
    [
      ["angel_standing", 236, 128, LEFT],
      ["boy_standing", 130, 90, { hops: true }],
      ["girl_standing", 176, 88],
    ],
  ],
  [
    "PSA.95",
    "Come, let us sing",
    "Come, let us sing for joy to the LORD! Let us kneel before Him, for we are the sheep He cares for.",
    "green_pasture",
    [
      ["young_man_kneeling_rust", 126, 104],
      ["girl_joyful", 196, 88],
      ["lamb", 262, 62, { y: 196 }],
      ["lamb", 318, 54, { y: 188 }],
    ],
  ],
  [
    "PSA.96",
    "Sing a new song",
    "Sing to the LORD, all the earth! The fields are glad, and the trees of the forest sing for joy.",
    "hill_country_olive_fig_trees",
    [
      ["girl_joyful", 96, 92],
      ["young_woman_joyful_blue", 180, 118],
      ["young_man_joyful_rust", 262, 108, LEFT],
      ["sparrow", 312, 28, { y: 188 }],
    ],
  ],
  [
    "PSA.98",
    "The sea and the rivers clap",
    "Sing a new song to the LORD! Let the sea roar, let the rivers clap their hands, and let the hills sing for joy.",
    "sea_of_galilee",
    [
      ["young_woman_joyful_blue", 104, 110],
      ["young_man_joyful_rust", 178, 108],
      ["harp", 238, 58, { y: 190, loop: "" }],
      ["girl_joyful", 298, 86, LEFT],
    ],
  ],
  [
    "PSA.103",
    "As far as the east is from the west",
    "David thanks God for everything. God forgives, and He takes our sins away as far as the east is from the west.",
    "desert_road_dawn",
    [["david_king_joyful", 180, 122, { talks: true }]],
  ],
  [
    "PSA.113",
    "God lifts up the poor",
    "From sunrise to sunset, praise the LORD! He lifts up people who are poor and gives them a place of honor.",
    "desert_road_dawn",
    [
      ["sick_man_standing_joyful", 134, 108],
      ["old_woman_standing", 206, 106],
      ["girl_joyful", 270, 86, LEFT],
    ],
  ],
  [
    "PSA.118",
    "This is the day",
    "This is the day the LORD has made, so let us be glad! His love lasts forever.",
    "green_pasture",
    [
      ["sun", 182, 70, { y: 76, shade: false, loop: "glow" }],
      ["girl_joyful", 120, 90],
      ["boy_standing", 176, 88],
      ["old_man_joyful", 236, 108, LEFT],
    ],
  ],
  [
    "PSA.119",
    "God’s words are a lamp",
    "This is the longest chapter in the Bible. It says that God’s words are like a lamp that lights the path for our feet.",
    "hills_night",
    [
      ["lamp_on_table", 208, 56, { y: 194, loop: "" }],
      ["boy_standing", 150, 96],
      ["scroll_on_reading_stand", 262, 62, { y: 194, loop: "" }],
    ],
    { light: 190 },
  ],
  [
    "PSA.122",
    "Glad to go to God’s house",
    "David is glad to go up to the house of the LORD with others. He prays for peace in Jerusalem.",
    "ancient_fortress_gate",
    [
      ["david", 78, 108],
      ["man_green", 146, 108],
      ["young_woman_joyful_gold", 212, 106],
      ["girl_joyful", 302, 84, LEFT],
    ],
  ],
  [
    "PSA.126",
    "Tears turn into joy",
    "Those who plant seeds with tears will come home singing, carrying bundles of grain.",
    "green_pasture",
    [
      ["wheat_and_barley", 72, 96, { y: 194, loop: "sway" }],
      ["young_man_joyful_rust", 152, 110],
      ["young_woman_joyful_gold", 222, 108, LEFT],
      ["wheat_and_barley", 300, 96, { y: 194, loop: "sway" }],
    ],
  ],
  [
    "PSA.127",
    "Children are a gift",
    "Unless the LORD builds the house, the builders work for nothing. Children are a gift from Him.",
    "flat_roof_home",
    [
      ["man_blue", 156, 108],
      ["young_woman_standing_gold", 216, 106, LEFT],
      ["boy_standing", 268, 82, LEFT],
      ["girl_joyful", 312, 82, LEFT],
    ],
  ],
  [
    "PSA.133",
    "Living together in peace",
    "How good it is when brothers and sisters live together in peace!",
    "flat_roof_home",
    [
      ["young_man_standing", 170, 108],
      ["girl_joyful", 226, 86],
      ["boy_standing", 272, 84, LEFT],
      ["young_woman_joyful_blue", 324, 104, LEFT],
    ],
  ],
  [
    "PSA.137",
    "Crying by the rivers of Babylon",
    "The people are far from home in Babylon. They sit by the rivers and cry when they remember Jerusalem.",
    "nile_bank",
    [
      ["young_woman_crying_plum", 104, 108, { mood: "cry" }],
      ["harp", 176, 56, { y: 192, loop: "" }],
      ["man_green_sad", 246, 110, { flip: true, mood: "cry" }],
    ],
    { hush: true },
  ],
  [
    "PSA.145",
    "God is near",
    "David praises God every day. God is kind and slow to anger, and He is near to everyone who calls on Him.",
    "hills_dusk",
    [
      ["david_king_joyful", 150, 120],
      ["girl_joyful", 232, 86, LEFT],
    ],
  ],
  [
    "PSA.147",
    "God calls each star by name",
    "God counts the stars and calls each one by its name. He heals people whose hearts are broken.",
    "hills_night",
    [
      ["stars", 90, 66, { y: 76, shade: false, loop: "twinkle" }],
      ["stars", 272, 60, { y: 66, shade: false, loop: "twinkle" }],
      ["girl_standing", 154, 90, { hops: true }],
      ["boy_standing", 206, 90, { ...LEFT, hops: true, start: 2 }],
    ],
  ],
  [
    "PSA.148",
    "Everything praise the LORD",
    "Sun and moon, sea creatures, snow and wind, trees, animals, kings and children: praise the LORD!",
    "nile_shore",
    [
      ["whale", 226, 46, { y: 78, shade: false, loop: "float" }],
      ["cow", 60, 82],
      ["girl_joyful", 134, 90, { hops: true }],
      ["boy_standing", 198, 86, { hops: true, start: 2 }],
      ["king_red_arm_out", 280, 114, LEFT],
    ],
  ],
  [
    "PRO.1",
    "Listen to wise words",
    "Solomon writes these wise sayings. He tells his children to listen to what their father and mother teach them.",
    "stone_hall",
    [
      ["solomon", 116, 122, { talks: true }],
      ["boy_standing", 218, 88, LEFT],
      ["girl_standing", 272, 86, LEFT],
    ],
  ],
  [
    "PRO.3",
    "Trust in the LORD",
    "Trust in the LORD with all your heart, and He will show you the way to go.",
    "wilderness_desert_road",
    [
      ["man_green", 142, 118, { comes: -1 }],
      ["boy_standing", 206, 90, { ...LEFT, comes: -1 }],
    ],
  ],
  [
    "PRO.4",
    "Guard your heart",
    "A father tells his children to hold on to wisdom, and to take care of their hearts more than anything else.",
    "home_room",
    [
      ["man_green", 122, 116, { talks: true }],
      ["boy_standing", 202, 88, { ...LEFT, hops: true }],
      ["girl_standing", 252, 86, LEFT],
    ],
  ],
  [
    "PRO.15",
    "A gentle answer",
    "A gentle answer calms anger, but hurtful words stir it up.",
    "flat_roof_home",
    [
      ["man_blue_angry", 190, 110, { shakes: true }],
      ["old_woman_standing", 262, 106, { ...LEFT, talks: true }],
    ],
  ],
  [
    "PRO.17",
    "A true friend",
    "A friend loves at all times, in good days and hard ones.",
    "green_pasture",
    [
      ["boy_standing", 148, 94, { comes: -1 }],
      ["youth_rust", 212, 100, { ...LEFT, hops: true, start: 4 }],
    ],
  ],
  [
    "PRO.31",
    "A wise and strong woman",
    "This woman works hard, helps the poor and speaks kindly. Her children stand up and thank her.",
    "home_room",
    [
      ["young_woman_standing_gold", 120, 114],
      ["vegetable_basket", 176, 50, { y: 194, loop: "" }],
      ["girl_joyful", 234, 86, { ...LEFT, hops: true }],
      ["boy_standing", 286, 86, { ...LEFT, hops: true, start: 2 }],
    ],
  ],
  [
    "ECC.4",
    "Two are better than one",
    "Two are better than one. If one falls down, a friend can help the other get up.",
    "wilderness_desert_road",
    [
      ["young_man_standing_blue", 140, 112],
      ["man_green", 212, 112, LEFT],
    ],
  ],
  // The prophets
  [
    "ISA.9",
    "A child is born",
    "Isaiah tells of a child who will be born, a son who will be called Prince of Peace.",
    "hills_night",
    [
      ["star", 180, 70, { y: 76, shade: false, loop: "twinkle" }],
      ["isaiah", 180, 112, { talks: true }],
    ],
    { light: 180 },
  ],
  [
    "ISA.11",
    "The wolf and the lamb",
    "In the time of peace that is coming, wild and gentle animals rest together, and a little child leads them.",
    "green_pasture",
    [
      ["lion_calm", 96, 124],
      ["cow", 206, 92],
      ["lamb", 160, 56, { y: 196 }],
      ["samuel_boy", 260, 94, LEFT],
      ["goat", 318, 66],
    ],
  ],
  [
    "ISA.43",
    "Do not be afraid",
    "God tells His people not to be afraid. When they go through deep water, He will be with them.",
    "sea_of_galilee",
    [
      ["young_woman_standing_blue", 132, 110],
      ["girl_standing", 188, 86],
      ["man_green", 252, 110, LEFT],
    ],
  ],
  [
    "ISA.55",
    "Come and drink",
    "Everyone who is thirsty may come and drink, even with no money! God gives what is good for free.",
    "rocky_spring_oasis",
    [
      ["boy_standing", 172, 88, { comes: -1 }],
      ["young_woman_standing_rust", 234, 108, { ...LEFT, comes: 1 }],
      ["man_blue", 304, 106, { ...LEFT, comes: 1 }],
    ],
  ],
  [
    "JER.31",
    "A new promise",
    "God says He has always loved His people. One day He will make a new promise with them and write His words on their hearts.",
    "hills_dusk",
    [
      ["elder_red", 104, 116],
      ["scroll_on_reading_stand", 160, 62, { y: 194, loop: "" }],
      ["young_woman_joyful_gold", 226, 106, LEFT],
      ["girl_joyful", 284, 84, LEFT],
    ],
  ],
  [
    "LAM.3",
    "New every morning",
    "Jerusalem has been destroyed, and the writer is very sad. But he remembers that God’s mercies are new every morning.",
    "desert_road_dawn",
    [["elder_red_sad", 180, 118, { mood: "cry" }]],
    { light: 180 },
  ],
  [
    "EZK.1",
    "Ezekiel sees a vision",
    "By a river in Babylon, the heavens open, and Ezekiel sees a bright, shining vision of God’s glory.",
    "nile_bank",
    [["ezekiel", 128, 116]],
    { light: 240 },
  ],
  [
    "DAN.9",
    "An angel comes while Daniel prays",
    "Daniel prays for his people and says they are sorry. While he is still praying, Gabriel comes to help him understand.",
    "upper_room_windows",
    [
      ["daniel_kneeling_prayer", 112, 124],
      ["angel_standing", 254, 128, { ...LEFT, comes: 1 }],
    ],
  ],
  [
    "DAN.10",
    "Do not be afraid",
    "Beside a great river, Daniel sees a shining messenger and has no strength left. The messenger tells him not to be afraid.",
    "nile_bank",
    [
      ["daniel_kneeling", 120, 108],
      ["angel_standing", 250, 130, LEFT],
    ],
    { light: 250 },
  ],
  [
    "HOS.11",
    "God loves His child",
    "God says He loved Israel like a little child. He taught them to walk and held them in His arms, and He will not give them up.",
    "flat_roof_home",
    [
      ["man_green", 182, 112],
      ["samuel_boy", 244, 82, LEFT],
    ],
  ],
  [
    "JOL.2",
    "God will pour out His Spirit",
    "Locusts have eaten the crops. God asks the people to come back to Him, and promises to pour out His Spirit on them all.",
    "hill_country_olive_fig_trees",
    [
      ["elder_red", 104, 116],
      ["young_man_kneeling_rust", 196, 100, LEFT],
      ["young_woman_standing_plum", 266, 106, LEFT],
    ],
  ],
  [
    "AMO.7",
    "God calls Amos from his sheep",
    "Amos is a shepherd who takes care of fig trees. God calls him to go and speak to His people.",
    "hill_country_olive_fig_trees",
    [
      ["man_green", 150, 118],
      ["lamb", 220, 60, { y: 194 }],
      ["lamb", 278, 56, { y: 188 }],
    ],
  ],
  [
    "MIC.5",
    "A King from Bethlehem",
    "Micah says that a ruler will come from the little town of Bethlehem.",
    "flat_roof_home",
    [
      ["star", 262, 62, { y: 72, shade: false, loop: "twinkle" }],
      ["elder_red", 216, 116],
    ],
    { dark: 0.45 },
  ],
  [
    "MIC.6",
    "What does God want?",
    "Micah says what the LORD wants: do what is fair, love mercy, and walk humbly with God.",
    "ancient_city_street",
    [
      ["elder_red", 110, 118],
      ["man_blue", 214, 108, LEFT],
      ["youth_rust", 276, 94, LEFT],
    ],
  ],
  [
    "HAB.3",
    "Joy even when things go wrong",
    "Even if the fig trees have no fruit and there are no sheep in the pen, Habakkuk will still be glad in the LORD.",
    "hill_country_olive_fig_trees",
    [["old_man_joyful", 180, 118]],
  ],
  [
    "ZEP.3",
    "God sings over His people",
    "Zephaniah says that the LORD is with His people. He will be glad over them and sing for joy.",
    "hills_dusk",
    [
      ["young_woman_joyful_blue", 116, 108],
      ["girl_joyful", 178, 86],
      ["boy_standing", 226, 84],
      ["old_man_joyful", 288, 108, LEFT],
    ],
  ],
  [
    "ZEC.9",
    "Your King is coming",
    "Zechariah tells the people to be glad. Their King is coming, gentle, and riding on a young donkey.",
    "ancient_fortress_gate",
    [
      ["donkey_foal", 244, 92],
      ["elder_red", 92, 114],
      ["girl_joyful", 156, 90],
    ],
  ],
  [
    "MAL.4",
    "The sun will rise",
    "Malachi says that the sun of righteousness will rise with healing. People will jump for joy like calves let out to play.",
    "desert_road_dawn",
    [
      ["cow", 96, 84],
      ["girl_joyful", 170, 88],
      ["young_man_joyful_rust", 236, 108, LEFT],
      ["cow", 310, 78, LEFT],
    ],
  ],
  // The Gospels
  [
    "MAT.23",
    "Like a hen with her chicks",
    "Jesus warns leaders who only want to look good. He is sad for Jerusalem. “How often I have longed to gather your children together, as a hen gathers her chicks under her wings.”",
    "temple_courtyard",
    [
      ["jesus_adult_solemn", 126, 122],
      ["elder_red", 232, 112, LEFT],
      ["man_blue", 298, 106, LEFT],
    ],
  ],
  [
    "MAT.24",
    "Jesus will come back",
    "Jesus tells His friends that He will come back. Only the Father knows when. “Therefore keep watch, because you do not know the day on which your Lord will come.”",
    "hill_country_olive_fig_trees",
    [
      ["jesus_sitting_talking", 180, 114],
      ["peter_open", 78, 106],
      ["john_apostle", 272, 104, LEFT],
      ["andrew", 326, 100, LEFT],
    ],
  ],
  [
    "MRK.13",
    "Stay awake and be ready",
    "Four of Jesus’ friends ask Him what will happen one day. Jesus says, “And what I say to you, I say to everyone: Keep watch!”",
    "hills_dusk",
    [
      ["jesus_sitting_talking", 176, 114],
      ["peter_open", 56, 104],
      ["andrew", 108, 102],
      ["john_apostle", 248, 102, LEFT],
      ["james_son_of_zebedee", 306, 104, LEFT],
    ],
  ],
  [
    "JHN.16",
    "Your sadness will turn to joy",
    "Jesus tells His friends, “You will grieve, but your grief will turn to joy.” The Holy Spirit will come and help them.",
    "home_night",
    [
      ["jesus", 180, 122, { talks: true }],
      ["peter_open_sad", 84, 108],
      ["john_apostle_sorrow", 278, 106, LEFT],
    ],
  ],
  // Acts
  // The letters and Revelation
  [
    "ROM.8",
    "Nothing can keep us from God’s love",
    "Paul says that nothing in all the world can keep us away from the love of God in Christ Jesus.",
    "hills_dusk",
    [
      ["paul_speaking", 126, 116, { talks: true }],
      ["young_woman_joyful_gold", 206, 106, LEFT],
      ["boy_standing", 262, 84, { ...LEFT, hops: true }],
    ],
  ],
  [
    "ROM.12",
    "Love one another",
    "Paul says to love one another like family, to share with people in need, and to be glad with those who are glad.",
    "home_room",
    [
      ["old_woman_standing", 76, 108],
      ["bread_on_table", 136, 58, { y: 194, loop: "" }],
      ["young_man_joyful_rust", 192, 108],
      ["girl_joyful", 252, 84, { ...LEFT, hops: true }],
      ["man_green", 314, 108, LEFT],
    ],
  ],
  [
    "1CO.12",
    "One body with many parts",
    "Paul says the church is like a body. Eyes, hands and feet are all different, and every one of them is needed.",
    "home_room_2",
    [
      ["old_man_joyful", 56, 108],
      ["young_woman_standing_blue", 122, 106],
      ["boy_standing", 176, 84, { hops: true }],
      ["man_blue", 238, 108, LEFT],
      ["ethiopian_eunuch", 306, 110, LEFT],
    ],
  ],
  [
    "1CO.15",
    "Jesus is alive",
    "Paul reminds the church that Jesus died for our sins, was buried, and was raised on the third day. Many people saw Him.",
    "tomb_open_without_stone",
    [["jesus", 246, 116, LEFT]],
  ],
  [
    "2CO.9",
    "A cheerful giver",
    "God loves a cheerful giver, Paul writes. He wants people to give because they want to, not because they have to.",
    "ancient_city_street",
    [
      ["girl_joyful", 118, 90, { comes: -1 }],
      ["vegetable_basket", 176, 54, { y: 194, loop: "" }],
      ["old_woman_standing", 242, 106, LEFT],
    ],
  ],
  [
    "GAL.6",
    "Help carry the load",
    "Help one another carry heavy loads. That is what Jesus wants us to do.",
    "wilderness_desert_road",
    [
      ["servant_male_jug", 126, 110, { comes: -1 }],
      ["servant_female_basket", 204, 108, { ...LEFT, comes: 1 }],
      ["boy_standing", 266, 84, LEFT],
    ],
  ],
  [
    "EPH.2",
    "Saved by God’s grace",
    "Paul says that we are saved by grace, through faith. It is a gift from God, not something we earn.",
    "home_room",
    [
      ["paul_writing", 176, 196, { y: 198, loop: "" }],
    ],
  ],
  [
    "EPH.4",
    "Be kind and forgive",
    "Paul says to be kind and tender-hearted, and to forgive one another, just as God forgave us in Christ.",
    "flat_roof_home",
    [
      ["boy_standing", 192, 92],
      ["girl_joyful", 246, 90, { ...LEFT, hops: true }],
    ],
  ],
  [
    "PHP.2",
    "Jesus the servant",
    "Jesus is Lord, yet He came as a servant and gave His life. Paul says to be humble like Him and care about others.",
    "hill_country_olive_fig_trees",
    [
      ["jesus", 138, 122, { talks: true }],
      ["young_woman_standing_gold", 220, 106, LEFT],
      ["boy_standing", 276, 84, { ...LEFT, comes: 1 }],
    ],
  ],
  [
    "PHP.3",
    "Keep running",
    "Paul says he is like a runner who looks ahead and keeps going toward the prize.",
    pressOn,
  ],
  [
    "COL.1",
    "Jesus is over everything",
    "Everything in heaven and on earth was made through Jesus and for Him, and He holds it all together.",
    "hills_night",
    [
      ["stars", 90, 62, { y: 72, shade: false, loop: "twinkle" }],
      ["full_moon", 280, 54, { y: 74, shade: false, loop: "glow" }],
      ["jesus", 180, 120],
    ],
    { light: 180 },
  ],
  [
    "1TH.5",
    "Always be joyful",
    "Paul says to be joyful always, to keep praying, and to give thanks in everything.",
    "home_room",
    [
      ["young_man_joyful_rust", 100, 110, { hops: true, start: 2 }],
      ["young_woman_joyful_blue", 176, 108],
      ["girl_joyful", 238, 86, { ...LEFT, hops: true }],
      ["old_man_joyful", 300, 108, LEFT],
    ],
  ],
  [
    "1TI.4",
    "Young people can lead the way",
    "Paul tells Timothy not to let anyone look down on him because he is young. He can show others how to live and love.",
    "home_room_2",
    [
      ["timothy", 124, 114, { talks: true }],
      ["man_green", 220, 110, LEFT],
      ["boy_standing", 282, 84, LEFT],
    ],
  ],
  [
    "2TI.1",
    "Timothy’s grandmother and mother",
    "Paul remembers the faith that Timothy’s grandmother Lois and his mother Eunice had, and he sees it in Timothy too.",
    "home_room",
    [
      ["old_woman_standing", 92, 112, { talks: true }],
      ["timothy", 178, 112],
      ["young_woman_standing_blue", 260, 110, LEFT],
    ],
  ],
  [
    "2TI.3",
    "The Scriptures you have known",
    "Paul reminds Timothy that he has known the Scriptures since he was little, and that they teach us how to live.",
    "home_room",
    [
      ["timothy", 140, 114, { talks: true }],
      ["scroll_on_reading_stand", 206, 62, { y: 194, loop: "" }],
    ],
  ],
  [
    "2TI.4",
    "I have finished the race",
    "Paul is a prisoner, and he knows his life is almost over. He has kept the faith, and the Lord stays by his side.",
    "roman_prison",
    [
      ["paul_sad", 160, 116, { bows: true }],
      ["scroll_on_reading_stand", 220, 62, { y: 194, loop: "" }],
    ],
    { dark: 0.3 },
  ],
  [
    "HEB.4",
    "Jesus understands",
    "Jesus knows what it is like to be tempted, yet He never sinned. So we can come to God for help and be brave about it.",
    "hills_dusk",
    [
      ["jesus", 146, 122, { talks: true }],
      ["boy_scared", 222, 86, { ...LEFT, comes: 1 }],
    ],
  ],
  [
    "HEB.12",
    "Keep your eyes on Jesus",
    "Life is like a race. Let us keep going, with our eyes on Jesus.",
    theRace,
  ],
  [
    "HEB.13",
    "Welcome strangers",
    "Keep on loving one another. Welcome strangers, for some people have welcomed angels without knowing it.",
    "flat_roof_home",
    [
      ["old_man_joyful", 172, 108, { talks: true }],
      ["young_woman_standing_gold", 232, 104],
      ["young_man_standing_blue", 310, 108, { ...LEFT, comes: 1 }],
    ],
  ],
  [
    "JAS.1",
    "Ask God for wisdom",
    "James says that if you need wisdom, ask God, who gives gladly. Do not just listen to His words. Do what they say.",
    "home_room",
    [
      ["boy_standing", 140, 92],
      ["scroll_on_reading_stand", 196, 62, { y: 194, loop: "" }],
      ["old_man_joyful", 262, 110, { ...LEFT, talks: true }],
    ],
  ],
  [
    "JAS.2",
    "Treat everyone the same",
    "James says not to treat a rich person better than a poor one. Faith shows itself in what we do.",
    "home_room_2",
    [
      ["young_man_standing_gold", 82, 112],
      ["man_green", 176, 112],
      ["sick_man_standing_joyful", 262, 106, { ...LEFT, comes: 1 }],
    ],
  ],
  [
    "JAS.3",
    "Kind words",
    "A small spark can set a whole forest on fire. James says our words are like that, so we must be careful with them.",
    "hills_dusk",
    [
      ["campfire", 262, 64, { y: 194, loop: "flicker" }],
      ["boy_standing", 110, 92],
      ["girl_standing", 170, 90, LEFT],
    ],
  ],
  [
    "JAS.5",
    "Pray for one another",
    "James says to pray when you are in trouble, and to sing when you are happy. Elijah prayed, and it did not rain for three and a half years.",
    "desert_dusk",
    [["elijah_prayer", 180, 116, { bows: true }]],
  ],
  [
    "1PE.5",
    "God cares about you",
    "Peter says to give all your worries to God, because He cares for you.",
    "hills_dusk",
    [
      ["peter_reaching", 126, 114, { talks: true }],
      ["boy_scared", 210, 86, LEFT],
      ["young_woman_standing_blue", 270, 104, LEFT],
    ],
  ],
  [
    "2PE.1",
    "Peter remembers the mountain",
    "Peter writes to people who believe in Jesus. God has given them everything they need to live His way, he says.",
    "home_room",
    [
      ["peter_reaching", 108, 118, { talks: true }],
      ["scroll_on_reading_stand", 196, 66, { y: 194, loop: "" }],
    ],
  ],
  [
    "1JN.1",
    "God is light",
    "John says that God is light, and there is no darkness in Him at all. If we tell Him our sins, He forgives us.",
    "desert_road_dawn",
    [["john_revelator_writing_scroll", 180, 118]],
    { light: 180 },
  ],
  [
    "1JN.3",
    "Children of God",
    "See how much the Father loves us: we are called His children! John says to love with actions, not only with words.",
    "green_pasture",
    [
      ["old_man_joyful", 90, 110],
      ["girl_joyful", 160, 88, { hops: true }],
      ["boy_standing", 214, 88, { hops: true, start: 2 }],
      ["young_woman_joyful_gold", 278, 106, LEFT],
    ],
  ],
  [
    "3JN.1",
    "Welcoming travelers",
    "John thanks his friend Gaius for being kind to traveling teachers, even ones he did not know.",
    "flat_roof_home",
    [
      ["man_green", 176, 112],
      ["young_man_standing_blue", 252, 108, LEFT],
      ["youth_rust", 310, 92, LEFT],
    ],
  ],
  [
    "REV.2",
    "Letters to the churches",
    "Jesus tells John to write to seven churches. He knows what each one is going through, and helps them stay true.",
    "sea_of_galilee",
    [["john_revelator_writing_scroll", 150, 118]],
  ],
  [
    "REV.3",
    "Jesus knocks at the door",
    "Jesus says He stands at the door and knocks. If anyone hears Him and opens it, He will come in.",
    "flat_roof_home",
    [["jesus_heals", 132, 98, { flip: true, y: 164 }]],
  ],
  [
    "REV.7",
    "People from every nation",
    "John sees a crowd too big to count, from every nation. They praise God, and He will wipe away every tear.",
    "heaven",
    [
      ["ethiopian_eunuch", 54, 108, { hops: true, start: 3 }],
      ["young_woman_joyful_blue", 120, 106],
      ["old_man_joyful", 182, 106],
      ["girl_joyful", 238, 84, { hops: true }],
      ["young_man_joyful_rust", 300, 106, { ...LEFT, hops: true, start: 2 }],
    ],
    { many: "glad", light: 180 },
  ],
];

// Lights in the sky are painted as soft light, around (x, y).
const IN_SKY = {
  sun: (x, y) => sun(x, y),
  full_moon: (x, y) => moon(x, y),
  stars: () => starlight(),
  star: (x, y) => starlight(18) + sun(x, y, 5, "#fff3c4"),
  white_cloud: (x, y) =>
    shaded(
      [
        ["#fff", 0.9],
        ["#fff", 0.55],
        ["#fff", 0],
      ],
      (soft) =>
        [
          [-46, 6, 52, 18],
          [0, 0, 70, 26],
          [44, 8, 56, 18],
        ]
          .map(
            ([dx, dy, rx, ry]) =>
              `<ellipse cx="${x + dx}" cy="${y + dy}" rx="${rx}" ry="${ry}" fill="${soft}"/>`,
          )
          .join(""),
      { round: true },
    ),
};

// many: how the crowd behind the people feels ("calm", "glad", "worried"), or whose army it is ("israel", "enemy").
// Every other page sees the crowd from its other side, so it does not look the same each time.
const manyPeople = (many, cast) => {
  const drawn = (/israel|enemy/.test(many) ? army : crowd)(180, 156, 350, many);
  return cast.length % 2 ? drawn : `<g transform="matrix(-1 0 0 1 360 0)">${drawn}</g>`;
};

// Draws one of them: something behind, the people, something in front, and a light or a darkness over it.
export const drawScene = ([place, cast, { many, behind, front, light, dark, fire, wet, hush } = {}]) => [
  backdrop(place, { hush }),
  ...(dark ? [paint(`<rect width="360" height="200" fill="#1c1a33" opacity="${dark}"/>`, { light: true })] : []),
  ...(light ? [paint(beam(light, 170), { light: true })] : []),
  ...(fire ? [paint(FIRE_PILLAR, { loop: "flicker" })] : []),
  ...(many ? [paint(manyPeople(many, cast))] : []),
  ...(behind ? [paint(behind)] : []),
  ...cast.flatMap(([name, x, size, { becomes, ...options } = {}]) => {
    if (IN_SKY[name]) return paint(IN_SKY[name](x, 34), { loop: options.loop });
    const standing = { size, ...options, ...(hush ? { loop: "" } : {}) };
    return becomes ? changes(name, becomes, x, 35, standing) : someone(name, x, standing);
  }),
  ...(wet ? [paint(rain, { loop: "rain" })] : []),
  ...(front ? [paint(front)] : []),
];

// The pages of a longer story, each one written like a one-scene story, or with its own { seconds, parts }.
export const pagesOf = (pages) =>
  pages.map(([from, words, ...scene]) => ({
    from,
    words,
    ...(typeof scene[0] === "function"
      ? scene[0]()
      : scene[0].parts
      ? scene[0]
      : { seconds: Math.max(8, Math.round(words.length / 13)), parts: drawScene(scene) }),
  }));

// By chapter, for STORIES (js/art/art.js) and MOVING_STORIES (moving-stories.js).
export const SHORT_STORIES = Object.fromEntries(
  SCENES.map((scene) => {
    const [chapter, label, words, ...drawn] = scene;
    const name = `short-${chapter.replace(".", "-").toLowerCase()}`;
    return [
      chapter,
      {
        title: label,
        caption: words,
        draw: () =>
          storybook(chapter, name, label, [
            { from: 1, words, ...(drawn[0].parts ? drawn[0] : { seconds: 10, parts: drawScene(drawn) }) },
          ]),
      },
    ];
  }),
);
