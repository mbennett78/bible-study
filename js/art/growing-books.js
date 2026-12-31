// Pages that let a short story grow into a whole one: how it starts, the moments that lead to its high
// point, and how it ends. Written like the pages in pages-more-scenes.js, which adds them to theirs.
import { backdrop, paint } from "./picture-book.js";
import { boat, sail, starlight, tent, waves } from "./scenery.js";
import { GROWING_GOSPELS } from "./growing-gospels.js";
import { boatOf } from "./walks-on-the-water.js";
import { teachesFromTheBoat } from "./the-storm-is-still.js";

const LEFT = { flip: true };
const quietWaves = () => paint(waves("calm_waves", 170), { loop: "drift", wait: 8 });

// Two boats side by side, so full of fish that they sit low in the water (Luke 5:7).
const FULL = 11;
const heap = (x) =>
  [-34, -12, 12, 34, 0].map((dx, i) => ["fish", x + dx, i === 4 ? 150 : 158, 30, { flip: i % 2 === 1, loop: i % 2 ? "breathe" : "" }]);
const twoFullBoats = () => ({
  seconds: FULL,
  parts: [
    backdrop("calm_sea"),
    boatOf(FULL, 92, 150, 0.78, [["peter_open", 50, 164, 76], ["jesus", 138, 166, 84, LEFT], ...heap(94)], () => 0.12),
    boatOf(FULL, 272, 152, 0.78, [["james_son_of_zebedee", 230, 166, 76], ["john_apostle", 318, 166, 74, LEFT], ...heap(274)], () => 0.14),
    quietWaves(),
  ],
});

