// Well-loved psalms, and the best-known lines of a few longer chapters, in the words of the Berean
// Standard Bible. Words in quotation marks are the Bible's own; the rest only says who is speaking.
// Passages given line by line in full are in pages-whole-passages.js. How an entry is written:
// pages-full-stories.js.
import {
  beStill,
  chaff,
  mountainsShake,
  pathOfTheRighteous,
  upToTheHills,
  watersRoar,
} from "./sky-and-weather.js";
import { eaglesWings, runNotWeary, straightHighway } from "./the-prophets.js";
import { everlastingWay, wingsOfTheDawn } from "./sky-and-weather.js";
import { PRAISE, hornAndHarp } from "./walls-of-jericho.js";

const LEFT = { flip: true };
const lamb = (x, y, size, options) => ["lamb", x, size, { y, ...options }];
const STARS = ["stars", 180, 60];
const BESIDE = { y: 194, loop: "" };

export const PSALMS_AND_LETTERS = {
  "PSA.1": [
    "Like a tree by the water",
    [
      [
        1,
        "“Blessed is the man who does not walk in the counsel of the wicked, or set foot on the path of sinners, or sit in the seat of mockers.”",
        "wilderness_desert_road",
        [["man_green", 180, 118, { comes: -1 }]],
        { light: 180 },
      ],
      [
        2,
        "“But his delight is in the Law of the LORD, and on His law he meditates day and night.”",
        "home_night",
        [
          ["man_green", 146, 116, { bows: true }],
          ["scroll_on_reading_stand", 216, 64, BESIDE],
        ],
        { light: 180 },
      ],
      [
        3,
        "“He is like a tree planted by streams of water, yielding its fruit in season, whose leaf does not wither, and who prospers in all he does.”",
        "nile_shore",
        [["fruit_tree", 180, 150, { y: 184, loop: "sway" }]],
      ],
      [4, "“Not so the wicked! For they are like chaff driven off by the wind.”", chaff],
      [
        5,
        "“Therefore the wicked will not stand in the judgment, nor sinners in the assembly of the righteous.”",
        "hills_dusk",
        [
          ["elder_red", 92, 112, { talks: true }],
          ["young_woman_standing_blue", 164, 106],
          ["old_woman_standing", 226, 104, LEFT],
          ["man_blue_sad", 316, 108, { shakes: true }],
        ],
      ],
      [
        6,
        "“For the LORD guards the path of the righteous, but the way of the wicked will perish.”",
        pathOfTheRighteous,
      ],
    ],
  ],
  "PSA.8": [
    "Who made the moon and stars?",
    [
      [
        1,
        "“O LORD, our Lord, how majestic is Your name in all the earth! You have set Your glory above the heavens.”",
        "hills_night",
        [STARS, ["david", 180, 118, { talks: true }]],
        { light: 180 },
      ],
      [
        2,
        "“From the mouths of children and infants You have ordained praise on account of Your adversaries, to silence the enemy and avenger.”",
        "green_pasture",
        [
          ["girl_joyful", 132, 92, { hops: true }],
          ["boy_standing", 192, 90, { hops: true, start: 2 }],
          ["baby_in_basket", 252, 60, BESIDE],
        ],
      ],
      [
        3,
        "“When I behold Your heavens, the work of Your fingers, the moon and the stars, which You have set in place—”",
        "creation_day4_lights",
        [],
      ],
      [
        4,
        "“what is man that You are mindful of him, or the son of man that You care for him?”",
        "hills_night",
        [STARS, ["david", 206, 114, { ...LEFT, talks: true }], lamb(128, 194, 54)],
      ],
      [
        5,
        "“You made him a little lower than the angels; You crowned him with glory and honor.”",
        "desert_road_dawn",
        [["david", 180, 118, { comes: -1 }]],
        { light: 180 },
      ],
      [
        6,
        "“You made him ruler of the works of Your hands; You have placed everything under his feet:”",
        "creation_day6_animals_people",
        [],
      ],
      [
        7,
        "“all sheep and oxen, and even the beasts of the field,”",
        "green_pasture",
        [
          ["ox", 78, 98, { comes: -1 }],
          lamb(168, 194, 58),
          lamb(224, 190, 50, LEFT),
          ["goat", 300, 72, { y: 192, flip: true, comes: 1 }],
        ],
      ],
      [
        8,
        "“the birds of the air and the fish of the sea, all that swim the paths of the seas.”",
        "creation_day5_fish_birds",
        [],
      ],
      [
        9,
        "“O LORD, our Lord, how majestic is Your name in all the earth!”",
        "hills_dusk",
        [["david", 180, 118, { talks: true }]],
        { light: 180 },
      ],
    ],
  ],
  "PSA.46": [
    "God is a safe place",
    [
      [
        1,
        "“God is our refuge and strength, an ever-present help in times of trouble.”",
        "ancient_fortress_gate",
        [
          ["man_blue", 104, 112, { comes: -1 }],
          ["girl_standing", 168, 84, { comes: -1 }],
          ["young_woman_standing_rust", 228, 108, { comes: -1 }],
        ],
        { light: 170 },
      ],
      [
        2,
        "“Therefore we will not fear, though the earth is transformed and the mountains are toppled into the depths of the seas,”",
        mountainsShake,
      ],
      [3, "“though their waters roar and foam and the mountains quake in the surge.”", watersRoar],
      [
        4,
        "“There is a river whose streams delight the city of God, the holy place where the Most High dwells.”",
        "nile_bank",
        [
          ["young_woman_joyful_blue", 128, 108],
          ["girl_joyful", 196, 86, { ...LEFT, hops: true }],
        ],
      ],
      [
        5,
        "“God is within her; she will not be moved. God will help her when morning dawns.”",
        "ancient_fortress_gate",
        [
          ["old_man_joyful", 116, 112, { talks: true }],
          ["boy_standing", 184, 86, { ...LEFT, hops: true }],
        ],
        { light: 150 },
      ],
      [
        6,
        "“Nations rage, kingdoms crumble; the earth melts when He lifts His voice.”",
        "ancient_battle_armies_distance",
        [],
        { hush: true },
      ],
      [
        7,
        "“The LORD of Hosts is with us; the God of Jacob is our fortress.”",
        "ancient_fortress_gate",
        [
          ["elder_red", 112, 116],
          ["man_green", 218, 112, LEFT],
        ],
        { light: 165 },
      ],
      [
        8,
        "“Come, see the works of the LORD, who brings devastation upon the earth.”",
        "ancient_battle_empty_aftermath",
        [],
        { hush: true },
      ],
      [
        9,
        "“He makes wars to cease throughout the earth; He breaks the bow and shatters the spear; He burns the shields in the fire.”",
        "ancient_battle_empty_aftermath",
        [
          ["elder_red", 128, 112, { comes: -1 }],
          ["boy_standing", 194, 84, { comes: -1 }],
        ],
        { light: 180 },
      ],
      [
        10,
        "“Be still and know that I am God; I will be exalted among the nations, I will be exalted over the earth.”",
        beStill,
      ],
      [
        11,
        "“The LORD of Hosts is with us; the God of Jacob is our fortress.”",
        "hills_dusk",
        [
          ["old_man_joyful", 88, 110],
          ["man_blue", 160, 110],
          ["young_woman_joyful_gold", 232, 108, LEFT],
          ["girl_joyful", 288, 86, LEFT],
        ],
        { light: 180 },
      ],
    ],
  ],
  "PSA.100": [
    "Come to God with joy",
    [
      [
        1,
        "“Make a joyful noise to the LORD, all the earth.”",
        "green_pasture",
        [
          ["young_man_joyful_rust", 92, 112, { hops: true }],
          ["girl_joyful", 156, 88, { hops: true, start: 1.5 }],
          ["david_glad", 212, 100, { talks: true }],
          ["young_woman_joyful_gold", 278, 110, { ...LEFT, hops: true, start: 3 }],
        ],
        { many: "glad" },
      ],
      [
        2,
        "“Serve the LORD with gladness; come into His presence with joyful songs.”",
        "temple_courtyard",
        [
          ["old_man_joyful", 94, 112, { hops: true }],
          ["young_woman_joyful_blue", 174, 110, { hops: true, start: 2 }],
          ["girl_joyful", 236, 86, { ...LEFT, hops: true, start: 1 }],
          ["young_man_joyful_rust", 298, 110, { ...LEFT, hops: true, start: 3 }],
        ],
        { many: "glad" },
      ],
      [
        3,
        "“Know that the LORD is God. It is He who made us, and we are His; we are His people, and the sheep of His pasture.”",
        "green_pasture",
        [
          lamb(82, 194, 62),
          lamb(150, 188, 48),
          ["boy_standing", 210, 88, { comes: 1 }],
          ["man_green", 278, 112, { ...LEFT, comes: 1 }],
        ],
        { light: 180 },
      ],
      [
        4,
        "“Enter His gates with thanksgiving and His courts with praise; give thanks to Him and bless His name.”",
        "ancient_fortress_gate",
        [
          ["young_woman_joyful_plum", 98, 108, { comes: -1 }],
          ["man_blue", 168, 110, { comes: -1 }],
          ["girl_joyful", 228, 86, { comes: -1 }],
        ],
      ],
      [
        5,
        "“For the LORD is good, and His loving devotion endures forever; His faithfulness continues to all generations.”",
        "hills_dusk",
        [
          ["old_man_joyful", 74, 110, { talks: true }],
          ["old_woman_standing", 134, 106],
          ["man_green", 198, 110, LEFT],
          ["young_woman_joyful_gold", 258, 106, LEFT],
          ["boy_standing", 312, 84, { ...LEFT, hops: true }],
        ],
        { light: 190 },
      ],
    ],
  ],
  "PSA.121": [
    "I look up to the hills",
    [
      [1, "“I lift up my eyes to the hills. From where does my help come?”", upToTheHills],
      [
        2,
        "“My help comes from the LORD, the Maker of heaven and earth.”",
        "desert_road_dawn",
        [["man_green", 180, 118, { talks: true }]],
        { light: 180 },
      ],
      [
        3,
        "“He will not allow your foot to slip; your Protector will not slumber.”",
        "desert_dusk",
        [
          ["man_green", 180, 116, { comes: -1 }],
          ["stones", 296, 76, { loop: "" }],
        ],
        { light: 180 },
      ],
      [
        4,
        "“Behold, the Protector of Israel will neither slumber nor sleep.”",
        "hills_night",
        [STARS, ["man_green", 150, 114], ["lamb", 214, 58, { y: 192 }], ["lamb", 258, 50, { y: 192 }]],
        { light: 180 },
      ],
      [
        5,
        "“The LORD is your keeper; the LORD is the shade on your right hand.”",
        "green_pasture",
        [
          ["olive_tree", 240, 150, { y: 184, loop: "sway" }],
          ["man_green", 150, 112, { comes: -1 }],
        ],
      ],
      [6, "“The sun will not strike you by day, nor the moon by night.”", "creation_day4_lights", []],
      [
        7,
        "“The LORD will guard you from all evil; He will preserve your soul.”",
        "dark_valley",
        [["man_green", 180, 116, { comes: -1 }]],
        { light: 180 },
      ],
      [
        8,
        "“The LORD will watch over your coming and going, both now and forevermore.”",
        "flat_roof_home",
        [
          ["man_green", 112, 114, { comes: -1 }],
          ["young_woman_joyful_gold", 214, 108, LEFT],
          ["girl_joyful", 272, 86, { ...LEFT, hops: true, start: 5 }],
        ],
        { light: 180 },
      ],
    ],
  ],
  "PSA.139": [
    "God knows me",
    [
      [
        1,
        "David sings, “O LORD, You have searched me and known me.”",
        "hills_dusk",
        [["david", 180, 118, { talks: true }]],
        { light: 180 },
      ],
      [
        2,
        "“You know when I sit and when I rise; You understand my thoughts from afar.”",
        "green_pasture",
        [["david_ready", 206, 114, { ...LEFT, comes: 1 }], lamb(128, 194, 60)],
      ],
      [
        4,
        "“Even before a word is on my tongue, You know all about it, O LORD.”",
        "hill_country_olive_fig_trees",
        [["david", 180, 116, { talks: true }]],
      ],
      [
        7,
        "“Where can I go to escape Your Spirit? Where can I flee from Your presence?”",
        "wilderness_desert_road",
        [["david_ready", 180, 114, { comes: -1 }]],
      ],
      [9, "“If I rise on the wings of the dawn, if I settle by the farthest sea,”", wingsOfTheDawn],
      [
        10,
        "“even there Your hand will guide me; Your right hand will hold me fast.”",
        "sea_of_galilee",
        [["david_ready", 180, 116, { comes: -1 }]],
        { light: 180 },
      ],
      [
        12,
        "“even the darkness is not dark to You, but the night shines like the day, for darkness is as light to You.”",
        "hills_night",
        [STARS, ["david_ready", 210, 114, LEFT], lamb(132, 194, 56)],
        { light: 190 },
      ],
      [
        13,
        "“For You formed my inmost being; You knit me together in my mother’s womb.”",
        "home_room",
        [
          ["young_woman_joyful_blue", 126, 112, { bows: true }],
          ["baby_in_basket", 204, 72, { y: 196, loop: "" }],
        ],
        { light: 180 },
      ],
      [
        14,
        "“I praise You, for I am fearfully and wonderfully made. Marvelous are Your works, and I know this very well.”",
        "green_pasture",
        [
          ["girl_joyful", 88, 90, { hops: true }],
          ["boy_standing", 150, 88, { hops: true, start: 2 }],
          ["david_glad", 220, 110, { ...LEFT, talks: true }],
          ["youth_rust", 284, 96, LEFT],
        ],
        { light: 180 },
      ],
      [
        17,
        "“How precious to me are Your thoughts, O God, how vast is their sum! If I were to count them, they would outnumber the grains of sand;”",
        "sea_of_galilee",
        [["david_ready", 176, 116, { comes: -1 }]],
      ],
      [
        23,
        "“Search me, O God, and know my heart; test me and know my concerns.”",
        "hills_dusk",
        [["david_ready", 180, 118, { bows: true }]],
        { light: 180 },
      ],
      [24, "“See if there is any offensive way in me; lead me in the way everlasting.”", everlastingWay],
    ],
  ],
  "PSA.150": [
    "Praise God with music",
    [
      [
        1,
        "“Hallelujah! Praise God in His sanctuary. Praise Him in His mighty heavens.”",
        "temple_courtyard",
        [
          ["young_woman_joyful_blue", 112, 110, { hops: true }],
          ["old_man_joyful", 182, 110, { hops: true, start: 2 }],
          ["girl_joyful", 246, 88, { ...LEFT, hops: true, start: 1 }],
        ],
        { many: "glad", light: 180 },
      ],
      [
        2,
        "“Praise Him for His mighty acts; praise Him for His excellent greatness.”",
        "red_sea_waters_return",
        [],
      ],
      [
        3,
        "“Praise Him with the sound of the horn; praise Him with the harp and lyre.”",
        { seconds: PRAISE, parts: hornAndHarp() },
      ],
      [
        4,
        "“Praise Him with tambourine and dancing; praise Him with strings and flute.”",
        "hills_dusk",
        [
          ["young_man_joyful_rust", 216, 100, { y: 178, hops: true }],
          ["girl_joyful", 272, 88, { ...LEFT, y: 182, hops: true, start: 1 }],
          ["miriam", 98, 158, { y: 203, shade: false }],
        ],
      ],
      [
        5,
        "“Praise Him with clashing cymbals; praise Him with resounding cymbals.”",
        "ancient_city_street",
        [
          ["young_man_joyful_rust", 82, 112, { hops: true }],
          ["old_man_joyful", 156, 108, { hops: true, start: 1 }],
          ["young_woman_joyful_plum", 224, 108, { ...LEFT, hops: true, start: 2 }],
          ["boy_standing", 286, 86, { ...LEFT, hops: true, start: 3 }],
        ],
        { many: "glad" },
      ],
      [
        6,
        "“Let everything that has breath praise the LORD! Hallelujah!”",
        "creation_day6_animals_people",
        [],
      ],
    ],
  ],
  "ISA.40": [
    "Like a shepherd",
    [
      [
        1,
        "Isaiah tells God’s message: “‘Comfort, comfort My people,’ says your God.”",
        "hills_dusk",
        [["isaiah", 180, 120, { talks: true }]],
        { light: 180 },
      ],
      [
        3,
        "“A voice of one calling: ‘Prepare the way for the LORD in the wilderness; make a straight highway for our God in the desert.’”",
        straightHighway,
      ],
      [
        8,
        "“The grass withers and the flowers fall, but the word of our God stands forever.”",
        "green_pasture",
        [
          ["wildflowers", 86, 84, { y: 196, loop: "sway" }],
          ["scroll_on_reading_stand", 180, 76, BESIDE],
          ["wildflowers", 276, 84, { y: 196, loop: "sway" }],
        ],
        { light: 180 },
      ],
      [
        9,
        "“Go up on a high mountain, O Zion, herald of good news.” Say, “Here is your God!”",
        "mountain_top",
        [["young_man_joyful_rust", 180, 116, { hops: true }]],
        { light: 180 },
      ],
      [
        11,
        "“He tends His flock like a shepherd; He gathers the lambs in His arms and carries them close to His heart.”",
        "green_pasture",
        [["shepherd_blue", 150, 112, { talks: true }], lamb(94, 194, 60), lamb(206, 186, 46), lamb(226, 196, 54, LEFT), lamb(290, 190, 46, LEFT)],
        { light: 180 },
      ],
      [
        26,
        "“Lift up your eyes on high: Who created all these? He leads forth the starry host by number; He calls each one by name.”",
        "hills_night",
        [STARS, ["man_green", 136, 112, { talks: true }], ["boy_standing", 208, 86, LEFT]],
      ],
      [
        28,
        "“The LORD is the everlasting God, the Creator of the ends of the earth. He will not grow tired or weary;”",
        "calm_sea",
        [],
        { light: 180 },
      ],
      [
        29,
        "“He gives power to the faint and increases the strength of the weak.”",
        "desert_dusk",
        [
          ["old_man_joyful", 128, 110, { talks: true, comes: -1 }],
          ["youth_rust_sad", 214, 98, LEFT],
        ],
        { light: 180 },
      ],
      [
        31,
        "“But those who wait upon the LORD will renew their strength; they will mount up with wings like eagles;”",
        eaglesWings,
      ],
      [31, "“they will run and not grow weary, they will walk and not faint.”", runNotWeary],
    ],
  ],
  "PHP.4": [
    "Be glad and pray",
    [
      [
        1,
        "Paul is a prisoner, but he writes a letter full of joy to his friends in Philippi.",
        "paul_writing_epistle_prison",
        [],
      ],
      [
        4,
        "“Rejoice in the Lord always. I will say it again: Rejoice!”",
        "home_room_2",
        [
          ["young_woman_joyful_plum", 96, 110, { hops: true }],
          ["old_man_joyful", 170, 110, { hops: true, start: 3 }],
          ["young_man_joyful_rust", 260, 110, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [5, "“Let your gentleness be apparent to all. The Lord is near.”", "love_patient_kind", []],
      [
        6,
        "“Be anxious for nothing, but in everything, by prayer and petition, with thanksgiving, present your requests to God.”",
        "home_night",
        [["young_man_kneeling_rust", 180, 106, { bows: true }]],
        { light: 180 },
      ],
      [
        7,
        "“And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus.”",
        "hills_dusk",
        [
          ["young_woman_standing_blue", 146, 110],
          ["girl_standing", 214, 86, { ...LEFT, hops: true }],
        ],
        { light: 180 },
      ],
      [
        8,
        "“whatever is true, whatever is honorable, whatever is right, whatever is pure, whatever is lovely, whatever is admirable—”",
        "creation_day3_land_plants",
        [],
      ],
      [
        8,
        "“if anything is excellent or praiseworthy—think on these things.”",
        "green_pasture",
        [
          ["boy_standing", 144, 90, { hops: true }],
          ["wildflowers", 210, 72, { y: 196, loop: "sway" }],
          ["old_woman_standing", 276, 106, { ...LEFT, talks: true }],
        ],
      ],
      [
        13,
        "“I can do all things through Christ who gives me strength.”",
        "roman_prison",
        [["paul_speaking", 180, 120, { talks: true }]],
        { light: 180 },
      ],
      [
        18,
        "The people of Philippi had sent Paul gifts to help him, and he thanks them.",
        "roman_prison",
        [
          ["paul_speaking", 108, 116, { talks: true }],
          ["vegetable_basket", 176, 56, BESIDE],
          ["man_blue", 248, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        19,
        "“And my God will supply all your needs according to His glorious riches in Christ Jesus.”",
        "roman_prison",
        [["paul_speaking", 180, 120, { talks: true }]],
        { light: 180 },
      ],
    ],
  ],
  "1JN.4": [
    "God is love",
    [
      [
        7,
        "John writes, “Beloved, let us love one another, because love comes from God.”",
        "hills_dusk",
        [["john_revelator_writing_scroll", 180, 118]],
        { light: 180 },
      ],
      [
        9,
        "“This is how God’s love was revealed among us: God sent His one and only Son into the world, so that we might live through Him.”",
        "jesus_birth_manger",
        [],
      ],
      [
        10,
        "“And love consists in this: not that we loved God, but that He loved us and sent His Son as the atoning sacrifice for our sins.”",
        "risen_jesus_tomb_sunrise",
        [],
        { hush: true },
      ],
      [11, "“Beloved, if God so loved us, we also ought to love one another.”", "love_patient_kind", []],
      [
        12,
        "“No one has ever seen God; but if we love one another, God remains in us, and His love is perfected in us.”",
        "ancient_city_street",
        [
          ["young_woman_standing_gold", 104, 108, { comes: -1 }],
          ["bread_basket", 162, 52, BESIDE],
          ["old_woman_standing", 224, 106, LEFT],
          ["boy_standing", 284, 84, LEFT],
        ],
      ],
      [
        16,
        "“God is love; whoever abides in love abides in God, and God in him.”",
        "family_loving_children",
        [],
      ],
      [
        18,
        "“There is no fear in love, but perfect love drives out fear,”",
        "home_night",
        [
          ["young_woman_standing_blue", 142, 112],
          ["girl_standing", 210, 88, { ...LEFT, comes: 1 }],
        ],
        { light: 180 },
      ],
      [19, "“We love because He first loved us.”", "jesus_welcomes_blesses_children", []],
      [
        21,
        "“And we have this commandment from Him: Whoever loves God must love his brother as well.”",
        "green_pasture",
        [
          ["youth_rust", 142, 100, { talks: true }],
          ["boy_standing", 214, 88, { ...LEFT, hops: true }],
        ],
        { light: 180 },
      ],
    ],
  ],
};
