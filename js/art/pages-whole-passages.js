// Passages the kids' storybooks give in full, a line or two to a page, in the words of the Berean
// Standard Bible: nothing left out and nothing put another way. Words in quotation marks are the
// Bible's own. How an entry is written: pages-full-stories.js.
import { inStep } from "./the-letters.js";
import { SINAI_SHAKES, mosesGoesUp } from "./at-mount-sinai.js";
import { SHEPHERD } from "./the-lord-is-my-shepherd.js";

const LEFT = { flip: true };
const lamb = (x, y, size, options) => ["lamb", x, size, { y, ...options }];
const SKY = { y: 142, shade: false, loop: "" };

// The Ten Commandments, told on the mountain (Exodus 20) and again to the children (Deuteronomy 5):
// the same pictures, and each chapter's own words and verses.
const SINAI = ["mount_sinai", 262, 150, { y: 160, shade: false, loop: "" }];
const commandments = {
  egypt: [
    "desert_road_dawn",
    [
      SINAI,
      ["moses_staff_solemn", 92, 120, { talks: true }],
      ["man_green", 176, 104, LEFT],
      ["girl_standing", 224, 82, LEFT],
    ],
    { light: 92, many: "calm" },
  ],
  oneGod: [
    "hills_dusk",
    [
      ["man_green", 118, 114, { talks: true }],
      ["girl_standing", 180, 86],
      ["young_woman_standing_rust", 244, 108, LEFT],
    ],
    { light: 180 },
  ],
  idol: [
    "hills_dusk",
    [
      ["elder_red", 118, 114, { talks: true }],
      ["boy_standing", 226, 88, LEFT],
    ],
  ],
  bow: ["desert_road_dawn", [["young_man_kneeling_rust", 180, 104, { bows: true }]], { light: 180 }],
  jealous: ["desert_dusk", [SINAI, ["moses_staff_solemn", 110, 122, { talks: true }]], { hush: true }],
  devotion: [
    "hill_country_olive_fig_trees",
    [
      ["old_man_joyful", 58, 106],
      ["old_woman_standing", 112, 102],
      ["man_blue", 172, 110],
      ["young_woman_joyful_gold", 232, 106, LEFT],
      ["girl_joyful", 286, 86, { ...LEFT, hops: true }],
      ["boy_standing", 328, 82, { ...LEFT, hops: true, start: 2 }],
    ],
  ],
  name: [
    "wilderness_desert_road",
    [
      ["elder_red", 112, 116, { talks: true }],
      ["girl_standing", 214, 86, LEFT],
      ["youth_rust", 270, 96, LEFT],
    ],
  ],
  sabbath: ["family_loving_children", []],
  work: [
    "green_pasture",
    [
      ["wheat_clump", 66, 88, { y: 194, loop: "sway" }],
      ["man_green", 148, 114, { bows: true }],
      ["grain_basket", 206, 54, { y: 194, loop: "" }],
      ["young_woman_standing_gold", 266, 108, LEFT],
    ],
  ],
  rest: [
    "green_pasture",
    [
      ["man_blue", 96, 110],
      ["boy_standing", 150, 84, { hops: true, start: 2 }],
      ["girl_joyful", 194, 84, { hops: true }],
      ["donkey", 290, 92, { flip: true }],
    ],
  ],
  everyone: [
    "green_pasture",
    [
      ["ox", 74, 92],
      ["servant_female_basket", 160, 106, { comes: -1 }],
      ["youth_rust", 220, 96, LEFT],
      ["man_green", 286, 110, LEFT],
    ],
  ],
  parents: [
    "home_room",
    [
      ["old_man_joyful", 84, 110],
      ["old_woman_standing", 146, 106],
      ["young_man_joyful_rust", 236, 110, { ...LEFT, bows: true }],
      ["girl_joyful", 296, 86, LEFT],
    ],
  ],
  life: [
    "hills_dusk",
    [
      ["man_blue", 130, 112, { comes: -1 }],
      ["man_green", 228, 112, LEFT],
    ],
  ],
  marriage: ["marriage_caring_couple", []],
  steal: [
    "ancient_city_street",
    [
      ["young_woman_standing_gold", 92, 108],
      ["bread_basket", 156, 52, { y: 194, loop: "" }],
      ["boy_standing", 236, 88, { ...LEFT, comes: 1 }],
    ],
  ],
  truth: [
    "ancient_fortress_gate",
    [
      ["elder_red", 106, 114],
      ["youth_rust", 196, 98, { ...LEFT, talks: true }],
      ["man_blue", 270, 110, LEFT],
    ],
  ],
  covet: ["flat_roof_home", [["man_green", 230, 112, { ...LEFT, comes: -1 }]]],
  neighbors: [
    "green_pasture",
    [
      ["ox", 70, 92],
      ["donkey", 158, 84],
      ["man_blue", 236, 110, LEFT],
      ["man_green", 298, 110, { ...LEFT, talks: true }],
    ],
  ],
  tablets: [
    "desert_road_dawn",
    [SINAI, ["moses_reading_tablets", 150, 122, { talks: true }]],
    { light: 150 },
  ],
  thunder: [{ seconds: SINAI_SHAKES, parts: mosesGoesUp() }],
};
const by = (verse, words, scene) => [verse, words, ...commandments[scene]];

// The two greatest commandments, asked and answered in the temple (Matthew 22, Mark 12).
export const LOVE_GOD = [
  "hills_dusk",
  [
    ["girl_joyful", 104, 90],
    ["man_green", 170, 112],
    ["young_woman_joyful_gold", 240, 108, LEFT],
  ],
  { light: 170 },
];
export const LOVE_NEIGHBOR = ["love_patient_kind", []];

