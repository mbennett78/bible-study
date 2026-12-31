// More pages for the stories in pages-old-testament.js and pages-new-testament.js, so each one is long
// enough to be a little book. They join the story in the order of its verses.
//   "BOOK.chapter": [[first verse, words, painted place, people and things, options] ...], drawn like a
//   one-scene story (js/art/pages-short-stories.js)
// `starts` says where the first page of the older story starts now, when new pages come before it.
import { elijahSeesRain, farmerWaits, homeAgain, seedGrows } from "./the-prophets.js";
import { GROWING } from "./growing-books.js";
import { WALK, runsUp, takeAwayTheStone, toEmmaus, toJerusalem } from "./along-the-way.js";
import { inTraining, onesimusGoes } from "./the-letters.js";
import {
  DRIES,
  RISES,
  SORTS,
  SOWS,
  birdsEat,
  enemyComes,
  goodSoil,
  growTogether,
  noRoots,
  sortsFish,
  yeast,
} from "./a-farmer-sows.js";
import { STORM, teachesFromTheBoat, theyWakeHim, whoIsThis } from "./the-storm-is-still.js";
import { bricks } from "./tower-of-babel.js";
import { SPEAKS, SQUEEZES, TURNS, pressesTheWall, sheSpeaks, turnsAside } from "./balaams-donkey.js";
import { BRINGS, bringsTheDonkey } from "./bring-the-donkey.js";
import { feast, pagesOf, seated } from "./pages-short-stories.js";
import { altar, boat, flames, sail, starlight, tent, tower, waves } from "./scenery.js";
import {
  rainAndGrass,
  ravensFed,
  snowMelts,
  stormObeys,
  sunRuns,
  underHerWings,
  warmAtHome,
} from "./sky-and-weather.js";

const LEFT = { flip: true };
const TOWER = tower(184, 174, 4);

