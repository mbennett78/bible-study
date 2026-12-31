// The kids' storybooks told page by page with the painted people and places, one entry per chapter.
// Each page follows its passage. God is never drawn as a person.
//   "BOOK.chapter": [name for screen readers, [page, page ...]]
//   page: [first verse, words, painted place, people and things, options], drawn like a one-scene story
//   (js/art/pages-short-stories.js)
import {
  fourBeasts,
  greatTree,
  letterCarried,
  pulledUp,
  rainAndFruit,
  riverDeepens,
  riverTrees,
  sheepComeHome,
  throneOfFire,
  withTheClouds,
} from "./the-prophets.js";
import { storybook } from "./picture-book.js";
import {
  CLIMBS,
  ESCAPES,
  FALLS,
  ROLLS,
  SHOOTS,
  CUTS,
  STATUE_IN_BED,
  TEARS,
  arrowSign,
  cart,
  cloth,
  cowsBringTheArk,
  downFromTheWindow,
  guardsCall,
  idol,
  idolFalls,
  lookUpTheCliff,
  cutsTheRobe,
  robeTears,
  secretPlan,
  wrappedSword,
  upTheCliff,
} from "./days-of-samuel.js";
import {
  SINAI_SHAKES,
  atItsFoot,
  heIsCalled,
  mosesGoesUp,
  theyCamp,
  theyGetReady,
  theyPromise,
  theyTremble,
} from "./at-mount-sinai.js";
import { COMES, ROUT, chariotsCome, theyRunAway } from "./deborah-and-barak.js";
import { LIMPS, WRESTLES, limps, wrestles } from "./jacob-wrestles.js";
import { FAR_OFF, farOff } from "./lot-is-led-out.js";
import { GOES_UP, templeGoesUp } from "./the-temple-goes-up.js";
import { NEW_TESTAMENT } from "./pages-full-stories-new.js";
import { PSALMS_AND_LETTERS } from "./pages-psalms-and-letters.js";
import {
  estherGoesIn,
  estherIsCrowned,
  feastOfJoy,
  goodNewsRides,
  hamanHurriesHome,
  mordecaiComesOut,
  mordecaiRides,
  mordecaiWalksBy,
  ridersCarryLetters,
  scepterHeldOut,
  vashtiIsSentFor,
} from "./queen-esther.js";
import { FLOATS, SINKS, ironFloats, ironSinks } from "./the-iron-floats.js";
import { BUILDS, FINISHED, buildAndGuard, halfAsHigh, wall, wallIsFinished } from "./the-wall-goes-up.js";
import { feast, pagesOf, seated } from "./pages-short-stories.js";
import { WHOLE_PASSAGES } from "./pages-whole-passages.js";
import {
  altar,
  cityWall,
  dreamCloud,
  flames,
  shaded,
  shine,
  table,
  tent,
  waves,
  buddingStaff,
} from "./scenery.js";
import { pouredOut } from "./the-chronicles.js";
import { birdsAndGoats } from "./sky-and-weather.js";

const LEFT = { flip: true };
const cries = { mood: "cry" };
const angry = { mood: "blush" };
const criesLeft = { flip: true, mood: "cry" };
const angryLeft = { flip: true, mood: "blush" };

// The red cord in Rahab's window (Joshua 2:18-21).
const RED_CORD = `<path d="M92 90 C 88 104, 97 116, 91 130 C 87 140, 94 146, 92 154" fill="none" stroke="#5e1712" stroke-width="5" stroke-linecap="round"/><path d="M92 90 C 88 104, 97 116, 91 130 C 87 140, 94 146, 92 154" fill="none" stroke="#c5342b" stroke-width="3.4" stroke-linecap="round"/>`;
// The tall cloud that led God's people by day (Exodus 13:21).
const CLOUD_PILLAR = shaded(
  [
    ["#fff", 0.95],
    ["#fff", 0.7],
    ["#fff", 0],
  ],
  (soft) =>
    [
      [276, 14, 56, 30],
      [262, 40, 44, 30],
      [284, 62, 46, 32],
      [266, 90, 42, 32],
      [280, 116, 44, 30],
      [270, 140, 52, 24],
    ]
      .map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${soft}"/>`)
      .join(""),
  { round: true },
);
// A cloth with bread and a jug set out on the ground, for a shared meal.
const CLOTH = `<path d="M128 176 h108 l 14 20 h-136 Z" fill="#e9d6ad" stroke="#5b3a1e" stroke-width="1.8" stroke-linejoin="round"/><path d="M121 186 h122" stroke="#b9713f" stroke-width="2" opacity=".6"/>`;

// The wings on the lion in Daniel's dream (Daniel 7:4)
const WINGS = shaded(
  ["#f3dfb4", "#b98a4e", "#7b532c"],
  (fill) =>
    `<g fill="${fill}" stroke="#5b3a1e" stroke-width="1.8" stroke-linejoin="round">${[-1, 1].map((side) => `<path transform="translate(180 128) scale(${side} 1)" d="M10 6 C 26 -34, 60 -62, 104 -66 C 100 -54, 96 -48, 90 -42 C 98 -42, 102 -42, 106 -44 C 100 -30, 92 -24, 84 -20 C 90 -18, 94 -18, 98 -18 C 90 -6, 80 0, 70 2 C 74 6, 78 6, 82 8 C 62 22, 34 24, 10 20 Z"/>`).join("")}</g>`,
);

// The heap of ashes where Job sits (Job 2:8).
const ASHES = `<path d="M88 203 C 92 190, 112 192, 122 183 C 140 188, 156 176, 178 181 C 200 174, 216 184, 232 184 C 250 188, 268 192, 272 203 Z" fill="#a39a93" stroke="#6d625b" stroke-width="1.4" stroke-linejoin="round"/><path d="M112 195 q 6 -3 12 0 M134 190 q 7 -3 13 0 M214 191 q 6 -3 12 0 M240 196 q 6 -3 11 0" fill="none" stroke="#d3ccc6" stroke-width="1.6" stroke-linecap="round"/>`;