const HILLSIDE = [
  "green_pasture",
  [
    ["jesus", 122, 120],
    ["peter_open", 208, 108, LEFT],
    ["girl_joyful", 262, 86, LEFT],
    ["man_blue", 316, 106, LEFT],
  ],
  { many: "calm" },
];
const child = (x, options) => ["girl_joyful", x, 90, options];

// The Lord's Prayer (Matthew 6:9-13; Luke 11:2-4).
const prayer = {
  father: [
    "hills_dusk",
    [
      ["jesus_praying", 180, 122, { bows: true }],
      ["john_apostle", 84, 106],
      ["peter_open", 278, 108, LEFT],
    ],
    { light: 180 },
  ],
  kingdom: [
    "desert_road_dawn",
    [["young_man_kneeling_rust", 126, 98, { bows: true }], child(212), ["old_man_joyful", 268, 108, LEFT]],
    { light: 180 },
  ],
  bread: [
    "home_room",
    [
      ["man_green", 92, 112],
      ["bread_on_table", 176, 74, { y: 196, loop: "" }],
      child(248, { ...LEFT, hops: true }),
      ["young_woman_joyful_gold", 306, 106, LEFT],
    ],
  ],
  forgive: [
    "ancient_city_street",
    [
      ["man_blue", 142, 112, { comes: -1 }],
      ["youth_rust", 212, 98, LEFT],
    ],
    { light: 180 },
  ],
  keep: [
    "dark_valley",
    [
      ["man_green", 150, 112, { comes: -1 }],
      ["boy_standing", 206, 86],
    ],
    { light: 176 },
  ],
};

