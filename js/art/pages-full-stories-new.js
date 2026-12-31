// The New Testament part of the kids' storybooks told page by page. How an entry is written: pages-full-stories.js.
import { touches } from "./he-touches-them.js";
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { WALK, sheepFollow, wolfComes } from "./along-the-way.js";
import { abrahamGoes } from "./the-letters.js";
import { feast, seated } from "./pages-short-stories.js";
import { boat, sail, shaded, waves, pit } from "./scenery.js";

const LEFT = { flip: true };
const criesLeft = { flip: true, mood: "cry" };
const angry = { mood: "blush" };
const angryLeft = { flip: true, mood: "blush" };

// A Roman silver coin, large enough to see (Luke 20:24).
const COIN = shaded(
  ["#f4f1ea", "#c9c4b8", "#8f897c"],
  (silver) =>
    `<circle cx="150" cy="142" r="6.5" fill="${silver}" stroke="#5b3a1e" stroke-width="1.3"/><path d="M148 145 q .5 -2 -.5 -3 q -1 -3 2 -3.5 q 2.5 0 2.5 2 l 1 1 l -1 .5 q 0 1.5 -1.5 1.5 l .5 1.5 Z" fill="#7d7769"/>`,
);

// The seven baskets left over (Matthew 15:37; Mark 8:8).
const SEVEN = [
  [60, 178],
  [120, 178],
  [180, 178],
  [240, 178],
  [90, 198],
  [154, 198],
  [218, 198],
].map(([x, y]) => ["bread_basket", x, 58, { y, loop: "" }]);