// The top of the temple, high above the city: a stone roof with a golden edge (Matthew 4:5).
const templeRoof = `<g stroke="#7a5530" stroke-width="1.6" stroke-linejoin="round"><path d="M-4 126 H 364 V 206 H -4 Z" fill="#ecd9b0"/><path d="M-4 66 H 66 V 206 H -4 Z" fill="#e3cd9f"/><path d="M-4 56 H 72 V 67 H -4 Z" fill="#e8b84a"/><path d="M-4 67 H 72 V 72 H -4 Z" fill="#c9973a"/><path d="M-4 98 H 66 M30 72 V 98" fill="none" stroke="#c6a878" stroke-width="1.3"/><path d="M-4 118 H 364 V 128 H -4 Z" fill="#e8b84a"/><path d="M-4 128 H 364 V 133 H -4 Z" fill="#c9973a"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 45 - 9} 118 L ${i * 45} 104 L ${i * 45 + 9} 118 Z" fill="#f2cc66"/>`).join("")}<path d="M-4 156 H 364 M-4 182 H 364 M52 133 L 44 156 M150 133 L 148 156 M246 133 L 250 156 M336 133 L 344 156 M8 156 L -2 182 M98 156 L 92 182 M264 156 L 270 182 M52 182 L 46 206 M176 182 V 206 M304 182 L 312 206" fill="none" stroke="#c6a878" stroke-width="1.3"/></g>`;

export const GROWING = {
  "JOS.14": {
    starts: { 12: 13 },
    pages: [
      [12, "Caleb asks for the hill country that God promised him. Strong people live there, in big cities with high walls. But Caleb hopes to win it with the LORD’s help.", "hill_country_olive_fig_trees", [
        ["old_man_joyful", 124, 118, { talks: true }],
        ["joshua", 238, 118, { flip: true }],
      ]],
    ],
  },
  ...GROWING_GOSPELS,
  "1KI.8": {
    pages: [
      [
        22,
        "Solomon prays in front of all the people. There is no God like the LORD! Even the highest heavens are too small to hold Him.",
        "temple_courtyard",
        [["solomon_kneeling", 180, 118]],
        { light: 180 },
      ],
      [
        28,
        "He asks God to hear His people when they pray, and to forgive them.",
        "temple_courtyard",
        [
          ["solomon_kneeling", 90, 114],
          ["young_man_kneeling_rust", 196, 94, { ...LEFT, bows: true }],
          ["old_man_joyful", 262, 106, { ...LEFT, bows: true, start: 2 }],
          ["girl_standing", 320, 82, LEFT],
        ],
        { light: 90 },
      ],
      [
        66,
        "They keep a feast for many days. Then everyone goes home, so glad for all the good things the LORD has done.",
        "hills_road",
        [
          ["man_green", 286, 108, { goes: 1, start: 3 }],
          ["young_woman_joyful_gold", 214, 106, { goes: 1, start: 3 }],
          ["boy_standing", 156, 82, { hops: true }],
          ["old_man_joyful", 92, 108, { talks: true }],
        ], { many: "glad" },
      ],
    ],
  },
  "GEN.12": {
    pages: [
      [
        2,
        "God makes a big promise. He will bless Abram and make his family a great nation. Through him all the families of the earth will be blessed.",
        "desert_night",
        [["abraham_praying", 180, 122]],
        { behind: starlight(), light: 180 },
      ],
      [
        3,
        "Abram trusts God. He and Sarai pack up everything they own. Their nephew Lot is coming too.",
        "flat_roof_home",
        [
          ["sarah_older_neutral", 70, 104, { bows: true }],
          ["vegetable_basket", 122, 46, { y: 196, loop: "" }],
          ["camel_saddled", 204, 124, { loop: "breathe" }],
          ["abraham", 288, 114, { ...LEFT, talks: true }],
        ],
      ],
      [
        9,
        "Then they go on, from one place to the next. They live in tents, and God takes care of them.",
        "hill_country_olive_fig_trees",
        [
          ["sarah_older_neutral", 128, 106, { talks: true }],
          ["abraham", 196, 116, LEFT],
          ["sheep_walk_a", 262, 50, { loop: "breathe" }],
          ["lamb", 314, 42, LEFT],
        ],
        { behind: tent(56, 168, 1) },
      ],
    ],
  },
  "GEN.15": {
    pages: [
      [
        4,
        "God tells Abram that he will have a son of his own.",
        "desert_night",
        [["abraham", 180, 122, { bows: true }]],
        { behind: starlight(), light: 180 },
      ],
      [
        6,
        "Abram and Sarai have no baby yet, and they are old. But Abram believes the LORD, and God is pleased with him.",
        "desert_night",
        [
          ["abraham", 146, 120],
          ["sarah_older_neutral", 222, 108, LEFT],
        ],
        { behind: starlight() + tent(316, 170, 0.9) },
      ],
    ],
  },
  "NUM.13": {
    starts: { 21: 23 },
    pages: [
      [
        17,
        "Moses tells them what to find out. Is the land good? Are the people strong? He asks them to bring back some of its fruit.",
        "wilderness_desert_road",
        [
          ["moses_staff_solemn", 92, 118, { talks: true }],
          ["joshua", 188, 108, LEFT],
          ["man_green", 252, 108, LEFT],
          ["man_blue", 316, 104, LEFT],
        ], { many: "calm" },
      ],
      [
        21,
        "They walk through hills and valleys for forty days. They see big cities with high walls.",
        "ancient_fortress_gate",
        [
          ["joshua", 206, 104, { comes: -1 }],
          ["man_green", 140, 104, { comes: -1 }],
          ["man_blue", 74, 102, { comes: -1 }],
        ],
      ],
      [
        25,
        "After forty days they come home. Everyone comes out to see the fruit and hear about the land.",
        "wilderness_desert_road",
        [
          ["joshua", 156, 110, { comes: -1 }],
          ["man_green", 92, 110, { comes: -1 }],
          ["man_blue", 30, 104, { comes: -1 }],
          ["vegetable_basket", 206, 52, { y: 196, loop: "" }],
          ["moses_staff_solemn", 272, 116, LEFT],
          ["girl_joyful", 330, 82, { ...LEFT, hops: true }],
        ], { many: "glad" },
      ],
      [
        31,
        "The other men are too afraid. They say the people there are so big that they felt as small as grasshoppers.",
        "wilderness_desert_road",
        [
          ["youth_rust_sad", 76, 98, { shakes: true }],
          ["man_blue_sad", 142, 106, { shakes: true, start: 2 }],
          ["young_woman_worried_plum", 230, 104, LEFT],
          ["elder_red_sad", 302, 108, LEFT],
        ], { many: "worried" },
      ],
    ],
  },
  "NUM.14": {
    pages: [
      [
        10,
        "The people get angry at Joshua and Caleb. Then the glory of the LORD shines at God’s tent, and everyone sees it.",
        "desert_dusk",
        [
          ["joshua", 62, 110],
          ["man_green", 122, 108],
          ["tabernacle_sanctuary", 228, 128, { y: 178, loop: "" }],
          ["man_blue_sad", 328, 104, LEFT],
        ],
        { many: "worried", light: 228 },
      ],
    ],
  },
  "JOS.3": {
    starts: { 1: 6 },
    pages: [
      [
        1,
        "Joshua and all the people camp beside the Jordan River. The land God promised is on the other side.",
        "river_bank",
        [
          ["joshua_armored_neutral", 84, 114, { talks: true }],
          ["man_green", 186, 106, LEFT],
          ["young_woman_standing_gold", 246, 104, LEFT],
          ["boy_standing", 300, 82, LEFT],
        ],
      ],
      [
        3,
        "The leaders tell everyone to watch for the ark of the covenant. When the priests carry it, the people must follow.",
        "wilderness_desert_road",
        [
          ["elder_red", 92, 112, { talks: true }],
          ["wilderness_tents", 204, 90, { y: 144, shade: false, loop: "" }],
          ["man_blue", 220, 106, LEFT],
          ["young_woman_standing_rust", 278, 104, LEFT],
          ["girl_standing", 328, 80, LEFT],
        ], { many: "calm" },
      ],
      [
        5,
        "Joshua tells the people to get ready. Tomorrow the LORD will do wonderful things!",
        "hills_dusk",
        [
          ["joshua_armored_neutral", 100, 118, { talks: true }],
          ["elder_red", 214, 108, LEFT],
          ["young_woman_joyful_gold", 272, 106, LEFT],
          ["boy_standing", 324, 82, { ...LEFT, hops: true, start: 4 }],
        ], { many: "calm" },
      ],
    ],
  },
  "JOS.4": {
    pages: [
      [
        24,
        "God did this so that all the people of the earth may know how strong He is.",
        "hills_dusk",
        [
          ["joshua_armored_prayer", 110, 116],
          ["elder_red", 204, 108, LEFT],
          ["young_woman_joyful_gold", 262, 106, LEFT],
          ["girl_joyful", 314, 82, { ...LEFT, hops: true }],
        ],
        { many: "calm", light: 180 },
      ],
    ],
  },
  "MAT.3": {
    starts: { 13: 16 },
    pages: [
      [
        11,
        "John tells the people that someone greater is coming soon. John says he is not even good enough to carry His sandals.",
        "river_bank",
        [
          ["john_the_baptist", 104, 120, { talks: true }],
          ["man_blue", 214, 108, LEFT],
          ["young_woman_standing_rust", 272, 106, LEFT],
          ["youth_rust", 324, 92, LEFT],
        ],
      ],
      [
        13,
        "Then Jesus comes from Galilee to the Jordan River. He asks John to baptize Him.",
        "river_bank",
        [
          ["jesus", 118, 122, { comes: -1 }],
          ["john_the_baptist", 252, 120, LEFT],
        ],
      ],
      [
        14,
        "“I need to be baptized by You, and do You come to me?” John asks. “Let it be so now,” Jesus tells him.",
        "river_bank",
        [
          ["jesus", 126, 122, { talks: true, start: 5 }],
          ["john_the_baptist", 238, 120, { ...LEFT, talks: true }],
        ],
      ],
      [
        17,
        "“This is My beloved Son, in whom I am well pleased!” says the voice from heaven. Now Jesus is ready to begin His work.",
        "river_bank",
        [["jesus", 180, 124]],
        { light: 180 },
      ],
    ],
  },
  "MAT.4": {
    pages: [
      [
        3,
        "Jesus is very hungry. The devil says, “Tell these stones to become bread.” Jesus says that people do not live on bread alone. They need every word God says.",
        "wilderness_desert_road",
        [
          ["jesus_adult_solemn", 142, 122, { talks: true }],
          ["stones_bare", 248, 80, { y: 196, loop: "" }],
        ],
      ],
      [
        5,
        "Next they are at the very top of the temple. The devil tells Jesus to jump off. He says God’s angels will catch Him.",
        "mountain_top",
        [["jesus_adult_solemn", 180, 118, { y: 176 }]],
        { behind: templeRoof },
      ],
      [
        7,
        "Jesus will not do it. “Do not put the Lord your God to the test,” He says.",
        "mountain_top",
        [["jesus_adult_solemn", 180, 118, { y: 176, talks: true }]],
        { behind: templeRoof },
      ],
      [
        8,
        "From a very high mountain, the devil shows Jesus all the kingdoms of the world. He says he will give them all to Jesus, if Jesus will worship him.",
        "mountain_top",
        [["jesus_adult_solemn", 236, 116, LEFT]],
      ],
      [
        10,
        "Jesus tells him to go away! “Worship the Lord your God and serve Him only,” He says.",
        "mountain_top",
        [["jesus_adult_solemn", 180, 126, { talks: true }]],
      ],
      [
        11,
        "Then the devil goes away. Angels come and take care of Jesus.",
        "wilderness_desert_road",
        [
          ["angel_standing", 78, 118, { shade: false }],
          ["jesus", 180, 122],
          ["angel_standing", 284, 118, { ...LEFT, shade: false }],
        ],
        { light: 180 },
      ],
      [
        13,
        "Jesus goes to live in Capernaum, a town beside the sea. He starts to tell everyone that God’s kingdom is near.",
        "ancient_city_street",
        [
          ["jesus", 116, 120, { talks: true }],
          ["man_green", 214, 108, LEFT],
          ["young_woman_standing_plum", 272, 106, LEFT],
          ["boy_standing", 324, 82, LEFT],
        ],
      ],
      [
        21,
        "Then Jesus sees James and John in a boat with their father. They are mending their nets. Jesus calls them, and they come right away.",
        "sea_of_galilee",
        [
          ["jesus", 100, 120, { talks: true }],
          ["james_son_of_zebedee", 214, 84, { ...LEFT, y: 170, shade: false }],
          ["john_apostle", 256, 82, { ...LEFT, y: 170, shade: false }],
          ["elder_red", 304, 84, { ...LEFT, y: 170, shade: false }],
        ],
        { behind: sail(262, 150, 0.76, "furled"), front: boat(262, 150, 0.76) },
      ],
      [
        23,
        "Jesus goes all through Galilee. He teaches the good news, and He makes sick people well.",
        "village_road",
        [
          ["jesus", 128, 122, { bows: true }],
          ["sick_man_standing_joyful", 218, 108, { ...LEFT, hops: true, start: 4 }],
          ["young_woman_joyful_plum", 296, 106, LEFT],
        ],
        { light: 128 },
      ],
      [
        25,
        "News about Jesus goes everywhere, and big crowds follow Him.",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 262, 120, { goes: 1 }],
          ["peter_open", 196, 108, { goes: 1 }],
          ["andrew", 144, 106, { goes: 1 }],
          ["young_woman_joyful_blue", 92, 102, { goes: 1 }],
          ["youth_rust", 42, 90, { goes: 1 }],
        ], { many: "glad" },
      ],
    ],
  },
  "MAT.18": {
    pages: [
      [
        14,
        "That is how much God loves each child. He does not want to lose even one.",
        "flat_roof_home",
        [
          ["jesus", 146, 122, { talks: true }],
          ["girl_joyful", 226, 82, { ...LEFT, hops: true }],
          ["boy_standing", 282, 84, LEFT],
        ],
        { light: 180 },
      ],
      [
        23,
        "Then Jesus tells a story. A king has a servant who owes him so much money that he can never pay it all back.",
        "palace_throne",
        [
          ["king_red", 106, 122, { talks: true }],
          ["man_green_sad", 252, 108, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        26,
        "The servant falls on his knees. He begs the king to be patient with him.",
        "palace_throne",
        [
          ["king_red", 112, 122],
          ["young_man_kneeling_green", 236, 98, { ...LEFT, bows: true }],
        ],
      ],
      [
        27,
        "The king feels sorry for him. He forgives him, and the servant does not have to pay anything at all!",
        "palace_throne",
        [
          ["king_red", 112, 122, { talks: true }],
          ["man_green", 248, 108, { ...LEFT, hops: true }],
        ],
        { light: 180 },
      ],
      [
        28,
        "But then he meets a friend who owes him only a little money. He grabs him. “Pay back what you owe me!” he says.",
        "ancient_city_street",
        [
          ["man_green_angry", 150, 112, { talks: true }],
          ["man_blue_sad", 224, 106, { ...LEFT, shakes: true }],
        ],
      ],
      [
        29,
        "His friend begs him to be patient too. But he will not forgive, and he has his friend put in prison.",
        "ancient_city_street",
        [
          ["man_green_angry", 98, 112],
          ["young_man_kneeling_blue", 178, 96, LEFT],
          ["soldier_standing", 288, 116, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        32,
        "The king hears about it, and he is angry. “I forgave all your debt because you begged me,” he says. The servant should have been kind too!",
        "palace_throne",
        [
          ["king_red_angry", 112, 122, { talks: true }],
          ["man_green_sad", 250, 108, { ...LEFT, shakes: true }],
        ],
      ],
      [
        35,
        "Jesus wants us to forgive each other from our hearts, because God forgives us.",
        "hill_country_olive_fig_trees",
        [
          ["jesus", 180, 124, { talks: true }],
          ["peter_open", 92, 110],
          ["andrew", 274, 108, LEFT],
        ],
        { light: 180 },
      ],
    ],
  },
  "LUK.5": {
    pages: [
      [
        2,
        "Two empty boats are at the edge of the lake. The fishermen are washing their nets. They are tired.",
        "sea_of_galilee",
        [
          ["peter_sad", 96, 110],
          ["andrew", 164, 106, LEFT],
          ["jesus", 300, 118, { ...LEFT, comes: 1 }],
        ],
      ],
      [
        3,
        "Jesus gets into Simon Peter’s boat. He sits down and teaches the people from there.",
        { seconds: 9, parts: teachesFromTheBoat() },
      ],
      [
        7,
        "They wave to James and John in the other boat to come and help. Both boats are so full that they begin to sink!",
        twoFullBoats(),
      ],
      [
        11,
        "They bring their boats to land, leave everything, and follow Jesus.",
        "sea_of_galilee",
        [
          ["james_son_of_zebedee", 132, 96, { y: 174, comes: -1 }],
          ["peter_open", 178, 110, { y: 192, comes: -1 }],
          ["john_apostle", 88, 106, { y: 194, comes: -1 }],
          ["jesus", 256, 120, { comes: -1 }],
        ],
      ],
    ],
  },
};