const OLD_TESTAMENT = {
  // Genesis
  "GEN.13": [
    "Abram and Lot have too many animals for one land. Abram lets Lot choose first, and God promises Abram the land",
    [
      [
        1,
        "Abram and his nephew Lot travel together. They have so many animals that there is not enough grass for them all.",
        "green_pasture",
        [
          ["abraham", 112, 120, { comes: -1 }],
          ["man_blue", 214, 112, { ...LEFT, comes: 1 }],
          ["cow", 300, 78, { y: 164, comes: 1 }],
          ["lamb", 44, 54, { y: 192, comes: -1 }],
          ["lamb", 270, 54, { y: 196, comes: 1 }],
        ],
      ],
      [
        7,
        "The men who take care of the animals begin to quarrel.",
        "green_pasture",
        [
          ["man_green_angry", 126, 114, { talks: true }],
          ["youth_rust_sad", 62, 94],
          ["elisha_sad", 226, 112, { flip: true, talks: true, start: 3 }],
          ["goat", 306, 66, { y: 192, flip: true }],
        ],
      ],
      [
        8,
        "Abram does not want to fight. He lets Lot choose first which way to go.",
        "hill_country_olive_fig_trees",
        [
          ["abraham", 126, 122, { talks: true }],
          ["man_blue", 234, 114, { ...LEFT, bows: true, start: 5 }],
        ],
      ],
      [
        10,
        "Lot chooses the green valley by the Jordan River, and he sets off with his animals.",
        "river_road",
        [
          ["man_blue", 176, 116, { comes: -1 }],
          ["camel", 82, 100, { comes: -1 }],
          ["lamb", 248, 54, { y: 194, comes: -1 }],
        ],
      ],
      [
        14,
        "God tells Abram to look all around. He promises to give this land to Abram and his family.",
        "hills_dusk",
        [["abraham", 180, 124, { bows: true, start: 5 }]],
        { light: 180 },
      ],
    ],
  ],
  "GEN.14": [
    "Lot is carried off in a war. Abram rescues him, and Melchizedek blesses Abram",
    [
      [
        11,
        "There is a war between kings. Soldiers carry off Abram’s nephew Lot and all he has.",
        "desert_dusk",
        [
          ["soldier_standing", 88, 116, { comes: -1 }],
          ["man_blue_sad", 172, 110, { comes: -1 }],
          ["soldier_standing", 256, 116, { comes: -1 }],
        ],
      ],
      [
        13,
        "Someone gets away and tells Abram. Abram gathers his men and goes after them.",
        "hills_night",
        [
          ["abraham", 118, 120, { talks: true, start: 5 }],
          ["young_man_standing", 196, 110, { ...LEFT, comes: 1 }],
          ["joshua", 270, 112, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        16,
        "Abram brings everyone home safely: Lot, the women and the other people, and all their things.",
        "desert_road_dawn",
        [
          ["abraham", 262, 118, { comes: -1 }],
          ["man_blue", 182, 110, { comes: -1 }],
          ["young_woman_joyful_gold", 112, 106, { comes: -1 }],
          ["girl_joyful", 56, 82, { comes: -1 }],
        ],
      ],
      [
        18,
        "Melchizedek, a king and priest of God, brings bread and wine. He blesses Abram and praises God.",
        "hill_country_olive_fig_trees",
        [
          ["king_red", 122, 120, { talks: true }],
          ["bread_basket", 178, 48, { y: 194, loop: "" }],
          ["abraham", 236, 118, { ...LEFT, bows: true, start: 4 }],
        ],
      ],
    ],
  ],
  "GEN.16": [
    "Hagar runs away into the desert, and an angel finds her by a spring",
    [
      [
        1,
        "Sarai has no children. She gives her servant Hagar to Abram as a wife, so that Hagar can have a child for them.",
        "hills_dusk",
        [
          ["sarah_older_neutral", 84, 112],
          ["abraham", 174, 116, { talks: true }],
          ["young_woman_standing_rust", 260, 110, LEFT],
        ],
        { behind: tent(316, 168, 0.7) },
      ],
      [
        4,
        "Hagar is going to have a baby. She looks down on Sarai, and Sarai is harsh with her, so Hagar runs away.",
        "desert_dusk",
        [
          ["young_woman_crying_rust", 180, 116, { ...cries, comes: -1 }],
          ["stones", 300, 70, { loop: "" }],
        ],
      ],
      [
        7,
        "The angel of the LORD finds her beside a spring in the desert. He asks where she came from, and where she is going.",
        "rocky_spring_oasis",
        [
          ["young_woman_worried_rust", 126, 114],
          ["angel_standing", 246, 128, { ...LEFT, talks: true }],
        ],
      ],
      [
        8,
        "Hagar says that she is running away from Sarai. The angel tells her to go back home.",
        "rocky_spring_oasis",
        [
          ["young_woman_worried_rust", 126, 114, { talks: true }],
          ["angel_standing", 246, 128, { ...LEFT, talks: true, start: 5 }],
        ],
        { light: 246 },
      ],
      [
        10,
        "The angel makes her a promise. Her family will grow so big that nobody can count them all.",
        "rocky_spring_oasis",
        [
          ["young_woman_standing_rust", 126, 114],
          ["angel_standing", 246, 128, { ...LEFT, talks: true }],
        ],
        { light: 246 },
      ],
      [
        11,
        "She will have a son, and she must name him Ishmael. The LORD has heard her crying.",
        "rocky_spring_oasis",
        [
          ["young_woman_joyful_rust", 126, 114, { hops: true, start: 6 }],
          ["angel_standing", 246, 128, { ...LEFT, talks: true }],
        ],
        { light: 180 },
      ],
      [
        13,
        "Hagar gives the LORD a special name. She calls Him the God who sees her.",
        "rocky_spring_oasis",
        [["young_woman_joyful_rust", 180, 122, { talks: true }]],
        { light: 180 },
      ],
      [
        15,
        "Hagar goes home, and her baby boy is born. Abram names him Ishmael.",
        "hills_dusk",
        [
          ["abraham", 110, 118, { talks: true }],
          ["young_woman_joyful_rust", 222, 112, LEFT],
          ["baby_in_basket", 168, 66, { y: 196, loop: "" }],
        ],
      ],
    ],
  ],
  "GEN.17": [
    "God gives Abraham a new name",
    [
      [
        1,
        "Abram is ninety-nine years old. God speaks to him, and Abram bows down to the ground.",
        "hills_dusk",
        [["abraham_praying", 180, 124]],
        { light: 180 },
      ],
      [
        5,
        "God gives him a new name, Abraham, for he will be the father of many nations.",
        "hills_night",
        [
          ["stars", 180, 60],
          ["abraham", 180, 124, { bows: true }],
        ],
      ],
      [
        15,
        "Sarai gets a new name too. Now she is called Sarah, and God says that she will have a son.",
        "hills_dusk",
        [["sarah_older_neutral", 180, 118]],
        { behind: tent(290, 170, 0.85) },
      ],
      [
        17,
        "Abraham laughs. He will be one hundred years old, and Sarah will be ninety! God says it is true, and to name the boy Isaac.",
        "hills_dusk",
        [
          ["abraham", 130, 122, { hops: true }],
          ["sarah_older_surprised", 232, 112, { ...LEFT, talks: true }],
        ],
      ],
    ],
  ],
  "GEN.19": [
    "Lot and his family are led to safety",
    [
      [
        1,
        "Two angels come to the city of Sodom in the evening. Lot asks them to stay at his house.",
        "ancient_fortress_gate",
        [
          ["man_blue", 112, 112, { bows: true, start: 5 }],
          ["young_man_standing_gold", 212, 114, { ...LEFT, comes: 1 }],
          ["young_man_standing_blue", 280, 114, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        12,
        "The people of the city have done terrible things. The angels tell Lot to take his family and get out.",
        "home_night",
        [
          ["young_man_standing_gold", 80, 112, { talks: true }],
          ["young_man_standing_blue", 146, 112, { talks: true, start: 3 }],
          ["man_blue_sad", 246, 110, LEFT],
        ],
      ],
      [
        16,
        "Lot waits too long. So the angels take him, his wife and his two daughters by the hand and lead them out.",
        "desert_road_dawn",
        [
          ["young_man_standing_gold", 60, 112, { comes: -1 }],
          ["man_blue_sad", 122, 110, { comes: -1 }],
          ["young_woman_standing_rust", 184, 108, { comes: -1 }],
          ["girl_standing", 236, 88, { comes: -1 }],
          ["girl_scared", 278, 88, { comes: -1 }],
          ["young_man_standing_blue", 328, 110, { comes: -1 }],
        ],
      ],
      [
        17,
        "The angels say to run and not look back. God lets Lot go to a little town nearby.",
        "desert_road_dawn",
        [
          ["man_blue", 230, 112, { comes: -1 }],
          ["girl_scared", 164, 88, { comes: -1 }],
          ["girl_standing", 112, 88, { comes: -1 }],
        ],
      ],
      [
        24,
        "The LORD sends fire on the city, and it is gone. Lot’s wife looks back, and she becomes a pillar of salt.",
        { seconds: FAR_OFF, hush: true, parts: farOff() },
      ],
      [
        29,
        "God remembered Abraham, and He kept Lot safe.",
        "hills_dusk",
        [["abraham", 180, 122]],
        { hush: true },
      ],
    ],
  ],
  "GEN.20": [
    "Abraham tells the truth",
    [
      [
        1,
        "Abraham and Sarah come to a new land. Abraham is afraid, so he says that Sarah is his sister.",
        "desert_palm_road",
        [
          ["abraham_sad", 126, 118, { comes: -1 }],
          ["sarah_older_neutral", 226, 112, { comes: -1 }],
        ],
      ],
      [
        2,
        "King Abimelech sends for Sarah. In a dream, God tells him that she is married.",
        "palace_night",
        [["king_red_sad", 180, 122]],
        { light: 180 },
      ],
      [
        4,
        "The king did not know that Sarah was married. God knows that he did not mean to do wrong.",
        "palace_night",
        [["king_red_sad", 180, 122]],
        { light: 180 },
      ],
      [
        8,
        "Early the next morning, the king tells his servants about the dream. They are very scared.",
        "palace_throne",
        [
          ["king_red_sad", 104, 118, { talks: true }],
          ["man_green_sad", 210, 108, { ...LEFT, shakes: true }],
          ["man_blue_sad", 272, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        9,
        "The king asks Abraham why he did this. Abraham says that he was afraid.",
        "stone_hall",
        [
          ["king_red", 122, 120, { talks: true }],
          ["abraham_sad", 236, 118, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
      [
        11,
        "Abraham had thought that the people there did not respect God, and that someone might kill him.",
        "stone_hall",
        [
          ["abraham_sad", 134, 118, { talks: true }],
          ["sarah_older_neutral", 228, 110, LEFT],
        ],
      ],
      [
        14,
        "The king gives Sarah back, with sheep and cows, and says they may live anywhere in his land.",
        "green_pasture",
        [
          ["king_red", 84, 118, { talks: true }],
          ["abraham", 174, 114, LEFT],
          ["sarah_older_neutral", 238, 108, LEFT],
          ["cow", 316, 80, { y: 180, flip: true, comes: 1 }],
          ["lamb", 40, 54, { comes: -1 }],
        ],
      ],
      [
        16,
        "The king also gives a thousand pieces of silver. It shows everyone that Sarah did nothing wrong.",
        "palace_windows",
        [
          ["king_red", 112, 120, { talks: true }],
          ["sarah_older_neutral", 216, 112, LEFT],
          ["abraham", 288, 114, LEFT],
          ["silver_coins", 164, 34],
        ],
      ],
      [
        17,
        "Abraham prays for the king and his family, and God makes them well.",
        "hills_dusk",
        [["abraham_praying", 180, 122, { bows: true }]],
        { light: 180 },
      ],
      [
        18,
        "Now the women in the king’s family can have babies again.",
        "home_room",
        [
          ["young_woman_joyful_gold", 128, 112, { hops: true }],
          ["baby_in_basket", 196, 62, { y: 196, loop: "" }],
          ["old_woman_standing", 262, 104, LEFT],
        ],
      ],
    ],
  ],
  "GEN.26": [
    "Isaac keeps digging wells, and he makes peace",
    [
      [
        1,
        "There is not enough food in the land. Isaac and his family go to Gerar, where Abimelech is king.",
        "desert_road_dawn",
        [
          ["isaac", 128, 116, { comes: -1 }],
          ["young_woman_standing_blue", 206, 108, { comes: -1 }],
          ["lamb", 274, 52, { y: 194, comes: -1 }],
        ],
      ],
      [
        2,
        "The LORD tells Isaac to stay in this land. He promises to be with him and bless him.",
        "hills_dusk",
        [["isaac", 180, 120, { bows: true, start: 4 }]],
        { light: 180 },
      ],
      [
        7,
        "Isaac is afraid that someone will kill him, so he says that Rebekah is his sister. But she is his wife.",
        "village_road",
        [
          ["rebekah_standing", 90, 108],
          ["isaac_sad", 160, 116, { talks: true }],
          ["man_blue", 262, 110, LEFT],
        ],
      ],
      [
        9,
        "The king finds out that it isn’t true. He tells all his people not to hurt Isaac or his wife.",
        "green_pasture",
        [
          ["king_red", 100, 120, { talks: true }],
          ["isaac_sad", 214, 114, LEFT],
          ["young_woman_standing_blue", 286, 108, LEFT],
        ],
      ],
      [
        12,
        "God blesses Isaac. He has big crops and many sheep and cows. His neighbors are jealous, and they fill his wells with dirt.",
        "hill_country_olive_fig_trees",
        [
          ["isaac", 128, 116],
          ["wheat_and_barley", 56, 88, { y: 194, loop: "sway" }],
          ["lamb", 206, 54, { y: 194 }],
          ["man_green_sad", 292, 112, { ...LEFT, shakes: true }],
        ],
      ],
      [
        17,
        "Isaac moves away. He opens the wells that his father Abraham dug long ago, and gives them the same names again.",
        "desert_bend",
        [
          ["cistern", 188, 96, { loop: "" }],
          ["isaac", 96, 116, { talks: true }],
          ["servant_male_jug", 278, 106, { ...LEFT, bows: true }],
        ],
      ],
      [
        19,
        "He digs a new well too, but others say the water is theirs. He digs another, and they quarrel about that one too.",
        "desert_bend",
        [
          ["cistern", 188, 96, { loop: "" }],
          ["isaac_sad", 96, 114],
          ["man_green_angry", 262, 112, { ...LEFT, talks: true }],
          ["elisha_sad", 324, 106, { ...LEFT, talks: true, start: 3 }],
        ],
      ],
      [
        22,
        "Isaac does not fight. He moves on and digs again, and this time nobody quarrels. Now there is room for everyone!",
        "desert_bend",
        [
          ["cistern", 188, 96, { loop: "" }],
          ["isaac", 96, 118],
          ["youth_rust", 270, 96, { ...LEFT, hops: true }],
          ["girl_joyful", 322, 82, { ...LEFT, hops: true }],
        ],
      ],
      [
        24,
        "That night the LORD tells Isaac not to be afraid. Isaac builds an altar and prays.",
        "hills_night",
        [["isaac", 108, 116, { bows: true }]],
        { behind: altar(216, 186, 1), light: 180 },
      ],
      [
        26,
        "The king comes to make peace. Isaac makes a feast for him, and they promise not to hurt each other.",
        "hills_dusk",
        [
          ["isaac", 82, 114, { talks: true }],
          ["king_red", 284, 118, { ...LEFT, talks: true, start: 5 }],
          ["flatbread_plate", 182, 44, { y: 190, loop: "" }],
        ],
        { behind: CLOTH },
      ],
      [
        31,
        "Early the next morning they make their promises, and the king goes home in peace.",
        "desert_road_dawn",
        [
          ["isaac", 112, 116],
          ["king_red", 240, 118, { goes: 1 }],
        ],
      ],
      [
        32,
        "That same day, Isaac’s servants come with good news. They have found water!",
        "desert_bend",
        [
          ["cistern", 188, 96, { loop: "" }],
          ["isaac", 96, 118],
          ["servant_male_jug", 268, 106, { ...LEFT, comes: 1 }],
          ["youth_rust", 324, 94, { ...LEFT, comes: 1, start: 1 }],
        ],
      ],
    ],
  ],
  "GEN.30": [
    "Jacob’s family and flocks grow",
    [
      [
        1,
        "Rachel is very sad. Her sister Leah has children, and she does not.",
        "hills_dusk",
        [["rachel_worried", 180, 114, { ...cries, bows: true }]],
        { behind: tent(296, 170, 0.85) },
      ],
      [
        22,
        "God remembers Rachel. She has a baby boy, and she names him Joseph.",
        "home_room",
        [
          ["jacob", 104, 118],
          ["rachel_joyful", 224, 112, LEFT],
          ["baby_in_basket", 166, 66, { y: 196, loop: "" }],
        ],
        { light: 166 },
      ],
      [
        25,
        "Jacob wants to take his family home. Laban asks him to stay, for God has blessed him because of Jacob.",
        "flat_roof_home",
        [
          ["jacob", 176, 116, { talks: true }],
          ["elder_red", 282, 114, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
      [
        32,
        "For his pay, Jacob asks only for the spotted and speckled goats and the dark lambs.",
        "green_pasture",
        [
          ["jacob", 110, 116],
          ["goat", 190, 74],
          ["lamb", 246, 60, { y: 196, hops: true }],
          ["goat", 306, 66, { y: 188, flip: true }],
        ],
      ],
      [
        43,
        "Soon Jacob has very large flocks, and camels and donkeys too.",
        "green_pasture",
        [
          ["jacob", 160, 118],
          ["camel", 66, 100, { comes: -1 }],
          ["donkey", 246, 84, { y: 188 }],
          ["goat", 316, 64, { y: 194, flip: true, comes: 1 }],
        ],
      ],
    ],
  ],
  "GEN.31": [
    "Jacob goes home with his family, and he and Laban make peace",
    [
      [
        3,
        "God tells Jacob to go back to his own land, and promises to be with him.",
        "green_pasture",
        [
          ["jacob", 176, 118, { bows: true, start: 4 }],
          ["lamb", 254, 56, { y: 194, hops: true }],
          ["goat", 86, 64, { y: 192, comes: -1 }],
        ],
        { light: 176 },
      ],
      [
        17,
        "Jacob puts his children and his wives on camels and sets out for home. He does not tell his father-in-law, Laban.",
        "desert_road_dawn",
        [
          ["camel_saddled", 48, 104, { comes: -1 }],
          ["jacob", 122, 118, { comes: -1 }],
          ["young_woman_standing_plum", 200, 110, { comes: -1 }],
          ["young_woman_standing_rust", 284, 110, { comes: -1 }],
          ["lamb", 160, 46, { y: 198, comes: -1 }],
        ],
      ],
      [
        22,
        "Laban chases after them for seven days. In a dream, God warns him to be careful what he says to Jacob.",
        "hills_night",
        [["elder_red_sad", 180, 120, { shakes: true }]],
        { behind: tent(296, 170, 0.8, true) },
      ],
      [
        44,
        "Jacob and Laban pile up stones as a promise. Each one says he will not go past them to hurt the other.",
        "hill_country_olive_fig_trees",
        [
          ["stones", 184, 108, { loop: "" }],
          ["jacob", 92, 118, { talks: true }],
          ["elder_red", 276, 116, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
      [
        54,
        "They eat together. In the morning Laban kisses his daughters and grandchildren, blesses them, and goes home.",
        "desert_road_dawn",
        [
          ["elder_red", 96, 116, { talks: true }],
          ["young_woman_standing_plum", 196, 110, LEFT],
          ["young_woman_standing_rust", 288, 110, LEFT],
          ["boy_standing", 144, 78, { hops: true }],
        ],
      ],
    ],
  ],
  "GEN.32": [
    "Jacob is afraid to meet Esau. He prays, and a man wrestles with him all night",
    [
      [
        3,
        "Jacob hears that his brother Esau is coming with four hundred men. Jacob is very afraid.",
        "desert_dusk",
        [
          ["youth_rust_sad", 92, 98, { comes: -1 }],
          ["jacob", 204, 118, { flip: true, becomes: "jacob_sad" }],
          ["young_woman_crying_rust", 296, 110, { ...LEFT, bows: true }],
        ],
      ],
      [
        9,
        "Jacob prays. He asks God to keep him and his family safe, and remembers God’s promise.",
        "hills_dusk",
        [["jacob_sad", 180, 120]],
        { light: 180 },
      ],
      [
        13,
        "He sends gifts ahead to Esau: goats, sheep, camels, cows and donkeys.",
        "desert_palm_road",
        [
          ["youth_rust", 262, 98],
          ["camel", 196, 100, { y: 180 }],
          ["cow", 118, 84, { y: 188 }],
          ["goat", 60, 64, { y: 194 }],
          ["lamb", 152, 48, { y: 198 }],
        ],
      ],
      [
        24,
        "That night Jacob is alone, and a man wrestles with him until morning. Jacob will not let go until he is blessed.",
        { seconds: WRESTLES, parts: wrestles() },
      ],
      [
        28,
        "Jacob is given a new name, Israel. The sun rises, and he walks on with a limp. He knows he has met with God.",
        { seconds: LIMPS, parts: limps() },
      ],
    ],
  ],
  "GEN.35": [
    "Jacob builds an altar at Bethel",
    [
      [
        1,
        "God tells Jacob to go back to Bethel. Jacob’s family gives up their false gods.",
        "hills_dusk",
        [
          ["jacob", 100, 118, { talks: true }],
          ["reuben", 196, 110, { ...LEFT, bows: true, start: 4 }],
          ["young_woman_standing_blue", 268, 108, LEFT],
        ],
      ],
      [
        4,
        "They give Jacob their idols, and he buries them under a big tree.",
        "hill_country_olive_fig_trees",
        [
          ["jacob", 116, 118, { bows: true }],
          ["reuben", 212, 110, { ...LEFT, bows: true, start: 2 }],
          ["young_woman_standing_blue", 280, 106, LEFT],
        ],
      ],
      [
        5,
        "God keeps them safe on the way. Nobody from the towns around them comes after them.",
        "hills_road",
        [
          ["lamb", 60, 50, { y: 192, comes: -1 }],
          ["young_woman_standing_gold", 126, 106, { comes: -1 }],
          ["jacob", 196, 118, { comes: -1 }],
          ["reuben", 270, 110, { comes: -1 }],
        ],
      ],
      [
        6,
        "At Bethel, Jacob builds an altar, for God was with him when he was in trouble.",
        "hills_dusk",
        [["jacob", 104, 118, { bows: true }]],
        { behind: altar(204, 186, 1) },
      ],
      [
        8,
        "Deborah, who took care of Jacob’s mother, dies. They bury her under a tree, and everyone is sad.",
        "hills_dusk",
        [
          ["jacob_sad", 122, 116, { bows: true }],
          ["young_woman_crying_plum", 210, 108, criesLeft],
          ["man_green_sad", 278, 108, LEFT],
        ],
        { hush: true },
      ],
      [
        9,
        "God blesses him and says that his new name is Israel. Nations and kings will come from his family.",
        "hills_night",
        [
          ["stars", 180, 60],
          ["jacob", 180, 124, { bows: true, start: 4 }],
        ],
        { light: 180 },
      ],
      [
        12,
        "God promises to give this land to Jacob, and to his children and grandchildren after him.",
        "green_pasture",
        [["jacob", 180, 120]],
        { light: 180 },
      ],
      [
        14,
        "Jacob sets up a stone to mark the place where God talked with him. He calls that place Bethel.",
        "desert_dusk",
        [
          ["stones", 232, 72, { y: 196, loop: "" }],
          ["jacob", 134, 118, { bows: true }],
        ],
      ],
      [
        16,
        "On the way, Rachel has a baby boy, Benjamin. But Rachel dies, and Jacob is very sad.",
        "desert_dusk",
        [
          ["jacob_sad", 136, 116, cries],
          ["baby_in_basket", 224, 70, { y: 196, loop: "" }],
        ],
        { hush: true },
      ],
      [
        20,
        "Jacob sets up a stone where Rachel is buried, so that she will be remembered.",
        "desert_dusk",
        [
          ["stones", 230, 72, { y: 196, loop: "" }],
          ["jacob_sad", 132, 116, { bows: true }],
        ],
        { hush: true },
      ],
      [
        27,
        "Jacob comes home to his old father, Isaac.",
        "hill_country_olive_fig_trees",
        [
          ["jacob", 124, 118, { comes: -1 }],
          ["isaac_old", 230, 114, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
    ],
  ],
  "GEN.46": [
    "Jacob travels to Egypt and hugs Joseph again",
    [
      [
        1,
        "Jacob sets out for Egypt with his whole family. On the way, he stops to worship God.",
        "hills_dusk",
        [
          ["jacob_older_staff", 104, 118, { bows: true }],
          ["young_man_kneeling_rust", 296, 98, LEFT],
        ],
        { behind: altar(206, 186, 1) },
      ],
      [
        2,
        "In the night, God tells Jacob not to be afraid. God will go with him to Egypt.",
        "hills_night",
        [["jacob_older_staff", 180, 122, { bows: true, start: 4 }]],
        { light: 180 },
      ],
      [
        5,
        "His sons, their wives and the little ones ride in the wagons that Pharaoh sent.",
        "desert_road_dawn",
        [
          ["donkey", 60, 90, { comes: -1 }],
          ["jacob_older_staff", 138, 110, { comes: -1 }],
          ["young_woman_standing_gold", 206, 106, { comes: -1 }],
          ["boy_standing", 258, 80, { comes: -1 }],
          ["judah", 314, 106, { comes: -1 }],
        ],
      ],
      [
        28,
        "Joseph rides out to meet his father. He hugs him and cries for a long time.",
        "joseph_reunites_with_jacob",
        [],
      ],
    ],
  ],
  "GEN.47": [
    "Jacob meets Pharaoh, and Joseph gives his family a place to live",
    [
      [
        1,
        "Joseph brings five of his brothers to Pharaoh. They tell him that they are shepherds.",
        "egypt_hall",
        [
          ["joseph_egypt", 52, 112, { talks: true }],
          ["reuben", 124, 102, { bows: true }],
          ["judah", 184, 104, { bows: true, start: 2 }],
          ["pharaoh_kind", 282, 122, LEFT],
        ],
      ],
      [
        7,
        "Then Joseph brings his father to meet Pharaoh, and Jacob blesses him.",
        "egypt_hall",
        [
          ["jacob_older_staff", 118, 116, { comes: -1 }],
          ["joseph_egypt", 52, 112, { comes: -1 }],
          ["pharaoh_kind", 256, 124, LEFT],
        ],
      ],
      [
        11,
        "Joseph gives his family good land to live on, and food for everyone.",
        "green_pasture",
        [
          ["joseph_egypt", 84, 114, { talks: true }],
          ["wheat_clump", 150, 76, { y: 194, loop: "" }],
          ["jacob_older_staff", 226, 112, LEFT],
          ["girl_joyful", 282, 82, { ...LEFT, hops: true }],
          ["lamb", 330, 50, { y: 194 }],
        ],
      ],
    ],
  ],
  "GEN.48": [
    "Jacob blesses Joseph’s two sons",
    [
      [
        1,
        "Joseph hears that his father is ill. He goes to see him, and takes his two boys, Manasseh and Ephraim.",
        "home_room",
        [
          ["joseph_egypt_sad", 48, 116, { comes: -1 }],
          ["boy_standing", 106, 86, { comes: -1 }],
          ["samuel_boy", 154, 82, { comes: -1 }],
          ["jacob_older_ill", 266, 158, { flip: true, y: 200, loop: "" }],
        ],
      ],
      [
        8,
        "Jacob hugs and kisses the boys. He never thought he would see Joseph again, and now he sees Joseph’s children too!",
        "home_room",
        [
          ["jacob_older_staff", 232, 122, { ...LEFT, bows: true }],
          ["boy_standing", 176, 88],
          ["samuel_boy", 128, 84],
          ["joseph_egypt", 52, 116],
        ],
      ],
      [
        14,
        "Jacob puts his right hand on the younger boy, Ephraim. Joseph thinks it is a mistake, but Jacob means to do it. He blesses them both.",
        "home_room",
        [
          ["joseph_egypt", 66, 118, { talks: true, start: 6 }],
          ["samuel_boy", 156, 86],
          ["jacob_older_staff", 218, 122, { ...LEFT, talks: true }],
          ["boy_standing", 278, 88, LEFT],
        ],
        { light: 210 },
      ],
    ],
  ],
  "GEN.49": [
    "Jacob speaks to his twelve sons",
    [
      [
        1,
        "Jacob is very old. He calls his twelve sons together, to tell them what will happen one day.",
        "home_room_2",
        [
          ["jacob_older_staff", 180, 120],
          ["reuben", 48, 104, { comes: -1 }],
          ["judah", 108, 106, { comes: -1 }],
          ["benjamin", 256, 100, { ...LEFT, comes: 1 }],
          ["dan", 314, 104, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        8,
        "He says that Judah is like a young lion, and that kings will come from Judah’s family.",
        "home_room_2",
        [
          ["jacob_older_staff", 122, 120, { talks: true }],
          ["judah", 234, 114, { ...LEFT, bows: true, start: 5 }],
        ],
        { light: 234 },
      ],
      [
        22,
        "He says that Joseph is like a fruitful vine beside a spring. God has helped him through hard days.",
        "home_room_2",
        [
          ["jacob_older_staff", 122, 120, { talks: true }],
          ["joseph_egypt", 234, 118, { ...LEFT, bows: true, start: 5 }],
        ],
        { light: 234 },
      ],
      [
        28,
        "He gives each son his own blessing. Then he asks to be buried with Abraham and Isaac, in the cave back home.",
        "home_room_2",
        [
          ["jacob_older_staff", 120, 120, { talks: true }],
          ["joseph_egypt_sad", 218, 116, LEFT],
          ["benjamin", 284, 100, LEFT],
        ],
        { hush: true },
      ],
      [
        33,
        "When he has finished speaking, Jacob lies down and dies.",
        "home_night",
        [
          ["joseph_egypt_sad", 60, 116, { ...cries, bows: true }],
          ["jacob_older_ill", 184, 158, { y: 200, loop: "" }],
          ["man_blue_sad", 310, 108, LEFT],
        ],
        { hush: true },
      ],
    ],
  ],
  "GEN.50": [
    "Joseph tells his brothers that God turned the wrong they did into good",
    [
      [
        1,
        "Joseph cries for his father. The family takes him home to be buried, just as he asked.",
        "hills_dusk",
        [
          ["joseph_egypt_sad", 122, 118, { ...cries, bows: true }],
          ["judah", 210, 110, LEFT],
          ["man_green_sad", 284, 108, LEFT],
        ],
        { hush: true },
      ],
      [
        15,
        "Now the brothers are afraid that Joseph is still angry with them. They ask him to forgive them, and Joseph cries.",
        "egypt_hall",
        [
          ["reuben", 62, 104, { bows: true }],
          ["asher", 124, 104, { bows: true }],
          ["judah", 184, 106, { bows: true }],
          ["joseph_egypt_sad", 284, 118, criesLeft],
        ],
      ],
      [
        19,
        "Joseph tells them not to be afraid. They meant to hurt him, but God used it for good, to save many lives.",
        "joseph_reveals_himself",
        [],
      ],
      [
        22,
        "Joseph lives to be very old. He says that one day God will take His people back to the land He promised.",
        "hills_dusk",
        [
          ["old_man_joyful", 116, 116, { talks: true }],
          ["girl_standing", 192, 86, LEFT],
          ["boy_standing", 246, 86, LEFT],
          ["man_green", 306, 108, LEFT],
        ],
      ],
    ],
  ],
  // Exodus to Judges
  "EXO.1": [
    "Pharaoh is cruel to God’s people, and two brave midwives save the babies",
    [
      [
        1,
        "Jacob’s family grows and grows in Egypt, until there are very many of them.",
        "nile_shore",
        [
          ["old_man_joyful", 58, 108],
          ["young_woman_standing_gold", 126, 106],
          ["boy_standing", 176, 80],
          ["girl_standing", 220, 80],
          ["man_blue", 276, 108, LEFT],
          ["youth_rust", 328, 92, LEFT],
        ],
      ],
      [
        8,
        "A new king does not know about Joseph. He is afraid because God’s people are so many.",
        "egypt_hall",
        [
          ["pharaoh_troubled", 232, 124, LEFT],
          ["elder_red", 118, 112],
        ],
      ],
      [
        11,
        "He makes them slaves, and they have to work very hard with clay and bricks.",
        "wilderness_desert_road",
        [
          ["stones", 60, 92, { loop: "" }],
          ["man_blue_sad", 138, 108],
          ["youth_rust_sad", 206, 96],
          ["man_green_sad", 278, 108, LEFT],
          ["stones", 330, 70, { loop: "" }],
        ],
      ],
      [
        15,
        "Pharaoh gives a terrible order: the baby boys must not live. But two midwives, Shiphrah and Puah, honor God, and they do not obey him.",
        "egypt_hall",
        [
          ["pharaoh_angry", 290, 122, angryLeft],
          ["young_woman_standing_blue", 92, 112],
          ["young_woman_standing_gold", 160, 112],
        ],
      ],
      [
        20,
        "The babies live! God is good to the midwives and gives them families of their own.",
        "home_room",
        [
          ["young_woman_joyful_blue", 116, 114],
          ["baby_in_basket", 180, 78, { y: 198, loop: "" }],
          ["young_woman_joyful_gold", 246, 112, LEFT],
        ],
      ],
    ],
  ],
  "EXO.13": [
    "God leads the way",
    [
      [
        3,
        "Moses tells the people to remember the day God brought them out of Egypt. Every year they will eat bread made without yeast.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 96, 118],
          ["bread_basket", 158, 48, { y: 194, loop: "" }],
          ["man_blue", 222, 108, LEFT],
          ["boy_standing", 278, 84, LEFT],
          ["girl_standing", 324, 84, LEFT],
        ],
      ],
      [
        17,
        "God does not take them the short way, where they might see war and turn back. He leads them through the desert.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 236, 118],
          ["man_green", 160, 108],
          ["young_woman_standing_gold", 100, 106],
          ["lamb", 44, 54, { y: 194 }],
        ],
      ],
      [
        19,
        "Moses takes the bones of Joseph along. Long ago, Joseph had asked to be carried home.",
        "desert_road_dawn",
        [["moses_staff_solemn", 180, 120]],
        { hush: true },
      ],
      [
        21,
        "By day the LORD goes ahead of them in a tall cloud, to show them the way.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 134, 116],
          ["man_green", 74, 106],
          ["young_woman_standing_gold", 28, 100],
          ["boy_standing", 186, 82],
        ],
        { behind: CLOUD_PILLAR },
      ],
      [
        22,
        "By night He goes ahead of them in a tall fire, to give them light. He never leaves them.",
        "desert_night",
        [
          ["moses_staff_solemn", 100, 112],
          ["man_green", 48, 98],
          ["youth_rust", 150, 92],
          ["lamb", 186, 44, { y: 196 }],
        ],
        { fire: true },
      ],
    ],
  ],
  "EXO.18": [
    "Jethro visits Moses and gives him good advice",
    [
      [
        1,
        "Far away, Jethro hears about all that God has done for Moses and for His people, Israel.",
        "desert_bend",
        [
          ["elder_red", 124, 118],
          ["youth_rust", 208, 94, LEFT],
        ],
        { behind: tent(300, 172, 0.9) },
      ],
      [
        5,
        "Moses’ father-in-law, Jethro, comes to see him in the desert. He brings Moses’ wife and two sons.",
        "desert_bend",
        [
          ["elder_red", 74, 114, { comes: -1 }],
          ["young_woman_joyful_gold", 142, 106, { comes: -1 }],
          ["boy_standing", 192, 82, { comes: -1 }],
          ["samuel_boy", 230, 76, { comes: -1 }],
          ["moses_staff_solemn", 294, 118, LEFT],
        ],
      ],
      [
        7,
        "Moses goes out to meet him. He bows down and kisses him, and they go into the tent.",
        "desert_bend",
        [
          ["elder_red", 116, 116],
          ["moses_staff_solemn", 206, 118, { ...LEFT, bows: true }],
        ],
        { behind: tent(306, 172, 0.9) },
      ],
      [
        8,
        "Moses tells him about Pharaoh, about the hard times on the way, and how the LORD saved them.",
        "desert_dusk",
        [
          ["moses_staff_solemn", 100, 118, { talks: true }],
          ["campfire", 180, 58, { y: 196, loop: "" }],
          ["elder_red", 258, 116, LEFT],
        ],
      ],
      [
        9,
        "Jethro is so glad to hear how God saved His people from Egypt. He says that the LORD is greater than all gods.",
        "desert_bend",
        [
          ["elder_red", 130, 116, { hops: true }],
          ["moses_staff_solemn", 228, 118, LEFT],
        ],
        { behind: tent(310, 168, 0.8) },
      ],
      [
        12,
        "Jethro brings offerings to God. Then the leaders of Israel come and eat with him.",
        "desert_bend",
        [
          ["elder_red", 82, 114],
          ["bread_on_table", 156, 54, { y: 196, loop: "" }],
          ["moses_staff_solemn", 226, 118, { ...LEFT, comes: 1 }],
          ["man_green", 298, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        13,
        "The next day, people stand in line from morning until evening, and Moses helps them all by himself.",
        "desert_bend",
        [
          ["moses_staff_solemn", 66, 118],
          ["man_blue", 148, 106, { ...LEFT, talks: true }],
          ["young_woman_standing_rust", 204, 104, LEFT],
          ["man_green", 262, 106, LEFT],
          ["elisha", 322, 104, LEFT],
        ],
      ],
      [
        15,
        "Moses says that the people come to him to ask God. When they argue, he tells them what is right.",
        "desert_bend",
        [
          ["man_blue_angry", 80, 108, { talks: true }],
          ["moses_staff_solemn", 180, 120, { talks: true, start: 4 }],
          ["man_green_angry", 278, 108, { ...LEFT, talks: true, start: 2.4 }],
        ],
      ],
      [
        17,
        "Jethro says that this is too much for one person. Moses should choose good people to help him.",
        "desert_dusk",
        [
          ["elder_red", 126, 118, { talks: true }],
          ["moses_staff_solemn", 228, 118, LEFT],
        ],
      ],
      [
        21,
        "They should be people who respect God, who can be trusted, and who do not take money to do wrong.",
        "desert_dusk",
        [
          ["elder_red", 86, 116, { talks: true }],
          ["man_blue", 192, 108, LEFT],
          ["man_green", 256, 108, LEFT],
          ["young_man_standing_blue", 314, 106, LEFT],
        ],
      ],
      [
        24,
        "Moses listens. Now many leaders help with the small things, and Moses helps with the hard ones.",
        "desert_bend",
        [
          ["moses_staff_solemn", 76, 116],
          ["man_blue", 160, 108, { talks: true }],
          ["young_woman_standing_gold", 216, 104, LEFT],
          ["elder_red", 276, 108, { talks: true }],
          ["youth_rust", 328, 92, LEFT],
        ],
      ],
      [
        27,
        "Then Moses says goodbye, and Jethro goes back to his own land.",
        "desert_road_dawn",
        [
          ["moses_staff_solemn", 120, 118],
          ["elder_red", 238, 116, { ...LEFT, goes: 1 }],
        ],
      ],
    ],
  ],
  "EXO.19": [
    "God comes down on Mount Sinai",
    [
      [
        1,
        "In the third month after they leave Egypt, God’s people come to Mount Sinai. They put up their tents in front of the mountain.",
        { seconds: 11, parts: theyCamp() },
      ],
      [
        3,
        "Moses goes up, and God calls to him from the mountain. God says that He carried His people out of Egypt, as if on eagles’ wings.",
        { seconds: 12, parts: heIsCalled() },
      ],
      [
        8,
        "Moses tells the people what God said. If they obey Him, they will be His own treasure. They all promise to do everything God has said.",
        { seconds: 11, parts: theyPromise() },
      ],
      [
        14,
        "The people wash their clothes and get ready. Nobody may touch the mountain, for God makes it holy.",
        { seconds: 11, parts: theyGetReady() },
      ],
      [
        16,
        "On the third day there is thunder and lightning, and a thick cloud. A ram’s horn sounds, louder and louder. Everyone trembles!",
        { seconds: SINAI_SHAKES, parts: theyTremble() },
      ],
      [
        18,
        "The LORD comes down on the mountain in fire. Smoke goes up like the smoke of a furnace, and the whole mountain shakes.",
        { seconds: SINAI_SHAKES, parts: atItsFoot() },
      ],
      [
        20,
        "God calls Moses to the top of the mountain, and Moses goes up.",
        { seconds: SINAI_SHAKES, parts: mosesGoesUp() },
      ],
    ],
  ],
  "EXO.24": [
    "Moses goes up the mountain",
    [
      [
        3,
        "Moses tells the people all that God has said. They answer that they will do everything the LORD says.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 96, 118, { talks: true }],
          ["man_green", 200, 108, { ...LEFT, start: 4, talks: true }],
          ["young_woman_standing_gold", 260, 106, LEFT],
          ["boy_standing", 314, 82, LEFT],
        ],
      ],
      [
        4,
        "Moses writes down the words of the LORD. Early in the morning he builds an altar at the foot of the mountain.",
        "desert_road_dawn",
        [["moses_staff_solemn", 110, 118, { bows: true }]],
        { behind: altar(222, 186, 1) },
      ],
      [
        7,
        "Moses reads the book of God’s promise out loud. The people say again that they will obey.",
        "desert_road_dawn",
        [
          ["moses_staff_solemn", 90, 118, { talks: true }],
          ["scroll_on_reading_stand", 158, 58, { y: 196, loop: "" }],
          ["old_man_joyful", 226, 108, { ...LEFT, talks: true, start: 5 }],
          ["young_woman_standing_gold", 288, 106, LEFT],
        ],
      ],
      [
        9,
        "Moses, Aaron and seventy elders go partway up the mountain to worship God.",
        "desert_road_dawn",
        [
          ["mount_sinai", 262, 180, { y: 172, loop: "" }],
          ["moses_staff_solemn", 172, 116, { comes: -1 }],
          ["elder_red", 106, 110, { comes: -1 }],
          ["man_green", 46, 106, { comes: -1 }],
        ],
      ],
      [
        10,
        "There they see the God of Israel. Under His feet it is like a floor of blue sapphire, as clear as the sky.",
        "hills_dusk",
        [
          ["elder_red", 92, 110, { bows: true }],
          ["moses_kneeling_prayer", 180, 112, { bows: true }],
          ["man_green", 268, 106, { ...LEFT, bows: true }],
        ],
        { light: 180 },
      ],
      [
        11,
        "God does not hurt them. They see Him, and they eat and drink.",
        "desert_road_dawn",
        [
          ["elder_red", 96, 112],
          ["bread_on_table", 180, 56, { y: 196, loop: "" }],
          ["man_green", 256, 108, LEFT],
          ["old_man_joyful", 318, 106, LEFT],
        ],
        { light: 180 },
      ],
      [
        12,
        "God calls Moses to come higher. He will give him stone tablets with the commandments on them.",
        "wilderness_desert_road",
        [["moses_staff_solemn", 180, 120]],
        { light: 180 },
      ],
      [
        13,
        "Moses takes his helper, Joshua, with him. He tells the elders to wait until they come back.",
        "desert_road_dawn",
        [
          ["elder_red", 74, 112],
          ["man_green", 132, 106],
          ["moses_staff_solemn", 226, 118, { goes: 1 }],
          ["joshua", 296, 112, { goes: 1 }],
        ],
      ],
      [
        15,
        "Moses goes up higher, and a cloud covers the mountain.",
        "desert_road_dawn",
        [
          ["mount_sinai", 226, 186, { y: 172, loop: "" }],
          ["white_cloud", 226, 82, { y: 62, loop: "", shade: false }],
          ["moses_staff_solemn", 82, 116, { comes: -1 }],
        ],
        { light: 226 },
      ],
      [
        16,
        "The cloud stays on the mountain for six days. On the seventh day, God calls Moses from inside the cloud.",
        "wilderness_desert_road",
        [
          ["mount_sinai", 226, 186, { y: 172, loop: "" }],
          ["white_cloud", 226, 90, { y: 74, loop: "", shade: false }],
          ["moses_kneeling_prayer", 82, 110],
        ],
        { light: 226 },
      ],
      [
        17,
        "To the people down below, God’s glory looks like a fire on top of the mountain.",
        "desert_night",
        [
          ["mount_sinai", 236, 180, { y: 172, loop: "" }],
          ["man_blue", 64, 106],
          ["young_woman_standing_gold", 116, 104],
        ],
        { light: 236, front: flames(238, 52, 0.6) },
      ],
      [
        18,
        "Moses goes into the cloud, and he stays there for forty days and forty nights.",
        "desert_night",
        [["mount_sinai", 180, 190, { y: 176, loop: "" }]],
        { light: 180 },
      ],
    ],
  ],
  "EXO.33": [
    "Moses asks to see God’s glory",
    [
      [
        1,
        "God tells Moses to lead the people to the land He promised to Abraham, Isaac and Jacob.",
        "desert_road_dawn",
        [["moses_staff_solemn", 180, 120, { bows: true }]],
        { light: 180 },
      ],
      [
        4,
        "The people did wrong, so God says that He will not go with them. They are very sad, and nobody puts on any jewelry.",
        "wilderness_desert_road",
        [
          ["man_blue_sad", 96, 108],
          ["young_woman_crying_plum", 172, 108, cries],
          ["man_green_sad", 250, 108, LEFT],
        ],
        { hush: true },
      ],
      [
        7,
        "Moses sets up a tent outside the camp. When he goes in, a tall cloud comes down and stands at the door.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 122, 118, { comes: -1 }],
          ["white_cloud", 262, 80, { loop: "" }],
        ],
        { behind: tent(262, 172, 1), light: 262 },
      ],
      [
        10,
        "When the people see the cloud, they all stand up and worship, each one at the door of a tent.",
        "wilderness_desert_road",
        [
          ["wilderness_tents", 180, 104, { y: 142, shade: false, loop: "" }],
          ["old_man_joyful", 92, 106, { bows: true }],
          ["young_woman_standing_blue", 180, 106, { bows: true }],
          ["man_green", 266, 108, { ...LEFT, bows: true }],
        ],
      ],
      [
        11,
        "The LORD talks with Moses the way a person talks with a friend.",
        "desert_night",
        [["moses_kneeling_prayer", 180, 118]],
        { light: 180 },
      ],
      [
        12,
        "Moses asks God to go with them. God promises that He will, and that He will give Moses rest.",
        "wilderness_desert_road",
        [["moses_staff_solemn", 180, 122, { talks: true }]],
        { light: 180 },
      ],
      [
        15,
        "Moses does not want to go anywhere unless God comes with them.",
        "hills_dusk",
        [["moses_kneeling_prayer", 180, 116, { bows: true }]],
        { light: 180 },
      ],
      [
        17,
        "The LORD says yes. He is pleased with Moses, and He knows him by name.",
        "desert_night",
        [["moses_staff_solemn", 180, 120]],
        { light: 180 },
      ],
      [
        18,
        "Moses asks to see God’s glory. God says that nobody can see His face and live.",
        "desert_road_dawn",
        [["moses_kneeling_prayer", 180, 116, { bows: true }]],
        { light: 180 },
      ],
      [
        21,
        "So God hides him in a gap in the rock, and lets His goodness pass by.",
        "wilderness_desert_road",
        [
          ["mount_sinai", 232, 180, { y: 172, shade: false, loop: "" }],
          ["moses_kneeling_prayer", 100, 112],
        ],
        { light: 200 },
      ],
    ],
  ],
  "EXO.34": [
    "The new stone tablets",
    [
      [
        1,
        "The LORD tells Moses to cut two new stone tablets, just like the ones that broke.",
        "desert_dusk",
        [
          ["moses_staff_solemn", 136, 118],
          ["stones_bare", 236, 70, { y: 194, loop: "" }],
        ],
      ],
      [
        4,
        "Early in the morning Moses climbs Mount Sinai all alone, with the two tablets in his hands.",
        "desert_road_dawn",
        [
          ["mount_sinai", 252, 186, { y: 172, loop: "" }],
          ["moses", 104, 116],
        ],
      ],
      [
        5,
        "The LORD comes down in a cloud. He says that He is kind and forgiving, slow to get angry, and full of love that never ends.",
        "desert_road_dawn",
        [
          ["white_cloud", 180, 110, { y: 84, loop: "", shade: false }],
          ["moses_kneeling_prayer", 180, 104],
        ],
        { light: 180 },
      ],
      [
        8,
        "Moses bows down and worships. He asks God to forgive the people and to go with them, and God makes a promise to His people.",
        "desert_road_dawn",
        [["moses_kneeling_prayer", 180, 114]],
        { light: 180 },
      ],
      [
        28,
        "Moses stays there for forty days and forty nights. The Ten Commandments are written on the tablets.",
        "desert_night",
        [["moses_written_tablets", 180, 118]],
        { light: 180 },
      ],
      [
        29,
        "When Moses comes down, his face is shining, because he has been talking with the LORD!",
        "desert_road_dawn",
        [["moses_written_tablets", 180, 124]],
        {
          light: 180,
          behind: shine(180, 100, 84, "#fff9c4", 1),
          front: shine(180, 108, 36, "#ffe08a", 0.34),
        },
      ],
      [
        30,
        "At first Aaron and the people are afraid to come near. Moses calls to them, and they come back and listen.",
        "wilderness_desert_road",
        [
          ["moses_written_tablets", 96, 120],
          ["elder_red", 200, 110, LEFT],
          ["young_woman_worried_rust", 262, 104, LEFT],
          ["man_green_sad", 322, 106, LEFT],
        ],
        { light: 96, behind: shine(96, 102, 80, "#fff9c4", 1), front: shine(96, 111, 35, "#ffe08a", 0.34) },
      ],
    ],
  ],
  "EXO.35": [
    "Everyone brings a gift",
    [
      [
        1,
        "Moses calls everyone together. God wants them to work for six days and rest on the seventh.",
        "desert_palm_road",
        [
          ["moses_staff_solemn", 100, 120, { talks: true }],
          ["man_blue", 206, 108, LEFT],
          ["young_woman_standing_rust", 268, 106, LEFT],
          ["boy_standing", 324, 82, LEFT],
        ],
      ],
      [
        4,
        "Then he tells them about God’s tent. Anyone who wants to may bring a gift to help make it.",
        "desert_palm_road",
        [
          ["moses_staff_solemn", 126, 122, { talks: true }],
          ["man_green", 234, 110, LEFT],
          ["servant_female_basket", 304, 106, LEFT],
        ],
      ],
      [
        21,
        "People come with glad hearts. They bring gold, cloth, wood and oil.",
        "desert_palm_road",
        [
          ["young_woman_joyful_gold", 60, 106, { comes: -1 }],
          ["water_pitcher", 114, 52, { y: 194, loop: "", comes: -1 }],
          ["old_man_joyful", 176, 110, { comes: -1 }],
          ["servant_female_basket", 246, 106, { ...LEFT, comes: 1 }],
          ["young_man_joyful_rust", 312, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        25,
        "Women who are good at spinning make thread of blue, purple and red.",
        "desert_palm_road",
        [
          ["young_woman_standing_blue", 64, 110, { bows: true }],
          ["young_woman_standing_plum", 134, 110, { bows: true, start: 2 }],
          ["young_woman_standing_rust", 204, 110, { ...LEFT, bows: true, start: 3 }],
        ],
        { behind: tent(292, 172, 0.7) },
      ],
      [
        30,
        "God chooses Bezalel, and gives him skill to make beautiful things. Oholiab will help him, and both of them can teach others.",
        "desert_palm_road",
        [
          ["moses_staff_solemn", 90, 118, { talks: true }],
          ["man_blue", 202, 112, { ...LEFT, bows: true, start: 4 }],
          ["man_green", 276, 112, LEFT],
        ],
        { light: 236 },
      ],
    ],
  ],
  "EXO.36": [
    "More than enough",
    [
      [
        2,
        "Moses calls Bezalel, Oholiab and all the skilled workers. They are ready to begin.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 100, 120],
          ["man_blue", 210, 110, { ...LEFT, comes: 1 }],
          ["man_green", 278, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        3,
        "Every morning the people bring more gifts, and more, and more!",
        "desert_road_dawn",
        [
          ["servant_female_basket", 74, 108, { comes: -1 }],
          ["vegetable_basket", 128, 50, { y: 195, loop: "", comes: -1 }],
          ["old_man_joyful", 188, 110, { comes: -1 }],
          ["young_woman_joyful_gold", 252, 106, { ...LEFT, comes: 1 }],
          ["servant_male_jug", 316, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        5,
        "The workers tell Moses that there is too much. So he tells the people to stop. They have given more than enough!",
        "wilderness_desert_road",
        [
          ["moses_staff_raised", 116, 120, { talks: true, start: 5 }],
          ["servant_female_basket", 224, 108, { ...LEFT, comes: 1 }],
          ["servant_male_jug", 294, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        8,
        "The workers make fine curtains for God’s tent, and strong frames covered with gold.",
        "wilderness_desert_road",
        [
          ["tabernacle_sanctuary", 214, 180, { y: 186, loop: "" }],
          ["man_blue", 56, 108, { bows: true }],
        ],
      ],
    ],
  ],
  "NUM.9": [
    "The cloud over God’s tent",
    [
      [
        1,
        "One year after they left Egypt, God’s people keep the Passover in the desert.",
        "desert_dusk",
        [
          ["man_blue", 82, 110],
          ["young_woman_standing_gold", 286, 108, LEFT],
          ["boy_standing", 332, 80, LEFT],
          ["flatbread_plate", 182, 44, { y: 190, loop: "" }],
        ],
        { behind: CLOTH },
      ],
      [
        6,
        "Some men are not allowed to join in that day. They ask Moses why they must miss it.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 112, 120],
          ["man_green_sad", 220, 108, { ...LEFT, comes: 1 }],
          ["youth_rust_sad", 284, 96, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        8,
        "Moses waits to hear what God will say. God says that they may keep it one month later.",
        "desert_dusk",
        [["moses_kneeling_prayer", 180, 118]],
        { light: 180 },
      ],
      [15, "A cloud covers God’s tent. At night it looks like fire.", "tabernacle_cloud", []],
      [
        17,
        "When the cloud lifts, the people travel. When it stays, they stay, for two days or a month or a year.",
        "wilderness_desert_road",
        [
          ["white_cloud", 270, 90, { loop: "drift" }],
          ["moses_staff_solemn", 212, 116, { comes: -1 }],
          ["man_green", 138, 106, { comes: -1 }],
          ["camel", 60, 100, { comes: -1 }],
        ],
      ],
    ],
  ],
  "NUM.10": [
    "Following the cloud",
    [
      [
        1,
        "God tells Moses to make two silver trumpets. They will call the people together, and tell them when to move.",
        "desert_bend",
        [
          ["wilderness_tents", 180, 104, { y: 142, shade: false, loop: "" }],
          ["moses_staff_solemn", 126, 120],
          ["elder_red", 238, 112, LEFT],
        ],
      ],
      [
        11,
        "One day the cloud lifts from God’s tent. The people leave Sinai, one tribe after another.",
        "desert_road_dawn",
        [
          ["white_cloud", 270, 90, { loop: "drift" }],
          ["man_blue", 226, 108, { comes: -1 }],
          ["young_woman_standing_rust", 160, 106, { comes: -1 }],
          ["camel", 74, 102, { comes: -1 }],
        ],
      ],
      [
        29,
        "Moses asks Hobab, a man from his wife’s family, to come along. He knows where to camp in the desert.",
        "desert_bend",
        [
          ["moses_staff_solemn", 126, 120, { talks: true }],
          ["man_green", 234, 112, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
      [
        33,
        "The ark of the LORD goes ahead of them, to find a place to rest.",
        "desert_bend",
        [
          ["ark_of_covenant_gold", 250, 100, { y: 186, loop: "" }],
          ["moses_staff_solemn", 144, 116, { comes: -1 }],
          ["youth_rust", 80, 94, { comes: -1 }],
        ],
      ],
      [
        35,
        "When the ark sets out, and when it stops, Moses prays.",
        "desert_dusk",
        [["moses_staff_raised", 180, 122]],
        { light: 180 },
      ],
    ],
  ],
  "NUM.11": [
    "Too much to carry alone",
    [
      [
        4,
        "The people are tired of manna. They cry for meat, and remember the fish and melons in Egypt.",
        "wilderness_desert_road",
        [
          ["man_green_sad", 92, 110, { talks: true }],
          ["young_woman_crying_rust", 166, 106],
          ["youth_rust_sad", 232, 94, { ...LEFT, talks: true }],
          ["man_blue_sad", 300, 108, { ...LEFT, talks: true, start: 3 }],
        ],
      ],
      [
        11,
        "Moses is troubled. He tells God that these people are too heavy for him to carry alone.",
        "desert_dusk",
        [["moses_kneeling_prayer", 180, 116, { bows: true }]],
        { light: 180 },
      ],
      [
        16,
        "God gives him seventy elders to help. The Spirit rests on them too.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 90, 118, { talks: true }],
          ["elder_red", 190, 112, { ...LEFT, comes: 1 }],
          ["man_green", 254, 108, { ...LEFT, comes: 1 }],
          ["man_blue", 314, 104, { ...LEFT, comes: 1 }],
        ],
        { light: 240 },
      ],
      [
        31,
        "A wind from God brings quail from the sea, and they fall all around the camp.",
        "quail_evening",
        [],
      ],
    ],
  ],
  "NUM.12": [
    "Miriam becomes sick, and Moses prays for her",
    [
      [
        1,
        "Miriam and Aaron speak against their brother Moses. They say that God speaks through them too.",
        "desert_palm_road",
        [
          ["young_woman_worried_blue", 76, 114, { talks: true }],
          ["man_green_sad", 148, 112, { talks: true, start: 4 }],
          ["moses_staff_solemn", 270, 118, LEFT],
        ],
        { behind: tent(330, 160, 0.6) },
      ],
      [
        4,
        "God calls the three of them to His tent and comes down in a cloud. He says that Moses is His faithful servant.",
        "tabernacle_cloud",
        [],
      ],
      [
        10,
        "Miriam’s skin turns white and she is sick. Aaron says he is sorry, and Moses cries out to God to heal her.",
        "desert_palm_road",
        [
          ["miriam_ill", 104, 118],
          ["moses_kneeling_prayer", 214, 120, { bows: true }],
          ["man_green_sad", 304, 108, LEFT],
        ],
      ],
      [
        15,
        "Miriam stays outside the camp for seven days. Everyone waits for her, and then they travel on together.",
        "desert_road_dawn",
        [
          ["moses_staff_solemn", 92, 116, { comes: -1 }],
          ["young_woman_joyful_blue", 172, 112, { comes: -1 }],
          ["man_green", 242, 110, { comes: -1 }],
          ["girl_joyful", 306, 84, { hops: true }],
        ],
      ],
    ],
  ],
  "NUM.14": [
    "The people are afraid, but Joshua and Caleb trust God",
    [
      [
        1,
        "The people hear about the strong enemies in the land. They cry all night, and want to go back to Egypt.",
        "hills_night",
        [
          ["young_woman_crying_rust", 64, 110, cries],
          ["man_blue_sad", 134, 108],
          ["girl_scared", 192, 84, { shakes: true }],
          ["elder_red_sad", 252, 110, LEFT],
          ["youth_rust_sad", 318, 94, { ...LEFT, shakes: true }],
        ],
      ],
      [
        6,
        "Joshua and Caleb say that the land is very good, and that the LORD is with them. They tell the people not to be afraid.",
        "wilderness_desert_road",
        [
          ["joshua", 128, 118, { talks: true }],
          ["man_green", 62, 112, { talks: true, start: 3 }],
          ["man_blue_sad", 236, 108, LEFT],
          ["boy_scared", 300, 84, LEFT],
        ],
      ],
      [
        13,
        "The people will not listen. Moses asks God to forgive them, because God’s love is so great.",
        "desert_dusk",
        [["moses_kneeling_prayer", 180, 122, { bows: true }]],
        { light: 180 },
      ],
      [
        20,
        "God forgives them, but they will live in the desert for forty years. Joshua and Caleb will see the promised land.",
        "wilderness_desert_road",
        [
          ["wilderness_tents", 180, 104, { y: 142, shade: false, loop: "" }],
          ["moses_staff_solemn", 96, 116],
          ["joshua", 214, 114, LEFT],
          ["man_green", 288, 112, LEFT],
        ],
      ],
    ],
  ],
  "NUM.17": [
    "Aaron’s staff blooms",
    [
      [
        1,
        "The people have been grumbling about who should lead. God asks for twelve staffs, one from each tribe, with a name on each.",
        "desert_bend",
        [
          ["moses_staff_solemn", 90, 118],
          ["elder_red", 190, 114, { ...LEFT, comes: 1 }],
          ["man_green", 262, 108, { ...LEFT, talks: true }],
        ],
      ],
      [
        5,
        "God says that one man’s staff will grow buds. Then everyone will know which man God has chosen.",
        "desert_bend",
        [["moses_staff_solemn", 180, 120]],
        { light: 180 },
      ],
      [
        7,
        "Moses leaves the staffs in God’s tent overnight.",
        "desert_night",
        [
          ["tabernacle_sanctuary", 220, 124, { y: 180, loop: "" }],
          ["moses_staff_solemn", 90, 114, { goes: -1, start: 5 }],
        ],
      ],
      [
        8,
        "In the morning, Aaron’s staff has buds, flowers and ripe almonds on it!",
        "desert_bend",
        [
          ["moses_staff_solemn", 110, 116, { talks: true }],
          ["elder_red", 292, 116, { ...LEFT, bows: true }],
        ],
        { behind: buddingStaff(204, 190) },
      ],
      [
        9,
        "Moses brings all the staffs out, so that everyone can see. Each leader takes back his own.",
        "desert_bend",
        [
          ["moses_staff_solemn", 82, 118],
          ["man_blue", 186, 110, { ...LEFT, comes: 1 }],
          ["man_green", 250, 110, { ...LEFT, comes: 1 }],
          ["joshua", 312, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        10,
        "God says to keep it as a sign, so that the people will stop grumbling.",
        "desert_bend",
        [
          ["moses_staff_solemn", 86, 114, { talks: true }],
          ["man_green", 186, 108, LEFT],
          ["young_woman_standing_gold", 250, 106, LEFT],
          ["boy_standing", 306, 82, LEFT],
        ],
      ],
    ],
  ],
  "NUM.20": [
    "Water from the rock",
    [
      [
        1,
        "Miriam, Moses’ sister, dies in the desert and is buried there.",
        "desert_dusk",
        [
          ["moses_staff_solemn", 124, 116, { bows: true }],
          ["elder_red_sad", 226, 112, { ...LEFT, bows: true }],
        ],
        { hush: true },
      ],
      [
        2,
        "There is no water, and the people quarrel with Moses and Aaron.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 74, 116],
          ["elder_red_sad", 138, 110],
          ["man_blue_angry", 238, 110, { ...angryLeft, talks: true }],
          ["man_green_sad", 306, 108, { ...LEFT, talks: true, start: 3 }],
        ],
      ],
      [
        7,
        "God tells Moses to take the staff and speak to the rock, and water will come out.",
        "desert_road_dawn",
        [
          ["moses_kneeling_prayer", 126, 114, { bows: true }],
          ["stones", 254, 120, { loop: "" }],
        ],
        { light: 126 },
      ],
      [
        10,
        "Moses is angry, and he hits the rock two times. Water pours out, and everyone drinks.",
        "moses_water_from_rock",
        [],
      ],
      [
        12,
        "Moses did not trust God enough to do it God’s way. God says that he will not lead the people into the new land.",
        "desert_dusk",
        [["moses_staff_solemn", 180, 120]],
        { hush: true },
      ],
      [
        28,
        "On a mountain, Moses gives Aaron’s priest clothes to Aaron’s son Eleazar. Aaron dies there, and everyone is sad.",
        "desert_dusk",
        [
          ["moses_staff_solemn", 124, 116],
          ["young_man_troubled_blue", 230, 110, LEFT],
        ],
        { hush: true },
      ],
    ],
  ],
  "NUM.27": [
    "Five sisters, and a new leader",
    [
      [
        1,
        "Five sisters come to Moses. Their father has died, and he had no sons.",
        "desert_palm_road",
        [
          ["moses_staff_solemn", 60, 114],
          ["young_woman_standing_blue", 146, 106, { ...LEFT, comes: 1 }],
          ["young_woman_standing_gold", 196, 106, { ...LEFT, comes: 1 }],
          ["young_woman_standing_plum", 244, 106, { ...LEFT, comes: 1 }],
          ["young_woman_standing_rust", 290, 104, { ...LEFT, comes: 1 }],
          ["girl_standing", 330, 82, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        2,
        "Their names are Mahlah, Noah, Hoglah, Milcah and Tirzah. They stand in front of all the leaders.",
        "desert_palm_road",
        [
          ["elder_red", 50, 110],
          ["young_woman_standing_blue", 130, 106, LEFT],
          ["young_woman_standing_gold", 182, 106, LEFT],
          ["young_woman_standing_plum", 232, 106, LEFT],
          ["young_woman_standing_rust", 280, 104, LEFT],
          ["girl_standing", 326, 82, LEFT],
        ],
      ],
      [
        4,
        "They ask if they may have their father’s land, so that his name will not be forgotten.",
        "desert_palm_road",
        [
          ["young_woman_standing_blue", 214, 112, { ...LEFT, talks: true }],
          ["young_woman_standing_gold", 276, 108, LEFT],
          ["moses_staff_solemn", 112, 118],
        ],
      ],
      [
        5,
        "Moses asks the LORD. God says that the sisters are right, and the land is theirs.",
        "desert_dusk",
        [["moses_kneeling_prayer", 180, 118, { bows: true }]],
        { light: 180 },
      ],
      [
        8,
        "From now on, when a father has no sons, his land will go to his daughters.",
        "hill_country_olive_fig_trees",
        [
          ["young_woman_joyful_blue", 78, 106],
          ["young_woman_joyful_gold", 134, 106, { hops: true, start: 2 }],
          ["young_woman_joyful_plum", 192, 106],
          ["young_woman_standing_rust", 248, 104, LEFT],
          ["girl_joyful", 300, 82, { ...LEFT, hops: true }],
        ],
      ],
      [
        12,
        "God tells Moses to go up a mountain and see the land that He has given to Israel.",
        "hill_country_olive_fig_trees",
        [["moses_staff_solemn", 180, 120, { comes: -1 }]],
        { light: 180 },
      ],
      [
        15,
        "Moses will die soon. He asks God to choose a new leader, so that the people will not be like sheep without a shepherd.",
        "hills_dusk",
        [
          ["moses_staff_solemn", 134, 120],
          ["lamb", 230, 54, { y: 192 }],
          ["lamb", 284, 50, { y: 184 }],
        ],
      ],
      [
        18,
        "God chooses Joshua. In front of everyone, Moses lays his hands on him.",
        "desert_palm_road",
        [
          ["wilderness_tents", 180, 104, { y: 142, shade: false, loop: "" }],
          ["moses_staff_solemn", 146, 124],
          ["joshua", 224, 116, { ...LEFT, bows: true }],
          ["elder_red", 310, 106, LEFT],
          ["man_blue", 56, 104],
        ],
      ],
      [
        21,
        "Joshua will stand before the priest, who will ask the LORD what to do. All the people will follow Joshua.",
        "desert_palm_road",
        [
          ["joshua", 124, 118, { comes: -1 }],
          ["zechariah_priest_neutral", 226, 116, LEFT],
        ],
        { behind: tent(316, 168, 0.8) },
      ],
      [
        22,
        "Moses does just what the LORD told him. Now the people will have a leader to take care of them.",
        "desert_palm_road",
        [
          ["moses_staff_solemn", 76, 118],
          ["joshua", 152, 116],
          ["man_green", 236, 108, LEFT],
          ["young_woman_joyful_gold", 296, 108, LEFT],
        ],
      ],
    ],
  ],
  "DEU.10": [
    "The new tablets go into the ark",
    [
      [
        1,
        "Moses tells the people about the time after the first tablets broke. God told him to cut two new ones, and to make an ark, a special wooden box, to keep them in.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 92, 120, { talks: true }],
          ["man_blue", 196, 108, LEFT],
          ["young_woman_standing_rust", 258, 106, LEFT],
          ["boy_standing", 314, 82, LEFT],
        ],
      ],
      [
        4,
        "The LORD wrote on the new tablets what He had written before. They were the Ten Commandments.",
        "desert_night",
        [["moses_written_tablets", 180, 120]],
        { light: 180 },
      ],
      [
        5,
        "Moses came down the mountain and put the tablets inside the ark, just as God had told him. And that is where they stayed.",
        "desert_road_dawn",
        [
          ["moses_written_tablets", 104, 120, { bows: true }],
          ["ark_of_covenant_gold", 236, 116, { y: 190, loop: "" }],
        ],
        { light: 236 },
      ],
      [
        12,
        "What does God ask of His people? He asks them to walk in His ways, to love Him, and to serve Him with all their heart.",
        "hill_country_olive_fig_trees",
        [
          ["moses_staff_solemn", 82, 120, { talks: true }],
          ["old_man_joyful", 176, 108, LEFT],
          ["young_woman_joyful_gold", 238, 106, LEFT],
          ["girl_standing", 296, 84, LEFT],
        ],
        { light: 180 },
      ],
      [
        18,
        "God cares for children who have no father, and for widows. He loves people from other lands, and He gives them food and clothes.",
        "village_road",
        [
          ["old_woman_standing", 88, 106],
          ["girl_standing", 150, 84],
          ["vegetable_basket", 206, 54, { y: 194, loop: "" }],
          ["ethiopian_eunuch", 272, 114, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        19,
        "So God’s people must love those who come from other lands too. They remember how it was to be strangers in Egypt.",
        "wilderness_desert_road",
        [
          ["man_green", 118, 110, { talks: true }],
          ["ethiopian_eunuch", 206, 114, LEFT],
          ["boy_standing", 274, 84, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  ],
  "DEU.8": [
    "Remember how God cared for you",
    [
      [
        2,
        "Moses tells the people to remember all forty years in the desert, and how God led them.",
        "desert_bend",
        [
          ["wilderness_tents", 180, 104, { y: 142, shade: false, loop: "" }],
          ["moses_staff_solemn", 110, 122, { talks: true }],
          ["man_blue", 220, 108, LEFT],
          ["young_woman_standing_rust", 280, 108, LEFT],
          ["boy_standing", 328, 82, LEFT],
        ],
      ],
      [
        3,
        "When they were hungry, God fed them with manna. People need more than bread. They need every word God speaks.",
        "manna_morning",
        [],
      ],
      [
        4,
        "In all those years, their clothes did not wear out, and their feet did not swell.",
        "desert_bend",
        [
          ["man_green", 110, 112, { comes: -1 }],
          ["old_woman_standing", 180, 106, { comes: -1 }],
          ["girl_standing", 246, 86, { comes: -1 }],
        ],
      ],
      [
        5,
        "God teaches His people the way a father teaches his child.",
        "home_room",
        [
          ["man_blue", 146, 114, { talks: true }],
          ["boy_standing", 222, 86, { ...LEFT, bows: true, start: 5 }],
        ],
      ],
      [
        7,
        "God is bringing them to a good land, with streams, wheat, grapes, figs and honey.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["wheat_clump", 72, 92, { y: 194, loop: "sway" }],
          ["young_woman_joyful_gold", 182, 112, { hops: true }],
        ],
      ],
      [
        9,
        "In that land there will be plenty of bread, and they will have everything they need.",
        "home_room",
        [
          ["young_woman_joyful_gold", 104, 108],
          ["bread_on_table", 180, 60, { y: 196, loop: "" }],
          ["boy_standing", 246, 84, LEFT],
          ["girl_joyful", 300, 82, { ...LEFT, hops: true }],
        ],
      ],
      [
        10,
        "After they eat and are full, they should thank the LORD for the good land He gave them.",
        "home_room",
        [
          ["young_man_kneeling_rust", 112, 94, { bows: true }],
          ["bread_on_table", 180, 58, { y: 196, loop: "" }],
          ["old_man_joyful", 256, 108, { ...LEFT, bows: true, start: 2 }],
        ],
        { light: 180 },
      ],
      [
        11,
        "When they have plenty to eat and nice houses, they must not forget God. All of it comes from Him.",
        "hills_dusk",
        [["moses_staff_solemn", 180, 122, { talks: true }]],
        { light: 180 },
      ],
      [
        15,
        "God led them through a big, dry desert with snakes and scorpions. He even gave them water out of a rock!",
        "rocky_spring_oasis",
        [
          ["moses_staff_solemn", 124, 118],
          ["man_green", 220, 106, LEFT],
          ["girl_joyful", 280, 82, { ...LEFT, hops: true }],
        ],
      ],
      [
        17,
        "One day they might think that they did it all by themselves.",
        "palace_windows",
        [
          ["young_man_standing_gold", 146, 116, { talks: true }],
          ["grain_basket", 216, 58, { y: 196, loop: "" }],
          ["vegetable_basket", 284, 58, { y: 196, loop: "" }],
        ],
      ],
      [
        18,
        "But they must remember the LORD. He is the one who gives them the strength to do it.",
        "green_pasture",
        [
          ["man_blue", 104, 108, { talks: true }],
          ["young_woman_joyful_gold", 176, 108, { hops: true }],
          ["old_man_joyful", 252, 108, LEFT],
        ],
        { light: 180 },
      ],
    ],
  ],
  "DEU.31": [
    "Be strong and brave",
    [
      [
        1,
        "Moses is one hundred and twenty years old. He tells the people that he will not cross the Jordan River with them.",
        "desert_palm_road",
        [
          ["moses_staff_solemn", 104, 122, { talks: true }],
          ["man_blue_sad", 212, 108, { ...LEFT, bows: true, start: 4 }],
          ["young_woman_standing_rust", 276, 106, LEFT],
          ["boy_standing", 326, 82, LEFT],
        ],
      ],
      [
        6,
        "He tells them to be strong and brave. God will go with them, and He will never leave them.",
        "hills_dusk",
        [["moses_staff_raised", 180, 122, { talks: true }]],
        { light: 180 },
      ],
      [
        7,
        "In front of everyone, he tells Joshua to be strong and brave too, because he will lead them now.",
        "hills_dusk",
        [
          ["moses_staff_solemn", 132, 122, { talks: true }],
          ["joshua_armored_neutral", 226, 118, { ...LEFT, bows: true, start: 5 }],
        ],
      ],
      [
        9,
        "Moses writes down God’s law. He gives it to the priests, so that everyone will hear it read, even the children.",
        "desert_dusk",
        [
          ["moses_staff_solemn", 90, 118, { bows: true }],
          ["scroll_on_reading_stand", 150, 62, { y: 194, loop: "" }],
          ["elder_red", 220, 112, LEFT],
          ["girl_standing", 284, 84, LEFT],
          ["boy_standing", 326, 82, LEFT],
        ],
      ],
      [
        19,
        "God gives Moses a song to teach the people, to help them remember.",
        "hills_night",
        [
          ["stars", 180, 60],
          ["moses_staff_solemn", 180, 122],
        ],
        { light: 180 },
      ],
    ],
  ],
  "JOS.1": [
    "God tells Joshua to be strong and brave",
    [
      [
        1,
        "Moses has died. Now God chooses Joshua to lead the people into the land He promised them.",
        "hills_dusk",
        [["joshua", 180, 122]],
        { light: 180 },
      ],
      [
        6,
        "God tells Joshua to be strong and brave, and to think about His words day and night. God will be with him everywhere he goes.",
        "desert_road_dawn",
        [["joshua_armored_prayer", 180, 126, { bows: true }]],
        { light: 180 },
      ],
      [
        10,
        "Joshua tells the people to get their food ready. In three days they will cross the Jordan River.",
        "desert_palm_road",
        [
          ["wilderness_tents", 180, 104, { y: 142, shade: false, loop: "" }],
          ["joshua", 100, 118, { talks: true }],
          ["servant_female_basket", 208, 106, { ...LEFT, comes: 1 }],
          ["man_blue", 276, 108, LEFT],
          ["boy_standing", 326, 82, LEFT],
        ],
      ],
      [
        16,
        "The people say they will follow Joshua, just as they followed Moses.",
        "desert_palm_road",
        [
          ["joshua", 78, 116],
          ["young_man_joyful_rust", 172, 108, { ...LEFT, talks: true }],
          ["old_man_joyful", 238, 108, { ...LEFT, talks: true, start: 3 }],
          ["young_woman_joyful_gold", 304, 106, LEFT],
        ],
      ],
    ],
  ],
  "JOS.2": [
    "Rahab hides two men from Israel",
    [
      [
        1,
        "Joshua sends two men to look over the city of Jericho. They stay at the house of a woman named Rahab.",
        "ancient_fortress_gate",
        [
          ["man_blue", 96, 108, { comes: -1 }],
          ["man_green", 160, 110, { comes: -1 }],
          ["young_woman_standing_rust", 268, 112, LEFT],
        ],
      ],
      [
        3,
        "The king wants to catch them! Rahab hides the men under stalks of flax on her roof.",
        "rahab_two_spies_roof",
        [],
      ],
      [
        8,
        "Rahab has heard what the LORD has done, and she believes in Him. She asks the men to keep her family safe, and they promise.",
        "home_night",
        [
          ["young_woman_standing_rust", 196, 118, { ...LEFT, talks: true }],
          ["man_blue", 78, 108, { talks: true, start: 5 }],
          ["man_green", 280, 110, LEFT],
        ],
      ],
      [
        15,
        "Her house is part of the city wall. She lets the men down by a rope through the window, and they get away.",
        "hills_night",
        [
          ["man_blue", 220, 108, { comes: -1, start: 2 }],
          ["man_green", 286, 110, { comes: -1, start: 2 }],
        ],
        { behind: cityWall(70, 192, 150, 130) },
      ],
      [
        18,
        "Rahab ties a red cord in her window, so that they will know her house when they come back.",
        "home_room",
        [
          ["young_woman_standing_rust", 176, 120, LEFT],
          ["old_woman_standing", 262, 106, LEFT],
        ],
        { behind: RED_CORD },
      ],
      [
        23,
        "For three days the two men hide in the hills. Then they come back to Joshua and tell him everything. The LORD is giving them the land!",
        "hill_country_olive_fig_trees",
        [
          ["man_blue", 60, 108, { comes: -1, talks: true, start: 4 }],
          ["man_green", 128, 110, { comes: -1 }],
          ["joshua", 266, 118, LEFT],
        ],
        { light: 200 },
      ],
    ],
  ],
  "JOS.4": [
    "Twelve stones help the people remember what God did",
    [
      [
        1,
        "All the people have crossed the Jordan River. God tells Joshua to choose twelve men, one from each tribe.",
        "nile_shore",
        [
          ["joshua", 86, 118, { talks: true }],
          ["man_blue", 184, 106, LEFT],
          ["man_green", 244, 108, LEFT],
          ["elisha", 308, 106, LEFT],
        ],
      ],
      [
        8,
        "Each man carries a big stone from the middle of the river.",
        "nile_shore",
        [
          ["man_blue", 90, 110],
          ["stones", 144, 66, { loop: "" }],
          ["young_man_standing", 206, 110],
          ["stones", 262, 60, { loop: "" }],
          ["youth_rust", 312, 96],
        ],
      ],
      [
        18,
        "The priests carry the ark out of the river, and the water comes rushing back.",
        "nile_bank",
        [
          ["ark_of_covenant_gold", 180, 110, { y: 186, loop: "" }],
          ["elder_red", 82, 112],
          ["man_green", 278, 110],
        ],
      ],
      [
        20,
        "Joshua sets up the twelve stones. One day children will ask about them, and hear how God dried up the river.",
        "nile_shore",
        [
          ["stones", 156, 104, { loop: "" }],
          ["stones", 214, 86, { loop: "" }],
          ["joshua", 72, 114, { talks: true }],
          ["boy_standing", 276, 86, { ...LEFT, comes: 1 }],
          ["girl_standing", 324, 84, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  ],
  "JOS.5": [
    "Joshua meets the commander",
    [
      [
        10,
        "In the new land, God’s people keep the Passover. They remember how He brought them out of Egypt.",
        "hills_dusk",
        [
          ["joshua", 96, 116],
          ["man_green", 200, 108, LEFT],
          ["young_woman_standing_gold", 260, 106, LEFT],
          ["boy_standing", 312, 82, LEFT],
        ],
      ],
      [
        11,
        "The next day they eat food that grew there. The manna stops, because they do not need it now.",
        "green_pasture",
        [
          ["wheat_and_barley", 60, 90, { y: 194, loop: "sway" }],
          ["man_blue", 144, 110],
          ["bread_basket", 202, 48, { y: 194, loop: "" }],
          ["young_woman_joyful_gold", 262, 108, LEFT],
        ],
      ],
      [
        13,
        "Near Jericho, Joshua sees a man with a sword in his hand. Joshua asks whose side he is on.",
        "wilderness_desert_road",
        [
          ["joshua_armored_neutral", 118, 118],
          ["commander_with_sword", 242, 126, LEFT],
        ],
      ],
      [
        14,
        "He is the commander of the LORD’s army. Joshua bows down and takes off his sandals, for the place is holy.",
        "wilderness_desert_road",
        [
          ["joshua_armored_prayer", 122, 118],
          ["commander_with_sword", 242, 126, LEFT],
        ],
        { light: 242 },
      ],
    ],
  ],
  "JOS.7": [
    "Achan hides what he took",
    [
      [
        1,
        "God said not to take anything from Jericho for themselves. But a man named Achan does.",
        "desert_night",
        [["man_blue_sad", 126, 112, { comes: -1 }]],
        { behind: tent(250, 172, 1, true) },
      ],
      [
        2,
        "Joshua sends men to look at the next town, called Ai. They come back and say it is small. Only a few soldiers need to go.",
        "wilderness_desert_road",
        [
          ["joshua_armored_neutral", 98, 118],
          ["man_green", 212, 110, { ...LEFT, comes: 1 }],
          ["youth_rust", 280, 96, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        4,
        "Israel loses its next battle, at a town called Ai. The people are very afraid.",
        "desert_dusk",
        [
          ["soldier_standing", 90, 110],
          ["man_green_sad", 180, 108, { shakes: true }],
          ["youth_rust_sad", 256, 96, { ...LEFT, shakes: true }],
        ],
        { hush: true },
      ],
      [
        6,
        "Joshua falls down and prays. God tells him that somebody has stolen and lied.",
        "desert_dusk",
        [["joshua_armored_prayer", 180, 116, { bows: true }]],
        { light: 180 },
      ],
      [
        16,
        "Early in the morning, Joshua has everyone come, family by family. At last there is only one man left. It is Achan.",
        "desert_road_dawn",
        [
          ["joshua_armored_neutral", 72, 118],
          ["man_blue_sad", 176, 110, { ...LEFT, shakes: true }],
          ["elder_red_sad", 262, 106, LEFT],
          ["man_green", 322, 106, LEFT],
        ],
      ],
      [
        19,
        "Joshua asks Achan to tell the truth. He says that he hid a robe, silver and gold under his tent.",
        "desert_dusk",
        [
          ["joshua_sad", 78, 116, { talks: true }],
          ["man_blue_sad", 170, 108, { ...LEFT, bows: true, start: 4 }],
        ],
        { hush: true, behind: tent(276, 172, 0.8) },
      ],
      [
        22,
        "Joshua sends men running to the tent. There it all is, hidden in the ground.",
        "desert_dusk",
        [
          ["youth_rust", 98, 98, { comes: -1 }],
          ["man_green", 268, 110, { ...LEFT, comes: 1 }],
        ],
        { behind: tent(180, 172, 1.2), hush: true },
      ],
      [
        24,
        "Achan is punished for the wrong he did. It is a very sad day.",
        "desert_dusk",
        [["stones", 180, 120, { loop: "" }]],
        { hush: true, dark: 0.15 },
      ],
    ],
  ],
  "JOS.9": [
    "A trick with old bread",
    [
      [
        3,
        "The people of Gibeon are afraid of Israel. They put on old, patched clothes and pack dry, moldy bread.",
        "flat_roof_home",
        [
          ["man_green", 166, 110],
          ["bread_basket", 222, 48, { y: 194, loop: "" }],
          ["donkey", 300, 86, { y: 190 }],
        ],
      ],
      [
        4,
        "They load worn-out sacks and cracked old wineskins on their donkeys, and off they go.",
        "desert_road_dawn",
        [
          ["man_green", 80, 110, { comes: -1 }],
          ["donkey_saddled", 164, 88, { y: 194, comes: -1 }],
          ["youth_rust", 244, 96, { comes: -1 }],
        ],
      ],
      [
        6,
        "They tell Joshua that they came from far away, and they ask for peace.",
        "hills_road",
        [
          ["joshua", 92, 118],
          ["bread_basket", 164, 48, { y: 194, loop: "" }],
          ["man_green", 226, 108, { ...LEFT, bows: true }],
          ["donkey", 304, 88, { comes: 1 }],
        ],
      ],
      [
        7,
        "Israel’s leaders are not sure. Maybe these men live close by!",
        "hills_road",
        [
          ["joshua", 86, 116],
          ["man_blue", 158, 108, { talks: true }],
          ["man_green", 248, 108, { ...LEFT, talks: true, start: 3 }],
          ["youth_rust", 310, 94, LEFT],
        ],
      ],
      [
        9,
        "The men say that they have heard about the LORD, and about all that He did in Egypt.",
        "hills_road",
        [
          ["joshua", 104, 118],
          ["man_green", 216, 110, { ...LEFT, talks: true }],
          ["donkey_saddled", 300, 88, { flip: true }],
        ],
      ],
      [
        12,
        "They hold out their bread. It was warm when they left home, they say, but now it is dry and moldy.",
        "hills_road",
        [
          ["joshua", 104, 118],
          ["bread_basket", 172, 48, { y: 194, loop: "" }],
          ["youth_rust", 230, 96, LEFT],
          ["man_green", 296, 108, { ...LEFT, talks: true }],
        ],
      ],
      [
        14,
        "Israel’s leaders do not ask the LORD about it. Joshua makes a promise of peace.",
        "hills_road",
        [
          ["joshua", 120, 118, { talks: true }],
          ["man_green", 222, 110, LEFT],
          ["elder_red", 296, 108, LEFT],
        ],
      ],
      [
        16,
        "Three days later they find out that these men live close by!",
        "hills_road",
        [
          ["joshua_sad", 122, 118],
          ["man_blue_angry", 224, 110, { ...angryLeft, talks: true }],
          ["youth_rust", 294, 96, LEFT],
        ],
      ],
      [
        18,
        "The people grumble. But the leaders will not hurt the men of Gibeon, for they made a promise before the LORD.",
        "ancient_fortress_gate",
        [
          ["man_blue_angry", 82, 108, { ...angry, talks: true }],
          ["joshua", 172, 118, { ...LEFT, talks: true, start: 4 }],
          ["elder_red", 262, 112, LEFT],
        ],
      ],
      [
        22,
        "Joshua asks the men why they tricked him. They say that they were afraid they would be killed.",
        "hills_road",
        [
          ["joshua", 112, 118, { talks: true }],
          ["man_green_sad", 220, 108, { ...LEFT, bows: true, start: 4 }],
          ["youth_rust_sad", 286, 94, LEFT],
        ],
      ],
      [
        27,
        "They keep the promise. The people of Gibeon are safe, and they cut wood and carry water for God’s altar.",
        "hill_country_olive_fig_trees",
        [
          ["man_green", 118, 112],
          ["servant_male_jug", 192, 106, { comes: -1 }],
          ["youth_rust", 268, 96, LEFT],
        ],
      ],
    ],
  ],
  "JOS.10": [
    "The sun stands still",
    [
      [
        1,
        "The king of Jerusalem hears that Gibeon has made peace with Joshua. He is very worried.",
        "palace_throne",
        [
          ["king_red_sad", 128, 120, { shakes: true }],
          ["soldier_standing", 236, 110, LEFT],
        ],
      ],
      [
        5,
        "Five kings come to fight Gibeon. The people there send for Joshua to help.",
        "ancient_fortress_gate",
        [
          ["youth_rust_sad", 124, 98, { comes: -1 }],
          ["joshua_armored_neutral", 232, 118, LEFT],
        ],
      ],
      [
        7,
        "Joshua comes with his whole army to help them.",
        "ancient_fortress_gate",
        [
          ["soldier_standing", 74, 110, { comes: -1 }],
          ["joshua_armored_battle_ready", 164, 120, { comes: -1 }],
          ["soldier_standing", 254, 110, { comes: -1 }],
          ["youth_rust", 322, 92, { comes: -1 }],
        ],
      ],
      [
        8,
        "God tells Joshua not to be afraid. Joshua and his men march all night.",
        "hills_night",
        [
          ["soldier_standing", 88, 112, { comes: -1 }],
          ["joshua_armored_battle_ready", 180, 120, { comes: -1 }],
          ["soldier_standing", 268, 112, { comes: -1 }],
        ],
      ],
      [
        9,
        "In the morning, Joshua and his men take the five kings by surprise.",
        "desert_road_dawn",
        [
          ["joshua_armored_battle_ready", 112, 120],
          ["soldier_standing", 198, 112],
          ["soldier_standing", 268, 112],
        ],
      ],
      [
        11,
        "God sends great hailstones down on their enemies.",
        "ancient_battle_armies_distance",
        [],
        { dark: 0.25 },
      ],
      [
        12,
        "Joshua prays in front of all the people, and the sun stands still in the sky.",
        "hill_country_olive_fig_trees",
        [
          ["sun", 212, 74, { y: 78, shade: false, loop: "glow" }],
          ["joshua_armored_battle_ready", 128, 122, { talks: true }],
          ["man_green", 236, 104, LEFT],
          ["youth_rust", 292, 92, LEFT],
        ],
      ],
      [
        13,
        "The sun stays in the middle of the sky, and does not go down for about a whole day.",
        "hill_country_olive_fig_trees",
        [
          ["sun", 180, 84, { y: 84, shade: false, loop: "glow" }],
          ["soldier_standing", 84, 108],
          ["joshua_armored_neutral", 178, 118],
          ["soldier_standing", 270, 108, LEFT],
        ],
      ],
      [
        14,
        "There has never been a day like it. The LORD fights for His people.",
        "hills_dusk",
        [["joshua_armored_prayer", 180, 118, { bows: true }]],
        { light: 180 },
      ],
      [
        15,
        "Then Joshua and all his people go back to their camp.",
        "wilderness_desert_road",
        [
          ["wilderness_tents", 180, 104, { y: 142, shade: false, loop: "" }],
          ["joshua_armored_neutral", 126, 118],
          ["young_woman_joyful_gold", 214, 106, { ...LEFT, hops: true }],
          ["boy_standing", 270, 82, { ...LEFT, hops: true }],
        ],
      ],
    ],
  ],
  "JOS.14": [
    "Caleb asks for his hill country",
    [
      [
        6,
        "Caleb comes to see Joshua. Long ago, they were two of the twelve men who went to look at the land.",
        "hills_road",
        [
          ["joshua", 112, 118],
          ["old_man_joyful", 222, 114, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        7,
        "Back then the others were afraid. Caleb trusted God with his whole heart.",
        "spies_giant_grapes",
        [],
      ],
      [
        9,
        "That day Moses made a promise. The land that Caleb walked on would belong to him and his children.",
        "hill_country_olive_fig_trees",
        [
          ["moses_staff_solemn", 110, 120, { talks: true }],
          ["man_green", 236, 114, LEFT],
        ],
      ],
      [
        10,
        "Now Caleb is eighty-five years old, and he is as strong as he was then!",
        "hill_country_olive_fig_trees",
        [["old_man_joyful", 180, 122, { hops: true }]],
      ],
      [
        12,
        "He asks for the hill country God promised him. Joshua blesses him and gives him the land of Hebron.",
        "hill_country_olive_fig_trees",
        [
          ["joshua", 124, 118, { talks: true }],
          ["old_man_joyful", 228, 116, { ...LEFT, bows: true, start: 4 }],
        ],
        { light: 180 },
      ],
      [
        14,
        "So Hebron belongs to Caleb’s family, because he followed the LORD with his whole heart.",
        "hill_country_olive_fig_trees",
        [
          ["old_man_joyful", 92, 114],
          ["young_woman_joyful_gold", 176, 108],
          ["boy_standing", 236, 82, { ...LEFT, hops: true }],
          ["man_blue", 296, 108, LEFT],
        ],
      ],
    ],
  ],
  "JOS.24": [
    "Joshua asks the people to choose whom they will serve",
    [
      [
        1,
        "Joshua is old. He calls all the people together at Shechem.",
        "hill_country_olive_fig_trees",
        [
          ["old_man_joyful", 104, 120],
          ["man_blue", 206, 108, { ...LEFT, comes: 1 }],
          ["young_woman_standing_gold", 262, 106, { ...LEFT, comes: 1 }],
          ["youth_rust", 318, 94, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        2,
        "He reminds them of all God has done: He led Abraham, He brought them out of Egypt, and He gave them this land.",
        "hills_dusk",
        [
          ["old_man_joyful", 116, 120, { talks: true }],
          ["girl_standing", 200, 86, LEFT],
          ["boy_standing", 250, 86, LEFT],
          ["man_green", 310, 110, LEFT],
        ],
      ],
      [
        13,
        "God gave them cities that they did not build, and grapes and olives that they did not plant.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine_growing", 74, 116, { y: 194, loop: "" }],
          ["old_man_joyful", 180, 120],
          ["olive_tree", 298, 128, { y: 190, loop: "" }],
        ],
      ],
      [
        14,
        "Joshua says to choose today whom they will serve. He and his family will serve the LORD.",
        "hill_country_olive_fig_trees",
        [
          ["old_man_joyful", 172, 120, { talks: true }],
          ["old_woman_standing", 234, 108, LEFT],
          ["man_blue", 60, 106],
          ["youth_rust", 312, 96, LEFT],
        ],
      ],
      [
        16,
        "The people say that they will serve the LORD too. Joshua sets up a big stone under a tree to help them remember.",
        "hill_country_olive_fig_trees",
        [
          ["stones", 188, 112, { loop: "" }],
          ["old_man_joyful", 92, 116],
          ["young_man_joyful_rust", 278, 110, { ...LEFT, talks: true }],
          ["girl_joyful", 330, 82, { ...LEFT, hops: true }],
        ],
      ],
      [
        19,
        "Joshua tells them that it is not easy. The LORD is holy, and they must serve only Him.",
        "hills_dusk",
        [
          ["old_man_worried", 110, 120, { talks: true }],
          ["man_green", 212, 110, LEFT],
          ["young_woman_standing_gold", 276, 106, LEFT],
        ],
      ],
      [
        21,
        "But the people say it again. They will serve the LORD!",
        "hill_country_olive_fig_trees",
        [
          ["man_blue", 68, 110, { talks: true }],
          ["young_woman_joyful_gold", 134, 108, { talks: true }],
          ["girl_joyful", 194, 84, { hops: true }],
          ["young_man_joyful_rust", 254, 108, LEFT],
          ["old_woman_standing", 316, 104, LEFT],
        ],
      ],
      [
        27,
        "The big stone will remind them of what they said. Then Joshua sends everyone home.",
        "hill_country_olive_fig_trees",
        [
          ["old_man_joyful", 108, 118, { talks: true }],
          ["stones", 210, 112, { loop: "" }],
        ],
      ],
    ],
  ],
  "JDG.2": [
    "The people forget God",
    [
      [
        1,
        "The angel of the LORD tells the people that they have not listened to God.",
        "hills_dusk",
        [
          ["angel_standing_serious", 108, 128, { talks: true }],
          ["man_blue_sad", 220, 108, LEFT],
          ["elder_red_sad", 288, 110, LEFT],
        ],
      ],
      [
        2,
        "God had told them not to make deals with the people there, and to break down their altars. But they did not obey.",
        "hills_dusk",
        [
          ["angel_standing_serious", 112, 126],
          ["man_green_sad", 222, 108, LEFT],
          ["young_woman_worried_rust", 290, 106, LEFT],
        ],
      ],
      [
        4,
        "The people cry out loud. They name that place Bochim, which means people who cry.",
        "hills_dusk",
        [
          ["young_woman_crying_plum", 104, 110, cries],
          ["man_green_sad", 180, 108, { bows: true }],
          ["elder_red_sad", 256, 110, LEFT],
        ],
        { hush: true },
      ],
      [
        5,
        "Then they bring offerings to the LORD.",
        "hills_dusk",
        [
          ["elder_red_sad", 96, 112],
          ["young_man_kneeling_rust", 268, 92, LEFT],
        ],
        { behind: altar(184, 186, 1), light: 184 },
      ],
      [
        7,
        "As long as Joshua lives, the people serve the LORD.",
        "hill_country_olive_fig_trees",
        [
          ["joshua", 96, 118],
          ["man_green", 190, 108, LEFT],
          ["young_woman_joyful_gold", 254, 108, LEFT],
          ["boy_standing", 308, 82, { ...LEFT, hops: true }],
        ],
      ],
      [
        8,
        "Joshua dies when he is very old. The children who grow up later do not know the LORD.",
        "hill_country_olive_fig_trees",
        [
          ["youth_rust", 126, 100, { comes: -1 }],
          ["girl_standing", 190, 86, { comes: -1 }],
          ["boy_standing", 244, 84, { comes: -1 }],
        ],
        { hush: true },
      ],
      [
        11,
        "They turn away from God and pray to idols. Enemies come and take what they have.",
        "desert_dusk",
        [
          ["man_blue_sad", 120, 108],
          ["young_woman_standing_rust", 186, 106],
          ["soldier_standing", 284, 112, { ...LEFT, comes: 1 }],
        ],
        { hush: true },
      ],
      [
        15,
        "Everything goes wrong for them, and they are very unhappy.",
        "desert_dusk",
        [
          ["man_green_sad", 96, 108],
          ["young_woman_crying_plum", 176, 108, cries],
          ["old_woman_grieving", 254, 104, LEFT],
        ],
        { hush: true },
      ],
      [
        16,
        "God feels sorry for them. Again and again He sends leaders, called judges, to rescue them.",
        "deborah_under_palm",
        [],
      ],
      [
        18,
        "The LORD is with each judge. He keeps the people safe as long as that judge lives.",
        "hill_country_olive_fig_trees",
        [
          ["deborah_standing", 116, 118, { talks: true }],
          ["man_green", 212, 108, LEFT],
          ["girl_joyful", 270, 82, { ...LEFT, hops: true }],
        ],
        { light: 116 },
      ],
      [
        19,
        "But when the judge dies, the people go back to their idols and forget God all over again.",
        "desert_dusk",
        [
          ["man_blue", 96, 108, LEFT],
          ["young_woman_standing_rust", 172, 106, LEFT],
          ["elder_red_sad", 280, 112],
        ],
        { hush: true },
      ],
    ],
  ],
  "JDG.4": [
    "Deborah tells Barak that God will help His people",
    [
      [
        1,
        "A cruel king has hurt God’s people for twenty years. His army has nine hundred iron chariots. The people cry out to God.",
        "desert_dusk",
        [
          ["soldier_standing", 62, 116],
          ["chariot", 150, 104, { loop: "" }],
          ["man_blue_sad", 254, 106, { ...LEFT, bows: true }],
          ["girl_scared", 316, 84, { ...LEFT, shakes: true }],
        ],
      ],
      [
        4,
        "Deborah is a prophet and a judge. She sits under a palm tree, and people come to her for help.",
        "deborah_under_palm",
        [],
      ],
      [
        6,
        "She tells Barak that God wants him to lead the army. Barak will only go if she goes too, and Deborah says she will.",
        "hill_country_olive_fig_trees",
        [
          ["deborah_standing", 122, 110, { talks: true }],
          ["joshua_armored_neutral", 240, 118, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
      [
        10,
        "Ten thousand men come with Barak, and Deborah goes with him. They go up on a mountain called Tabor.",
        "hill_country_olive_fig_trees",
        [
          ["deborah_standing", 72, 110, { comes: -1 }],
          ["joshua_armored_neutral", 146, 118, { comes: -1 }],
          ["man_green", 216, 108, { comes: -1 }],
          ["young_man_standing_gold", 272, 106, { comes: -1 }],
          ["youth_rust", 324, 94, { comes: -1 }],
        ],
      ],
      [
        13,
        "Sisera, the captain of the king’s army, comes with all nine hundred of his chariots.",
        { seconds: COMES, parts: chariotsCome() },
      ],
      [
        14,
        "The LORD goes ahead of them. The enemy army falls into confusion, and God’s people are free.",
        { seconds: ROUT, parts: theyRunAway() },
      ],
      [
        17,
        "Sisera runs away on foot, all by himself. He comes to the tent of a woman named Jael. She gives him milk to drink and covers him with a blanket.",
        "desert_dusk",
        [
          ["young_woman_standing_plum", 122, 110],
          ["water_pitcher", 184, 44, { y: 194, loop: "" }],
          ["commander_with_sword_worried", 246, 112, { ...LEFT, comes: 1 }],
        ],
        { behind: tent(62, 170, 1.2) },
      ],
      [
        22,
        "Sisera dies there, by the hand of Jael. It happens just as Deborah said it would. Jael goes out to meet Barak and tells him.",
        "desert_dusk",
        [
          ["young_woman_standing_plum", 130, 110],
          ["joshua_armored_neutral", 250, 118, { ...LEFT, comes: 1 }],
        ],
        { behind: tent(62, 170, 1.2), hush: true },
      ],
    ],
  ],
  "JDG.8": [
    "Gideon will not be king",
    [
      [
        4,
        "Gideon and his three hundred men are very tired. Two towns will not give them any bread, but they keep going.",
        "desert_dusk",
        [
          ["gideon", 176, 116],
          ["man_green", 100, 108],
          ["youth_rust", 248, 96],
        ],
      ],
      [
        22,
        "After Gideon wins, the people ask him to rule over them.",
        "hill_country_olive_fig_trees",
        [
          ["gideon", 104, 118],
          ["man_green", 208, 110, LEFT],
          ["young_man_joyful_rust", 276, 108, LEFT],
        ],
      ],
      [
        23,
        "Gideon says no. The LORD will rule over them.",
        "hill_country_olive_fig_trees",
        [["gideon", 180, 122]],
        { light: 180 },
      ],
      [
        24,
        "He makes something out of their gold, and the people start to worship it. That was wrong, and it hurt Gideon’s family.",
        "hills_dusk",
        [
          ["man_blue_sad", 128, 110],
          ["gideon_worried", 226, 114, LEFT],
        ],
        { hush: true },
      ],
      [
        28,
        "But the enemy never comes back in Gideon’s time. God gives the land peace for forty years.",
        "hill_country_olive_fig_trees",
        [
          ["gideon", 96, 118],
          ["man_green", 176, 108],
          ["young_woman_standing_rust", 240, 104, LEFT],
          ["boy_standing", 296, 80, { flip: true, hops: true }],
        ],
        { light: 190 },
      ],
    ],
  ],
  // Ruth
  // David and the kings
  "1SA.4": [
    "The ark is taken",
    [
      [
        1,
        "Israel loses a battle with the Philistines. The leaders decide to bring the ark of God to the camp.",
        "desert_dusk",
        [
          ["elder_red_sad", 110, 114, { talks: true }],
          ["man_green_sad", 184, 108],
          ["soldier_standing", 270, 112, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        5,
        "When the ark comes, everyone shouts so loudly that the ground shakes.",
        "wilderness_desert_road",
        [
          ["ark_of_covenant_gold", 180, 110, { y: 184, loop: "" }],
          ["young_man_joyful_rust", 72, 110, { hops: true }],
          ["old_man_joyful", 292, 108, { ...LEFT, hops: true, start: 1.5 }],
        ],
      ],
      [
        10,
        "But Israel loses again, and the Philistines take the ark away.",
        "ancient_battle_empty_aftermath",
        [
          ["man_green_sad", 128, 110, { comes: 1 }],
          ["youth_rust_sad", 226, 96, { ...LEFT, comes: 1 }],
        ],
        { hush: true },
      ],
      [
        13,
        "Old Eli waits by the road, worried about the ark. A man runs up and tells him the terrible news.",
        "ancient_fortress_gate",
        [
          ["elder_red_sad", 122, 116],
          ["youth_rust_sad", 228, 98, { ...LEFT, comes: 1 }],
        ],
        { hush: true },
      ],
      [
        18,
        "When Eli hears that the ark is gone, he falls back and dies. He had led Israel for forty years.",
        "desert_dusk",
        [
          ["man_blue_sad", 124, 108, { bows: true }],
          ["young_woman_crying_rust", 226, 108, criesLeft],
        ],
        { hush: true },
      ],
    ],
  ],
  "1SA.5": [
    "The idol falls down",
    [
      [
        1,
        "The Philistines take the ark of God to the temple of their idol, Dagon.",
        "stone_hall",
        [
          ["soldier_standing", 70, 112, { comes: -1 }],
          ["ark_of_covenant_gold", 180, 112, { y: 186, loop: "" }],
          ["man_blue", 296, 108, { ...LEFT, talks: true }],
        ],
      ],
      [
        3,
        "In the morning, the idol has fallen on its face in front of the ark. They set it up again.",
        { seconds: FALLS, parts: idolFalls() },
      ],
      [
        4,
        "The next morning it has fallen again, and this time it is broken!",
        "stone_hall",
        [
          ["ark_of_covenant_gold", 78, 112, { y: 186, loop: "" }],
          ["man_blue_sad", 324, 108, { ...LEFT, shakes: true }],
        ],
        { behind: idol(232, { broken: true }), light: 78 },
      ],
      [
        6,
        "The people there get sick, and they are afraid. They send the ark from city to city.",
        "ancient_city_street",
        [
          ["man_blue_ill", 100, 110, { bows: true }],
          ["old_woman_grieving", 184, 104, { bows: true }],
          ["man_green_ill", 270, 108, LEFT],
        ],
      ],
      [
        11,
        "At last they say to send the ark of God back to its own place.",
        "ancient_fortress_gate",
        [
          ["elder_red", 112, 114, { talks: true }],
          ["man_blue_sad", 206, 110, LEFT],
          ["levi", 276, 110, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
    ],
  ],
  "1SA.6": [
    "The ark comes home",
    [
      [
        1,
        "The ark has been with the Philistines for seven months. They ask how to send it back.",
        "stone_hall",
        [
          ["elder_red", 104, 114, { talks: true }],
          ["levi", 176, 110],
          ["man_blue", 262, 108, { ...LEFT, talks: true, start: 3 }],
        ],
      ],
      [
        7,
        "They put it on a new cart, with gifts of gold. Two mother cows will pull it, with nobody to lead them.",
        "ancient_fortress_gate",
        [
          ["ark_of_covenant_gold", 96, 84, { y: 159, loop: "", shade: false }],
          ["cow_walk_a", 222, 92, { y: 182 }],
          ["cow_walk_a", 280, 96, { y: 194 }],
        ],
        { behind: cart(96) },
      ],
      [
        12,
        "The cows go straight down the road to Israel. They do not turn to the right or to the left.",
        { seconds: ROLLS, parts: cowsBringTheArk() },
      ],
      [
        13,
        "People working in the wheat field look up and see the ark. They are full of joy!",
        "green_pasture",
        [
          ["ark_of_covenant_gold", 180, 80, { y: 159, loop: "", shade: false }],
          ["wheat_and_barley", 36, 80, { y: 194, loop: "sway" }],
          ["young_man_joyful_rust", 98, 108, { hops: true }],
          ["young_woman_joyful_gold", 264, 106, { ...LEFT, hops: true, start: 2 }],
          ["old_man_joyful", 324, 104, { ...LEFT, hops: true, start: 1.4 }],
        ],
        { behind: cart(180) },
      ],
    ],
  ],
  "1SA.7": [
    "A stone to say God helped us",
    [
      [
        3,
        "Samuel tells the people to put away their false gods and serve only the LORD, and they do.",
        "village_road",
        [
          ["elder_red", 102, 118],
          ["man_green", 206, 108, LEFT],
          ["young_woman_standing_gold", 268, 106, LEFT],
          ["youth_rust", 322, 92, LEFT],
        ],
      ],
      [
        5,
        "They come together and say that they have done wrong. Samuel prays for them.",
        "hills_dusk",
        [
          ["elder_red", 180, 120],
          ["young_man_kneeling_rust", 86, 98],
          ["paul_praying", 276, 100, LEFT],
        ],
        { light: 180 },
      ],
      [
        7,
        "The Philistines come to fight. God sends such loud thunder that they are confused, and they run away.",
        "hills_dusk",
        [
          ["man_blue_sad", 118, 108],
          ["soldier_standing", 226, 110],
          ["soldier_standing", 290, 110],
        ],
        { dark: 0.45 },
      ],
      [
        12,
        "Samuel sets up a big stone and names it Ebenezer, to remember that God helped them.",
        "hill_country_olive_fig_trees",
        [
          ["stones", 196, 124, { loop: "" }],
          ["elder_red", 102, 118],
          ["youth_rust", 288, 100, LEFT],
        ],
      ],
    ],
  ],
  "1SA.8": [
    "The people ask for a king",
    [
      [
        1,
        "Samuel is old, and his sons are not honest like him.",
        "village_road",
        [
          ["elder_red_sad", 124, 118],
          ["levi", 224, 110, LEFT],
          ["asher", 294, 108, LEFT],
        ],
      ],
      [
        4,
        "The elders ask for a king, so that they can be like all the other nations.",
        "village_road",
        [
          ["elder_red_sad", 96, 118],
          ["man_green", 196, 106, { ...LEFT, comes: 1 }],
          ["man_blue", 250, 106, { ...LEFT, comes: 1 }],
          ["young_woman_standing_rust", 318, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        6,
        "Samuel is troubled, and he prays. God says that it is not Samuel they are turning away from, but God.",
        "hills_dusk",
        [["elder_red_sad", 180, 122]],
        { light: 180 },
      ],
      [
        10,
        "Samuel warns them. A king will take their sons, their fields and their animals.",
        "village_road",
        [
          ["elder_red", 112, 118, { talks: true }],
          ["man_green_sad", 216, 108, LEFT],
          ["man_blue", 286, 106, LEFT],
        ],
      ],
      [
        19,
        "But the people will not listen. God tells Samuel to give them a king.",
        "village_road",
        [
          ["elder_red_sad", 98, 118],
          ["man_blue_angry", 200, 108, { ...LEFT, talks: true }],
          ["levi", 264, 108, { ...LEFT, talks: true, start: 3 }],
          ["youth_rust", 320, 92, LEFT],
        ],
      ],
    ],
  ],
  "1SA.9": [
    "Saul looks for lost donkeys and meets Samuel",
    [
      [
        1,
        "A man named Saul is tall and handsome. His father’s donkeys are lost, so he goes with a servant to find them.",
        "wilderness_desert_road",
        [
          ["young_man_standing_blue", 144, 124, { comes: -1 }],
          ["youth_rust", 72, 94, { comes: -1 }],
          ["stones", 286, 76, { loop: "" }],
        ],
      ],
      [
        5,
        "They look and look, but they cannot find them. The servant says that a man of God lives in the next town, and he can help.",
        "hill_country_olive_fig_trees",
        [
          ["youth_rust", 118, 98, { talks: true }],
          ["young_man_standing_blue", 214, 122, LEFT],
        ],
      ],
      [
        15,
        "God has told Samuel that this is the man who will lead His people.",
        "ancient_fortress_gate",
        [
          ["elder_red", 104, 118],
          ["young_man_standing_blue", 212, 122, { ...LEFT, comes: 1 }],
          ["youth_rust", 280, 94, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        19,
        "Samuel says that the donkeys have been found. Then he gives Saul the best seat at a big meal.",
        "home_room",
        [
          ["elder_red", 76, 112, { talks: true }],
          ["young_man_standing_blue", 160, 116],
          ["man_blue", 238, 106, LEFT],
          ["youth_rust", 300, 92, LEFT],
        ],
        { front: table(180, 198, 230) },
      ],
    ],
  ],
  "1SA.10": [
    "Saul becomes the first king of Israel",
    [
      [
        1,
        "Samuel pours oil on Saul’s head. God has chosen him to lead His people.",
        "hills_dusk",
        [
          ["elder_red", 128, 118, { bows: true }],
          ["young_man_kneeling_rust", 226, 114, LEFT],
        ],
        { light: 226 },
      ],
      [
        9,
        "God changes Saul’s heart. The Spirit of God comes on him, and he speaks God’s words with the prophets.",
        "hill_country_olive_fig_trees",
        [
          ["young_man_joyful_rust", 176, 118, { hops: true }],
          ["harp", 246, 56, { y: 192, loop: "" }],
          ["man_green", 300, 108, LEFT],
          ["elisha", 66, 108],
        ],
      ],
      [
        17,
        "Samuel calls the people together to show them their king. But where is Saul? He is hiding among the baggage!",
        "wilderness_desert_road",
        [
          ["elder_red", 62, 114, { talks: true }],
          ["man_blue", 140, 106, { ...LEFT, talks: true, start: 3 }],
          ["young_man_standing_blue", 276, 108],
          ["vegetable_basket", 246, 66, { y: 196, loop: "" }],
          ["servant_male_jug", 204, 98],
        ],
        { behind: tent(318, 170, 0.8) },
      ],
      [
        23,
        "Saul stands up, taller than everyone else. The people shout for their king!",
        "ancient_city_street",
        [
          ["young_man_standing_blue", 180, 134],
          ["old_man_joyful", 96, 104, { hops: true }],
          ["young_woman_joyful_gold", 264, 104, { ...LEFT, hops: true }],
          ["girl_joyful", 322, 82, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
    ],
  ],
  "1SA.12": [
    "Samuel says goodbye",
    [
      [
        1,
        "Samuel is old, with gray hair. He asks if he ever cheated anyone, and the people say no.",
        "hill_country_olive_fig_trees",
        [
          ["elder_red", 104, 120, { talks: true }],
          ["man_blue", 210, 108, LEFT],
          ["young_woman_standing_gold", 272, 108, LEFT],
          ["youth_rust", 324, 92, LEFT],
        ],
      ],
      [
        6,
        "He tells them all that God has done, ever since He brought their families out of Egypt.",
        "hill_country_olive_fig_trees",
        [["elder_red", 180, 122, { talks: true }]],
      ],
      [
        13,
        "Now the people have a king, just as they asked. If they and their king follow the LORD, all will be well.",
        "hill_country_olive_fig_trees",
        [
          ["elder_red", 104, 120, { talks: true }],
          ["saul_talking", 206, 118, { ...LEFT, bows: true }],
          ["man_blue", 290, 106, LEFT],
        ],
      ],
      [
        17,
        "It is time for the wheat harvest, when it does not rain. Samuel prays, and God sends thunder and rain!",
        "green_pasture",
        [
          ["elder_red", 150, 118],
          ["wheat_and_barley", 268, 88, { y: 194, loop: "" }],
        ],
        { dark: 0.3, wet: true },
      ],
      [
        19,
        "The people are afraid. They know it was wrong to ask for a king, and they beg Samuel to pray for them.",
        "green_pasture",
        [
          ["elder_red", 90, 118],
          ["man_blue_sad", 194, 108, { ...LEFT, shakes: true }],
          ["young_woman_worried_rust", 256, 106, { ...LEFT, shakes: true }],
          ["man_green_sad", 316, 108, { ...LEFT, bows: true }],
        ],
        { dark: 0.25 },
      ],
      [
        20,
        "Samuel tells the people not to be afraid. They should serve God with all their heart, and he will never stop praying for them.",
        "hills_dusk",
        [
          ["elder_red", 120, 120, { talks: true }],
          ["man_blue", 220, 108, LEFT],
          ["young_woman_standing_gold", 284, 106, LEFT],
        ],
        { light: 120 },
      ],
    ],
  ],
  "1SA.13": [
    "Saul does not wait",
    [
      [
        5,
        "A huge Philistine army comes. The people of Israel are so afraid that they hide in caves and behind rocks.",
        "desert_dusk",
        [
          ["stones", 238, 124, { loop: "" }],
          ["man_green_sad", 142, 106, { goes: 1 }],
          ["youth_rust_sad", 80, 94, { goes: 1 }],
        ],
      ],
      [
        7,
        "King Saul stays at a place called Gilgal. The soldiers with him are shaking with fear.",
        "hills_dusk",
        [
          ["saul_sad", 96, 120],
          ["man_blue_sad", 200, 108, { ...LEFT, shakes: true }],
          ["youth_rust_sad", 264, 94, { ...LEFT, shakes: true }],
          ["man_green_sad", 322, 106, { ...LEFT, shakes: true }],
        ],
      ],
      [
        8,
        "Samuel told Saul to wait for him. Saul waits seven days, and his men begin to leave.",
        "hills_dusk",
        [
          ["saul_sad", 120, 120],
          ["soldier_standing", 236, 110, { goes: 1 }],
          ["soldier_standing", 304, 106, { goes: 1 }],
        ],
      ],
      [
        9,
        "Saul will not wait any longer. He makes the offering himself, and that was not his job.",
        "hills_dusk",
        [["saul_talking", 110, 120]],
        { behind: altar(228, 184, 1) },
      ],
      [
        10,
        "Just as he finishes, Samuel comes! Saul goes out to meet him.",
        "hills_dusk",
        [
          ["elder_red_sad", 92, 116, { comes: -1 }],
          ["saul_sad", 284, 118, LEFT],
        ],
        { behind: altar(192, 184, 0.9) },
      ],
      [
        11,
        "Samuel asks Saul what he has done. Saul makes excuses. His men were leaving, Samuel was not there, and the enemy was coming.",
        "hills_dusk",
        [
          ["elder_red_sad", 104, 116],
          ["saul_talking", 244, 120, { ...LEFT, talks: true }],
        ],
      ],
      [
        13,
        "Samuel says that was foolish. Saul did not keep the LORD’s command, so his family will not go on being kings.",
        "hills_dusk",
        [
          ["elder_red_sad", 122, 118, { talks: true }],
          ["saul_sad", 236, 120, { ...LEFT, bows: true }],
        ],
        { hush: true },
      ],
      [
        14,
        "God will look for another king, a man after His own heart.",
        "hills_dusk",
        [["elder_red", 180, 120]],
        { light: 180 },
      ],
      [
        15,
        "Then Samuel leaves. Saul counts his soldiers, and only about six hundred are left.",
        "desert_dusk",
        [
          ["saul_sad", 88, 120],
          ["soldier_standing", 190, 112, LEFT],
          ["man_blue", 256, 106, LEFT],
          ["man_green", 314, 106, LEFT],
        ],
      ],
    ],
  ],
  "1SA.14": [
    "Jonathan trusts God",
    [
      [
        1,
        "Saul’s son Jonathan and his young helper go to look at the enemy. They do not tell his father.",
        "wilderness_desert_road",
        [
          ["young_man_standing_blue", 130, 114, { comes: -1 }],
          ["youth_rust", 76, 98, { comes: -1 }],
        ],
      ],
      [
        4,
        "There is a steep cliff on each side of the way they must go. The enemy soldiers are up at the top.",
        { seconds: 9, parts: lookUpTheCliff() },
      ],
      [
        6,
        "Jonathan says that God can save by many or by few. His helper says that he is with him.",
        "wilderness_desert_road",
        [
          ["young_man_standing_blue", 126, 116, { talks: true }],
          ["youth_rust", 218, 98, LEFT],
        ],
        { light: 170 },
      ],
      [
        8,
        "Jonathan has a plan. If the soldiers call them to come up, that will be the sign that God is giving them the win.",
        "wilderness_desert_road",
        [
          ["young_man_standing_blue", 130, 116, { talks: true }],
          ["youth_rust", 224, 98, { ...LEFT, bows: true, start: 4 }],
        ],
      ],
      [
        11,
        "The enemy soldiers see them and laugh. They call down to Jonathan to come on up!",
        { seconds: 9, parts: guardsCall() },
      ],
      [
        13,
        "They climb up the cliff on their hands and feet. God makes the ground shake, and the whole enemy army panics!",
        { seconds: CLIMBS, parts: upTheCliff() },
      ],
      [
        24,
        "King Saul makes a hard rule that day. Nobody may eat anything until evening. His men are tired and hungry.",
        "hills_dusk",
        [
          ["saul_angry", 92, 120, { talks: true }],
          ["soldier_standing", 192, 112, LEFT],
          ["man_blue_sad", 254, 108, LEFT],
          ["youth_rust_sad", 314, 94, LEFT],
        ],
      ],
      [
        27,
        "Jonathan is hungry and eats some honey. He did not know that his father had said nobody may eat that day.",
        "hill_country_olive_fig_trees",
        [
          ["young_man_standing_blue", 150, 118, { bows: true }],
          ["soldier_standing", 250, 110, LEFT],
        ],
      ],
      [
        29,
        "A soldier tells Jonathan about the rule. Jonathan says it was not a good one. The honey made him feel strong again!",
        "hill_country_olive_fig_trees",
        [
          ["young_man_standing_blue", 132, 118, { talks: true, start: 4 }],
          ["man_green_sad", 244, 110, { ...LEFT, talks: true }],
        ],
      ],
      [
        43,
        "Saul finds out. Jonathan tells the truth. He only tasted a little honey on the end of his staff.",
        "hills_dusk",
        [
          ["saul_angry", 116, 120],
          ["young_man_troubled_blue", 238, 114, { ...LEFT, talks: true }],
        ],
      ],
      [
        45,
        "Saul wants to punish him, but the people speak up. God used Jonathan to help them, so they save his life.",
        "hills_dusk",
        [
          ["saul_angry", 88, 120],
          ["young_man_troubled_blue", 184, 112, LEFT],
          ["man_green", 260, 108, { ...LEFT, talks: true }],
          ["man_blue", 318, 106, { ...LEFT, talks: true, start: 3 }],
        ],
      ],
    ],
  ],
  "1SA.15": [
    "Saul does not listen",
    [
      [
        1,
        "God gives King Saul a job to do. Samuel tells him to do all of it.",
        "stone_hall",
        [
          ["elder_red", 122, 118, { talks: true }],
          ["saul_talking", 236, 122, LEFT],
        ],
      ],
      [
        5,
        "Saul leads his army out to fight the Amalekites, who had hurt God’s people long ago. Saul wins the battle.",
        "desert_dusk",
        [
          ["saul_talking", 104, 122, { comes: -1 }],
          ["soldier_standing", 204, 114, { comes: -1 }],
          ["soldier_standing", 266, 112, { comes: -1 }],
          ["man_green", 324, 106, { comes: -1 }],
        ],
      ],
      [
        9,
        "Saul does only part of it. He keeps the best sheep and cows for himself and his men.",
        "green_pasture",
        [
          ["saul_talking", 110, 120],
          ["cow", 220, 88, { y: 182 }],
          ["lamb", 296, 58, { y: 192 }],
        ],
      ],
      [
        10,
        "God tells Samuel that Saul has not obeyed Him. Samuel is so upset that he cries out to the LORD all night long.",
        "hills_night",
        [["elder_red_sad", 180, 118]],
        { light: 180 },
      ],
      [
        12,
        "Early in the morning Samuel goes to find Saul. People tell him that Saul has put up a monument to himself!",
        "desert_road_dawn",
        [
          ["elder_red", 112, 116, { comes: -1 }],
          ["man_blue", 226, 108, { ...LEFT, talks: true, start: 4 }],
          ["youth_rust", 288, 94, LEFT],
        ],
      ],
      [
        13,
        "Saul says that he did it all. Samuel asks why he hears sheep and cows!",
        "hills_dusk",
        [
          ["elder_red_sad", 118, 118],
          ["saul_talking", 232, 122, { ...LEFT, talks: true }],
          ["lamb", 314, 58, { y: 186 }],
        ],
      ],
      [
        15,
        "Saul says the soldiers kept the best animals to give to God. But that is not what God told him to do.",
        "hills_dusk",
        [
          ["elder_red_sad", 66, 116],
          ["saul_talking", 164, 120, { ...LEFT, talks: true }],
          ["cow", 246, 82, { y: 186 }],
          ["lamb", 316, 56, { y: 192 }],
        ],
      ],
      [
        22,
        "Samuel says that listening to God is better than any gift. Saul will not always be king.",
        "hills_dusk",
        [
          ["elder_red_sad", 122, 118, { talks: true }],
          ["saul_sad", 236, 120, { ...LEFT, bows: true }],
        ],
      ],
      [
        24,
        "Saul says at last that he has sinned. He was afraid of what the people would say, so he listened to them.",
        "hills_dusk",
        [["saul_sad", 180, 122, { bows: true }]],
        { hush: true },
      ],
      [
        27,
        "Samuel turns to go. Saul grabs the edge of his robe, and it tears! Samuel says that God has torn the kingdom away from Saul that same way.",
        { seconds: TEARS, parts: robeTears() },
      ],
      [
        35,
        "Samuel goes home. He is very sad about Saul.",
        "hills_dusk",
        [["elder_red_sad", 180, 122, { ...cries, comes: 1 }]],
        { hush: true },
      ],
    ],
  ],
  "1SA.18": [
    "Jonathan is David’s friend, and King Saul grows jealous",
    [
      [
        1,
        "Jonathan loves David as much as he loves himself. He gives David his own robe, his sword, his bow and his belt.",
        "david_jonathan_friendship",
        [],
      ],
      [
        6,
        "David wins his battles, and the women come out singing and dancing. They praise David even more than King Saul.",
        "ancient_fortress_gate",
        [
          ["young_woman_joyful_blue", 74, 108, { hops: true }],
          ["young_woman_joyful_gold", 140, 106, { hops: true, start: 1.4 }],
          ["girl_joyful", 194, 84, { hops: true, start: 2 }],
          ["david", 274, 114, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        8,
        "Saul is angry and jealous. From then on he watches David closely.",
        "stone_hall",
        [
          ["saul_angry", 116, 122, { mood: "blush" }],
          ["david", 250, 108, { ...LEFT, bows: true }],
        ],
      ],
      [
        10,
        "One day, while David is playing the harp, Saul throws a spear at him. David gets out of the way, two times!",
        "stone_hall",
        [
          ["saul_sad_on_throne", 96, 122],
          ["david", 274, 112, { flip: true, becomes: "david_sad" }],
        ],
      ],
      [
        28,
        "Saul is afraid of David, because he can see that the LORD is with him.",
        "hills_dusk",
        [["david", 180, 122]],
        { light: 180 },
      ],
    ],
  ],
  "1SA.19": [
    "Michal helps David escape",
    [
      [
        1,
        "Saul wants to kill David. Jonathan tells his father that David has done only good, and Saul promises not to hurt him.",
        "stone_hall",
        [
          ["saul_talking", 112, 122],
          ["young_man_standing_blue", 232, 114, { ...LEFT, talks: true }],
        ],
      ],
      [
        9,
        "But one night Saul throws his spear at David again. David gets out of the way and runs.",
        "palace_night",
        [
          ["saul_angry", 102, 120, angry],
          ["david_frightened", 268, 110, { ...LEFT, comes: -1, start: 2.6 }],
        ],
      ],
      [
        11,
        "David’s wife, Michal, tells him to go right away. She lets him down through a window, and he gets away.",
        { seconds: ESCAPES, parts: downFromTheWindow() },
      ],
      [
        13,
        "She puts a statue in his bed, with goat hair on its head and a cover over it. Saul’s men think that it is David!",
        "home_night",
        [
          ["young_woman_standing_rust", 214, 116],
          ["soldier_standing", 306, 114, { ...LEFT, comes: 1, start: 2 }],
        ],
        { behind: STATUE_IN_BED },
      ],
      [
        18,
        "David runs to Samuel and tells him everything.",
        "hill_country_olive_fig_trees",
        [
          ["elder_red", 118, 118],
          ["david_ready", 226, 112, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  ],
  "1SA.20": [
    "Jonathan warns his friend David with a secret sign",
    [
      [
        1,
        "David asks Jonathan why King Saul wants to hurt him. Jonathan promises to help.",
        "hills_dusk",
        [
          ["david_ready", 126, 114, { talks: true }],
          ["young_man_standing_blue", 224, 116, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
      [
        18,
        "They plan a secret sign. Jonathan will shoot arrows near the big stone where David is hiding.",
        { seconds: 9, parts: secretPlan() },
      ],
      [
        27,
        "Saul is very angry with Jonathan for helping David. Now Jonathan knows that David is in danger.",
        "stone_hall",
        [
          ["saul_angry", 116, 122, { mood: "blush", talks: true }],
          ["young_man_troubled_blue", 244, 114, LEFT],
        ],
      ],
      [
        35,
        "Jonathan shoots an arrow past the boy who helps him, and calls out that it is farther on. That is the sign to run.",
        { seconds: SHOOTS, parts: arrowSign() },
      ],
      [
        41,
        "The two friends hug and cry. They promise to be friends always, and David goes away.",
        "green_pasture",
        [
          ["young_man_troubled_blue", 128, 114, { mood: "cry" }],
          ["david_ready", 214, 112, { flip: true, becomes: "david_ready_sad", mood: "cry" }],
          ["stones", 308, 84, { loop: "" }],
        ],
      ],
    ],
  ],
  "1SA.21": [
    "Holy bread for David",
    [
      [
        1,
        "David is running from Saul. He comes to a priest named Ahimelech, but he does not tell him the truth about why he is there.",
        "home_room",
        [
          ["elder_red", 120, 118],
          ["david_ready_sad", 232, 112, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        3,
        "David is hungry, and the only bread there is the holy bread. The priest gives it to him.",
        "home_room",
        [
          ["elder_red", 114, 116, { bows: true }],
          ["bread_on_table", 178, 58, { y: 194, loop: "" }],
          ["david_ready", 242, 112, LEFT],
        ],
      ],
      [
        6,
        "This bread had been set out before the LORD. New, hot bread has just been put in its place.",
        "home_room",
        [
          ["elder_red", 132, 118, { talks: true }],
          ["bread_on_table", 218, 62, { y: 196, loop: "" }],
        ],
        { light: 218 },
      ],
      [
        7,
        "A man named Doeg is there that day. He works for Saul.",
        "home_room",
        [
          ["levi", 96, 112],
          ["elder_red", 220, 112, LEFT],
          ["david_ready", 292, 108, LEFT],
        ],
      ],
      [
        8,
        "David asks for a sword too. The priest gives him the one that was Goliath’s.",
        "home_room",
        [
          ["elder_red", 84, 118, { talks: true }],
          ["david_ready", 278, 112, { ...LEFT, bows: true, start: 5 }],
        ],
        { front: wrappedSword(178, 196) },
      ],
      [
        9,
        "The sword is wrapped in a cloth. David wants it, for there is no other sword like it.",
        "home_room",
        [
          ["elder_red", 84, 118],
          ["david_ready", 268, 112, { ...LEFT, talks: true }],
        ],
        { front: wrappedSword(178, 196) },
      ],
      [
        10,
        "David goes to another king, in the city of Gath. The people there know who he is, and David is afraid.",
        "ancient_fortress_gate",
        [
          ["david_frightened", 112, 114, { shakes: true }],
          ["king_red", 222, 118, LEFT],
          ["soldier_standing", 296, 112, LEFT],
        ],
      ],
      [
        11,
        "The king’s servants have heard the songs that people sing about David.",
        "ancient_fortress_gate",
        [
          ["man_blue", 84, 108, { talks: true }],
          ["king_red", 166, 118],
          ["david_nervous", 276, 112, LEFT],
        ],
      ],
      [
        13,
        "So he acts strangely and scribbles on the gate, and the king does not want him there.",
        "ancient_fortress_gate",
        [
          ["king_red_angry", 104, 118],
          ["david_ready", 258, 112],
        ],
      ],
      [
        14,
        "The king tells his servants that this man has lost his mind. Why did they bring him here?",
        "ancient_fortress_gate",
        [
          ["king_red_angry", 124, 118, { ...angry, talks: true }],
          ["man_blue_sad", 222, 108, LEFT],
          ["soldier_standing", 288, 110, LEFT],
        ],
      ],
    ],
  ],
  "1SA.22": [
    "David in the cave",
    [
      [
        1,
        "David hides in a cave. His family and many people who are in trouble come to him, and he becomes their leader.",
        "lions_den",
        [
          ["david_ready", 126, 114],
          ["man_green", 206, 106, { ...LEFT, comes: 1 }],
          ["man_blue", 262, 104, { ...LEFT, comes: 1 }],
          ["old_woman_standing", 316, 102, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        2,
        "Now about four hundred men are with David.",
        "lions_den",
        [
          ["david_ready", 180, 116],
          ["man_blue", 70, 104],
          ["youth_rust", 122, 92, { talks: true }],
          ["man_green", 246, 106, { ...LEFT, talks: true, start: 3 }],
          ["young_man_standing_blue", 304, 104, LEFT],
        ],
      ],
      [
        3,
        "David asks the king of Moab to keep his father and mother safe.",
        "stone_hall",
        [
          ["king_red", 92, 118],
          ["david_ready", 184, 110, { ...LEFT, talks: true }],
          ["elder_red", 250, 110, LEFT],
          ["old_woman_standing", 314, 104, LEFT],
        ],
      ],
      [
        5,
        "A prophet named Gad tells David to go back to the land of Judah. So David goes and stays in a forest.",
        "hill_country_olive_fig_trees",
        [
          ["elder_red", 124, 116, { talks: true }],
          ["david_ready", 226, 112, LEFT],
        ],
      ],
      [
        6,
        "Saul sits under a tree with his spear in his hand. He thinks that everyone is against him.",
        "hill_country_olive_fig_trees",
        [
          ["saul_angry", 134, 120, { ...angry, talks: true }],
          ["man_blue", 236, 108, LEFT],
          ["soldier_standing", 298, 110, LEFT],
        ],
      ],
      [
        9,
        "A man named Doeg tells Saul that the priest helped David. Saul is furious.",
        "stone_hall",
        [
          ["saul_angry", 116, 122, angry],
          ["levi", 232, 112, { ...LEFT, talks: true }],
        ],
      ],
      [
        14,
        "The priest tells Saul the truth. Nobody is as faithful to the king as David is.",
        "stone_hall",
        [
          ["saul_angry", 112, 122, angry],
          ["zechariah_priest_neutral", 234, 114, { ...LEFT, talks: true }],
        ],
      ],
      [
        17,
        "Saul tells his guards to kill the priests. But the guards will not hurt the priests of the LORD.",
        "stone_hall",
        [
          ["saul_angry", 104, 122, { ...angry, talks: true }],
          ["soldier_standing", 214, 112, LEFT],
          ["soldier_standing", 282, 112, LEFT],
        ],
        { hush: true },
      ],
      [
        18,
        "Saul has the priests killed, though they did nothing wrong. It is a terrible day.",
        "desert_dusk",
        [["stones", 180, 104, { loop: "" }]],
        { hush: true, dark: 0.25 },
      ],
      [
        20,
        "One young priest, Abiathar, gets away. David is so sorry, and he promises to keep him safe.",
        "lions_den",
        [
          ["david_ready_sad", 126, 114],
          ["young_man_troubled_blue", 230, 110, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  ],
  "1SA.24": [
    "David could hurt King Saul, but he will not",
    [
      [
        1,
        "King Saul takes three thousand men to look for David. He goes into a cave, and does not know that David is hiding far inside.",
        "lions_den",
        [
          ["saul_talking", 236, 118, { ...LEFT, comes: 1 }],
          ["david_ready", 84, 104],
        ],
        { dark: 0.35 },
      ],
      [
        4,
        "David quietly cuts off a corner of Saul’s robe. Then he feels sorry even for that. He will not hurt the king God chose.",
        { seconds: CUTS, parts: cutsTheRobe() },
      ],
      [
        8,
        "David comes out and calls to Saul. He shows him the piece of robe: he could have hurt him, and he did not.",
        "wilderness_desert_road",
        [
          ["david_ready", 106, 114, { talks: true }],
          ["saul_talking", 266, 120, { ...LEFT, bows: true, start: 4 }],
        ],
        { front: cloth(124, 154, "#8e2f35") },
      ],
      [
        16,
        "Saul cries out loud. He says that David has been good to him, even though he was bad to David. Then he goes home.",
        "hills_dusk",
        [
          ["david_ready", 110, 114],
          ["saul_sad", 246, 118, { ...criesLeft, goes: 1, start: 5 }],
        ],
      ],
    ],
  ],
  "1SA.25": [
    "Abigail brings food and makes peace",
    [
      [
        4,
        "David’s men have kept a rich man’s shepherds safe. They ask him for some food, but Nabal is rude and says no.",
        "hill_country_olive_fig_trees",
        [
          ["youth_rust", 78, 98, { talks: true }],
          ["man_blue", 142, 108],
          ["reuben_angry", 262, 114, { ...LEFT, talks: true, start: 3 }],
          ["lamb", 324, 48, { y: 194 }],
        ],
      ],
      [
        12,
        "David is angry. He takes four hundred men and sets off to fight Nabal.",
        "wilderness_desert_road",
        [
          ["david_determined_sling", 118, 116, { comes: -1 }],
          ["soldier_standing", 198, 108, { comes: -1 }],
          ["man_blue", 266, 106, { comes: -1 }],
        ],
      ],
      [
        18,
        "Nabal’s wife, Abigail, hurries. She loads donkeys with bread, figs, raisins and grain, and goes to meet David.",
        "wilderness_desert_road",
        [
          ["young_woman_standing_plum", 126, 118],
          ["donkey_saddled", 222, 92, { y: 190 }],
          ["vegetable_basket", 292, 60, { y: 194, loop: "" }],
        ],
      ],
      [
        23,
        "She bows down and asks David not to do something he will be sorry for. She says the LORD will take care of him.",
        "wilderness_desert_road",
        [
          ["david_ready", 112, 116],
          ["young_woman_standing_plum", 224, 116, { ...LEFT, bows: true }],
          ["bread_basket", 170, 48, { y: 194, loop: "" }],
          ["donkey_foal", 318, 82, { y: 184 }],
        ],
      ],
      [
        32,
        "David thanks God for sending Abigail. He takes the food and tells her to go home in peace.",
        "hills_dusk",
        [
          ["david_ready", 118, 118, { talks: true }],
          ["young_woman_joyful_plum", 230, 116, LEFT],
        ],
        { light: 180 },
      ],
    ],
  ],
  "1SA.26": [
    "David takes Saul’s spear and water jug, and does not hurt him",
    [
      [
        1,
        "Saul is hunting for David again. At night Saul and all his men are asleep in their camp.",
        "hills_night",
        [
          ["david", 78, 112],
          ["man_green", 142, 106],
        ],
        { behind: tent(280, 172, 1.1, true) },
      ],
      [
        7,
        "David and Abishai creep into the camp. David will not let Abishai hurt the king, because the LORD chose him.",
        "hills_night",
        [
          ["david", 116, 116],
          ["joshua_armored_neutral", 204, 112, LEFT],
        ],
        { behind: tent(302, 172, 0.95, true) },
      ],
      [
        12,
        "David takes only the spear and the water jug by Saul’s head. Nobody wakes up, for the LORD has put them all into a deep sleep.",
        "hills_night",
        [
          ["water_pitcher", 224, 54, { loop: "" }],
          ["david", 154, 118],
        ],
        { behind: tent(290, 172, 0.95, true) },
      ],
      [
        13,
        "From a hill far away, David calls out and shows what he took. Saul says that he was wrong.",
        "desert_road_dawn",
        [
          ["david", 96, 114],
          ["water_pitcher", 150, 46, { y: 192, loop: "" }],
          ["saul_sad", 282, 112, LEFT],
        ],
      ],
    ],
  ],
  "1SA.30": [
    "David wins everyone back",
    [
      [
        1,
        "David and his men come home. Their town is burned, and their families have been taken away.",
        "desert_dusk",
        [
          ["david_crying", 116, 116, { comes: -1 }],
          ["man_green_sad", 204, 108, { comes: -1 }],
          ["man_blue_sad", 276, 108, LEFT],
        ],
        { hush: true },
      ],
      [
        4,
        "They cry and cry until they have no strength left.",
        "desert_dusk",
        [
          ["man_green_sad", 92, 108, { bows: true }],
          ["david_crying", 176, 114],
          ["youth_rust_sad", 256, 94, { ...LEFT, bows: true }],
        ],
        { hush: true },
      ],
      [
        6,
        "David finds strength in the LORD. He asks God what to do, and God says to go after them.",
        "desert_dusk",
        [["david_ready", 180, 118]],
        { light: 180 },
      ],
      [
        9,
        "At a brook, two hundred men are too tired to go on. They stay there, and David goes on with four hundred.",
        "rocky_spring_oasis",
        [
          ["david_ready", 104, 116, { goes: 1 }],
          ["man_green", 180, 108, { goes: 1 }],
          ["man_blue_sad", 262, 106, { ...LEFT, bows: true }],
        ],
      ],
      [
        11,
        "They find a sick, hungry servant in a field and give him food and water. He shows them the way.",
        "wilderness_desert_road",
        [
          ["david_ready", 104, 114, { bows: true }],
          ["bread_basket", 160, 48, { y: 194, loop: "" }],
          ["sick_man_sitting_ill", 226, 106, LEFT],
        ],
      ],
      [
        12,
        "The man has had nothing to eat or drink for three days. Some figs and raisins make him feel better.",
        "wilderness_desert_road",
        [
          ["david_ready", 100, 114],
          ["vegetable_basket", 172, 52, { y: 194, loop: "" }],
          ["sick_man_sitting_begging", 242, 104, LEFT],
        ],
      ],
      [
        15,
        "His master left him behind when he got sick. Now he will show David where the raiders are.",
        "wilderness_desert_road",
        [
          ["david_ready", 112, 116],
          ["sick_man_standing_worried", 224, 110, { ...LEFT, talks: true }],
        ],
      ],
      [
        17,
        "David and his men fight the raiders until the next evening, and they win.",
        "desert_dusk",
        [
          ["soldier_standing", 90, 110],
          ["david_determined_sling", 180, 116],
          ["soldier_standing", 268, 110],
        ],
        { hush: true },
      ],
      [
        18,
        "David brings every single person home. Nobody is missing!",
        "wilderness_desert_road",
        [
          ["david_ready", 130, 118],
          ["young_woman_joyful_gold", 212, 110, { ...LEFT, hops: true }],
          ["girl_joyful", 270, 86, { ...LEFT, hops: true, start: 2 }],
          ["boy_standing", 316, 84, LEFT],
        ],
      ],
      [
        20,
        "They bring back all the sheep and cows too.",
        "wilderness_desert_road",
        [
          ["david_ready", 92, 116],
          ["lamb", 156, 52, { y: 194 }],
          ["lamb", 206, 48, { y: 186, flip: true }],
          ["cow", 286, 86, { y: 192, flip: true }],
        ],
      ],
      [
        23,
        "Some men were too tired to go and stayed behind. David says that everyone will share the same.",
        "hill_country_olive_fig_trees",
        [
          ["david_ready", 112, 116, { talks: true }],
          ["vegetable_basket", 172, 56, { y: 194, loop: "" }],
          ["man_green", 238, 108, LEFT],
          ["man_blue", 304, 106, LEFT],
        ],
      ],
      [
        26,
        "When David gets home, he sends presents to his friends in Judah.",
        "ancient_city_street",
        [
          ["elder_red", 100, 114],
          ["grain_basket", 172, 54, { y: 194, loop: "" }],
          ["youth_rust", 238, 96, { ...LEFT, comes: 1 }],
          ["old_man_joyful", 304, 106, { ...LEFT, hops: true }],
        ],
      ],
    ],
  ],
  "2SA.1": [
    "David cries for Saul and Jonathan",
    [
      [
        2,
        "A man comes from the battle with torn clothes. He says that King Saul and his son Jonathan are dead.",
        "desert_dusk",
        [
          ["david_sad", 118, 114],
          ["youth_rust_sad", 226, 98, { ...LEFT, comes: 1 }],
        ],
        { hush: true },
      ],
      [
        11,
        "David and all his men cry, and they do not eat until evening.",
        "hills_dusk",
        [
          ["man_green_sad", 96, 108, { bows: true }],
          ["david_crying", 182, 118],
          ["man_blue_sad", 268, 108, { ...LEFT, bows: true }],
        ],
        { hush: true },
      ],
      [
        17,
        "David writes a sad song about them, and he wants everyone to learn it.",
        "hills_dusk",
        [["david_sad", 180, 118]],
        { hush: true },
      ],
      [
        26,
        "He sings about Jonathan, who was like a brother to him and loved him so much.",
        "hills_night",
        [
          ["stars", 180, 60],
          ["david_sad", 180, 118, cries],
        ],
        { hush: true },
      ],
    ],
  ],
  "2SA.5": [
    "David becomes king of all Israel",
    [
      [
        1,
        "All the tribes come to David and make him their king. He is thirty years old when he begins to rule.",
        "ancient_fortress_gate",
        [
          ["david_king_standing", 180, 126],
          ["elder_red", 74, 108, { bows: true }],
          ["man_blue", 286, 108, { ...LEFT, bows: true }],
        ],
      ],
      [
        6,
        "David takes the strong city of Jerusalem, and he makes his home there.",
        "ancient_fortress_gate",
        [
          ["david_king_joyful", 120, 122],
          ["soldier_standing", 216, 112, { ...LEFT, comes: 1 }],
          ["man_green", 284, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        10,
        "He becomes greater and greater, because God is with him.",
        "stone_hall",
        [["david_king_standing", 180, 124]],
        { light: 180 },
      ],
      [
        19,
        "When enemies come, David asks God what to do before he does anything, and God helps him win.",
        "hills_dusk",
        [["david_king_standing", 180, 120]],
        { light: 180 },
      ],
    ],
  ],
  "2SA.7": [
    "God’s promise to David",
    [
      [
        1,
        "David lives in a beautiful house, but the ark of God is in a tent. He wants to build God a house.",
        "stone_hall",
        [
          ["david_king_standing", 130, 122, { talks: true }],
          ["elder_red", 244, 114, LEFT],
        ],
      ],
      [
        3,
        "Nathan tells the king to do what is in his heart, for the LORD is with him.",
        "stone_hall",
        [
          ["elder_red", 118, 116, { talks: true }],
          ["david_king_joyful", 232, 120, LEFT],
        ],
      ],
      [
        4,
        "That night, God speaks to the prophet Nathan.",
        "home_night",
        [["elder_red", 180, 120]],
        { light: 180 },
      ],
      [
        6,
        "God says that He has never lived in a house. He has moved with His people, in a tent.",
        "wilderness_desert_road",
        [
          ["wilderness_tents", 180, 124, { y: 160, shade: false, loop: "" }],
          ["man_green", 88, 104, { goes: -1 }],
          ["young_woman_standing_blue", 272, 104, { ...LEFT, goes: -1 }],
        ],
        { light: 180 },
      ],
      [
        8,
        "Nathan tells David that God took him from caring for sheep and made him king.",
        "green_pasture",
        [
          ["david", 150, 116],
          ["lamb", 238, 60, { y: 192, comes: 1 }],
          ["lamb", 296, 52, { y: 186, flip: true, comes: 1 }],
        ],
      ],
      [
        10,
        "God will give His people a home of their own, where nobody will bother them.",
        "hill_country_olive_fig_trees",
        [
          ["old_man_joyful", 92, 108, { hops: true }],
          ["young_woman_joyful_gold", 164, 108, { hops: true }],
          ["boy_standing", 226, 82, LEFT],
          ["man_green", 288, 108, LEFT],
        ],
      ],
      [
        12,
        "David’s son will build the house. And God makes David a promise: his family’s kingdom will last forever.",
        "stone_hall",
        [
          ["elder_red", 118, 116, { talks: true }],
          ["david_king_joyful", 232, 122, LEFT],
        ],
        { light: 232 },
      ],
      [
        15,
        "God’s love will never be taken away from David’s son.",
        "palace_throne",
        [["solomon", 180, 122]],
        { light: 180 },
      ],
      [
        18,
        "David sits down before the LORD and thanks Him for being so good.",
        "home_night",
        [["david_king_standing", 180, 122]],
        { light: 180 },
      ],
      [
        22,
        "David says how great the LORD is. There is no one like Him!",
        "palace_night",
        [["david_king_joyful", 180, 122]],
        { light: 180 },
      ],
      [
        29,
        "David asks God to bless his family forever, just as He has promised.",
        "home_night",
        [["david_king_joyful", 180, 122]],
        { light: 180 },
      ],
    ],
  ],
  "2SA.9": [
    "David is kind to Mephibosheth",
    [
      [
        1,
        "King David asks if anyone is left in Saul’s family. He wants to be kind to them, for his friend Jonathan’s sake.",
        "stone_hall",
        [
          ["david_king_standing", 116, 122, { talks: true }],
          ["elder_red", 236, 112, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
      [
        3,
        "Jonathan has a son named Mephibosheth, and he cannot walk. David sends for him.",
        "home_room_2",
        [
          ["sick_man_sitting_begging", 142, 110],
          ["man_blue", 246, 112, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        6,
        "Mephibosheth bows down. David tells him not to be afraid, and gives him back his grandfather’s land.",
        "stone_hall",
        [
          ["david_king_joyful", 112, 122, { talks: true }],
          ["sick_man_sitting_begging", 224, 112, { ...LEFT, bows: true }],
        ],
      ],
      [
        11,
        "From then on Mephibosheth always eats at the king’s table, like one of the king’s own sons.",
        "stone_hall",
        [
          ...seated(
            ["david_king_joyful", 88],
            ["sick_man_standing_joyful", 154],
            ["youth_rust", 218],
            ["young_man_standing_gold", 276],
          ),
          feast(),
        ],
      ],
    ],
  ],
  "1KI.1": [
    "Solomon is made king",
    [
      [
        5,
        "King David is very old. His son Adonijah says that he will be king, and he gives himself a party.",
        "hill_country_olive_fig_trees",
        [
          ["young_man_standing_gold", 120, 116, { talks: true }],
          ["man_blue", 220, 108, { ...LEFT, hops: true }],
          ["levi", 288, 108, LEFT],
        ],
      ],
      [
        15,
        "Bathsheba goes to David. He had promised that their son Solomon would be the next king.",
        "stone_hall",
        [
          ["david_king_standing", 122, 120, { talks: true, start: 5 }],
          ["young_woman_standing_plum", 232, 112, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        32,
        "David keeps his promise. Solomon rides on the king’s own mule.",
        "ancient_city_street",
        [
          ["donkey_foal", 182, 116, { y: 194, comes: -1 }],
          ["solomon", 172, 84, { y: 146, shade: false, comes: -1 }],
          ["elder_red", 74, 112, { comes: -1 }],
          ["soldier_standing", 286, 112, LEFT],
        ],
      ],
      [
        39,
        "Zadok the priest pours oil on his head. A trumpet sounds, and the people shout for joy!",
        "ancient_city_street",
        [
          ["elder_red", 98, 116, { talks: true }],
          ["solomon", 190, 120, LEFT],
          ["young_man_joyful_rust", 278, 108, { ...LEFT, hops: true }],
          ["girl_joyful", 330, 84, { ...LEFT, hops: true }],
        ],
      ],
      [
        50,
        "Adonijah is afraid. Solomon says that if he is good, he will be safe, and lets him go home.",
        "stone_hall",
        [
          ["solomon", 122, 122, { talks: true, start: 4 }],
          ["young_man_troubled_gold", 232, 112, { ...LEFT, bows: true }],
        ],
      ],
    ],
  ],
  "1KI.2": [
    "David’s last words to Solomon",
    [
      [
        1,
        "David is about to die. He tells his son Solomon to be strong, and to walk in God’s ways.",
        "stone_hall",
        [
          ["david_king_standing", 120, 118, { talks: true }],
          ["solomon", 236, 120, { ...LEFT, bows: true, start: 5 }],
        ],
      ],
      [
        10,
        "David dies. He was king for forty years.",
        "hills_dusk",
        [["solomon_sad", 180, 120, { bows: true }]],
        { hush: true },
      ],
      [
        12,
        "Now Solomon sits on the throne of his father David, and his kingdom is strong.",
        "palace_throne",
        [["solomon", 180, 124]],
        { light: 180 },
      ],
      [
        19,
        "When his mother, Bathsheba, comes to see him, Solomon stands up and bows to her. He has a seat brought, so she can sit beside him.",
        "palace_throne",
        [
          ["solomon", 128, 120, { bows: true, start: 5 }],
          ["young_woman_standing_plum", 236, 112, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  ],
  "1KI.4": [
    "Solomon is very wise",
    [
      [
        20,
        "King Solomon has a big, happy kingdom. Everyone has plenty to eat and drink.",
        "ancient_city_street",
        [
          ["old_man_joyful", 82, 110],
          ["young_woman_joyful_gold", 146, 106],
          ["vegetable_basket", 202, 50, { y: 194, loop: "" }],
          ["girl_joyful", 254, 84, LEFT],
          ["young_man_joyful_rust", 310, 108, LEFT],
        ],
      ],
      [
        25,
        "There is peace all around. Families live safely, each with their own grapevine and fig tree.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["man_blue", 150, 110],
          ["young_woman_standing_gold", 216, 106, LEFT],
          ["boy_standing", 268, 84, LEFT],
        ],
      ],
      [
        29,
        "God gives Solomon great wisdom, more than anyone else.",
        "stone_hall",
        [["solomon", 180, 124]],
        { light: 180 },
      ],
      [
        32,
        "He makes up thousands of wise sayings, and more than a thousand songs.",
        "stone_hall",
        [
          ["solomon", 146, 122],
          ["scroll_on_reading_stand", 216, 62, { y: 194, loop: "" }],
          ["harp", 276, 62, { y: 192, loop: "" }],
        ],
      ],
      [
        33,
        "He knows about trees, animals, birds and fish. People come from everywhere to listen.",
        "hill_country_olive_fig_trees",
        [
          ["solomon", 132, 122],
          ["lamb", 200, 50, { y: 194 }],
          ["man_green", 252, 106, LEFT],
          ["young_woman_standing_rust", 312, 106, LEFT],
        ],
      ],
    ],
  ],
  "1KI.6": [
    "Solomon builds the temple",
    [
      [
        1,
        "In his fourth year as king, Solomon begins to build a house for God.",
        "ancient_city_street",
        [
          ["solomon", 104, 120, { talks: true }],
          ["man_blue", 214, 108, { ...LEFT, bows: true }],
          ["stones", 296, 90, { loop: "" }],
        ],
      ],
      [
        7,
        "The stones are cut far away, so no one hears a hammer at the temple while it is being built.",
        "wilderness_desert_road",
        [
          ["stones", 196, 112, { loop: "" }],
          ["man_green", 96, 110, { bows: true }],
          ["youth_rust", 292, 96, { ...LEFT, bows: true, start: 3 }],
        ],
      ],
      [
        11,
        "God tells Solomon that if he obeys, He will live among His people and never leave them.",
        "palace_night",
        [["solomon", 180, 122]],
        { light: 180 },
      ],
      [
        14,
        "Inside, the walls are cedar wood, carved with flowers and palm trees. Then everything is covered with gold.",
        "ancient_temple_interior",
        [["solomon", 180, 118]],
      ],
      [38, "Up and up it goes! The work takes seven years.", { seconds: GOES_UP, parts: templeGoesUp() }],
    ],
  ],
  "1KI.10": [
    "The queen of Sheba visits King Solomon",
    [
      [
        1,
        "The queen of Sheba hears about Solomon. She comes a long way, with camels carrying spices, gold and jewels.",
        "wilderness_desert_road",
        [
          ["camel_saddled", 74, 112],
          ["queen_of_sheba", 178, 116],
          ["young_woman_standing_gold", 254, 106],
          ["camel_saddled", 322, 100, { y: 180 }],
        ],
      ],
      [
        2,
        "She asks King Solomon hard questions, and he answers every one.",
        "queen_sheba_visits_solomon",
        [],
      ],
      [
        6,
        "The queen can hardly believe how wise he is. She praises the LORD, who made Solomon king.",
        "palace_throne",
        [
          ["solomon", 120, 122],
          ["queen_of_sheba_joyful", 240, 118, LEFT],
        ],
      ],
      [
        13,
        "Solomon gives her everything she asks for, and she travels home.",
        "desert_road_dawn",
        [
          ["queen_of_sheba_joyful", 186, 116],
          ["camel_saddled", 92, 112],
          ["young_woman_standing_gold", 262, 106],
        ],
      ],
    ],
  ],
  "1KI.12": [
    "The kingdom splits in two",
    [
      [
        1,
        "Solomon’s son Rehoboam is the new king. The people ask him to make their hard work lighter.",
        "stone_hall",
        [
          ["king_red", 94, 120],
          ["elder_red", 196, 112, { ...LEFT, talks: true }],
          ["man_green", 262, 108, { ...LEFT, bows: true }],
          ["man_blue", 318, 104, { ...LEFT, bows: true, start: 2 }],
        ],
      ],
      [
        5,
        "The king tells them to come back in three days.",
        "stone_hall",
        [
          ["king_red", 104, 120, { talks: true }],
          ["man_blue", 214, 108, LEFT],
          ["man_green", 280, 108, LEFT],
        ],
      ],
      [
        6,
        "Wise old men tell him to be kind, and the people will always serve him.",
        "stone_hall",
        [
          ["king_red", 122, 120],
          ["elder_red", 226, 114, { ...LEFT, talks: true }],
          ["old_man_joyful", 296, 108, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
      [
        8,
        "But he listens to his young friends instead. They tell him to be even harder.",
        "palace_windows",
        [
          ["king_red", 122, 120],
          ["young_man_standing_gold", 222, 112, { ...LEFT, talks: true }],
          ["young_man_standing_blue", 288, 112, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
      [
        13,
        "The king speaks harshly to the people. Ten tribes leave him, and now there are two kingdoms.",
        "ancient_fortress_gate",
        [
          ["king_red_angry", 84, 118, { ...angry, shakes: true }],
          ["man_green_sad", 212, 108],
          ["man_blue_sad", 268, 106, { talks: true }],
          ["youth_rust_sad", 320, 92],
        ],
      ],
      [
        16,
        "The people do not want this king any more, so they go home.",
        "wilderness_desert_road",
        [
          ["man_blue_sad", 96, 108, { comes: -1 }],
          ["young_woman_worried_rust", 168, 106, { comes: -1 }],
          ["man_green_sad", 240, 108, { comes: -1 }],
          ["boy_standing", 300, 82, { comes: -1 }],
        ],
      ],
      [
        18,
        "Some people are so angry that the king runs to his chariot and hurries back to Jerusalem.",
        "wilderness_desert_road",
        [
          ["king_red_sad", 104, 118, { comes: -1 }],
          ["chariot", 232, 112, { y: 196, loop: "" }],
        ],
      ],
      [
        20,
        "The people of Israel make Jeroboam their king. Only the tribe of Judah stays with David’s family.",
        "ancient_fortress_gate",
        [
          ["man_blue", 100, 118],
          ["man_green", 200, 108, { ...LEFT, talks: true }],
          ["youth_rust", 260, 94, { ...LEFT, hops: true }],
          ["old_man_joyful", 318, 104, { ...LEFT, hops: true }],
        ],
      ],
      [
        22,
        "Rehoboam gets his army ready. But God sends a man named Shemaiah to tell him not to fight his own people.",
        "stone_hall",
        [
          ["elder_red", 112, 116, { comes: -1 }],
          ["king_red", 224, 120, { ...LEFT, bows: true, start: 5 }],
          ["soldier_standing", 298, 110, LEFT],
        ],
      ],
      [
        24,
        "This time everyone listens to the LORD, and they all go home.",
        "ancient_fortress_gate",
        [
          ["king_red", 104, 118, { ...LEFT, comes: 1 }],
          ["soldier_standing", 208, 110, { ...LEFT, comes: 1 }],
          ["soldier_standing", 274, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        27,
        "Jeroboam is afraid. If his people go to Jerusalem to worship, they may follow Rehoboam again.",
        "home_night",
        [["man_blue_sad", 180, 118, { shakes: true }]],
      ],
      [
        28,
        "The other king, Jeroboam, makes two golden calves and tells his people to worship them. That was very wrong.",
        "hills_dusk",
        [
          ["man_blue", 66, 114, { talks: true }],
          ["gold_calf", 158, 92, { y: 194, loop: "" }],
          ["man_green_sad", 252, 108, LEFT],
          ["youth_rust_sad", 312, 94, LEFT],
        ],
        { hush: true },
      ],
      [
        29,
        "He puts one calf in Bethel and the other one in Dan. People go all the way there to worship it.",
        "hill_country_olive_fig_trees",
        [
          ["gold_calf", 122, 92, { y: 194, loop: "" }],
          ["man_blue", 226, 106, { ...LEFT, comes: 1 }],
          ["young_woman_standing_rust", 292, 104, { ...LEFT, comes: 1 }],
        ],
        { hush: true },
      ],
    ],
  ],
  "1KI.21": [
    "King Ahab takes Naboth’s vineyard",
    [
      [
        1,
        "Naboth has a vineyard right beside the palace of King Ahab. The king wants it for a vegetable garden.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["man_green", 126, 112, { bows: true }],
          ["king_red", 244, 118, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        3,
        "Ahab offers him a better vineyard, or money. But Naboth says no. This land has always been in his family.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["king_red", 116, 118, { talks: true }],
          ["man_green", 226, 112, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
      [
        4,
        "Ahab goes home angry. He lies down on his bed and will not eat.",
        "palace_night",
        [["king_red_sad", 180, 120, { comes: -1 }]],
      ],
      [
        5,
        "His wife, Queen Jezebel, asks him why he is so upset.",
        "palace_night",
        [
          ["jezebel", 116, 114, { comes: -1 }],
          ["king_red_sad", 226, 118, LEFT],
        ],
      ],
      [
        7,
        "She tells him to get up, eat and be happy. She will get the vineyard for him.",
        "palace_windows",
        [
          ["jezebel", 116, 114, { talks: true }],
          ["king_red", 230, 118, LEFT],
        ],
      ],
      [
        8,
        "Jezebel writes letters in the king’s name. She tells the leaders of the city to do a terrible thing.",
        "palace_night",
        [
          ["scroll_on_reading_stand", 230, 62, { y: 196, loop: "" }],
          ["jezebel", 146, 114, { bows: true }],
        ],
        { hush: true },
      ],
      [
        13,
        "Two men tell lies about Naboth in front of everyone.",
        "ancient_city_street",
        [
          ["man_blue_angry", 82, 108, { talks: true }],
          ["young_man_troubled_blue", 144, 106, { talks: true, start: 3 }],
          ["man_green_sad", 256, 112, { ...LEFT, shakes: true }],
        ],
        { hush: true },
      ],
      [
        16,
        "Naboth is killed, though he did nothing wrong. Then Ahab goes and takes the vineyard.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["king_red", 186, 118, { comes: -1 }],
        ],
        { hush: true, dark: 0.25 },
      ],
      [
        17,
        "God sends Elijah to tell Ahab that he has done a terrible wrong. God saw it all.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["king_red", 136, 118],
          ["elijah_staff_serious", 246, 118, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        20,
        "Ahab calls Elijah his enemy. But Elijah tells him just what the LORD has said.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["king_red_angry", 122, 118, { ...angry, talks: true }],
          ["elijah_staff_serious", 232, 118, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
      [
        27,
        "Ahab is very sorry. God sees it, and holds back the trouble for a time.",
        "stone_hall",
        [["king_red_sad", 180, 120, { ...cries, bows: true }]],
      ],
    ],
  ],
  "2KI.6": [
    "God’s army of fire is all around Elisha",
    [
      [
        1,
        "Elisha’s friends are cutting down trees by the Jordan River. An iron ax head falls in, and it was borrowed!",
        { seconds: SINKS, parts: ironSinks() },
      ],
      [
        6,
        "Elisha throws a stick into the water, and the iron floats! The man picks it up.",
        { seconds: FLOATS, parts: ironFloats() },
      ],
      [
        15,
        "Another day, an army is all around the city, and Elisha’s servant is afraid. God lets him see that the hills are full of horses and chariots of fire.",
        "elisha_servant_chariots_fire",
        [],
      ],
      [
        18,
        "God makes the soldiers unable to see, and Elisha leads them to the king. He says not to hurt them, but to feed them.",
        "stone_hall",
        [
          ["elisha", 58, 112, { talks: true }],
          ["king_red", 130, 114],
          ["soldier_standing", 220, 104, { ...LEFT, comes: 1 }],
          ["soldier_standing", 292, 104, { ...LEFT, comes: 1 }],
        ],
        { front: table(256, 198, 170) },
      ],
      [
        23,
        "After a big feast, the soldiers go home, and they stop raiding the land.",
        "desert_road_dawn",
        [
          ["soldier_standing", 218, 108, { goes: 1, comes: -1 }],
          ["soldier_standing", 292, 108, { goes: 1, comes: -1 }],
          ["elisha", 92, 114, { bows: true }],
        ],
      ],
    ],
  ],
  "2KI.7": [
    "Four sick men bring good news to a hungry city",
    [
      [
        1,
        "Enemies are all around the city, and nobody has any food. Elisha says that tomorrow there will be plenty.",
        "ancient_fortress_gate",
        [
          ["elisha", 92, 116, { talks: true }],
          ["man_green_sad", 196, 110, LEFT],
          ["girl_scared", 258, 84, LEFT],
          ["elder_red_sad", 316, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        3,
        "Four men with a skin disease sit by the gate. They are starving, so they go to the enemy camp to look for food.",
        "desert_dusk",
        [
          ["man_blue_sad", 82, 108, { comes: -1 }],
          ["youth_rust_sad", 148, 96, { comes: -1 }],
          ["man_green_sad", 214, 108, { comes: -1 }],
          ["elisha_sad", 284, 108, { comes: -1 }],
        ],
      ],
      [
        5,
        "Nobody is there! God made the enemy hear the sound of a great army, and they all ran away. The men eat and drink.",
        "hills_night",
        [
          ["man_blue", 72, 106],
          ["bread_basket", 126, 48, { y: 194, loop: "" }],
          ["young_man_joyful_rust", 184, 108, { ...LEFT, hops: true }],
          ["youth_rust", 238, 96, LEFT],
        ],
        { behind: tent(300, 170, 1, true) },
      ],
      [
        9,
        "They say that it is not right to keep good news to themselves. So they hurry back to tell the city.",
        "ancient_fortress_gate",
        [
          ["young_man_joyful_rust", 86, 112, { comes: -1 }],
          ["man_green", 148, 106, { comes: -1 }],
          ["man_blue", 210, 106, { comes: -1 }],
          ["old_man_joyful", 272, 108, { hops: true }],
        ],
      ],
    ],
  ],
  "2KI.11": [
    "Little Joash is hidden, and he becomes king at seven",
    [
      [
        1,
        "Cruel Queen Athaliah wants to get rid of the king’s whole family. Baby Joash’s aunt takes him away and hides him.",
        "palace_night",
        [
          ["young_woman_standing_blue", 152, 118, { comes: -1 }],
          ["baby_in_basket", 220, 74, { y: 198, loop: "", comes: -1 }],
        ],
      ],
      [
        3,
        "For six years Joash is hidden in God’s temple, where he is safe.",
        "ancient_temple_interior",
        [
          ["young_woman_standing_blue", 116, 114],
          ["samuel_boy", 192, 86, { bows: true }],
          ["elder_red", 272, 114, LEFT],
        ],
      ],
      [
        12,
        "When Joash is seven, Jehoiada the priest puts the crown on him. Everyone claps and shouts for the king!",
        "ancient_temple_interior",
        [
          ["elder_red", 118, 118, { bows: true }],
          ["samuel_boy", 190, 96],
          ["soldier_standing", 292, 118, { ...LEFT, hops: true }],
        ],
      ],
      [
        17,
        "The priest and the people promise to belong to the LORD, and the city is at peace.",
        "ancient_city_street",
        [
          ["elder_red", 72, 112],
          ["samuel_boy", 144, 90],
          ["young_woman_joyful_gold", 214, 106, { ...LEFT, hops: true }],
          ["old_man_joyful", 278, 106, { ...LEFT, hops: true }],
          ["girl_joyful", 328, 80, { ...LEFT, hops: true }],
        ],
      ],
    ],
  ],
  "2KI.18": [
    "Hezekiah trusts God",
    [
      [
        1,
        "Hezekiah becomes king when he is twenty-five. He trusts the LORD more than any king before or after him.",
        "stone_hall",
        [["king_red", 180, 122, { bows: true }]],
        { light: 180 },
      ],
      [
        4,
        "He breaks the idols that people were worshiping.",
        "hill_country_olive_fig_trees",
        [
          ["king_red", 122, 118, { bows: true }],
          ["stones", 236, 96, { loop: "" }],
        ],
      ],
      [
        13,
        "Then a strong army from Assyria comes against his cities.",
        "ancient_battle_armies_distance",
        [],
        { hush: true },
      ],
      [
        28,
        "One of them shouts to the people on the wall. He says that God cannot save them!",
        "ancient_fortress_gate",
        [
          ["soldier_standing", 96, 116, { talks: true }],
          ["man_green_sad", 222, 108, { ...LEFT, shakes: true }],
          ["young_woman_crying_rust", 288, 106, { ...LEFT, shakes: true }],
        ],
      ],
      [
        36,
        "The people stay quiet, as Hezekiah told them to. His helpers bring him the news, and they are very sad.",
        "stone_hall",
        [
          ["king_red_sad", 118, 120],
          ["man_green_sad", 226, 110, { ...LEFT, comes: 1 }],
          ["elder_red_sad", 296, 110, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  ],
  "2KI.19": [
    "Hezekiah prays, and God saves the city",
    [
      [
        1,
        "A huge army is outside Jerusalem. King Hezekiah is very troubled, and he goes to God’s house.",
        "ancient_fortress_gate",
        [
          ["king_red_sad", 112, 118, { bows: true }],
          ["man_green_sad", 194, 108, LEFT],
          ["soldier_standing", 292, 112, LEFT],
        ],
      ],
      [
        14,
        "Hezekiah gets a letter with threats in it. He spreads it out in front of the LORD and prays for help.",
        "hezekiah_prays_letter",
        [],
      ],
      [
        20,
        "The prophet Isaiah sends a message: God has heard your prayer, and He will save this city.",
        "stone_hall",
        [
          ["isaiah", 112, 118, { talks: true }],
          ["king_red", 238, 120, { flip: true, bows: true, start: 5 }],
        ],
        { light: 180 },
      ],
      [
        35,
        "That night God stops the enemy army, and their king goes home. Jerusalem is safe.",
        "ancient_fortress_gate",
        [
          ["king_red", 100, 116],
          ["young_woman_joyful_blue", 188, 108, { ...LEFT, hops: true }],
          ["old_man_joyful", 256, 108, { ...LEFT, hops: true }],
          ["girl_joyful", 316, 84, { ...LEFT, hops: true }],
        ],
      ],
    ],
  ],
  "2KI.20": [
    "God hears Hezekiah’s prayer and makes him well",
    [
      [
        1,
        "King Hezekiah is so sick that he is about to die. Isaiah comes to tell him.",
        "palace_night",
        [
          ["king_red_ill", 128, 176, { y: 200, loop: "" }],
          ["isaiah_sad", 278, 114, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        2,
        "Hezekiah turns his face to the wall. He prays, and he cries hard.",
        "palace_night",
        [["king_red_ill", 180, 184, { flip: true, y: 200, loop: "" }]],
        { light: 180 },
      ],
      [
        4,
        "Isaiah has not even left the palace when God sends him back. God has heard the prayer and seen the tears. He will make the king well.",
        "stone_hall",
        [
          ["isaiah", 118, 118, { comes: -1 }],
          ["king_red", 238, 120, { flip: true, mood: "mending", bows: true, start: 5 }],
        ],
        { light: 238 },
      ],
      [
        8,
        "Hezekiah asks for a sign, and God makes the shadow on the steps go backward! And the king gets well.",
        "palace_windows",
        [
          ["king_red", 122, 120],
          ["elder_red", 246, 114, LEFT],
        ],
      ],
    ],
  ],
  "2KI.25": [
    "Far away from home",
    [
      [
        1,
        "The army of Babylon camps all around Jerusalem. After a long time, there is no more food.",
        "ancient_fortress_gate",
        [
          ["soldier_standing", 60, 110],
          ["man_green_sad", 190, 108],
          ["girl_scared", 250, 84],
          ["old_woman_grieving", 306, 102, LEFT],
        ],
        { hush: true },
      ],
      [
        8,
        "They burn God’s temple and the houses, and they break down the walls.",
        "hills_dusk",
        [["city_ruins", 180, 372, { y: 218, loop: "", shade: false }]],
        { hush: true },
      ],
      [
        11,
        "The people are taken far away to Babylon. It is a very sad time.",
        "desert_dusk",
        [
          ["elder_red_sad", 74, 108, { comes: -1 }],
          ["young_woman_crying_rust", 146, 112, { ...cries, comes: -1 }],
          ["boy_scared", 206, 84, { comes: -1 }],
          ["man_blue_sad", 262, 106, { comes: -1 }],
          ["youth_rust_sad", 316, 94, { comes: -1 }],
        ],
        { hush: true },
      ],
      [
        12,
        "A few very poor people are left behind to take care of the fields and the grapevines.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine_growing", 72, 116, { y: 194, loop: "" }],
          ["man_green_sad", 164, 110, { bows: true }],
          ["old_woman_standing", 236, 104, LEFT],
          ["wheat_clump", 314, 90, { y: 194, loop: "" }],
        ],
      ],
      [
        27,
        "Many years later, a new king of Babylon is kind to King Jehoiachin. He lets him out of prison, and he eats at the king’s table.",
        "palace_windows",
        [
          ["king_red", 90, 118, { talks: true }],
          ["man_green", 270, 110, { ...LEFT, comes: 1 }],
        ],
        { front: table(180, 198, 210) },
      ],
      [
        29,
        "King Jehoiachin takes off his prison clothes. He eats with the king every day for the rest of his life.",
        "palace_windows",
        [
          ["man_green", 96, 114, { talks: true }],
          ["bread_on_table", 180, 60, { y: 196, loop: "" }],
          ["king_red", 266, 118, LEFT],
        ],
      ],
    ],
  ],
  "1CH.11": [
    "David’s brave friends",
    [
      [
        1,
        "All Israel comes to David. They make a promise together, and he becomes their king.",
        "ancient_city_street",
        [
          ["elder_red", 88, 114, { talks: true }],
          ["david_king_standing", 172, 118],
          ["man_blue", 254, 108, { ...LEFT, bows: true }],
          ["man_green", 314, 108, { ...LEFT, bows: true, start: 2 }],
        ],
      ],
      [
        5,
        "David goes to Jerusalem. The people of the city say that he will never get in.",
        "ancient_fortress_gate",
        [
          ["david_king_standing", 84, 118, { comes: -1 }],
          ["soldier_standing", 152, 110, { comes: -1 }],
          ["man_blue_angry", 290, 108, { ...angryLeft, shakes: true, start: 5 }],
        ],
      ],
      [
        7,
        "But David wins the city, and he lives there. He builds it up, and the LORD is with him.",
        "ancient_fortress_gate",
        [
          ["david_king_standing", 128, 118, { talks: true }],
          ["soldier_standing", 226, 110, { ...LEFT, comes: 1 }],
          ["soldier_standing", 286, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        10,
        "Many brave men help David. They are called his mighty men.",
        "hill_country_olive_fig_trees",
        [
          ["david_king_standing", 180, 120],
          ["soldier_standing", 74, 110, { comes: -1 }],
          ["man_green", 126, 106, { comes: -1 }],
          ["soldier_standing", 240, 110, { ...LEFT, comes: 1 }],
          ["young_man_standing", 294, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        14,
        "Once the army runs away in a field of barley. But Eleazar and David stand together, and the LORD helps them win.",
        "barley_field",
        [
          ["david_king_standing", 146, 118, { comes: -1 }],
          ["soldier_standing", 216, 112, { comes: -1 }],
        ],
      ],
      [
        15,
        "One day David is thirsty. He wishes for a drink from the well at Bethlehem, but enemies are camped there.",
        "desert_dusk",
        [
          ["david_king_standing", 126, 118, { talks: true }],
          ["man_green", 226, 108, { ...LEFT, bows: true, start: 5 }],
          ["young_man_standing", 288, 108, LEFT],
        ],
      ],
      [
        18,
        "Three brave men break through the enemy camp and bring him the water.",
        "wilderness_desert_road",
        [
          ["david_king_standing", 84, 116],
          ["water_pitcher", 142, 44, { loop: "" }],
          ["soldier_standing", 196, 110, { ...LEFT, comes: 1 }],
          ["man_green", 260, 108, { ...LEFT, comes: 1 }],
          ["young_man_standing", 318, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        19,
        "David will not drink it. They risked their lives for it! He pours it out as a gift to the LORD.",
        pouredOut,
      ],
      [
        22,
        "Another brave man, Benaiah, goes down into a pit and fights a lion!",
        "lions_den",
        [
          ["soldier_standing", 114, 112, { comes: -1 }],
          ["lion_fierce", 246, 100, { y: 194, flip: true, shakes: true, start: 5 }],
        ],
      ],
      [
        25,
        "David trusts Benaiah, and he puts him in charge of his own guards.",
        "stone_hall",
        [
          ["david_king_standing", 116, 120, { talks: true }],
          ["soldier_standing", 222, 112, { ...LEFT, bows: true, start: 4 }],
          ["soldier_standing", 288, 110, LEFT],
        ],
      ],
    ],
  ],
  "1CH.15": [
    "Bringing the ark with singing",
    [
      [
        1,
        "David sets up a tent in Jerusalem for the ark of God.",
        "hills_dusk",
        [
          ["david_king_standing", 118, 118, { comes: -1 }],
          ["man_green", 184, 104, { comes: -1 }],
        ],
        { behind: tent(270, 172, 1.05) },
      ],
      [
        2,
        "This time he wants to do it right. God said that only the Levites may carry the ark.",
        "ancient_city_street",
        [
          ["david_king_standing", 104, 118, { talks: true }],
          ["elder_red", 214, 110, { ...LEFT, bows: true, start: 5 }],
          ["man_blue", 284, 108, LEFT],
        ],
      ],
      [
        3,
        "David calls all the people to Jerusalem, so they can bring the ark home together.",
        "ancient_city_street",
        [
          ["david_king_standing", 84, 118, { talks: true }],
          ["elder_red", 184, 110, { ...LEFT, comes: 1 }],
          ["young_woman_standing_gold", 246, 106, { ...LEFT, comes: 1 }],
          ["boy_standing", 300, 82, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        14,
        "The priests and the Levites get themselves ready to do this holy work.",
        "hills_dusk",
        [
          ["zechariah_priest_neutral", 76, 114, { talks: true }],
          ["man_blue", 142, 108, { ...LEFT, bows: true }],
          ["man_green", 202, 108, { ...LEFT, bows: true, start: 3 }],
        ],
        { behind: tent(296, 172, 1) },
      ],
      [
        15,
        "They carry the ark on their shoulders with poles, just as Moses had told them to.",
        "wilderness_desert_road",
        [["priests_carry_ark", 180, 196, { y: 184, loop: "", comes: -1 }]],
        { light: 180 },
      ],
      [
        16,
        "They choose singers, and people to play harps and cymbals and make joyful music.",
        "ancient_city_street",
        [
          ["young_woman_joyful_blue", 90, 108, { talks: true }],
          ["harp", 150, 60, { y: 192, loop: "" }],
          ["old_man_joyful", 212, 108, { ...LEFT, hops: true }],
          ["young_man_joyful_rust", 282, 108, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        26,
        "God helps the men who carry the ark, so the people bring Him offerings.",
        "hills_dusk",
        [
          ["david_king_standing", 96, 116, { bows: true }],
          ["zechariah_priest_neutral", 286, 112, { ...LEFT, talks: true }],
        ],
        { behind: altar(190, 186, 1), light: 190 },
      ],
      [
        28,
        "Everyone brings the ark to Jerusalem with shouts, trumpets and singing!",
        "ancient_city_street",
        [
          ["young_woman_joyful_blue", 54, 106, { hops: true, start: 2 }],
          ["david_king_joyful", 132, 116, { hops: true }],
          ["priests_carry_ark", 262, 170, { y: 188, loop: "" }],
        ],
      ],
      [
        29,
        "Michal, Saul’s daughter, sees King David dancing. She is not happy about it.",
        "palace_windows",
        [
          ["david_king_joyful", 96, 42, { y: 137, hops: true }],
          ["young_woman_worried_plum", 200, 116, { flip: true, shakes: true }],
        ],
      ],
    ],
  ],
  "1CH.16": [
    "A song of thanks",
    [
      [
        1,
        "They set the ark inside the tent that David made for it, and they give gifts to God.",
        "hills_dusk",
        [
          ["ark_of_covenant_gold", 250, 84, { y: 188, loop: "" }],
          ["david_king_standing", 134, 118, { bows: true }],
          ["elder_red", 62, 110, { comes: -1 }],
        ],
        { behind: tent(250, 172, 1.15) },
      ],
      [
        2,
        "David blesses the people. He gives every man and woman a loaf of bread and cakes to eat.",
        "ancient_city_street",
        [
          ["david_king_joyful", 100, 118, { hops: true }],
          ["bread_basket", 166, 48, { y: 194, loop: "" }],
          ["young_woman_joyful_gold", 226, 106, { ...LEFT, comes: 1 }],
          ["old_man_joyful", 290, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        4,
        "David chooses Levites to stand before the ark. Their work is to thank the LORD and praise Him.",
        "hills_dusk",
        [
          ["ark_of_covenant_gold", 262, 84, { y: 188, loop: "" }],
          ["young_man_joyful_rust", 84, 108, { comes: -1 }],
          ["old_man_joyful", 152, 108, { comes: -1 }],
        ],
        { behind: tent(262, 172, 1.15) },
      ],
      [
        7,
        "Then he gives them a song of thanks. It tells all the earth to sing to the LORD.",
        "ancient_city_street",
        [
          ["david_king_joyful", 176, 122, { talks: true }],
          ["harp", 238, 60, { y: 190, loop: "" }],
          ["young_woman_joyful_blue", 66, 112, { hops: true }],
          ["man_green", 308, 106, { ...LEFT, bows: true }],
        ],
      ],
      [
        9,
        "The song says to sing to God, and to tell everyone about the wonderful things He has done.",
        "ancient_city_street",
        [
          ["old_man_joyful", 104, 110, { talks: true }],
          ["harp", 170, 60, { y: 192, loop: "" }],
          ["girl_joyful", 226, 84, { ...LEFT, hops: true }],
          ["boy_standing", 280, 82, { ...LEFT, hops: true, start: 3 }],
        ],
      ],
      [
        26,
        "Idols are not real gods. But the LORD made the heavens!",
        "hills_night",
        [
          ["stars", 180, 60],
          ["david_king_joyful", 180, 120, { talks: true }],
        ],
      ],
      [
        32,
        "Let the sea roar! Let the fields be glad!",
        "sea_of_galilee",
        [
          ["young_woman_joyful_blue", 130, 108, { talks: true }],
          ["boy_standing", 214, 84, { ...LEFT, hops: true }],
        ],
      ],
      [
        33,
        "Even the trees of the forest will sing for joy to the LORD.",
        "hill_country_olive_fig_trees",
        [
          ["sparrow", 108, 30, { y: 194, loop: "" }],
          ["girl_joyful", 180, 88, { hops: true }],
          ["young_woman_joyful_gold", 246, 108, { ...LEFT, talks: true }],
        ],
      ],
      [
        34,
        "Give thanks to the LORD, for He is good, and His love lasts forever!",
        "hills_dusk",
        [
          ["young_woman_joyful_blue", 92, 110, { hops: true }],
          ["david_king_joyful", 180, 118, { talks: true }],
          ["young_man_joyful_rust", 268, 108, { ...LEFT, hops: true, start: 2 }],
        ],
        { light: 180 },
      ],
      [
        36,
        "All the people say, Amen! And they praise the LORD.",
        "ancient_city_street",
        [
          ["old_man_joyful", 74, 108, { hops: true }],
          ["young_woman_joyful_plum", 138, 108, { hops: true, start: 1.5 }],
          ["young_man_joyful_rust", 206, 108, { ...LEFT, hops: true, start: 3 }],
          ["young_woman_joyful_gold", 270, 108, LEFT],
          ["girl_joyful", 322, 82, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        43,
        "Everyone goes home, and David goes home to bless his family.",
        "home_night",
        [
          ["david_king_joyful", 126, 118, { comes: -1 }],
          ["boy_standing", 212, 84, { ...LEFT, hops: true, start: 4 }],
          ["girl_standing", 262, 84, { ...LEFT, hops: true, start: 5 }],
        ],
      ],
    ],
  ],
  "1CH.17": [
    "God’s promise to David",
    [
      [
        1,
        "David lives in a house of cedar, but the ark of God is in a tent. He tells Nathan the prophet that this is not right.",
        "stone_hall",
        [
          ["david_king_standing", 124, 118, { talks: true }],
          ["elder_red", 238, 114, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        2,
        "Nathan tells David to do what is in his heart, for God is with him.",
        "stone_hall",
        [
          ["elder_red", 122, 116, { talks: true }],
          ["david_king_joyful", 236, 120, LEFT],
        ],
      ],
      [
        3,
        "That night, God speaks to Nathan. David is not the one who will build God a house.",
        "home_night",
        [["elder_red", 180, 120]],
        { light: 180 },
      ],
      [
        5,
        "God has never lived in a house. He has gone from tent to tent with His people.",
        "wilderness_desert_road",
        [
          ["wilderness_tents", 180, 124, { y: 160, shade: false, loop: "" }],
          ["young_woman_standing_gold", 84, 104, { comes: -1 }],
          ["man_blue", 276, 106, { ...LEFT, comes: 1 }],
        ],
        { light: 180 },
      ],
      [
        7,
        "God took David from watching sheep and made him the leader of His people.",
        "green_pasture",
        [
          ["david", 150, 114, { comes: -1 }],
          ["lamb", 226, 56, { y: 192, comes: -1 }],
          ["lamb", 280, 52, { y: 184, comes: -1 }],
        ],
      ],
      [
        8,
        "God has been with David everywhere he went. Now God will make his name great.",
        "hills_dusk",
        [["david_king_standing", 180, 120, { comes: -1 }]],
        { light: 180 },
      ],
      [
        9,
        "And God will give His people a home where nobody will bother them any more.",
        "flat_roof_home",
        [
          ["man_green", 118, 108, { talks: true }],
          ["young_woman_joyful_gold", 190, 108, LEFT],
          ["girl_joyful", 248, 82, { ...LEFT, hops: true }],
          ["old_woman_standing", 304, 104, LEFT],
        ],
      ],
      [
        11,
        "God promises that David’s son will build the house, and that one kingdom will last forever.",
        "stone_hall",
        [
          ["elder_red", 124, 114, { talks: true }],
          ["david_king_joyful", 236, 118, { ...LEFT, hops: true, start: 5 }],
        ],
        { light: 236 },
      ],
      [
        16,
        "David sits before the LORD. He wonders why God has been so good to him, and he gives thanks.",
        "home_night",
        [["david_king_standing", 180, 118, { bows: true }]],
        { light: 180 },
      ],
      [
        20,
        "David says that there is no one like the LORD. He is the only God.",
        "palace_night",
        [["david_king_joyful", 180, 122, { talks: true }]],
        { light: 180 },
      ],
      [
        27,
        "David thanks God for blessing his family. When God blesses, it lasts forever.",
        "stone_hall",
        [
          ["david_king_joyful", 122, 120, { talks: true }],
          ["young_woman_joyful_gold", 232, 108, LEFT],
          ["boy_standing", 296, 82, { flip: true, hops: true }],
        ],
        { light: 122 },
      ],
    ],
  ],
  "1CH.22": [
    "Getting ready for the temple",
    [
      [
        1,
        "David chooses the place where God’s temple will stand.",
        "hills_dusk",
        [["david_king_standing", 120, 120, { comes: -1 }]],
        { behind: altar(228, 184, 1), light: 228 },
      ],
      [
        2,
        "He gathers cut stone, cedar wood, iron and bronze, more than anyone can weigh.",
        "ancient_city_street",
        [
          ["david_king_standing", 92, 116, { talks: true }],
          ["stones_bare", 168, 78, { y: 192, loop: "" }],
          ["cedar_logs", 236, 78, { y: 194, loop: "" }],
          ["man_blue", 312, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        4,
        "People from the cities by the sea bring David a great many cedar logs.",
        "sea_of_galilee",
        [
          ["man_blue", 70, 112, { talks: true }],
          ["cedar_logs", 158, 88, { y: 192, loop: "" }],
          ["man_green", 226, 108, { ...LEFT, bows: true, start: 2 }],
          ["david_king_standing", 300, 118, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        5,
        "Solomon is still young, and God’s house must be wonderful. So David gets everything ready for him.",
        "stone_hall",
        [["david_king_standing", 180, 120, { talks: true }]],
      ],
      [
        6,
        "He calls his son Solomon, and tells him to build a house for the LORD.",
        "stone_hall",
        [
          ["david_king_standing", 122, 118, { talks: true }],
          ["young_man_standing_gold", 236, 104, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        7,
        "David wanted to build it himself, but he has fought many wars. God says that Solomon will be a man of peace.",
        "stone_hall",
        [
          ["david_king_standing", 110, 118, { talks: true }],
          ["young_man_standing_gold", 236, 104, LEFT],
        ],
        { light: 236 },
      ],
      [
        12,
        "David asks the LORD to make Solomon wise, so that he will obey God’s laws.",
        "home_night",
        [
          ["david_king_standing", 124, 118, { bows: true }],
          ["young_man_standing_gold", 234, 104, { ...LEFT, bows: true, start: 3 }],
        ],
        { light: 180 },
      ],
      [
        13,
        "David tells him not to be afraid. The LORD will be with him, and all the leaders will help.",
        "ancient_city_street",
        [
          ["david_king_standing", 76, 116, { talks: true }],
          ["young_man_standing_gold", 160, 104],
          ["elder_red", 246, 110, { ...LEFT, bows: true, start: 5 }],
          ["man_green", 310, 108, { ...LEFT, bows: true, start: 6 }],
        ],
      ],
      [
        15,
        "Many workers are ready. They know how to cut stone, shape wood, and work with gold and silver.",
        "ancient_city_street",
        [
          ["man_green", 74, 108, { comes: -1 }],
          ["stones_bare", 158, 72, { y: 196, loop: "" }],
          ["man_blue", 238, 108, { ...LEFT, comes: 1 }],
          ["servant_male_jug", 304, 104, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        19,
        "David tells the leaders to look for the LORD with all their heart, and to start building.",
        "ancient_city_street",
        [
          ["david_king_joyful", 90, 118, { talks: true }],
          ["elder_red", 200, 112, { ...LEFT, bows: true }],
          ["man_blue", 264, 108, { ...LEFT, bows: true, start: 2 }],
          ["man_green", 322, 108, { ...LEFT, bows: true, start: 3 }],
        ],
      ],
    ],
  ],
  "1CH.29": [
    "Gifts given gladly",
    [
      [
        1,
        "David tells everyone that the temple is a big job, for it is for the LORD God. He gives his own gold and silver.",
        "ancient_city_street",
        [
          ["david_king_standing", 90, 118, { talks: true }],
          ["gold_bowls", 156, 62, { y: 194, loop: "" }],
          ["man_blue", 222, 108, LEFT],
          ["elder_red", 288, 110, { ...LEFT, bows: true, start: 5 }],
        ],
      ],
      [
        5,
        "Then David asks who else would like to give something to the LORD today.",
        "ancient_city_street",
        [
          ["david_king_standing", 180, 120, { talks: true }],
          ["man_green", 84, 108],
          ["young_woman_standing_gold", 276, 106, LEFT],
        ],
      ],
      [
        6,
        "Then the leaders give too, and everyone is glad, because they give with all their heart.",
        "ancient_city_street",
        [
          ["david_king_joyful", 104, 118],
          ["old_man_joyful", 200, 110, { ...LEFT, comes: 1 }],
          ["young_woman_joyful_gold", 266, 108, { ...LEFT, comes: 1 }],
          ["young_man_joyful_rust", 326, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        8,
        "People who have beautiful stones bring those too.",
        "stone_hall",
        [
          ["young_woman_joyful_plum", 104, 108, { comes: -1 }],
          ["gem_dish", 166, 56, { y: 194, loop: "" }],
          ["elder_red", 224, 112, { ...LEFT, bows: true, start: 5 }],
        ],
      ],
      [
        10,
        "David praises God in front of them all. Everything comes from God, so they are only giving back what is His.",
        "hills_dusk",
        [["david_king_joyful", 180, 122, { talks: true }]],
        { light: 180 },
      ],
      [
        18,
        "David asks God to help the people always love Him, and to give Solomon a heart that obeys.",
        "hills_dusk",
        [
          ["david_king_standing", 124, 118, { talks: true }],
          ["young_man_standing_gold", 236, 104, LEFT],
        ],
        { light: 180 },
      ],
      [
        20,
        "All the people bow down and praise the LORD.",
        "hills_dusk",
        [
          ["young_man_kneeling_rust", 110, 104, { bows: true }],
          ["david_king_kneeling_sorry", 184, 108, { bows: true }],
          ["young_man_kneeling_rust", 258, 104, { ...LEFT, bows: true, start: 2 }],
        ],
        { light: 180 },
      ],
      [
        22,
        "The next day they eat and drink together with great joy, and they make Solomon their king.",
        "ancient_city_street",
        [
          ["old_man_joyful", 68, 108, { hops: true }],
          ["bread_on_table", 134, 56, { y: 196, loop: "" }],
          ["solomon", 204, 118],
          ["young_woman_joyful_gold", 280, 108, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        23,
        "Solomon sits on the throne as king. Things go well for him, and all the people obey him.",
        "palace_throne",
        [["solomon", 180, 124]],
      ],
      [
        24,
        "The leaders and all of David’s other sons promise to follow Solomon.",
        "stone_hall",
        [
          ["solomon", 96, 120],
          ["young_man_standing_gold", 204, 108, { ...LEFT, bows: true }],
          ["young_man_standing_blue", 260, 108, { ...LEFT, bows: true, start: 2 }],
          ["soldier_standing", 318, 110, { ...LEFT, bows: true, start: 3 }],
        ],
      ],
      [
        28,
        "After a long, good life, David dies. He was king for forty years.",
        "hills_dusk",
        [["solomon_sad", 180, 118, { bows: true }]],
        { hush: true },
      ],
    ],
  ],
  "2CH.1": [
    "Solomon asks for wisdom",
    [
      [
        1,
        "Solomon is the new king, and God is with him. He takes the people to worship at God’s tent.",
        "hills_dusk",
        [
          ["solomon", 88, 118, { comes: -1 }],
          ["tabernacle_sanctuary", 226, 120, { y: 176, loop: "" }],
        ],
      ],
      [
        6,
        "At God’s tent, Solomon gives a thousand offerings to the LORD.",
        "hills_dusk",
        [["solomon", 96, 118]],
        { behind: altar(216, 184, 1), front: flames(216, 142, 0.5) },
      ],
      [
        7,
        "That night God comes to Solomon and asks what he would like.",
        "hills_night",
        [["solomon", 180, 122]],
        { light: 180 },
      ],
      [
        8,
        "Solomon asks for wisdom, so that he can lead the people well.",
        "stone_hall",
        [
          ["solomon_arm_out", 100, 120, { talks: true }],
          ["man_green", 212, 108, { ...LEFT, comes: 1 }],
          ["young_woman_standing_gold", 276, 106, { ...LEFT, comes: 1 }],
          ["boy_standing", 326, 82, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        11,
        "God is pleased. He gives him wisdom, and riches and honor too.",
        "palace_throne",
        [["solomon_arm_out", 180, 124]],
        { light: 180 },
      ],
      [
        13,
        "Solomon goes back to Jerusalem and rules over Israel. Soon he has many chariots and horses, and lots of silver and gold.",
        "ancient_city_street",
        [
          ["solomon_arm_out", 92, 118, { talks: true }],
          ["horse", 196, 88, { shakes: true }],
          ["chariot", 288, 90, { y: 192, loop: "" }],
        ],
      ],
    ],
  ],
  "2CH.6": [
    "Solomon prays for everyone",
    [
      [
        1,
        "Solomon thanks God for keeping His promise to David. God’s house is built!",
        "temple_courtyard",
        [["solomon_arm_out", 180, 124, { talks: true }]],
        { light: 180 },
      ],
      [
        12,
        "He kneels in front of all the people and lifts his hands toward heaven.",
        "temple_courtyard",
        [
          ["young_man_kneeling_rust", 74, 98, { bows: true }],
          ["solomon_kneeling", 180, 112, { bows: true }],
          ["young_woman_standing_gold", 290, 106, LEFT],
        ],
        { light: 180 },
      ],
      [
        21,
        "He asks God to hear the people when they pray, and to forgive them.",
        "temple_courtyard",
        [
          ["paul_praying", 98, 104, { bows: true }],
          ["young_man_kneeling_rust", 180, 100, { bows: true, start: 2 }],
          ["old_woman_standing", 270, 106, LEFT],
        ],
        { light: 180 },
      ],
      [
        32,
        "He even asks God to listen to people from faraway lands who come to pray there.",
        "desert_road_dawn",
        [
          ["ethiopian_eunuch", 130, 116, { comes: -1 }],
          ["camel_saddled", 236, 106, { comes: -1 }],
        ],
      ],
    ],
  ],
  "2CH.7": [
    "Fire from heaven at the temple",
    [
      [
        1,
        "Solomon finishes praying, and fire comes down from heaven. God’s glory fills the temple.",
        "temple_courtyard",
        [
          ["solomon", 90, 116],
          ["young_man_kneeling_rust", 288, 104, LEFT],
        ],
        { behind: altar(190, 178, 0.9), front: flames(190, 140, 0.9) },
      ],
      [
        3,
        "The people bow down and thank the LORD, for He is good, and His love lasts forever.",
        "temple_courtyard",
        [
          ["young_man_kneeling_rust", 86, 100, { bows: true }],
          ["paul_praying", 176, 106, { bows: true, start: 2 }],
          ["young_man_kneeling_rust", 270, 100, { ...LEFT, bows: true, start: 3 }],
        ],
        { light: 180 },
      ],
      [
        8,
        "They have a great feast for many days, and then they go home happy.",
        "ancient_city_street",
        [
          ["young_woman_joyful_gold", 78, 108, { hops: true }],
          ["old_man_joyful", 150, 108, { hops: true, start: 2 }],
          ["girl_joyful", 216, 84, { ...LEFT, hops: true, start: 1 }],
          ["young_man_joyful_rust", 288, 110, { ...LEFT, hops: true, start: 3 }],
        ],
      ],
      [
        12,
        "One night God tells Solomon that He heard his prayer. If the people turn back to Him and pray, He will forgive them.",
        "palace_night",
        [["solomon", 180, 122]],
        { light: 180 },
      ],
    ],
  ],
  "2CH.20": [
    "King Jehoshaphat prays, and the singers go first",
    [
      [
        1,
        "A big army is coming, and King Jehoshaphat is afraid. He asks God for help.",
        "ancient_city_street",
        [
          ["youth_rust_sad", 84, 98, { comes: -1, talks: true }],
          ["king_red_sad", 196, 120, { flip: true, becomes: "king_red_sad" }],
          ["man_green_sad", 288, 108, LEFT],
        ],
      ],
      [
        3,
        "The king tells everyone in the land to stop eating for a while, and to pray. People come from every town to ask the LORD for help.",
        "wilderness_desert_road",
        [
          ["old_man_worried", 60, 104, { comes: -1 }],
          ["man_green", 124, 108, { comes: -1 }],
          ["young_woman_standing_blue", 188, 104, { ...LEFT, comes: 1 }],
          ["boy_standing", 242, 82, { ...LEFT, comes: 1 }],
          ["man_blue", 304, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        6,
        "King Jehoshaphat stands up in front of God’s house. He says that God rules over everything, and nobody is stronger than He is.",
        "temple_courtyard",
        [["king_red_arm_out", 180, 122, { talks: true }]],
        { light: 180 },
      ],
      [
        12,
        "Even the little children are there. The king prays: we do not know what to do, but we are looking to You.",
        "temple_courtyard",
        [
          ["young_man_kneeling_rust", 66, 96, { bows: true }],
          ["king_red_kneeling", 160, 112, { bows: true }],
          ["young_woman_standing_gold", 238, 106, LEFT],
          ["boy_standing", 286, 80, LEFT],
        ],
        { light: 160 },
      ],
      [
        14,
        "God’s Spirit speaks through a man named Jahaziel. He tells them not to be afraid, for the battle is God’s.",
        "temple_courtyard",
        [
          ["man_blue", 112, 116, { talks: true }],
          ["king_red", 216, 118, { ...LEFT, bows: true, start: 5 }],
          ["elder_red", 294, 110, LEFT],
        ],
      ],
      [
        17,
        "God says they will not even need to fight. They should stand still and watch the LORD save them. He is with them!",
        "temple_courtyard",
        [
          ["man_blue", 96, 114, { talks: true }],
          ["king_red", 200, 118, LEFT],
          ["young_woman_standing_gold", 266, 106, LEFT],
          ["girl_standing", 320, 82, { ...LEFT, hops: true, start: 5 }],
        ],
        { light: 96 },
      ],
      [
        18,
        "The king bows down with his face to the ground. All the people worship too, and some stand up and praise God with loud voices.",
        "temple_courtyard",
        [
          ["king_red_kneeling", 104, 96, { bows: true }],
          ["young_man_joyful_rust", 196, 110, { hops: true }],
          ["old_man_joyful", 262, 106, { ...LEFT, hops: true, start: 2 }],
          ["young_woman_joyful_blue", 320, 104, { ...LEFT, hops: true, start: 3 }],
        ],
        { light: 180 },
      ],
      [
        20,
        "Early in the morning they set out. The king tells the people to believe in the LORD their God.",
        "desert_road_dawn",
        [
          ["king_red_arm_out", 106, 120, { talks: true }],
          ["soldier_standing", 206, 112, { ...LEFT, comes: 1 }],
          ["man_green", 266, 108, { ...LEFT, comes: 1 }],
          ["man_blue", 322, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        21,
        "Singers walk out in front of the army, thanking the LORD. God wins the battle.",
        "wilderness_desert_road",
        [
          ["young_man_joyful_rust", 270, 112, { comes: -1 }],
          ["man_green", 206, 106, { comes: -1 }],
          ["king_red", 128, 118, { comes: -1 }],
          ["soldier_standing", 56, 110, { comes: -1 }],
        ],
      ],
      [
        24,
        "When they come to the place where they can see the enemy, the battle is already over. The enemy armies had fought each other.",
        "wilderness_desert_road",
        [
          ["king_red", 130, 120, { comes: -1 }],
          ["soldier_standing", 220, 112, { ...LEFT, shakes: true }],
          ["man_blue", 284, 108, LEFT],
        ],
      ],
      [
        26,
        "They meet in a valley to thank God. They call it the Valley of Beracah, and that means blessing.",
        "green_pasture",
        [
          ["king_red_arm_out", 96, 118, { talks: true }],
          ["old_man_joyful", 168, 106, { hops: true }],
          ["young_woman_joyful_gold", 232, 106, LEFT],
          ["boy_standing", 286, 82, { ...LEFT, hops: true, start: 2 }],
          ["young_man_joyful_rust", 330, 104, { ...LEFT, hops: true, start: 3 }],
        ],
      ],
      [
        27,
        "They go home to Jerusalem full of joy, with harps and trumpets, to God’s house.",
        "ancient_city_street",
        [
          ["king_red_arm_out", 98, 118],
          ["harp", 160, 56, { y: 192, loop: "" }],
          ["young_woman_joyful_gold", 220, 108, { ...LEFT, hops: true }],
          ["girl_joyful", 276, 84, { ...LEFT, hops: true, start: 2 }],
          ["old_man_joyful", 326, 106, { ...LEFT, hops: true, start: 3 }],
        ],
      ],
    ],
  ],
  "2CH.24": [
    "Joash repairs the temple",
    [
      [
        1,
        "Joash is only seven when he becomes king. While Jehoiada the priest teaches him, he does what is right.",
        "stone_hall",
        [
          ["elder_red", 122, 118, { talks: true }],
          ["samuel_boy", 218, 96, LEFT],
        ],
      ],
      [
        4,
        "When he is older, King Joash wants to fix God’s house. It needs a lot of work.",
        "temple_courtyard",
        [
          ["king_red", 122, 118, { talks: true }],
          ["elder_red", 230, 112, LEFT],
        ],
      ],
      [
        8,
        "A box is set by the gate, and the people gladly bring their gifts until it is full.",
        "temple_courtyard",
        [
          ["king_red", 92, 116],
          ["elder_red", 172, 112],
          ["old_man_joyful", 256, 108, { ...LEFT, comes: 1 }],
          ["girl_joyful", 312, 84, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        12,
        "Workers fix the stone, the wood and the metal, and God’s house is strong again.",
        "temple_courtyard",
        [
          ["man_green", 92, 110],
          ["stones_bare", 170, 72, { loop: "" }],
          ["man_blue", 250, 108, { ...LEFT, hops: true }],
          ["youth_rust", 312, 94, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        17,
        "After Jehoiada dies, Joash listens to other people and forgets the LORD. It ends sadly for him.",
        "stone_hall",
        [
          ["king_red_sad", 122, 118, { shakes: true }],
          ["levi", 226, 110, { ...LEFT, talks: true }],
          ["man_blue", 294, 106, LEFT],
        ],
        { hush: true },
      ],
    ],
  ],
  "2CH.30": [
    "Everyone is invited to Passover",
    [
      [
        1,
        "King Hezekiah sends letters all over the land. Everyone is invited to come and keep the Passover.",
        "stone_hall",
        [
          ["king_red", 112, 120, { talks: true }],
          ["scroll_on_reading_stand", 174, 62, { y: 194, loop: "" }],
          ["youth_rust", 238, 100, { ...LEFT, bows: true, start: 5 }],
        ],
      ],
      [
        6,
        "Messengers carry the letters from town to town. Come back to the LORD, the letters say. He is kind, and He will not turn away from you.",
        "village_road",
        [
          ["youth_rust", 116, 100, { comes: -1, talks: true }],
          ["man_blue", 220, 110, LEFT],
          ["young_woman_standing_gold", 284, 106, LEFT],
        ],
      ],
      [
        10,
        "Some people laugh at the messengers. But others are humble, and they come.",
        "hill_country_olive_fig_trees",
        [
          ["youth_rust", 104, 100, { comes: -1 }],
          ["levi", 196, 110, { ...LEFT, shakes: true }],
          ["man_green", 278, 108, { ...LEFT, bows: true, start: 5 }],
        ],
      ],
      [
        13,
        "A very big crowd comes to Jerusalem. They clear away the altars that were for false gods.",
        "ancient_fortress_gate",
        [
          ["man_green", 78, 108, { comes: -1 }],
          ["young_woman_standing_gold", 142, 106, { comes: -1 }],
          ["boy_standing", 194, 82, { comes: -1 }],
          ["man_blue", 254, 108, { ...LEFT, comes: 1 }],
          ["old_man_joyful", 318, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        18,
        "Some of them did not get ready the right way. Hezekiah prays for them, and God forgives them.",
        "temple_courtyard",
        [["king_red_kneeling", 180, 116, { bows: true }]],
        { light: 180 },
      ],
      [
        21,
        "They sing and praise God for seven days. It is so good that they stay for seven more!",
        "village_road",
        [
          ["king_red_arm_out", 84, 116],
          ["young_woman_joyful_blue", 168, 110, { hops: true }],
          ["young_man_joyful_rust", 236, 108, { ...LEFT, hops: true, start: 2 }],
          ["girl_joyful", 294, 86, { ...LEFT, hops: true, start: 3 }],
        ],
      ],
      [
        26,
        "Everyone in Jerusalem is so happy! Nothing like this has happened since King Solomon’s time.",
        "temple_courtyard",
        [
          ["old_man_joyful", 74, 108, { hops: true }],
          ["harp", 134, 62, { y: 196, loop: "" }],
          ["young_woman_joyful_gold", 204, 108, { ...LEFT, hops: true, start: 2 }],
          ["girl_joyful", 262, 84, { ...LEFT, hops: true, start: 3 }],
          ["man_green", 320, 108, LEFT],
        ],
      ],
      [
        27,
        "The priests bless the people, and God hears their prayer in heaven.",
        "temple_courtyard",
        [
          ["zechariah_priest_neutral", 100, 116, { talks: true }],
          ["young_man_kneeling_rust", 210, 98, { ...LEFT, bows: true }],
          ["old_woman_standing", 286, 104, { ...LEFT, bows: true, start: 3 }],
        ],
        { light: 100 },
      ],
    ],
  ],
  "2CH.33": [
    "Manasseh says he is sorry",
    [
      [
        1,
        "Manasseh becomes king when he is twelve. He worships idols and does many terrible things.",
        "stone_hall",
        [
          ["king_red_angry", 126, 120, { shakes: true }],
          ["man_green_sad", 238, 108, { ...LEFT, bows: true }],
        ],
        { hush: true },
      ],
      [
        4,
        "He even puts altars and an idol for false gods inside God’s own temple. He leads the people the wrong way.",
        "ancient_temple_interior",
        [
          ["king_red_angry", 112, 120, { shakes: true }],
          ["man_blue_sad", 246, 110, { ...LEFT, shakes: true, start: 3 }],
        ],
        { hush: true, behind: altar(180, 184, 0.7) },
      ],
      [
        10,
        "God speaks to him, but he will not listen. Soldiers take him away in chains to Babylon.",
        "desert_dusk",
        [
          ["soldier_standing", 88, 112, { comes: -1 }],
          ["king_red_sad", 180, 116, { comes: -1 }],
          ["soldier_standing", 272, 112, { comes: -1 }],
        ],
        { hush: true },
      ],
      [
        12,
        "In his trouble he is very sorry, and he prays to God. God hears him and brings him home.",
        "prison_cell",
        [["king_red_kneeling", 180, 116, { ...cries, bows: true }]],
        { light: 180 },
      ],
      [
        14,
        "Manasseh knows now that the LORD is God. He takes away the idols and fixes God’s altar.",
        "temple_courtyard",
        [
          ["king_red_arm_out", 100, 118, { talks: true }],
          ["man_blue", 292, 108, { ...LEFT, comes: 1 }],
        ],
        { behind: altar(204, 182, 0.9) },
      ],
      [
        16,
        "He tells all the people to serve the LORD, the God of Israel.",
        "temple_courtyard",
        [
          ["king_red_arm_out", 92, 118, { talks: true }],
          ["elder_red", 198, 112, { ...LEFT, bows: true }],
          ["young_woman_standing_gold", 260, 106, { ...LEFT, bows: true, start: 3 }],
          ["boy_standing", 316, 82, LEFT],
        ],
      ],
    ],
  ],
  "2CH.36": [
    "Jerusalem falls, and a king says go home",
    [
      [
        11,
        "Zedekiah is the last king of Judah. He does wrong, and he will not listen to Jeremiah the prophet.",
        "stone_hall",
        [
          ["king_red_angry", 122, 120, { shakes: true }],
          ["youth_rust", 238, 104, { ...LEFT, talks: true }],
        ],
      ],
      [
        13,
        "The king had made a promise to the king of Babylon, but he breaks it. He will not turn to the LORD.",
        "palace_windows",
        [
          ["king_red_angry", 124, 120, { ...angry, shakes: true }],
          ["soldier_standing", 234, 112, LEFT],
        ],
      ],
      [
        15,
        "God feels sorry for His people. Again and again He sends messengers, but they only make fun of them.",
        "ancient_city_street",
        [
          ["elder_red_sad", 114, 114, { talks: true }],
          ["man_blue_angry", 224, 108, { ...LEFT, shakes: true }],
          ["man_green", 288, 108, LEFT],
        ],
      ],
      [
        17,
        "The king of Babylon comes with his army. He takes all the treasures out of God’s house, big ones and little ones.",
        "temple_courtyard",
        [
          ["soldier_standing", 74, 112, { comes: -1 }],
          ["soldier_standing", 152, 112, { comes: -1 }],
          ["elder_red_sad", 314, 112, { ...LEFT, shakes: true }],
          ["gold_bowls", 232, 60, { y: 194, loop: "" }],
        ],
        { hush: true },
      ],
      [
        19,
        "Then the temple is burned, and the city wall is broken down.",
        "hills_dusk",
        [["city_ruins", 180, 372, { y: 218, loop: "", shade: false }]],
        { hush: true },
      ],
      [
        20,
        "Many people are taken far away to Babylon.",
        "desert_dusk",
        [
          ["elder_red_sad", 88, 110, { comes: -1 }],
          ["young_woman_crying_plum", 160, 108, { ...cries, comes: -1 }],
          ["man_green_sad", 236, 108, { comes: -1 }],
          ["youth_rust_sad", 306, 96, { comes: -1 }],
        ],
        { hush: true },
      ],
      [21, "The land rests for seventy years, just as God had told Jeremiah.", "quiet_landscape", [], {}],
      [
        22,
        "Years later, Cyrus is king of Persia. He says that God’s people may go home and build His house again.",
        "persian_palace_room",
        [
          ["king_red_arm_out", 118, 120, { talks: true }],
          ["man_blue", 226, 108, { ...LEFT, bows: true, start: 4 }],
          ["young_woman_joyful_gold", 292, 106, { ...LEFT, hops: true, start: 5 }],
        ],
      ],
      [
        23,
        "Cyrus says that all God’s people may go up to Jerusalem, and he asks the LORD to be with them.",
        "desert_road_dawn",
        [
          ["camel_saddled", 62, 104, { comes: -1 }],
          ["old_man_joyful", 142, 108, { comes: -1 }],
          ["young_woman_joyful_gold", 208, 108, { comes: -1 }],
          ["boy_standing", 264, 82, { comes: -1 }],
          ["man_blue", 316, 108, { comes: -1 }],
        ],
      ],
    ],
  ],
  // Coming home from Babylon, and Esther
  "EZR.1": [
    "You may go home",
    [
      [
        1,
        "God moves the heart of King Cyrus of Persia. He says that God’s people may go home and build the temple again.",
        "palace_throne",
        [
          ["king_red_arm_out", 112, 126, { talks: true }],
          ["elder_red", 222, 112, { ...LEFT, bows: true, start: 4 }],
          ["man_blue", 290, 108, { ...LEFT, bows: true, start: 5 }],
        ],
      ],
      [
        5,
        "Many people get ready to go. Their neighbors give them silver, gold and animals.",
        "ancient_city_street",
        [
          ["young_woman_joyful_gold", 78, 108, { hops: true }],
          ["gold_bowls", 142, 60, { y: 194, loop: "" }],
          ["man_green", 212, 108, { ...LEFT, comes: 1 }],
          ["donkey", 296, 90, { y: 190, comes: 1 }],
        ],
      ],
      [
        7,
        "The king gives back the gold and silver bowls that were taken from God’s temple long ago.",
        "palace_windows",
        [
          ["king_red_arm_out", 122, 122, { talks: true }],
          ["elder_red", 238, 114, { ...LEFT, bows: true, start: 4 }],
          ["gold_bowls", 180, 66, { y: 194, loop: "" }],
        ],
      ],
      [
        11,
        "They set off on the long trip to Jerusalem.",
        "desert_road_dawn",
        [
          ["elder_red", 250, 112, { comes: -1 }],
          ["young_woman_standing_blue", 188, 106, { comes: -1 }],
          ["boy_standing", 136, 82, { comes: -1 }],
          ["camel_saddled", 58, 104, { comes: -1 }],
        ],
      ],
    ],
  ],
  "EZR.3": [
    "Shouting and crying for joy",
    [
      [
        1,
        "The people are back in Jerusalem. First they build the altar, so that they can worship God.",
        "hill_country_olive_fig_trees",
        [
          ["elder_red", 92, 114, { bows: true }],
          ["man_green", 288, 108, { ...LEFT, comes: 1 }],
        ],
        { behind: altar(192, 184, 1) },
      ],
      [
        7,
        "They send for cedar wood, and they pay the builders.",
        "sea_of_galilee",
        [
          ["man_green", 70, 112, { talks: true }],
          ["cedar_logs", 156, 88, { y: 192, loop: "" }],
          ["man_blue", 232, 110, { ...LEFT, comes: 1 }],
          ["youth_rust", 298, 96, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        10,
        "The builders lay the first stones of the new temple. The priests blow trumpets, and everyone sings that God is good.",
        "hills_dusk",
        [
          ["elder_red", 78, 110, { talks: true }],
          ["temple_foundation", 180, 150, { loop: "" }],
          ["young_man_joyful_rust", 270, 108, { ...LEFT, hops: true }],
          ["girl_joyful", 324, 84, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        12,
        "Some old people remember the first temple, and they cry. Others shout for joy, and you cannot tell one sound from the other.",
        "hills_dusk",
        [
          ["old_man_joyful", 72, 108],
          ["elder_red_sad", 136, 108, { ...cries, bows: true }],
          ["temple_foundation", 212, 150, { loop: "" }],
          ["young_man_joyful_rust", 288, 108, { ...LEFT, hops: true }],
        ],
      ],
    ],
  ],
  "EZR.4": [
    "The builders have to stop",
    [
      [
        1,
        "Enemies of God’s people hear about the new temple. They ask to help build it, but the leaders tell them no.",
        "hills_dusk",
        [
          ["elder_red", 74, 114, { talks: true, start: 4 }],
          ["temple_foundation", 170, 150, { loop: "" }],
          ["man_blue", 246, 110, { ...LEFT, comes: 1 }],
          ["man_green", 308, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        4,
        "So they do not want the temple to be built. They scare the builders and make trouble for them.",
        "hills_dusk",
        [
          ["man_blue_angry", 56, 112, { shakes: true }],
          ["man_green_angry", 122, 108, { talks: true }],
          ["temple_foundation", 212, 150, { loop: "" }],
          ["elder_red_sad", 304, 110, LEFT],
        ],
      ],
      [
        24,
        "The work stops for years. Nobody builds God’s house.",
        "hills_dusk",
        [
          ["temple_foundation", 196, 150, { loop: "" }],
          ["elder_red_sad", 84, 110],
        ],
        { hush: true },
      ],
    ],
  ],
  "EZR.5": [
    "God’s people start again",
    [
      [
        1,
        "Then God sends two prophets, Haggai and Zechariah. They tell the people to begin again, and they help them.",
        "hills_dusk",
        [
          ["elder_red", 66, 114, { talks: true }],
          ["temple_foundation", 176, 150, { loop: "" }],
          ["man_green", 256, 108, { ...LEFT, comes: 1 }],
          ["young_man_joyful_rust", 316, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        3,
        "The governor asks who told them they could build. He writes to King Darius to find out.",
        "hills_dusk",
        [
          ["man_blue", 62, 112, { talks: true }],
          ["temple_half_built", 180, 150, { loop: "" }],
          ["elder_red", 292, 112, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
      [
        5,
        "God is watching over them. So they keep on building while they wait for the king’s answer.",
        "hills_dusk",
        [
          ["man_green", 72, 110, { comes: -1 }],
          ["temple_half_built", 180, 150, { loop: "" }],
          ["stones_bare", 258, 56, { y: 194, loop: "" }],
          ["young_man_joyful_rust", 308, 106, { ...LEFT, bows: true, start: 3 }],
        ],
        { light: 180 },
      ],
    ],
  ],
  "EZR.6": [
    "The temple is finished",
    [
      [
        1,
        "King Darius has his helpers look for an old scroll. It says that King Cyrus told God’s people to build the temple.",
        "palace_throne",
        [
          ["king_red", 116, 122, { talks: true }],
          ["scroll_on_reading_stand", 176, 62, { y: 194, loop: "" }],
          ["youth_rust", 244, 100, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        6,
        "So the king says to let them work. He even pays for it!",
        "hills_dusk",
        [
          ["man_green", 92, 110, { bows: true }],
          ["temple_half_built", 172, 150, { loop: "" }],
          ["man_blue", 262, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        14,
        "The new temple is finished, and it is given to God!",
        "temple_courtyard",
        [
          ["elder_red", 126, 114, { talks: true }],
          ["man_green", 234, 110, { ...LEFT, bows: true }],
        ],
        { light: 180 },
      ],
      [
        16,
        "Everyone is glad. They keep the Passover, for the LORD has filled them with joy.",
        "temple_courtyard",
        [
          ["young_man_joyful_rust", 74, 110, { hops: true }],
          ["elder_red", 146, 108],
          ["girl_joyful", 218, 86, { hops: true, start: 2 }],
          ["young_woman_joyful_gold", 296, 112, { hops: true, start: 3 }],
        ],
      ],
    ],
  ],
  "EZR.7": [
    "Ezra the teacher",
    [
      [
        6,
        "Ezra lives in Babylon. He is a teacher who knows God’s law very well.",
        "home_room",
        [
          ["elder_red", 156, 120, { comes: -1 }],
          ["scroll_on_reading_stand", 222, 62, { y: 194, loop: "" }],
        ],
      ],
      [
        10,
        "He has made up his mind to study God’s law, to live by it and to teach it.",
        "home_night",
        [
          ["elder_red", 156, 118, { bows: true }],
          ["scroll_on_reading_stand", 222, 62, { y: 194, loop: "" }],
        ],
        { light: 170 },
      ],
      [
        11,
        "King Artaxerxes gives Ezra a letter. Anyone who wants to may go with him to Jerusalem, and the king sends silver and gold.",
        "persian_palace_room",
        [
          ["king_red_arm_out", 118, 120, { talks: true }],
          ["scroll_on_reading_stand", 180, 62, { y: 194, loop: "" }],
          ["elder_red", 240, 114, { ...LEFT, bows: true, start: 5 }],
        ],
      ],
      [
        27,
        "Ezra praises God for helping him. Now he is brave, and he gathers people to go home with him.",
        "desert_road_dawn",
        [
          ["elder_red", 104, 118, { talks: true }],
          ["man_blue", 202, 108, { ...LEFT, comes: 1 }],
          ["young_woman_joyful_gold", 266, 106, { ...LEFT, comes: 1 }],
          ["boy_standing", 316, 84, { ...LEFT, comes: 1 }],
        ],
        { light: 104 },
      ],
    ],
  ],
  "EZR.8": [
    "A long and safe trip",
    [
      [
        15,
        "Ezra gathers the families by a river. They are going home to Jerusalem.",
        "nile_bank",
        [
          ["elder_red", 92, 116, { talks: true }],
          ["man_green", 184, 108, { ...LEFT, comes: 1 }],
          ["young_woman_standing_gold", 248, 106, { ...LEFT, comes: 1 }],
          ["girl_standing", 306, 82, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        21,
        "They stop eating for a time and ask God for a safe trip.",
        "hills_dusk",
        [
          ["elder_red", 180, 118, { bows: true }],
          ["young_man_kneeling_rust", 86, 98, { bows: true, start: 2 }],
          ["paul_praying", 276, 100, { ...LEFT, bows: true, start: 3 }],
        ],
        { light: 180 },
      ],
      [
        22,
        "Ezra does not ask the king for soldiers. He had told him that God takes care of everyone who looks to Him.",
        "wilderness_desert_road",
        [
          ["elder_red", 82, 114, { comes: -1 }],
          ["man_green", 154, 108, { comes: -1 }],
          ["camel_saddled", 238, 100, { comes: -1 }],
          ["girl_standing", 314, 84, LEFT],
        ],
      ],
      [
        31,
        "God keeps them safe from enemies all the way to Jerusalem.",
        "ancient_fortress_gate",
        [
          ["elder_red", 118, 116, { comes: -1 }],
          ["man_green", 190, 108, { comes: -1 }],
          ["young_woman_joyful_gold", 256, 106, { ...LEFT, hops: true }],
          ["girl_joyful", 312, 82, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        33,
        "They bring all the silver and gold to God’s house, and nothing is missing. Then they thank God with gifts.",
        "temple_courtyard",
        [
          ["elder_red", 92, 116, { talks: true }],
          ["gold_bowls", 166, 62, { y: 194, loop: "" }],
          ["zechariah_priest_neutral", 240, 114, { ...LEFT, bows: true, start: 4 }],
          ["man_green", 308, 108, { ...LEFT, comes: 1 }],
        ],
        { light: 180 },
      ],
    ],
  ],
  "NEH.1": [
    "Nehemiah cries for Jerusalem and prays",
    [
      [
        1,
        "Nehemiah works for the king of Persia, far from home. His brother comes from Jerusalem to see him.",
        "persian_palace_room",
        [
          ["man_green", 120, 118],
          ["man_blue", 234, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        3,
        "The news is sad. The walls of Jerusalem are broken down, and the gates are burned. Nehemiah sits down and cries.",
        "palace_night",
        [
          ["man_green_sad", 126, 122, cries],
          ["man_blue_sad", 242, 110, LEFT],
        ],
      ],
      [
        5,
        "For days he does not eat, and he prays. He asks God to forgive His people, and to help him when he talks to the king.",
        "palace_night",
        [["man_green_sad", 180, 122, { bows: true }]],
        { light: 180 },
      ],
    ],
  ],
  "NEH.4": [
    "Building with a guard",
    [
      [
        1,
        "Sanballat hears that the wall is being built again. He is very angry, and he makes fun of the builders.",
        "hill_country_olive_fig_trees",
        [
          ["man_blue_angry", 96, 114, { mood: "blush", talks: true }],
          ["elder_red", 170, 112, { ...LEFT, talks: true, start: 4 }],
          ["youth_rust", 262, 92, { y: 186, bows: true }],
          ["man_green", 324, 104, { ...LEFT, y: 188 }],
        ],
        { behind: wall("broken") },
      ],
      [
        4,
        "Nehemiah prays. The people keep on working hard, and soon the wall is half as high as it should be.",
        { seconds: BUILDS, parts: halfAsHigh() },
      ],
      [
        7,
        "Their enemies plan to come and fight. So the people pray to God, and they put guards on watch day and night.",
        "hills_night",
        [
          ["young_man_kneeling_rust", 74, 100],
          ["man_green", 154, 114],
          ["soldier_standing", 250, 108],
          ["soldier_standing", 316, 108, LEFT],
        ],
        { behind: wall("half", true), light: 154 },
      ],
      [
        14,
        "Nehemiah tells everyone not to be afraid, but to remember the Lord, who is great.",
        "hill_country_olive_fig_trees",
        [
          ["man_green", 84, 116, { talks: true }],
          ["young_man_standing", 186, 108, { ...LEFT, comes: 1 }],
          ["young_woman_standing_rust", 248, 106, { ...LEFT, comes: 1 }],
          ["boy_standing", 304, 84, { ...LEFT, comes: 1 }],
        ],
        { behind: wall("half") },
      ],
      [
        16,
        "Half of the workers build, and half of them stand guard.",
        { seconds: BUILDS, parts: buildAndGuard() },
      ],
      [
        20,
        "When they hear the horn, they are to run to that place. Nehemiah says that God will fight for them.",
        "hills_dusk",
        [
          ["man_green", 110, 120, { talks: true }],
          ["man_blue", 230, 108, { ...LEFT, comes: 1, start: 3 }],
          ["youth_rust", 292, 94, { ...LEFT, comes: 1, start: 3 }],
        ],
        { behind: wall("half"), light: 110 },
      ],
      [
        21,
        "They work from the first light of dawn until the stars come out.",
        "hills_night",
        [
          ["stars", 180, 34],
          ["youth_rust", 84, 98, { bows: true }],
          ["man_blue", 214, 106, { bows: true, start: 3 }],
          ["man_green", 292, 112, LEFT],
        ],
        { behind: wall("half", true) },
      ],
    ],
  ],
  "NEH.5": [
    "Nehemiah helps the poor",
    [
      [
        1,
        "Some families are so poor that they have to sell their fields and houses to buy food.",
        "ancient_city_street",
        [
          ["young_woman_crying_rust", 110, 108, { ...cries, talks: true }],
          ["boy_standing", 172, 82],
          ["man_blue_sad", 256, 108, { ...LEFT, bows: true }],
        ],
      ],
      [
        6,
        "Nehemiah is angry when he hears about it. He thinks it over, and then he speaks to the rich people.",
        "ancient_city_street",
        [["man_green_sad", 180, 120, { mood: "blush" }]],
      ],
      [
        9,
        "He tells them that this is not right, and to give it all back. They say that they will.",
        "ancient_city_street",
        [
          ["man_green", 106, 118, { talks: true }],
          ["man_blue", 210, 110, { ...LEFT, bows: true, start: 5 }],
          ["young_man_standing_gold", 280, 108, LEFT],
        ],
      ],
      [
        14,
        "Nehemiah is the governor, but he does not take the extra food. He shares his own table with many people.",
        "home_room",
        [
          ["man_green", 76, 112],
          ["old_woman_standing", 160, 104],
          ["youth_rust", 230, 94, { ...LEFT, comes: 1 }],
          ["girl_joyful", 296, 86, { ...LEFT, hops: true }],
        ],
        { front: table(184, 198, 230) },
      ],
    ],
  ],
  "NEH.6": [
    "The wall is finished",
    [
      [
        2,
        "Sanballat wants the work to stop. He sends Nehemiah a message to come and meet him, but he is planning to hurt him.",
        "hill_country_olive_fig_trees",
        [
          ["man_green", 92, 114],
          ["youth_rust", 196, 96, { ...LEFT, comes: 1 }],
        ],
        { behind: wall("half") },
      ],
      [
        3,
        "Nehemiah will not go. He is doing a great work, he says, and he cannot come down. Four times they ask, and four times he says no.",
        "hill_country_olive_fig_trees",
        [
          ["man_green", 92, 116, { talks: true }],
          ["youth_rust", 196, 96, { ...LEFT, goes: 1, start: 5 }],
        ],
        { behind: wall("half") },
      ],
      [
        9,
        "They try to scare the builders. Nehemiah prays and asks God to make his hands strong.",
        "hills_dusk",
        [["man_green_sad", 180, 116, { bows: true }]],
        { behind: wall("half"), light: 180 },
      ],
      [15, "In fifty-two days, the wall is finished!", { seconds: FINISHED, parts: wallIsFinished() }],
      [
        16,
        "Even their enemies can see that God helped them do it.",
        "hill_country_olive_fig_trees",
        [
          ["man_blue_sad", 58, 104],
          ["elder_red_sad", 116, 106],
          ["man_green", 226, 114, { ...LEFT, bows: true }],
          ["young_woman_joyful_gold", 286, 104, { ...LEFT, hops: true }],
          ["boy_standing", 332, 82, LEFT],
        ],
        { behind: wall("whole"), light: 240 },
      ],
    ],
  ],
  "NEH.8": [
    "Ezra reads God’s Law, and the people are glad",
    [
      [
        1,
        "Ezra reads God’s Law out loud from early morning until noon. Men, women and children stand and listen.",
        "ezra_reads_law",
        [],
      ],
      [
        5,
        "Ezra opens the scroll, and all the people stand up. They lift their hands and say, Amen! Then they bow down to worship.",
        "ancient_city_street",
        [
          ["scroll_on_reading_stand", 62, 64, { y: 186, loop: "" }],
          ["elder_red", 106, 116, { talks: true }],
          ["young_man_kneeling_rust", 196, 100, { ...LEFT, bows: true }],
          ["paul_praying", 262, 100, { ...LEFT, bows: true, start: 2 }],
          ["young_man_kneeling_rust", 322, 96, { ...LEFT, bows: true, start: 3 }],
        ],
        { light: 106 },
      ],
      [
        7,
        "Helpers walk among the people and explain the words, so that everyone can understand.",
        "ancient_city_street",
        [
          ["youth_rust", 84, 98, { talks: true }],
          ["young_woman_standing_rust", 154, 106, LEFT],
          ["boy_standing", 206, 80, LEFT],
          ["elder_red", 268, 110, { talks: true, start: 4 }],
          ["man_blue", 330, 104, { ...LEFT, bows: true }],
        ],
      ],
      [
        9,
        "The people cry when they hear God’s words. Nehemiah and Ezra tell them not to be sad, for the joy of the LORD makes them strong.",
        "ancient_city_street",
        [
          ["man_green", 68, 114, { talks: true }],
          ["elder_red", 136, 112, { talks: true, start: 4 }],
          ["young_woman_crying_plum", 228, 106, { ...criesLeft, bows: true }],
          ["youth_rust_sad", 294, 94, criesLeft],
        ],
      ],
      [
        12,
        "They go home to eat and drink, and to share with people who have nothing.",
        "flat_roof_home",
        [
          ["young_woman_joyful_gold", 176, 106, { comes: -1 }],
          ["bread_basket", 224, 48, { y: 194, loop: "" }],
          ["old_woman_standing", 276, 106, { ...LEFT, bows: true, start: 4 }],
          ["girl_joyful", 326, 82, { ...LEFT, hops: true }],
        ],
      ],
      [
        14,
        "They make little huts out of branches and live in them for seven days, to remember how God cared for them. Everyone is very happy.",
        "hill_country_olive_fig_trees",
        [
          ["old_man_joyful", 68, 108],
          ["branch_booth", 186, 124, { y: 184, loop: "" }],
          ["girl_joyful", 156, 84, { y: 196, hops: true }],
          ["boy_standing", 214, 82, { y: 196, flip: true, hops: true, start: 2 }],
          ["young_woman_joyful_blue", 294, 108, { ...LEFT, hops: true, start: 3 }],
        ],
      ],
    ],
  ],
  "NEH.9": [
    "The people say they are sorry",
    [
      [
        1,
        "The people come together. They do not eat, and they wear rough clothes to show that they are sorry.",
        "ancient_city_street",
        [
          ["man_green_sad", 96, 108, { bows: true }],
          ["young_woman_standing_plum", 166, 106],
          ["elder_red_sad", 240, 110, { ...LEFT, bows: true }],
          ["youth_rust_sad", 306, 94, LEFT],
        ],
      ],
      [
        3,
        "They stand and listen to God’s law for a long time. Then they tell God what they did wrong, and worship Him.",
        "ancient_city_street",
        [
          ["elder_red", 90, 114, { talks: true }],
          ["young_man_kneeling_rust", 176, 100],
          ["young_woman_standing_plum", 252, 106, LEFT],
          ["man_green_sad", 316, 104, criesLeft],
        ],
      ],
      [
        6,
        "They praise God, who made the heavens, the earth and the seas.",
        "hills_night",
        [
          ["stars", 180, 60],
          ["elder_red", 180, 118],
        ],
        { light: 180 },
      ],
      [
        9,
        "They remember how He opened the sea, led their families with cloud and fire, and gave them bread and water.",
        "manna_morning",
        [],
      ],
      [
        17,
        "God is ready to forgive, and slow to get angry. He never left them, even when they turned away.",
        "desert_night",
        [
          ["moses_staff_solemn", 100, 112],
          ["man_green", 48, 98],
          ["youth_rust", 150, 92],
        ],
        { fire: true },
      ],
      [
        38,
        "They write down a promise to follow God, and the leaders sign it.",
        "stone_hall",
        [
          ["elder_red", 100, 116],
          ["scroll_on_reading_stand", 172, 62, { y: 194, loop: "" }],
          ["man_blue", 242, 108, { ...LEFT, talks: true }],
          ["man_green", 306, 108, LEFT],
        ],
      ],
    ],
  ],
  "NEH.12": [
    "A happy day on the wall",
    [
      [
        27,
        "The wall of Jerusalem is finished. Singers and players come from all around to celebrate.",
        "ancient_fortress_gate",
        [
          ["man_green", 92, 112],
          ["young_woman_joyful_blue", 168, 108, { talks: true }],
          ["harp", 222, 50, { y: 192, loop: "" }],
          ["young_man_joyful_rust", 288, 108, { ...LEFT, hops: true }],
        ],
      ],
      [
        31,
        "Two big choirs walk along the top of the wall, singing thanks.",
        "hill_country_olive_fig_trees",
        [
          ["young_woman_joyful_blue", 76, 98, { y: 126, talks: true }],
          ["man_green", 142, 84, { y: 118, talks: true }],
          ["young_man_joyful_rust", 214, 84, { y: 118, talks: true }],
          ["harp", 262, 40, { y: 118, loop: "" }],
          ["man_blue", 304, 84, { y: 118, talks: true }],
        ],
        { behind: wall("whole", false, 84) },
      ],
      [
        43,
        "God gives them great joy. The women and children are happy too, and the sound is heard far away.",
        "temple_courtyard",
        [
          ["old_man_joyful", 66, 108, { hops: true }],
          ["young_woman_joyful_gold", 138, 108, { hops: true }],
          ["girl_joyful", 200, 84, { hops: true }],
          ["boy_standing", 250, 82, { ...LEFT, hops: true }],
          ["young_woman_joyful_plum", 310, 108, LEFT],
        ],
        { light: 180 },
      ],
    ],
  ],
  "EST.1": [
    "The king of Persia gives a great feast, and Queen Vashti says no",
    [
      [
        1,
        "King Xerxes shows off his riches for one hundred and eighty days. Then he gives a big feast in the palace garden.",
        "palace_throne",
        [
          ["king_red", 120, 126],
          ["man_blue", 226, 106, LEFT],
          ["elder_red", 296, 110, LEFT],
        ],
      ],
      [
        10,
        "The king wants everyone to see how beautiful Queen Vashti is. He sends for her, but she will not come.",
        vashtiIsSentFor,
      ],
      [
        12,
        "The king is very angry. His helpers say that someone else should be queen.",
        "palace_throne",
        [
          ["king_red_angry", 126, 126, { mood: "blush" }],
          ["elder_red", 236, 110, LEFT],
        ],
      ],
    ],
  ],
  "EST.2": [
    "Esther becomes queen, and Mordecai saves the king",
    [
      [
        1,
        "The king is looking for a new queen. Young women come to the palace from all over his kingdom.",
        "persian_palace_room",
        [
          ["young_woman_standing_blue", 70, 108],
          ["young_woman_standing_gold", 140, 108],
          ["young_woman_standing_plum", 210, 108],
          ["king_red", 306, 116, LEFT],
        ],
      ],
      [
        7,
        "One of them is Esther. Her mother and father have died, and her cousin Mordecai has raised her as his own daughter.",
        "flat_roof_home",
        [
          ["man_green", 180, 116],
          ["young_woman_standing_plum", 270, 114, LEFT],
        ],
      ],
      [
        10,
        "Mordecai tells Esther not to say that she is Jewish. Every day he walks by the palace to see how she is.",
        mordecaiWalksBy,
      ],
      [
        17,
        "The king loves Esther more than all the others. He puts a crown on her head and makes her queen.",
        estherIsCrowned,
      ],
      [
        21,
        "Mordecai hears two men planning to kill the king. He tells Esther, and she tells the king. The king is saved!",
        "persian_palace_room",
        [
          ["man_green", 72, 112],
          ["esther_worried", 164, 114],
          ["king_red", 276, 120, LEFT],
        ],
      ],
    ],
  ],
  "EST.3": [
    "Haman makes a cruel plan",
    [
      [
        1,
        "The king makes a man named Haman very important. Everyone at the gate has to bow to him.",
        "ancient_fortress_gate",
        [
          ["man_blue", 104, 118],
          ["young_man_kneeling_rust", 206, 98, LEFT],
          ["paul_praying", 282, 100, LEFT],
        ],
      ],
      [
        2,
        "Mordecai will not bow down. Haman is furious.",
        "ancient_fortress_gate",
        [
          ["man_blue_angry", 122, 118, { mood: "blush" }],
          ["man_green", 240, 116, LEFT],
        ],
      ],
      [
        6,
        "Mordecai is Jewish, so Haman makes a cruel plan to destroy all the Jewish people. The king lets him do it.",
        "palace_throne",
        [
          ["king_red", 112, 122],
          ["man_blue_angry", 232, 114, LEFT],
        ],
      ],
      [
        13,
        "Riders take the terrible letters all over the kingdom, and the people of the city are upset.",
        ridersCarryLetters,
      ],
    ],
  ],
  "EST.4": [
    "Mordecai asks Queen Esther to help her people",
    [
      [
        1,
        "Mordecai hears about the plan. He tears his clothes, puts on rough cloth and cries out loud in the city.",
        "ancient_city_street",
        [["man_green_sad", 180, 122, cries]],
      ],
      [
        4,
        "Esther is very worried. She sends a helper to find out what is wrong.",
        "persian_palace_room",
        [
          ["esther_worried", 128, 118],
          ["servant_male_jug", 242, 108, LEFT],
        ],
      ],
      [
        8,
        "Mordecai asks Esther to go to the king. But nobody may go to him without being called. She could die!",
        "persian_palace_room",
        [
          ["servant_male_jug", 110, 108],
          ["esther_frightened", 228, 118, LEFT],
        ],
      ],
      [
        14,
        "Mordecai says that perhaps she became queen for a time like this.",
        "ancient_fortress_gate",
        [
          ["man_green", 138, 120],
          ["servant_male_jug", 240, 108, LEFT],
        ],
      ],
      [
        15,
        "Esther asks all her people to go without food for three days. Then she will go to the king, even if it costs her life.",
        "persian_palace_room",
        [["esther_resolute", 180, 122]],
        { light: 180 },
      ],
    ],
  ],
  "EST.5": [
    "Esther goes to the king, and he welcomes her",
    [
      [
        1,
        "Esther puts on her royal robes and stands where the king can see her. She has not been called.",
        estherGoesIn,
      ],
      [
        2,
        "The king is glad to see her! He holds out his gold scepter, and she comes near and touches it.",
        scepterHeldOut,
      ],
      [
        3,
        "He asks what she would like. Esther invites the king and Haman to a dinner, and then to another one the next day.",
        "persian_palace_room",
        [
          ["esther", 80, 114],
          ["king_red", 184, 116, LEFT],
          ["man_blue", 272, 110, LEFT],
        ],
        { front: table(190, 198, 220) },
      ],
      [
        9,
        "Haman goes home happy, until he sees Mordecai, who will not stand up for him. He is so angry that he plans to have him killed.",
        "ancient_fortress_gate",
        [
          ["man_blue_angry", 122, 118, { mood: "blush" }],
          ["man_green", 244, 116, LEFT],
        ],
      ],
    ],
  ],
  "EST.6": [
    "The king cannot sleep, and Mordecai is honored",
    [
      [
        1,
        "That night the king cannot sleep, so someone reads to him. He hears that Mordecai once saved his life.",
        "palace_night",
        [
          ["king_red", 122, 120],
          ["youth_rust", 232, 100, LEFT],
        ],
      ],
      [
        4,
        "Haman comes in. The king asks what to do for a man he wants to honor. Haman thinks the king means him!",
        "palace_throne",
        [
          ["king_red", 116, 122],
          ["man_blue", 236, 114, LEFT],
        ],
      ],
      [
        10,
        "But it is for Mordecai! Now he rides the king’s own horse, and Haman has to lead him through the city.",
        mordecaiRides,
      ],
      [12, "Mordecai goes back to the king’s gate. Haman hurries home, very upset.", hamanHurriesHome],
    ],
  ],
  "EST.7": [
    "Esther tells the king the truth",
    [
      [
        1,
        "At the second dinner, the king asks Esther once more what she would like.",
        "persian_palace_room",
        [
          ["king_red", 92, 118],
          ["esther", 186, 114, LEFT],
          ["man_blue", 278, 110, LEFT],
        ],
        { front: table(190, 198, 220) },
      ],
      [
        3,
        "Esther asks the king to save her life, and the lives of her people. Someone is planning to destroy them all.",
        "persian_palace_room",
        [
          ["esther_nervous", 126, 118],
          ["king_red", 238, 120, { flip: true, becomes: "king_red_sad" }],
        ],
      ],
      [
        5,
        "The king asks who would dare to do that. Esther points to Haman, and Haman is terrified.",
        "persian_palace_room",
        [
          ["esther_resolute", 68, 114],
          ["king_red_angry", 170, 120, { mood: "blush" }],
          ["man_blue_sad", 284, 112, { flip: true, mood: "pale" }],
        ],
      ],
      [
        9,
        "Haman is punished, and he can never hurt Mordecai or his people.",
        "palace_throne",
        [
          ["king_red", 122, 122],
          ["esther_relieved", 234, 116, LEFT],
        ],
      ],
    ],
  ],
  "EST.8": [
    "Esther’s people are saved",
    [
      [
        1,
        "The king gives Mordecai the ring that he took back from Haman. Now Mordecai will help the king.",
        "palace_throne",
        [
          ["king_red", 102, 122],
          ["man_green", 212, 114, LEFT],
          ["esther_relieved", 300, 112, LEFT],
        ],
      ],
      [
        3,
        "But Haman’s letters are still out there. Esther falls at the king’s feet and cries. She asks him to stop the cruel plan.",
        "persian_palace_room",
        [
          ["king_red", 114, 122],
          ["esther_crying", 228, 118, LEFT],
        ],
      ],
      [
        9,
        "The king lets them write new letters, so that the Jewish people may protect themselves. Riders hurry off on fast horses!",
        goodNewsRides,
      ],
      [15, "Mordecai comes out in royal robes, and the whole city shouts for joy.", mordecaiComesOut],
    ],
  ],
  "EST.9": [
    "Sadness turns to joy",
    [
      [
        1,
        "The day comes when enemies planned to hurt God’s people. But everything is turned around, and God’s people win.",
        "ancient_city_street",
        [
          ["mordecai_royal", 110, 118],
          ["young_man_joyful_rust", 216, 108, LEFT],
          ["young_man_standing", 280, 108, LEFT],
        ],
      ],
      [17, "The next day they rest. It is a day of feasting and joy!", feastOfJoy(CLOTH)],
      [
        20,
        "Mordecai writes letters to God’s people near and far. They will keep these days every year, share food and give gifts to the poor.",
        "persian_palace_room",
        [
          ["mordecai_royal", 154, 122],
          ["scroll_on_reading_stand", 226, 62, { y: 194, loop: "" }],
        ],
      ],
      [
        29,
        "Queen Esther writes too. The days are called Purim, so no one will ever forget.",
        "persian_palace_room",
        [
          ["esther_relieved", 124, 120],
          ["scroll_on_reading_stand", 184, 62, { y: 194, loop: "" }],
          ["mordecai_royal", 244, 118, LEFT],
        ],
      ],
    ],
  ],
  "PSA.104": [
    "God cares for all He made",
    [
      [
        1,
        "How great God is! He spreads out the sky like a tent, and light is like a robe around Him.",
        "creation_day1_light",
        [],
        { hush: true },
      ],
      [
        10,
        "He makes springs flow in the valleys, so that the wild donkeys can drink.",
        "rocky_spring_oasis",
        [
          ["donkey_foal", 120, 92, { comes: -1 }],
          ["goat", 206, 72, { comes: -1 }],
        ],
      ],
      [
        16,
        "He gives the birds tall trees for their nests, and the high hills for the wild goats.",
        birdsAndGoats,
      ],
      [
        19,
        "He made the moon and the sun. At night, the young lions look to God for food.",
        "hills_night",
        [
          ["full_moon", 280, 60],
          ["lion_calm", 160, 116],
        ],
      ],
      [
        24,
        "The sea is big and wide, and full of living things, large and small.",
        "creation_day5_fish_birds",
        [],
      ],
      [
        33,
        "I will sing to the LORD as long as I live!",
        "hills_dusk",
        [
          ["david_king_joyful", 150, 120, { talks: true }],
          ["harp", 222, 62, { y: 190, loop: "" }],
        ],
        { light: 160 },
      ],
    ],
  ],
  "PSA.136": [
    "His love lasts forever",
    [
      [
        1,
        "Give thanks to the LORD, for He is good. His love lasts forever!",
        "hill_country_olive_fig_trees",
        [
          ["young_woman_joyful_blue", 92, 110, { hops: true }],
          ["david_king_joyful", 180, 118, { talks: true }],
          ["young_man_joyful_rust", 268, 108, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        4,
        "Only God does such great wonders. His love lasts forever!",
        "hills_night",
        [
          ["stars", 180, 60],
          ["boy_standing", 150, 86, { hops: true }],
          ["girl_joyful", 210, 84, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        5,
        "He made the heavens and the earth, the sun for the day and the moon and stars for the night. His love lasts forever!",
        "creation_day4_lights",
        [],
      ],
      [
        10,
        "He brought His people out of Egypt with a strong hand. His love lasts forever!",
        "desert_road_dawn",
        [
          ["moses_staff_raised", 236, 120, { comes: -1 }],
          ["man_green", 160, 108, { comes: -1 }],
          ["young_woman_standing_gold", 102, 106, { comes: -1 }],
          ["boy_standing", 50, 82, { comes: -1 }],
        ],
      ],
      [
        13,
        "He split the Red Sea in two, and His people walked through. His love lasts forever!",
        "red_sea_entry",
        [
          ["moses_staff_raised", 112, 112, { comes: -1 }],
          ["man_green", 192, 100, { comes: -1 }],
          ["girl_joyful", 246, 80, { comes: -1 }],
        ],
      ],
      [
        16,
        "He led them through the desert, and gave them a land of their own. His love lasts forever!",
        "moses_promised_land",
        [],
      ],
      [
        23,
        "He remembered us when we were weak, and He saved us from our enemies. His love lasts forever!",
        "hills_dusk",
        [
          ["elder_red", 92, 112, { bows: true }],
          ["young_woman_standing_blue", 178, 108, { bows: true, start: 2 }],
          ["man_green", 262, 108, { ...LEFT, bows: true, start: 3 }],
        ],
        { light: 180 },
      ],
      [
        25,
        "He gives food to every living thing. His love lasts forever!",
        "green_pasture",
        [
          ["wheat_clump", 58, 92, { y: 194, loop: "sway" }],
          ["cow", 146, 92],
          ["lamb", 220, 56, { y: 194 }],
          ["girl_joyful", 288, 86, { ...LEFT, hops: true }],
        ],
      ],
      [
        26,
        "Give thanks to the God of heaven! His love lasts forever!",
        "hill_country_olive_fig_trees",
        [
          ["old_man_joyful", 70, 108, { hops: true }],
          ["young_woman_joyful_plum", 134, 108],
          ["girl_joyful", 190, 84, { hops: true, start: 1 }],
          ["young_man_joyful_rust", 246, 108, { ...LEFT, hops: true, start: 2 }],
          ["young_woman_joyful_gold", 308, 108, { ...LEFT, hops: true, start: 3 }],
        ],
      ],
    ],
  ],
  // The prophets
  "JER.1": [
    "God calls young Jeremiah",
    [
      [
        4,
        "God tells Jeremiah that He knew him before he was born, and chose him to speak for Him.",
        "hills_dusk",
        [["youth_rust", 180, 118, { comes: -1 }]],
        { light: 180 },
      ],
      [
        6,
        "Jeremiah says that he does not know how to speak. He is too young!",
        "hill_country_olive_fig_trees",
        [["youth_rust_sad", 180, 116, { shakes: true }]],
      ],
      [
        7,
        "God tells him not to say that. He should not be afraid, for God will be with him.",
        "hill_country_olive_fig_trees",
        [["youth_rust", 180, 116]],
        { light: 180 },
      ],
      [
        9,
        "God puts His words in Jeremiah’s mouth.",
        "hills_dusk",
        [["youth_rust", 180, 118, { talks: true }]],
        { light: 180 },
      ],
      [
        17,
        "He will make Jeremiah strong, like a city with a wall. People will fight against him, but they will not win.",
        "ancient_fortress_gate",
        [["youth_rust", 180, 118, { hops: true }]],
      ],
    ],
  ],
  "JER.29": [
    "A letter to people far from home",
    [
      [
        1,
        "Jeremiah writes a letter to the people who were taken away to Babylon.",
        "home_room",
        [
          ["joshua", 130, 118, { talks: true }],
          ["scroll_on_reading_stand", 192, 62, { y: 194, loop: "" }],
          ["youth_rust", 254, 98, LEFT],
        ],
      ],
      [3, "Two men carry the letter all the way to Babylon.", letterCarried],
      [
        5,
        "He tells them to build houses, plant gardens and have families there.",
        "flat_roof_home",
        [
          ["man_green", 130, 110],
          ["young_woman_joyful_gold", 206, 106, LEFT],
          ["vegetable_basket", 262, 58, { y: 194, loop: "" }],
          ["girl_joyful", 316, 82, { ...LEFT, hops: true }],
        ],
      ],
      [
        7,
        "They should pray for the city where they live, and do good there.",
        "home_night",
        [
          ["young_man_kneeling_rust", 136, 100, { bows: true }],
          ["old_woman_standing", 230, 106, LEFT],
        ],
        { light: 136 },
      ],
      [
        8,
        "He tells them not to believe people who say things that God never told them.",
        "ancient_city_street",
        [
          ["man_blue_angry", 96, 108, { talks: true }],
          ["young_woman_worried_rust", 202, 108, { ...LEFT, shakes: true }],
          ["man_green_sad", 270, 108, LEFT],
        ],
      ],
      [
        10,
        "After seventy years, God will keep His promise and bring them home.",
        "desert_road_dawn",
        [
          ["elder_red", 250, 110, { talks: true }],
          ["young_woman_joyful_gold", 188, 106],
          ["girl_joyful", 134, 82, { hops: true }],
          ["camel_saddled", 58, 104],
        ],
      ],
      [
        11,
        "God knows the plans He has for them. They are good plans, to give them a future and a hope.",
        "home_room",
        [
          ["old_man_joyful", 108, 110, { talks: true }],
          ["boy_standing", 180, 84, { ...LEFT, hops: true }],
          ["young_woman_joyful_gold", 244, 108, LEFT],
        ],
        { light: 180 },
      ],
      [
        12,
        "When they pray to Him, He will listen to them.",
        "home_night",
        [
          ["young_man_kneeling_rust", 126, 100, { bows: true }],
          ["daniel_kneeling_prayer", 232, 104, LEFT],
        ],
        { light: 180 },
      ],
      [
        13,
        "When they look for God with all their heart, they will find Him.",
        "hills_dusk",
        [["young_man_kneeling_rust", 180, 116, { bows: true }]],
        { light: 180 },
      ],
      [
        14,
        "God will gather them from all the places where they were sent, and bring them back home.",
        "hill_country_olive_fig_trees",
        [
          ["man_green", 82, 108, { comes: -1 }],
          ["old_woman_standing", 144, 104],
          ["young_woman_joyful_blue", 206, 106, LEFT],
          ["girl_joyful", 260, 82, { ...LEFT, hops: true }],
          ["elder_red", 316, 110, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  ],
  "JER.36": [
    "The king burns Jeremiah’s scroll, and he writes it again",
    [
      [
        1,
        "God tells Jeremiah to write down all His words. Jeremiah says them out loud, and Baruch writes them on a scroll.",
        "home_room",
        [
          ["joshua", 118, 118, { talks: true }],
          ["young_man_standing_gold", 234, 106, LEFT],
          ["scroll_on_reading_stand", 180, 62, { y: 194, loop: "" }],
        ],
      ],
      [
        8,
        "Baruch reads the scroll in God’s temple, so that everyone can hear and turn back to God.",
        "temple_courtyard",
        [
          ["young_man_standing_gold", 112, 106, { talks: true }],
          ["man_blue", 214, 108, { ...LEFT, comes: 1 }],
          ["young_woman_standing_rust", 272, 104, { ...LEFT, comes: 1 }],
          ["man_green", 328, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        21,
        "The king sits by his fire. He cuts up the scroll and burns it, piece by piece. He is not afraid at all.",
        "stone_hall",
        [
          ["king_red_angry", 110, 122, { mood: "blush" }],
          ["campfire", 180, 62, { y: 194, loop: "flicker" }],
          ["scroll_open", 180, 30, { y: 178, loop: "", shade: false }],
          ["young_man_troubled_blue", 286, 106, { shakes: true }],
        ],
      ],
      [
        27,
        "But nobody can destroy God’s words. Jeremiah and Baruch write them all again, and add even more.",
        "home_night",
        [
          ["joshua", 118, 118, { talks: true }],
          ["young_man_standing_gold", 234, 106, LEFT],
          ["scroll_on_reading_stand", 180, 62, { y: 194, loop: "" }],
          ["lamp_on_table", 306, 56, { y: 194, loop: "" }],
        ],
        { light: 180 },
      ],
    ],
  ],
  "JER.38": [
    "Ebed-melech pulls Jeremiah out of the well",
    [
      [
        1,
        "Some leaders do not like what Jeremiah says. They let him down into a deep well with no water in it, only mud.",
        "ancient_city_street",
        [
          ["cistern", 176, 104, { loop: "" }],
          ["joshua_sad", 176, 88, { y: 150, shade: false }],
          ["reuben", 82, 108, { talks: true }],
          ["levi", 278, 110, LEFT],
        ],
      ],
      [
        7,
        "A man from Cush named Ebed-melech tells the king that this is wrong. So the king sends him with men to get Jeremiah out.",
        "ancient_fortress_gate",
        [
          ["ethiopian_eunuch", 118, 116, { comes: -1, talks: true }],
          ["king_red", 232, 120, LEFT],
        ],
      ],
      [
        11,
        "He lets down ropes, with soft old rags to put under Jeremiah’s arms so that the ropes will not hurt him.",
        "ancient_city_street",
        [
          ["cistern", 176, 104, { loop: "" }],
          ["joshua_sad", 176, 88, { y: 150, shade: false }],
          ["ethiopian_eunuch", 276, 114, { ...LEFT, comes: 1 }],
          ["man_green", 86, 106, { comes: -1 }],
        ],
      ],
      [13, "They pull Jeremiah up, out of the well. He stays in the courtyard of the guard.", pulledUp],
    ],
  ],
  "EZK.34": [
    "God looks for His sheep",
    [
      [
        2,
        "God is not pleased with the leaders of His people. They are like shepherds who feed only themselves.",
        "ancient_city_street",
        [
          ["ezekiel_prophet", 108, 118, { talks: true }],
          ["king_red", 222, 114, { ...LEFT, shakes: true }],
          ["elisha", 292, 108, LEFT],
        ],
      ],
      [
        4,
        "They do not care for the weak sheep, the sick ones, or the ones that are hurt.",
        "hills_dusk",
        [
          ["king_red", 106, 116, { ...LEFT, shakes: true }],
          ["lamb", 214, 54, { y: 194 }],
          ["lamb", 276, 48, { y: 186, flip: true }],
        ],
        { hush: true },
      ],
      [
        5,
        "So the sheep are scattered over the hills, and nobody looks for them.",
        "hills_dusk",
        [
          ["lamb", 82, 48, { y: 180 }],
          ["lamb", 188, 56, { y: 194 }],
          ["lamb", 300, 46, { y: 176, flip: true }],
        ],
        { hush: true },
      ],
      [11, "God says that He Himself will look for His sheep, and bring them home.", sheepComeHome],
      [
        12,
        "He will save them from every place where they were lost on a dark and cloudy day.",
        "hills_night",
        [
          ["lamb", 126, 58, { y: 194 }],
          ["lamb", 222, 52, { y: 184, flip: true }],
        ],
        { light: 180 },
      ],
      [
        14,
        "He will give them good green grass to eat, and a safe place to lie down.",
        "green_pasture",
        [
          ["lamb", 92, 60, { y: 194, comes: -1 }],
          ["grass", 148, 34, { y: 196, loop: "" }],
          ["lamb", 208, 54, { y: 184 }],
          ["lamb", 284, 60, { y: 196, flip: true }],
        ],
      ],
      [
        16,
        "He will find the lost ones, bandage the ones that are hurt, and make the weak ones strong.",
        "green_pasture",
        [
          ["lamb", 180, 72, { y: 192 }],
          ["wildflowers", 78, 78, { y: 194, loop: "sway" }],
        ],
        { light: 180 },
      ],
      [
        18,
        "Some strong sheep push the weak ones and make the water muddy. God sees it, and He will be fair to them all.",
        "rocky_spring_oasis",
        [
          ["lamb", 128, 72, { y: 194, comes: -1 }],
          ["lamb", 226, 48, { y: 192, flip: true }],
        ],
      ],
      [
        23,
        "He promises one good shepherd to care for them all. They are His people, and He is their God.",
        "green_pasture",
        [["ezekiel_prophet", 180, 120, { talks: true }]],
        { light: 180 },
      ],
      [
        25,
        "God promises peace. His sheep will be safe, even when they sleep in the woods.",
        "hills_night",
        [
          ["stars", 180, 60],
          ["lamb", 118, 56, { y: 192 }],
          ["lamb", 184, 60, { y: 196 }],
          ["lamb", 250, 52, { y: 190, flip: true }],
        ],
      ],
      [27, "He will send rain at just the right time, and the trees will be full of fruit.", rainAndFruit],
    ],
  ],
  "EZK.47": [
    "A river that brings life",
    [
      [
        1,
        "In a vision, Ezekiel sees water flowing out from under the door of the temple.",
        "temple_courtyard",
        [["ezekiel_prophet", 110, 116, { comes: -1 }]],
        { light: 180 },
      ],
      [
        3,
        "He walks in the water. It comes up to his ankles, then his knees, then his waist. At last it is too deep to cross!",
        riverDeepens,
      ],
      [
        8,
        "The river flows to the salty sea and makes it fresh. There are many kinds of fish, and people come to catch them.",
        "lake_dawn",
        [
          ["man_blue", 104, 108, { hops: true }],
          ["fish", 178, 30, { y: 118, loop: "float", shade: false }],
          ["fish", 212, 24, { y: 104, loop: "float", shade: false, flip: true, wait: 2 }],
          ["youth_rust", 252, 96, LEFT],
        ],
      ],
      [
        12,
        "Fruit trees grow on both sides. They have fruit every month, and their leaves are for healing.",
        riverTrees,
      ],
    ],
  ],
  "JOB.1": [
    "Job loses everything",
    [
      [
        1,
        "Job is a good man. He honors God and stays away from evil.",
        "hills_dusk",
        [["job", 180, 122, { bows: true }]],
        { light: 180 },
      ],
      [
        2,
        "He has seven sons and three daughters, and many sheep, camels, oxen and donkeys.",
        "green_pasture",
        [
          ["job_neutral", 70, 116],
          ["camel", 160, 98],
          ["ox", 246, 88],
          ["donkey", 318, 84, LEFT],
          ["lamb", 116, 50, { y: 198 }],
        ],
      ],
      [
        6,
        "Satan says that Job only honors God because God gives him good things. God lets Job be tested.",
        "desert_night",
        [["job_neutral", 180, 118]],
        { hush: true },
      ],
      [
        13,
        "One sad day, men come running with bad news. Robbers have taken Job’s animals, and many of his servants are dead.",
        "wilderness_desert_road",
        [
          ["job_neutral", 104, 118],
          ["man_blue_sad", 226, 108, { ...LEFT, comes: 1 }],
          ["youth_rust_sad", 296, 94, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        18,
        "Another man says that a strong wind blew down the house, and all Job’s children have died.",
        "desert_dusk",
        [
          ["job_grieving", 118, 118, { mood: "cry" }],
          ["man_green_sad", 240, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        20,
        "Job is very, very sad. But he bows down and worships God. “Blessed be the name of the LORD,” he says.",
        "hills_dusk",
        [["job_kneeling", 180, 108]],
        { light: 180, hush: true },
      ],
    ],
  ],
  "JOB.2": [
    "Three friends come to sit with Job in his sadness",
    [
      [
        7,
        "Then Job gets very sick, with sores that hurt from his head to his feet. He sits down in the ashes.",
        "desert_dusk",
        [["job_sick_kneeling", 180, 118]],
        { behind: ASHES, hush: true },
      ],
      [
        9,
        "His wife is upset, and she tells him to give up on God. But Job does not say anything wrong about God.",
        "desert_dusk",
        [
          ["job_sick_kneeling", 150, 116],
          ["old_woman_grieving", 262, 108, { ...LEFT, talks: true }],
        ],
        { behind: ASHES, hush: true },
      ],
      [
        11,
        "Job’s three friends hear about his trouble. They come from far away to comfort him.",
        "desert_dusk",
        [
          ["job_sick_grieving", 290, 112],
          ["elder_red_sad", 60, 106, { comes: -1 }],
          ["man_green_sad", 126, 106, { comes: -1 }],
          ["elisha_sad", 190, 104, { comes: -1 }],
        ],
        { hush: true },
      ],
      [
        13,
        "They sit on the ground with him for seven days and seven nights. Nobody says a word, because they can see how much he hurts.",
        "desert_night",
        [
          ["job_sick_kneeling", 262, 112],
          ["elder_red_sad", 60, 112, { y: 226 }],
          ["man_green_sad", 122, 112, { y: 228 }],
          ["elisha_sad", 184, 110, { y: 226 }],
        ],
        { hush: true },
      ],
    ],
  ],
  "JOB.42": [
    "God blesses Job again",
    [
      [
        1,
        "Job tells God that He can do all things. He is sorry that he talked about things too wonderful for him to know.",
        "hills_dusk",
        [["job_kneeling", 180, 120]],
        { light: 180 },
      ],
      [
        10,
        "Job prays for his friends. Then God gives him back twice as much as he had before.",
        "hills_dusk",
        [
          ["job_kneeling", 84, 112],
          ["elder_red", 190, 110, { ...LEFT, bows: true }],
          ["man_green", 256, 108, { ...LEFT, bows: true }],
          ["elisha", 320, 106, { ...LEFT, bows: true }],
        ],
        { light: 84 },
      ],
      [
        11,
        "His brothers, his sisters and his friends come and eat with him in his house. They comfort him and bring him gifts.",
        "home_room_2",
        [["job", 180, 112], ...seated(["old_man_joyful", 92], ["young_woman_joyful_gold", 264]), feast()],
      ],
      [
        12,
        "God blesses Job even more than before. The fields are full of sheep, camels, oxen and donkeys.",
        "green_pasture",
        [
          ["job", 60, 112],
          ["camel", 150, 104, { y: 184 }],
          ["ox", 236, 90, { y: 186 }],
          ["donkey", 318, 76, { y: 188, flip: true }],
          ["lamb", 112, 48, { y: 198 }],
          ["lamb", 200, 46, { y: 199 }],
          ["lamb", 280, 46, { y: 199, flip: true }],
        ],
      ],
      [
        13,
        "He has seven sons and three daughters. Job lives a long, long time, and he sees his children’s children.",
        "hill_country_olive_fig_trees",
        [
          ["job", 180, 118],
          ["young_woman_joyful_blue", 60, 102],
          ["young_woman_joyful_gold", 116, 102, { hops: true }],
          ["samuel_boy", 226, 78, { hops: true, start: 2 }],
          ["girl_joyful", 266, 80, { hops: true, start: 3 }],
          ["young_man_joyful_rust", 318, 104, LEFT],
        ],
        { light: 180 },
      ],
    ],
  ],
  "DAN.2": [
    "God shows Daniel the king’s dream",
    [
      [
        1,
        "King Nebuchadnezzar has a dream that troubles him. He wants his wise men to tell him what he dreamed, and what it means.",
        "palace_night",
        [["nebuchadnezzar_startled", 180, 122, { shakes: true }]],
      ],
      [
        10,
        "Nobody can do it! The king is so angry that he orders all the wise men to be killed, and that means Daniel too.",
        "palace_throne",
        [
          ["nebuchadnezzar_angry", 122, 124, { mood: "blush", talks: true, shakes: true }],
          ["elder_red_sad", 236, 110, LEFT],
          ["man_green_sad", 302, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        17,
        "Daniel and his three friends pray. In the night, God shows Daniel the dream, and Daniel thanks Him.",
        "upper_room_windows",
        [
          ["daniel_kneeling_prayer", 72, 112, { bows: true }],
          ["shadrach_calm", 158, 104],
          ["meshach_calm", 226, 104],
          ["abednego_calm", 294, 104],
        ],
        { light: 72 },
      ],
      [
        27,
        "Daniel tells the king that no wise man can explain it, but there is a God in heaven who can. The king saw a big statue, and a stone that broke it.",
        "daniel_interprets_statue_dream",
        [],
      ],
      [
        46,
        "The king says that Daniel’s God is the God of gods. He puts Daniel in charge of many things.",
        "palace_throne",
        [
          ["nebuchadnezzar_awed", 122, 122, { bows: true }],
          ["daniel_standing", 236, 112, LEFT],
        ],
      ],
    ],
  ],
  "DAN.4": [
    "A proud king learns to be humble",
    [
      [
        4,
        "King Nebuchadnezzar is resting in his palace. One night he has a dream, and it frightens him.",
        "palace_night",
        [["nebuchadnezzar_startled", 180, 118, { shakes: true }]],
      ],
      [
        8,
        "None of his wise men can tell him what it means. At last Daniel comes, and the king tells him the dream.",
        "palace_throne",
        [
          ["nebuchadnezzar_startled", 108, 118, { talks: true }],
          ["daniel", 240, 112, { flip: true, comes: 1 }],
        ],
      ],
      [
        10,
        "In the dream there is a huge tree. Its top reaches the sky, and birds and animals make their homes there. Then a voice says to cut it down.",
        greatTree,
      ],
      [
        22,
        "Daniel says that the king is that tree. He has grown great and strong, but he must learn that God rules over everything.",
        "palace_throne",
        [
          ["nebuchadnezzar_startled", 108, 118],
          ["daniel", 232, 112, { flip: true, talks: true }],
        ],
      ],
      [
        27,
        "Daniel asks him to stop doing wrong and to be kind to people in need.",
        "palace_throne",
        [
          ["nebuchadnezzar_angry", 108, 118],
          ["daniel", 232, 112, { flip: true, talks: true }],
        ],
      ],
      [
        28,
        "A year later the king walks on his roof. He says that he made this great city all by himself.",
        "ancient_fortress_gate",
        [["nebuchadnezzar_angry", 180, 118, { comes: -1, talks: true }]],
      ],
      [
        31,
        "He loses his kingdom that very hour, just as God said.",
        "ancient_fortress_gate",
        [["nebuchadnezzar_startled", 180, 118, { shakes: true }]],
      ],
      [
        33,
        "For a long time he lives outside like an animal, and eats grass like an ox.",
        "green_pasture",
        [
          ["ox", 82, 96, { y: 178 }],
          ["bearded_man_kneeling", 188, 104, { bows: true }],
          ["grass", 254, 64, { y: 197, loop: "sway" }],
          ["grass", 306, 56, { y: 192, loop: "sway" }],
        ],
        { hush: true },
      ],
      [
        34,
        "At last he looks up to heaven, and his mind comes back.",
        "desert_road_dawn",
        [["nebuchadnezzar_awed", 180, 122, { bows: true }]],
        { light: 180 },
      ],
      [
        36,
        "He is king again! Now he praises the King of heaven. He says that everything God does is right.",
        "palace_throne",
        [
          ["nebuchadnezzar_awed", 150, 122, { talks: true }],
          ["daniel", 256, 110, { flip: true }],
        ],
        { light: 150 },
      ],
    ],
  ],
  "DAN.7": [
    "Daniel’s dream",
    [
      [
        1,
        "It is night in Babylon. Belshazzar is king now. Daniel lies down on his bed and goes to sleep.",
        "home_night",
        [["daniel_asleep", 168, 169, { y: 200, loop: "breathe" }]],
      ],
      [
        2,
        "While he sleeps, Daniel has a dream. He sees a great sea at night. Wind blows from every side and stirs up the waves.",
        "home_night",
        [["daniel_asleep", 92, 158, { y: 200, loop: "breathe" }]],
        { behind: dreamCloud("storm_sea") },
      ],
      [3, "Four great beasts come up out of the sea. Each one is different from the others.", fourBeasts],
      [
        4,
        "The first one looks like a lion, but it has wings like an eagle!",
        "storm_sea",
        [["lion_fierce", 180, 112, { y: 178, shade: false }]],
        { behind: WINGS, front: waves("storm_waves", 146), hush: true },
      ],
      [
        5,
        "The next one looks like a bear. The third is like a leopard, with four wings and four heads. The last one is the scariest. It has iron teeth and ten horns.",
        "home_night",
        [["daniel_asleep", 92, 158, { y: 200, loop: "breathe" }]],
        { behind: dreamCloud("storm_sea"), dark: 0.25 },
      ],
      [
        9,
        "Then Daniel sees a throne like flames of fire. God is the judge over all of it. Thousands and thousands serve Him.",
        throneOfFire,
      ],
      [13, "One like the Son of Man comes with the clouds of heaven.", withTheClouds],
      [
        14,
        "People from every nation will serve Him. His kingdom will never, ever end.",
        "desert_road_dawn",
        [
          ["young_woman_joyful_blue", 72, 104, { hops: true }],
          ["man_green", 142, 108],
          ["girl_joyful", 204, 84, { hops: true }],
          ["old_man_joyful", 266, 106, { ...LEFT, hops: true, start: 2 }],
          ["man_blue", 322, 104, LEFT],
        ],
        { light: 180 },
      ],
      [
        15,
        "In the dream, Daniel is troubled by what he sees. He asks someone standing there what it all means.",
        "hills_night",
        [
          ["daniel_troubled", 126, 118, { shakes: true }],
          ["angel_standing_serious", 240, 126, LEFT],
        ],
        { light: 240 },
      ],
      [
        17,
        "The four beasts are four kings on the earth. But God’s people will be given the kingdom, and they will have it forever.",
        "hills_night",
        [
          ["daniel_serious", 126, 118],
          ["angel_standing_serious", 240, 126, { ...LEFT, talks: true }],
        ],
        { light: 240 },
      ],
      [
        28,
        "Daniel’s face is pale, and he keeps thinking about his dream. He wrote it all down, so we can still read it today.",
        "home_night",
        [
          ["daniel_pale", 158, 122, { shakes: true }],
          ["scroll_on_reading_stand", 226, 62, { y: 194, loop: "" }],
        ],
      ],
    ],
  ],
  "HAG.1": [
    "Time to build God’s house",
    [
      [
        2,
        "The people live in nice houses, but God’s house is still broken down. They say that it is not time to build it yet.",
        "ancient_city_street",
        [
          ["man_blue", 94, 110, { shakes: true }],
          ["young_woman_standing_gold", 162, 106],
          ["temple_foundation", 270, 150, { loop: "" }],
        ],
      ],
      [
        5,
        "The prophet Haggai tells them to think about it. They plant a lot, but they never have enough.",
        "ancient_city_street",
        [
          ["elder_red", 112, 118, { talks: true }],
          ["man_blue_sad", 218, 108, { ...LEFT, shakes: true }],
          ["young_woman_standing_gold", 282, 106, LEFT],
        ],
      ],
      [
        8,
        "God tells them to go up into the hills, bring back wood, and build His house.",
        "hill_country_olive_fig_trees",
        [
          ["elder_red", 110, 118, { talks: true }],
          ["man_green", 214, 110, { ...LEFT, comes: 1 }],
          ["man_blue", 280, 108, { ...LEFT, comes: 1 }],
        ],
        { light: 110 },
      ],
      [
        10,
        "Because they forgot about God’s house, there has been no rain, and the crops do not grow.",
        "wilderness_desert_road",
        [
          ["man_blue_sad", 114, 110, { shakes: true }],
          ["grass", 196, 34, { y: 192, loop: "" }],
          ["cow_thin", 278, 84],
        ],
        { hush: true },
      ],
      [
        12,
        "The people listen. God says that He is with them.",
        "ancient_city_street",
        [
          ["elder_red", 104, 116, { talks: true }],
          ["man_blue", 204, 108, { ...LEFT, bows: true }],
          ["man_green", 272, 108, { ...LEFT, bows: true }],
          ["youth_rust", 326, 94, LEFT],
        ],
        { light: 180 },
      ],
      [
        14,
        "Everyone goes to work on God’s house!",
        "ancient_city_street",
        [
          ["temple_half_built", 196, 150, { loop: "" }],
          ["man_green", 96, 112, { hops: true }],
          ["man_blue", 296, 108, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
    ],
  ],
};

// By chapter, for STORIES (js/art/art.js) and MOVING_STORIES (moving-stories.js).
export const FULL_STORIES = Object.fromEntries(
  Object.entries({ ...OLD_TESTAMENT, ...NEW_TESTAMENT, ...PSALMS_AND_LETTERS, ...WHOLE_PASSAGES }).map(
    ([chapter, [caption, pages]]) => {
      const name = `full-${chapter.replace(".", "-").toLowerCase()}`;
      const words = pages.map(([from, said]) => ({ from, words: said }));
      return [
        chapter,
        {
          title: caption,
          caption,
          pages: words,
          draw: () => storybook(chapter, name, caption, pagesOf(pages)),
        },
      ];
    },
  ),
);