// One of the idols that stand all over Athens (Acts 17:16), with its shadow on the ground.
const idol = (x, y, tall) => `<ellipse cx="${x}" cy="${y - 1}" rx="${tall * 0.28}" ry="4" fill="#3a2414" opacity="0.25"/><image href="img/kids/gold_statue.webp" x="${x - tall * 0.229}" y="${y - tall}" width="${tall * 0.458}" height="${tall}"/>`;
// The coats laid at Saul's feet (Acts 7:58), folded and piled up.
const coat = (y, wide, [cloth, edge]) => `<path d="M${-wide} ${y} q -4 -7 3 -12 q ${wide} -8 ${2 * wide - 6} 0 q 7 5 3 12 q ${-wide} 6 ${-2 * wide} 0 Z" fill="${cloth}"/><path d="M${3 - wide} ${y - 5} q ${wide} 6 ${2 * wide - 6} 0" stroke="${edge}" stroke-width="2" fill="none"/>`;
const pileOfCoats = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="2" rx="36" ry="6" fill="#3a2416" opacity="0.28"/><g stroke="#4a2c18" stroke-width="1.6" stroke-linejoin="round">${coat(0, 30, ["#8c5a34", "#c89a62"])}${coat(-10, 28, ["#4f6277", "#93a5b5"])}${coat(-20, 26, ["#a8743c", "#e2bb7a"])}${coat(-30, 23, ["#7a4a4a", "#c08c80"])}</g></g>`;

export const NEW_TESTAMENT = {
  // Matthew
  "MAT.10": [
    "Jesus sends out the twelve",
    [
      [
        1,
        "Jesus calls His twelve friends. He gives them power to heal people who are sick.",
        "hill_country_olive_fig_trees",
        [
          ["andrew", 38, 100],
          ["peter_open", 90, 106],
          ["jesus", 180, 122, { talks: true }],
          ["john_apostle", 252, 104, { ...LEFT, comes: 1 }],
          ["philip_apostle", 300, 102, { ...LEFT, comes: 1 }],
          ["matthew", 328, 100, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        2,
        "Their names are Peter, Andrew, James, John, Philip, Bartholomew, Thomas, Matthew, another James, Thaddaeus, Simon, and Judas, who later turned against Jesus.",
        "green_pasture",
        [
          ["man_blue", 62, 92, { y: 166 }],
          ["simeon", 112, 92, { y: 166 }],
          ["benjamin", 160, 92, { y: 166 }],
          ["elisha", 208, 92, { ...LEFT, y: 166 }],
          ["judas_iscariot", 306, 92, { ...LEFT, y: 166 }],
          ["peter_open", 36, 100, { y: 196, talks: true, start: 3 }],
          ["andrew", 86, 98, { y: 196 }],
          ["james_son_of_zebedee", 136, 100, { y: 196 }],
          ["john_apostle", 184, 98, { y: 196 }],
          ["philip_apostle", 232, 98, { ...LEFT, y: 196 }],
          ["thomas", 280, 98, { ...LEFT, y: 196 }],
          ["matthew", 328, 98, { ...LEFT, y: 196 }],
        ],
      ],
      [
        7,
        "He sends them to tell people, “The kingdom of heaven is near.” He says, “Freely you have received; freely give.”",
        "village_road",
        [
          ["peter_open", 88, 110, { comes: -1 }],
          ["andrew", 150, 106, { comes: -1 }],
          ["old_woman_standing", 236, 106, LEFT],
          ["boy_standing", 290, 84, LEFT],
        ],
      ],
      [
        9,
        "They do not need to take money, a bag or extra clothes. God will take care of them through the people they meet.",
        "hills_road",
        [
          ["jesus", 104, 122, { talks: true }],
          ["james_son_of_zebedee", 210, 108, LEFT],
          ["thomas", 278, 106, LEFT],
        ],
      ],
      [
        12,
        "“As you enter the home, greet its occupants,” Jesus says. If people will not listen, they should go on to the next town.",
        "flat_roof_home",
        [
          ["philip_apostle", 100, 108, { comes: -1 }],
          ["matthew", 160, 106, { comes: -1 }],
          ["old_woman_standing", 262, 106, { ...LEFT, hops: true, start: 5 }],
        ],
      ],
      [
        16,
        "Some people will not be kind to them. Jesus says, “Do not worry about how to respond or what to say. In that hour you will be given what to say.”",
        "hills_dusk",
        [
          ["jesus_adult_solemn", 180, 122, { talks: true }],
          ["james_son_of_zebedee", 88, 106],
          ["thomas", 272, 106, LEFT],
        ],
      ],
      [
        29,
        "The Father cares about every little sparrow. Jesus says, “So do not be afraid; you are worth more than many sparrows.”",
        "green_pasture",
        [
          ["jesus", 156, 122, { talks: true }],
          ["sparrow", 236, 28, { y: 188, hops: true }],
          ["sparrow", 282, 36, { y: 192, hops: true, start: 2 }],
        ],
      ],
      [
        30,
        "“And even the very hairs of your head are all numbered,” Jesus says.",
        "green_pasture",
        [
          ["jesus", 134, 122, { talks: true }],
          ["girl_joyful", 222, 86, { ...LEFT, hops: true }],
          ["boy_standing", 280, 84, LEFT],
        ],
        { light: 180 },
      ],
      [
        32,
        "“Everyone who confesses Me before men, I will also confess him before My Father in heaven,” Jesus says.",
        "hills_dusk",
        [
          ["jesus", 180, 122, { talks: true }],
          ["andrew", 88, 106],
          ["peter_open", 272, 108, LEFT],
        ],
      ],
      [
        40,
        "“He who receives you receives Me,” Jesus tells His friends, “and he who receives Me receives the One who sent Me.”",
        "home_room",
        [
          ["jesus", 180, 122, { talks: true }],
          ["matthew", 92, 106],
          ["thomas", 268, 106, LEFT],
        ],
      ],
      [
        42,
        "Jesus says that anyone who gives even a cup of cold water to one of these little ones, because he is His disciple, “will never lose his reward.”",
        "village_road",
        [
          ["girl_standing", 128, 90, { comes: -1 }],
          ["water_pitcher", 180, 48, { y: 194, loop: "" }],
          ["philip_apostle", 242, 108, LEFT],
        ],
      ],
    ],
  ],
  "MAT.12": [
    "Jesus does good on the Sabbath",
    [
      [
        1,
        "On the Sabbath, the day of rest, Jesus’ friends are hungry. They pick some grain to eat, and some leaders say that is wrong.",
        "wheat_field_gold",
        [
          ["peter_open", 106, 108, { bows: true }],
          ["john_apostle", 160, 104, { comes: -1 }],
          ["jesus", 226, 120, { comes: -1 }],
          ["leader_gray", 312, 110, LEFT],
        ],
      ],
      [
        8,
        "“For the Son of Man is Lord of the Sabbath,” Jesus tells the leaders.",
        "green_pasture",
        [
          ["jesus", 132, 122, { talks: true }],
          ["leader_gray", 238, 112, LEFT],
          ["leader_stern", 306, 110, { ...LEFT, shakes: true }],
        ],
        { light: 132 },
      ],
      [
        9,
        "Then Jesus sees a man whose hand does not work. People watch to see if He will heal on the Sabbath.",
        "stone_hall",
        [
          ["jesus", 126, 122],
          ["young_man_troubled_blue", 212, 112, { ...LEFT, shakes: true }],
          ["leader_gray", 306, 112, LEFT],
        ],
      ],
      [
        10,
        "“Is it lawful to heal on the Sabbath?” they ask Him. They want to get Him in trouble.",
        "stone_hall",
        [
          ["jesus_adult_solemn", 110, 122],
          ["leader_gray", 226, 112, { ...LEFT, talks: true }],
          ["leader_stern", 296, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        11,
        "Jesus says that anyone would lift a sheep out of a pit on the Sabbath. “How much more valuable is a man than a sheep! Therefore it is lawful to do good on the Sabbath.”",
        {
          seconds: 11,
          parts: [
            backdrop("green_pasture"),
            paint(pit(246, 182, 92)),
            together([put("lamb", 246, 200, 60, { loop: "breathe", shade: false })], { within: [[200, 100], [292, 100], [292, 184], [276, 189], [246, 192], [216, 189], [200, 184]] }),
            someone("jesus_adult_solemn", 126, { size: 122, talks: true }),
          ],
        },
      ],
      [
        13,
        "Jesus says to the man, “Stretch out your hand.” He does, and it is well!",
        "stone_hall",
        [
          ["jesus", 130, 122, { talks: true }],
          ["young_man_standing_blue", 218, 112, { ...LEFT, hops: true, start: 5 }],
        ],
        { light: 218 },
      ],
      [
        14,
        "The leaders are angry. They go out and make a plan to kill Jesus.",
        "village_road",
        [
          ["leader_stern", 122, 108, { talks: true }],
          ["leader_gray", 192, 112],
          ["elder_red_sad", 262, 110, { ...LEFT, shakes: true }],
        ],
        { dark: 0.15 },
      ],
      [
        15,
        "Jesus goes away from there. Large crowds follow Him, and He heals them all.",
        "sea_of_galilee",
        [
          ...touches(104, "sick_man_sitting_ill", 112, { by: 48, becomes: "sick_man_sitting_begging" }),
          ["old_woman_standing", 260, 106, { ...LEFT, comes: 1 }],
          ["girl_joyful", 316, 84, { ...LEFT, hops: true, start: 2 }],
        ], { many: "calm" },
      ],
      [
        18,
        "Long ago God said through Isaiah, “Here is My Servant, whom I have chosen, My beloved, in whom My soul delights.”",
        "hills_dusk",
        [["jesus", 180, 124, { comes: -1 }]],
        { light: 180 },
      ],
      [
        22,
        "Jesus heals a man who cannot see or talk, and the crowds are amazed.",
        "village_road",
        [
          ...touches(116, "bartimaeus_blind", 114, { becomes: "bartimaeus_sees" }),
          ["young_woman_joyful_gold", 268, 106, { ...LEFT, hops: true, start: 2 }],
          ["old_man_joyful", 324, 106, LEFT],
        ], { many: "glad" },
      ],
      [
        23,
        "“Could this be the Son of David?” the people ask.",
        "village_road",
        [
          ["man_green", 92, 110, { talks: true }],
          ["young_woman_standing_blue", 160, 106],
          ["youth_rust", 222, 96, { ...LEFT, comes: 1 }],
          ["old_man_joyful", 286, 108, LEFT],
        ], { many: "calm" },
      ],
    ],
  ],
  "MAT.15": [
    "A mother’s great faith, and food for four thousand",
    [
      [
        1,
        "Some leaders ask why Jesus’ friends do not wash their hands the special way before they eat.",
        "village_road",
        [
          ["leader_gray", 78, 114, { comes: -1 }],
          ["leader_stern", 146, 110, { comes: -1, talks: true }],
          ["jesus", 244, 122, LEFT],
        ],
      ],
      [
        10,
        "Jesus says to the crowd, “A man is not defiled by what enters his mouth, but by what comes out of it.”",
        "village_road",
        [
          ["jesus", 106, 122, { talks: true }],
          ["man_green", 202, 110, { ...LEFT, comes: 1 }],
          ["young_woman_standing_gold", 264, 106, { ...LEFT, comes: 1 }],
          ["boy_standing", 318, 84, { ...LEFT, comes: 1 }],
        ], { many: "calm" },
      ],
      [
        21,
        "A mother from another country cries out for help. Her daughter is suffering very much.",
        "orchard_road",
        [
          ["young_woman_crying_rust", 112, 110, { mood: "cry", comes: -1 }],
          ["jesus_adult_solemn", 218, 122, LEFT],
          ["peter_open", 290, 108, LEFT],
        ],
      ],
      [
        25,
        "She kneels in front of Jesus. “Lord, help me!” she says. She does not give up.",
        "orchard_road",
        [
          ["mother_kneels_rust", 146, 98],
          ["jesus_adult_solemn", 230, 122, LEFT],
        ],
      ],
      [
        28,
        "“O woman,” Jesus answers, “your faith is great! Let it be done for you as you desire.” Her daughter is healed from that very hour.",
        "home_room_2",
        [
          ["young_woman_joyful_rust", 142, 112],
          ["girl_joyful", 220, 88, { ...LEFT, hops: true }],
        ],
        { light: 180 },
      ],
      [
        29,
        "Beside the Sea of Galilee, big crowds bring people who cannot walk, see or talk. Jesus heals them.",
        "sea_of_galilee",
        [
          ...touches(108, "kneeling_man_brown", 122, { becomes: "kneeling_man_glad" }),
          ["young_woman_joyful_gold", 258, 106, { ...LEFT, comes: 1 }],
          ["old_man_joyful", 316, 106, { ...LEFT, hops: true, start: 2 }],
        ], { many: "calm" },
      ],
      [
        32,
        "“I have compassion for this crowd,” Jesus says. They have been with Him for three days, and they have nothing to eat.",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 126, 122, { talks: true }],
          ["andrew", 218, 110, LEFT],
          ["philip_apostle", 282, 108, LEFT],
        ], { many: "calm" },
      ],
      [
        34,
        "They have seven loaves and a few small fish. Jesus thanks God, and His friends pass out the food.",
        "feeding_distribution_baskets",
        [],
      ],
      [
        37,
        "Everyone eats and has enough, and seven baskets of food are left over! There are four thousand men, besides women and children.",
        "green_pasture",
        [...SEVEN, ["andrew", 314, 110, { ...LEFT, comes: 1 }]], { many: "calm" },
      ],
    ],
  ],
  "MAT.16": [
    "Peter says who Jesus is",
    [
      [
        13,
        "Jesus asks His friends, “Who do people say the Son of Man is?” They have heard many different answers.",
        "rocky_spring_oasis",
        [
          ["jesus", 222, 122, { ...LEFT, talks: true }],
          ["philip_apostle", 140, 108],
          ["john_apostle", 84, 104],
          ["andrew", 34, 100],
        ],
      ],
      [
        14,
        "“Some say John the Baptist; others say Elijah; and still others, Jeremiah or one of the prophets,” they tell Him.",
        "rocky_spring_oasis",
        [
          ["andrew", 46, 104],
          ["john_apostle", 106, 106],
          ["philip_apostle", 166, 108, { talks: true }],
          ["jesus", 262, 122, LEFT],
        ],
      ],
      [
        15,
        "“But what about you?” Jesus asks. “Who do you say I am?” Peter answers, “You are the Christ, the Son of the living God.”",
        "rocky_spring_oasis",
        [
          ["andrew", 36, 104],
          ["john_apostle", 88, 104],
          ["peter_reaching", 156, 118, { talks: true, start: 4 }],
          ["jesus", 250, 122, LEFT],
        ],
        { light: 226 },
      ],
      [
        17,
        "Jesus says, “Blessed are you, Simon son of Jonah! For this was not revealed to you by flesh and blood, but by My Father in heaven.”",
        "rocky_spring_oasis",
        [
          ["jesus", 128, 122, { talks: true }],
          ["peter_open", 232, 114, LEFT],
        ],
        { light: 180 },
      ],
      [
        18,
        "“And I tell you that you are Peter, and on this rock I will build My church,” Jesus says.",
        "rocky_spring_oasis",
        [["jesus", 180, 122, { talks: true }]],
      ],
      [
        20,
        "Jesus tells His disciples not to tell anyone yet that He is the Christ.",
        "hills_dusk",
        [
          ["jesus", 98, 122, { talks: true }],
          ["peter_open", 194, 110, LEFT],
          ["john_apostle", 256, 106, LEFT],
          ["andrew", 314, 104, LEFT],
        ],
      ],
      [
        21,
        "Jesus tells them that He will suffer and be killed, and that He will be raised on the third day.",
        "desert_dusk",
        [
          ["jesus_adult_solemn", 180, 122, { talks: true }],
          ["peter_open_sad", 88, 110, { shakes: true }],
          ["john_apostle_sorrow", 270, 106, LEFT],
        ],
      ],
      [
        22,
        "Peter does not want this to happen, and says so. Jesus tells him, “For you do not have in mind the things of God, but the things of men.”",
        "desert_dusk",
        [
          ["peter_open_sad", 124, 116, { shakes: true }],
          ["jesus_adult_solemn", 228, 122, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
      [
        24,
        "Jesus says, “If anyone wants to come after Me, he must deny himself and take up his cross and follow Me.”",
        "hills_dusk",
        [
          ["jesus_sitting_talking", 180, 118, { talks: true }],
          ["peter_open", 78, 106],
          ["andrew", 276, 104, LEFT],
          ["matthew", 326, 100, LEFT],
        ],
      ],
      [
        26,
        "“What will it profit a man if he gains the whole world, yet forfeits his soul?” Jesus asks.",
        "hills_dusk",
        [
          ["jesus_adult_solemn", 180, 122, { talks: true }],
          ["philip_apostle", 88, 106],
          ["john_apostle", 270, 106, LEFT],
        ],
      ],
      [
        27,
        "Jesus says that He will come again in His Father’s glory, with His angels.",
        "desert_road_dawn",
        [["jesus", 180, 124, { talks: true }]],
        { light: 180 },
      ],
    ],
  ],
  "MAT.20": [
    "The workers in the vineyard",
    [
      [
        1,
        "Jesus tells a story. Early in the morning a farmer hires workers for his vineyard, and they agree on a day’s pay.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["old_man_joyful", 118, 116, { talks: true }],
          ["man_blue", 216, 110, { ...LEFT, comes: 1 }],
          ["young_man_standing", 282, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        3,
        "He goes back again and again all through the day, and each time he hires more workers.",
        "ancient_city_street",
        [
          ["old_man_joyful", 112, 116, { comes: -1, talks: true }],
          ["youth_rust", 214, 98, LEFT],
          ["man_green", 284, 108, LEFT],
        ],
      ],
      [
        8,
        "The ones who worked all day grumble. “These men who were hired last worked only one hour,” they say.",
        "hills_dusk",
        [
          ["old_man_joyful", 92, 114],
          ["youth_rust", 166, 96, { ...LEFT, hops: true }],
          ["man_blue_angry", 250, 110, { ...angryLeft, shakes: true }],
          ["levi", 318, 108, LEFT],
        ],
      ],
      [
        13,
        "The farmer says he has been fair, and he may be generous with what is his. God is generous like that.",
        "hills_dusk",
        [
          ["old_man_joyful", 132, 118, { talks: true }],
          ["man_blue", 236, 110, LEFT],
        ],
        { light: 132 },
      ],
      [
        26,
        "Jesus says, “Whoever wants to become great among you must be your servant.” He says that He “did not come to be served, but to serve.”",
        "desert_road_dawn",
        [
          ["jesus", 180, 122, { talks: true }],
          ["james_son_of_zebedee", 88, 108],
          ["john_apostle", 266, 106, LEFT],
          ["peter_open", 322, 106, LEFT],
        ],
      ],
      [
        30,
        "Two blind men are sitting by the road. They call out to Jesus. People tell them to be quiet, but they call even louder!",
        "desert_palm_road",
        [
          ["sick_man_sitting_begging", 72, 104, { talks: true }],
          ["young_man_troubled_blue", 144, 108, { talks: true, start: 4 }],
          ["man_green", 222, 108, { ...LEFT, talks: true, start: 2 }],
          ["jesus", 308, 120, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  ],
  // Mark
  "MRK.3": [
    "Jesus chooses twelve friends",
    [
      [
        1,
        "On the Sabbath, a man with a hurt hand is in the synagogue. Some people watch to see if Jesus will heal him.",
        "stone_hall",
        [
          ["leader_gray", 60, 112],
          ["young_man_troubled_blue", 158, 112, { shakes: true }],
          ["jesus", 262, 122, { ...LEFT, comes: 1 }],
        ],
        { many: "calm" },
      ],
      [
        4,
        "Jesus asks if it is right to do good on the Sabbath. They will not answer, and it makes Him sad.",
        "stone_hall",
        [
          ["jesus_adult_solemn", 128, 122, { talks: true }],
          ["leader_gray", 232, 114, LEFT],
          ["levi", 302, 108, { ...LEFT, shakes: true }],
        ],
        { many: "calm" },
      ],
      [
        5,
        "He says to the man, “Stretch out your hand.” The man does, and his hand is well!",
        "stone_hall",
        [
          ["jesus", 130, 122, { talks: true }],
          ["young_man_standing_blue", 222, 112, { ...LEFT, hops: true, start: 5 }],
        ],
        { light: 220, many: "calm" },
      ],
      [7, "Big crowds come to the sea to find Jesus. He makes many people well.", "jesus_shore_crowds", []],
      [
        13,
        "Jesus goes up on a mountain and chooses twelve apostles. They will be with Him, and He will send them out to preach.",
        "hills_dusk",
        [
          ["jesus", 180, 124, { talks: true }],
          ["peter_open", 44, 100],
          ["andrew", 88, 102],
          ["james_son_of_zebedee", 130, 104],
          ["john_apostle", 234, 104, { ...LEFT, comes: 1 }],
          ["matthew", 280, 102, { ...LEFT, comes: 1 }],
          ["thomas", 324, 100, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        31,
        "One day a crowd is sitting around Jesus in a house. His mother and brothers are outside, asking for Him.",
        "flat_roof_home",
        [
          ["mary", 124, 112, { comes: -1 }],
          ["reuben", 194, 112, { ...LEFT, talks: true }],
          ["young_man_standing", 258, 108, LEFT],
        ],
      ],
      [
        34,
        "Jesus looks at the people around Him. “Here are My mother and My brothers!” He says. “For whoever does the will of God is My brother and sister and mother.”",
        "home_room",
        [
          ["jesus", 180, 122, { talks: true }],
          ["young_woman_standing_rust", 68, 104],
          ["girl_standing", 116, 82, { hops: true }],
          ["man_green", 252, 106, LEFT],
          ["old_woman_standing", 312, 104, LEFT],
        ],
        { light: 180, many: "calm" },
      ],
    ],
  ],
  "MRK.7": [
    "Jesus helps a little girl, and a man who cannot hear",
    [
      [
        1,
        "Some leaders are upset because Jesus’ friends do not wash their hands the special way before they eat.",
        "village_road",
        [
          ["leader_gray", 74, 114, { shakes: true }],
          ["leader_stern", 138, 110, { talks: true }],
          ["jesus", 230, 120, LEFT],
          ["peter_open", 306, 108, LEFT],
        ],
      ],
      [
        14,
        "Jesus says that it is not food that makes a person unclean. “What comes out of a man, that is what defiles him.” Bad things come from inside, from the heart.",
        "village_road",
        [
          ["jesus_adult_solemn", 122, 122, { talks: true }],
          ["young_woman_standing_gold", 216, 108, LEFT],
          ["man_green", 280, 108, LEFT],
          ["girl_standing", 332, 80, LEFT],
        ],
      ],
      [
        24,
        "A mother from another country falls at Jesus’ feet. Her little girl is troubled by an evil spirit, and she begs Him to help.",
        "home_room",
        [
          ["jesus", 124, 122],
          ["mother_kneels_rust", 222, 98, LEFT],
        ],
      ],
      [
        29,
        "“Because of this answer, you may go,” Jesus tells her. At home she finds that her little girl is well!",
        "home_room_2",
        [
          ["young_woman_joyful_rust", 142, 112],
          ["girl_joyful", 228, 84, { ...LEFT, hops: true }],
        ],
        { light: 228 },
      ],
      [
        32,
        "People bring a man who cannot hear and can hardly talk. They beg Jesus to put His hand on him.",
        "sea_of_galilee",
        [
          ["jesus", 138, 122],
          ["kneeling_man_brown", 212, 122],
          ["man_green_sad", 268, 108, { ...LEFT, talks: true }],
          ["young_woman_worried_rust", 318, 104, LEFT],
        ],
      ],
      [
        35,
        "Right away he can hear, and he talks clearly! Everyone is amazed at what Jesus does.",
        "sea_of_galilee",
        [
          ["jesus", 92, 120],
          ["kneeling_man_glad", 172, 122, { talks: true }],
          ["man_green", 252, 108, LEFT],
          ["young_woman_joyful_gold", 316, 106, { ...LEFT, hops: true }],
        ],
      ],
    ],
  ],
  "MRK.8": [
    "Seven loaves feed four thousand",
    [
      [
        1,
        "A big crowd has been with Jesus for three days, and they have nothing left to eat. “I have compassion for this crowd,” He says.",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 126, 122, { talks: true }],
          ["andrew", 218, 110, LEFT],
          ["philip_apostle", 282, 108, LEFT],
        ], { many: "calm" },
      ],
      [
        5,
        "“How many loaves do you have?” Jesus asks. They have seven, and a few small fish.",
        "green_pasture",
        [
          ["jesus", 112, 122, { talks: true }],
          ["bread_basket", 178, 56, { y: 194, loop: "" }],
          ["peter_open", 246, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        6,
        "Jesus thanks God and breaks the bread, and His friends pass it out to everyone.",
        "feeding_distribution_baskets",
        [],
      ],
      [
        8,
        "Everyone has enough, and seven baskets are left over! About four thousand people are there.",
        "green_pasture",
        [...SEVEN, ["andrew", 314, 110, { ...LEFT, comes: 1 }]], { many: "calm" },
      ],
      [
        22,
        "In Bethsaida, some people bring a blind man to Jesus. Jesus takes him by the hand and leads him out of the village.",
        "river_road",
        [
          ["jesus", 214, 122, { comes: -1 }],
          ["young_man_troubled_blue", 134, 112, { comes: -1 }],
        ],
      ],
      [
        23,
        "Jesus touches the man’s eyes. At first people look like trees walking around! Jesus touches his eyes again, and he sees everything clearly.",
        "river_road",
        [
          ...touches(140, "young_man_troubled_blue", 112, { becomes: "young_man_standing_blue" }),
        ],
        { light: 218 },
      ],
      [
        27,
        "“But what about you?” Jesus asks His friends. “Who do you say I am?” Peter answers, “You are the Christ.”",
        "rocky_spring_oasis",
        [
          ["andrew", 36, 104],
          ["john_apostle", 88, 104],
          ["peter_reaching", 156, 118, { talks: true, start: 4 }],
          ["jesus", 250, 122, LEFT],
        ],
        { light: 226 },
      ],
      [
        31,
        "Jesus tells them that He must suffer and be killed, and after three days rise again.",
        "desert_dusk",
        [
          ["jesus_adult_solemn", 180, 122, { talks: true }],
          ["peter_open_sad", 88, 110, { shakes: true }],
          ["john_apostle_sorrow", 270, 106, LEFT],
        ],
      ],
      [
        34,
        "Jesus says to the crowd, “If anyone wants to come after Me, he must deny himself and take up his cross and follow Me.”",
        "hills_dusk",
        [
          ["jesus", 126, 122, { talks: true }],
          ["peter_open", 218, 108, LEFT],
          ["young_woman_standing_gold", 280, 106, { ...LEFT, comes: 1 }],
        ], { many: "calm" },
      ],
    ],
  ],
  // Luke
  "LUK.4": [
    "Jesus says no to the devil, and reads in His hometown",
    [
      [
        1,
        "Jesus is in the desert for forty days, and He is hungry. The devil tempts Him, and each time Jesus answers with God’s Word.",
        "jesus_temptation_wilderness",
        [],
      ],
      [
        16,
        "In Nazareth, where He grew up, Jesus reads from the scroll of Isaiah: “The Spirit of the Lord is on Me, because He has anointed Me to preach good news to the poor.”",
        "stone_hall",
        [
          ["scroll_on_reading_stand", 214, 84, { loop: "" }],
          ["jesus", 146, 124, { talks: true }],
          ["elder_red", 48, 106],
          ["man_blue", 308, 106, LEFT],
        ],
      ],
      [
        21,
        "Jesus says, “Today this Scripture is fulfilled in your hearing.” At first the people speak well of Him.",
        "stone_hall",
        [
          ["jesus", 116, 122, { talks: true }],
          ["old_man_joyful", 208, 110, LEFT],
          ["man_green", 268, 108, LEFT],
          ["young_woman_standing_gold", 324, 106, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
      [
        28,
        "Then they get very angry. They push Him out of town to the edge of a hill, but He walks right through the crowd and leaves.",
        "desert_dusk",
        [
          ["man_blue_angry", 84, 112, { ...angry, shakes: true }],
          ["levi", 146, 110, { shakes: true }],
          ["jesus_adult_solemn", 262, 122],
        ], { many: "worried" },
      ],
      [
        38,
        "Peter’s mother-in-law is in bed with a high fever. They ask Jesus to help her.",
        "home_room",
        [
          ["jesus_adult_solemn", 72, 120, { comes: -1 }],
          ["old_woman_ill", 196, 150, { y: 200, loop: "" }],
          ["peter_open_sad", 316, 110, { ...LEFT, talks: true }],
        ],
      ],
      [
        39,
        "Jesus tells the fever to go, and it leaves her! She gets up right away and takes care of everyone.",
        "home_room",
        [
          ["jesus", 104, 120],
          ["old_woman_standing", 206, 112, { ...LEFT, hops: true }],
          ["bread_on_table", 262, 70, { y: 196, loop: "" }],
          ["peter_open", 322, 110, LEFT],
        ],
      ],
      [
        40,
        "As the sun goes down, people bring everyone who is sick. Jesus puts His hands on each one and heals them.",
        "hills_dusk",
        [
          ["young_woman_joyful_blue", 78, 106],
          ...touches(158, "sick_man_sitting_ill", 114, { by: 48, becomes: "sick_man_sitting_begging" }),
          ["old_woman_ill", 304, 128, { y: 200, loop: "" }],
        ],
        { many: "calm", light: 176 },
      ],
    ],
  ],
  "LUK.6": [
    "Love your enemies",
    [
      [
        1,
        "On the Sabbath, Jesus’ friends pick some grain to eat. Some leaders do not like it. Jesus says, “The Son of Man is Lord of the Sabbath.”",
        "wheat_field_gold",
        [
          ["peter_open", 110, 108, { bows: true }],
          ["jesus", 192, 122, { ...LEFT, talks: true }],
          ["leader_gray", 288, 112, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        6,
        "On another Sabbath, Jesus says to a man with a hurt hand, “Stretch out your hand.” The man does, and it is well!",
        "stone_hall",
        [
          ["jesus", 130, 122, { talks: true }],
          ["young_man_standing_blue", 222, 112, { ...LEFT, hops: true, start: 5 }],
        ],
        { light: 220 },
      ],
      [
        12,
        "Jesus goes up on a mountain and prays to God all night long.",
        "hills_night",
        [
          ["stars", 180, 60],
          ["jesus_praying", 180, 124, { bows: true }],
        ],
        { light: 180 },
      ],
      [
        13,
        "In the morning He chooses twelve of His followers and calls them apostles.",
        "hills_dusk",
        [
          ["jesus", 180, 124, { talks: true }],
          ["peter_open", 44, 100],
          ["andrew", 88, 102],
          ["james_son_of_zebedee", 130, 104],
          ["john_apostle", 234, 104, { ...LEFT, comes: 1 }],
          ["matthew", 280, 102, { ...LEFT, comes: 1 }],
          ["thomas", 324, 100, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        17,
        "A great crowd comes to hear Jesus and to be healed. He says, “Blessed are you who weep now, for you will laugh.”",
        "sermon_on_mount",
        [],
      ],
      [
        27,
        "“Love your enemies, do good to those who hate you, bless those who curse you, pray for those who mistreat you.”",
        "green_pasture",
        [["jesus", 180, 124, { talks: true }]],
        { light: 180 },
      ],
      [31, "“Do to others as you would have them do to you.”", "love_patient_kind", []],
      [
        36,
        "“Be merciful, just as your Father is merciful.” Jesus says, “Forgive, and you will be forgiven.”",
        "hills_dusk",
        [
          ["man_blue", 130, 112, { comes: -1 }],
          ["man_green", 226, 112, { ...LEFT, bows: true }],
        ],
        { light: 180 },
      ],
      [
        43,
        "“For each tree is known by its own fruit,” Jesus says. What is in our hearts comes out in our words.",
        "green_pasture",
        [
          ["fruit_tree", 242, 146, { y: 184, loop: "sway" }],
          ["jesus", 122, 122, { talks: true }],
        ],
      ],
      [
        47,
        "Someone who hears Jesus’ words and does them is like a man who built his house on rock. The flood came, and it stood. Another house had no foundation, and it fell.",
        "wise_foolish_houses",
        [],
      ],
    ],
  ],
  "LUK.12": [
    "Do not worry",
    [
      [
        13,
        "A man wants Jesus to tell his brother to share with him. Jesus says, “Guard yourselves against every form of greed.” Life is more than the things we have.",
        "village_road",
        [
          ["jesus", 116, 122, { talks: true, start: 4 }],
          ["man_green", 226, 110, { ...LEFT, talks: true }],
          ["youth_rust", 292, 96, LEFT],
        ],
      ],
      [
        16,
        "He tells a story. A rich man grows so much food that he plans to build bigger barns and keep it all for himself.",
        "wheat_field_gold",
        [
          ["rich_young_man", 166, 116, { talks: true }],
          ["vegetable_basket", 242, 58, { y: 194, loop: "" }],
        ],
      ],
      [
        20,
        "But that night the man dies, and he can take none of it with him. He was not rich toward God.",
        "home_night",
        [
          ["grain_basket", 118, 60, { y: 190, loop: "" }],
          ["vegetable_basket", 180, 60, { y: 194, loop: "" }],
          ["grain_basket", 242, 60, { y: 190, loop: "" }],
        ],
        { hush: true },
      ],
      [
        22,
        "Jesus says, “Do not worry about your life.” God feeds the birds. “How much more valuable you are than the birds!”",
        "green_pasture",
        [
          ["jesus_sitting_talking", 150, 118, { talks: true }],
          ["sparrow", 238, 28, { y: 188, hops: true }],
          ["sparrow", 288, 36, { y: 190, hops: true, start: 2 }],
        ],
      ],
      [
        27,
        "“Consider how the lilies grow,” Jesus says. “They do not labor or spin.” Even King Solomon was not dressed like one of these. God will take care of you too.",
        "green_pasture",
        [
          ["jesus_sitting_talking", 180, 116, { talks: true }],
          ["wildflowers", 74, 80, { y: 194, loop: "sway" }],
          ["wildflowers", 300, 84, { y: 196, loop: "sway" }],
        ],
      ],
      [
        35,
        "Jesus says, “Be dressed for service and keep your lamps burning.” Be ready, like servants waiting for their master to come home.",
        "home_night",
        [
          ["servant_male_jug", 116, 110, { comes: -1 }],
          ["lamp_on_table", 180, 56, { y: 194, loop: "" }],
          ["servant_female_basket", 244, 108, { ...LEFT, comes: 1 }],
        ],
        { light: 180 },
      ],
    ],
  ],
  "LUK.13": [
    "A woman stands up straight",
    [
      [
        6,
        "Jesus tells a story about a fig tree with no fruit. The gardener asks for one more year to take care of it.",
        "hill_country_olive_fig_trees",
        [
          ["man_blue", 70, 114],
          ["youth_rust", 160, 100, { ...LEFT, talks: true }],
          ["fig_tree_leaves", 266, 132, { y: 190, loop: "sway" }],
        ],
      ],
      [
        10,
        "On the Sabbath, Jesus sees a woman who has been bent over for eighteen years. She cannot stand up straight.",
        "stone_hall",
        [
          ["jesus", 124, 122],
          ["old_woman_grieving", 226, 104, { ...LEFT, comes: 1 }],
        ],
        { many: "calm" },
      ],
      [
        12,
        "“Woman, you are set free from your disability,” Jesus says, and He puts His hands on her. Right away she stands up straight and praises God!",
        "stone_hall",
        [
          ...touches(144, "old_woman_grieving", 104, { by: 52, becomes: "old_woman_standing" }),
        ],
        { light: 200, many: "calm" },
      ],
      [
        14,
        "One leader is upset that Jesus healed on the day of rest. Jesus says that people give their animals water on that day too.",
        "village_road",
        [
          ["jesus_adult_solemn", 118, 122, { talks: true }],
          ["leader_gray", 212, 114, { ...LEFT, shakes: true }],
          ["donkey", 306, 92, { y: 190, flip: true }],
        ],
      ],
      [
        18,
        "God’s kingdom is like a tiny mustard seed. It grows into a tree, and birds rest in its branches.",
        "mustard_seed_and_tree",
        [],
      ],
      [
        34,
        "Jesus is sad for Jerusalem. “How often I have longed to gather your children together as a hen gathers her chicks under her wings,” He says.",
        "ancient_fortress_gate",
        [["jesus_weeping", 116, 122]],
      ],
    ],
  ],
  "LUK.14": [
    "Everyone is invited",
    [
      [
        1,
        "Jesus goes to a leader’s house to eat on the Sabbath. A sick man is there, and Jesus heals him.",
        "home_room",
        [
          ...touches(124, "sick_man_standing_worried", 110, { becomes: "sick_man_standing_joyful" }),
          ["leader_gray", 304, 112, LEFT],
        ],
      ],
      [
        7,
        "Some guests want the best seats. Jesus tells them to sit in the last place. He says, “The one who humbles himself will be exalted.”",
        "home_room",
        [...seated(["jesus", 84], ["reuben", 148], ["leader_gray", 212], ["man_green", 276]), feast()],
      ],
      [
        16,
        "In His story, a man gets a big dinner ready. But one guest after another is too busy to come.",
        "home_room_2",
        [
          ["old_man_joyful", 122, 110, { y: 178, shade: false }],
          ["youth_rust_sad", 236, 96, { flip: true, y: 178, shade: false, comes: 1, talks: true }],
          feast("feast_table_2"),
        ],
      ],
      [
        21,
        "So he sends his servant to bring in people who are poor, and people who cannot see or walk.",
        "village_road",
        [
          ["youth_rust", 118, 102, { comes: -1, talks: true }],
          ["sick_man_sitting_begging", 216, 106, LEFT],
          ["old_woman_standing", 300, 108, LEFT],
        ],
      ],
      [
        23,
        "There is still room, so he sends for even more. He wants his house to be full!",
        "home_room",
        [
          ...seated(
            ["old_man_joyful", 82],
            ["sick_man_standing_joyful", 148],
            ["young_woman_joyful_plum", 214],
            ["samuel_boy", 274],
          ),
          feast("feast_table_2"),
        ],
      ],
    ],
  ],
  "LUK.16": [
    "The rich man and Lazarus",
    [
      [
        19,
        "Jesus tells about a rich man who wears fine clothes and has a feast every day.",
        "palace_windows",
        [
          ["rich_young_man", 150, 116, { y: 178, shade: false }],
          ["man_blue", 236, 110, { ...LEFT, y: 178, shade: false, talks: true }],
          feast("feast_table_2"),
        ],
      ],
      [
        20,
        "At his gate lies a poor man named Lazarus. He is sick and hungry, and he would be glad to have the crumbs.",
        "village_road",
        [
          ["rich_young_man", 262, 114],
          ["sick_man_lying_ill", 124, 112, { y: 196, loop: "", shakes: true }],
        ],
      ],
      [
        21,
        "Dogs come and lick his sores. The rich man has so much, but he does not help.",
        "village_road",
        [
          ["sick_man_sitting_begging", 130, 104],
          ["rich_young_man", 262, 114],
        ],
        { hush: true },
      ],
      [
        22,
        "Lazarus dies, and angels carry him to Abraham’s side. There he is comforted.",
        "hills_dusk",
        [
          ["abraham", 126, 120],
          ["sick_man_standing_joyful", 208, 112, LEFT],
          ["angel_standing", 300, 122, { ...LEFT, comes: 1 }],
        ],
        { light: 180 },
      ],
      [
        23,
        "The rich man dies too, and he is in pain. A great space is between them, and no one can cross it.",
        "desert_night",
        [["rich_young_man_sad", 180, 114, { shakes: true }]],
        { hush: true, dark: 0.25 },
      ],
      [
        25,
        "Abraham says that the rich man had good things all his life, while Lazarus had a very hard time. Now Lazarus is comforted.",
        "hills_dusk",
        [
          ["abraham", 128, 118, { talks: true }],
          ["sick_man_standing_joyful", 222, 110, LEFT],
        ],
        { light: 170 },
      ],
      [
        27,
        "The rich man thinks of his five brothers at home. “Let him warn them,” he begs.",
        "desert_night",
        [["rich_young_man_sad", 180, 114, { bows: true }]],
        { hush: true, dark: 0.25 },
      ],
      [
        29,
        "Abraham says that they already have God’s Word, and they should listen to it.",
        "home_night",
        [
          ["scroll_on_reading_stand", 180, 62, { y: 194, loop: "" }],
          ["lamp_on_table", 262, 56, { y: 194, loop: "" }],
        ],
        { light: 180 },
      ],
      [
        31,
        "“If they do not listen to Moses and the Prophets, they will not be persuaded even if someone rises from the dead,” Abraham says.",
        "hills_dusk",
        [["abraham", 180, 120, { talks: true }]],
        { light: 180 },
      ],
    ],
  ],
  "LUK.20": [
    "Leaders ask Jesus hard questions",
    [
      [
        1,
        "Jesus is teaching in the temple. The leaders want to know who said that He could do these things.",
        "temple_courtyard",
        [
          ["jesus", 116, 122, { talks: true }],
          ["leader_gray", 218, 114, { ...LEFT, comes: 1 }],
          ["leader_stern", 290, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        3,
        "Jesus asks them, “John’s baptism—was it from heaven, or from men?” They are afraid to answer.",
        "temple_courtyard",
        [
          ["jesus_adult_solemn", 112, 122, { talks: true }],
          ["zechariah_startled", 218, 114, LEFT],
          ["leader_stern", 292, 110, { ...LEFT, shakes: true }],
        ],
      ],
      [
        9,
        "Jesus tells a story. “A man planted a vineyard, rented it out to some tenants, and went away for a long time.”",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["old_man_joyful", 104, 112, { talks: true }],
          ["man_blue", 206, 108, { ...LEFT, comes: 1 }],
          ["levi", 266, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        10,
        "At harvest time the owner sends servants to get his share of the grapes. The farmers hurt them and give them nothing.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["youth_rust_sad", 116, 98, { shakes: true }],
          ["man_blue_angry", 210, 110, { ...LEFT, shakes: true }],
          ["man_green_angry", 268, 108, LEFT],
        ],
        { hush: true },
      ],
      [
        13,
        "“I will send my beloved son,” the owner says. “Perhaps they will respect him.”",
        "flat_roof_home",
        [
          ["old_man_worried", 120, 112, { talks: true }],
          ["young_man_standing_blue", 226, 112, { bows: true }],
        ],
      ],
      [
        15,
        "But the farmers kill his son. Jesus is telling them what the leaders will do to Him, God’s own Son.",
        "temple_courtyard",
        [["jesus_adult_solemn", 180, 124, { talks: true }]],
        { hush: true },
      ],
      [
        17,
        "“The stone the builders rejected has become the cornerstone,” Jesus reminds them. The leaders know He is talking about them.",
        "temple_courtyard",
        [
          ["jesus_adult_solemn", 116, 122, { talks: true }],
          ["leader_gray", 232, 112, LEFT],
          ["leader_stern", 300, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        20,
        "Some men try to trick Him. They ask if it is right to pay taxes to Caesar, the Roman ruler.",
        "temple_courtyard",
        [
          ["jesus", 126, 122],
          ["man_blue", 220, 110, { ...LEFT, comes: 1, talks: true }],
          ["levi", 290, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        24,
        "Jesus asks whose picture is on the coin. It is Caesar’s. Jesus says, “Give to Caesar what is Caesar’s, and to God what is God’s.”",
        "temple_courtyard",
        [
          ["jesus", 122, 122, { talks: true }],
          ["man_blue", 250, 110, LEFT],
        ],
        { front: COIN },
      ],
      [
        26,
        "They cannot trick Him. They are amazed at His answer, and they stop talking.",
        "temple_courtyard",
        [
          ["jesus", 120, 122],
          ["leader_gray", 234, 112, { ...LEFT, shakes: true }],
          ["man_green", 300, 108, LEFT],
        ],
        { light: 120 },
      ],
      [
        37,
        "Jesus tells them that the dead are raised. He says, “He is not the God of the dead, but of the living, for to Him all are alive.”",
        "temple_courtyard",
        [
          ["jesus", 180, 124, { talks: true }],
          ["young_woman_standing_gold", 82, 106],
          ["man_green", 276, 108, LEFT],
        ],
        { light: 180 },
      ],
    ],
  ],
  // John
  "JHN.1": [
    "The Word came to live with us",
    [
      [
        1,
        "In the beginning was the Word, and the Word was with God, and the Word was God. Everything was made through Him.",
        "creation_day1_light",
        [],
      ],
      [
        14,
        "The Word became a person and lived with us. John tells us that this is Jesus Christ.",
        "jesus_birth_manger",
        [],
      ],
      [
        29,
        "John the Baptist sees Jesus coming. He says, look, the Lamb of God, who takes away the sin of the world!",
        "nile_bank",
        [
          ["john_the_baptist", 116, 118, { talks: true }],
          ["jesus", 238, 122, { ...LEFT, comes: 1 }],
        ],
        { light: 238 },
      ],
      [
        40,
        "Andrew follows Jesus. Then he hurries to find his brother, and he brings Peter to Him.",
        "nile_bank",
        [
          ["jesus", 104, 122],
          ["andrew", 206, 110, { ...LEFT, comes: 1 }],
          ["peter_open", 276, 110, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        45,
        "Philip tells his friend Nathanael about Jesus. Nathanael is not so sure, and Philip says to come and see.",
        "hill_country_olive_fig_trees",
        [
          ["philip_apostle", 126, 114, { comes: -1, talks: true }],
          ["reuben", 232, 112, { ...LEFT, shakes: true }],
        ],
      ],
      [
        47,
        "Jesus already knows all about him. He saw him under the fig tree! Nathanael says that Jesus is the Son of God.",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 126, 122, { talks: true }],
          ["reuben", 224, 110, { ...LEFT, hops: true, start: 4 }],
          ["philip_apostle", 292, 108, LEFT],
        ],
      ],
    ],
  ],
  "JHN.7": [
    "Jesus calls the thirsty to come to Him",
    [
      [
        2,
        "It is time for a big feast in Jerusalem. Jesus’ own brothers do not believe in Him yet.",
        "flat_roof_home",
        [
          ["young_man_standing", 142, 108],
          ["reuben", 214, 112, { talks: true }],
          ["jesus", 302, 120, LEFT],
        ],
      ],
      [
        6,
        "“My time has not yet come,” Jesus tells them. After His brothers leave, He goes to the feast too, without telling everyone.",
        "hills_road",
        [["jesus", 180, 122]],
      ],
      [
        12,
        "At the feast, people whisper about Jesus. “He is a good man,” some of them say. Others do not think so.",
        "ancient_city_street",
        [
          ["man_green", 84, 110, { talks: true }],
          ["young_woman_standing_gold", 146, 106],
          ["man_blue", 226, 108, { ...LEFT, shakes: true }],
          ["old_woman_standing", 288, 106, LEFT],
        ],
        { many: "calm" },
      ],
      [
        14,
        "In the middle of the feast, Jesus teaches in the temple. People wonder how He knows so much.",
        "temple_courtyard",
        [
          ["jesus", 114, 122, { talks: true }],
          ["old_man_joyful", 210, 108, LEFT],
          ["man_green", 272, 108, LEFT],
          ["young_woman_standing_rust", 328, 106, LEFT],
        ],
        { many: "calm" },
      ],
      [
        16,
        "“My teaching is not My own,” Jesus says. “It comes from Him who sent Me.”",
        "temple_courtyard",
        [["jesus", 180, 124, { talks: true }]],
        { light: 180 },
      ],
      [
        31,
        "Many people believe in Jesus. “When the Christ comes, will He perform more signs than this man?” they ask.",
        "temple_courtyard",
        [
          ["old_man_joyful", 92, 108, { talks: true }],
          ["young_woman_joyful_blue", 158, 106, { hops: true }],
          ["man_green", 230, 108, LEFT],
          ["boy_standing", 286, 84, LEFT],
        ],
        { many: "calm" },
      ],
      [
        37,
        "On the last day He stands and calls out, “If anyone is thirsty, let him come to Me and drink.”",
        "temple_courtyard",
        [
          ["jesus", 176, 124, { talks: true }],
          ["man_green", 72, 104, { comes: -1 }],
          ["young_woman_standing_gold", 268, 108, LEFT],
          ["youth_rust", 326, 94, { ...LEFT, comes: 1 }],
        ],
        { light: 176, many: "calm" },
      ],
      [
        38,
        "“Whoever believes in Me, as the Scripture has said: ‘Streams of living water will flow from within him.’” Jesus is talking about the Holy Spirit.",
        "rocky_spring_oasis",
        [["jesus", 214, 124, { talks: true }]],
        { light: 214 },
      ],
      [
        43,
        "The crowd does not agree about Jesus. Some want to grab Him, but nobody touches Him.",
        "temple_courtyard",
        [
          ["man_blue_angry", 72, 108, { shakes: true }],
          ["man_green", 136, 108],
          ["jesus_adult_solemn", 214, 122],
          ["old_man_joyful", 298, 106, { ...LEFT, talks: true }],
        ],
        { many: "calm" },
      ],
      [
        45,
        "The guards sent to arrest Him come back without Him. They say that nobody ever talked like this man.",
        "stone_hall",
        [
          ["soldier_standing", 90, 112, { comes: -1 }],
          ["soldier_standing", 158, 112, { comes: -1, talks: true }],
          ["leader_stern", 270, 114, LEFT],
        ],
      ],
      [
        50,
        "Nicodemus, one of the leaders, says that they should listen to Jesus before they judge Him.",
        "stone_hall",
        [
          ["nicodemus", 122, 116, { talks: true }],
          ["leader_stern", 226, 114, LEFT],
          ["leader_gray", 298, 110, { ...LEFT, shakes: true }],
        ],
      ],
    ],
  ],
  "JHN.10": [
    "The good shepherd",
    [
      [
        1,
        "Jesus tells about a shepherd. “He calls his own sheep by name and leads them out.”",
        "green_pasture",
        [
          ["jesus", 214, 122],
          ["lamb", 142, 60, { y: 194 }],
          ["lamb", 82, 54, { y: 190 }],
          ["lamb", 40, 46, { y: 196 }],
        ],
      ],
      [
        4,
        "“His sheep follow him because they know his voice.” They will not follow a stranger.",
        { seconds: WALK, parts: sheepFollow() },
      ],
      [
        7,
        "“I am the gate,” Jesus says. “If anyone enters through Me, he will be saved. He will come in and go out and find pasture.”",
        "green_pasture",
        [
          ["jesus", 180, 124],
          ["lamb", 98, 56, { y: 194 }],
          ["lamb", 266, 56, { y: 194, flip: true }],
        ],
        { light: 180 },
      ],
      [
        10,
        "“I have come that they may have life, and have it in all its fullness.”",
        "hills_road",
        [
          ["girl_joyful", 82, 86, { hops: true }],
          ["lamb", 130, 54, { y: 196 }],
          ["jesus", 192, 122],
          ["boy_standing", 254, 86, { ...LEFT, hops: true, start: 2 }],
          ["young_woman_joyful_gold", 312, 106, LEFT],
        ],
        { light: 192 },
      ],
      [11, "“I am the good shepherd. The good shepherd lays down His life for the sheep.”", "lost_sheep", []],
      [
        12,
        "A man who is only paid to watch the sheep runs away when a wolf comes. The sheep are not his own.",
        { seconds: WALK, parts: wolfComes() },
      ],
      [
        14,
        "“I am the good shepherd,” Jesus says. “I know My sheep and My sheep know Me.”",
        "green_pasture",
        [
          ["jesus", 150, 124],
          ["lamb", 230, 62, { y: 194, flip: true }],
          ["lamb", 292, 52, { y: 190, flip: true }],
        ],
        { light: 170 },
      ],
      [
        22,
        "It is winter, and Jesus is walking in the temple. Some people ask Him to tell them plainly if He is the Christ.",
        "temple_courtyard",
        [
          ["zechariah_priest_neutral", 84, 114, { talks: true }],
          ["elder_red", 152, 110, { bows: true }],
          ["jesus", 252, 122, LEFT],
        ],
      ],
      [
        27,
        "“My sheep listen to My voice; I know them, and they follow Me. I give them eternal life, and they will never perish.”",
        "hills_dusk",
        [
          ["jesus", 214, 122],
          ["lamb", 142, 60, { y: 194 }],
          ["lamb", 82, 52, { y: 190 }],
        ],
        { light: 200 },
      ],
    ],
  ],
  "JHN.14": [
    "A place for you",
    [
      [
        1,
        "“Do not let your hearts be troubled,” Jesus tells His friends. “In My Father’s house are many rooms.” He is going there to prepare a place for them, and He will come back.",
        "home_night",
        [
          ["jesus", 180, 124, { talks: true }],
          ["thomas", 90, 108],
          ["philip_apostle", 266, 108, LEFT],
          ["peter_open", 36, 102],
          ["john_apostle", 324, 102, LEFT],
        ],
      ],
      [
        5,
        "Thomas asks how they can know the way. Jesus answers, “I am the way and the truth and the life. No one comes to the Father except through Me.”",
        "home_night",
        [
          ["thomas", 122, 112, { shakes: true }],
          ["jesus", 230, 122, { ...LEFT, talks: true, start: 4 }],
        ],
        { light: 230 },
      ],
      [
        8,
        "Philip asks to see the Father. Jesus says, “Anyone who has seen Me has seen the Father.”",
        "home_night",
        [
          ["jesus", 126, 122, { talks: true, start: 4 }],
          ["philip_apostle", 234, 112, { ...LEFT, talks: true }],
        ],
        { light: 126 },
      ],
      [
        16,
        "“I will not leave you as orphans; I will come to you,” Jesus says. The Father will send the Holy Spirit to teach them all things.",
        "home_night",
        [
          ["jesus", 180, 122, { talks: true }],
          ["john_apostle", 94, 106],
          ["matthew", 268, 106, LEFT],
        ],
      ],
      [
        27,
        "“Peace I leave with you; My peace I give to you,” Jesus says. “Do not let your hearts be troubled; do not be afraid.”",
        "home_night",
        [["jesus", 180, 124, { talks: true }]],
        { light: 180 },
      ],
    ],
  ],
  "JHN.15": [
    "The vine and the branches",
    [
      [
        1,
        "Jesus says, “I am the true vine, and My Father is the keeper of the vineyard.”",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["jesus", 166, 122, { talks: true }],
          ["peter_open", 78, 108],
        ],
      ],
      [
        2,
        "The keeper of a vineyard takes care of the branches. He trims the good ones so they will grow even more fruit.",
        "hill_country_olive_fig_trees",
        [
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
          ["old_man_joyful", 180, 114, { bows: true }],
        ],
      ],
      [
        4,
        "“Remain in Me, and I will remain in you,” Jesus says. A branch cannot grow grapes all by itself. It has to stay on the vine.",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 128, 122, { talks: true }],
          ["andrew", 226, 108, LEFT],
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
        ],
      ],
      [
        5,
        "“I am the vine and you are the branches,” Jesus says. “The one who remains in Me, and I in him, will bear much fruit.”",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 180, 122, { talks: true }],
          ["john_apostle", 92, 108],
          ["philip_apostle", 262, 106, LEFT],
          ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
        ],
      ],
      [
        7,
        "“If you remain in Me and My words remain in you, ask whatever you wish, and it will be done for you,” Jesus says.",
        "hills_dusk",
        [
          ["jesus", 126, 122, { talks: true }],
          ["peter_open", 224, 110, LEFT],
          ["thomas", 290, 106, LEFT],
        ],
      ],
      [
        9,
        "“As the Father has loved Me, so have I loved you,” Jesus says. “This is My commandment, that you love one another as I have loved you.”",
        "hills_dusk",
        [
          ["jesus", 180, 122, { talks: true }],
          ["james_son_of_zebedee", 92, 108],
          ["john_apostle", 266, 106, LEFT],
        ],
      ],
      [
        11,
        "“I have told you these things so that My joy may be in you and your joy may be complete.”",
        "desert_road_dawn",
        [
          ["jesus", 180, 122, { talks: true }],
          ["philip_apostle", 90, 106, { hops: true }],
          ["matthew", 270, 106, LEFT],
        ],
        { light: 180 },
      ],
      [
        13,
        "“Greater love has no one than this, that he lay down his life for his friends,” Jesus says. And He says, “I have called you friends.”",
        "hills_dusk",
        [["jesus_adult_solemn", 180, 124, { talks: true }]],
        { light: 180 },
      ],
      [
        16,
        "“You did not choose Me, but I chose you,” Jesus says. “And I appointed you to go and bear fruit.”",
        "hills_dusk",
        [
          ["jesus", 180, 122, { talks: true }],
          ["andrew", 92, 108],
          ["james_son_of_zebedee", 266, 108, LEFT],
        ],
      ],
      [
        17,
        "“This is My command to you: Love one another.”",
        "hills_dusk",
        [
          ["john_apostle", 48, 104],
          ["peter_open", 106, 106],
          ["jesus", 180, 122, { talks: true }],
          ["thomas", 252, 106, LEFT],
          ["andrew", 310, 104, LEFT],
        ],
        { light: 180 },
      ],
      [
        26,
        "Some people will not like them. But the Holy Spirit will come, and they will tell others about Jesus.",
        "hills_night",
        [
          ["jesus", 140, 122, { talks: true }],
          ["peter_open", 226, 108, LEFT],
          ["andrew", 282, 104, LEFT],
        ],
      ],
    ],
  ],
  "JHN.17": [
    "Jesus prays for us",
    [
      [
        1,
        "Jesus looks up to heaven and prays, “Father, the hour has come. Glorify Your Son, that Your Son may glorify You.”",
        "hills_night",
        [["jesus_praying", 180, 126, { bows: true }]],
        { light: 180 },
      ],
      [
        3,
        "“Now this is eternal life, that they may know You, the only true God, and Jesus Christ, whom You have sent.”",
        "hills_night",
        [
          ["stars", 180, 60],
          ["jesus", 180, 124, { talks: true }],
        ],
        { light: 180 },
      ],
      [
        9,
        "He prays for His friends. “Holy Father, protect them by Your name, the name You gave Me, so that they may be one as We are one.”",
        "hills_night",
        [
          ["jesus_praying", 126, 122],
          ["peter_open", 226, 106, { ...LEFT, bows: true }],
          ["john_apostle", 282, 104, LEFT],
          ["andrew", 328, 100, { ...LEFT, bows: true }],
        ],
        { light: 126 },
      ],
      [
        13,
        "He asks God to give His friends joy, “so that they may have My joy fulfilled within them.”",
        "hills_night",
        [
          ["jesus_praying", 112, 122],
          ["philip_apostle", 222, 108, { ...LEFT, bows: true }],
          ["john_apostle", 288, 106, LEFT],
        ],
        { light: 112 },
      ],
      [
        15,
        "He does not ask God to take them out of the world, but to keep them safe from the evil one.",
        "hills_night",
        [
          ["peter_open", 78, 110],
          ["jesus_praying", 180, 122],
          ["james_son_of_zebedee", 284, 110, { ...LEFT, bows: true }],
        ],
        { light: 180 },
      ],
      [
        20,
        "He prays for everyone who will believe in Him one day, “that all of them may be one, as You, Father, are in Me, and I am in You.”",
        "hills_night",
        [
          ["stars", 180, 60],
          ["jesus_praying", 180, 126, { bows: true }],
        ],
        { light: 180 },
      ],
      [
        24,
        "“Father, I want those You have given Me to be with Me where I am,” Jesus prays.",
        "hills_night",
        [
          ["peter_open", 64, 108],
          ["john_apostle", 118, 106, { bows: true }],
          ["jesus", 196, 122],
          ["andrew", 284, 108, LEFT],
        ],
        { light: 180 },
      ],
    ],
  ],
  // Acts
  "ACT.4": [
    "Peter and John will not stop telling about Jesus",
    [
      [
        1,
        "Peter and John tell everyone that Jesus is alive. The leaders are upset and lock them up for the night.",
        "temple_courtyard",
        [
          ["peter_reaching", 104, 114, { talks: true }],
          ["john_apostle", 166, 108],
          ["soldier_standing", 236, 114, { ...LEFT, comes: 1 }],
          ["leader_gray", 308, 112, { ...LEFT, talks: true, start: 4 }],
        ],
      ],
      [
        7,
        "The next day they ask who made the lame man well. Filled with the Holy Spirit, Peter says that it was Jesus.",
        "stone_hall",
        [
          ["peter_reaching", 100, 116, { talks: true, start: 4 }],
          ["john_apostle", 164, 108],
          ["leader_gray", 256, 114, { ...LEFT, talks: true }],
          ["leader_stern", 316, 108, LEFT],
        ],
        { light: 100 },
      ],
      [
        18,
        "The leaders tell them never to speak about Jesus again. Peter and John say that they cannot stop telling what they saw and heard.",
        "stone_hall",
        [
          ["zechariah_startled", 92, 114, { talks: true }],
          ["peter_reaching", 206, 116, { ...LEFT, talks: true, start: 5 }],
          ["john_apostle", 272, 108, LEFT],
        ],
      ],
      [
        23,
        "They go back to their friends, and all of them pray for courage. The place shakes, and the Holy Spirit fills them.",
        "home_room_2",
        [
          ["young_man_kneeling_rust", 82, 98, { shakes: true }],
          ["peter_open", 160, 112, { shakes: true }],
          ["paul_praying", 238, 100, { ...LEFT, shakes: true }],
          ["young_woman_standing_blue", 304, 108, { ...LEFT, shakes: true }],
        ],
        { light: 180 },
      ],
      [
        32,
        "The believers share everything they have, so nobody goes without. Barnabas sells a field and gives the money to help.",
        "home_room",
        [
          ["peter_open", 66, 112],
          ["man_blue", 136, 110, { ...LEFT, comes: 1 }],
          ["vegetable_basket", 184, 52, { y: 194, loop: "" }],
          ["old_woman_standing", 246, 106, LEFT],
          ["boy_standing", 312, 84, { ...LEFT, hops: true }],
        ],
      ],
    ],
  ],
  "ACT.6": [
    "Seven helpers are chosen",
    [
      [
        1,
        "More and more people believe in Jesus. But some of the widows are not getting their share of food each day.",
        "ancient_city_street",
        [
          ["old_woman_grieving", 122, 108, { shakes: true }],
          ["old_woman_standing", 196, 110, { talks: true }],
          ["man_green", 286, 110, LEFT],
        ],
        { many: "calm" },
      ],
      [
        2,
        "The apostles call everyone together. They need to keep praying and teaching God’s Word, so somebody else must help with the food.",
        "ancient_city_street",
        [
          ["peter_reaching", 96, 112, { talks: true }],
          ["john_apostle", 156, 106],
          ["man_green", 242, 108, LEFT],
          ["young_woman_standing_blue", 304, 104, LEFT],
        ],
        { many: "calm" },
      ],
      [
        3,
        "The apostles ask the people to choose seven good, wise men to help. Stephen is one of them.",
        "ancient_city_street",
        [
          ["peter_reaching", 70, 112, { talks: true }],
          ["john_apostle", 128, 106],
          ["sick_man_standing_joyful", 214, 124, { ...LEFT, hops: true, start: 5 }],
          ["philip_apostle", 276, 108, LEFT],
          ["man_blue", 330, 104, LEFT],
        ],
        { many: "calm" },
      ],
      [
        5,
        "Everybody likes that idea! They choose Stephen, Philip, Prochorus, Nicanor, Timon, Parmenas and Nicolas.",
        "flat_roof_home",
        [
          ["sick_man_standing_worried", 48, 118],
          ["philip_evangelist", 104, 104],
          ["man_blue", 158, 104],
          ["levi", 212, 104],
          ["man_green", 266, 104, { ...LEFT, hops: true, start: 2 }],
          ["young_man_joyful_rust", 322, 102, { ...LEFT, hops: true }],
        ],
      ],
      [
        6,
        "The apostles pray and lay their hands on them. Now everyone is cared for, and more people believe.",
        "home_room",
        [
          ["peter_open", 104, 114],
          ["sick_man_standing_joyful", 180, 124, { ...LEFT, bows: true }],
          ["old_woman_standing", 256, 108, LEFT],
          ["bread_on_table", 308, 58, { y: 194, loop: "" }],
        ],
        { light: 180 },
      ],
      [
        7,
        "God’s Word keeps on spreading. Many more people in Jerusalem follow Jesus, and even a lot of priests do.",
        "temple_courtyard",
        [
          ["zechariah_thankful", 92, 112],
          ["old_man_joyful", 158, 106],
          ["young_woman_joyful_gold", 222, 106, { ...LEFT, hops: true, start: 2 }],
          ["girl_joyful", 276, 84, { ...LEFT, hops: true }],
          ["man_green", 326, 106, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        8,
        "Stephen does wonderful things by God’s power. Some men argue with him, but they cannot win. The Holy Spirit gives him wise words.",
        "ancient_city_street",
        [
          ["sick_man_standing_joyful", 112, 129, { talks: true }],
          ["man_blue_angry", 224, 108, { ...LEFT, shakes: true }],
          ["leader_gray", 292, 110, LEFT],
        ],
        { light: 112 },
      ],
      [
        11,
        "So they get people to tell lies about Stephen, and they take him to the leaders.",
        "stone_hall",
        [
          ["leader_stern", 72, 112, { talks: true }],
          ["sick_man_standing_worried", 164, 127],
          ["leader_gray", 278, 114, LEFT],
        ],
      ],
      [
        15,
        "Everyone there looks at Stephen. His face is like the face of an angel.",
        "stone_hall",
        [
          ["sick_man_standing_joyful", 180, 138],
          ["zechariah_startled", 300, 112, { ...LEFT, shakes: true }],
        ],
        { light: 180 },
      ],
    ],
  ],
  "ACT.7": [
    "Stephen sees Jesus in heaven",
    [
      [
        1,
        "The high priest asks if what people said about Stephen is true. So Stephen tells the story of God and His people.",
        "stone_hall",
        [
          ["sick_man_standing_worried", 112, 129, { talks: true }],
          ["leader_gray", 220, 114, LEFT],
          ["leader_stern", 292, 110, LEFT],
        ],
      ],
      [2, "He tells how God called Abraham to go to a new land.", "abraham_promised_land", []],
      [
        9,
        "He tells how Joseph was sold by his brothers. But God was with him.",
        "joseph_governs_egypt_grain",
        [],
      ],
      [
        30,
        "He tells how God spoke to Moses from the burning bush, and sent him to lead the people out of Egypt.",
        "moses_kneels_by_bush",
        [],
      ],
      [
        51,
        "Then Stephen says that they are not listening to God, and that they killed the One God promised to send.",
        "stone_hall",
        [
          ["sick_man_standing_worried", 104, 131, { talks: true }],
          ["zechariah_startled", 214, 114, LEFT],
          ["man_blue_angry", 288, 110, { ...angryLeft, shakes: true }],
        ],
      ],
      [
        55,
        "They are very angry. But Stephen is full of the Holy Spirit. He looks up and sees the glory of God, and Jesus standing at God’s right hand.",
        "stephen_looks_to_heaven",
        [],
      ],
      [
        58,
        "They take Stephen out of the city to kill him. A young man named Saul watches their coats.",
        "desert_dusk",
        [["paul", 150, 116]],
        { hush: true, front: pileOfCoats(236, 192) },
      ],
      [
        59,
        "Stephen asks the Lord Jesus to receive his spirit. He asks God to forgive the people who are hurting him, and then he dies.",
        "hills_dusk",
        [["bearded_man_kneeling", 180, 118]],
        { hush: true, light: 180 },
      ],
    ],
  ],
  "ACT.11": [
    "Jesus’ followers are called Christians",
    [
      [
        1,
        "Peter tells the believers in Jerusalem how God sent him to people who are not Jewish.",
        "home_room_2",
        [
          ["peter_reaching", 112, 116, { talks: true }],
          ["elder_red", 212, 112, LEFT],
          ["man_green", 284, 108, LEFT],
        ],
      ],
      [
        18,
        "They praise God. He gives new life to people from every nation!",
        "home_room_2",
        [
          ["peter_open", 80, 114],
          ["old_man_joyful", 160, 110, { hops: true }],
          ["silas", 238, 110, LEFT],
          ["young_woman_joyful_blue", 306, 108, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        19,
        "After Stephen dies, many believers have to leave Jerusalem. They go to lands far away, and they tell people about Jesus.",
        "desert_road_dawn",
        [
          ["young_man_standing", 80, 108, { comes: -1 }],
          ["young_woman_worried_blue", 148, 106, { comes: -1 }],
          ["boy_standing", 206, 82, { comes: -1 }],
          ["old_man_joyful", 270, 108, { comes: -1 }],
        ],
      ],
      [
        20,
        "Some of them come to the city of Antioch and tell the Greek people the good news too.",
        "ancient_city_street",
        [
          ["young_man_standing", 98, 112, { talks: true }],
          ["young_woman_joyful_gold", 196, 108, LEFT],
          ["youth_rust", 258, 96, LEFT],
          ["man_green", 318, 108, LEFT],
        ],
      ],
      [
        22,
        "In the city of Antioch, many people believe. Barnabas goes to see, and he is so glad that he cheers them on.",
        "ancient_city_street",
        [
          ["man_blue", 104, 116, { comes: -1 }],
          ["young_woman_joyful_gold", 196, 108, LEFT],
          ["youth_rust", 260, 96, LEFT],
          ["girl_joyful", 318, 82, { ...LEFT, hops: true }],
        ], { many: "glad" },
      ],
      [
        25,
        "Barnabas goes to find Saul, who is also called Paul. They teach there for a whole year.",
        "ancient_city_street",
        [
          ["man_blue", 72, 112],
          ["paul_speaking", 146, 116, { talks: true }],
          ["young_man_standing", 236, 108, LEFT],
          ["young_woman_standing_gold", 302, 106, LEFT],
        ],
      ],
      [
        26,
        "In Antioch, Jesus’ followers are called Christians for the first time.",
        "ancient_city_street",
        [
          ["old_man_joyful", 62, 108],
          ["young_woman_joyful_blue", 128, 108],
          ["young_man_joyful_rust", 200, 110, { hops: true, start: 2 }],
          ["girl_joyful", 260, 82, { ...LEFT, hops: true }],
          ["man_green", 318, 108, LEFT],
        ],
      ],
      [
        28,
        "So everyone gives what they can to help the believers in Judea.",
        "home_room",
        [
          ["paul", 90, 114],
          ["man_blue", 156, 110],
          ["vegetable_basket", 212, 60, { y: 194, loop: "" }],
          ["young_woman_standing_rust", 276, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        30,
        "Barnabas and Saul carry the gifts to the leaders in Judea.",
        "hills_road",
        [
          ["man_blue_jar", 128, 114, { comes: -1 }],
          ["paul", 214, 116, { comes: -1 }],
        ],
      ],
    ],
  ],
  "ACT.13": [
    "Paul and Barnabas set out",
    [
      [
        2,
        "The church at Antioch is praying. The Holy Spirit chooses Barnabas and Saul for a special job.",
        "home_room_2",
        [
          ["man_blue", 122, 112, { bows: true }],
          ["paul_praying", 196, 108, { bows: true }],
          ["old_man_joyful", 282, 108, LEFT],
        ],
        { light: 160 },
      ],
      [
        4,
        "They sail to the island of Cyprus to tell people about Jesus. A helper named John comes too.",
        "sea_of_galilee",
        [
          ["paul", 122, 118],
          ["man_blue", 192, 112],
          ["youth_rust", 256, 98, LEFT],
        ],
      ],
      [
        7,
        "The governor there wants to hear God’s Word. A magician tries to stop him, and for a time the magician cannot see.",
        "stone_hall",
        [
          ["paul_speaking", 96, 118, { talks: true }],
          ["pontius_pilate_stern_questioning", 202, 114, LEFT],
          ["man_green_sad", 296, 110, { ...LEFT, shakes: true }],
        ],
      ],
      [
        12,
        "The governor sees what has happened, and he believes. He is amazed at the teaching about the Lord.",
        "stone_hall",
        [
          ["paul", 124, 118],
          ["man_blue", 60, 110],
          ["roman_governor_glad", 234, 116, { ...LEFT, hops: true }],
        ],
        { light: 234 },
      ],
      [
        14,
        "In another city, Paul tells how God kept His promise, and raised Jesus from the dead to save us.",
        "ancient_city_street",
        [
          ["paul_speaking", 112, 120, { talks: true }],
          ["elder_red", 208, 110, LEFT],
          ["young_woman_standing_gold", 268, 106, LEFT],
          ["youth_rust", 324, 96, LEFT],
        ],
        { many: "calm" },
      ],
      [
        48,
        "Many people who are not Jewish are glad, and they believe. Others send Paul and Barnabas away, but the new believers are full of joy.",
        "ancient_city_street",
        [
          ["young_woman_joyful_gold", 84, 108],
          ["old_man_joyful", 152, 108],
          ["girl_joyful", 212, 82, { hops: true }],
          ["young_man_joyful_rust", 278, 110, { ...LEFT, hops: true, start: 2 }],
        ], { many: "glad" },
      ],
    ],
  ],
  "ACT.14": [
    "A man in Lystra walks",
    [
      [
        8,
        "In Lystra there is a man who has never been able to walk. He listens closely to Paul.",
        "village_road",
        [
          ["paul_speaking", 112, 118, { talks: true }],
          ["man_blue", 48, 108],
          ["sick_man_sitting_begging", 222, 108, LEFT],
        ],
      ],
      [
        10,
        "Paul tells him to stand up, and he jumps to his feet and walks!",
        "village_road",
        [
          ["paul", 118, 118],
          ["sick_man_standing_joyful", 218, 114, { ...LEFT, hops: true }],
        ],
        { light: 218 },
      ],
      [
        11,
        "The people think that Paul and Barnabas are gods! They bring bulls and flowers to worship them.",
        "ancient_fortress_gate",
        [
          ["paul_sad", 82, 116, { shakes: true }],
          ["man_blue_sad", 144, 110, { shakes: true }],
          ["ox", 244, 92, { y: 190, flip: true, comes: 1 }],
          ["old_man_joyful", 318, 108, LEFT],
        ], { many: "calm" },
      ],
      [
        14,
        "Paul and Barnabas run into the crowd. They say that they are only people too, and to turn to the living God, who made everything.",
        "village_road",
        [
          ["paul", 104, 118, { comes: -1, talks: true }],
          ["man_blue", 170, 112, { comes: -1 }],
          ["man_green", 254, 108, LEFT],
          ["young_woman_standing_gold", 318, 106, LEFT],
        ], { many: "calm" },
      ],
      [
        19,
        "Some angry men throw stones at Paul and leave him, thinking he is dead. But his friends come around him, and he gets up.",
        "desert_dusk",
        [
          ["paul_sad", 176, 114, { mood: "pale" }],
          ["man_blue_sad", 100, 110, { comes: -1 }],
          ["youth_rust_sad", 246, 96, { ...LEFT, comes: 1 }],
        ],
        { hush: true },
      ],
      [
        21,
        "Then they sail home and tell the church all that God has done.",
        "sea_of_galilee",
        [
          ["paul_speaking", 126, 116, { talks: true }],
          ["man_blue", 194, 112],
          ["young_woman_joyful_blue", 268, 108, { ...LEFT, hops: true }],
          ["old_man_joyful", 326, 106, LEFT],
        ],
      ],
    ],
  ],
  "ACT.15": [
    "Good news for everyone",
    [
      [
        1,
        "Some people say that believers who are not Jewish must keep the law of Moses to be saved. Paul and Barnabas do not agree.",
        "home_room_2",
        [
          ["zechariah_priest_neutral", 86, 114],
          ["levi", 152, 110, { talks: true }],
          ["paul", 242, 116, { ...LEFT, shakes: true }],
          ["man_blue", 310, 110, LEFT],
        ],
      ],
      [
        6,
        "The leaders meet in Jerusalem. Peter says that we are all saved in the same way, through the grace of the Lord Jesus.",
        "home_room",
        [
          ["peter_reaching", 124, 118, { talks: true }],
          ["elder_red", 224, 112, LEFT],
          ["man_green", 294, 110, LEFT],
        ],
        { light: 124 },
      ],
      [
        12,
        "Everyone is quiet while Barnabas and Paul tell about the wonders God has done.",
        "home_room",
        [
          ["man_blue", 82, 112],
          ["paul_speaking", 152, 116, { talks: true }],
          ["elder_red", 246, 112, LEFT],
          ["peter_open", 314, 110, LEFT],
        ],
      ],
      [
        22,
        "They all agree and write a letter. Judas and Silas help take it to Antioch.",
        "home_room",
        [
          ["reuben", 100, 114, { talks: true }],
          ["scroll_on_reading_stand", 164, 62, { y: 194, loop: "" }],
          ["silas", 226, 112, LEFT],
          ["paul", 298, 114, LEFT],
        ],
      ],
      [
        30,
        "The people read the letter, and it makes them very glad.",
        "ancient_city_street",
        [
          ["silas", 84, 112],
          ["young_woman_joyful_gold", 168, 108, { ...LEFT, hops: true }],
          ["old_man_joyful", 236, 108, LEFT],
          ["girl_joyful", 296, 82, { ...LEFT, hops: true, start: 2 }],
        ], { many: "glad" },
      ],
      [
        36,
        "Later, Paul and Barnabas do not agree about taking John Mark along. Barnabas and Mark sail to Cyprus, and Paul goes with Silas.",
        "sea_of_galilee",
        [
          ["youth_rust", 62, 96],
          ["man_blue_sad", 126, 110, { ...LEFT, talks: true }],
          ["paul_sad", 232, 114, { shakes: true }],
          ["silas", 302, 110],
        ],
      ],
    ],
  ],
  "ACT.19": [
    "The good news comes to Ephesus",
    [
      [
        1,
        "In Ephesus, Paul meets some men who know only about John’s baptism. They are baptized in the name of Jesus, and the Holy Spirit comes on them.",
        "nile_bank",
        [
          ["paul_speaking", 112, 118, { talks: true }],
          ["young_man_joyful_rust", 212, 110, { ...LEFT, hops: true }],
          ["man_green", 278, 108, LEFT],
        ],
        { light: 212 },
      ],
      [
        8,
        "For three months Paul teaches boldly in the synagogue. When some people will not listen, he teaches every day in a hall instead.",
        "stone_hall",
        [
          ["paul_speaking", 104, 116, { talks: true }],
          ["man_green", 208, 108, LEFT],
          ["young_woman_standing_plum", 268, 104, LEFT],
          ["youth_rust", 322, 94, LEFT],
        ],
      ],
      [
        10,
        "He keeps on for two years. People in the whole land around Ephesus hear the word of the Lord.",
        "ancient_city_street",
        [
          ["paul_speaking", 104, 116, { talks: true }],
          ["old_man_joyful", 200, 106, LEFT],
          ["young_woman_standing_gold", 260, 104, { ...LEFT, comes: 1 }],
          ["boy_standing", 314, 82, { ...LEFT, comes: 1 }],
        ],
        { many: "calm" },
      ],
      [
        11,
        "God does amazing things through Paul, and sick people get well.",
        "ancient_city_street",
        [
          ["paul", 112, 118],
          ["sick_man_standing_joyful", 210, 112, { ...LEFT, hops: true }],
          ["young_woman_joyful_plum", 286, 108, { ...LEFT, hops: true, start: 2 }],
        ],
      ],
      [
        18,
        "Many people come and tell about the wrong things they have done.",
        "home_night",
        [
          ["paul", 104, 116],
          ["young_man_kneeling_rust", 214, 98, { ...LEFT, bows: true }],
          ["man_blue_sad", 286, 108, { ...LEFT, bows: true }],
        ],
        { light: 104 },
      ],
      [
        19,
        "People who did magic bring their scrolls and burn them in front of everyone.",
        "ancient_city_street",
        [
          ["campfire", 186, 86, { y: 194, loop: "flicker" }],
          ["scroll_open", 186, 32, { y: 180, loop: "", shade: false }],
          ["paul", 74, 116],
          ["scroll", 122, 26, { y: 197, loop: "" }],
          ["man_green", 262, 108, { ...LEFT, comes: 1 }],
          ["young_woman_standing_gold", 320, 106, LEFT],
        ],
        { many: "calm" },
      ],
      [
        23,
        "Demetrius makes silver shrines for a false goddess. He is afraid of losing his business, and he gets everyone angry.",
        "ancient_city_street",
        [
          ["man_blue_angry", 132, 114, { ...angry, talks: true, shakes: true }],
          ["levi", 220, 110, { ...LEFT, shakes: true }],
          ["man_green", 288, 108, LEFT],
        ], { many: "worried" },
      ],
      [
        26,
        "Paul has been telling people that gods made by hands are not gods at all. So fewer people buy the silver shrines.",
        "ancient_city_street",
        [["paul_speaking", 180, 118, { talks: true }]],
      ],
      [
        30,
        "The crowd drags two of Paul’s friends into the big theater. Paul wants to go in too, but his friends will not let him.",
        "ancient_city_street",
        [
          ["silas_worried", 112, 110],
          ["paul_sad", 188, 114, { shakes: true }],
          ["man_green_sad", 262, 108, { ...LEFT, comes: 1, talks: true }],
        ], { many: "worried" },
      ],
      [
        34,
        "A big crowd shouts for two hours! At last the city clerk quiets them, and everyone goes home.",
        "ancient_city_street",
        [
          ["elder_red", 116, 116, { talks: true }],
          ["man_blue_sad", 214, 110, LEFT],
          ["youth_rust", 274, 98, LEFT],
          ["man_green", 326, 106, LEFT],
        ], { many: "calm" },
      ],
    ],
  ],
  "ACT.21": [
    "Paul goes to Jerusalem",
    [
      [
        5,
        "Whole families walk with Paul to the beach. They kneel down and pray, and they say goodbye.",
        "sea_of_galilee",
        [
          ["young_man_kneeling_rust", 82, 98],
          ["paul_praying", 176, 110],
          ["young_woman_standing_gold", 254, 106, { ...LEFT, comes: 1 }],
          ["boy_standing", 312, 82, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        10,
        "A prophet named Agabus ties his own hands and feet with Paul’s belt. This is what will happen to Paul in Jerusalem.",
        "home_room_2",
        [
          ["elder_red_sad", 124, 116, { shakes: true, talks: true }],
          ["paul", 236, 116, LEFT],
        ],
      ],
      [
        12,
        "Everyone cries and begs him not to go. Paul says that he is ready to die for the Lord Jesus.",
        "home_room_2",
        [
          ["paul_sad", 134, 118, { talks: true }],
          ["young_woman_crying_plum", 226, 108, { ...criesLeft, shakes: true }],
          ["youth_rust_sad", 292, 98, { ...LEFT, shakes: true }],
        ],
      ],
      [
        17,
        "In Jerusalem the believers are glad to see him. He tells them what God has done, and they praise God.",
        "home_room",
        [
          ["paul_speaking", 114, 118, { talks: true }],
          ["reuben", 206, 112, LEFT],
          ["old_man_joyful", 276, 108, { ...LEFT, hops: true }],
        ],
      ],
      [
        30,
        "Then an angry crowd grabs Paul at the temple and wants to kill him. Soldiers run in, and they stop the crowd.",
        "temple_courtyard",
        [
          ["man_blue_angry", 58, 110, { ...angry, shakes: true }],
          ["levi", 118, 110],
          ["paul_sad", 206, 114],
          ["soldier_standing", 278, 116, { ...LEFT, comes: 1 }],
        ],
        { many: "worried" },
      ],
      [
        40,
        "Paul asks if he may talk to the people. He stands on the steps, and everyone gets quiet.",
        "ancient_fortress_gate",
        [
          ["paul_speaking", 126, 118, { talks: true }],
          ["soldier_standing", 52, 112],
          ["man_green", 232, 108, LEFT],
          ["man_blue", 296, 106, LEFT],
        ], { many: "calm" },
      ],
    ],
  ],
  "ACT.22": [
    "Paul tells his story",
    [
      [
        1,
        "Paul tells the crowd about himself. He used to hurt people who followed Jesus.",
        "ancient_fortress_gate",
        [
          ["paul_sad", 118, 118, { talks: true }],
          ["man_green", 226, 108, LEFT],
          ["man_blue", 288, 106, LEFT],
          ["soldier_standing", 46, 112],
        ], { many: "calm" },
      ],
      [
        3,
        "He tells them he was born in Tarsus, grew up in Jerusalem, and studied God’s law with a teacher named Gamaliel.",
        "stone_hall",
        [
          ["leader_gray", 118, 114, { talks: true }],
          ["young_man_kneeling_rust", 228, 98, { ...LEFT, bows: true }],
        ],
      ],
      [
        6,
        "On the road to Damascus, a bright light shone around him, and he heard Jesus call his name.",
        "road_to_damascus",
        [],
      ],
      [
        10,
        "Paul asked the Lord what he should do. The Lord told him to get up and go into Damascus. His friends led him by the hand.",
        "wilderness_desert_road",
        [
          ["man_green_sad", 112, 110, { comes: -1 }],
          ["paul_sad", 184, 112, { comes: -1 }],
          ["man_blue_sad", 256, 108, { ...LEFT, comes: -1 }],
        ],
      ],
      [
        12,
        "Paul could not see. A man named Ananias came to him, and he could see again. Ananias told him to get up and be baptized.",
        "home_room",
        [
          ["reuben", 122, 114, { comes: -1, talks: true }],
          ["paul", 228, 114, LEFT],
        ],
        { light: 228 },
      ],
      [
        17,
        "Later, Paul was praying in the temple in Jerusalem. The Lord told him to leave the city quickly.",
        "temple_courtyard",
        [["paul_praying", 180, 110, { bows: true }]],
        { light: 180 },
      ],
      [
        21,
        "The Lord said He would send Paul far away, to people who were not Jewish.",
        "calm_sea",
        [["paul", 180, 104, { y: 166, shade: false }]],
        { behind: sail(180, 140, 1.05), front: boat(180, 140, 1.05) + waves("calm_waves", 164) },
      ],
      [
        22,
        "The crowd starts to shout again. The soldiers take Paul inside, and they are going to whip him.",
        "stone_hall",
        [
          ["soldier_standing", 100, 114, { comes: -1 }],
          ["paul_sad", 184, 114, { shakes: true }],
          ["roman_tomb_guard_a_alert", 270, 118, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        25,
        "Paul tells them that he is a Roman citizen. It is against the law to hurt him, and the commander is afraid.",
        "stone_hall",
        [
          ["paul_speaking", 126, 118, { talks: true }],
          ["soldier_standing", 238, 114, { ...LEFT, shakes: true }],
        ],
      ],
      [
        30,
        "The next day the commander takes off Paul’s chains and has the leaders meet with him.",
        "stone_hall",
        [
          ["soldier_standing", 74, 114, { comes: -1 }],
          ["paul", 152, 114, { comes: -1 }],
          ["leader_gray", 252, 110, LEFT],
          ["leader_stern", 316, 110, LEFT],
        ],
      ],
    ],
  ],
  "ACT.23": [
    "Paul’s nephew helps to save him",
    [
      [
        1,
        "Paul stands in front of the leaders. They start to argue with each other, and it gets so loud that the soldiers take Paul away.",
        "stone_hall",
        [
          ["paul", 64, 114],
          ["soldier_standing", 132, 112],
          ["leader_gray", 232, 114, { ...LEFT, talks: true }],
          ["levi", 300, 110, { shakes: true }],
        ],
      ],
      [
        11,
        "That night the Lord stands near Paul and tells him to be brave. Paul will tell about Him in Rome too.",
        "home_night",
        [["paul", 180, 118, { bows: true }]],
        { light: 180 },
      ],
      [
        12,
        "More than forty men make a secret plan to kill Paul.",
        "ancient_city_street",
        [
          ["levi", 84, 112, { talks: true }],
          ["man_blue_angry", 154, 110, { ...LEFT, talks: true }],
          ["man_green_angry", 226, 108, LEFT],
        ],
        { dark: 0.25 },
      ],
      [
        14,
        "They tell the leaders that they will not eat or drink until Paul is dead. They want the leaders to help trick the commander.",
        "stone_hall",
        [
          ["man_blue_angry", 76, 108, { comes: -1, talks: true }],
          ["man_green_angry", 140, 108, { comes: -1 }],
          ["leader_gray", 238, 110, LEFT],
          ["leader_stern", 304, 110, LEFT],
        ],
        { dark: 0.2 },
      ],
      [
        16,
        "But Paul’s nephew hears about the plan! He hurries to Paul and tells him.",
        "stone_hall",
        [
          ["paul", 116, 114],
          ["youth_rust", 210, 98, { ...LEFT, comes: 1 }],
          ["soldier_standing", 314, 114, LEFT],
        ],
        { dark: 0.15 },
      ],
      [
        17,
        "Paul calls one of the officers. He asks him to take the young man to the commander.",
        "stone_hall",
        [
          ["youth_rust", 96, 96],
          ["paul_speaking", 170, 114, { talks: true }],
          ["soldier_standing", 262, 114, { ...LEFT, comes: 1 }],
        ],
        { dark: 0.15 },
      ],
      [
        22,
        "Paul’s nephew bravely tells the commander everything. The commander listens, and says not to tell anyone that they talked.",
        "stone_hall",
        [
          ["joshua_armored_neutral", 126, 120, { talks: true }],
          ["youth_rust", 232, 98, LEFT],
        ],
      ],
      [
        23,
        "That night, hundreds of soldiers ride and walk with Paul and take him safely away.",
        "hills_night",
        [
          ["soldier_standing", 40, 52, { y: 146, loop: "" }],
          ["soldier_standing", 74, 55, { y: 150, loop: "" }],
          ["soldier_standing", 112, 52, { y: 146, loop: "" }],
          ["soldier_standing", 150, 54, { y: 149, loop: "" }],
          ["soldier_standing", 232, 53, { y: 147, loop: "" }],
          ["soldier_standing", 268, 56, { y: 151, loop: "" }],
          ["soldier_standing", 304, 53, { y: 147, loop: "" }],
          ["soldier_standing", 338, 55, { y: 150, loop: "" }],
          ["soldier_standing", 130, 68, { y: 166, loop: "" }],
          ["soldier_standing", 262, 70, { y: 168, loop: "" }],
          ["soldier_standing", 74, 114],
          ["paul_riding", 192, 152, { comes: -1 }],
          ["soldier_standing", 290, 114],
        ],
      ],
      [
        26,
        "The commander writes a letter to Governor Felix. It says that Paul has not done anything that he should die for.",
        "stone_hall",
        [
          ["joshua_armored_neutral", 126, 120, { talks: true }],
          ["scroll_on_reading_stand", 216, 66, { y: 194, loop: "" }],
        ],
      ],
      [
        33,
        "The horsemen bring Paul safely to the city of Caesarea. The governor reads the letter and says that he will listen to Paul.",
        "stone_hall",
        [
          ["roman_governor_glad", 112, 118],
          ["paul", 214, 114, { ...LEFT, comes: 1 }],
          ["soldier_standing", 292, 112, { ...LEFT, comes: 1 }],
        ],
      ],
    ],
  ],
  "ACT.24": [
    "Paul speaks to Governor Felix",
    [
      [
        1,
        "The leaders come to Governor Felix. They blame Paul for things he did not do.",
        "stone_hall",
        [
          ["pontius_pilate_stern_questioning", 78, 118],
          ["leader_gray", 184, 114, { ...LEFT, talks: true }],
          ["levi", 246, 110, { ...LEFT, shakes: true }],
          ["paul", 318, 112, LEFT],
        ],
      ],
      [
        10,
        "Paul answers calmly. He worships God, and he believes that the dead will be raised.",
        "stone_hall",
        [
          ["paul_speaking", 126, 120, { talks: true }],
          ["soldier_standing", 50, 112],
          ["pontius_pilate_stern_questioning", 248, 118, LEFT],
        ],
      ],
      [
        24,
        "Felix and his wife, Drusilla, listen to Paul talk about faith in Jesus. Felix gets scared and sends him away.",
        "palace_windows",
        [
          ["paul_speaking", 104, 118, { talks: true }],
          ["pontius_pilate_stern_questioning", 216, 118, { ...LEFT, shakes: true }],
          ["young_woman_standing_plum", 294, 110, LEFT],
        ],
      ],
      [
        27,
        "Felix leaves Paul under guard for two years. Paul’s friends are allowed to take care of him.",
        "stone_hall",
        [
          ["paul", 122, 116],
          ["timothy", 198, 104, { ...LEFT, comes: 1 }],
          ["bread_on_table", 160, 58, { y: 194, loop: "" }],
          ["soldier_standing", 298, 114, LEFT],
        ],
      ],
    ],
  ],
  "ACT.25": [
    "Paul asks to see Caesar",
    [
      [
        1,
        "There is a new governor, named Festus. The leaders ask him to send Paul to Jerusalem, because they plan to kill him on the way.",
        "palace_windows",
        [
          ["leader_gray", 84, 114, { talks: true }],
          ["levi", 150, 110, { shakes: true }],
          ["pontius_pilate_stern_questioning", 262, 118, LEFT],
        ],
      ],
      [
        8,
        "Paul says that he has done nothing wrong.",
        "stone_hall",
        [
          ["paul_speaking", 122, 118, { talks: true }],
          ["soldier_standing", 50, 112],
          ["pontius_pilate_stern_questioning", 248, 118, LEFT],
        ],
      ],
      [
        11,
        "He asks to have Caesar decide. Festus says that he will go to Caesar!",
        "stone_hall",
        [
          ["pontius_pilate_stern_questioning", 118, 120, { talks: true, start: 5 }],
          ["paul_speaking", 238, 118, { ...LEFT, talks: true }],
        ],
      ],
      [
        13,
        "King Agrippa and Bernice come to visit. They want to hear what Paul has to say.",
        "palace_throne",
        [
          ["king_red", 112, 120, { comes: -1 }],
          ["young_woman_standing_gold", 186, 110, { comes: -1 }],
          ["roman_governor_glad", 276, 116, LEFT],
        ],
      ],
    ],
  ],
  "ACT.26": [
    "Paul speaks to King Agrippa",
    [
      [
        1,
        "King Agrippa tells Paul that he may speak. Paul is glad to tell his story.",
        "palace_throne",
        [
          ["paul", 116, 120, { bows: true, start: 4 }],
          ["king_red", 234, 120, { ...LEFT, talks: true }],
          ["young_woman_standing_gold", 306, 110, LEFT],
        ],
      ],
      [
        12,
        "He tells how a light brighter than the sun shone on the road, and how Jesus spoke to him.",
        "road_to_damascus",
        [],
      ],
      [
        16,
        "Jesus sent him to help people turn from darkness to light, so that God would forgive their sins.",
        "palace_throne",
        [["paul_speaking", 180, 122, { talks: true }]],
        { light: 180 },
      ],
      [
        24,
        "Festus shouts that Paul is out of his mind. Paul says that his words are true.",
        "palace_throne",
        [
          ["pontius_pilate_stern_questioning", 112, 118, { talks: true, shakes: true }],
          ["paul", 236, 118, LEFT],
        ],
      ],
      [
        28,
        "Paul wishes that everyone listening would believe too. The king says that Paul has done nothing wrong.",
        "palace_throne",
        [
          ["paul_speaking", 112, 118, { talks: true }],
          ["king_red", 226, 120, LEFT],
          ["young_woman_standing_gold", 302, 110, LEFT],
        ],
      ],
    ],
  ],
  "ACT.17": [
    "Paul tells Athens about God",
    [
      [
        1,
        "In Thessalonica, Paul shows from the Scriptures that the Christ had to suffer and rise from the dead. Many people believe.",
        "stone_hall",
        [
          ["paul_speaking", 92, 116, { talks: true }],
          ["scroll_on_reading_stand", 156, 60, { y: 194, loop: "" }],
          ["man_green", 226, 108, LEFT],
          ["young_woman_standing_gold", 288, 106, LEFT],
        ],
      ],
      [
        5,
        "Others are jealous and make trouble in the city. They drag a man named Jason to the officials, because he welcomed Paul.",
        "ancient_city_street",
        [
          ["man_blue_angry", 84, 112, { ...angry, talks: true }],
          ["youth_rust_sad", 172, 98, { shakes: true }],
          ["zechariah_priest_neutral", 270, 112, LEFT],
        ],
      ],
      [
        10,
        "So Paul and Silas leave at night for Berea.",
        "hills_night",
        [
          ["silas", 142, 112, { comes: -1 }],
          ["paul", 218, 114, { comes: -1 }],
        ],
      ],
      [
        11,
        "The people of Berea are eager to listen. Every day they look in the Scriptures to see if it is true.",
        "home_room",
        [
          ["scroll_on_reading_stand", 180, 66, { y: 194, loop: "" }],
          ["elder_red", 96, 112, { bows: true }],
          ["young_woman_standing_plum", 264, 108, { ...LEFT, talks: true }],
        ],
      ],
      [
        16,
        "In Athens, Paul is upset to see idols all over the city. He talks about Jesus every day in the marketplace.",
        "ancient_city_street",
        [
          ["paul_speaking", 104, 116, { talks: true }],
          ["man_blue", 214, 110, { ...LEFT, comes: 1 }],
          ["youth_rust", 268, 98, { ...LEFT, comes: 1 }],
        ],
        { behind: idol(56, 156, 88) + idol(172, 146, 62) + idol(320, 160, 92) },
      ],
      [
        22,
        "The people love to hear new ideas. Paul has seen an altar there to an unknown God, and he tells them who God is.",
        "paul_speaks_in_athens",
        [],
      ],
      [
        24,
        "Paul says that God made the world and everything in it. He gives everyone life and breath.",
        "creation_day6_animals_people",
        [],
      ],
      [
        27,
        "God wants people to look for Him and find Him. He is not far from any one of us.",
        "hills_dusk",
        [
          ["paul_speaking", 104, 114, { talks: true }],
          ["young_woman_standing_blue", 206, 108, LEFT],
          ["man_green", 272, 110, LEFT],
        ],
        { light: 180 },
      ],
      [
        32,
        "God raised Jesus from the dead! Some people laugh. Some want to hear more, and some believe, like Dionysius and a woman named Damaris.",
        "ancient_city_street",
        [
          ["paul_speaking", 94, 114, { talks: true }],
          ["old_man_joyful", 196, 110, LEFT],
          ["young_woman_joyful_plum", 266, 108, { ...LEFT, hops: true }],
        ],
      ],
    ],
  ],
  "ACT.28": [
    "Paul on Malta and in Rome",
    [
      [
        1,
        "After the shipwreck, everyone is safe on an island called Malta. It is cold and raining, and the people there are very kind. They make a fire.",
        "lake_dawn",
        [
          ["campfire", 180, 76, { y: 194 }],
          ["paul", 98, 112],
          ["old_man_joyful", 258, 110, LEFT],
        ],
        { wet: true },
      ],
      [
        3,
        "A snake comes out of the sticks and bites Paul’s hand! He shakes it off into the fire, and he is not hurt.",
        "paul_malta_snake",
        [],
      ],
      [
        7,
        "Publius, the leader of the island, welcomes them. His father is sick in bed. Paul prays, puts his hands on him, and he is well.",
        "home_room",
        [
          ["sick_man_ill", 236, 150, { flip: true, y: 200, loop: "" }],
          ["paul", 100, 114],
        ],
        { light: 180 },
      ],
      [
        9,
        "Then the other sick people on the island come, and they are made well too.",
        "flat_roof_home",
        [
          ["paul", 92, 114],
          ["sick_man_standing_joyful", 186, 108, LEFT],
          ["young_woman_joyful_gold", 250, 106, LEFT],
          ["boy_standing", 304, 84, LEFT],
        ],
      ],
      [
        11,
        "Three months later they sail on. At last they come to Rome! Believers walk out to meet Paul, and he thanks God.",
        "hills_road",
        [
          ["paul", 104, 116],
          ["man_green", 204, 110, LEFT],
          ["young_woman_joyful_blue", 268, 106, LEFT],
        ],
      ],
      [
        16,
        "In Rome, Paul may live in a house by himself, with a soldier to guard him.",
        "home_room",
        [
          ["paul", 134, 116],
          ["soldier_standing", 238, 116, LEFT],
        ],
      ],
      [
        23,
        "Many people come to see him. From morning until evening he tells them about Jesus. Some believe, and some do not.",
        "home_room_2",
        [
          ["paul", 84, 114],
          ["elder_red", 180, 110, LEFT],
          ["man_blue", 244, 108, LEFT],
          ["young_woman_standing_rust", 304, 106, LEFT],
        ],
      ],
      [
        30,
        "Paul stays there for two years. He welcomes everyone who comes, and he teaches about the Lord Jesus Christ without being afraid.",
        "home_night",
        [
          ["paul", 104, 116],
          ["young_man_joyful_rust", 206, 108, LEFT],
          ["girl_joyful", 268, 86, LEFT],
        ],
        { light: 104 },
      ],
    ],
  ],
  // Hebrews
  "HEB.11": [
    "People who trusted God",
    [
      [
        1,
        "Faith is being sure of what we hope for, even when we cannot see it yet.",
        "hills_night",
        [
          ["stars", 180, 60],
          ["abraham", 180, 122, { talks: true }],
        ],
      ],
      [
        7,
        "By faith, Noah built an ark before the flood came, and his family was saved.",
        "hills_dusk",
        [
          ["noahs_ark", 226, 176, { y: 190, loop: "" }],
          ["noah", 72, 114],
        ],
      ],
      [
        8,
        "By faith, Abraham went where God sent him, though he did not know where he was going.",
        abrahamGoes,
      ],
      [
        11,
        "Sarah was too old to have a baby. But God kept His promise, and she had a son.",
        "home_room",
        [["sarah_infant_isaac", 180, 120]],
        { light: 180 },
      ],
      [
        24,
        "By faith, Moses chose to be with God’s people instead of living like a prince in Egypt.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 128, 120, { comes: -1 }],
          ["man_green", 228, 108, LEFT],
          ["young_woman_standing_gold", 290, 106, LEFT],
        ],
      ],
      [
        30,
        "By faith, the walls of Jericho fell. And Rahab was kept safe, because she welcomed the spies.",
        "rahab_two_spies_roof",
        [],
      ],
      [
        32,
        "There is no time to tell about them all: Gideon, Samson, David, Samuel and many more. They trusted God!",
        "hills_dusk",
        [
          ["samson_calm", 76, 116],
          ["david", 160, 106],
          ["joshua_armored_neutral", 236, 112, LEFT],
          ["elder_red", 308, 110, LEFT],
        ],
      ],
    ],
  ],
};