const MORE_SCENES = {
  "GEN.21": {
    pages: [
      [
        8,
        "Isaac grows. Abraham gives a big feast for him. Ishmael, Hagar’s son, is there too.",
        "home_room_2",
        [
          ...seated(["abraham", 80], ["sarah_older_neutral", 146], ["young_woman_standing_rust", 228]),
          feast("feast_table_2", 180),
          ["boy_standing", 312, 86, { ...LEFT, hops: true }],
        ],
      ],
      [
        9,
        "Sarah sees Ishmael making fun of Isaac. She is upset, and she wants Hagar and Ishmael to go away.",
        "home_room",
        [
          ["sarah_older_neutral", 100, 112, { talks: true }],
          ["abraham_sad", 178, 116, LEFT],
          ["boy_standing", 296, 84, LEFT],
        ],
      ],
      [
        11,
        "Abraham is very sad, because Ishmael is his son too. God tells him not to worry. He will make Ishmael’s family into a nation.",
        "hills_night",
        [["abraham_sad", 180, 120, { bows: true }]],
        { light: 180 },
      ],
      [
        14,
        "Early in the morning, Abraham gives Hagar bread and water. Then she and Ishmael leave.",
        "flat_roof_home",
        [
          ["abraham_sad", 88, 118],
          ["young_woman_worried_rust", 214, 108, { goes: 1 }],
          ["boy_scared", 276, 82, { goes: 1 }],
        ],
        { light: 88 },
      ],
      [
        15,
        "Their water is all gone. Hagar has the boy rest under a bush. She sits down far from him and cries.",
        "wilderness_desert_road",
        [
          ["olive_tree", 74, 120, { y: 184, loop: "" }],
          ["boy_scared", 92, 74, { shakes: true }],
          ["young_woman_crying_rust", 278, 106, { bows: true }],
        ],
      ],
      [
        17,
        "The angel of God calls to Hagar from heaven. “Do not be afraid, for God has heard the voice of the boy,” he says.",
        "wilderness_desert_road",
        [
          ["young_woman_worried_rust", 128, 108, { bows: true }],
          ["boy_scared", 214, 82, LEFT],
        ],
        { light: 180 },
      ],
      [
        20,
        "God is with Ishmael. He grows up in the desert, and he becomes a great archer.",
        "desert_road_dawn",
        [
          ["young_man_joyful_rust", 146, 116],
          ["young_woman_joyful_rust", 270, 108, LEFT],
        ],
        { front: bow(176, 154), light: 146 },
      ],
    ],
  },
  "NUM.21": {
    starts: { 1: 9 },
    pages: [
      [
        4,
        "God’s people walk a long way around, through the desert. They get tired of waiting.",
        "desert_road_dawn",
        [
          ["moses_staff_solemn", 292, 118, { comes: -1 }],
          ["man_blue", 214, 108, { comes: -1 }],
          ["young_woman_worried_plum", 146, 106, { comes: -1 }],
          ["youth_rust_sad", 84, 94, { comes: -1 }],
        ],
      ],
      [
        5,
        "They grumble against God and against Moses. They say that there is no bread and no water, and they do not like the food God gives them.",
        "desert_dusk",
        [
          ["man_blue_angry", 70, 110, { talks: true }],
          ["young_woman_worried_plum", 140, 106, { talks: true, start: 3 }],
          ["man_green_angry", 210, 108, { talks: true, start: 5 }],
          ["moses_staff_worried", 298, 118, LEFT],
        ],
      ],
      [
        6,
        "Then snakes come into the camp, and they bite people. Many people die.",
        "desert_dusk",
        [
          ["youth_rust_sad", 70, 94, { shakes: true }],
          ["young_woman_worried_plum", 136, 106, { shakes: true }],
          ["serpent", 232, 52, { y: 190 }],
          ["man_green_ill", 312, 104, LEFT],
        ],
        { behind: tent(250, 162, 0.8), dark: 0.15, hush: true },
      ],
      [
        7,
        "The people come to Moses. “We have sinned,” they say. They ask him to pray for them, and he does.",
        "desert_dusk",
        [
          ["moses_kneeling_prayer", 96, 114, { bows: true }],
          ["man_blue_sad", 196, 108, { ...LEFT, bows: true }],
          ["young_woman_worried_plum", 262, 106, { ...LEFT, bows: true, start: 3 }],
          ["man_green_sad", 322, 106, LEFT],
        ],
        { light: 96 },
      ],
      [
        8,
        "The LORD tells Moses to make a snake and put it up on a pole. Anyone who was bitten can look at it and live.",
        "desert_dusk",
        [["moses_staff_solemn", 180, 120, { bows: true }]],
        { light: 180 },
      ],
    ],
  },
  "DAN.5": {
    starts: { 17: 18 },
    pages: [
      [
        4,
        "As they drink, they praise false gods made of gold, silver, wood and stone.",
        "persian_palace_room",
        [
          ["king_red", 96, 122, { talks: true }],
          ["gold_bowls", 178, 62, { y: 194, loop: "" }],
          ["elder_red", 254, 110, { ...LEFT, bows: true }],
          ["man_green", 318, 108, { ...LEFT, bows: true, start: 3 }],
        ],
      ],
      [
        5,
        "Suddenly the fingers of a hand write on the wall! The king turns pale, and his knees knock together.",
        "hand_on_wall",
        [],
      ],
      [
        8,
        "The king’s wise men come in, but not one of them can read the words. The king is even more afraid.",
        "persian_palace_room",
        [
          ["king_red_sad", 80, 122, { shakes: true }],
          ["elder_red_sad", 184, 112, { ...LEFT, comes: 1 }],
          ["man_green_sad", 252, 110, { ...LEFT, comes: 1 }],
          ["man_blue_sad", 318, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        10,
        "The queen comes in. She tells the king about Daniel. God has made him wise, and he can explain hard things.",
        "persian_palace_room",
        [
          ["king_red_sad", 104, 122],
          ["queen_of_sheba", 236, 116, { ...LEFT, comes: 1, talks: true }],
        ],
      ],
      [
        16,
        "“You are able to give interpretations and solve difficult problems,” the king tells Daniel. He promises him purple clothes and a gold chain.",
        "persian_palace_room",
        [
          ["king_red_sad", 104, 122, { talks: true }],
          ["daniel_serious", 244, 116, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        17,
        "“You may keep your gifts for yourself,” Daniel says. He will tell the king what the words mean.",
        "persian_palace_room",
        [
          ["daniel_serious", 124, 118, { talks: true }],
          ["king_red_sad", 248, 122, LEFT],
        ],
      ],
      [
        25,
        "Daniel reads the words on the wall. They say that God has brought the king’s time to an end, and that others will have his kingdom.",
        "writing_on_wall",
        [],
      ],
      [
        29,
        "The king keeps his promise. He gives Daniel purple clothes and a gold chain, and makes him an important ruler.",
        "palace_throne",
        [
          ["king_red", 116, 122, { talks: true }],
          ["daniel_serious", 234, 116, { ...LEFT, bows: true }],
        ],
      ],
      [
        30,
        "That very night, King Belshazzar dies, just as God said. Darius becomes the new king.",
        "palace_throne",
        [["darius_talking", 180, 124, { comes: -1 }]],
        { hush: true },
      ],
    ],
  },
  "2KI.7": {
    pages: [
      [
        2,
        "One of the king’s officers does not believe it. He asks how such a thing could ever happen.",
        "ancient_fortress_gate",
        [
          ["elisha", 104, 116],
          ["soldier_standing_worried", 222, 114, { ...LEFT, talks: true }],
        ],
      ],
      [
        8,
        "They go from tent to tent. They find silver, gold and clothes, and they hide them.",
        "hills_night",
        [
          ["youth_rust", 88, 98],
          ["silver_coins", 146, 44, { y: 194, loop: "" }],
          ["man_blue", 212, 108, LEFT],
        ],
        { behind: tent(292, 172, 0.9) },
      ],
      [
        12,
        "The king is not sure. He thinks that it may be a trick, so he sends men with horses to look.",
        "palace_night",
        [
          ["king_red_sad", 112, 122, { talks: true }],
          ["soldier_standing", 230, 114, { ...LEFT, goes: 1 }],
          ["soldier_standing", 304, 112, { ...LEFT, goes: 1 }],
        ],
      ],
      [
        16,
        "It is true! All the people run out of the city. There is plenty of food, just as the LORD said there would be.",
        "ancient_fortress_gate",
        [
          ["young_woman_joyful_gold", 72, 108, { comes: -1 }],
          ["girl_joyful", 134, 84, { hops: true }],
          ["grain_basket", 188, 54, { y: 194, loop: "" }],
          ["bread_basket", 236, 50, { y: 194, loop: "" }],
          ["old_man_joyful", 298, 110, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
    ],
  },
  "MRK.12": {
    starts: { 41: 41 },
    pages: [
      [
        35,
        "Jesus is teaching in the temple, and the big crowd is glad to listen to Him.",
        "temple_courtyard",
        [
          ["jesus", 92, 120, { talks: true }],
          ["man_green", 196, 110, LEFT],
          ["young_woman_standing_blue", 258, 106, LEFT],
          ["boy_standing", 312, 84, LEFT],
        ],
      ],
      [
        43,
        "Jesus calls His disciples to Him. “Truly I tell you, this poor widow has put more than all the others into the treasury,” He says.",
        "temple_courtyard",
        [
          ["jesus", 100, 120, { talks: true }],
          ["peter_open", 206, 112, { ...LEFT, comes: 1 }],
          ["john_apostle", 272, 110, { ...LEFT, comes: 1 }],
          ["andrew", 332, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        44,
        "The rich people had lots of money left. She gave “all she had to live on.”",
        "temple_courtyard",
        [["old_woman_standing", 180, 114, { bows: true }]],
        { light: 180 },
      ],
    ],
  },
  "LUK.10": {
    starts: { 38: 42 },
    pages: [
      [
        38,
        "Jesus and His friends come to a village. A woman named Martha welcomes Him into her home.",
        "flat_roof_home",
        [
          ["martha_serving", 104, 112, { talks: true }],
          ["jesus", 226, 120, { ...LEFT, comes: 1 }],
          ["peter_open", 306, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        39,
        "Martha has a sister named Mary. Mary sits down at Jesus’ feet and listens to every word.",
        "home_room",
        [
          ["jesus_sitting_talking", 126, 116, { talks: true }],
          ["mary_of_bethany_listening", 230, 96, LEFT],
        ],
      ],
      [
        40,
        "Martha has so much to get ready! She hurries here and there with the food.",
        "home_room_2",
        [
          ["bread_on_table", 262, 62, { y: 196, loop: "" }],
          ["martha_serving", 162, 112, { comes: -1 }],
        ],
      ],
      [
        40,
        "“Lord, do You not care that my sister has left me to serve alone?” Martha asks. “Tell her to help me!”",
        "home_room",
        [
          ["mary_of_bethany_listening", 64, 92],
          ["jesus_sitting_talking", 144, 114],
          ["martha_concerned", 262, 112, { ...LEFT, comes: 1, talks: true, start: 3 }],
        ],
      ],
      [
        41,
        "“Martha, Martha,” Jesus says, “you are worried and upset about many things. But only one thing is necessary.”",
        "home_room",
        [
          ["jesus", 124, 120, { talks: true }],
          ["martha_concerned", 238, 112, LEFT],
        ],
        { light: 124 },
      ],
    ],
  },
  "2PE.1": {
    pages: [
      [
        5,
        "Peter asks them to keep growing. They can learn more, and be good, patient and kind. And they can love one another.",
        "green_pasture",
        [
          ["young_woman_joyful_gold", 110, 106, { hops: true }],
          ["boy_standing", 170, 84, { hops: true, start: 2 }],
          ["old_man_joyful", 244, 108, LEFT],
        ],
      ],
      [
        12,
        "Peter knows that he will die soon. He wants them to remember these things always.",
        "hills_dusk",
        [
          ["peter_open", 112, 118, { talks: true }],
          ["young_woman_standing_rust", 212, 106, LEFT],
          ["youth_rust", 272, 94, LEFT],
        ],
      ],
      [
        16,
        "This is not a made-up story, he tells them. Peter was on the mountain, and he saw how great Jesus is with his own eyes!",
        "transfiguration",
        [],
      ],
      [
        18,
        "Peter heard a voice from heaven too. “This is My beloved Son, in whom I am well pleased.”",
        "hill_country_olive_fig_trees",
        [["peter_open", 180, 120, { talks: true }]],
        { light: 180 },
      ],
      [
        19,
        "God’s words are like a lamp that shines in a dark place, until the morning comes.",
        "home_night",
        [
          ["girl_standing", 130, 86],
          ["lamp_on_table", 184, 62, { y: 194, loop: "" }],
          ["old_woman_standing", 240, 104, { ...LEFT, talks: true }],
        ],
        { light: 184 },
      ],
      [
        21,
        "The prophets did not think up their messages. They spoke from God, and the Holy Spirit led them.",
        "hills_dusk",
        [["isaiah", 180, 120, { talks: true }]],
        { light: 180 },
      ],
    ],
  },
  "REV.3": {
    starts: { 1: 20 },
    pages: [
      [
        8,
        "Jesus tells the church in Philadelphia, “I have placed before you an open door, which no one can shut.” They are not very strong, but they have stayed true to Him.",
        "flat_roof_home",
        [
          ["young_man_joyful_rust", 124, 108, { hops: true }],
          ["old_woman_standing", 192, 104],
          ["girl_joyful", 250, 86, LEFT],
        ],
        { light: 180 },
      ],
      [
        11,
        "“I am coming soon,” Jesus tells them. “Hold fast to what you have.”",
        "hills_dusk",
        [["jesus", 180, 122, { talks: true }]],
        { light: 180 },
      ],
      [
        17,
        "The people in Laodicea think that they are rich and do not need anything. But they need Jesus, and He loves them enough to tell them.",
        "home_room_2",
        [
          ...seated(["young_man_standing_gold", 122], ["young_woman_standing_gold", 236]),
          feast("feast_table_2"),
        ],
      ],
    ],
  },
  "REV.2": {
    pages: [
      [
        4,
        "Jesus tells the church in Ephesus that He has seen their hard work. But they do not love Him the way they did at first. He asks them to come back.",
        "ancient_city_street",
        [
          ["man_blue_sad", 122, 110, { shakes: true }],
          ["young_woman_worried_plum", 204, 106],
          ["old_woman_standing", 270, 104, LEFT],
        ],
      ],
      [
        10,
        "The church in Smyrna is poor, and people hurt them. “Do not fear what you are about to suffer,” Jesus says.",
        "home_night",
        [
          ["young_man_troubled_blue", 104, 108],
          ["girl_scared", 164, 84, { shakes: true }],
          ["mary_sad", 226, 106, { ...LEFT, bows: true }],
          ["man_green_sad", 290, 108, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "1PE.5": {
    starts: { 1: 7 },
    pages: [
      [
        1,
        "Peter writes to the leaders of the church. He saw what happened to Jesus with his own eyes.",
        "home_room",
        [
          ["peter_open", 114, 114, { talks: true }],
          ["scroll_on_reading_stand", 186, 66, { y: 194, loop: "" }],
        ],
        { light: 114 },
      ],
      [
        2,
        "Take care of God’s people, he says, the way a good shepherd takes care of his sheep.",
        "green_pasture",
        [
          ["man_green", 120, 112],
          ["lamb", 184, 54, { y: 194, comes: 1 }],
          ["lamb", 232, 50, { y: 190, comes: 1 }],
          ["lamb", 280, 54, { y: 195, comes: 1 }],
        ],
      ],
      [
        5,
        "“God opposes the proud, but gives grace to the humble.” So be humble, and listen to people who are older than you.",
        "flat_roof_home",
        [
          ["old_woman_standing", 122, 104, { talks: true }],
          ["youth_rust", 206, 98, LEFT],
          ["girl_standing", 260, 84, LEFT],
        ],
      ],
      [
        8,
        "Stay awake and be careful, Peter says. The devil is like a roaring lion, looking for someone to hurt.",
        "desert_night",
        [
          ["lion_fierce", 270, 116, { y: 194 }],
          ["peter_open", 102, 112, { talks: true }],
        ],
        { dark: 0.1 },
      ],
      [
        9,
        "But stand strong and trust God. Other believers all over the world are doing the same.",
        "desert_road_dawn",
        [
          ["man_blue", 92, 110, { hops: true }],
          ["young_woman_standing_plum", 156, 106],
          ["ethiopian_eunuch", 224, 112, LEFT],
          ["old_man_joyful", 292, 106, { ...LEFT, hops: true, start: 2 }],
        ],
        { light: 180 },
      ],
      [
        10,
        "God is very kind. After the hard times, He Himself will make you strong again.",
        "hills_dusk",
        [
          ["old_woman_standing", 124, 104],
          ["young_man_joyful_rust", 192, 108, { hops: true }],
          ["boy_standing", 252, 84, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "1TI.4": {
    starts: { 1: 12 },
    pages: [
      [
        7,
        "Paul writes to Timothy, who is like a son to him. Learn to live for God, he says. It is like training to be strong.",
        "home_room",
        [
          ["paul", 108, 114, { talks: true }],
          ["scroll_on_reading_stand", 176, 66, { y: 194, loop: "" }],
        ],
        { light: 108 },
      ],
      [
        8,
        "It is good to exercise your body. But living for God helps you in every way, now and forever.",
        inTraining,
      ],
      [
        13,
        "Read the Scriptures out loud to the people, and teach them.",
        "home_room_2",
        [
          ["timothy", 92, 112, { talks: true }],
          ["scroll_on_reading_stand", 154, 66, { y: 194, loop: "" }],
          ["old_woman_standing", 228, 104, LEFT],
          ["man_blue", 290, 108, LEFT],
        ],
      ],
      [
        14,
        "God has given you a gift, Timothy. Do not forget to use it!",
        "upper_room_windows",
        [
          ["timothy", 180, 116],
          ["old_man_joyful", 92, 108, { talks: true }],
          ["man_green", 272, 110, LEFT],
        ],
        { light: 180 },
      ],
      [
        15,
        "Work hard at these things, and everyone will see how you are growing.",
        "ancient_city_street",
        [
          ["timothy", 116, 112, { talks: true }],
          ["girl_joyful", 204, 86, { ...LEFT, hops: true }],
          ["young_man_joyful_rust", 268, 108, LEFT],
        ],
      ],
    ],
  },
  "2CO.9": {
    starts: { 1: 7 },
    pages: [
      [
        1,
        "Some believers far away need help. Paul writes to the church in Corinth about sharing with them.",
        "home_room_2",
        [
          ["paul", 112, 114, { talks: true }],
          ["scroll_on_reading_stand", 184, 66, { y: 194, loop: "" }],
        ],
        { light: 112 },
      ],
      [
        6,
        "A farmer who plants only a few seeds gets only a little grain. A farmer who plants many seeds gets a lot!",
        "green_pasture",
        [
          ["wheat_clump", 60, 92, { y: 194, loop: "sway" }],
          ["man_blue", 134, 110, { bows: true }],
          ["grain_basket", 198, 56, { y: 194, loop: "" }],
          ["wheat_clump", 262, 92, { y: 194, loop: "sway" }],
          ["wheat_clump", 322, 92, { y: 194, loop: "sway" }],
        ],
      ],
      [
        8,
        "God gives us all that we need, so that we can do many good things.",
        "home_room",
        [
          ["young_woman_joyful_gold", 100, 106],
          ["bread_basket", 164, 52, { y: 194, loop: "" }],
          ["vegetable_basket", 222, 52, { y: 194, loop: "" }],
          ["girl_joyful", 278, 86, { ...LEFT, hops: true }],
        ],
      ],
      [
        12,
        "The people who get the gift will be so happy that they will thank God.",
        "flat_roof_home",
        [
          ["sick_man_standing_joyful", 100, 106, { hops: true }],
          ["old_man_joyful", 170, 106, { hops: true, start: 2 }],
          ["bread_basket", 226, 50, { y: 194, loop: "" }],
          ["young_woman_joyful_plum", 286, 106, LEFT],
        ],
        { light: 180 },
      ],
      [
        15,
        "“Thanks be to God for His indescribable gift!” Paul writes.",
        "hills_dusk",
        [["paul", 180, 118, { talks: true }]],
        { light: 180 },
      ],
    ],
  },
  "GAL.6": {
    starts: { 1: 2 },
    pages: [
      [
        1,
        "Paul says that when someone does wrong, we should help them come back, and be gentle about it.",
        "hills_dusk",
        [
          ["youth_rust_sad", 142, 98, { shakes: true }],
          ["old_man_joyful", 222, 108, { ...LEFT, talks: true }],
        ],
      ],
      [
        4,
        "Do your own work as well as you can. You do not have to be better than somebody else.",
        "home_room",
        [
          ["girl_standing", 126, 88],
          ["blanket", 182, 50, { y: 194, loop: "" }],
          ["boy_standing", 238, 88, LEFT],
        ],
      ],
      [
        7,
        "“Whatever a man sows, he will reap in return,” Paul writes. Good seeds grow into good things.",
        "hill_country_olive_fig_trees",
        [
          ["grain_basket", 116, 54, { y: 194, loop: "" }],
          ["man_blue", 184, 110, { bows: true }],
          ["wheat_clump", 268, 92, { y: 194, loop: "sway" }],
        ],
      ],
      [
        9,
        "Do not get tired of doing good. If we do not give up, the harvest will come!",
        "green_pasture",
        [
          ["wheat_clump", 56, 92, { y: 194, loop: "sway" }],
          ["young_woman_joyful_gold", 128, 106, { hops: true }],
          ["vegetable_basket", 190, 54, { y: 194, loop: "" }],
          ["young_man_joyful_rust", 252, 108, LEFT],
          ["wheat_clump", 322, 92, { y: 194, loop: "sway" }],
        ],
      ],
      [
        10,
        "So whenever we can, let us do good to everyone.",
        "village_road",
        [
          ["servant_male_jug", 104, 108, { comes: -1 }],
          ["old_woman_standing", 178, 104, LEFT],
          ["girl_joyful", 236, 86, { hops: true }],
          ["sick_man_standing_joyful", 294, 106, LEFT],
        ],
      ],
    ],
  },
  "1TH.5": {
    starts: { 1: 16 },
    pages: [
      [
        5,
        "Paul tells his friends that they are children of the light. They belong to the day!",
        "desert_road_dawn",
        [
          ["paul", 96, 114, { talks: true }],
          ["young_woman_joyful_blue", 196, 106, LEFT],
          ["boy_standing", 246, 84, { ...LEFT, comes: 1 }],
          ["man_blue", 304, 108, LEFT],
        ],
        { light: 180 },
      ],
      [
        11,
        "Cheer each other up, he says, and help each other grow strong.",
        "green_pasture",
        [
          ["old_woman_standing", 144, 104, { talks: true }],
          ["girl_joyful", 212, 88, { ...LEFT, hops: true }],
        ],
        { light: 180 },
      ],
      [
        14,
        "Help people who are weak. Be patient with everyone.",
        "ancient_city_street",
        [
          ["man_green", 122, 110, { comes: -1 }],
          ["sick_man_standing_worried", 208, 106, LEFT],
        ],
      ],
      [
        15,
        "If someone is mean to you, do not be mean back. Do good things for everyone.",
        "flat_roof_home",
        [
          ["boy_standing", 122, 88, { comes: -1 }],
          ["bread_basket", 178, 48, { y: 194, loop: "" }],
          ["youth_rust", 238, 98, LEFT],
        ],
      ],
      [
        17,
        "“Pray without ceasing,” Paul writes. You can talk to God any time, day or night.",
        "home_night",
        [["young_man_kneeling_rust", 180, 106, { bows: true }]],
        { light: 180 },
      ],
      [
        24,
        "God is the One who calls you. He always keeps His promises, and He will do it.",
        "hills_dusk",
        [["paul", 180, 118, { talks: true }]],
        { light: 180 },
      ],
    ],
  },
  "COL.4": {
    starts: { 1: 3 },
    pages: [
      [
        2,
        "Keep on praying, Paul tells them, and always say thank you to God.",
        "home_room",
        [
          ["young_man_kneeling_rust", 126, 102, { bows: true }],
          ["old_woman_standing", 214, 104, LEFT],
          ["girl_standing", 266, 84, LEFT],
        ],
      ],
      [
        6,
        "Let your words always be kind, Paul says. Then you will know how to answer everyone.",
        "village_road",
        [
          ["young_woman_joyful_plum", 132, 106, { talks: true }],
          ["man_green", 230, 110, LEFT],
        ],
      ],
      [
        7,
        "Two friends, Tychicus and Onesimus, carry the letter to Colossae and tell everyone the news about Paul.",
        "wilderness_desert_road",
        [
          ["philip_evangelist_scroll", 138, 110, { comes: -1 }],
          ["young_man_standing", 216, 108, { comes: -1 }],
        ],
      ],
      [
        16,
        "The letter is read out loud to the whole church. Then they send it on, so that another church can hear it too.",
        "home_room_2",
        [
          ["philip_evangelist_scroll", 84, 110, { talks: true }],
          ["old_man_joyful", 176, 106, LEFT],
          ["young_woman_joyful_gold", 236, 106, LEFT],
          ["boy_standing", 292, 84, LEFT],
        ],
      ],
    ],
  },
  "COL.3": {
    starts: { 1: 20 },
    pages: [
      [
        12,
        "Put on kindness, Paul writes. Put on gentleness and patience too, just like you put on your clothes.",
        "home_room",
        [
          ["young_woman_standing_gold", 124, 108, { talks: true }],
          ["blanket", 184, 50, { y: 194, loop: "" }],
          ["girl_standing", 238, 88, LEFT],
        ],
      ],
      [
        13,
        "“Forgive as the Lord forgave you,” he tells them.",
        "green_pasture",
        [
          ["youth_rust", 142, 98, { comes: -1 }],
          ["boy_standing", 216, 90, { ...LEFT, hops: true, start: 4 }],
        ],
        { light: 180 },
      ],
      [
        16,
        "Sing to God, and thank Him from your heart.",
        "home_night",
        [
          ["young_man_joyful_rust", 86, 108, { hops: true, start: 2 }],
          ["harp", 152, 66, { y: 194, loop: "" }],
          ["young_woman_joyful_blue", 220, 106, LEFT],
          ["girl_joyful", 280, 86, { ...LEFT, hops: true }],
        ],
        { light: 180 },
      ],
      [
        23,
        "Whatever you do, work at it with your whole heart, because you are doing it for the Lord.",
        "green_pasture",
        [
          ["wheat_clump", 62, 92, { y: 194, loop: "sway" }],
          ["servant_female_basket", 138, 108],
          ["grain_basket", 200, 54, { y: 194, loop: "" }],
          ["man_blue", 268, 110, { ...LEFT, bows: true }],
        ],
      ],
    ],
  },
  "COL.1": {
    starts: { 1: 16 },
    pages: [
      [
        1,
        "Paul and Timothy write a letter to the believers in a town called Colossae.",
        "home_room_2",
        [
          ["paul", 116, 114, { talks: true }],
          ["scroll_on_reading_stand", 184, 66, { y: 194, loop: "" }],
          ["timothy", 254, 108, LEFT],
        ],
      ],
      [
        9,
        "Paul has never stopped praying for them. He asks God to help them understand what He wants.",
        "home_night",
        [["paul_praying", 180, 114, { bows: true }]],
        { light: 180 },
      ],
      [
        13,
        "God has brought us out of the dark, Paul says, and into the kingdom of the Son He loves.",
        "desert_road_dawn",
        [
          ["old_woman_standing", 118, 104, { comes: -1 }],
          ["young_man_joyful_rust", 184, 108, { comes: -1 }],
          ["girl_joyful", 244, 86, { ...LEFT, hops: true }],
        ],
        { light: 180 },
      ],
    ],
  },
  "2SA.22": {
    pages: [
      [
        5,
        "David remembers how afraid he was. It felt like big, wild waves going over him.",
        "lake_night",
        [["david_sad", 180, 108, { y: 172, shade: false }]],
        { front: waves("storm_waves", 150) },
      ],
      [
        7,
        "“In my distress I called upon the LORD,” David sings. And God heard his voice!",
        "hills_night",
        [["david_king_kneeling_sorry", 180, 110, { bows: true }]],
        { light: 180 },
      ],
      [
        17,
        "“He drew me out of deep waters,” David sings. God held on to him and kept him safe.",
        "lake_dawn",
        [["david_king_joyful", 180, 118, { hops: true }]],
        { light: 180 },
      ],
      [
        29,
        "“For You, O LORD, are my lamp; the LORD lights up my darkness.”",
        "palace_night",
        [
          ["david_king_standing", 130, 118, { talks: true }],
          ["lamp_on_table", 224, 66, { y: 194, loop: "" }],
        ],
        { light: 224 },
      ],
      [
        34,
        "God helps David to stand strong, like a deer that can climb the high hills and not fall.",
        "hill_country_olive_fig_trees",
        [["david_king_standing", 180, 120, { bows: true }]],
      ],
      [
        50,
        "“I will sing praises to Your name,” David sings.",
        "palace_windows",
        [
          ["david_king_joyful", 132, 120],
          ["harp", 200, 66, { y: 192, loop: "" }],
          ["girl_joyful", 256, 86, { ...LEFT, hops: true }],
          ["man_blue", 312, 106, LEFT],
        ],
      ],
    ],
  },
  "JOS.20": {
    pages: [
      [
        4,
        "Someone who runs to a safe city stops at the gate. He tells the leaders what happened, and they let him in.",
        "ancient_fortress_gate",
        [
          ["young_man_troubled_gold", 112, 108, { comes: -1 }],
          ["elder_red", 208, 114, { ...LEFT, talks: true }],
          ["old_man_joyful", 280, 106, LEFT],
        ],
      ],
      [
        6,
        "They give him a place to live. One day he will be able to go back to his own home.",
        "home_room",
        [
          ["young_man_standing_gold", 116, 108],
          ["bread_basket", 178, 50, { y: 194, loop: "" }],
          ["old_woman_standing", 242, 104, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        7,
        "The people choose three cities on one side of the Jordan River and three on the other side.",
        "sea_of_galilee",
        [
          ["joshua", 116, 116, { talks: true }],
          ["man_blue", 206, 110, { ...LEFT, comes: 1 }],
          ["man_green", 276, 110, LEFT],
        ],
      ],
    ],
  },
  "NUM.35": {
    starts: { 1: 9 },
    pages: [
      [
        12,
        "He will be safe there until the people have listened to what happened and judged it fairly.",
        "ancient_fortress_gate",
        [
          ["young_man_troubled_blue", 116, 108, { comes: -1 }],
          ["elder_red", 212, 114, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
      [
        15,
        "The safe cities are for everyone, even for people who come from far away.",
        "ancient_city_street",
        [
          ["man_blue", 100, 110, { comes: -1, talks: true }],
          ["ethiopian_eunuch", 190, 112, { comes: 1 }],
          ["old_woman_standing", 270, 104, LEFT],
        ],
      ],
    ],
  },
  "GEN.23": {
    pages: [
      [
        3,
        "Abraham goes to the people who live there. He asks them for a place where he can bury Sarah.",
        "village_road",
        [
          ["abraham", 100, 118, { comes: -1 }],
          ["man_green", 214, 110, { ...LEFT, talks: true, start: 5 }],
          ["man_blue", 284, 110, LEFT],
        ],
      ],
      [
        7,
        "The people are kind to him. Abraham bows down to them. He asks if he may buy the cave at the end of Ephron’s field.",
        "ancient_fortress_gate",
        [
          ["abraham_praying", 118, 104, { bows: true }],
          ["man_blue", 214, 110, { ...LEFT, talks: true }],
          ["elder_red", 284, 112, LEFT],
        ],
      ],
      [
        11,
        "Ephron says that he will give Abraham the field and the cave. But Abraham wants to pay the full price.",
        "ancient_fortress_gate",
        [
          ["abraham", 112, 118, { talks: true, start: 5 }],
          ["elder_red", 226, 114, { ...LEFT, talks: true }],
          ["man_green", 300, 108, LEFT],
        ],
      ],
      [
        16,
        "Abraham weighs out four hundred pieces of silver for Ephron, while everyone watches.",
        "village_road",
        [
          ["abraham", 92, 118, { bows: true }],
          ["elder_red", 248, 114, LEFT],
          ["man_blue", 316, 106, LEFT],
        ],
        { front: scales(170, 190) },
      ],
      [
        17,
        "Now the field belongs to Abraham, with its cave and all its trees.",
        "hill_country_olive_fig_trees",
        [["abraham", 180, 118, { talks: true }]],
      ],
      [
        19,
        "Abraham buries Sarah in the cave. It is in the land that God had promised to them.",
        "tomb_closed",
        [["abraham_sad", 96, 118, { bows: true }]],
        { hush: true },
      ],
    ],
  },
  "1CO.15": {
    starts: { 1: 3 },
    pages: [
      [
        1,
        "Paul writes to his friends in Corinth. He wants them to remember the good news he told them.",
        "home_room_2",
        [
          ["paul", 106, 114, { talks: true }],
          ["scroll_on_reading_stand", 176, 66, { y: 194, loop: "" }],
        ],
        { light: 106 },
      ],
      [
        5,
        "First Jesus showed Himself to Peter, and then to His twelve closest friends.",
        "upper_room_windows",
        [
          ["jesus", 180, 120],
          ["peter_open", 92, 108, { hops: true }],
          ["john_apostle", 258, 106, { ...LEFT, comes: 1 }],
          ["andrew", 318, 106, { ...LEFT, comes: 1 }],
        ],
        { light: 180 },
      ],
      [
        6,
        "After that, more than five hundred people saw Him, all at one time!",
        "green_pasture",
        [
          ["jesus", 180, 122, { talks: true }],
          ["man_blue", 36, 100],
          ["young_woman_joyful_gold", 84, 98, { hops: true }],
          ["man_green", 130, 100],
          ["old_man_joyful", 236, 98, { ...LEFT, hops: true, start: 2 }],
          ["young_woman_joyful_plum", 282, 98, LEFT],
          ["young_man_joyful_rust", 328, 100, LEFT],
        ],
        { light: 180 },
      ],
      [
        8,
        "Last of all, Paul saw Him too. Paul used to hurt God’s people, but God was kind to him and changed his life.",
        "wilderness_desert_road",
        [["paul", 180, 118, { bows: true }]],
        { light: 180 },
      ],
      [
        37,
        "Plant a little seed in the ground, and something new comes up. Paul says it will be like that when God raises His people.",
        seedGrows,
      ],
      [
        52,
        "One day the last trumpet will sound. God will raise His people, and they will never die again.",
        "desert_road_dawn",
        [
          ["old_man_joyful", 92, 106],
          ["young_woman_joyful_blue", 154, 106],
          ["girl_joyful", 210, 86, { hops: true }],
          ["young_man_joyful_rust", 270, 108, { ...LEFT, hops: true, start: 2 }],
        ],
        { light: 180 },
      ],
      [
        57,
        "“Thanks be to God, who gives us the victory through our Lord Jesus Christ!” Paul writes.",
        "hills_dusk",
        [["paul", 180, 118, { hops: true }]],
        { light: 180 },
      ],
      [
        58,
        "So be strong, he tells them, and keep working for the Lord. What you do for Him matters.",
        "ancient_city_street",
        [
          ["servant_male_jug", 104, 108, { comes: -1 }],
          ["old_woman_standing", 180, 104, LEFT],
          ["bread_basket", 232, 50, { y: 194, loop: "" }],
          ["servant_female_basket", 292, 106, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  },
  "ROM.8": {
    starts: { 1: 38 },
    pages: [
      [
        14,
        "Paul writes to the believers in Rome. God’s Spirit leads them, he says, and they are God’s children.",
        "home_room",
        [
          ["paul", 104, 114, { talks: true }],
          ["scroll_on_reading_stand", 172, 66, { y: 194, loop: "" }],
        ],
        { light: 104 },
      ],
      [
        15,
        "They do not have to be afraid. They can call God “Abba! Father!”",
        "hills_dusk",
        [
          ["boy_standing", 118, 88, { hops: true, start: 2 }],
          ["young_woman_joyful_gold", 184, 106],
          ["girl_joyful", 246, 86, { ...LEFT, hops: true }],
        ],
        { light: 180 },
      ],
      [
        25,
        "Sometimes life is hard, and it hurts. But God has promised something wonderful, so we wait and we hope.",
        "desert_dusk",
        [
          ["old_woman_grieving", 128, 104, { shakes: true }],
          ["young_man_troubled_blue", 214, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        26,
        "Sometimes we do not know what to pray. The Spirit helps us, and He prays for us.",
        "home_night",
        [
          ["young_man_kneeling_rust", 128, 104, { bows: true }],
          ["lamp_on_table", 232, 64, { y: 194, loop: "" }],
        ],
        { light: 128 },
      ],
      [
        28,
        "“God works all things together for the good of those who love Him,” Paul writes. Even hard things!",
        "green_pasture",
        [
          ["old_woman_standing", 116, 104],
          ["young_man_joyful_rust", 184, 108, { hops: true }],
          ["boy_standing", 246, 84, LEFT],
        ],
        { light: 180 },
      ],
      [
        32,
        "God loves us so much that He gave His own Son for us all.",
        "hills_dusk",
        [["jesus", 180, 122]],
        { light: 180 },
      ],
      [
        35,
        "Can trouble or danger or being hungry take us away from the love of Jesus? No!",
        "storm_sea",
        [["paul", 180, 108, { y: 172, shade: false }]],
        { dark: 0.1, front: boat(180, 158, 1) + waves("storm_waves", 172) },
      ],
    ],
  },
  "ISA.55": {
    pages: [
      [
        3,
        "God asks His people to come close and listen to Him, so that they can truly live.",
        "hills_dusk",
        [
          ["isaiah", 100, 116, { talks: true }],
          ["boy_standing", 194, 86, { ...LEFT, comes: 1 }],
          ["young_woman_standing_rust", 246, 106, { ...LEFT, comes: 1 }],
          ["old_man_joyful", 308, 106, { ...LEFT, comes: 1 }],
        ],
        { light: 210 },
      ],
      [
        6,
        "Look for the LORD, Isaiah says. Call to Him, because He is near.",
        "hills_night",
        [["young_man_kneeling_rust", 180, 106, { bows: true }]],
        { light: 180 },
      ],
      [
        7,
        "Has someone done wrong? They can turn back to God. He is kind, and He forgives.",
        "desert_road_dawn",
        [["youth_rust", 180, 104, { comes: -1 }]],
        { light: 180 },
      ],
      [
        9,
        "The sky is so high above the earth! God’s ways are higher than our ways, and His thoughts are higher than our thoughts.",
        "hills_night",
        [
          ["boy_standing", 140, 90],
          ["girl_standing", 212, 88, LEFT],
        ],
        { behind: starlight(34, 80) },
      ],
      [
        10,
        "Rain and snow water the ground, and then seeds grow into food. God’s word does its work too, just as He wants it to.",
        seedGrows,
      ],
      [
        12,
        "“You will indeed go out with joy and be led forth in peace,” God says. It will be as if the mountains sing and the trees clap their hands!",
        "hill_country_olive_fig_trees",
        [
          ["young_man_joyful_rust", 88, 108, { hops: true, start: 2 }],
          ["girl_joyful", 148, 86, { hops: true }],
          ["young_woman_joyful_gold", 212, 106, { hops: true, start: 3 }],
          ["old_man_joyful", 280, 106],
        ],
      ],
    ],
  },
  "ISA.43": {
    starts: { 1: 2 },
    pages: [
      [
        1,
        "God has a message for His people, and Isaiah tells it. “I have called you by your name; you are Mine!”",
        "hills_dusk",
        [
          ["isaiah", 92, 116, { talks: true }],
          ["young_woman_standing_blue", 196, 106, LEFT],
          ["girl_standing", 246, 84, LEFT],
          ["man_blue", 304, 108, LEFT],
        ],
        { light: 210 },
      ],
      [
        4,
        "“You are precious and honored in My sight,” God tells them. He loves them.",
        "green_pasture",
        [
          ["young_woman_joyful_blue", 116, 106],
          ["girl_joyful", 176, 86, { hops: true }],
          ["old_man_joyful", 244, 108, LEFT],
        ],
        { light: 180 },
      ],
      [
        5,
        "God will bring His children home from the east and the west, from the north and the south.",
        homeAgain,
      ],
      [
        10,
        "God’s people are His witnesses. They can tell everyone that He is the only God.",
        "ancient_city_street",
        [
          ["man_blue", 112, 112, { talks: true }],
          ["young_man_joyful_rust", 206, 108, { ...LEFT, comes: 1 }],
          ["old_woman_standing", 272, 104, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        19,
        "“Behold, I am about to do something new,” God says. He will make a path in the wilderness and streams in the dry desert!",
        "rocky_spring_oasis",
        [
          ["fox", 266, 56, { y: 194, comes: 1 }],
          ["man_blue", 166, 108],
        ],
      ],
    ],
  },
  "ISA.11": {
    starts: { 1: 6 },
    pages: [
      [
        1,
        "Isaiah says that a new King will come from the family of Jesse, King David’s father. He will be like a green branch growing from an old stump.",
        "hill_country_olive_fig_trees",
        [["isaiah", 106, 116, { talks: true }]],
        { behind: stump(240, 188) },
      ],
      [
        2,
        "The Spirit of the LORD will rest on Him. He will be wise and strong, and He will love to obey God.",
        "hills_dusk",
        [["isaiah", 180, 120, { bows: true }]],
        { light: 180 },
      ],
      [
        4,
        "He will be fair to people who are poor, and He will stand up for people nobody notices.",
        "ancient_city_street",
        [
          ["sick_man_standing_worried", 104, 106],
          ["old_woman_standing", 178, 104, { comes: 1 }],
          ["girl_standing", 236, 84, { ...LEFT, comes: 1 }],
        ],
        { light: 170 },
      ],
      [
        9,
        "Nobody will hurt anyone there. Everyone will know the LORD, and the earth will be full of that, just as the sea is full of water.",
        "sea_of_galilee",
        [
          ["young_man_joyful_rust", 104, 108, { hops: true, start: 2 }],
          ["girl_joyful", 164, 86, { hops: true }],
          ["lamb", 212, 50, { y: 194 }],
          ["old_woman_standing", 268, 104, LEFT],
        ],
      ],
    ],
  },
  "ISA.9": {
    starts: { 1: 6 },
    pages: [
      [
        2,
        "Isaiah gives God’s people good news. “The people walking in darkness have seen a great light,” he says.",
        "desert_night",
        [
          ["man_blue", 92, 108, { comes: -1 }],
          ["young_woman_standing_blue", 154, 106, { comes: -1 }],
          ["girl_standing", 206, 84, { comes: -1 }],
          ["old_man_joyful", 266, 106, LEFT],
        ],
        { light: 180 },
      ],
      [
        3,
        "Everyone will be glad, the way people are glad when the harvest comes in!",
        "green_pasture",
        [
          ["wheat_clump", 46, 92, { y: 194, loop: "sway" }],
          ["young_man_joyful_rust", 112, 108, { hops: true, start: 2 }],
          ["grain_basket", 170, 54, { y: 194, loop: "" }],
          ["girl_joyful", 218, 86, { ...LEFT, hops: true }],
          ["young_woman_joyful_gold", 276, 106, LEFT],
          ["wheat_clump", 330, 92, { y: 194, loop: "sway" }],
        ],
      ],
      [
        7,
        "His peace will never end. He will be a good King forever, and He will always do what is right.",
        "hills_dusk",
        [
          ["isaiah", 104, 116, { talks: true }],
          ["old_woman_standing", 194, 104, LEFT],
          ["boy_standing", 244, 84, { ...LEFT, hops: true }],
          ["man_green", 300, 108, LEFT],
        ],
        { light: 104 },
      ],
    ],
  },
  "ISA.6": {
    pages: [
      [
        5,
        "Isaiah is afraid. He knows that he and his people have said wrong things, and now he has seen the King, the LORD.",
        "ancient_temple_interior",
        [["isaiah_sad", 180, 118, { bows: true }]],
        { dark: 0.2 },
      ],
      [
        7,
        "A seraph takes a glowing coal from the altar and touches Isaiah’s mouth with it. “Your sin is atoned for,” it says. God has taken his sin away.",
        "ancient_temple_interior",
        [
          ["isaiah", 116, 116],
          ["seraph", 200, 96, { y: 128, shade: false, loop: "" }],
        ],
        { behind: altar(300, 190, 0.9) + flames(300, 147, 0.5), front: coal(137, 117), light: 170 },
      ],
      [
        8,
        "God asks whom He should send with His message. Isaiah says, “Here am I. Send me!”",
        "temple_courtyard",
        [["isaiah", 180, 120, { hops: true }]],
        { light: 180 },
      ],
    ],
  },
  "1SA.17": {
    pages: [
      [
        15,
        "David’s three oldest brothers are in the army. David is the youngest. He goes back and forth, from King Saul to his father’s sheep.",
        "david_calls_his_sheep",
        [],
      ],
      [
        23,
        "David is talking with his brothers when Goliath shouts again. The soldiers run away. They are so scared!",
        "ancient_battle_armies_distance",
        [
          ["david_determined_sling", 70, 100],
          ["man_blue_sad", 128, 98],
          ["man_green_sad", 180, 98],
          ["goliath", 294, 160, { y: 190, flip: true }],
        ],
      ],
      [
        26,
        "David asks the soldiers about Goliath. Who is he, to “defy the armies of the living God”?",
        "wilderness_desert_road",
        [
          ["david_determined_sling", 96, 100],
          ["campfire", 158, 50, { y: 195, loop: "flicker" }],
          ["soldier_standing", 216, 114, LEFT],
          ["youth_rust", 268, 98, LEFT],
          ["man_green_sad", 322, 106, LEFT],
        ],
      ],
      [
        28,
        "Eliab, David’s oldest brother, is angry with him for coming. But David only asked a question.",
        "wilderness_desert_road",
        [
          ["man_blue_angry", 124, 116, { mood: "blush" }],
          ["david_sad", 220, 98, LEFT],
        ],
        { behind: tent(312, 170, 0.9) },
      ],
      [
        34,
        "David has fought lions and bears to save his father’s lambs. The LORD kept him safe then, and He will keep him safe now.",
        "green_pasture",
        [
          ["lamb", 60, 54, { y: 194 }],
          ["david_determined_sling", 130, 112],
          ["lion_fierce", 268, 108, { y: 194 }],
        ],
      ],
      [
        38,
        "Saul puts his own armor and bronze helmet on David. But David is not used to them, and he cannot walk! So he takes them off.",
        "wilderness_desert_road",
        [
          ["david_determined_sling", 118, 104],
          ["saul_sad", 216, 120, LEFT],
        ],
        { behind: tent(312, 170, 0.9) },
      ],
    ],
  },
  "PSA.34": {
    starts: { 1: 8 },
    pages: [
      [
        1,
        "David praises the LORD at all times. He wants everyone to praise Him together.",
        "green_pasture",
        [
          ["david", 112, 114, { talks: true }],
          ["man_green", 194, 110, { ...LEFT, comes: 1 }],
          ["young_woman_joyful_gold", 262, 108, { ...LEFT, comes: 1 }],
          ["boy_standing", 318, 84, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        4,
        "David was afraid. He prayed to the LORD, and the LORD answered him and took away his fears.",
        "hills_night",
        [
          ["stars", 280, 56, { y: 72, shade: false, loop: "glow" }],
          ["david", 180, 114, { bows: true }],
        ],
        { light: 180 },
      ],
      [
        5,
        "When people look to God, their faces shine with joy.",
        "green_pasture",
        [
          ["girl_joyful", 128, 94, { hops: true }],
          ["old_man_joyful", 218, 112, { ...LEFT, hops: true, start: 2 }],
        ],
        { light: 180 },
      ],
      [
        7,
        "The angel of the LORD stays close around God’s people and keeps them safe.",
        "desert_night",
        [
          ["young_woman_standing_plum", 102, 108],
          ["boy_standing", 160, 86],
          ["angel_standing", 254, 126, LEFT],
        ],
        { light: 254 },
      ],
      [
        11,
        "Come, children, and listen, David says. Do not tell lies. Do good things, and try hard to make peace.",
        "hill_country_olive_fig_trees",
        [
          ["david", 112, 114, { talks: true }],
          ["girl_standing", 200, 88, { ...LEFT, comes: 1 }],
          ["boy_standing", 256, 86, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        18,
        "When your heart is broken, the LORD is close to you.",
        "home_night",
        [
          ["young_woman_crying_plum", 134, 108, { bows: true }],
          ["lamp_on_table", 226, 64, { y: 194, loop: "" }],
        ],
        { light: 180 },
      ],
      [
        22,
        "The LORD saves the people who serve Him. They run to Him, and they are safe.",
        "ancient_fortress_gate",
        [["david", 180, 116, { comes: -1 }]],
        { light: 180 },
      ],
    ],
  },
  "HEB.13": {
    pages: [
      [
        3,
        "Remember people who are in prison, as if you were there with them.",
        "stone_hall",
        [
          ["young_man_troubled_blue", 118, 110],
          ["bread_basket", 184, 50, { y: 194, loop: "" }],
          ["old_woman_standing", 248, 106, { ...LEFT, comes: 1 }],
        ],
        { dark: 0.3 },
      ],
      [
        5,
        "Be happy with what you have. God has said, “Never will I leave you, never will I forsake you.”",
        "home_room",
        [
          ["young_woman_joyful_gold", 118, 110],
          ["bread_on_table", 184, 62, { y: 194, loop: "" }],
          ["girl_joyful", 246, 86, { ...LEFT, hops: true }],
        ],
        { light: 184 },
      ],
      [
        8,
        "“Jesus Christ is the same yesterday and today and forever.”",
        "hills_dusk",
        [["jesus", 180, 124, { talks: true }]],
        { light: 180 },
      ],
    ],
  },
  "HEB.12": {
    pages: [
      [
        12,
        "When you are tired, be strong and keep going. Help others who find it hard to walk.",
        "wilderness_desert_road",
        [
          ["man_blue", 122, 112, { comes: -1 }],
          ["sick_man_standing_worried", 192, 106, LEFT],
          ["girl_joyful", 252, 86, { ...LEFT, hops: true }],
        ],
      ],
      [
        14,
        "Try to be at peace with everyone.",
        "green_pasture",
        [
          ["man_green", 112, 110, { comes: -1 }],
          ["old_woman_standing", 182, 104],
          ["man_blue", 254, 110, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  },
  "HEB.4": {
    starts: { 1: 15 },
    pages: [
      [
        16,
        "When we need help, we can pray to God and not be afraid. He is kind, and He will help us.",
        "home_night",
        [
          ["young_man_kneeling_rust", 128, 104, { bows: true }],
          ["lamp_on_table", 222, 64, { y: 194, loop: "" }],
        ],
        { light: 222 },
      ],
    ],
  },
  "1JN.3": {
    pages: [
      [
        16,
        "How do we know what love is? “Jesus laid down His life for us,” John writes.",
        "hills_dusk",
        [["john_revelator_awe", 180, 116, { bows: true }]],
        { light: 180 },
      ],
      [
        17,
        "If someone needs help and we have something to share, love means that we share it.",
        "village_road",
        [
          ["young_woman_standing_gold", 108, 110, { comes: -1 }],
          ["bread_basket", 174, 52, { y: 194, loop: "" }],
          ["sick_man_standing_joyful", 244, 106, { ...LEFT, hops: true }],
        ],
      ],
    ],
  },
  "1JN.1": {
    starts: { 1: 5 },
    pages: [
      [
        1,
        "John was one of Jesus’ closest friends. He heard Jesus, he saw Him with his own eyes, and he touched Him with his own hands.",
        "lake_dawn",
        [
          ["jesus", 134, 122, { talks: true }],
          ["john_apostle", 226, 110, LEFT],
        ],
      ],
      [
        4,
        "“We write these things so that our joy may be complete,” John writes.",
        "home_room_2",
        [["john_revelator_writing_scroll", 180, 116]],
        { light: 180 },
      ],
      [
        7,
        "When we walk in God’s light, we are friends with each other, and Jesus makes us clean from every sin.",
        "desert_road_dawn",
        [
          ["man_blue", 82, 110],
          ["girl_joyful", 146, 86, { hops: true }],
          ["young_woman_joyful_plum", 212, 108],
          ["old_man_joyful", 284, 110, { ...LEFT, hops: true, start: 2 }],
        ],
        { light: 180 },
      ],
      [
        9,
        "If we tell God about the wrong things we have done, He will forgive us. He always keeps His promise.",
        "hills_dusk",
        [["young_man_kneeling_rust", 180, 108, { bows: true }]],
        { light: 180 },
      ],
    ],
  },
  "EPH.5": {
    starts: { 1: 25 },
    pages: [
      [
        1,
        "We are God’s children, and He loves us. So we should try to be like Him, and love other people the way Jesus loves us.",
        "green_pasture",
        [
          ["jesus", 180, 122, { talks: true }],
          ["girl_joyful", 98, 88, { hops: true }],
          ["boy_standing", 262, 86, LEFT],
        ],
        { light: 180 },
      ],
      [
        8,
        "“Walk as children of light,” Paul writes. Be good, do what is right, and tell the truth.",
        "hills_night",
        [
          ["girl_joyful", 118, 90, { comes: -1 }],
          ["lamp_on_table", 180, 60, { y: 194, loop: "" }],
          ["boy_standing", 242, 88, { ...LEFT, comes: 1 }],
        ],
        { light: 180 },
      ],
      [
        19,
        "Sing songs to the Lord, and always thank God for everything.",
        "home_room",
        [
          ["young_man_joyful_rust", 84, 110, { hops: true, start: 2 }],
          ["harp", 158, 72, { y: 194, loop: "" }],
          ["girl_joyful", 226, 86, { ...LEFT, hops: true }],
          ["young_woman_joyful_gold", 288, 108, LEFT],
        ],
      ],
    ],
  },
  "EPH.4": {
    starts: { 1: 32 },
    pages: [
      [
        1,
        "Paul is a prisoner when he writes this letter. He asks God’s people to live in a way that pleases God.",
        "stone_hall",
        [
          ["paul", 122, 114, { talks: true }],
          ["scroll_on_reading_stand", 196, 70, { y: 194, loop: "" }],
          ["soldier_standing", 278, 114, LEFT],
        ],
        { dark: 0.2 },
      ],
      [
        2,
        "Be humble and gentle, Paul says. Be patient with each other, because you love each other.",
        "home_room",
        [
          ["old_woman_standing", 128, 108, { talks: true }],
          ["boy_standing", 210, 88, LEFT],
        ],
      ],
      [
        25,
        "Do not tell lies. Tell the truth to one another.",
        "village_road",
        [
          ["man_blue", 128, 112, { talks: true }],
          ["man_green", 236, 112, LEFT],
        ],
      ],
      [
        26,
        "“Do not let the sun set upon your anger,” Paul writes. Make up before the day is over.",
        "hills_dusk",
        [
          ["boy_standing", 144, 92, { comes: -1 }],
          ["girl_standing", 216, 90, { ...LEFT, hops: true, start: 4 }],
        ],
      ],
      [
        28,
        "Do not steal. Work with your own hands, and then you will have something to share.",
        "hill_country_olive_fig_trees",
        [
          ["man_blue", 106, 112, { bows: true }],
          ["vegetable_basket", 176, 58, { y: 194, loop: "" }],
          ["sick_man_standing_joyful", 248, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        29,
        "Use words that help people and build them up.",
        "green_pasture",
        [
          ["girl_joyful", 138, 90, { talks: true }],
          ["youth_rust", 214, 98, { ...LEFT, hops: true }],
        ],
        { light: 180 },
      ],
    ],
  },
  "EPH.2": {
    starts: { 1: 8 },
    pages: [
      [
        4,
        "God is full of love and mercy. “Because of His great love for us,” Paul writes, God gives us new life with Jesus.",
        "hills_dusk",
        [["paul", 180, 118, { talks: true }]],
        { light: 180 },
      ],
      [
        10,
        "God made us, and He has good things for us to do.",
        "flat_roof_home",
        [
          ["young_woman_joyful_gold", 112, 108],
          ["bread_basket", 174, 50, { y: 194, loop: "" }],
          ["old_woman_standing", 236, 106, LEFT],
          ["girl_joyful", 294, 84, { ...LEFT, hops: true }],
        ],
      ],
      [
        14,
        "Some people used to be far apart, like people with a wall between them. Jesus brought them together and made peace.",
        "ancient_city_street",
        [
          ["man_green", 102, 110, { comes: -1 }],
          ["man_blue", 180, 110, LEFT],
          ["ethiopian_eunuch", 262, 112, { ...LEFT, comes: 1 }],
        ],
        { light: 180 },
      ],
      [
        19,
        "Now nobody has to be a stranger. We belong to God’s family!",
        "home_room_2",
        [
          ["old_man_joyful", 66, 110],
          ["young_woman_joyful_plum", 132, 108],
          ["girl_joyful", 192, 84, { hops: true }],
          ["young_man_joyful_rust", 254, 108, { ...LEFT, hops: true, start: 2 }],
          ["old_woman_standing", 314, 104, LEFT],
        ],
      ],
    ],
  },
  "JHN.16": {
    starts: { 1: 20 },
    pages: [
      [
        5,
        "Jesus tells His friends that He is going back to the Father. Their hearts are full of sadness.",
        "home_night",
        [
          ["jesus_adult_solemn", 104, 120, { talks: true }],
          ["peter_open_sad", 200, 108, { ...LEFT, shakes: true }],
          ["james_son_of_zebedee_worried", 266, 108, LEFT],
        ],
      ],
      [
        7,
        "But Jesus will send them a Helper, the Holy Spirit. “He will guide you into all truth,” Jesus says.",
        "home_night",
        [["jesus", 180, 122, { talks: true }]],
        { light: 180 },
      ],
      [
        18,
        "Jesus says that soon they will not see Him, and then they will see Him again. “We do not understand what He is saying,” they say to each other.",
        "home_night",
        [
          ["thomas", 92, 110],
          ["philip_apostle_worried", 168, 108, { talks: true }],
          ["peter_open_sad", 250, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        22,
        "“I will see you again and your hearts will rejoice, and no one will take away your joy,” Jesus says.",
        "home_night",
        [
          ["jesus", 120, 122, { talks: true }],
          ["john_apostle", 216, 108, LEFT],
          ["peter_open", 282, 108, { ...LEFT, hops: true }],
        ],
        { light: 120 },
      ],
      [
        27,
        "“The Father Himself loves you, because you have loved Me,” Jesus tells them.",
        "home_night",
        [["jesus", 180, 124, { talks: true }]],
        { light: 180 },
      ],
      [
        33,
        "“In the world you will have tribulation. But take courage; I have overcome the world!” Jesus says. Tribulation means trouble.",
        "home_night",
        [
          ["jesus", 180, 122, { talks: true }],
          ["john_apostle", 84, 106],
          ["thomas", 282, 108, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "ROM.12": {
    starts: { 1: 10 },
    pages: [
      [
        2,
        "Paul says not to just copy the world around us. Let God change the way we think.",
        "ancient_city_street",
        [["paul", 180, 118, { talks: true }]],
        { light: 180 },
      ],
      [
        6,
        "God gives each of us different gifts. Some people serve, some teach, some cheer others up, and some give.",
        "flat_roof_home",
        [
          ["servant_female_basket", 78, 108, { comes: -1 }],
          ["old_man_joyful", 152, 110, { talks: true }],
          ["boy_standing", 212, 84, LEFT],
          ["young_woman_joyful_plum", 284, 108, LEFT],
        ],
      ],
      [
        15,
        "“Rejoice with those who rejoice; weep with those who weep.”",
        "home_room_2",
        [
          ["young_woman_crying_plum", 138, 108, { shakes: true }],
          ["old_woman_grieving", 222, 104, { ...LEFT, bows: true }],
        ],
      ],
      [
        18,
        "Do your best to live at peace with everyone.",
        "green_pasture",
        [
          ["man_green", 106, 110, { comes: -1 }],
          ["boy_standing", 170, 86],
          ["man_blue", 244, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        20,
        "If someone is your enemy, be kind anyway. Give them food when they are hungry, and a drink when they are thirsty.",
        "wilderness_desert_road",
        [
          ["young_woman_standing_gold", 104, 110, { comes: -1 }],
          ["bread_basket", 166, 50, { y: 196, loop: "" }],
          ["water_pitcher", 210, 46, { y: 196, loop: "" }],
          ["man_blue", 276, 112, LEFT],
        ],
      ],
      [
        21,
        "“Do not be overcome by evil, but overcome evil with good.”",
        "hills_dusk",
        [["paul", 180, 118, { talks: true }]],
        { light: 180 },
      ],
    ],
  },
  "1CO.12": {
    starts: { 1: 14 },
    pages: [
      [
        4,
        "God’s Spirit gives people different gifts, so that they can help each other. All the gifts come from the same Spirit.",
        "early_believers_corinth_home",
        [],
      ],
      [
        15,
        "What if a foot said, “Because I am not a hand, I do not belong to the body”? It would still be part of the body!",
        "flat_roof_home",
        [["boy_standing", 180, 98, { hops: true }]],
      ],
      [
        21,
        "“The eye cannot say to the hand, ‘I do not need you.’” Every part is needed.",
        "home_room",
        [
          ["girl_standing", 132, 90, { talks: true }],
          ["old_woman_standing", 222, 108, LEFT],
        ],
      ],
      [
        26,
        "When one person is sad, everyone is sad with them. When something good happens to one person, everyone is glad!",
        "home_room_2",
        [
          ["man_blue_sad", 100, 110, { shakes: true }],
          ["young_woman_crying_rust", 182, 108, { shakes: true }],
          ["old_woman_grieving", 262, 104, LEFT],
        ],
      ],
      [
        27,
        "“Now you are the body of Christ, and each of you is a member of it,” Paul writes.",
        "ancient_city_street",
        [
          ["old_man_joyful", 56, 108, { hops: true, start: 2 }],
          ["young_woman_joyful_gold", 124, 106],
          ["girl_joyful", 182, 84, { hops: true }],
          ["man_blue", 244, 108, LEFT],
          ["ethiopian_eunuch", 312, 110, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "PHP.3": {
    starts: { 1: 14 },
    pages: [
      [
        8,
        "Paul says that knowing Jesus is better than anything else he ever had.",
        "stone_hall",
        [["paul", 180, 118, { talks: true }]],
        { dark: 0.15, light: 180 },
      ],
      [
        20,
        "“Our citizenship is in heaven,” Paul writes. One day Jesus will come from there, and we are waiting for Him.",
        "hills_dusk",
        [
          ["young_woman_standing_gold", 104, 108],
          ["girl_joyful", 164, 86, { hops: true }],
          ["man_blue", 236, 110, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "PHP.2": {
    starts: { 1: 5 },
    pages: [
      [
        14,
        "“Do everything without complaining or arguing,” Paul writes. Then you will shine like lights in the world.",
        "hills_night",
        [
          ["boy_standing", 128, 92],
          ["lamp_on_table", 184, 60, { y: 194, loop: "" }],
          ["girl_joyful", 242, 90, { ...LEFT, hops: true }],
        ],
        { light: 184 },
      ],
      [
        25,
        "Epaphroditus brought help to Paul. Then he got so sick that he almost died. But God was kind to him, and he got well! Now Paul is sending him home.",
        "stone_hall",
        [
          ["paul", 126, 114, { talks: true }],
          ["young_man_joyful_rust", 232, 110, { ...LEFT, hops: true }],
        ],
      ],
    ],
  },
  "PHP.1": {
    pages: [
      [
        3,
        "Paul thanks God every time he remembers his friends in Philippi, and he prays for them with joy.",
        "stone_hall",
        [["paul_praying", 180, 114, { bows: true }]],
        { dark: 0.25, light: 180 },
      ],
      [
        6,
        "He is sure that God, who began a good work in them, will keep on until it is finished.",
        "ancient_city_street",
        [
          ["young_woman_joyful_plum", 92, 110, { hops: true }],
          ["joshua", 164, 112],
          ["man_green", 238, 110, LEFT],
          ["girl_joyful", 298, 84, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        14,
        "Paul is in chains because he tells people about Jesus. When other believers see how brave he is, they get braver too!",
        "stone_hall",
        [
          ["paul", 128, 114, { talks: true }],
          ["soldier_standing", 246, 114, LEFT],
        ],
        { dark: 0.2 },
      ],
    ],
  },
  "PRO.17": {
    starts: { 1: 9 },
    pages: [
      [
        14,
        "Starting a fight is like letting out a flood of water. Stop before it begins.",
        "rocky_spring_oasis",
        [
          ["boy_standing", 150, 90],
          ["youth_rust", 226, 98, { ...LEFT, shakes: true }],
        ],
      ],
      [
        22,
        "A happy heart is good medicine!",
        "home_room_2",
        [
          ["girl_joyful", 130, 90, { hops: true }],
          ["old_man_joyful", 220, 112, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "PRO.15": {
    pages: [
      [
        13,
        "When your heart is happy, it shows on your face!",
        "green_pasture",
        [["girl_joyful", 180, 98, { hops: true }]],
        { light: 180 },
      ],
      [
        17,
        "A little dish of vegetables with people who love you is better than a big feast with people who hate each other.",
        "home_room",
        [
          ["old_woman_standing", 84, 106],
          ["vegetable_basket", 170, 60, { y: 194, loop: "" }],
          ["girl_joyful", 238, 86, { ...LEFT, hops: true }],
          ["boy_standing", 292, 84, LEFT],
        ],
      ],
    ],
  },
  "PRO.3": {
    starts: { 1: 5 },
    pages: [
      [
        9,
        "Honor the LORD by giving Him the first and best of what you have.",
        "hill_country_olive_fig_trees",
        [
          ["man_blue", 112, 112, { bows: true }],
          ["grain_basket", 186, 66, { y: 194, loop: "" }],
          ["vegetable_basket", 254, 58, { y: 194, loop: "" }],
        ],
        { light: 186 },
      ],
      [
        28,
        "If you can help your neighbor today, do not say, Come back tomorrow.",
        "flat_roof_home",
        [
          ["young_woman_standing_gold", 140, 110, { comes: -1 }],
          ["bread_basket", 204, 52, { y: 194, loop: "" }],
          ["old_woman_standing", 268, 106, LEFT],
        ],
      ],
    ],
  },
  "DEU.15": {
    starts: { 1: 8 },
    pages: [
      [
        14,
        "When a servant goes free, God’s people must not send that person away with nothing. They should share their animals, their grain and their wine.",
        "wilderness_desert_road",
        [
          ["young_man_joyful_rust", 96, 110, { hops: true }],
          ["lamb", 160, 56, { y: 194, comes: 1 }],
          ["grain_basket", 218, 58, { y: 194, loop: "" }],
          ["man_blue", 286, 110, LEFT],
        ],
      ],
    ],
  },
  "DEU.6": {
    starts: { 1: 5 },
    pages: [
      [
        9,
        "They can even write God’s words beside the doors of their houses, so that they see them every day.",
        "flat_roof_home",
        [
          ["man_blue", 176, 112, { talks: true }],
          ["girl_standing", 246, 86, LEFT],
          ["boy_standing", 300, 84, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        12,
        "One day they will have good houses, water to drink and plenty to eat. Then they must be careful not to forget the LORD.",
        "home_room_2",
        [
          ["man_blue", 84, 110],
          ["bread_on_table", 170, 66, { y: 194, loop: "" }],
          ["young_woman_joyful_gold", 252, 108, LEFT],
          ["girl_joyful", 312, 84, { ...LEFT, hops: true }],
        ],
      ],
      [
        20,
        "When children ask what God’s laws mean, their parents can tell them how the LORD brought them out of Egypt with His mighty hand.",
        "desert_night",
        [
          ["boy_standing", 106, 88],
          ["campfire", 170, 56, { y: 194, loop: "flicker" }],
          ["old_man_joyful", 244, 112, { ...LEFT, talks: true }],
        ],
        { light: 170 },
      ],
    ],
  },
  "JAS.5": {
    starts: { 1: 17 },
    pages: [
      [
        7,
        "Be patient, like a farmer. He plants his field, and then he waits for the rain and for the food to grow.",
        farmerWaits,
      ],
      [
        14,
        "If someone is sick, the leaders of the church should come and pray for them.",
        "home_room",
        [
          ["old_man_worried", 70, 110, { bows: true }],
          ["sick_man_ill", 188, 144, { y: 198, loop: "" }],
          ["man_blue_sad", 300, 110, { ...LEFT, comes: 1 }],
        ],
        { light: 188 },
      ],
      [18, "Then Elijah prayed again. The rain came down, and the plants grew!", elijahSeesRain],
    ],
  },
  "JAS.3": {
    starts: { 1: 5 },
    pages: [
      [
        3,
        "A small bit in a horse’s mouth can turn the whole horse. A little rudder can steer a big ship.",
        "calm_sea",
        [["man_green", 180, 98, { y: 166, shade: false }]],
        { behind: sail(180, 140, 1.05), front: boat(180, 140, 1.05) + waves("calm_waves", 164) },
      ],
      [
        10,
        "We should not praise God and then say mean things about people. God made people to be like Him.",
        "home_room",
        [
          ["boy_standing", 134, 90, { talks: true }],
          ["girl_standing", 220, 88, { ...LEFT, shakes: true }],
        ],
      ],
      [
        17,
        "The wisdom that comes from God is gentle and kind. It loves peace.",
        "green_pasture",
        [
          ["girl_joyful", 130, 90, { hops: true }],
          ["boy_standing", 188, 88],
          ["old_man_joyful", 256, 110, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "JAS.2": {
    pages: [
      [
        15,
        "What if someone has no food and no warm clothes? It does not help just to say, “stay warm and well fed.”",
        "ancient_city_street",
        [
          ["man_blue", 112, 112, { talks: true }],
          ["sick_man_standing_worried", 240, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        18,
        "When we really trust God, it shows in what we do. We help!",
        "ancient_city_street",
        [
          ["man_blue", 104, 112, { comes: -1 }],
          ["bread_basket", 172, 54, { y: 194, loop: "" }],
          ["sick_man_standing_joyful", 246, 108, { ...LEFT, hops: true, start: 4 }],
        ],
        { light: 172 },
      ],
    ],
  },
  "JAS.1": {
    starts: { 1: 5 },
    pages: [
      [
        1,
        "James writes a letter to God’s people, who live in many places far away.",
        "home_room_2",
        [
          ["old_man_joyful", 126, 114, { talks: true }],
          ["scroll_on_reading_stand", 222, 84, { y: 196, loop: "" }],
        ],
        { light: 222 },
      ],
      [
        2,
        "James tells them to be glad even when life is hard, because hard times can teach them to keep trusting God.",
        "wilderness_desert_road",
        [
          ["man_blue", 120, 112, { comes: -1 }],
          ["young_woman_standing_plum", 186, 108, { comes: -1 }],
          ["boy_standing", 242, 84, { comes: -1 }],
        ],
      ],
      [
        17,
        "“Every good and perfect gift is from above,” James writes. God our Father made the lights in the sky, and He never changes.",
        "hills_night",
        [
          ["stars", 262, 62, { y: 74, shade: false, loop: "glow" }],
          ["man_green", 118, 110],
          ["girl_joyful", 180, 86, { hops: true }],
        ],
      ],
      [
        19,
        "“Everyone should be quick to listen, slow to speak, and slow to anger.”",
        "home_room",
        [
          ["boy_standing", 124, 90],
          ["old_woman_standing", 226, 108, { ...LEFT, talks: true }],
        ],
      ],
      [
        27,
        "God wants us to take care of children who have no parents, and of women whose husbands have died.",
        "flat_roof_home",
        [
          ["young_woman_joyful_gold", 74, 108, { comes: -1 }],
          ["bread_basket", 134, 50, { y: 194, loop: "" }],
          ["old_woman_standing", 206, 106, LEFT],
          ["girl_standing", 262, 84, LEFT],
          ["boy_standing", 310, 82, LEFT],
        ],
      ],
    ],
  },
  "LEV.23": {
    starts: { 1: 2 },
    pages: [
      [
        3,
        "Every week, six days are for work. The seventh day is the Sabbath, a day to rest.",
        "wilderness_desert_road",
        [
          ["man_blue", 104, 110],
          ["young_woman_standing_gold", 170, 108],
          ["girl_standing", 226, 84, { ...LEFT, talks: true }],
        ],
        { behind: tent(296, 168, 0.8) },
      ],
      [
        5,
        "In the first month there is the Passover. Then for seven days the people eat flat bread, made without yeast.",
        "home_room",
        [
          ["man_green", 82, 110, { talks: true }],
          ["bread_on_table", 180, 72, { y: 194, loop: "" }],
          ["young_woman_joyful_plum", 272, 108, LEFT],
        ],
      ],
      [
        10,
        "When the grain is ripe, they bring the first of it to the priest. He lifts it up to the LORD.",
        "hill_country_olive_fig_trees",
        [
          ["man_blue", 92, 110, { bows: true }],
          ["wheat_clump", 172, 84, { y: 194, loop: "" }],
          ["elder_red", 258, 116, LEFT],
        ],
      ],
      [
        16,
        "Fifty days later there is another special day. They bring two loaves of bread, made from the new grain.",
        "hill_country_olive_fig_trees",
        [
          ["young_woman_standing_gold", 104, 108, { bows: true }],
          ["bread_basket", 176, 52, { y: 194, loop: "" }],
          ["elder_red", 256, 116, LEFT],
        ],
      ],
      [
        22,
        "When they cut the grain, they must leave some at the edges of the field for people who are poor, and for people from far away.",
        "green_pasture",
        [
          ["wheat_clump", 74, 88, { y: 194, loop: "" }],
          ["young_woman_standing_rust", 176, 108, { bows: true }],
          ["wheat_clump", 280, 88, { y: 194, loop: "" }],
        ],
      ],
      [
        24,
        "In the seventh month, the sound of trumpets tells everyone that it is a day of rest.",
        "wilderness_desert_road",
        [
          ["priest_marching", 84, 110],
          ["boy_standing", 146, 84, { hops: true }],
          ["young_woman_joyful_gold", 208, 108, LEFT],
        ],
        { behind: tent(296, 168, 0.8) },
      ],
      [
        27,
        "Then comes the Day of Atonement. It is a quiet, serious day. Nobody works, and the priest makes an offering for the people’s sins.",
        "desert_dusk",
        [["elder_red", 180, 120, { bows: true }]],
        { light: 180 },
      ],
      [
        40,
        "The last feast is a happy one! For seven days they bring branches from palm trees and leafy trees, and they are glad before the LORD.",
        "rocky_spring_oasis",
        [
          ["man_green", 82, 110, { talks: true }],
          ["girl_joyful", 146, 86, { hops: true }],
          ["palm_tree", 220, 118, { y: 194, loop: "" }],
          ["young_woman_joyful_plum", 294, 108, LEFT],
        ],
      ],
      [
        42,
        "All that week they live in little shelters. It helps their children remember how God led His people out of Egypt.",
        "desert_night",
        [
          ["man_blue", 122, 110, { talks: true }],
          ["boy_standing", 184, 84, { talks: true, start: 5 }],
          ["young_woman_standing_gold", 246, 108, LEFT],
        ],
      ],
      [
        44,
        "Moses tells the people about all of the LORD’s special days.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 96, 118, { talks: true }],
          ["man_green", 194, 110, LEFT],
          ["old_woman_standing", 256, 104, LEFT],
          ["girl_standing", 310, 82, LEFT],
        ],
      ],
    ],
  },
  "PSA.148": {
    starts: { 1: 13 },
    pages: [
      [
        1,
        "Praise the LORD from the sky! All the angels, praise Him!",
        "hills_night",
        [
          ["angel_standing", 92, 118],
          ["angel_standing", 180, 126],
          ["angel_standing", 268, 118, LEFT],
        ],
        { light: 180 },
      ],
      [
        3,
        "Sun and moon, praise Him! Shining stars, praise Him! God gave the command, and they were made.",
        "creation_day4_lights",
        [],
      ],
      [7, "Big sea creatures and deep, deep water, praise the LORD!", "creation_day5_fish_birds", []],
      [
        8,
        "Lightning and hail, snow and clouds, and the strong wind that does what God says, praise Him!",
        stormObeys,
      ],
      [
        9,
        "Mountains and hills, fruit trees and tall cedar trees, praise Him!",
        "hill_country_olive_fig_trees",
        [["fruit_tree", 180, 118, { y: 194, loop: "" }]],
      ],
      [
        10,
        "Wild animals and farm animals, little crawling things and flying birds, praise Him!",
        "green_pasture",
        [
          ["lion_calm", 70, 86],
          ["cow", 160, 88],
          ["lamb", 226, 58],
          ["sparrow", 278, 40, { y: 194 }],
          ["dove", 320, 48, { y: 96, shade: false, loop: "" }],
        ],
      ],
      [
        11,
        "Kings and all the people of the earth, praise Him!",
        "ancient_city_street",
        [
          ["king_red_arm_out", 94, 118, { talks: true }],
          ["queen_of_sheba_joyful", 172, 116],
          ["man_green", 240, 110, { ...LEFT, bows: true }],
          ["man_blue", 304, 110, { ...LEFT, bows: true, start: 2 }],
        ],
      ],
      [
        12,
        "Young men and young women, old people and children, praise Him together!",
        "temple_courtyard",
        [
          ["young_man_joyful_rust", 62, 110, { hops: true }],
          ["young_woman_joyful_gold", 126, 108, { hops: true, start: 1 }],
          ["old_man_joyful", 192, 110, { hops: true, start: 2 }],
          ["girl_joyful", 248, 84, { ...LEFT, hops: true, start: 3 }],
          ["boy_standing", 298, 84, { ...LEFT, hops: true, start: 4 }],
        ],
      ],
    ],
  },
  "PSA.147": {
    starts: { 1: 3 },
    pages: [
      [
        1,
        "How good it is to sing praises to our God!",
        "temple_courtyard",
        [
          ["man_green", 86, 110],
          ["young_woman_joyful_gold", 152, 108, { hops: true }],
          ["girl_joyful", 212, 84, { hops: true, start: 2 }],
          ["old_man_joyful", 276, 110, { ...LEFT, hops: true, start: 3 }],
        ],
      ],
      [
        7,
        "Give thanks to the LORD, and play for Him on the harp.",
        "flat_roof_home",
        [
          ["young_man_joyful_rust", 134, 110, { hops: true }],
          ["harp", 226, 80, { y: 194, loop: "" }],
        ],
      ],
      [
        8,
        "God covers the sky with clouds. He sends the rain, and it makes the grass grow on the hills.",
        rainAndGrass,
      ],
      [9, "God gives the animals their food. When the young ravens call, He feeds them too.", ravensFed],
      [
        13,
        "God blesses the children, and He gives His people peace.",
        "ancient_city_street",
        [
          ["boy_standing", 112, 88, { comes: -1 }],
          ["girl_joyful", 170, 88, { comes: -1 }],
          ["young_woman_standing_plum", 244, 108, LEFT],
        ],
      ],
      [
        14,
        "He fills His people with the best wheat.",
        "home_room",
        [
          ["man_blue", 104, 110, { talks: true }],
          ["grain_basket", 180, 70, { y: 194, loop: "" }],
          ["bread_on_table", 260, 64, { y: 194, loop: "" }],
        ],
      ],
      [
        16,
        "God spreads the snow like wool. Then He sends a warm wind, the snow melts, and the water flows.",
        snowMelts,
      ],
      [
        19,
        "God gave His words to His people, Israel. Praise the LORD!",
        "hill_country_olive_fig_trees",
        [
          ["man_green", 96, 110, { talks: true }],
          ["scroll_on_reading_stand", 166, 66, { y: 194, loop: "" }],
          ["boy_standing", 228, 86, { ...LEFT, comes: 1 }],
          ["young_woman_joyful_gold", 288, 108, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  },
  "PSA.103": {
    starts: { 1: 12 },
    pages: [
      [
        1,
        "David praises the LORD with everything that is in him.",
        "palace_throne",
        [
          ["harp", 104, 82, { y: 194, loop: "" }],
          ["david_king_joyful", 206, 120, { talks: true }],
        ],
      ],
      [
        3,
        "David does not want to forget the good things God does. God forgives us, and He makes sick people well.",
        "home_room",
        [
          ["sick_man_standing_joyful", 128, 108, { hops: true }],
          ["young_woman_joyful_gold", 232, 110, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        5,
        "God fills our lives with good things. He makes us feel young and strong again, like an eagle.",
        "hill_country_olive_fig_trees",
        [
          ["old_man_joyful", 128, 112, { hops: true }],
          ["boy_standing", 214, 86, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        8,
        "The LORD is kind and gentle. He is slow to get angry, and He is full of love.",
        "green_pasture",
        [["david_king_standing", 180, 120, { talks: true }]],
        { light: 180 },
      ],
      [
        11,
        "How big is God’s love? It is as high as the sky is above the earth!",
        "hills_night",
        [
          ["stars", 262, 62, { y: 74, shade: false, loop: "glow" }],
          ["girl_joyful", 134, 92, { hops: true }],
          ["boy_standing", 192, 88, { hops: true, start: 2 }],
        ],
      ],
      [
        13,
        "A good father is kind to his children. The LORD is kind to His people like that.",
        "flat_roof_home",
        [
          ["man_blue", 128, 112, { talks: true }],
          ["girl_joyful", 200, 86, { ...LEFT, comes: 1 }],
          ["boy_standing", 252, 84, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        15,
        "People are like grass and flowers. They bloom for a little while, and then the wind blows and they are gone.",
        "green_pasture",
        [
          ["wildflowers", 110, 78, { y: 194, loop: "" }],
          ["wildflowers", 252, 78, { y: 194, loop: "" }],
          ["old_woman_standing", 180, 106, { bows: true }],
        ],
      ],
      [
        17,
        "But God’s love never ends. It is for the children, and for their children too.",
        "home_room_2",
        [
          ["old_woman_standing", 78, 104],
          ["old_man_joyful", 142, 110, { talks: true }],
          ["young_woman_joyful_gold", 214, 108, LEFT],
          ["girl_joyful", 274, 84, { ...LEFT, hops: true }],
        ],
      ],
      [
        20,
        "Angels, praise the LORD! Everything He has made, everywhere, praise the LORD!",
        "hills_dusk",
        [
          ["angel_standing", 92, 116],
          ["david_king_joyful", 180, 118, { hops: true }],
          ["angel_standing", 268, 116, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "PSA.91": {
    starts: { 1: 11 },
    pages: [
      [
        1,
        "Whoever stays close to God can rest, like someone resting in the cool shade.",
        "rocky_spring_oasis",
        [
          ["palm_tree", 96, 120, { y: 192, loop: "" }],
          ["man_green", 170, 110, { comes: -1 }],
          ["girl_joyful", 226, 84, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        2,
        "We can tell the LORD, You are my safe place and my strong fort. You are my God, and I trust You.",
        "ancient_fortress_gate",
        [
          ["man_blue", 128, 112, { talks: true }],
          ["boy_standing", 196, 86, { hops: true }],
          ["girl_standing", 248, 84, LEFT],
        ],
      ],
      [4, "God covers us, the way a mother bird covers her little ones with her wings.", underHerWings],
      [
        5,
        "We do not need to be afraid of the dark at night, or of danger in the day.",
        "home_night",
        [
          ["girl_asleep", 124, 128, { y: 198, loop: "" }],
          ["lamp_on_table", 216, 64, { y: 196, loop: "" }],
          ["young_woman_standing_gold", 284, 108, LEFT],
        ],
        { light: 216 },
      ],
      [
        12,
        "The angels will hold them up, so that they do not even hurt a foot on a stone.",
        "wilderness_desert_road",
        [
          ["boy_standing", 112, 90, { comes: -1 }],
          ["girl_joyful", 164, 88, { comes: -1 }],
          ["angel_standing", 256, 126, LEFT],
        ],
        { light: 256 },
      ],
      [
        15,
        "God says that when we call to Him, He will answer. He will be with us in trouble.",
        "hills_dusk",
        [["young_man_kneeling_rust", 180, 108, { bows: true }]],
        { light: 180 },
      ],
    ],
  },
  "PSA.19": {
    starts: { 1: 2 },
    pages: [
      [
        1,
        "David looks up. The sky and everything in it tell how great God is. He made it all!",
        "hills_night",
        [
          ["stars", 92, 60, { y: 74, shade: false, loop: "glow" }],
          ["full_moon", 280, 50, { y: 70, shade: false, loop: "" }],
          ["david", 180, 114, { talks: true }],
        ],
      ],
      [
        3,
        "The sky does not use words. You cannot hear a voice. But people all over the world can see its message.",
        "sea_of_galilee",
        [
          ["man_blue", 108, 110],
          ["girl_joyful", 172, 86, { hops: true }],
          ["old_woman_standing", 244, 106, LEFT],
        ],
      ],
      [
        5,
        "Each day the sun comes up, like a runner who is glad to run his race. Everything feels its warmth.",
        sunRuns,
      ],
      [
        7,
        "God’s teaching is perfect. It makes us strong inside, and it makes us wise.",
        "home_room_2",
        [
          ["david", 122, 114, { comes: -1 }],
          ["scroll_on_reading_stand", 234, 90, { y: 196, loop: "" }],
        ],
        { light: 234 },
      ],
      [
        10,
        "God’s words are worth more than gold, and they are sweeter than honey.",
        "hill_country_olive_fig_trees",
        [["david", 180, 116, { hops: true }]],
        { light: 180 },
      ],
      [
        12,
        "David asks God to forgive the wrong things he does not even see in himself.",
        "hills_dusk",
        [["david_sad", 180, 114, { bows: true }]],
        { light: 180 },
      ],
      [
        14,
        "David prays that his words and his thoughts will please the LORD, his Rock.",
        "rocky_spring_oasis",
        [["david", 180, 116, { talks: true }]],
        { light: 180 },
      ],
    ],
  },
  "2TI.3": {
    starts: { 1: 15 },
    pages: [
      [
        16,
        "“All Scripture is God-breathed,” Paul writes. It teaches us and helps us do what is right.",
        "home_room_2",
        [
          ["timothy", 116, 116, { talks: true }],
          ["scroll_on_reading_stand", 230, 90, { y: 196, loop: "" }],
        ],
        { light: 230 },
      ],
    ],
  },
  "2TI.4": {
    starts: { 1: 7 },
    pages: [
      [
        2,
        "“Preach the word,” Paul tells him. He should always be ready, and he should be patient with people.",
        "ancient_city_street",
        [
          ["timothy", 96, 114, { talks: true }],
          ["old_man_joyful", 206, 108, LEFT],
          ["young_woman_standing_gold", 268, 106, LEFT],
          ["boy_standing", 322, 82, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        13,
        "Paul asks Timothy to come soon, and to bring his cloak and his scrolls.",
        "stone_hall",
        [
          ["paul", 132, 116, { talks: true }],
          ["scroll_on_reading_stand", 230, 84, { y: 196, loop: "" }],
        ],
        { dark: 0.2 },
      ],
      [
        17,
        "Everyone left Paul alone, but the Lord stood by him and made him strong.",
        "stone_hall",
        [["paul_praying", 180, 116, { bows: true }]],
        { dark: 0.2, light: 180 },
      ],
    ],
  },
  "2TI.1": {
    starts: { 1: 5 },
    pages: [
      [
        3,
        "Paul writes a letter to Timothy. He prays for him night and day.",
        "stone_hall",
        [["paul_praying", 180, 114, { bows: true }]],
        { dark: 0.3, light: 180 },
      ],
      [
        7,
        "“For God has not given us a spirit of fear,” Paul writes, “but of power, love, and self-control.”",
        "home_room_2",
        [["timothy", 180, 118, { hops: true }]],
        { light: 180 },
      ],
      [
        16,
        "A friend named Onesiphorus was not ashamed that Paul was in chains. He looked and looked in Rome until he found him!",
        "stone_hall",
        [
          ["paul", 126, 114],
          ["man_blue", 238, 112, { ...LEFT, comes: 1 }],
        ],
        { dark: 0.2, light: 180 },
      ],
    ],
  },
  "PRO.31": {
    starts: { 1: 28 },
    pages: [
      [
        10,
        "A good wife is worth far more than jewels. Her husband trusts her, and she is good to him every day.",
        "flat_roof_home",
        [
          ["young_woman_joyful_gold", 118, 112, { hops: true }],
          ["man_blue", 236, 112, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        15,
        "She gets up while it is still night to make food for everyone in her house.",
        "home_night",
        [
          ["young_woman_standing_gold", 116, 112, { comes: -1 }],
          ["bread_on_table", 206, 66, { y: 196, loop: "" }],
          ["lamp_on_table", 292, 66, { y: 196, loop: "" }],
        ],
        { light: 292 },
      ],
      [
        16,
        "She buys a field, and she plants a vineyard with the money she has earned.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine_growing", 82, 122, { y: 194, loop: "" }],
          ["young_woman_joyful_gold", 180, 114, { comes: -1 }],
          ["grapevine_growing", 284, 122, { y: 194, loop: "" }],
        ],
      ],
      [
        20,
        "She opens her arms to people who are poor, and she helps them.",
        "ancient_city_street",
        [
          ["young_woman_standing_gold", 104, 112, { comes: -1 }],
          ["bread_basket", 172, 50, { y: 196, loop: "" }],
          ["sick_man_sitting_begging", 262, 100, { ...LEFT, bows: true, start: 5 }],
        ],
      ],
      [21, "When it snows, she is not worried. Everyone in her family has warm clothes to wear.", warmAtHome],
      [
        26,
        "She says wise things, and she teaches others to be kind.",
        "home_room_2",
        [
          ["young_woman_standing_gold", 116, 112, { talks: true }],
          ["girl_standing", 214, 86, { ...LEFT, bows: true }],
          ["boy_standing", 276, 84, { ...LEFT, bows: true, start: 3 }],
        ],
      ],
      [
        30,
        "Being pretty does not last. But a woman who honors the LORD should be praised!",
        "green_pasture",
        [["young_woman_joyful_gold", 180, 118, { comes: -1 }]],
        { light: 180 },
      ],
    ],
  },
  "REV.7": {
    starts: { 1: 9 },
    pages: [
      [
        17,
        "“The Lamb in the center of the throne will be their shepherd.” They will never be hungry or thirsty again.",
        "rocky_spring_oasis",
        [
          ["ethiopian_eunuch", 82, 112],
          ["girl_joyful", 162, 86, { hops: true }],
          ["old_man_joyful", 232, 108, { ...LEFT, hops: true, start: 2 }],
          ["young_woman_joyful_blue", 302, 106, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "REV.5": {
    starts: { 1: 7 },
    pages: [
      [
        2,
        "“Who is worthy to break the seals and open the scroll?” a mighty angel asks. But nobody can, and John cries and cries.",
        "heaven",
        [
          ["angel_standing_serious", 180, 132, { talks: true }],
          ["john_revelator_awe", 62, 104, { mood: "cry", bows: true, start: 5 }],
        ],
      ],
      [
        5,
        "“Do not weep!” one of the elders tells him. The Lion from the family of Judah has won, and He can open it.",
        "heaven",
        [
          ["john_revelator_awe", 112, 112],
          ["elder_white", 236, 120, { ...LEFT, comes: 1, talks: true, start: 1 }],
        ],
      ],
      [
        12,
        "More angels than anyone can count sing in a loud voice, “Worthy is the Lamb who was slain!”",
        "heaven",
        [
          ["angel_standing", 40, 88, { y: 176 }],
          ["angel_standing", 108, 92, { y: 172 }],
          ["angel_standing", 252, 92, { ...LEFT, y: 172 }],
          ["angel_standing", 320, 88, { ...LEFT, y: 176 }],
          ["angel_standing", 74, 116],
          ["angel_standing", 180, 124],
          ["angel_standing", 286, 116, LEFT],
        ],
      ],
    ],
  },
  "REV.4": {
    starts: { 1: 3 },
    pages: [
      [
        1,
        "John sees a door standing open in heaven. A voice like a trumpet calls to him, “Come up here!”",
        "heaven",
        [["john_revelator_awe", 180, 118, { comes: -1 }]],
      ],
      [
        10,
        "“Worthy are You, our Lord and God,” the elders in heaven say, “for You created all things.”",
        "heaven",
        [
          ["elder_white_kneeling", 58, 100, { y: 188 }],
          ["elder_white_kneeling", 146, 88, { y: 172 }],
          ["elder_white_kneeling", 302, 100, { ...LEFT, y: 188 }],
          ["elder_white_kneeling", 222, 88, { ...LEFT, y: 172 }],
          ["crown_gold", 104, 22, { y: 190, loop: "" }],
          ["crown_gold", 184, 18, { y: 176, loop: "" }],
          ["crown_gold", 256, 22, { y: 190, loop: "" }],
        ],
      ],
    ],
  },
  "MRK.16": {
    starts: { 1: 4 },
    pages: [
      [
        3,
        "Mary Magdalene and her friends bring spices to the tomb. “Who will roll away the stone?” they wonder.",
        "hills_dusk",
        [
          ["mary_magdalene_awe", 92, 110, { comes: -1 }],
          ["young_woman_worried_blue", 180, 106, { comes: -1 }],
          ["old_woman_standing", 262, 104, { comes: -1 }],
        ],
      ],
      [
        6,
        "Someone in a white robe is there. “Do not be alarmed,” he says. “You are looking for Jesus the Nazarene, who was crucified. He has risen! He is not here!”",
        "tomb_open_without_stone",
        [
          ["mary_magdalene_awe", 66, 110],
          ["angel_standing", 180, 122, { talks: true }],
          ["young_woman_standing_blue", 296, 106, LEFT],
        ],
        { light: 180 },
      ],
      [
        8,
        "The women run away from the tomb. They are shaking, and too scared to tell anyone.",
        "desert_road_dawn",
        [
          ["young_woman_worried_blue", 122, 106, { shakes: true }],
          ["old_woman_grieving", 210, 104, { shakes: true }],
        ],
      ],
      [
        10,
        "Mary goes to tell His friends, who are crying. She says that Jesus is alive, but they do not believe her!",
        "home_room",
        [
          ["mary_magdalene_awe", 96, 112, { comes: -1, talks: true }],
          ["peter_open_sad", 212, 110, LEFT],
          ["john_apostle_sorrow", 280, 106, LEFT],
        ],
      ],
      [
        12,
        "Then Jesus comes to two of them while they are walking in the country.",
        "hill_country_olive_fig_trees",
        [
          ["man_green", 92, 110],
          ["jesus", 178, 120, { comes: -1, talks: true }],
          ["man_blue", 268, 110, LEFT],
        ],
      ],
      [
        14,
        "Later, Jesus comes to the eleven while they are eating. He asks why they did not believe.",
        "home_room",
        [
          ["jesus_adult_solemn", 90, 120, { talks: true }],
          ["bread_on_table", 168, 58, { y: 196, loop: "" }],
          ["peter_open_sad", 240, 110, { ...LEFT, shakes: true }],
          ["philip_apostle_worried", 304, 108, LEFT],
        ],
      ],
      [
        15,
        "“Go into all the world and preach the gospel to every creature,” Jesus tells them.",
        "hills_dusk",
        [
          ["jesus", 104, 124, { talks: true }],
          ["peter_open", 216, 112, LEFT],
          ["john_apostle", 282, 108, LEFT],
        ],
        { light: 104 },
      ],
      [19, "Then Jesus is taken up into heaven, and He sits down at the right hand of God.", "ascension", []],
      [
        20,
        "His friends go everywhere and tell the good news. The Lord is with them and helps them!",
        "ancient_city_street",
        [
          ["peter_open", 78, 112, { talks: true }],
          ["john_apostle", 140, 108],
          ["young_woman_joyful_gold", 222, 106, LEFT],
          ["old_man_joyful", 282, 106, { ...LEFT, hops: true, start: 2 }],
          ["girl_joyful", 330, 82, { ...LEFT, hops: true }],
        ],
      ],
    ],
  },
  "MRK.11": {
    pages: [
      [
        4,
        "They find the young donkey tied at a doorway, just as Jesus said. The people there let them take it.",
        "ancient_city_street",
        [
          ["peter_open", 82, 112, { comes: -1 }],
          ["donkey_foal", 180, 86],
          ["john_apostle", 268, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        13,
        "The next day Jesus is hungry. He sees a fig tree with lots of leaves, but there is no fruit on it. He says that nobody will ever eat from it again.",
        "green_pasture",
        [
          ["jesus_adult_solemn", 116, 120, { comes: -1 }],
          ["fig_tree_leaves", 246, 132, { y: 192, loop: "" }],
        ],
      ],
      [
        18,
        "The leaders do not like what Jesus says. But the crowd is amazed at His teaching.",
        "temple_courtyard",
        [
          ["jesus", 96, 120],
          ["young_woman_joyful_gold", 184, 106, { ...LEFT, hops: true }],
          ["man_blue_angry", 260, 110, { ...LEFT, shakes: true }],
          ["man_green_angry", 322, 110, { ...LEFT, talks: true }],
        ],
      ],
      [
        21,
        "In the morning, Peter sees the fig tree. It has dried up, all the way down to its roots! “Have faith in God,” Jesus tells them.",
        "wilderness_desert_road",
        [
          ["jesus", 120, 122, { talks: true, start: 4 }],
          ["peter_open", 236, 112, { ...LEFT, talks: true }],
        ],
      ],
      [
        25,
        "Jesus tells them to pray and believe. And when they pray, they should forgive anyone who has done them wrong.",
        "hills_dusk",
        [
          ["jesus", 108, 122, { talks: true }],
          ["john_apostle", 220, 108, LEFT],
          ["peter_open", 286, 110, LEFT],
        ],
        { light: 108 },
      ],
      [
        28,
        "“Who gave You the authority to do them?” the leaders ask. Jesus asks them a question too, and they are afraid to answer.",
        "temple_courtyard",
        [
          ["jesus_adult_solemn", 104, 120],
          ["man_blue_angry", 222, 110, { ...LEFT, talks: true }],
          ["elder_red", 290, 112, { ...LEFT, shakes: true }],
        ],
      ],
    ],
  },
  "LUK.21": {
    pages: [
      [
        5,
        "Some of the disciples say how beautiful the temple is. But Jesus tells them that one day it will all be torn down.",
        "temple_courtyard",
        [
          ["jesus_adult_solemn", 104, 120, { talks: true }],
          ["peter_open", 218, 110, LEFT],
          ["john_apostle", 284, 106, LEFT],
        ],
      ],
      [
        14,
        "Hard times will come, Jesus tells them. But they do not need to worry about what to say. He will give them the words.",
        "temple_courtyard",
        [
          ["jesus_adult_solemn", 104, 120, { talks: true }],
          ["philip_apostle_worried", 218, 110, { ...LEFT, shakes: true }],
          ["john_apostle_sorrow", 284, 106, LEFT],
        ],
      ],
      [
        27,
        "One day everyone will see Jesus coming in a cloud with great glory. “Stand up and lift up your heads,” He says.",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 104, 122, { talks: true }],
          ["peter_open", 218, 110, LEFT],
          ["john_apostle", 284, 106, LEFT],
        ],
        { light: 104 },
      ],
      [
        29,
        "“Look at the fig tree,” Jesus says. When the new leaves come out, you know that summer is near.",
        "green_pasture",
        [
          ["fig_tree_leaves", 84, 130, { y: 192, loop: "" }],
          ["jesus", 192, 120, { talks: true }],
          ["john_apostle", 290, 108, LEFT],
        ],
      ],
      [
        33,
        "“Heaven and earth will pass away, but My words will never pass away.”",
        "hills_dusk",
        [["jesus", 180, 124, { talks: true }]],
        { light: 180 },
      ],
      [
        38,
        "Every night Jesus stays on the Mount of Olives. Early in the morning, all the people come to the temple to hear Him.",
        "temple_courtyard",
        [
          ["jesus", 88, 120, { talks: true }],
          ["old_man_joyful", 194, 108, LEFT],
          ["young_woman_joyful_gold", 256, 106, { ...LEFT, comes: 1 }],
          ["boy_standing", 312, 82, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  },
  "LUK.3": {
    starts: { 1: 3 },
    pages: [
      [
        2,
        "God’s word comes to John in the wilderness. John tells everyone to turn away from doing wrong, so that God will forgive them.",
        "wilderness_desert_road",
        [
          ["john_the_baptist", 100, 118, { talks: true }],
          ["man_blue", 208, 108, { ...LEFT, comes: 1 }],
          ["young_woman_standing_gold", 268, 104, { ...LEFT, comes: 1 }],
          ["old_man_joyful", 322, 106, LEFT],
        ],
      ],
      [
        11,
        "“What then should we do?” the people ask. John tells them to share. If you have two coats, give one to someone who has none.",
        "ancient_city_street",
        [
          ["man_blue", 128, 112, { comes: -1 }],
          ["sick_man_standing_joyful", 234, 110, { ...LEFT, hops: true }],
        ],
      ],
      [
        13,
        "He tells the tax collectors to take only what is fair, and not any more.",
        "wilderness_desert_road",
        [
          ["john_the_baptist", 112, 118, { talks: true }],
          ["matthew", 232, 112, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        14,
        "He tells the soldiers not to take money from people, and to be happy with their pay.",
        "wilderness_desert_road",
        [
          ["john_the_baptist", 112, 118, { talks: true }],
          ["soldier_standing", 232, 114, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        16,
        "Some wonder if John is the Christ. He says no. “One more powerful than I will come,” he tells them.",
        "wilderness_desert_road",
        [
          ["john_the_baptist", 110, 120, { talks: true }],
          ["young_woman_standing_rust", 224, 104, LEFT],
          ["man_green", 286, 108, LEFT],
        ],
        { light: 110 },
      ],
    ],
  },
  "MAT.19": {
    pages: [
      [
        15,
        "Jesus puts His hands on the children and blesses them.",
        "flat_roof_home",
        [
          ["girl_joyful", 114, 86, { hops: true }],
          ["jesus", 178, 122],
          ["boy_standing", 236, 84, { ...LEFT, hops: true, start: 2 }],
          ["young_woman_joyful_gold", 300, 106, LEFT],
        ],
        { light: 178 },
      ],
      [
        23,
        "“It is hard for a rich man to enter the kingdom of heaven,” Jesus tells His disciples.",
        "hill_country_olive_fig_trees",
        [
          ["jesus_adult_solemn", 108, 120, { talks: true }],
          ["peter_open", 220, 112, LEFT],
          ["john_apostle", 286, 108, LEFT],
        ],
      ],
      [
        24,
        "He says it is easier for a camel to go through the eye of a needle!",
        "wilderness_desert_road",
        [["camel", 180, 126, { comes: -1 }]],
      ],
      [
        26,
        "The disciples are amazed. Then who can be saved? Jesus says, “With man this is impossible, but with God all things are possible.”",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 112, 122, { talks: true, start: 4 }],
          ["peter_open_sad", 224, 112, { ...LEFT, shakes: true }],
          ["john_apostle", 290, 108, LEFT],
        ],
        { light: 112 },
      ],
      [
        29,
        "Peter says they have left everything to follow Him. Jesus promises them much more than they gave up, and life forever with God.",
        "sea_of_galilee",
        [
          ["jesus", 106, 122, { talks: true, start: 4 }],
          ["peter_open", 214, 112, { ...LEFT, talks: true }],
          ["john_apostle", 278, 108, LEFT],
        ],
      ],
    ],
  },
  "PHM.1": {
    starts: { 1: 1 },
    pages: [
      [
        5,
        "The letter is for Philemon. Paul has heard how much he loves Jesus and all of God’s people.",
        "home_room",
        [
          ["old_man_joyful", 108, 114, { talks: true }],
          ["young_woman_standing_gold", 212, 106, LEFT],
          ["man_blue", 280, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        10,
        "Paul writes about a man named Onesimus. While Paul was in chains, Onesimus came to believe in Jesus.",
        "stone_hall",
        [
          ["paul", 126, 114, { talks: true }],
          ["young_man_standing", 236, 110, { ...LEFT, bows: true }],
        ],
        { dark: 0.2, light: 126 },
      ],
      [
        11,
        "Onesimus had been Philemon’s slave, and they have been apart for a while. Now he is a big help to Paul.",
        "stone_hall",
        [
          ["young_man_standing", 120, 110, { comes: -1 }],
          ["bread_on_table", 184, 54, { y: 196, loop: "" }],
          ["paul", 262, 114, LEFT],
        ],
        { dark: 0.2 },
      ],
      [12, "Paul loves him very much. But he sends him back to Philemon with the letter.", onesimusGoes],
      [
        16,
        "Paul asks Philemon to welcome him home, “no longer as a slave, but better than a slave, as a beloved brother.”",
        "flat_roof_home",
        [
          ["old_man_joyful", 116, 114, { hops: true, start: 4 }],
          ["young_man_joyful_rust", 226, 110, { ...LEFT, comes: 1 }],
        ],
        { light: 180 },
      ],
      [
        18,
        "If Onesimus did anything wrong or owes any money, Paul will pay for it himself. “I will repay it,” he writes.",
        "stone_hall",
        [
          ["paul", 132, 116, { talks: true }],
          ["scroll_on_reading_stand", 228, 84, { y: 196, loop: "" }],
        ],
        { light: 180 },
      ],
      [
        22,
        "Paul asks Philemon to get a room ready, because he hopes to come and see them all.",
        "home_room_2",
        [
          ["old_man_joyful", 92, 112],
          ["young_woman_joyful_gold", 158, 106, { comes: -1 }],
          ["lamp_on_table", 262, 72, { y: 196, loop: "" }],
        ],
      ],
    ],
  },
  "MRK.9": {
    pages: [
      [
        5,
        "Peter is so scared that he does not know what to say. “Rabbi, it is good for us to be here,” he says.",
        "mountain_top",
        [
          ["peter_open_sad", 106, 114, { talks: true }],
          ["john_apostle", 176, 108],
          ["james_son_of_zebedee_worried", 242, 110, { shakes: true }],
        ],
        { light: 340 },
      ],
      [
        7,
        "A cloud covers them, and a voice says, “This is My beloved Son. Listen to Him!” Then they see only Jesus.",
        "mountain_top",
        [
          ["jesus", 112, 122],
          ["peter_open", 222, 112, LEFT],
          ["john_apostle", 288, 108, LEFT],
        ],
        { light: 112 },
      ],
      [
        23,
        "“All things are possible to him who believes!” Jesus says. “I do believe; help my unbelief!” the father cries.",
        "hill_country_olive_fig_trees",
        [
          ["jesus_adult_solemn", 104, 120],
          ["man_green_sad", 216, 110, { ...LEFT, bows: true }],
          ["boy_scared", 284, 82, LEFT],
        ],
      ],
      [
        29,
        "Later, in the house, His disciples ask why they could not help the boy. Jesus tells them that it takes prayer.",
        "home_room",
        [
          ["jesus", 104, 120, { talks: true, start: 4 }],
          ["peter_open_sad", 216, 110, { ...LEFT, talks: true }],
          ["john_apostle", 282, 106, LEFT],
        ],
      ],
      [
        34,
        "On the way, the disciples argue about which one of them is the greatest. When Jesus asks about it, nobody says a word.",
        "home_room",
        [
          ["jesus_adult_solemn", 96, 120, { talks: true }],
          ["peter_open_sad", 204, 110, LEFT],
          ["john_apostle_sorrow", 262, 106, LEFT],
          ["philip_apostle_worried", 318, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        35,
        "“If anyone wants to be first, he must be the last of all and the servant of all,” Jesus says.",
        "home_room",
        [
          ["jesus_sitting_talking", 108, 112, { talks: true }],
          ["peter_open", 216, 110, LEFT],
          ["john_apostle", 280, 106, LEFT],
        ],
      ],
      [
        37,
        "Jesus has a little child stand with them. “Whoever welcomes one of these little children in My name welcomes Me,” He says.",
        "home_room",
        [
          ["boy_standing", 122, 84, { comes: -1 }],
          ["jesus", 184, 122, { talks: true, start: 4 }],
          ["peter_open", 282, 110, LEFT],
        ],
        { light: 160 },
      ],
      [
        41,
        "Even giving someone a cup of water because they belong to Jesus is something God will not forget.",
        "ancient_city_street",
        [
          ["girl_joyful", 126, 88, { comes: -1 }],
          ["water_pitcher", 180, 48, { y: 196, loop: "" }],
          ["old_man_joyful", 244, 110, LEFT],
        ],
      ],
    ],
  },
  "JHN.12": {
    starts: { 1: 3 },
    pages: [
      [
        2,
        "Jesus comes to Bethany, and His friends make Him a dinner. Martha serves the food. Lazarus is there too!",
        "home_room",
        [
          ["martha_serving", 66, 110, { comes: -1 }],
          ["bread_on_table", 150, 62, { y: 196, loop: "" }],
          ["jesus", 228, 118, LEFT],
          ["lazarus_alive_joyful", 306, 110, LEFT],
        ],
      ],
      [
        5,
        "Judas says the perfume should have been sold to help the poor. But he does not really care about the poor. He takes money from the money bag.",
        "home_room",
        [["judas_iscariot", 180, 118, { talks: true }]],
      ],
      [
        7,
        "“Leave her alone,” Jesus says. He knows that He will die soon, and that Mary has done something good.",
        "home_room",
        [
          ["jesus_adult_solemn", 122, 120, { talks: true }],
          ["judas_iscariot", 246, 114, LEFT],
        ],
      ],
      [
        9,
        "A big crowd comes to see Jesus. They want to see Lazarus too, because Jesus raised him from the dead.",
        "ancient_city_street",
        [
          ["jesus", 72, 118],
          ["lazarus_alive_joyful", 144, 110],
          ["man_blue", 224, 108, { ...LEFT, comes: 1 }],
          ["young_woman_joyful_gold", 282, 104, { ...LEFT, comes: 1 }],
          ["boy_standing", 328, 80, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        21,
        "Some Greeks come to Philip. “Sir, we want to see Jesus,” they say. Philip and Andrew go and tell Him.",
        "temple_courtyard",
        [
          ["philip_apostle", 98, 114],
          ["young_man_standing_blue", 214, 110, { ...LEFT, comes: 1 }],
          ["man_green", 280, 108, { ...LEFT, comes: 1, talks: true }],
        ],
      ],
      [
        24,
        "Jesus talks about one little seed of wheat. When it falls into the ground, it grows and makes many more. He is telling them about His death.",
        "green_pasture",
        [
          ["jesus_adult_solemn", 126, 122, { talks: true }],
          ["wheat_clump", 246, 98, { y: 194, loop: "sway" }],
        ],
      ],
      [
        28,
        "“Father, glorify Your name!” Jesus prays. A voice from heaven answers Him. Some people think it is thunder.",
        "temple_courtyard",
        [
          ["jesus_praying", 118, 118],
          ["man_blue", 230, 108, { ...LEFT, shakes: true }],
          ["old_woman_standing", 296, 104, { ...LEFT, shakes: true }],
        ],
        { light: 118 },
      ],
      [
        46,
        "“I have come into the world as a light, so that no one who believes in Me should remain in darkness.”",
        "temple_courtyard",
        [
          ["jesus", 180, 124, { talks: true }],
          ["girl_joyful", 88, 86, { hops: true }],
          ["old_man_joyful", 276, 108, LEFT],
        ],
        { dark: 0.2, light: 180 },
      ],
    ],
  },
  "DAN.10": {
    starts: { 1: 5 },
    pages: [
      [
        2,
        "Later, Daniel is sad for three whole weeks. He eats only plain food, with no meat or wine.",
        "home_room",
        [
          ["daniel_troubled", 116, 118, { shakes: true }],
          ["bread_on_table", 224, 64, { y: 196, loop: "" }],
        ],
      ],
      [
        7,
        "The men with Daniel do not see anything, but they are so scared that they run away and hide.",
        "nile_bank",
        [
          ["youth_rust_sad", 74, 100],
          ["man_green_sad", 142, 108],
          ["daniel_afraid", 270, 114],
        ],
        { light: 320 },
      ],
      [
        11,
        "A hand touches Daniel. The messenger tells him to stand up, and Daniel stands, shaking.",
        "nile_bank",
        [
          ["daniel_pale", 120, 116],
          ["angel_standing", 246, 128, { ...LEFT, talks: true }],
        ],
        { light: 246 },
      ],
      [
        12,
        "God heard Daniel’s words from the very first day, the messenger says. That is why he has come.",
        "nile_bank",
        [
          ["daniel_worried", 120, 116],
          ["angel_standing", 246, 128, { ...LEFT, talks: true }],
        ],
        { light: 246 },
      ],
      [
        19,
        "The messenger tells him to have peace and be strong. And Daniel feels strong again!",
        "nile_bank",
        [
          ["daniel_relief", 124, 120, { hops: true }],
          ["angel_standing", 246, 128, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "DAN.9": {
    starts: { 1: 21 },
    pages: [
      [
        2,
        "Daniel reads what the prophet Jeremiah wrote. Jerusalem will lie in ruins for seventy years.",
        "upper_room_windows",
        [
          ["daniel_serious", 128, 122, { talks: true }],
          ["scroll_on_reading_stand", 224, 84, { y: 196, loop: "" }],
        ],
      ],
      [
        3,
        "So Daniel turns to God and prays. He does not eat, and he wears rough cloth to show how sad he is.",
        "home_night",
        [["daniel_kneeling_prayer", 180, 120, { bows: true }]],
        { light: 180 },
      ],
      [
        18,
        "Daniel asks God to forgive them. He does not ask because the people are good, but because God is so kind.",
        "upper_room_windows",
        [["daniel_kneeling", 180, 118, { bows: true }]],
        { light: 180 },
      ],
      [
        23,
        "Gabriel tells Daniel that he is very precious to God. God sent an answer as soon as Daniel began to pray!",
        "upper_room_windows",
        [
          ["daniel_relief", 118, 120],
          ["angel_standing", 250, 128, { ...LEFT, talks: true }],
        ],
        { light: 250 },
      ],
    ],
  },
  "MAT.11": {
    starts: { 1: 2 },
    pages: [
      [
        3,
        "John’s friends come to Jesus and ask, “Are You the One who was to come, or should we look for someone else?”",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 104, 122],
          ["man_blue", 220, 110, { ...LEFT, comes: 1, talks: true }],
          ["man_green", 286, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        5,
        "Go back and tell John what you hear and see, Jesus says. “The blind receive sight, the lame walk,” and “the deaf hear.”",
        "ancient_city_street",
        [
          ["jesus", 88, 120],
          ["sick_man_standing_joyful", 190, 110, { ...LEFT, hops: true }],
          ["young_woman_joyful_gold", 254, 106, { ...LEFT, hops: true, start: 2 }],
          ["old_man_joyful", 316, 106, { ...LEFT, hops: true, start: 3 }],
        ],
      ],
      [
        9,
        "Jesus tells the people about John. “A prophet? Yes, I tell you, and more than a prophet.” God sent John to get the way ready.",
        "sea_of_galilee",
        [
          ["jesus", 104, 122, { talks: true }],
          ["young_woman_standing_rust", 206, 104, LEFT],
          ["man_green", 264, 108, LEFT],
          ["boy_standing", 320, 82, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        25,
        "Jesus prays and thanks His Father. God has shown these things to little children.",
        "green_pasture",
        [
          ["jesus_praying", 180, 120, { bows: true }],
          ["girl_joyful", 74, 86, { hops: true }],
          ["boy_standing", 286, 84, LEFT],
        ],
        { light: 180 },
      ],
      [
        28,
        "“Come to Me, all you who are weary and burdened, and I will give you rest,” Jesus says.",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 112, 124, { talks: true }],
          ["old_man_worried", 226, 108, { ...LEFT, comes: 1 }],
          ["young_woman_worried_rust", 292, 106, { ...LEFT, comes: 1 }],
        ],
        { light: 112 },
      ],
      [
        29,
        "“I am gentle and humble in heart, and you will find rest for your souls.”",
        "sea_of_galilee",
        [
          ["jesus_sitting_talking", 180, 118, { talks: true }],
          ["old_man_joyful", 72, 106],
          ["young_woman_standing_rust", 280, 106, { ...LEFT, comes: 1 }],
        ],
        { light: 180 },
      ],
    ],
  },
  "ACT.18": {
    starts: { 1: 11 },
    pages: [
      [
        2,
        "In the city of Corinth, Paul meets a man named Aquila and his wife, Priscilla.",
        "ancient_city_street",
        [
          ["paul", 90, 114],
          ["man_blue", 212, 110, { ...LEFT, comes: 1 }],
          ["young_woman_joyful_gold", 274, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        3,
        "They make tents, and so does Paul. He stays with them, and they work together.",
        "wilderness_desert_road",
        [
          ["wilderness_tents", 262, 128, { y: 192, loop: "" }],
          ["paul", 62, 112, { bows: true }],
          ["man_blue", 124, 108, { bows: true }],
          ["young_woman_standing_gold", 176, 104, LEFT],
        ],
      ],
      [
        4,
        "Every Sabbath, Paul goes to the synagogue and talks with the people. He tells them that Jesus is the Christ.",
        "stone_hall",
        [
          ["paul", 84, 114, { talks: true }],
          ["elder_red", 196, 112, LEFT],
          ["man_green", 260, 108, LEFT],
          ["old_man_joyful", 320, 106, LEFT],
        ],
      ],
      [
        9,
        "One night the Lord speaks to Paul in a vision. “Do not be afraid; keep on speaking; do not be silent. For I am with you.”",
        "home_night",
        [["paul_praying", 180, 116, { bows: true }]],
        { light: 180 },
      ],
      [
        18,
        "Then Paul says goodbye. He sails away across the sea, and Priscilla and Aquila go with him.",
        "calm_sea",
        [
          ["paul", 132, 94, { y: 168, shade: false, talks: true }],
          ["man_blue", 188, 90, { y: 168, shade: false }],
          ["young_woman_standing_gold", 236, 86, { y: 168, shade: false, flip: true }],
        ],
        { behind: sail(180, 140, 1.05), front: boat(180, 140, 1.05) + waves("calm_waves", 164) },
      ],
      [
        24,
        "In Ephesus, a man named Apollos teaches about Jesus. He speaks very well, but there is more for him to learn.",
        "stone_hall",
        [
          ["young_man_standing_blue", 92, 112, { talks: true }],
          ["old_man_joyful", 210, 108, LEFT],
          ["young_woman_standing_gold", 272, 104, LEFT],
          ["man_blue", 326, 108, LEFT],
        ],
      ],
      [
        26,
        "Priscilla and Aquila take him aside, and they help him understand God’s way even better.",
        "home_room",
        [
          ["man_blue", 74, 110],
          ["young_woman_joyful_gold", 140, 106, { talks: true }],
          ["young_man_standing_blue", 262, 110, { ...LEFT, bows: true }],
        ],
      ],
      [
        27,
        "Then Apollos goes to Achaia, and he is a big help to the believers there.",
        "ancient_city_street",
        [
          ["young_man_standing_blue", 92, 112, { comes: -1, talks: true }],
          ["man_green", 206, 108, LEFT],
          ["young_woman_standing_rust", 268, 104, LEFT],
          ["girl_joyful", 320, 82, { ...LEFT, hops: true }],
        ],
      ],
    ],
  },
  "ACT.5": {
    starts: { 41: 42 },
    pages: [
      [
        15,
        "People carry the sick out into the street on mats, hoping that Peter’s shadow will fall on them as he walks by.",
        "ancient_city_street",
        [
          ["peter_open", 82, 114, { comes: -1 }],
          ["sick_man_ill", 206, 130, { y: 198, loop: "" }],
          ["young_woman_worried_gold", 304, 104, { ...LEFT, bows: true }],
        ],
      ],
      [
        16,
        "Crowds come from the towns around Jerusalem. Every one of the sick people is healed!",
        "temple_courtyard",
        [
          ["peter_open", 78, 112],
          ["sick_man_standing_joyful", 172, 110, { ...LEFT, hops: true }],
          ["old_woman_standing", 236, 104, LEFT],
          ["boy_standing", 296, 82, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        18,
        "The high priest and his friends are jealous. They put the apostles in jail.",
        "stone_hall",
        [
          ["soldier_standing", 66, 114],
          ["peter_open_sad", 178, 110, { comes: 1 }],
          ["john_apostle_sorrow", 254, 104, { comes: 1 }],
        ],
        { hush: true, dark: 0.3 },
      ],
      [
        19,
        "In the night, an angel of the Lord opens the doors of the jail and leads them out!",
        "stone_hall",
        [
          ["peter_open", 78, 112, { goes: 1, start: 5 }],
          ["john_apostle", 142, 106, { goes: 1, start: 5 }],
          ["angel_standing", 262, 124, { ...LEFT, talks: true }],
        ],
        { dark: 0.35, light: 262 },
      ],
      [
        21,
        "“Go, stand in the temple courts,” the angel says. So as soon as the sun comes up, they are there, teaching the people.",
        "temple_courtyard",
        [
          ["peter_open", 82, 112, { talks: true }],
          ["john_apostle", 142, 106],
          ["man_green", 222, 108, LEFT],
          ["young_woman_standing_gold", 280, 104, LEFT],
          ["boy_standing", 326, 80, LEFT],
        ],
      ],
      [
        23,
        "The officers go to get them from the jail. The doors are locked and the guards are there, but nobody is inside!",
        "stone_hall",
        [
          ["soldier_standing", 98, 116, { comes: -1 }],
          ["roman_tomb_guard_a_alert", 258, 116, { ...LEFT, talks: true }],
        ],
      ],
      [
        29,
        "The leaders tell them to stop teaching about Jesus. But Peter and the others say, “We must obey God rather than men.”",
        "stone_hall",
        [
          ["peter_open", 88, 114, { talks: true, start: 5 }],
          ["john_apostle", 150, 108],
          ["man_green_angry", 246, 114, { ...LEFT, talks: true }],
          ["man_blue_angry", 312, 110, LEFT],
        ],
      ],
      [
        40,
        "The leaders listen to Gamaliel, but they have the apostles beaten first. They tell them not to speak about Jesus, and then they let them go.",
        "stone_hall",
        [
          ["man_green_angry", 84, 114, { talks: true }],
          ["peter_open_sad", 214, 110],
          ["john_apostle_sorrow", 284, 104],
        ],
        { hush: true },
      ],
      [
        41,
        "The apostles go away full of joy, because they were able to suffer for Jesus.",
        "ancient_city_street",
        [
          ["peter_open", 142, 116, { hops: true }],
          ["john_apostle", 218, 110, { ...LEFT, hops: true }],
        ],
      ],
    ],
  },
  "LUK.8": {
    starts: { 1: 23 },
    pages: [
      [
        1,
        "Jesus goes from town to town, telling the good news. His twelve disciples go with Him. Mary Magdalene and other women help too.",
        "ancient_city_street",
        [
          ["jesus", 180, 122],
          ["peter_open", 78, 110, { comes: -1 }],
          ["john_apostle", 128, 106, { comes: -1 }],
          ["young_woman_standing_rust", 246, 106, { ...LEFT, comes: 1 }],
          ["young_woman_standing_gold", 304, 106, LEFT],
        ],
      ],
      [
        5,
        "Jesus tells a story. “A farmer went out to sow his seed.” Some falls on the path, some on rocks, and some in the thorns. It cannot grow well there.",
        "sower_four_soils",
        [],
      ],
      [
        8,
        "But some seed falls on good soil, and it makes a big crop. The seed is God’s word. Good soil is like people who hear it and hold on to it.",
        { seconds: SOWS, parts: goodSoil() },
      ],
      [
        16,
        "Nobody lights a lamp and hides it under a bed, Jesus says. They put it on a stand, so that people can see the light.",
        "home_night",
        [
          ["jesus", 112, 120, { talks: true }],
          ["lamp_on_table", 200, 76, { y: 196, loop: "" }],
          ["boy_standing", 284, 84, LEFT],
        ],
        { light: 200 },
      ],
      [
        21,
        "Jesus’ mother and brothers come to see Him. “My mother and brothers are those who hear the word of God and carry it out,” He says.",
        "home_room",
        [
          ["jesus_sitting_talking", 116, 108, { talks: true }],
          ["man_green", 222, 108, { ...LEFT, comes: 1 }],
          ["mary", 284, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        22,
        "One day Jesus gets into a boat with His disciples. “Let us cross to the other side of the lake,” He says. On the way, He falls asleep.",
        "lake_dawn",
        [
          ["jesus", 106, 120, { talks: true }],
          ["peter_open", 214, 112, LEFT],
          ["john_apostle", 284, 108, LEFT],
        ],
      ],
      [
        35,
        "On the other side, Jesus helps a man who was hurt by evil spirits for a long time. He makes them leave him alone, and now the man is well.",
        "pigs_and_restored_man",
        [],
      ],
      [
        39,
        "The man wants to go with Jesus. But Jesus says, “Return home and describe how much God has done for you.” And that is just what he does!",
        "ancient_city_street",
        [
          ["sick_man_standing_joyful", 98, 112, { comes: -1, talks: true }],
          ["old_man_joyful", 202, 108, { ...LEFT, hops: true }],
          ["young_woman_joyful_gold", 262, 106, LEFT],
          ["girl_joyful", 318, 84, LEFT],
        ],
      ],
      [
        42,
        "A leader named Jairus bows down in front of Jesus. His only daughter is twelve years old, and she is dying. He begs Jesus to come.",
        "sea_of_galilee",
        [
          ["jesus_adult_solemn", 122, 120],
          ["man_green_sad", 238, 108, { ...LEFT, comes: 1, bows: true }],
        ],
      ],
      [
        44,
        "On the way, a woman who has been sick for twelve years touches the edge of Jesus’ cloak. Right away, she is well!",
        "woman_touches_cloak",
        [],
      ],
      [
        48,
        "“Daughter,” Jesus says, “your faith has healed you. Go in peace.”",
        "ancient_city_street",
        [
          ["jesus", 122, 122, { talks: true }],
          ["young_woman_joyful_plum", 232, 108, { ...LEFT, bows: true }],
        ],
        { light: 180 },
      ],
      [
        50,
        "Then someone brings very sad news. The girl has died. But Jesus says to Jairus, “Do not be afraid; just believe, and she will be healed.”",
        "ancient_city_street",
        [
          ["jesus_adult_solemn", 104, 120, { talks: true, start: 5 }],
          ["man_green_sad", 210, 108, { ...LEFT, shakes: true }],
          ["youth_rust_sad", 284, 100, { ...LEFT, comes: 1 }],
        ],
        { hush: true },
      ],
      [
        54,
        "Jesus takes her by the hand. “Child, get up!” He says. And she gets up at once!",
        "jairus_daughter_restored",
        [],
      ],
      [
        55,
        "Jesus tells them to give her something to eat. Her mother and father are so amazed!",
        "home_room",
        [
          ["man_green", 76, 110],
          ["girl_joyful", 148, 86, { hops: true }],
          ["bread_on_table", 206, 54, { y: 196, loop: "" }],
          ["jesus", 292, 118, LEFT],
        ],
      ],
    ],
  },
  "MRK.1": {
    pages: [
      [
        13,
        "Jesus goes into the wilderness for forty days. Satan tries to get Him to do wrong. Wild animals are there, and angels take care of Him.",
        "wilderness_desert_road",
        [
          ["jesus_adult_solemn", 150, 122],
          ["angel_standing", 262, 114, { ...LEFT, comes: 1 }],
          ["fox", 56, 54, { y: 194, loop: "", comes: -1 }],
        ],
        { light: 262 },
      ],
      [
        15,
        "Jesus goes to Galilee to tell the good news. “The kingdom of God is near. Repent and believe in the gospel!” He says.",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 100, 122, { talks: true }],
          ["old_man_joyful", 208, 108, LEFT],
          ["young_woman_standing_gold", 268, 106, { ...LEFT, comes: 1 }],
          ["boy_standing", 322, 82, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        17,
        "Jesus sees Simon and Andrew fishing. “Come, follow Me,” He says, “and I will make you fishers of men.” They leave their nets right away!",
        "calling_fishermen",
        [],
      ],
      [
        21,
        "On the Sabbath, Jesus teaches in the synagogue. The people are amazed at the way He teaches.",
        "stone_hall",
        [
          ["jesus", 96, 122, { talks: true }],
          ["elder_red", 206, 112, LEFT],
          ["man_green", 268, 108, LEFT],
          ["old_man_joyful", 326, 108, LEFT],
        ],
      ],
      [
        30,
        "Simon’s mother-in-law is in bed with a fever. They tell Jesus about her right away.",
        "home_room",
        [
          ["peter_open_sad", 56, 108, { talks: true }],
          ["jesus_adult_solemn", 120, 118, { comes: -1 }],
          ["old_woman_ill", 256, 138, { y: 198, loop: "" }],
        ],
      ],
      [
        31,
        "Jesus takes her hand and helps her up. The fever is gone! She gets up and starts to serve them.",
        "home_room",
        [
          ["jesus", 106, 120],
          ["old_woman_standing", 206, 106, { ...LEFT, hops: true }],
          ["peter_open", 292, 110, LEFT],
        ],
      ],
      [
        33,
        "That evening the whole town comes to the door, and Jesus heals many sick people.",
        "flat_roof_home",
        [
          ["jesus", 92, 120],
          ["sick_man_standing_joyful", 190, 108, { ...LEFT, hops: true }],
          ["young_woman_standing_gold", 252, 104, { ...LEFT, comes: 1 }],
          ["boy_standing", 310, 82, { ...LEFT, comes: 1 }],
        ],
        { dark: 0.25, light: 92 },
      ],
      [
        35,
        "Early in the morning, while it is still dark, Jesus goes out alone to pray.",
        "hills_night",
        [["jesus_praying", 180, 120, { bows: true }]],
        { light: 180 },
      ],
      [
        40,
        "A man with a skin disease comes to Jesus. “If You are willing, You can make me clean,” he begs.",
        "hill_country_olive_fig_trees",
        [
          ["jesus_adult_solemn", 118, 120],
          ["sick_man_standing_worried", 238, 108, { ...LEFT, comes: 1, bows: true }],
        ],
      ],
      [
        41,
        "Jesus cares about him so much. He reaches out and touches him. “I am willing,” He says. “Be clean!” And the man is well!",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 126, 122, { talks: true }],
          ["sick_man_standing_joyful", 228, 110, { ...LEFT, hops: true, start: 4 }],
        ],
        { light: 180 },
      ],
    ],
  },
  "JER.18": {
    starts: { 1: 3, 5: 6 },
    pages: [
      [
        2,
        "God tells Jeremiah, “Go down at once to the potter’s house.” God will give him a message there.",
        "ancient_city_street",
        [["joshua", 180, 116, { comes: -1 }]],
        { light: 180 },
      ],
      [
        8,
        "If people turn away from doing wrong, God will not send the trouble that He planned.",
        "hills_dusk",
        [["joshua", 180, 118, { talks: true }]],
        { light: 180 },
      ],
      [
        11,
        "God sends Jeremiah to ask the people to turn back to Him.",
        "temple_courtyard",
        [
          ["joshua", 98, 112, { talks: true }],
          ["elder_red", 212, 112, { ...LEFT, comes: 1 }],
          ["man_blue", 284, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        12,
        "But they say, “It is hopeless. We will follow our own plans.” They will not listen, and Jeremiah is sad.",
        "temple_courtyard",
        [
          ["joshua_sad", 98, 114],
          ["man_green_angry", 222, 112, { ...LEFT, shakes: true }],
          ["man_blue_angry", 296, 110, { ...LEFT, talks: true }],
        ],
      ],
    ],
  },
  "MAT.18": {
    starts: { 1: 2 },
    pages: [
      [
        1,
        "The disciples ask Jesus, “Who then is the greatest in the kingdom of heaven?”",
        "flat_roof_home",
        [
          ["peter_open", 66, 110, { talks: true }],
          ["james_son_of_zebedee", 130, 108],
          ["jesus", 262, 120, LEFT],
        ],
      ],
      [
        4,
        "“Therefore, whoever humbles himself like this little child is the greatest in the kingdom of heaven,” Jesus says.",
        "flat_roof_home",
        [
          ["jesus", 134, 122, { talks: true }],
          ["boy_standing", 210, 84, { ...LEFT, hops: true }],
          ["andrew", 296, 108, LEFT],
        ],
        { light: 170 },
      ],
      [
        21,
        "Peter asks how many times he should forgive someone. Seven times? No, many more times than that, Jesus tells him!",
        "hill_country_olive_fig_trees",
        [
          ["peter_open", 110, 114, { talks: true }],
          ["jesus", 240, 122, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
    ],
  },
  "MAT.25": {
    pages: [
      [
        5,
        "The bridegroom takes a long time to come. All of them get sleepy, and they fall asleep.",
        "hills_night",
        [
          ["girl_asleep", 92, 128, { y: 178, loop: "" }],
          ["girl_asleep", 262, 134, { y: 196, flip: true, loop: "" }],
          ["oil_lamp", 176, 34, { y: 176, loop: "" }],
          ["oil_lamp", 128, 34, { y: 196, loop: "" }],
        ],
      ],
      [
        6,
        "At midnight someone shouts, “Here is the bridegroom! Come out to meet him!” But five of the lamps are going out.",
        "hills_night",
        [
          ["young_woman_joyful_gold", 78, 106, { hops: true }],
          ["oil_lamp", 104, 26, { y: 152, loop: "", shade: false }],
          ["young_woman_worried_rust", 226, 106, { ...LEFT, shakes: true }],
          ["young_woman_worried_plum", 294, 106, { ...LEFT, shakes: true }],
        ],
        { light: 90 },
      ],
      [
        10,
        "While those five are away buying oil, the bridegroom comes. The five who are ready go in to the wedding feast, and the door is shut. “Therefore keep watch,” Jesus says.",
        "home_night",
        [
          ["young_man_joyful_rust", 82, 112, { comes: -1 }],
          ["young_woman_joyful_gold", 158, 106, { comes: -1 }],
          ["bread_on_table", 220, 54, { y: 196, loop: "" }],
          ["young_woman_joyful_blue", 288, 106, { ...LEFT, hops: true }],
        ],
      ],
      [
        16,
        "The first servant goes to work with his five bags of money, and he makes five more. The second one turns two into four.",
        "ancient_city_street",
        [
          ["man_blue", 108, 112, { talks: true }],
          ["grain_basket", 176, 48, { y: 196, loop: "" }],
          ["man_green", 252, 112, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        18,
        "The last servant is afraid. He digs a hole and hides his master’s money.",
        "hills_night",
        [
          ["youth_rust_sad", 150, 108, { bows: true }],
          ["stones", 224, 66, { y: 196, loop: "" }],
        ],
      ],
      [
        21,
        "After a long time the master comes back. “Well done, good and faithful servant!” he says to the first two.",
        "stone_hall",
        [
          ["elder_red", 90, 116, { talks: true }],
          ["man_blue", 206, 110, { ...LEFT, hops: true }],
          ["man_green", 276, 110, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        25,
        "“I was afraid and went out and hid your talent in the ground,” the last servant says. The master is not pleased, because he did nothing with it.",
        "stone_hall",
        [
          ["elder_red_sad", 110, 116, { talks: true, start: 4 }],
          ["youth_rust_sad", 244, 104, { ...LEFT, shakes: true }],
        ],
      ],
      [
        35,
        "Then Jesus tells what the King will say one day. “For I was hungry and you gave Me something to eat, I was thirsty and you gave Me something to drink.”",
        "home_room",
        [
          ["young_woman_joyful_gold", 92, 108, { comes: -1 }],
          ["bread_basket", 164, 50, { y: 196, loop: "" }],
          ["sick_man_standing_worried", 250, 110, { ...LEFT, bows: true }],
        ],
      ],
      [
        40,
        "“Whatever you did for one of the least of these brothers of Mine, you did for Me.”",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 180, 124, { talks: true }],
          ["girl_joyful", 92, 86, { hops: true }],
          ["old_woman_standing", 270, 104, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "ACT.20": {
    starts: { 1: 8 },
    pages: [
      [
        7,
        "The believers come together to break bread. There are many lamps in the room upstairs.",
        "home_night",
        [
          ["paul", 80, 112, { talks: true }],
          ["lamp_on_table", 156, 66, { y: 196, loop: "" }],
          ["young_woman_standing_gold", 234, 106, { ...LEFT, comes: 1 }],
          ["youth_rust", 292, 94, LEFT],
        ],
        { light: 156 },
      ],
      [
        12,
        "Everyone goes upstairs, and Paul breaks bread and talks until morning. The people take the boy home alive, and they feel so much better.",
        "home_room",
        [
          ["paul", 78, 112, { talks: true }],
          ["youth_rust", 178, 98],
          ["young_woman_joyful_gold", 246, 106, { ...LEFT, hops: true }],
          ["old_man_joyful", 312, 108, LEFT],
        ],
      ],
      [
        17,
        "On his way to Jerusalem, Paul sends for the leaders of the church in Ephesus. He wants to see them one more time.",
        "sea_of_galilee",
        [
          ["paul", 100, 114],
          ["elder_red", 212, 112, { ...LEFT, comes: 1 }],
          ["man_green", 280, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        35,
        "Paul tells them to take care of God’s people and to help the weak. “It is more blessed to give than to receive,” Jesus said.",
        "sea_of_galilee",
        [
          ["paul", 100, 116, { talks: true }],
          ["elder_red", 210, 112, LEFT],
          ["young_man_standing_blue", 274, 108, LEFT],
          ["man_green", 326, 108, LEFT],
        ],
        { light: 100 },
      ],
    ],
  },
  "ACT.8": {
    starts: { 1: 27 },
    pages: [
      [
        26,
        "An angel of the Lord tells Philip to go south, to the desert road.",
        "hill_country_olive_fig_trees",
        [
          ["philip_evangelist_scroll", 116, 114, { bows: true }],
          ["angel_standing", 244, 122, { ...LEFT, talks: true }],
        ],
        { light: 244 },
      ],
      [
        29,
        "The Spirit tells Philip to go over to the chariot. Philip runs up, and he hears the man reading from Isaiah.",
        { seconds: WALK, parts: runsUp() },
      ],
      [
        30,
        "“Do you understand what you are reading?” Philip asks. “How can I,” the man says, “unless someone guides me?”",
        "desert_road_dawn",
        [
          ["philip_evangelist_scroll", 116, 114, { talks: true }],
          ["ethiopian_eunuch_questioning", 240, 116, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
      [
        32,
        "The words tell about someone who was led away like a sheep and did not say a word. “Who is the prophet talking about?” the man asks.",
        "wilderness_desert_road",
        [["ethiopian_eunuch_questioning", 180, 122]],
      ],
      [
        35,
        "Philip starts right there, and he tells him the good news about Jesus.",
        "desert_road_dawn",
        [
          ["philip_evangelist_scroll", 116, 116, { talks: true }],
          ["ethiopian_eunuch_questioning", 236, 114, { ...LEFT, bows: true }],
        ],
        { light: 116 },
      ],
      [
        40,
        "The Spirit of the Lord takes Philip away. He goes on to other towns, and he tells the good news in every one.",
        "ancient_city_street",
        [
          ["philip_evangelist_scroll", 92, 114, { comes: -1, talks: true }],
          ["young_woman_joyful_gold", 206, 106, LEFT],
          ["man_green", 266, 108, LEFT],
          ["boy_standing", 320, 82, { ...LEFT, hops: true }],
        ],
      ],
    ],
  },
  "JHN.8": {
    starts: { 1: 3 },
    pages: [
      [
        2,
        "Early in the morning Jesus comes to the temple. All the people gather around, and He sits down to teach them.",
        "temple_courtyard",
        [
          ["jesus_sitting_talking", 110, 104, { y: 194, talks: true }],
          ["old_man_joyful", 208, 108, LEFT],
          ["young_woman_standing_gold", 268, 106, { ...LEFT, comes: 1 }],
          ["boy_standing", 320, 82, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        5,
        "“So what do You say?” they ask Jesus. They want to trick Him into saying something wrong.",
        "temple_courtyard",
        [
          ["man_blue_angry", 70, 110, { talks: true }],
          ["elder_red", 136, 112, { comes: -1 }],
          ["jesus_adult_solemn", 256, 120, LEFT],
        ],
      ],
      [
        7,
        "Jesus stands up. “Let him who is without sin among you be the first to cast a stone at her,” He says. Then He bends down and writes again.",
        "temple_courtyard",
        [
          ["jesus_adult_solemn", 180, 122, { talks: true }],
          ["young_woman_worried_rust", 84, 106],
          ["man_blue_sad", 290, 110, { ...LEFT, shakes: true }],
        ],
      ],
      [
        12,
        "Jesus speaks to the people again. “I am the light of the world,” He says. “Whoever follows Me will never walk in the darkness, but will have the light of life.”",
        "temple_courtyard",
        [
          ["jesus", 180, 124, { talks: true }],
          ["girl_joyful", 88, 86, { hops: true }],
          ["young_woman_joyful_gold", 278, 106, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "JHN.5": {
    starts: { 1: 5 },
    pages: [
      [
        3,
        "Many people lie beside the pool. Some are sick. Some cannot see, and some cannot walk.",
        "ancient_city_street",
        [
          ["sick_man_sitting_ill", 84, 100],
          ["old_woman_grieving", 170, 102],
          ["sick_man_sitting_begging", 262, 98, { ...LEFT, shakes: true }],
        ],
      ],
      [
        6,
        "Jesus sees him lying there. He knows the man has been ill for a very long time. “Do you want to get well?” He asks.",
        "ancient_city_street",
        [
          ["jesus", 96, 120, { talks: true }],
          ["sick_man_lying_ill", 236, 118, { y: 196 }],
        ],
      ],
      [
        7,
        "“I have no one to help me into the pool,” the man says. Somebody else always gets there first.",
        "ancient_city_street",
        [
          ["jesus_adult_solemn", 96, 120],
          ["sick_man_lying_ill", 236, 118, { y: 196, shakes: true }],
        ],
      ],
      [
        9,
        "He picks up his mat and walks! But it is the Sabbath, the day of rest, and some leaders do not like it.",
        "ancient_city_street",
        [
          ["sick_man_standing_joyful", 100, 112, { hops: true }],
          ["elder_red", 226, 112, { ...LEFT, talks: true }],
          ["man_blue_angry", 300, 110, { ...LEFT, shakes: true }],
        ],
      ],
      [
        14,
        "Later Jesus finds him at the temple. “See, you have been made well,” Jesus says. He tells him to stop sinning.",
        "temple_courtyard",
        [
          ["jesus", 116, 122, { comes: -1, talks: true }],
          ["sick_man_standing_joyful", 236, 110, LEFT],
        ],
        { light: 116 },
      ],
    ],
  },
  "LUK.7": {
    pages: [
      [
        2,
        "A Roman officer has a servant he cares about very much. The servant is so sick that he is about to die.",
        "home_room",
        [
          ["soldier_standing", 92, 114, { bows: true }],
          ["sick_man_ill", 234, 144, { y: 198, loop: "" }],
        ],
      ],
      [
        3,
        "Some Jewish leaders come to ask Jesus for help. They say the officer loves their people, and so Jesus goes with them.",
        "ancient_city_street",
        [
          ["elder_red", 72, 112, { talks: true }],
          ["man_blue", 140, 108, { talks: true, start: 4 }],
          ["jesus", 262, 120, LEFT],
        ],
      ],
      [
        6,
        "But the officer sends friends with a message. “I am not worthy to have You come under my roof,” he says. “But just say the word, and my servant will be healed.”",
        "ancient_city_street",
        [
          ["man_green", 86, 110, { comes: -1, talks: true, start: 4 }],
          ["young_man_standing_gold", 152, 108, { comes: -1 }],
          ["jesus", 262, 120, LEFT],
        ],
      ],
      [
        9,
        "Jesus is amazed. “I tell you, not even in Israel have I found such great faith,” He says.",
        "ancient_city_street",
        [
          ["jesus", 180, 122, { talks: true }],
          ["peter_open", 82, 110],
          ["young_woman_standing_gold", 268, 106, LEFT],
          ["boy_standing", 322, 82, { ...LEFT, hops: true }],
        ],
      ],
      [
        10,
        "When the friends get back to the house, the servant is well!",
        "home_room",
        [
          ["soldier_standing", 106, 114],
          ["sick_man_standing_joyful", 230, 112, { ...LEFT, hops: true }],
        ],
      ],
      [
        16,
        "Everyone is full of wonder, and they praise God. “A great prophet has appeared among us!” they say.",
        "ancient_fortress_gate",
        [
          ["old_man_joyful", 72, 108, { hops: true }],
          ["young_woman_joyful_gold", 138, 106, { bows: true }],
          ["man_green", 222, 108, LEFT],
          ["girl_joyful", 288, 84, { ...LEFT, hops: true }],
        ],
      ],
    ],
  },
  "LUK.24": {
    starts: { 28: 30 },
    pages: [
      [
        1,
        "Very early on Sunday morning, the women bring spices to the tomb. The stone has been rolled away!",
        "empty_tomb_sunrise",
        [
          ["young_woman_worried_gold", 92, 106, { comes: -1 }],
          ["mary_magdalene_awe", 160, 100, { comes: -1 }],
        ],
      ],
      [
        2,
        "The women go inside, but they do not find the body of the Lord Jesus. They do not know what to think.",
        "empty_tomb_sunrise",
        [
          ["mary_magdalene_awe", 96, 104, { shakes: true }],
          ["young_woman_worried_gold", 270, 108, { ...LEFT, bows: true }],
        ],
      ],
      [
        5,
        "Two men in shining clothes stand beside them. “Why do you look for the living among the dead?” they ask. “He is not here; He has risen!”",
        "tomb_open_without_stone",
        [
          ["mary_magdalene_awe", 52, 98, { bows: true }],
          ["young_woman_worried_gold", 114, 104, { bows: true }],
          ["angel_standing", 222, 116, { ...LEFT, talks: true }],
          ["angel_standing", 300, 116, LEFT],
        ],
        { light: 260 },
      ],
      [
        9,
        "The women hurry back and tell the disciples everything. But it sounds like nonsense to them, and they do not believe it.",
        "home_room",
        [
          ["young_woman_joyful_gold", 70, 108, { comes: -1 }],
          ["old_woman_standing", 134, 104, { comes: -1 }],
          ["thomas", 240, 110, { ...LEFT, shakes: true }],
          ["andrew", 306, 108, LEFT],
        ],
      ],
      [
        12,
        "Peter gets up and runs to the tomb. He bends down and sees only the linen cloths. He goes away, wondering what happened.",
        "empty_tomb_sunrise",
        [["peter_open", 96, 112, { comes: -1, bows: true }]],
      ],
      [
        17,
        "“What are you discussing so intently as you walk along?” Jesus asks. They stop, and their faces are sad.",
        "hill_country_olive_fig_trees",
        [
          ["man_green_sad", 84, 110],
          ["man_blue_sad", 156, 108],
          ["jesus", 262, 120, { ...LEFT, talks: true }],
        ],
      ],
      [
        27,
        "As they walk, Jesus explains what the Scriptures say about Him, starting with Moses and all the prophets.",
        { seconds: WALK, parts: toEmmaus() },
      ],
      [
        29,
        "“Stay with us, for it is nearly evening,” they say. So Jesus goes in to stay with them.",
        "flat_roof_home",
        [
          ["man_green", 84, 110, { talks: true }],
          ["man_blue", 154, 108],
          ["jesus", 262, 120, LEFT],
        ],
        { dark: 0.15 },
      ],
      [
        31,
        "Then Jesus is gone! “Were not our hearts burning within us as He spoke with us on the road?” they ask each other.",
        "home_night",
        [
          ["man_green", 124, 114, { talks: true }],
          ["bread_on_table", 180, 54, { y: 196, loop: "" }],
          ["man_blue", 240, 112, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
      [
        33,
        "They get up and hurry back to Jerusalem to tell the others. “The Lord has indeed risen,” everyone is saying.",
        "home_night",
        [
          ["man_green", 62, 108, { comes: -1 }],
          ["man_blue", 122, 106, { comes: -1 }],
          ["andrew", 226, 108, { ...LEFT, hops: true }],
          ["james_son_of_zebedee", 280, 106, LEFT],
          ["thomas", 330, 106, { ...LEFT, talks: true }],
        ],
      ],
      [
        42,
        "He asks if they have anything to eat. They give Him a piece of broiled fish, and He eats it in front of them.",
        "home_night",
        [
          ["jesus", 116, 120],
          ["loaves_and_fish", 180, 48, { y: 196, loop: "" }],
          ["peter_open", 246, 112, { ...LEFT, hops: true }],
          ["john_apostle", 306, 106, LEFT],
        ],
      ],
      [
        50,
        "Later Jesus leads them out near Bethany. He lifts up His hands and blesses them, and He is carried up into heaven.",
        "ascension",
        [],
      ],
      [
        52,
        "They worship Him, and they go back to Jerusalem full of joy. They are in the temple all the time, praising God.",
        "temple_courtyard",
        [
          ["peter_open", 76, 112, { hops: true }],
          ["john_apostle", 142, 108, { bows: true }],
          ["andrew", 214, 108, LEFT],
          ["young_woman_joyful_gold", 284, 106, { ...LEFT, hops: true }],
        ],
        { light: 180 },
      ],
    ],
  },
  "MAT.17": {
    starts: { 1: 2 },
    pages: [
      [
        1,
        "Jesus takes Peter, James and John up a high mountain, all by themselves.",
        "mountain_top",
        [
          ["jesus", 92, 120, { comes: -1 }],
          ["peter_open", 180, 110, { comes: -1 }],
          ["james_son_of_zebedee", 244, 108, { comes: -1 }],
          ["john_apostle", 304, 106, { comes: -1 }],
        ],
      ],
      [
        4,
        "“Lord, it is good for us to be here,” Peter says. He wants to put up three shelters: one for Jesus, one for Moses and one for Elijah.",
        "mountain_top",
        [
          ["peter_open", 100, 114, { talks: true }],
          ["jesus", 230, 122, LEFT],
        ],
        { light: 230 },
      ],
      [
        5,
        "Then a bright cloud covers them. God’s voice says, “This is My beloved Son, in whom I am well pleased. Listen to Him!”",
        "mountain_top",
        [
          ["white_cloud", 180, 150, { y: 128, loop: "", shade: false }],
          ["jesus", 180, 122],
        ],
        { light: 180 },
      ],
      [
        7,
        "The three friends fall down, very afraid. Jesus comes and touches them. “Get up,” He says. “Do not be afraid.”",
        "mountain_top",
        [
          ["jesus", 118, 122, { comes: -1, talks: true, start: 4 }],
          ["peter_open_sad", 212, 106, { ...LEFT, shakes: true }],
          ["john_apostle_sorrow", 270, 104, { ...LEFT, bows: true }],
          ["james_son_of_zebedee_worried", 324, 104, { ...LEFT, shakes: true }],
        ],
      ],
      [
        8,
        "They look up, and Jesus is the only one there.",
        "mountain_top",
        [
          ["jesus", 114, 122],
          ["peter_open", 206, 110, { ...LEFT, bows: true }],
          ["james_son_of_zebedee", 266, 106, LEFT],
          ["john_apostle", 322, 104, LEFT],
        ],
      ],
    ],
  },
  "MRK.4": {
    starts: { 1: 37 },
    pages: [
      [
        1,
        "Jesus teaches beside the sea. So many people come that He sits in a boat, and they listen from the shore.",
        { seconds: STORM, parts: teachesFromTheBoat() },
      ],
      [
        3,
        "“Listen! A farmer went out to sow his seed,” Jesus says. Some falls on the path, and the birds eat it up.",
        { seconds: SOWS, parts: birdsEat() },
      ],
      [
        5,
        "Some falls on rocky ground. It comes up fast, but it has no roots, and it dries up in the hot sun.",
        { seconds: DRIES, parts: noRoots() },
      ],
      [
        8,
        "Other seed falls on good soil, and it grows into a big crop! The seed is like God’s word, and good soil is like people who hear it and receive it.",
        { seconds: SOWS, parts: goodSoil() },
      ],
      [
        21,
        "“Does anyone bring in a lamp to put it under a basket or under a bed?” Jesus asks. “Doesn’t he set it on a stand?”",
        "home_night",
        [
          ["jesus", 116, 120, { talks: true }],
          ["lamp_on_table", 206, 76, { y: 196, loop: "" }],
          ["girl_joyful", 292, 86, LEFT],
        ],
        { light: 206 },
      ],
      [
        31,
        "God’s kingdom is like a mustard seed. It is one of the tiniest seeds, but it grows so big that birds rest in its shade.",
        "mustard_seed_and_tree",
        [],
      ],
      [
        35,
        "That evening Jesus says to His disciples, “Let us cross to the other side.”",
        "lake_dawn",
        [
          ["jesus", 106, 120, { talks: true }],
          ["peter_open", 214, 112, LEFT],
          ["john_apostle", 284, 108, LEFT],
        ],
      ],
      [
        38,
        "They wake Jesus up. “Teacher, don’t You care that we are perishing?” they cry.",
        { seconds: STORM, parts: theyWakeHim() },
      ],
      [
        41,
        "“Who is this, that even the wind and the sea obey Him?” they ask one another.",
        { seconds: STORM, parts: whoIsThis() },
      ],
    ],
  },
  "2KI.4": {
    pages: [
      [
        2,
        "“What do you have in the house?” Elisha asks. She has nothing but a jar of oil.",
        "home_room",
        [
          ["young_woman_worried_rust", 100, 110, { talks: true, start: 4 }],
          ["water_pitcher", 164, 46, { y: 196, loop: "" }],
          ["elisha", 244, 116, { ...LEFT, talks: true }],
        ],
      ],
      [
        3,
        "Elisha tells her to borrow empty jars from all her neighbors. “Do not gather just a few,” he says.",
        "ancient_city_street",
        [
          ["young_woman_standing_rust", 84, 110, { comes: -1 }],
          ["isaac", 144, 78, { comes: -1 }],
          ["water_pitcher", 192, 46, { y: 196, loop: "" }],
          ["water_pitcher", 224, 46, { y: 196, loop: "" }],
          ["old_woman_standing", 290, 104, { ...LEFT, talks: true }],
        ],
      ],
      [
        6,
        "“Bring me another,” she says to her son. But there are no more jars, and the oil stops.",
        "home_room",
        [
          ["young_woman_standing_rust", 92, 112, { talks: true }],
          ["water_pitcher", 160, 46, { y: 197, loop: "" }],
          ["water_pitcher", 194, 46, { y: 197, loop: "" }],
          ["water_pitcher", 228, 46, { y: 197, loop: "" }],
          ["samuel_boy", 286, 82, LEFT],
        ],
      ],
      [
        7,
        "“Go, sell the oil, and pay your debt,” Elisha tells her. There is enough left for her and her sons to live on!",
        "flat_roof_home",
        [
          ["elisha", 84, 116, { talks: true }],
          ["young_woman_standing_rust", 182, 110, LEFT],
          ["samuel_boy", 244, 80, LEFT],
          ["isaac", 298, 78, { ...LEFT, hops: true }],
        ],
      ],
      [
        8,
        "In another town, a kind woman asks Elisha to come in for a meal. After that, he stops there every time he passes by.",
        "home_room",
        [
          ["young_woman_joyful_plum", 88, 110],
          ["bread_on_table", 180, 56, { y: 196, loop: "" }],
          ["elisha", 272, 116, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        10,
        "She and her husband make a little room for him upstairs. It has a bed, a table, a chair and a lamp.",
        "home_room_2",
        [
          ["young_woman_joyful_plum", 84, 110],
          ["old_man_joyful", 152, 110],
          ["lamp_on_table", 256, 72, { y: 196, loop: "" }],
        ],
      ],
      [
        16,
        "Elisha wants to thank her. “At this time next year, you will hold a son in your arms,” he says. She can hardly believe it!",
        "home_room_2",
        [
          ["elisha", 112, 118, { talks: true }],
          ["young_woman_standing_plum", 236, 112, LEFT],
        ],
      ],
      [
        17,
        "The next year she has a baby boy, just as Elisha said.",
        "home_room",
        [
          ["old_man_joyful", 94, 112],
          ["baby_in_basket", 180, 76, { y: 198, loop: "" }],
          ["young_woman_joyful_plum", 262, 112, LEFT],
        ],
      ],
      [
        18,
        "The boy grows. One day he is out in the field with his father, and his head hurts very badly.",
        "green_pasture",
        [
          ["wheat_and_barley", 48, 92, { y: 194, loop: "sway" }],
          ["old_man_worried", 138, 112, { bows: true }],
          ["samuel_boy_sad", 216, 84, LEFT],
          ["wheat_and_barley", 310, 92, { y: 194, loop: "sway" }],
        ],
      ],
      [
        20,
        "A servant carries him to his mother. She holds him on her lap until noon, and then he dies.",
        "home_room",
        [
          ["young_woman_crying_plum", 88, 112],
          ["samuel_boy_ill", 224, 134, { y: 198, loop: "" }],
        ],
        { hush: true },
      ],
      [
        25,
        "She hurries on a donkey all the way to Elisha, and she holds on to his feet. He can see how sad she is.",
        "hill_country_olive_fig_trees",
        [
          ["donkey_saddled", 56, 88],
          ["young_woman_crying_plum", 146, 110, { bows: true }],
          ["elisha_sad", 246, 116, LEFT],
          ["youth_rust_sad", 312, 98, LEFT],
        ],
      ],
      [
        33,
        "Elisha goes to the boy’s room. He closes the door and prays to the LORD.",
        "home_room_2",
        [
          ["samuel_boy_ill", 132, 134, { y: 198, loop: "" }],
          ["elisha", 274, 116, { flip: true, asleep: true }],
        ],
        { light: 160 },
      ],
      [
        35,
        "The boy’s body gets warm. Then he sneezes seven times, and he opens his eyes!",
        "home_room_2",
        [
          ["elisha", 116, 118],
          ["samuel_boy", 224, 88, LEFT],
        ],
        { light: 224 },
      ],
      [
        36,
        "“Pick up your son,” Elisha tells her. She bows down to the ground. Then she takes her boy in her arms.",
        "home_room_2",
        [
          ["elisha", 84, 116],
          ["samuel_boy", 190, 86],
          ["young_woman_joyful_plum", 262, 112, { ...LEFT, bows: true }],
        ],
        { light: 220 },
      ],
    ],
  },
  "MAT.13": {
    starts: { 1: 3 },
    pages: [
      [
        2,
        "So many people come to hear Jesus that He sits in a boat, and the crowd stands on the shore.",
        { seconds: STORM, parts: teachesFromTheBoat() },
      ],
      [
        5,
        "The seed on the rocky ground grows fast. But its roots are not deep, and when the sun is hot, it dries up.",
        { seconds: DRIES, parts: noRoots() },
      ],
      [
        8,
        "“Still other seed fell on good soil and produced a crop,” Jesus says.",
        { seconds: SOWS, parts: goodSoil() },
      ],
      [
        23,
        "Jesus explains it. The good soil is like a person who hears God’s Word and understands it. Good things grow in that person’s life!",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 116, 122],
          ["peter_open", 214, 110, LEFT],
          ["john_apostle", 276, 106, LEFT],
        ],
      ],
      [
        25,
        "Jesus tells another story. A man plants good wheat. At night, while everyone is asleep, his enemy comes and plants weeds in the field!",
        { seconds: SOWS, parts: enemyComes() },
      ],
      [
        30,
        "“Let both grow together until the harvest,” the owner says. Then the good wheat will be gathered into his barn.",
        { seconds: SOWS, parts: growTogether() },
      ],
      [
        33,
        "God’s kingdom is like yeast that a woman mixes into her flour. It works all through the dough until the whole thing puffs up!",
        { seconds: RISES, parts: yeast() },
      ],
      [
        47,
        "God’s kingdom is like a net that catches all kinds of fish. The fishermen keep the good ones, and one day God’s angels will sort people out too.",
        { seconds: SORTS, parts: sortsFish() },
      ],
    ],
  },
  "LUK.9": {
    starts: { 1: 12 },
    pages: [
      [
        1,
        "Jesus calls His twelve friends together. He gives them power to make sick people well, and He sends them out to tell about God’s kingdom.",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 104, 120, { talks: true }],
          ["peter_open", 200, 110, { ...LEFT, comes: 1 }],
          ["james_son_of_zebedee", 258, 106, { ...LEFT, comes: 1 }],
          ["philip_apostle", 314, 104, LEFT],
        ],
      ],
      [
        6,
        "They go from village to village. They tell people the good news and heal them everywhere.",
        "ancient_city_street",
        [
          ["andrew", 76, 108, { comes: -1 }],
          ["john_apostle", 136, 106, { comes: -1 }],
          ["sick_man_standing_joyful", 226, 110, { ...LEFT, hops: true }],
          ["old_man_joyful", 290, 106, LEFT],
        ],
      ],
      [
        11,
        "The crowds follow Jesus to a quiet place. He welcomes them, teaches them, and heals the ones who are sick.",
        "sea_of_galilee",
        [
          ["jesus", 106, 120, { talks: true }],
          ["old_woman_standing", 200, 106, { ...LEFT, comes: 1 }],
          ["boy_standing", 252, 82, { ...LEFT, comes: 1 }],
          ["man_green", 308, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        13,
        "“You give them something to eat,” Jesus tells His friends. But they have only a little food for about five thousand men!",
        "sea_of_galilee",
        [
          ["jesus", 100, 120, { talks: true }],
          ["loaves_and_fish", 170, 52, { y: 194, loop: "" }],
          ["philip_apostle", 238, 108, { ...LEFT, shakes: true }],
          ["andrew", 298, 106, LEFT],
        ],
      ],
      [
        14,
        "“Have them sit down in groups of about fifty each,” Jesus says. So everyone sits down.",
        "green_pasture",
        [
          ["jesus", 180, 122, { talks: true }],
          ["andrew", 82, 106],
          ["philip_apostle", 274, 106, LEFT],
        ],
      ],
      [
        20,
        "One day Jesus asks His friends, “Who do you say I am?” Peter answers, “The Christ of God.”",
        "hills_dusk",
        [
          ["jesus", 124, 122],
          ["peter_open", 226, 114, { ...LEFT, talks: true, start: 4 }],
          ["john_apostle", 292, 106, LEFT],
        ],
        { light: 124 },
      ],
      [
        33,
        "“Master, it is good for us to be here,” Peter says. “Let us put up three shelters.” He does not know what to say!",
        "mountain_top",
        [
          ["peter_open", 180, 114, { talks: true }],
          ["john_apostle", 96, 106],
          ["james_son_of_zebedee", 262, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        35,
        "A cloud covers them, and a voice says, “This is My Son, whom I have chosen. Listen to Him!”",
        "mountain_top",
        [
          ["white_cloud", 180, 120, { y: 84, loop: "", shade: false }],
          ["peter_open_sad", 122, 106, { bows: true }],
          ["john_apostle_sorrow", 236, 100, { ...LEFT, bows: true }],
        ],
        { light: 180 },
      ],
      [
        36,
        "When they look again, only Jesus is there with them.",
        "mountain_top",
        [["jesus", 180, 122, { comes: -1 }]],
        { light: 180 },
      ],
      [
        47,
        "Jesus’ friends argue about who is the greatest. So Jesus has a little child stand beside Him.",
        "home_room",
        [
          ["boy_standing", 134, 84, { comes: -1 }],
          ["jesus", 196, 120],
          ["peter_open", 274, 108, LEFT],
          ["andrew", 326, 104, { ...LEFT, talks: true }],
        ],
      ],
      [
        48,
        "“Whoever welcomes this little child in My name welcomes Me,” He says. “For whoever is the least among all of you, he is the greatest.”",
        "home_room",
        [
          ["jesus", 156, 122, { talks: true }],
          ["boy_standing", 222, 86, { ...LEFT, hops: true }],
        ],
        { light: 190 },
      ],
    ],
  },
  "2SA.12": {
    pages: [
      [
        2,
        "Nathan’s story begins. There was a rich man who had a great many sheep and cows.",
        "green_pasture",
        [
          ["king_red", 92, 114, { talks: true }],
          ["cow", 186, 84, { y: 186 }],
          ["lamb", 252, 56, { y: 192 }],
          ["lamb", 314, 60, { y: 196, flip: true }],
        ],
      ],
      [
        3,
        "The poor man had only one little lamb. It grew up with his children. It ate his food, drank from his cup and slept in his arms.",
        "home_room",
        [
          ["man_green", 102, 112, { bows: true }],
          ["lamb", 176, 58, { y: 194 }],
          ["girl_joyful", 246, 84, { ...LEFT, hops: true }],
          ["boy_standing", 304, 82, LEFT],
        ],
      ],
      [
        4,
        "One day a visitor came. The rich man did not use one of his own sheep for dinner. He took the poor man’s little lamb!",
        "hills_dusk",
        [
          ["king_red", 92, 116, { goes: -1, comes: -1 }],
          ["lamb", 164, 58, { y: 194, goes: -1, comes: -1 }],
          ["man_green_sad", 256, 108, LEFT],
          ["girl_scared", 316, 82, { ...LEFT, shakes: true }],
        ],
      ],
      [
        5,
        "David is very angry. “The man who did this deserves to die!” he says. “He must pay for the lamb four times over.”",
        "palace_throne",
        [
          ["david_king_standing", 126, 118, { mood: "blush", talks: true }],
          ["elder_red", 246, 112, LEFT],
        ],
      ],
      [
        7,
        "“You are that man!” Nathan tells David. God had given him so much, but David took Uriah’s wife.",
        "palace_throne",
        [
          ["elder_red_sad", 124, 116, { talks: true }],
          ["david_king_kneeling_sorry", 240, 108, LEFT],
        ],
        { hush: true },
      ],
      [
        16,
        "Their baby gets very sick. David lies on the ground, begs God for the boy and will not eat. But on the seventh day the baby dies.",
        "palace_night",
        [["david_king_kneeling_sorry", 180, 112, { bows: true }]],
        { hush: true, dark: 0.15 },
      ],
      [
        20,
        "David gets up, washes, and goes to God’s house to worship. “I will go to him,” he says about his little boy, “but he will not return to me.”",
        "hills_dusk",
        [
          ["tabernacle_sanctuary", 244, 128, { y: 178, loop: "" }],
          ["david_king_kneeling_sorry", 106, 112, { bows: true }],
        ],
        { light: 230 },
      ],
      [
        24,
        "Later God gives David and Bathsheba another son. They name him Solomon, and the LORD loves him.",
        "home_room",
        [
          ["david_king_standing", 116, 118],
          ["baby_in_basket", 182, 60, { y: 194, loop: "" }],
          ["young_woman_joyful_plum", 248, 110, { ...LEFT, bows: true }],
        ],
        { light: 182 },
      ],
    ],
  },
  "2SA.11": {
    pages: [
      [
        6,
        "Now Bathsheba is going to have David’s baby. David wants to hide what he did, so he sends for her husband, Uriah, a soldier in his army.",
        "palace_night",
        [
          ["david_king_standing", 110, 118, { talks: true, start: 4 }],
          ["soldier_standing", 240, 116, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        9,
        "But Uriah will not go home to rest while the other soldiers are sleeping in tents. He sleeps at the palace door.",
        "palace_night",
        [["soldier_standing", 180, 116]],
        { dark: 0.2 },
      ],
      [
        18,
        "Uriah dies in the battle, and Bathsheba cries for him. Later David brings her to his house, and she becomes his wife. They have a baby boy.",
        "home_night",
        [["young_woman_crying_plum", 180, 110, { mood: "cry", bows: true }]],
        { hush: true },
      ],
    ],
  },
  "EXO.32": {
    starts: { 1: 15 },
    pages: [
      [
        1,
        "Moses has been on the mountain for a long time. The people get tired of waiting. “Come, make us gods who will go before us,” they tell Aaron.",
        "wilderness_desert_road",
        [
          ["man_blue_angry", 60, 108],
          ["young_woman_worried_rust", 128, 104],
          ["man_green", 192, 108],
          ["elder_red_sad", 290, 114, LEFT],
        ],
        { behind: tent(318, 166, 0.8) },
      ],
      [
        2,
        "Aaron tells them to bring him their gold earrings. Everyone takes them off and gives them to him.",
        "wilderness_desert_road",
        [
          ["elder_red_sad", 92, 114],
          ["young_woman_standing_gold", 190, 106, LEFT],
          ["youth_rust", 254, 94, LEFT],
          ["man_blue", 314, 108, LEFT],
        ],
      ],
      [
        4,
        "Aaron makes the gold into a calf. The people say that this is the god who brought them out of Egypt! But it is only a thing they made.",
        "wilderness_desert_road",
        [
          ["elder_red_sad", 62, 110],
          ["gold_calf", 172, 104, { y: 194, loop: "" }],
          ["man_green", 268, 106, LEFT],
          ["young_woman_standing_gold", 324, 104, LEFT],
        ],
      ],
      [
        6,
        "The next day they bring gifts to the calf. They eat and drink and dance around it.",
        "wilderness_desert_road",
        [
          ["young_man_joyful_rust", 56, 104],
          ["young_woman_joyful_gold", 114, 102],
          ["gold_calf", 188, 100, { y: 194, loop: "" }],
          ["young_man_joyful_rust", 262, 104, LEFT],
          ["young_woman_joyful_blue", 318, 102, LEFT],
        ],
      ],
      [
        7,
        "God sees what they are doing, and He is angry. He tells Moses to go down at once.",
        "desert_dusk",
        [
          ["mount_sinai", 262, 180, { y: 172, loop: "" }],
          ["moses_staff_worried", 110, 118],
        ],
        { light: 110 },
      ],
      [
        11,
        "Moses begs God to forgive the people. He asks God to remember His promise to Abraham, Isaac and Israel. And God does not destroy them.",
        "desert_dusk",
        [["moses_kneeling_prayer", 180, 114]],
        { light: 180 },
      ],
      [
        17,
        "Joshua hears shouting in the camp. He thinks it is a battle! But Moses says, “I hear the sound of singing!”",
        "desert_dusk",
        [
          ["joshua_puzzled", 112, 114],
          ["moses_angry_tablets", 236, 124, LEFT],
        ],
      ],
      [
        20,
        "Moses burns the gold calf in the fire and grinds it into powder. He throws the powder on the water, and makes the people drink it.",
        "desert_dusk",
        [
          ["moses_staff_angry", 92, 118],
          ["campfire", 180, 66, { y: 194 }],
          ["man_blue_sad", 262, 108, LEFT],
          ["youth_rust_sad", 318, 92, LEFT],
        ],
      ],
      [
        21,
        "Moses asks Aaron why he let the people do this. Aaron says, “And when I threw it into the fire, out came this calf!” But that is not the whole truth.",
        "desert_dusk",
        [
          ["moses_staff_angry", 120, 118],
          ["elder_red_sad", 240, 114, LEFT],
        ],
      ],
      [
        30,
        "The next day Moses tells the people, “You have committed a great sin.” He will go up to the LORD again for them.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 84, 120],
          ["man_blue_sad", 182, 108, LEFT],
          ["young_woman_crying_plum", 246, 106, { flip: true, mood: "cry" }],
          ["man_green_sad", 312, 108, LEFT],
        ],
        { hush: true },
      ],
      [
        32,
        "Moses tells God about the great wrong the people did. He begs God to forgive their sin.",
        "desert_dusk",
        [["moses_kneeling_prayer", 180, 116]],
        { light: 180 },
      ],
    ],
  },
  "GEN.22": {
    pages: [
      [
        4,
        "On the third day, Abraham sees the place far away. “Stay here with the donkey,” he tells his servants. “The boy and I will go over there to worship, and then we will return to you.”",
        "hill_country_olive_fig_trees",
        [
          ["man_blue", 46, 104, { comes: -1 }],
          ["donkey_saddled", 118, 84, { comes: -1 }],
          ["youth_rust", 184, 94, { comes: -1 }],
          ["abraham", 252, 116, { comes: -1 }],
          ["boy_standing", 316, 84, { comes: -1 }],
        ],
      ],
      [
        15,
        "The angel calls to Abraham again. God will bless him. His family will be as many as the stars in the sky and the sand by the sea.",
        "hills_night",
        [
          ["abraham", 150, 118],
          ["boy_standing", 218, 86],
        ],
        { front: starlight(34, 80) },
      ],
      [
        18,
        "“And through your offspring all nations of the earth will be blessed, because you have obeyed My voice,” God says.",
        "hill_country_olive_fig_trees",
        [["abraham_praying", 180, 110]],
        { light: 180 },
      ],
      [
        19,
        "Abraham goes back to his servants, and they set out for home together.",
        "wilderness_desert_road",
        [
          ["abraham", 88, 116, { comes: -1 }],
          ["boy_standing", 154, 86, { comes: -1 }],
          ["donkey_saddled", 222, 84, { comes: -1 }],
          ["man_blue", 286, 104, { comes: -1 }],
          ["youth_rust", 332, 92, { comes: -1 }],
        ],
      ],
    ],
  },
  "EXO.16": {
    pages: [
      [
        4,
        "“Behold, I will rain down bread from heaven for you,” the LORD tells Moses. Each day the people can go out and gather enough for that day.",
        "wilderness_desert_road",
        [["moses_staff_solemn", 180, 120]],
        { light: 180, behind: tent(312, 168, 0.9) },
      ],
      [
        15,
        "“What is it?” the people ask each other. They have never seen it before! Moses tells them, “It is the bread that the LORD has given you to eat.”",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 84, 118, { talks: true, start: 3 }],
          ["young_woman_standing_gold", 182, 108, { ...LEFT, talks: true }],
          ["man_green", 252, 108, LEFT],
          ["girl_standing", 314, 84, { ...LEFT, hops: true }],
        ],
        { behind: tent(330, 160, 0.8) },
      ],
      [
        19,
        "Moses tells them not to keep any until morning. Some people do it anyway, and it goes bad and smells! Moses is upset with them.",
        "desert_road_dawn",
        [
          ["moses_staff_solemn", 88, 118, { talks: true }],
          ["bread_basket", 172, 48, { y: 194, loop: "" }],
          ["man_blue_sad", 240, 108, LEFT],
          ["youth_rust_sad", 306, 94, LEFT],
        ],
      ],
      [
        22,
        "On the sixth day they gather twice as much. The seventh day is the Sabbath, a day to rest. This time the bread stays good until morning!",
        "wilderness_desert_road",
        [
          ["young_woman_joyful_blue", 92, 108, { comes: -1 }],
          ["bread_basket", 152, 50, { y: 194, loop: "" }],
          ["bread_basket", 200, 50, { y: 194, loop: "" }],
          ["man_green", 262, 110, { ...LEFT, comes: 1 }],
          ["girl_joyful", 322, 82, { ...LEFT, hops: true, start: 3 }],
        ],
        { behind: tent(50, 166, 0.9) },
      ],
      [
        31,
        "They call the bread manna. It is white, and it tastes like wafers made with honey.",
        "wilderness_desert_road",
        [
          ["girl_joyful", 112, 88, { hops: true }],
          ["bread_basket", 176, 50, { y: 196, loop: "" }],
          ["boy_standing", 238, 84, { ...LEFT, hops: true, start: 2 }],
          ["old_woman_standing", 302, 106, LEFT],
        ],
        { behind: tent(60, 166, 0.9) },
      ],
      [
        35,
        "God gives His people manna for forty years, until they come to the land where they will live.",
        "desert_road_dawn",
        [
          ["moses_staff_solemn", 70, 118, { comes: -1 }],
          ["elder_red", 148, 106, { comes: -1 }],
          ["young_woman_standing_blue", 214, 106, { comes: -1 }],
          ["boy_standing", 270, 82, { comes: -1 }],
          ["man_green", 322, 104, { comes: -1 }],
        ],
        { light: 180 },
      ],
    ],
  },
  "EXO.17": {
    starts: { 1: 5, 8: 12 },
    pages: [
      [
        2,
        "The people travel on, but there is no water to drink. “Give us water to drink,” they tell Moses. They are thirsty and upset.",
        "desert_dusk",
        [
          ["moses_staff_solemn", 78, 118],
          ["man_blue_angry", 180, 108, { ...LEFT, talks: true }],
          ["young_woman_worried_rust", 248, 106, { ...LEFT, talks: true, start: 2.5 }],
          ["youth_rust_sad", 312, 94, LEFT],
        ],
      ],
      [
        4,
        "Moses cries out to the LORD, “What should I do with these people?”",
        "desert_dusk",
        [["moses_kneeling_prayer", 180, 112, { bows: true }]],
        { light: 180 },
      ],
      [
        8,
        "Now the people of Amalek come to fight against God’s people.",
        "ancient_battle_armies_distance",
        [],
      ],
      [
        9,
        "Moses tells Joshua to choose some men and go out to fight. Moses will stand on top of the hill with God’s staff.",
        "desert_dusk",
        [
          ["moses_staff_solemn", 120, 118, { talks: true }],
          ["joshua_armored_neutral", 238, 116, LEFT],
        ],
      ],
      [
        10,
        "Joshua does what Moses says. Moses, Aaron and Hur climb to the top of the hill.",
        "desert_hills",
        [
          ["elder_red", 92, 104, { comes: -1 }],
          ["moses_staff_solemn", 172, 116, { comes: -1 }],
          ["man_blue", 250, 102, { comes: -1 }],
        ],
      ],
      [
        11,
        "When Moses holds up his hands, God’s people win. When he lets them down, Amalek wins. His arms get so tired!",
        "desert_dusk",
        [["moses_staff_raised", 180, 120, { shakes: true }]],
        { light: 180 },
      ],
      [
        13,
        "Moses’ hands stay up until the sun goes down. Joshua and his men win the battle!",
        "desert_dusk",
        [
          ["joshua_armored_battle_ready", 126, 118, { hops: true }],
          ["soldier_standing", 220, 110, { hops: true, start: 2 }],
          ["youth_rust", 296, 96, { ...LEFT, hops: true }],
        ],
      ],
      [
        15,
        "The battle is won. Moses builds an altar and names it The LORD Is My Banner.",
        "desert_road_dawn",
        [
          ["moses_staff_solemn", 100, 118, { bows: true }],
          ["joshua_armored_neutral", 288, 116, { ...LEFT, comes: 1 }],
        ],
        { behind: altar(194, 188, 1), light: 194 },
      ],
    ],
  },
  "2KI.23": {
    pages: [
      [
        1,
        "King Josiah calls all the people together, from the smallest to the greatest. They go up to God’s temple.",
        "temple_courtyard",
        [
          ["solomon", 74, 118],
          ["elder_red", 146, 108, { comes: -1 }],
          ["young_woman_standing_blue", 212, 106, { ...LEFT, comes: 1 }],
          ["boy_standing", 266, 82, { ...LEFT, comes: 1 }],
          ["man_green", 320, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        2,
        "The king reads all the words of the scroll out loud, so everyone can hear God’s Word.",
        "temple_courtyard",
        [
          ["elder_red", 46, 102],
          ["solomon", 128, 118, { talks: true }],
          ["scroll_on_reading_stand", 190, 66, { y: 194, loop: "" }],
          ["old_woman_standing", 256, 104, LEFT],
          ["girl_standing", 312, 82, LEFT],
        ],
      ],
      [
        3,
        "He promises to follow the LORD with all his heart and all his soul. All the people promise too.",
        "temple_courtyard",
        [
          ["solomon", 100, 118, { talks: true }],
          ["man_green", 190, 108, { ...LEFT, bows: true, start: 4 }],
          ["young_woman_standing_gold", 254, 106, { ...LEFT, bows: true, start: 5 }],
          ["youth_rust", 314, 94, { ...LEFT, bows: true, start: 4 }],
        ],
        { light: 100 },
      ],
      [
        4,
        "Then Josiah clears the false gods out of the temple, and out of the whole land.",
        "stone_hall",
        [
          ["solomon", 92, 118, { talks: true }],
          ["man_blue", 192, 108, { bows: true }],
          ["stones_bare", 246, 58, { y: 194, loop: "" }],
          ["elder_red", 308, 108, LEFT],
        ],
      ],
      [
        21,
        "He tells everyone to keep the Passover, just as it is written in the scroll. There has not been a Passover like it for hundreds of years!",
        "home_night",
        [
          ...seated(["man_blue", 96], ["young_woman_joyful_blue", 162], ["old_man_joyful", 228]),
          feast("feast_table", 164),
          ["girl_joyful", 316, 84, { ...LEFT, hops: true }],
        ],
      ],
      [
        25,
        "There was never another king like Josiah, who turned to the LORD with all his heart, all his soul and all his strength.",
        "temple_courtyard",
        [["solomon", 180, 122, { bows: true }]],
        { light: 180 },
      ],
    ],
  },
  "LUK.18": {
    starts: { 35: 40 },
    pages: [
      [
        35,
        "A blind man sits beside the road. He hears that Jesus is passing by, and he calls out, “Jesus, Son of David, have mercy on me!”",
        "ancient_fortress_gate",
        [["bartimaeus_calling", 180, 114, { shakes: true }]],
      ],
      [
        17,
        "“Anyone who does not receive the kingdom of God like a little child will never enter it,” Jesus says.",
        "flat_roof_home",
        [
          ["boy_standing", 96, 84, { hops: true, start: 2 }],
          ["jesus", 176, 120, { talks: true }],
          ["girl_joyful", 250, 84, { ...LEFT, hops: true }],
          ["young_woman_standing_blue", 312, 106, LEFT],
        ],
        { light: 176 },
      ],
      [
        24,
        "It is hard for the rich to enter God’s kingdom, Jesus says. It is easier for a camel to go through the eye of a needle!",
        "wilderness_desert_road",
        [
          ["jesus", 62, 120, { talks: true }],
          ["peter_open", 124, 110, { start: 1 }],
          ["andrew", 178, 106],
          ["camel", 280, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        26,
        "“Who then can be saved?” the people ask. Jesus says, “What is impossible with man is possible with God.”",
        "wilderness_desert_road",
        [
          ["jesus", 104, 120, { talks: true }],
          ["man_green", 206, 112, { ...LEFT, shakes: true }],
          ["young_woman_standing_gold", 268, 106, LEFT],
          ["peter_open", 326, 106, LEFT],
        ],
        { light: 104 },
      ],
      [
        39,
        "People tell the blind man to be quiet. But he calls out even louder, “Son of David, have mercy on me!”",
        "ancient_fortress_gate",
        [
          ["man_blue_angry", 62, 108, { talks: true }],
          ["elder_red", 126, 106],
          ["bartimaeus_calling", 240, 110, { ...LEFT, shakes: true }],
        ],
      ],
      [
        41,
        "“What do you want Me to do for you?” Jesus asks. “Lord,” he says, “let me see again.”",
        "ancient_fortress_gate",
        [
          ["jesus", 116, 120, { talks: true }],
          ["bartimaeus_blind", 236, 112, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        43,
        "Everyone who sees it praises God!",
        "ancient_city_street",
        [
          ["jesus", 82, 120],
          ["bartimaeus_sees", 160, 110, { hops: true }],
          ["young_woman_joyful_gold", 226, 108, LEFT],
          ["old_man_joyful", 284, 106, { ...LEFT, hops: true, start: 3 }],
          ["girl_joyful", 332, 82, { ...LEFT, hops: true, start: 2 }],
        ],
        { light: 160 },
      ],
    ],
  },
  "LUK.17": {
    starts: { 11: 12 },
    pages: [
      [
        11,
        "Jesus is on His way to Jerusalem. He walks along between two lands, Samaria and Galilee, and He comes to a village.",
        { seconds: WALK, parts: toJerusalem() },
      ],
      [
        16,
        "This man is from Samaria. People from Jesus’ land and people from Samaria did not usually get along, but he is the one who comes back to say thank You.",
        "lake_dawn",
        [
          ["jesus", 120, 120],
          ["bearded_man_kneeling", 238, 100, { ...LEFT, bows: true }],
        ],
        { light: 120 },
      ],
      [
        18,
        "“Was no one found except this foreigner to return and give glory to God?” Jesus asks.",
        "lake_dawn",
        [
          ["peter_open", 52, 106],
          ["john_apostle", 110, 104],
          ["jesus_adult_solemn", 186, 118, { talks: true }],
          ["bearded_man_kneeling", 286, 98, { ...LEFT, bows: true }],
        ],
      ],
    ],
  },
  "MRK.5": {
    starts: { 25: 28, 41: 41 },
    pages: [
      [
        24,
        "Jesus goes with Jairus. A big crowd follows along and presses in all around Him.",
        "ancient_city_street",
        [
          ["man_green_sad", 60, 108, { goes: 1 }],
          ["jesus", 138, 118, { goes: 1 }],
          ["young_woman_standing_gold", 206, 106, { ...LEFT, comes: -1 }],
          ["man_blue", 266, 108, LEFT],
          ["old_man_joyful", 322, 106, { ...LEFT, hops: true }],
        ],
      ],
      [
        25,
        "In the crowd is a woman who has been sick for twelve years. She has spent all her money on doctors, but she has only gotten worse.",
        "ancient_city_street",
        [["young_woman_ill_plum", 180, 114]],
      ],
      [
        30,
        "“Who touched My garments?” Jesus asks. He looks all around to see who it was.",
        "ancient_city_street",
        [
          ["peter_open", 58, 108],
          ["jesus", 146, 120, { talks: true }],
          ["man_blue", 226, 108, LEFT],
          ["young_woman_worried_plum", 300, 104, { ...LEFT, shakes: true }],
        ],
      ],
      [
        33,
        "The woman is shaking. She comes and tells Him everything. “Daughter,” Jesus says, “your faith has healed you. Go in peace and be free of your affliction.”",
        "ancient_city_street",
        [
          ["jesus", 120, 120, { talks: true, start: 4 }],
          ["young_woman_worried_plum", 236, 108, { ...LEFT, bows: true }],
        ],
        { light: 120 },
      ],
      [
        39,
        "At the house everyone is crying loudly. “The child is not dead, but asleep,” Jesus tells them. They laugh at Him, so He sends them outside.",
        "home_room",
        [
          ["girl_ill", 96, 141, { y: 198, loop: "" }],
          ["jesus_adult_solemn", 192, 118, { comes: 1 }],
          ["old_woman_grieving", 262, 102, { ...LEFT, bows: true }],
          ["man_blue_sad", 322, 106, LEFT],
        ],
      ],
      [
        43,
        "Her mother and father are amazed! Then Jesus tells them to give her something to eat.",
        "home_room",
        [
          ["jesus", 70, 118],
          ["girl_joyful", 160, 90, { hops: true }],
          ["bread_on_table", 226, 78, { y: 196, loop: "" }],
          ["man_green", 306, 110, { ...LEFT, bows: true }],
        ],
      ],
    ],
  },
  "1SA.25": {
    pages: [
      [
        2,
        "Nabal is a very rich man, with three thousand sheep and a thousand goats. He is not kind. But his wife, Abigail, is wise.",
        "green_pasture",
        [
          ["reuben", 96, 114],
          ["young_woman_standing_plum", 178, 110],
          ["goat", 250, 70, { y: 190 }],
          ["lamb", 306, 56, { y: 194 }],
        ],
      ],
      [
        14,
        "A servant runs to tell Abigail. “They were a wall around us, both day and night,” he says about David’s men.",
        "flat_roof_home",
        [
          ["youth_rust", 146, 98, { comes: -1 }],
          ["young_woman_standing_plum", 240, 112, LEFT],
        ],
      ],
      [
        36,
        "Abigail goes home. Nabal is having a feast fit for a king, so she waits until morning to tell him what happened.",
        "home_night",
        [
          ...seated(["man_blue", 96], ["reuben", 162], ["man_green", 228]),
          feast("feast_table", 164),
          ["young_woman_standing_plum", 328, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        39,
        "Not long after that, Nabal dies. Then David asks Abigail to be his wife, and she says yes.",
        "hill_country_olive_fig_trees",
        [
          ["david_ready", 134, 116, { talks: true }],
          ["young_woman_joyful_plum", 230, 112, LEFT],
        ],
      ],
    ],
  },
  "MAT.1": {
    starts: { 1: 20, 24: 25 },
    pages: [
      [
        18,
        "Mary is going to marry Joseph. She is going to have a baby, and the baby is from the Holy Spirit.",
        "flat_roof_home",
        [
          ["joseph", 124, 112, { talks: true }],
          ["mary", 240, 108, { ...LEFT, bows: true }],
        ],
      ],
      [
        21,
        "“You are to give Him the name Jesus,” the angel says, “because He will save His people from their sins.”",
        "home_night",
        [
          ["joseph_asleep", 118, 158, { y: 200, loop: "" }],
          ["angel_standing", 262, 124, { flip: true, y: 172, shade: false }],
        ],
        { light: 262 },
      ],
      [
        24,
        "Joseph wakes up. He does just what the angel told him, and he takes Mary home as his wife.",
        "home_room",
        [
          ["joseph", 134, 114, { talks: true }],
          ["mary", 232, 108, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  },
  "MAT.2": {
    starts: { 9: 11, 13: 14 },
    pages: [
      [
        2,
        "They come to Jerusalem and ask, “Where is the One who has been born King of the Jews? We saw His star in the east and have come to worship Him.”",
        "ancient_fortress_gate",
        [
          ["wise_man_green", 78, 108, { comes: -1 }],
          ["man_blue", 146, 104, { comes: -1 }],
          ["wise_man_red", 212, 104, { comes: -1, talks: true }],
          ["soldier_standing", 304, 112, LEFT],
        ],
      ],
      [
        3,
        "King Herod hears about it, and he is troubled. All Jerusalem is troubled with him.",
        "palace_throne",
        [["king_red_sad", 180, 124, { shakes: true }]],
      ],
      [
        5,
        "Herod asks the priests and teachers where the Christ will be born. “In Bethlehem in Judea,” they tell him. God’s prophet wrote it down long ago.",
        "palace_windows",
        [
          ["king_red", 92, 120, { talks: true }],
          ["zechariah_priest_neutral", 208, 112, LEFT],
          ["elder_red", 284, 108, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
      [
        7,
        "Herod meets the wise men in secret. He asks them to find the Child and come back to tell him. He says that he wants to worship Him too.",
        "palace_night",
        [
          ["king_red", 86, 120, { talks: true }],
          ["wise_man_green", 194, 110, LEFT],
          ["man_blue", 256, 106, LEFT],
          ["wise_man_red", 318, 106, LEFT],
        ],
      ],
      [
        9,
        "The star goes ahead of them, until it stops over the place where the Child is. The wise men are so happy!",
        "hills_night",
        [
          ["star", 262, 60, { loop: "glow" }],
          ["wise_man_green", 84, 106, { hops: true }],
          ["man_blue", 150, 102, { hops: true, start: 2 }],
          ["wise_man_red", 214, 102, { hops: true, start: 3 }],
        ],
      ],
      [
        12,
        "In a dream, God warns the wise men not to go back to Herod. So they go home by another road.",
        "desert_road_dawn",
        [
          ["camel_saddled", 62, 96, { comes: -1 }],
          ["wise_man_green", 126, 108, { comes: -1 }],
          ["man_blue", 200, 104, { comes: -1 }],
          ["camel_saddled", 268, 90],
          ["wise_man_red", 318, 102],
        ],
      ],
      [
        13,
        "An angel comes to Joseph in a dream. “Get up!” he says. “Take the Child and His mother and flee to Egypt.” King Herod wants to hurt the Child.",
        "home_night",
        [
          ["joseph_asleep", 118, 158, { y: 200, loop: "" }],
          ["angel_standing_serious", 262, 124, { flip: true, y: 172, shade: false, talks: true }],
        ],
        { light: 262 },
      ],
      [
        19,
        "Later, King Herod dies. In Egypt, an angel comes to Joseph in another dream and tells him that it is safe to go home.",
        "home_night",
        [
          ["joseph_asleep", 238, 158, { flip: true, y: 200, loop: "" }],
          ["angel_standing", 98, 124, { y: 172, shade: false, talks: true }],
        ],
        { light: 98 },
      ],
      [
        21,
        "Joseph takes Jesus and Mary back to the land of Israel. They make their home in a town called Nazareth.",
        "flat_roof_home",
        [
          ["joseph", 196, 112, { comes: -1 }],
          ["boy_standing", 252, 62, { ...LEFT, hops: true }],
          ["mary", 308, 106, LEFT],
        ],
      ],
    ],
  },
  "LUK.14": {
    pages: [
      [
        8,
        "“When you are invited to a wedding banquet, do not sit in the place of honor,” He says. Someone more important may come, and then you would have to move.",
        "home_room_2",
        [
          ...seated(["elder_red", 88], ["man_green", 142], ["levi", 196], ["zechariah_priest_neutral", 254]),
          feast(),
        ],
      ],
      [
        10,
        "Take the last place instead. Then the one who invited you may say, “Friend, move up to a better place.”",
        "home_room",
        [
          ["old_man_joyful", 100, 114, { talks: true }],
          ["youth_rust", 212, 100, { ...LEFT, comes: 1 }],
          ["bread_on_table", 304, 84, { y: 196, loop: "" }],
        ],
      ],
      [
        13,
        "Jesus says, “But when you host a banquet, invite the poor, the crippled, the lame, and the blind, and you will be blessed.”",
        "home_room",
        [
          ["jesus", 104, 120, { talks: true }],
          ["elder_red", 214, 112, LEFT],
          ["reuben", 288, 108, LEFT],
        ],
      ],
      [
        18,
        "One says he must go and see a field that he bought. Another wants to try out his new oxen. Another has just gotten married. They all say, “Please excuse me.”",
        "hill_country_olive_fig_trees",
        [
          ["man_green", 66, 110, { shakes: true }],
          ["ox", 158, 96],
          ["reuben", 246, 108, { talks: true }],
          ["young_woman_joyful_gold", 306, 104, LEFT],
        ],
      ],
    ],
  },
  "GEN.11": {
    starts: { 1: 4, 5: 7 },
    pages: [
      [
        5,
        "The LORD comes down to see the city and the tower that the people are building.",
        "desert_road_dawn",
        [
          ["man_green", 70, 108, { bows: true }],
          ["man_blue", 290, 108, { ...LEFT, talks: true }],
          ["youth_rust", 326, 94, LEFT],
        ],
        { light: 180, behind: TOWER },
      ],
      [
        8,
        "So they stop building. God sends them out to live all over the earth.",
        "wilderness_desert_road",
        [
          ["man_green", 64, 108, { comes: 1 }],
          ["young_woman_standing_gold", 124, 104, { comes: 1 }],
          ["camel", 208, 96, { comes: -1, start: 4.5 }],
          ["joshua", 302, 110, { comes: -1 }],
        ],
      ],
      [
        9,
        "The city is called Babel, because that is where God mixed up the language of the whole world.",
        "desert_dusk",
        [],
        { behind: TOWER + bricks(290, 190) },
      ],
      [
        1,
        "Everyone in the world speaks the same language.",
        "green_pasture",
        [
          ["man_green", 70, 114, { talks: true }],
          ["young_woman_joyful_gold", 146, 108],
          ["boy_standing", 210, 86, { hops: true, start: 3 }],
          ["joshua", 286, 116, { ...LEFT, talks: true, start: 2.4 }],
        ],
      ],
      [
        2,
        "They come to a wide plain, and they settle there.",
        "wilderness_desert_road",
        [
          ["man_green", 176, 112, { comes: -1 }],
          ["young_woman_standing_gold", 238, 106, { comes: -1 }],
          ["camel", 312, 96, { comes: -1 }],
        ],
        { behind: tent(84, 170, 0.8) },
      ],
      [
        3,
        "“Come, let us make bricks,” they say. They want to build a city, with a tower that reaches up to the sky.",
        "desert_road_dawn",
        [
          ["joshua", 96, 116, { talks: true }],
          ["man_green", 268, 114, { ...LEFT, comes: 1 }],
        ],
        { behind: bricks(182, 190, 1.15) },
      ],
    ],
  },
  "NUM.22": {
    starts: { 21: 31 },
    pages: [
      [
        7,
        "The men come to Balaam with money. King Balak wants him to put a curse on God’s people.",
        "flat_roof_home",
        [
          ["joshua", 112, 114],
          ["man_green", 222, 110, { ...LEFT, comes: 1 }],
          ["man_blue", 294, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        12,
        "That night God tells Balaam, “Do not go with them. You are not to curse this people, for they are blessed.” So Balaam sends the men home.",
        "home_night",
        [["joshua", 180, 118]],
        { light: 180 },
      ],
      [
        15,
        "King Balak sends more men, and they are even more important. The king will make Balaam rich if he comes!",
        "flat_roof_home",
        [
          ["joshua", 90, 114],
          ["judah", 192, 110, { ...LEFT, comes: 1 }],
          ["man_green", 256, 108, { ...LEFT, comes: 1 }],
          ["man_blue", 318, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        23,
        "In the morning Balaam sets out on his donkey. The angel of the LORD stands in the road with a sword. The donkey sees him and runs off into a field, but Balaam cannot see him. He hits his donkey.",
        { seconds: TURNS, parts: turnsAside() },
      ],
      [
        25,
        "The angel stands between two walls. The donkey presses against the wall, and it hurts Balaam’s foot. He hits her again.",
        { seconds: SQUEEZES, parts: pressesTheWall() },
      ],
      [
        28,
        "The third time, the donkey lies down. Then God lets her talk! “What have I done to you that you have beaten me these three times?” she asks.",
        { seconds: SPEAKS, parts: sheSpeaks() },
      ],
      [
        34,
        "“I have sinned,” Balaam says to the angel. He did not know that the angel was there. The donkey had kept him safe.",
        "wilderness_desert_road",
        [
          ["donkey_saddled", 66, 92],
          ["joshua_sad", 152, 112, { bows: true }],
          ["angel_sword", 268, 126],
        ],
        { light: 268 },
      ],
      [
        36,
        "King Balak comes out to meet Balaam. But Balaam tells him that he can only say what God gives him to say.",
        "ancient_fortress_gate",
        [
          ["king_red", 106, 120, { comes: -1 }],
          ["joshua", 226, 112, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
      [
        20,
        "God lets Balaam go with them, but Balaam must do only what God tells him.",
        "home_night",
        [["joshua", 180, 118]],
        { light: 180 },
      ],
      [
        35,
        "The angel tells Balaam to go on, but to say only what God tells him to say.",
        "wilderness_desert_road",
        [
          ["donkey_saddled", 70, 92],
          ["joshua", 158, 114],
          ["angel_sword", 266, 126, { talks: true }],
        ],
      ],
    ],
  },
  "2SA.9": {
    pages: [
      [
        4,
        "“Where is he?” the king asks. He is far away, in a place called Lo-debar. So David sends for him and has him brought to Jerusalem.",
        "ancient_fortress_gate",
        [
          ["man_blue", 112, 110],
          ["sick_man_sitting_begging", 222, 106, LEFT],
        ],
      ],
      [
        7,
        "“Do not be afraid,” David says, “for surely I will show you kindness for the sake of your father Jonathan.”",
        "stone_hall",
        [
          ["david_king_standing", 116, 122, { talks: true }],
          ["sick_man_sitting_begging", 226, 112, LEFT],
        ],
        { light: 116 },
      ],
      [
        9,
        "David tells a servant named Ziba to work the land for Mephibosheth, so there will be food.",
        "hill_country_olive_fig_trees",
        [
          ["david_king_standing", 118, 122, { talks: true }],
          ["elder_red", 238, 112, { ...LEFT, bows: true }],
        ],
      ],
      [
        12,
        "Mephibosheth has a little son of his own, named Mica.",
        "flat_roof_home",
        [
          ["sick_man_sitting_begging", 178, 108],
          ["boy_standing", 262, 74, LEFT],
        ],
      ],
    ],
  },
  "2KI.22": {
    starts: { 1: 8 },
    pages: [
      [
        13,
        "Josiah wants to know what God says about it. So he sends his men to Huldah, a prophet who lives in Jerusalem.",
        "flat_roof_home",
        [
          ["elder_red", 82, 108, { comes: -1 }],
          ["man_blue", 148, 108, { comes: -1 }],
          ["old_woman_standing", 250, 112, { ...LEFT, talks: true, start: 6 }],
        ],
      ],
      [
        18,
        "Huldah sends back God’s message. Trouble is coming, because the people left God. But God saw the king’s tears and his tender heart, and He heard him. Josiah will not have to see that sad time.",
        "stone_hall",
        [
          ["elder_red", 96, 110, { talks: true }],
          ["solomon", 234, 120, { ...LEFT, bows: true, start: 5 }],
        ],
        { light: 234 },
      ],
      [
        1,
        "Josiah becomes king when he is only eight years old. He does what is right in God’s eyes.",
        "palace_throne",
        [["boy_standing", 180, 104, { bows: true }]],
      ],
      [
        3,
        "When Josiah has grown up, he has God’s temple repaired.",
        "temple_courtyard",
        [
          ["solomon", 84, 118, { talks: true }],
          ["man_blue", 204, 110, { ...LEFT, bows: true }],
          ["stones_bare", 256, 60, { y: 194, loop: "" }],
          ["youth_rust", 306, 96, { ...LEFT, bows: true, start: 2 }],
        ],
      ],
    ],
  },
  "MAT.21": {
    pages: [
      [
        4,
        "Long ago, a prophet wrote about this day: “See, your King comes to you, gentle and riding on a donkey.”",
        "hills_dusk",
        [
          ["donkey", 150, 100],
          ["donkey_foal", 236, 76],
        ],
        { light: 180 },
      ],
      [
        14,
        "People who are blind and people who cannot walk come to Jesus in the temple, and He heals them.",
        "temple_courtyard",
        [
          ["jesus", 104, 120],
          ["sick_man_standing_joyful", 190, 108],
          ["old_man_joyful", 252, 106, LEFT],
          ["sick_man_sitting_begging", 316, 94, LEFT],
        ],
        { light: 104 },
      ],
      [
        15,
        "Children shout in the temple, “Hosanna to the Son of David!” The leaders are angry. But Jesus is glad that children praise Him.",
        "temple_courtyard",
        [
          ["girl_joyful", 52, 84],
          ["boy_standing", 104, 82],
          ["jesus", 178, 120],
          ["man_blue_angry", 262, 108, LEFT],
          ["zechariah_priest_neutral", 322, 108, LEFT],
        ],
      ],
      [
        17,
        "Then Jesus goes out of the city to a town called Bethany, and He stays there for the night.",
        "hills_night",
        [
          ["jesus", 132, 118],
          ["peter_open", 210, 108],
          ["john_apostle", 272, 106],
        ],
        { front: starlight(26, 70) },
      ],
      [
        6,
        "They find the donkey and her colt, just as Jesus said, and they bring them to Him.",
        { seconds: BRINGS, parts: bringsTheDonkey() },
      ],
      [
        10,
        "The whole city asks, “Who is this?” The crowds answer, “This is Jesus, the prophet from Nazareth in Galilee.”",
        "ancient_fortress_gate",
        [
          ["elder_red", 62, 108],
          ["young_woman_joyful_gold", 134, 108],
          ["girl_joyful", 196, 86],
          ["old_man_joyful", 254, 108, LEFT],
          ["man_green", 318, 110, LEFT],
        ],
      ],
    ],
  },
  "JHN.2": {
    starts: { 1: 3, 13: 15 },
    pages: [
      [
        13,
        "It is almost time for the Passover feast, so Jesus goes up to Jerusalem.",
        "ancient_fortress_gate",
        [
          ["jesus", 214, 120, { comes: -1 }],
          ["peter_open", 130, 110, { comes: -1 }],
          ["john_apostle", 62, 108, { comes: -1 }],
        ],
      ],
      [
        14,
        "In the temple He finds people selling cattle, sheep and doves. Others sit at tables full of money.",
        "temple_courtyard",
        [
          ["cow", 60, 82, { flip: true }],
          ["lamb", 128, 56],
          ["man_green", 184, 108, { talks: true }],
          ["jesus_adult_solemn", 324, 118, { ...LEFT, comes: 1 }],
        ],
        { front: moneyTable(256, 193) },
      ],
      [
        17,
        "His disciples remember what is written: “Zeal for Your house will consume Me.” Jesus loves His Father’s house very much.",
        "temple_courtyard",
        [
          ["peter_open", 112, 112],
          ["john_apostle", 180, 110, { talks: true }],
          ["andrew", 250, 110, LEFT],
        ],
      ],
      [
        18,
        "The leaders ask Jesus for a sign. “Destroy this temple, and in three days I will raise it up again,” He says.",
        "temple_courtyard",
        [
          ["jesus_adult_solemn", 100, 120, { talks: true }],
          ["elder_white", 226, 112, LEFT],
          ["elder_red", 298, 110, LEFT],
        ],
      ],
      [
        21,
        "The leaders do not understand. Jesus is not talking about the building. He is talking about His own body.",
        "temple_courtyard",
        [["jesus_adult_solemn", 180, 122]],
        { light: 180 },
      ],
      [
        22,
        "After Jesus rises from the dead, His disciples remember this. And they believe what He said.",
        "home_room",
        [
          ["peter_open", 98, 114, { talks: true }],
          ["john_apostle", 176, 110, { hops: true, start: 3 }],
          ["thomas", 254, 110, LEFT],
        ],
        { light: 180 },
      ],
      [
        1,
        "There is a wedding in the town of Cana. Mary is there. Jesus and His disciples are invited too.",
        "home_room",
        [
          ...seated(["mary", 82], ["jesus", 146], ["peter_open", 212], ["john_apostle", 276]),
          feast("feast_table_2"),
        ],
      ],
      [
        4,
        "“My hour has not yet come,” Jesus tells her.",
        "home_room",
        [
          ["mary_sad", 134, 110],
          ["jesus", 228, 118, { ...LEFT, talks: true }],
        ],
      ],
      [
        8,
        "“Now draw some out,” Jesus says, “and take it to the master of the banquet.” The servants do just what He says.",
        "home_room_2",
        [
          ["jesus", 84, 120, { talks: true }],
          ["servant_male_jug", 190, 112, LEFT],
          ["youth_rust", 268, 98, LEFT],
        ],
      ],
      [
        11,
        "This is the first of the signs that Jesus does. It shows how great He is, and His disciples believe in Him.",
        "home_room",
        [
          ...seated(["andrew", 84], ["jesus", 150], ["peter_open", 216], ["john_apostle", 278]),
          feast("feast_table_2"),
        ],
        { light: 150 },
      ],
      [
        9,
        "The master of the feast tastes it. “But you have saved the fine wine until now!” he says to the bridegroom.",
        "home_room_2",
        [
          ["old_man_joyful", 122, 114, { talks: true }],
          ["young_man_standing_gold", 238, 110, { ...LEFT, hops: true }],
        ],
      ],
    ],
  },
  "JHN.4": {
    starts: { 1: 7 },
    pages: [
      [
        4,
        "Jesus is walking to Galilee, through a land called Samaria. He comes to a well that belonged to Jacob long ago. He is tired, so He sits down. His disciples go into town to buy food.",
        "hill_country_olive_fig_trees",
        [
          ["cistern", 170, 84, { y: 192, loop: "" }],
          ["jesus_sitting_talking", 92, 106],
          ["peter_open", 262, 104],
          ["john_apostle", 318, 102],
        ],
      ],
      [
        9,
        "The woman is surprised. Jews and Samaritans do not have much to do with each other. “How can You ask for a drink from me, a Samaritan woman?” she says.",
        "hill_country_olive_fig_trees",
        [
          ["jesus_sitting_talking", 156, 106],
          ["cistern", 226, 72, { y: 194, loop: "" }],
          ["woman_at_well", 294, 110, { ...LEFT, talks: true }],
        ],
      ],
      [
        15,
        "“But whoever drinks the water I give him will never thirst,” Jesus says. She wants that water! Then He tells her things about her life that no stranger could know.",
        "hill_country_olive_fig_trees",
        [
          ["jesus_sitting_talking", 156, 106, { talks: true, start: 5 }],
          ["cistern", 226, 72, { y: 194, loop: "" }],
          ["woman_at_well", 294, 110, { ...LEFT, talks: true }],
        ],
      ],
      [
        25,
        "The woman says that she knows the Messiah is coming. Jesus answers, “I who speak to you am He.”",
        "hill_country_olive_fig_trees",
        [
          ["jesus_sitting_talking", 156, 106, { talks: true, start: 5 }],
          ["cistern", 226, 72, { y: 194, loop: "" }],
          ["woman_at_well", 294, 110, { ...LEFT, talks: true }],
        ],
        { light: 156 },
      ],
      [
        27,
        "Just then His disciples come back with food. They are surprised to see Him talking with her, but nobody asks Him why.",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 90, 118],
          ["bread_basket", 158, 46, { y: 194, loop: "" }],
          ["peter_open", 226, 110, { ...LEFT, comes: 1 }],
          ["john_apostle", 300, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        34,
        "“Rabbi, eat something,” they say. But Jesus tells them, “My food is to do the will of Him who sent Me and to finish His work.”",
        "hill_country_olive_fig_trees",
        [
          ["jesus_sitting_talking", 108, 108, { talks: true, start: 4 }],
          ["bread_basket", 174, 46, { y: 194, loop: "" }],
          ["peter_open", 240, 110, { ...LEFT, talks: true }],
          ["john_apostle", 308, 108, LEFT],
        ],
      ],
      [
        40,
        "Many people in her town believe in Jesus. They ask Him to stay, and He stays with them for two days.",
        "ancient_city_street",
        [
          ["jesus", 88, 120],
          ["woman_at_well", 172, 108, { ...LEFT, talks: true }],
          ["man_green", 242, 110, { ...LEFT, bows: true }],
          ["young_woman_joyful_blue", 308, 106, { ...LEFT, hops: true }],
        ],
      ],
      [
        42,
        "“We have heard for ourselves,” they tell the woman, “and we know that this man truly is the Savior of the world.”",
        "ancient_city_street",
        [
          ["woman_at_well", 92, 108],
          ["man_green", 178, 110, { ...LEFT, talks: true }],
          ["old_man_joyful", 248, 108, { ...LEFT, hops: true }],
          ["girl_joyful", 314, 84, { ...LEFT, hops: true }],
        ],
      ],
    ],
  },
  "JHN.9": {
    starts: { 1: 6 },
    pages: [
      [
        1,
        "Jesus is walking along, and He sees a man who has been blind since the day he was born.",
        "ancient_city_street",
        [
          ["jesus", 96, 118, { comes: -1 }],
          ["peter_open", 38, 104, { comes: -1 }],
          ["sick_man_sitting_begging", 246, 104, LEFT],
        ],
      ],
      [
        2,
        "His disciples want to know why the man was born blind. It is not because anyone did wrong, Jesus tells them, “but this happened so that the works of God would be displayed in him.”",
        "ancient_city_street",
        [
          ["peter_open", 70, 110, { talks: true }],
          ["john_apostle", 134, 108],
          ["jesus", 236, 118, { ...LEFT, talks: true, start: 5 }],
        ],
      ],
      [
        11,
        "“The man they call Jesus made some mud and anointed my eyes,” he tells them. “So I went and washed and received my sight.”",
        "ancient_city_street",
        [
          ["sick_man_standing_joyful", 130, 112, { talks: true }],
          ["young_woman_standing_gold", 224, 106, LEFT],
          ["man_green", 294, 108, LEFT],
        ],
      ],
      [
        15,
        "They take him to the leaders, and the leaders ask how he can see. “He put mud on my eyes, and I washed, and now I can see,” the man says.",
        "temple_courtyard",
        [
          ["sick_man_standing_joyful", 106, 112, { talks: true, start: 4 }],
          ["zechariah_priest_neutral", 214, 112, { ...LEFT, talks: true }],
          ["man_blue", 290, 108, LEFT],
        ],
      ],
      [
        18,
        "The leaders do not believe him, so they send for his mother and father. “We know he is our son, and we know he was born blind,” they say.",
        "stone_hall",
        [
          ["elder_red", 78, 112, { talks: true }],
          ["old_man_worried", 218, 110, { ...LEFT, shakes: true }],
          ["old_woman_standing", 286, 104, { ...LEFT, bows: true }],
        ],
      ],
      [
        34,
        "The leaders are angry, and they throw him out. But Jesus hears about it, and He goes to find him.",
        "ancient_fortress_gate",
        [
          ["sick_man_standing_worried", 118, 104],
          ["jesus", 268, 116, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        8,
        "His neighbors can hardly believe it is the same man. “I am the one,” he keeps telling them.",
        "ancient_city_street",
        [
          ["young_woman_standing_gold", 66, 106, { shakes: true }],
          ["man_green", 130, 110],
          ["sick_man_standing_joyful", 218, 112, { ...LEFT, talks: true }],
          ["old_woman_standing", 304, 104, { ...LEFT, bows: true }],
        ],
      ],
      [
        24,
        "The leaders ask him about it again and again. He says, “I was blind, but now I see!”",
        "stone_hall",
        [
          ["elder_red", 70, 114],
          ["man_blue_angry", 140, 112, { shakes: true }],
          ["sick_man_standing_joyful", 260, 112, { ...LEFT, talks: true, start: 3 }],
        ],
      ],
    ],
  },
  "JHN.11": {
    starts: { 1: 35, 38: 43 },
    pages: [
      [
        1,
        "Lazarus is very sick. His sisters, Mary and Martha, send word to Jesus.",
        "home_room",
        [
          ["mary_of_bethany_grieving", 70, 106, { bows: true }],
          ["sick_man_ill", 180, 144, { y: 198, loop: "" }],
          ["martha_concerned", 290, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        6,
        "Jesus loves Martha, Mary and Lazarus. He waits two days, and then He tells His disciples it is time to go to them.",
        "lake_dawn",
        [
          ["jesus", 100, 120, { talks: true }],
          ["peter_open", 206, 112, LEFT],
          ["thomas", 282, 110, LEFT],
        ],
      ],
      [
        11,
        "“Our friend Lazarus has fallen asleep, but I am going there to wake him up,” Jesus says. He means that Lazarus has died.",
        "desert_road_dawn",
        [
          ["jesus_adult_solemn", 98, 120, { talks: true }],
          ["peter_open_sad", 186, 112, LEFT],
          ["john_apostle_sorrow", 252, 108, { ...LEFT, bows: true }],
          ["thomas", 316, 108, LEFT],
        ],
      ],
      [
        17,
        "When Jesus comes near, Lazarus has been in the tomb for four days. Friends have come to the house to comfort Martha and Mary.",
        "home_room",
        [
          ["old_woman_grieving", 62, 104, { bows: true }],
          ["mary_of_bethany_grieving", 140, 106],
          ["martha_concerned", 214, 108],
          ["man_blue_sad", 302, 108, { ...LEFT, bows: true }],
        ],
        { hush: true },
      ],
      [
        20,
        "Martha goes out to meet Jesus. “Lord, if You had been here, my brother would not have died,” she says. “Your brother will rise again,” Jesus tells her.",
        "flat_roof_home",
        [
          ["jesus_adult_solemn", 138, 120],
          ["martha_concerned", 244, 110, { ...LEFT, comes: 1, talks: true, start: 4 }],
        ],
      ],
      [
        25,
        "“I am the resurrection and the life. Whoever believes in Me will live, even though he dies,” Jesus says. “Do you believe this?” “Yes, Lord,” she answers.",
        "flat_roof_home",
        [
          ["jesus", 138, 120, { talks: true }],
          ["martha_concerned", 244, 110, { ...LEFT, bows: true, start: 6 }],
        ],
        { light: 138 },
      ],
      [
        32,
        "Mary hurries to Jesus and falls at His feet. She is crying, and so are the friends who came with her.",
        "hill_country_olive_fig_trees",
        [
          ["jesus_adult_solemn", 116, 120],
          ["mary_of_bethany_grieving", 200, 104, { flip: true, mood: "cry", comes: 1, bows: true }],
          ["man_blue_sad", 272, 106, LEFT],
          ["old_woman_grieving", 326, 100, LEFT],
        ],
        { hush: true },
      ],
      [
        39,
        "The tomb is a cave with a stone across it. “Take away the stone,” Jesus says.",
        "tomb_closed",
        [
          ["jesus_adult_solemn", 84, 118, { talks: true }],
          ["martha_concerned", 158, 106, { shakes: true }],
        ],
      ],
      [
        41,
        "So they take away the stone. Jesus looks up and says, “Father, I thank You that You have heard Me.”",
        { seconds: WALK, parts: takeAwayTheStone() },
      ],
    ],
  },
};

// Ishmael's bow (Genesis 21:20)
function bow(x, y) {
  return `<g transform="translate(${x} ${y})"><path d="M0 -30 C 17 -20, 17 20, 0 30" fill="none" stroke="#5b3a1e" stroke-width="4.6" stroke-linecap="round"/><path d="M0 -30 C 17 -20, 17 20, 0 30" fill="none" stroke="#a86d3c" stroke-width="2.4" stroke-linecap="round"/><path d="M0 -30 V 30" stroke="#f3e6c8" stroke-width="1.2"/></g>`;
}

// A low table with piles of coins, and a cage with two doves beside it (John 2:14)
function moneyTable(x, y) {
  const pile = (px, n) =>
    Array.from({ length: n }, (_, i) => `<ellipse cx="${px}" cy="${-27 - i * 3}" rx="5.5" ry="2.2" fill="#e9c35a" stroke="#7a5418" stroke-width="1"/>`).join("");
  const dove = (dx) =>
    `<path d="M${dx} -6 q 2 -8 8 -6 q 3 -5 6 -1 l 3 1 l -3 1 q 0 6 -7 6 z" fill="#fdfaf2" stroke="#5b3a1e" stroke-width="1"/><circle cx="${dx + 11.5}" cy="-12" r=".8" fill="#3a2414"/>`;
  const bars = [0, 7, 14, 21, 28, 35].map((b) => `M${b} -20 V 0`).join(" ");
  return `<g transform="translate(${x} ${y})" stroke-linejoin="round"><ellipse cx="0" cy="1" rx="40" ry="4" fill="#3a2414" opacity=".2"/><path d="M-28 -22 V 0 M28 -22 V 0" stroke="#5b3a1e" stroke-width="6"/><path d="M-28 -22 V 0 M28 -22 V 0" stroke="#96623a" stroke-width="3.4"/><rect x="-36" y="-26" width="72" height="7" rx="2" fill="#a9713f" stroke="#5b3a1e" stroke-width="1.6"/>${pile(-22, 4)}${pile(-8, 2)}${pile(7, 5)}${pile(22, 3)}<g transform="translate(-17 0)">${dove(1)}${dove(17)}<path d="${bars}" stroke="#7a4e28" stroke-width="1.4" fill="none"/><path d="M-1 -20 H 36 M-1 0 H 36" stroke="#7a4e28" stroke-width="2.6"/></g></g>`;
}

// The glowing coal from the altar, held in tongs from the right (Isaiah 6:6-7).
function coal(x, y) {
  return `<g transform="translate(${x} ${y})"><path d="M2 -2 L 54 -22 M4 4 L 56 -17" fill="none" stroke="#5b3a1e" stroke-width="3.4" stroke-linecap="round"/><path d="M2 -2 L 54 -22 M4 4 L 56 -17" fill="none" stroke="#d9a441" stroke-width="1.6" stroke-linecap="round"/><circle r="12" fill="#ff9a3c" opacity=".35"/><circle r="5" fill="#ff7a2a" stroke="#8a2f12" stroke-width="1.4"/></g>`;
}

// Scales to weigh silver (Genesis 23:16)
function scales(x, y) {
  const pan = (at, drop) =>
    `<path d="M${at} ${-52 + drop} L ${at - 14} ${-26 + drop} M${at} ${-52 + drop} L ${at + 14} ${-26 + drop}" stroke="#5b3a1e" stroke-width="1.3"/><path d="M${at - 16} ${-26 + drop} h32 q -4 11, -16 11 q -12 0, -16 -11 Z" fill="#c9993f" stroke="#5b3a1e" stroke-width="1.6" stroke-linejoin="round"/>`;
  const silver = [
    [-32, -27],
    [-25, -28],
    [-28, -32],
  ]
    .map(
      ([a, b]) =>
        `<ellipse cx="${a}" cy="${b + 3}" rx="4.4" ry="3" fill="#dfe3e8" stroke="#6f7681" stroke-width="1.1"/>`,
    )
    .join("");
  return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="2" rx="26" ry="4" fill="#3a2414" opacity=".25"/>${silver}${pan(-28, 3)}${pan(28, 0)}<path d="M-28 -49 L 28 -52 M0 -54 V -2" stroke="#7a5230" stroke-width="3.6" stroke-linecap="round"/><path d="M-16 2 C -14 -6, 14 -6, 16 2 Z" fill="#7a5230" stroke="#5b3a1e" stroke-width="1.6"/><circle cx="0" cy="-56" r="4" fill="#c9993f" stroke="#5b3a1e" stroke-width="1.4"/></g>`;
}

// The branch from the stump of Jesse (Isaiah 11:1)
function stump(x, y) {
  return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="1" rx="46" ry="6" fill="#3a2414" opacity=".25"/><path d="M-44 2 C -30 -2, -27 -12, -26 -38 H 26 C 27 -12, 30 -2, 44 2 C 26 6, 14 0, 0 5 C -14 0, -26 6, -44 2 Z" fill="#8a6242" stroke="#5b3a1e" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="0" cy="-38" rx="26" ry="8" fill="#d9b483" stroke="#5b3a1e" stroke-width="1.8"/><path d="M-15 -38 a15 4.4 0 1 0 30 0 a15 4.4 0 1 0 -30 0 M-6 -38 a6 1.8 0 1 0 12 0 a6 1.8 0 1 0 -12 0" fill="none" stroke="#a87b4e" stroke-width="1.2"/><path d="M-14 -26 V -8 M2 -26 V -6 M15 -24 V -10" stroke="#6a452c" stroke-width="1.6" stroke-linecap="round"/><path d="M8 -36 C 12 -56, 8 -66, 14 -84" fill="none" stroke="#5d7d3a" stroke-width="3.4" stroke-linecap="round"/><path d="M11 -56 C 22 -68, 32 -64, 34 -60 C 28 -52, 18 -50, 11 -56 Z M10 -66 C -2 -76, -12 -72, -14 -68 C -8 -60, 2 -58, 10 -66 Z M14 -82 C 8 -94, 14 -102, 18 -104 C 24 -98, 22 -88, 14 -82 Z" fill="#8bb04e" stroke="#4a6a2c" stroke-width="1.6" stroke-linejoin="round"/></g>`;
}

// For one chapter: where its first pages start now, and the pages that join it.
export const moreScenes = (chapter) => {
  const added = [MORE_SCENES[chapter], GROWING[chapter]].filter(Boolean);
  const starts = Object.assign({}, ...added.map((scenes) => scenes.starts));
  const pages = added.flatMap((scenes) => scenes.pages);
  return { starts, pages: pagesOf(pages).map((page) => ({ ...page, joins: true })) };
};