export const WHOLE_PASSAGES = {
  // Old Testament
  "EXO.20": [
    "God gives the Ten Commandments",
    [
      by(
        1,
        "“And God spoke all these words: I am the LORD your God, who brought you out of the land of Egypt, out of the house of slavery.”",
        "egypt",
      ),
      by(3, "“You shall have no other gods before Me.”", "oneGod"),
      by(
        4,
        "“You shall not make for yourself an idol in the form of anything in the heavens above, on the earth below, or in the waters beneath.”",
        "idol",
      ),
      by(
        5,
        "“You shall not bow down to them or worship them; for I, the LORD your God, am a jealous God,”",
        "bow",
      ),
      by(
        5,
        "“visiting the iniquity of the fathers on their children to the third and fourth generations of those who hate Me,”",
        "jealous",
      ),
      by(
        6,
        "“but showing loving devotion to a thousand generations of those who love Me and keep My commandments.”",
        "devotion",
      ),
      by(
        7,
        "“You shall not take the name of the LORD your God in vain, for the LORD will not leave anyone unpunished who takes His name in vain.”",
        "name",
      ),
      by(8, "“Remember the Sabbath day by keeping it holy.”", "sabbath"),
      by(9, "“Six days you shall labor and do all your work,”", "work"),
      by(
        10,
        "“but the seventh day is a Sabbath to the LORD your God, on which you must not do any work—”",
        "rest",
      ),
      by(
        10,
        "“neither you, nor your son or daughter, nor your manservant or maidservant or livestock, nor the foreigner within your gates.”",
        "everyone",
      ),
      [
        11,
        "“For in six days the LORD made the heavens and the earth and the sea and all that is in them, but on the seventh day He rested.”",
        "creation_day6_animals_people",
        [],
      ],
      [
        11,
        "“Therefore the LORD blessed the Sabbath day and set it apart as holy.”",
        "creation_day7_rest",
        [],
      ],
      by(
        12,
        "“Honor your father and mother, so that your days may be long in the land that the LORD your God is giving you.”",
        "parents",
      ),
      by(13, "“You shall not murder.”", "life"),
      by(14, "“You shall not commit adultery.”", "marriage"),
      by(15, "“You shall not steal.”", "steal"),
      by(16, "“You shall not bear false witness against your neighbor.”", "truth"),
      by(
        17,
        "“You shall not covet your neighbor’s house. You shall not covet your neighbor’s wife,”",
        "covet",
      ),
      by(
        17,
        "“or his manservant or maidservant, or his ox or donkey, or anything that belongs to your neighbor.”",
        "neighbors",
      ),
      by(
        18,
        "There is thunder and lightning, and the mountain is smoking. The people stand far away, and Moses goes near to God.",
        "thunder",
      ),
    ],
  ],
  "LEV.19": [
    "Love your neighbor",
    [
      [
        9,
        "“When you reap the harvest of your land, you are not to reap to the very edges of your field or gather the gleanings of your harvest.”",
        "green_pasture",
        [
          ["wheat_clump", 54, 90, { y: 194, loop: "sway" }],
          ["man_green", 132, 112, { bows: true }],
          ["grain_basket", 190, 54, { y: 194, loop: "" }],
          ["wheat_clump", 306, 94, { y: 194, loop: "sway" }],
        ],
      ],
      [
        10,
        "“You must not strip your vineyard bare or gather its fallen grapes. Leave them for the poor and the foreigner. I am the LORD your God.”",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 38, 62, { y: 92, shade: false, loop: "" }],
          ["grapevine", 322, 62, { y: 86, shade: false, loop: "" }],
          ["old_woman_standing", 104, 106, { talks: true, start: 5 }],
          ["grapevine", 170, 44, { y: 197, loop: "" }],
          ["young_woman_joyful_gold", 236, 108, { ...LEFT, bows: true }],
          ["boy_standing", 292, 84, LEFT],
        ],
      ],
      [
        11,
        "“You must not steal. You must not lie or deceive one another.”",
        "ancient_city_street",
        [
          ["man_blue", 124, 112, { talks: true }],
          ["youth_rust", 224, 98, LEFT],
        ],
      ],
      [
        14,
        "“You must not curse the deaf or place a stumbling block before the blind, but you shall fear your God. I am the LORD.”",
        "ancient_city_street",
        [
          ["sick_man_standing_worried", 144, 108],
          ["boy_standing", 212, 88, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        18,
        "“Do not seek revenge or bear a grudge against any of your people, but love your neighbor as yourself. I am the LORD.”",
        ...LOVE_NEIGHBOR,
      ],
      [
        32,
        "“You are to rise in the presence of the elderly, honor the aged, and fear your God. I am the LORD.”",
        "home_room",
        [
          ["youth_rust", 120, 98, { bows: true }],
          ["girl_standing", 172, 86, { bows: true, start: 2 }],
          ["old_woman_standing", 240, 106, LEFT],
        ],
      ],
      [
        34,
        "“You must treat the foreigner living among you as native-born and love him as yourself, for you were foreigners in the land of Egypt.”",
        "green_pasture",
        [
          ["man_blue", 112, 110, { talks: true }],
          ["ethiopian_eunuch", 196, 112, LEFT],
          ["boy_standing", 256, 86, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  ],
  "NUM.6": [
    "Aaron’s blessing",
    [
      [
        22,
        "God tells Moses how Aaron and his sons are to bless the people.",
        "wilderness_desert_road",
        [
          ["wilderness_tents", 180, 104, SKY],
          ["moses_staff_solemn", 122, 120],
          ["aaron_priest", 232, 114, LEFT],
        ],
      ],
      [
        24,
        "“May the LORD bless you and keep you;”",
        "wilderness_desert_road",
        [
          ["wilderness_tents", 180, 104, SKY],
          ["aaron_priest", 82, 116, { talks: true }],
          ["young_woman_standing_rust", 182, 108, LEFT],
          ["boy_standing", 234, 84, LEFT],
          ["man_green", 290, 110, LEFT],
        ],
        { light: 210 },
      ],
      [
        25,
        "“may the LORD cause His face to shine upon you and be gracious to you;”",
        "desert_road_dawn",
        [
          ["sun", 180, 60],
          ["old_man_joyful", 84, 108],
          ["girl_joyful", 146, 88, { hops: true }],
          ["man_green", 214, 112, LEFT],
          ["young_woman_joyful_gold", 278, 108, LEFT],
        ],
        { light: 180 },
      ],
      [
        26,
        "“may the LORD lift up His countenance toward you and give you peace.”",
        "hills_night",
        [
          ["stars", 180, 60],
          ["man_green", 128, 112],
          ["girl_standing", 184, 86],
          ["young_woman_standing_rust", 238, 108, LEFT],
        ],
        { light: 184 },
      ],
      [
        27,
        "“So they shall put My name on the Israelites, and I will bless them.”",
        "hill_country_olive_fig_trees",
        [
          ["aaron_priest", 84, 112],
          ["young_man_joyful_rust", 160, 108],
          ["young_woman_joyful_plum", 224, 106],
          ["girl_joyful", 282, 84, { ...LEFT, hops: true }],
        ],
        { light: 180 },
      ],
    ],
  ],
  "DEU.5": [
    "Moses tells the Ten Commandments again",
    [
      by(
        1,
        "Moses calls all the people together. He tells them again the commandments God gave at the mountain.",
        "egypt",
      ),
      by(
        6,
        "“I am the LORD your God, who brought you out of the land of Egypt, out of the house of slavery. You shall have no other gods before Me.”",
        "oneGod",
      ),
      by(
        8,
        "“You shall not make for yourself an idol in the form of anything in the heavens above, on the earth below, or in the waters beneath.”",
        "idol",
      ),
      by(
        9,
        "“You shall not bow down to them or worship them; for I, the LORD your God, am a jealous God,”",
        "bow",
      ),
      by(
        9,
        "“visiting the iniquity of the fathers on their children to the third and fourth generations of those who hate Me,”",
        "jealous",
      ),
      by(
        10,
        "“but showing loving devotion to a thousand generations of those who love Me and keep My commandments.”",
        "devotion",
      ),
      by(
        11,
        "“You shall not take the name of the LORD your God in vain, for the LORD will not leave anyone unpunished who takes His name in vain.”",
        "name",
      ),
      by(
        12,
        "“Observe the Sabbath day by keeping it holy, as the LORD your God has commanded you.”",
        "sabbath",
      ),
      by(
        13,
        "“Six days you shall labor and do all your work, but the seventh day is a Sabbath to the LORD your God, on which you must not do any work—”",
        "rest",
      ),
      by(
        14,
        "“neither you, nor your son or daughter, nor your manservant or maidservant, nor your ox or donkey or any of your livestock,”",
        "everyone",
      ),
      by(
        14,
        "“nor the foreigner within your gates, so that your manservant and maidservant may rest as you do.”",
        "work",
      ),
      [
        15,
        "“Remember that you were a slave in the land of Egypt, and that the LORD your God brought you out of there with a mighty hand and an outstretched arm.”",
        "red_sea_waters_return",
        [],
      ],
      by(15, "“That is why the LORD your God has commanded you to keep the Sabbath day.”", "egypt"),
      by(16, "“Honor your father and your mother, as the LORD your God has commanded you,”", "parents"),
      by(
        16,
        "“so that your days may be long and that it may go well with you in the land that the LORD your God is giving you.”",
        "devotion",
      ),
      by(17, "“You shall not murder.”", "life"),
      by(18, "“You shall not commit adultery.”", "marriage"),
      by(19, "“You shall not steal.”", "steal"),
      by(20, "“You shall not bear false witness against your neighbor.”", "truth"),
      by(
        21,
        "“You shall not covet your neighbor’s wife. You shall not covet your neighbor’s house or field,”",
        "covet",
      ),
      by(
        21,
        "“or his manservant or maidservant, or his ox or donkey, or anything that belongs to your neighbor.”",
        "neighbors",
      ),
      by(22, "“And He wrote them on two tablets of stone and gave them to me.”", "tablets"),
    ],
  ],
  "PSA.23": [
    "The LORD is my shepherd",
    [
      [1, "“The LORD is my shepherd; I shall not want.”", SHEPHERD.shepherd],
      [2, "“He makes me lie down in green pastures;”", SHEPHERD.pastures],
      [2, "“He leads me beside quiet waters.”", SHEPHERD.waters],
      [3, "“He restores my soul;”", SHEPHERD.soul],
      [3, "“He guides me in the paths of righteousness for the sake of His name.”", SHEPHERD.paths],
      [4, "“Even though I walk through the valley of the shadow of death,”", SHEPHERD.valley],
      [4, "“I will fear no evil, for You are with me;”", SHEPHERD.withMe],
      [4, "“Your rod and Your staff, they comfort me.”", SHEPHERD.staff],
      [5, "“You prepare a table before me in the presence of my enemies.”", SHEPHERD.table],
      [5, "“You anoint my head with oil;”", SHEPHERD.oil],
      [5, "“my cup overflows.”", SHEPHERD.cup],
      [6, "“Surely goodness and mercy will follow me all the days of my life,”", SHEPHERD.goodness],
      [6, "“and I will dwell in the house of the LORD forever.”", SHEPHERD.house],
    ],
  ],
  "ECC.3": [
    "A time for everything",
    [
      [
        1,
        "“To everything there is a season, and a time for every purpose under heaven:”",
        "green_pasture",
        [
          ["fruit_tree", 280, 130, { y: 180, loop: "sway" }],
          ["solomon", 126, 120, { comes: -1 }],
        ],
      ],
      [
        2,
        "“a time to be born and a time to die,”",
        "hills_dusk",
        [
          ["young_woman_joyful_blue", 104, 108, { bows: true }],
          ["baby_in_basket", 162, 62, { y: 196, loop: "" }],
          ["old_man_joyful", 252, 108, { ...LEFT, talks: true }],
        ],
      ],
      [
        2,
        "“a time to plant and a time to uproot,”",
        "green_pasture",
        [
          ["man_green", 124, 112, { bows: true }],
          ["grass", 184, 48, { y: 196, loop: "sway" }],
          ["vegetable_basket", 240, 56, { y: 194, loop: "" }],
        ],
      ],
      [
        3,
        "“a time to kill and a time to heal, a time to break down and a time to build,”",
        "ancient_city_street",
        [
          ["wall_builder", 134, 104, { bows: true }],
          ["building_stones", 206, 72, { y: 192, loop: "" }],
          ["carries_stone_blue", 278, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        4,
        "“a time to weep and a time to laugh,”",
        "home_room",
        [
          ["young_woman_crying_plum", 116, 110, { mood: "cry", bows: true }],
          ["young_man_joyful_rust", 240, 112, { ...LEFT, hops: true }],
        ],
      ],
      [
        4,
        "“a time to mourn and a time to dance,”",
        "hill_country_olive_fig_trees",
        [
          ["girl_joyful", 98, 90, { hops: true }],
          ["old_man_joyful", 164, 108, { hops: true, start: 1 }],
          ["young_woman_joyful_gold", 228, 108, { ...LEFT, hops: true, start: 2 }],
          ["boy_standing", 284, 86, { ...LEFT, hops: true, start: 3 }],
        ],
      ],
      [
        5,
        "“a time to cast away stones and a time to gather stones together, a time to embrace and a time to refrain from embracing,”",
        "wilderness_desert_road",
        [
          ["man_green", 108, 112, { bows: true }],
          ["stones_bare", 186, 74, { y: 194, loop: "" }],
          ["carries_stone_blue", 266, 112, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        6,
        "“a time to search and a time to count as lost, a time to keep and a time to discard,”",
        "home_night",
        [
          ["old_woman_standing", 150, 108, { comes: -1 }],
          ["lamp_on_table", 222, 72, { y: 196, loop: "" }],
        ],
      ],
      [
        7,
        "“a time to tear and a time to mend, a time to be silent and a time to speak,”",
        "home_room",
        [
          ["young_woman_standing_blue", 124, 110, { talks: true }],
          ["girl_standing", 214, 88, { ...LEFT, bows: true }],
        ],
      ],
      [
        8,
        "“a time to love and a time to hate, a time for war and a time for peace.”",
        "hills_dusk",
        [
          ["soldier_standing", 82, 112, { comes: -1 }],
          ["young_woman_joyful_gold", 190, 108],
          ["girl_joyful", 244, 86, { ...LEFT, hops: true }],
        ],
      ],
      [
        11,
        "“He has made everything beautiful in its time.”",
        "green_pasture",
        [
          ["wildflowers", 74, 84, { y: 196, loop: "sway" }],
          ["girl_joyful", 160, 92, { hops: true }],
          ["solomon", 236, 116, { ...LEFT, bows: true }],
          ["wildflowers", 314, 74, { y: 196, loop: "sway" }],
        ],
      ],
    ],
  ],
  // New Testament
  "MAT.5": [
    "Jesus teaches on the mountain",
    [
      [
        1,
        "Jesus sees the crowds. He goes up on the mountain and sits down, and He begins to teach.",
        "sermon_on_mount",
        [],
      ],
      [
        3,
        "“Blessed are the poor in spirit, for theirs is the kingdom of heaven.”",
        "hills_dusk",
        [["young_man_kneeling_rust", 180, 104]],
        { light: 180 },
      ],
      [
        4,
        "“Blessed are those who mourn, for they will be comforted.”",
        "home_room",
        [
          ["young_woman_crying_plum", 142, 110, { mood: "cry", bows: true }],
          ["old_woman_standing", 220, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        5,
        "“Blessed are the meek, for they will inherit the earth.”",
        "green_pasture",
        [["girl_standing", 142, 90], lamb(212, 194, 60, LEFT)],
      ],
      [
        6,
        "“Blessed are those who hunger and thirst for righteousness, for they will be filled.”",
        "home_room",
        [
          ["young_man_joyful_rust", 116, 112, { talks: true }],
          ["bread_on_table", 194, 72, { y: 196, loop: "" }],
          ["girl_joyful", 268, 88, { ...LEFT, hops: true }],
        ],
      ],
      [
        7,
        "“Blessed are the merciful, for they will be shown mercy.”",
        "ancient_city_street",
        [
          ["sick_man_sitting_begging", 128, 86],
          ["bread_basket", 184, 44, { y: 195, loop: "" }],
          ["young_woman_joyful_gold", 246, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        8,
        "“Blessed are the pure in heart, for they will see God.”",
        "desert_road_dawn",
        [["boy_standing", 180, 94]],
        { light: 180 },
      ],
      [
        9,
        "“Blessed are the peacemakers, for they will be called sons of God.”",
        "hill_country_olive_fig_trees",
        [
          ["man_blue", 100, 110, { comes: -1 }],
          ["young_man_standing_gold", 180, 114, { talks: true, start: 5 }],
          ["man_green", 260, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        10,
        "“Blessed are those who are persecuted because of righteousness, for theirs is the kingdom of heaven.”",
        "hills_dusk",
        [["youth_rust_sad", 180, 102]],
        { light: 180 },
      ],
      [
        11,
        "“Blessed are you when people insult you, persecute you, and falsely say all kinds of evil against you because of Me.”",
        "ancient_city_street",
        [
          ["man_blue_angry", 94, 110, { talks: true }],
          ["young_woman_standing_rust", 232, 108, { ...LEFT, bows: true }],
        ],
      ],
      [
        12,
        "“Rejoice and be glad, because great is your reward in heaven, for in the same way they persecuted the prophets before you.”",
        ...HILLSIDE,
      ],
      [
        14,
        "“You are the light of the world. A city on a hill cannot be hidden.”",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 126, 120, { talks: true }],
          ["girl_joyful", 210, 88, LEFT],
          ["boy_standing", 256, 86, LEFT],
        ],
        { light: 180 },
      ],
      [
        15,
        "“Neither do people light a lamp and put it under a basket. Instead, they set it on a stand, and it gives light to everyone in the house.”",
        "home_night",
        [
          ["girl_joyful", 108, 90, { hops: true }],
          ["lamp_on_table", 180, 78, { y: 196, loop: "" }],
          ["man_green", 256, 112, LEFT],
        ],
      ],
      [
        16,
        "“In the same way, let your light shine before men, that they may see your good deeds and glorify your Father in heaven.”",
        ...LOVE_NEIGHBOR,
      ],
    ],
  ],
  "MAT.6": [
    "The Lord’s Prayer",
    [
      [
        1,
        "On the mountain, Jesus keeps teaching the people. He tells them to give and to pray quietly, not to show off.",
        "sermon_on_mount",
        [],
      ],
      [
        6,
        "“But when you pray, go into your inner room, shut your door, and pray to your Father, who is unseen.”",
        "home_night",
        [["young_man_kneeling_rust", 180, 104, { bows: true }]],
        { light: 180 },
      ],
      [
        9,
        "“So then, this is how you should pray: ‘Our Father in heaven, hallowed be Your name.’”",
        ...prayer.father,
      ],
      [10, "“Your kingdom come, Your will be done, on earth as it is in heaven.”", ...prayer.kingdom],
      [11, "“Give us this day our daily bread.”", ...prayer.bread],
      [12, "“And forgive us our debts, as we also have forgiven our debtors.”", ...prayer.forgive],
      [13, "“And lead us not into temptation, but deliver us from the evil one.”", ...prayer.keep],
      [
        14,
        "“For if you forgive men their trespasses, your heavenly Father will also forgive you.”",
        "home_room",
        [
          ["old_man_joyful", 136, 110, { talks: true }],
          ["youth_rust", 212, 98, { ...LEFT, comes: 1 }],
        ],
        { light: 176 },
      ],
      [
        20,
        "“But store up for yourselves treasures in heaven, where moth and rust do not destroy, and where thieves do not break in and steal.”",
        ...HILLSIDE,
      ],
      [
        26,
        "“Look at the birds of the air: They do not sow or reap or gather into barns, and yet your heavenly Father feeds them.”",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 108, 120, { talks: true }],
          ["sparrow", 196, 30, { y: 190, hops: true }],
          ["sparrow", 246, 34, { y: 194, hops: true, start: 2 }],
          ["girl_joyful", 302, 88, LEFT],
        ],
      ],
      [
        28,
        "“Consider how the lilies of the field grow: They do not labor or spin.”",
        "green_pasture",
        [
          ["wildflowers", 66, 92, { y: 196, loop: "sway" }],
          ["jesus", 172, 120, { talks: true }],
          ["boy_standing", 236, 86, LEFT],
          ["wildflowers", 304, 86, { y: 196, loop: "sway" }],
        ],
      ],
      [
        33,
        "“But seek first the kingdom of God and His righteousness, and all these things will be added unto you.”",
        ...HILLSIDE,
      ],
    ],
  ],
  "MAT.7": [
    "Ask, seek and knock",
    [
      [
        7,
        "“Ask, and it will be given to you;”",
        "green_pasture",
        [
          ["jesus", 132, 120, { talks: true }],
          ["boy_standing", 214, 90, LEFT],
          ["girl_joyful", 264, 86, { ...LEFT, hops: true }],
        ],
      ],
      [
        7,
        "“seek, and you will find;”",
        "hills_dusk",
        [["old_man_joyful", 124, 110, { comes: -1 }], lamb(212, 194, 60, LEFT)],
      ],
      [
        7,
        "“knock, and the door will be opened to you.”",
        "flat_roof_home",
        [["youth_rust", 128, 74, { ...LEFT, y: 134, comes: 1, talks: true, start: 4 }]],
      ],
      [
        8,
        "“For everyone who asks receives; he who seeks finds; and to him who knocks, the door will be opened.”",
        ...HILLSIDE,
      ],
      [
        9,
        "“Which of you, if his son asks for bread, will give him a stone? Or if he asks for a fish, will give him a snake?”",
        "home_room",
        [
          ["man_green", 112, 114, { talks: true, start: 5 }],
          ["bread_on_table", 178, 66, { y: 196, loop: "" }],
          ["boy_standing", 242, 88, { ...LEFT, talks: true }],
        ],
      ],
      [
        11,
        "“…how much more will your Father in heaven give good things to those who ask Him!”",
        "desert_road_dawn",
        [["girl_joyful", 180, 94, { hops: true }]],
        { light: 180 },
      ],
      [12, "“In everything, then, do to others as you would have them do to you.”", ...LOVE_NEIGHBOR],
      [
        24,
        "Jesus tells of two houses. Rain and wind come. The one on rock stands, and the one on sand falls. Hear His words and do them!",
        "wise_foolish_houses",
        [],
      ],
    ],
  ],
  "MAT.22": [
    "The greatest commandment",
    [
      [
        15,
        "In the temple, leaders ask Jesus hard questions, and He answers them.",
        "pharisee_sadducee_debate",
        [],
      ],
      [
        35,
        "An expert in the law asks Him: “Teacher, which commandment is the greatest in the Law?”",
        "jesus_greatest_commandments",
        [],
      ],
      [
        37,
        "“Love the Lord your God with all your heart and with all your soul and with all your mind.”",
        ...LOVE_GOD,
      ],
      [38, "“This is the first and greatest commandment.”", "jesus_greatest_commandments", []],
      [39, "“And the second is like it: ‘Love your neighbor as yourself.’”", ...LOVE_NEIGHBOR],
      [
        40,
        "“All the Law and the Prophets hang on these two commandments.”",
        "temple_courtyard",
        [
          ["jesus", 136, 122, { talks: true }],
          ["leader_gray", 244, 114, LEFT],
        ],
      ],
    ],
  ],
  "LUK.11": [
    "Jesus teaches His friends to pray",
    [
      [
        1,
        "Jesus is praying. When He finishes, one of His disciples says, “Lord, teach us to pray.”",
        "hills_dusk",
        [
          ["jesus_praying", 206, 120, LEFT],
          ["john_apostle", 108, 108, { talks: true }],
          ["peter_open", 48, 106],
        ],
      ],
      [2, "“Father, hallowed be Your name.”", ...prayer.father],
      [2, "“Your kingdom come.”", ...prayer.kingdom],
      [3, "“Give us each day our daily bread.”", ...prayer.bread],
      [4, "“And forgive us our sins, for we also forgive everyone who sins against us.”", ...prayer.forgive],
      [4, "“And lead us not into temptation.”", ...prayer.keep],
      [
        5,
        "In His story, a man knocks at midnight to ask a friend for bread. He keeps asking, and he gets what he needs.",
        "home_night",
        [
          ["man_blue", 124, 112, { comes: -1, talks: true }],
          ["bread_on_table", 180, 58, { y: 194, loop: "" }],
          ["man_green", 236, 112, LEFT],
        ],
      ],
      [
        9,
        "“So I tell you: Ask, and it will be given to you; seek, and you will find; knock, and the door will be opened to you.”",
        "flat_roof_home",
        [["jesus", 232, 122, { ...LEFT, talks: true }]],
      ],
      [
        10,
        "“For everyone who asks receives; he who seeks finds; and to him who knocks, the door will be opened.”",
        "home_night",
        [
          ["man_blue", 124, 112],
          ["bread_on_table", 180, 58, { y: 194, loop: "" }],
          ["man_green", 236, 112, LEFT],
        ],
        { light: 180 },
      ],
      [
        11,
        "A good father gives his child good food, not a snake. Our Father in heaven gives even better, the Holy Spirit, to those who ask.",
        "home_room",
        [
          ["man_green", 120, 116],
          ["boy_standing", 226, 84, { ...LEFT, hops: true }],
          ["bread_on_table", 174, 58, { y: 194, loop: "" }],
        ],
      ],
    ],
  ],
  "JHN.3": [
    "God so loved the world",
    [
      [
        1,
        "A leader named Nicodemus comes to Jesus at night. He says that he knows Jesus is a teacher who has come from God.",
        "nicodemus_listens_to_jesus",
        [],
      ],
      [
        3,
        "“Truly, truly, I tell you, no one can see the kingdom of God unless he is born again,” Jesus says.",
        "home_night",
        [
          ["jesus", 126, 122, { talks: true }],
          ["nicodemus", 238, 114, LEFT],
        ],
        { light: 126 },
      ],
      [
        4,
        "“How can a man be born when he is old?” Nicodemus asks.",
        "home_night",
        [
          ["jesus", 116, 120],
          ["nicodemus", 236, 118, { ...LEFT, talks: true }],
        ],
      ],
      [
        5,
        "“Truly, truly, I tell you, no one can enter the kingdom of God unless he is born of water and the Spirit,” Jesus says.",
        "home_night",
        [["jesus", 180, 124, { talks: true }]],
        { light: 180 },
      ],
      [
        8,
        "“The wind blows where it wishes. You hear its sound, but you do not know where it comes from or where it is going,” Jesus says. “So it is with everyone born of the Spirit.”",
        "hills_night",
        [
          ["jesus", 126, 122, { talks: true }],
          ["nicodemus", 236, 114, LEFT],
          ["white_cloud", 270, 70, { y: 62, shade: false }],
        ],
      ],
      [
        14,
        "Long ago, people who looked up at the snake that Moses lifted up were saved from dying. Jesus says that He must be lifted up too.",
        "bronze_serpent_pole",
        [],
      ],
      [
        16,
        "“For God so loved the world that He gave His one and only Son,”",
        "hills_night",
        [
          ["stars", 180, 60],
          ["jesus", 180, 124],
        ],
        { light: 180 },
      ],
      [
        16,
        "“that everyone who believes in Him shall not perish but have eternal life.”",
        "hill_country_olive_fig_trees",
        [
          ["old_man_joyful", 62, 106, { bows: true }],
          ["girl_joyful", 118, 88, { hops: true }],
          ["jesus", 184, 122],
          ["boy_standing", 246, 86, { ...LEFT, hops: true, start: 3 }],
          ["young_woman_joyful_gold", 302, 106, LEFT],
        ],
        { light: 184 },
      ],
      [
        17,
        "“For God did not send His Son into the world to condemn the world, but to save the world through Him.”",
        "nicodemus_listens_to_jesus",
        [],
      ],
      [
        21,
        "“But whoever practices the truth comes into the Light,” Jesus says.",
        "desert_road_dawn",
        [["jesus", 180, 124]],
        { light: 180 },
      ],
      [
        22,
        "Later, John is still baptizing people, at a place with plenty of water. Now Jesus’ disciples are baptizing people too.",
        "john_baptizes_people",
        [],
      ],
      [
        26,
        "Some of John’s friends are upset. “Look, everyone is going to Him,” they say about Jesus.",
        "river_bank",
        [
          ["john_the_baptist", 226, 124, { flip: true }],
          ["old_man_worried", 76, 112, { comes: -1, talks: true }],
          ["young_man_standing_blue", 134, 112, { comes: -1, start: 0.4 }],
        ],
      ],
      [
        30,
        "But John is not upset. He is full of joy! “He must increase; I must decrease,” John says.",
        "river_bank",
        [
          ["john_the_baptist", 180, 134, { talks: true }],
          ["old_man_joyful", 72, 110],
          ["young_man_joyful_rust", 292, 112, { flip: true }],
        ],
        { light: 180 },
      ],
    ],
  ],
  "1CO.13": [
    "Love is patient, love is kind",
    [
      [
        1,
        "“If I speak in the tongues of men and of angels, but have not love, I am only a ringing gong or a clanging cymbal.”",
        "ancient_city_street",
        [["paul_speaking", 180, 118, { talks: true }]],
      ],
      [
        2,
        "“If I have the gift of prophecy and can fathom all mysteries and all knowledge,”",
        "home_room",
        [
          ["paul_writing", 176, 196, { y: 198, loop: "" }],
        ],
      ],
      [
        2,
        "“and if I have absolute faith so as to move mountains, but have not love, I am nothing.”",
        "wilderness_desert_road",
        [["paul_speaking", 180, 116, { talks: true }]],
      ],
      [
        3,
        "“If I give all I possess to the poor and exult in the surrender of my body, but have not love, I gain nothing.”",
        "ancient_city_street",
        [
          ["sick_man_sitting_begging", 120, 86],
          ["bread_basket", 180, 48, { y: 195, loop: "" }],
          ["young_man_standing_gold", 246, 114, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        4,
        "“Love is patient, love is kind. It does not envy, it does not boast, it is not proud.”",
        ...LOVE_NEIGHBOR,
      ],
      [
        5,
        "“It is not rude, it is not self-seeking, it is not easily angered, it keeps no account of wrongs.”",
        "home_room",
        [
          ["old_man_joyful", 124, 110, { talks: true }],
          ["youth_rust", 224, 98, LEFT],
        ],
      ],
      [
        6,
        "“Love takes no pleasure in evil, but rejoices in the truth.”",
        "hill_country_olive_fig_trees",
        [
          ["young_woman_joyful_gold", 126, 108],
          ["girl_joyful", 220, 90, { ...LEFT, hops: true }],
        ],
      ],
      [
        7,
        "“It bears all things, believes all things, hopes all things, endures all things.”",
        "family_loving_children",
        [],
      ],
      [
        8,
        "“Love never fails. But where there are prophecies, they will cease; where there are tongues, they will be restrained;”",
        "hills_dusk",
        [
          ["old_man_joyful", 142, 110, { talks: true }],
          ["old_woman_standing", 212, 106, LEFT],
        ],
        { light: 176 },
      ],
      [
        8,
        "“where there is knowledge, it will be dismissed. For we know in part and we prophesy in part, but when the perfect comes, the partial passes away.”",
        "desert_road_dawn",
        [["paul_speaking", 180, 116, { talks: true }]],
        { light: 180 },
      ],
      [
        11,
        "“When I was a child, I talked like a child, I thought like a child, I reasoned like a child. When I became a man, I set aside childish ways.”",
        "ancient_city_street",
        [
          ["boy_standing", 124, 88, { hops: true }],
          ["paul_speaking", 236, 116, { ...LEFT, talks: true }],
        ],
      ],
      [
        12,
        "“Now we see but a dim reflection as in a mirror; then we shall see face to face.”",
        "river_bank",
        [["young_woman_standing_blue", 180, 112]],
        { light: 180 },
      ],
      [
        12,
        "“Now I know in part; then I shall know fully, even as I am fully known.”",
        "hills_night",
        [
          ["stars", 180, 60],
          ["paul_speaking", 180, 116, { talks: true }],
        ],
        { light: 180 },
      ],
      [
        13,
        "“And now these three remain: faith, hope, and love; but the greatest of these is love.”",
        "family_loving_children",
        [],
      ],
    ],
  ],
  "GAL.5": [
    "The fruit of the Spirit",
    [
      [
        14,
        "“The entire law is fulfilled in a single decree: ‘Love your neighbor as yourself.’”",
        ...LOVE_NEIGHBOR,
      ],
      [22, "“But the fruit of the Spirit is love,”", "family_loving_children", []],
      [
        22,
        "“joy, peace,”",
        "green_pasture",
        [
          ["fruit_tree", 286, 130, { y: 182, loop: "sway" }],
          ["girl_joyful", 92, 92, { hops: true }],
          ["young_man_joyful_rust", 156, 112],
          ["boy_standing", 214, 88, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        22,
        "“patience, kindness,”",
        "home_room",
        [
          ["old_woman_standing", 116, 108],
          ["bread_on_table", 182, 64, { y: 196, loop: "" }],
          ["girl_joyful", 246, 90, { ...LEFT, hops: true }],
        ],
      ],
      [
        22,
        "“goodness, faithfulness,”",
        "ancient_city_street",
        [
          ["sick_man_sitting_begging", 122, 86],
          ["water_pitcher", 178, 48, { y: 195, loop: "" }],
          ["young_woman_joyful_gold", 240, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        23,
        "“gentleness, and self-control.”",
        "green_pasture",
        [["boy_standing", 142, 92, { bows: true }], lamb(212, 194, 62, LEFT)],
      ],
      [
        23,
        "“Against such things there is no law.”",
        "green_pasture",
        [
          ["fruit_tree", 230, 150, { y: 184, loop: "sway" }],
          ["girl_joyful", 96, 94, { hops: true }],
          ["boy_standing", 150, 90],
        ],
        { light: 124 },
      ],
      [25, "“Since we live by the Spirit, let us walk in step with the Spirit.”", inStep],
    ],
  ],
  "EPH.6": [
    "The armor of God",
    [
      [1, "“Children, obey your parents in the Lord, for this is right.”", "family_loving_children", []],
      [
        4,
        "“Fathers, do not provoke your children to wrath; instead, bring them up in the discipline and instruction of the Lord.”",
        "home_room",
        [
          ["man_green", 126, 116, { talks: true }],
          ["girl_joyful", 210, 88, { ...LEFT, hops: true }],
          ["boy_standing", 262, 86, LEFT],
        ],
      ],
      [10, "“Finally, be strong in the Lord and in His mighty power.”", "armor_of_god", []],
      [
        11,
        "“Put on the full armor of God, so that you can make your stand against the devil’s schemes.”",
        "hills_dusk",
        [["armor_soldier", 180, 128, { comes: -1 }]],
        { light: 180 },
      ],
      [
        12,
        "“For our struggle is not against flesh and blood, but against the rulers, against the authorities,”",
        "ancient_fortress_gate",
        [["armor_soldier", 180, 128]],
      ],
      [
        12,
        "“against the powers of this world’s darkness, and against the spiritual forces of evil in the heavenly realms.”",
        "dark_valley",
        [["armor_soldier", 180, 128]],
        { light: 180 },
      ],
      [
        13,
        "“Therefore take up the full armor of God, so that when the day of evil comes, you will be able to stand your ground, and having done everything, to stand.”",
        "dark_valley",
        [["armor_soldier", 180, 128]],
        { light: 180 },
      ],
      [
        14,
        "“Stand firm then, with the belt of truth buckled around your waist, with the breastplate of righteousness arrayed,”",
        "armor_of_god",
        [],
      ],
      [
        15,
        "“and with your feet fitted with the readiness of the gospel of peace.”",
        "wilderness_desert_road",
        [["armor_soldier", 180, 128, { comes: -1 }]],
      ],
      [
        16,
        "“In addition to all this, take up the shield of faith, with which you can extinguish all the flaming arrows of the evil one.”",
        "armor_of_god",
        [],
      ],
      [
        17,
        "“And take the helmet of salvation and the sword of the Spirit, which is the word of God.”",
        "armor_of_god",
        [],
      ],
      [
        18,
        "“Pray in the Spirit at all times, with every kind of prayer and petition.”",
        "hills_dusk",
        [
          ["old_woman_standing", 86, 104],
          ["bearded_man_kneeling", 180, 112, { bows: true }],
          ["young_man_kneeling_rust", 268, 98, { ...LEFT, bows: true, start: 2 }],
        ],
        { light: 180 },
      ],
      [
        18,
        "“To this end, stay alert with all perseverance in your prayers for all the saints.”",
        "hills_night",
        [
          ["stars", 180, 60],
          ["bearded_man_kneeling", 180, 118, { bows: true }],
        ],
        { light: 180 },
      ],
    ],
  ],
};
