// More pages for the stories of Jesus and His apostles, so that each one has a beginning, a high point
// and an ending of its own. Written like the pages in growing-books.js, which passes them on.
import { touches } from "./he-touches-them.js";
import { feast, seated } from "./pages-short-stories.js";
import { STORM, theyWakeHim, whoIsThis } from "./the-storm-is-still.js";
import { CALMS, comesInTheNight, SECONDS, strongWind, windStops } from "./walks-on-the-water.js";

const LEFT = { flip: true };
const hopsLeft = (start = 0) => ({ flip: true, hops: true, start });
const comesLeft = { flip: true, comes: 1 };
const criesLeft = { flip: true, mood: "cry" };

// The plain wooden stretcher that two men carry, with a striped cloth over it (Luke 7:12-14).
const bier = (x, y) =>
  `<g transform="translate(${x} ${y})" stroke="#5b3a1e" stroke-width="1.8" stroke-linejoin="round"><path d="M-68 6 H 68 V 12 H -68 Z" fill="#a06f43"/><path d="M-44 6 C -44 -12, -30 -16, -20 -12 C -4 -8, 24 -10, 42 -4 C 47 -2, 48 2, 48 6 V 17 C 30 21, 16 15, 2 19 C -14 22, -30 15, -44 19 Z" fill="#f1e2c4"/><path d="M-30 -14 V 17 M-20 -12 V 17 M20 -9 V 17 M30 -7 V 17" fill="none" stroke="#b4583f" stroke-width="3.4"/></g>`;

// A bowl of water with a towel beside it (John 13:4-5).
const basin = (x, y) =>
  `<g transform="translate(${x} ${y})" stroke="#5b3a1e" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="0" cy="3" rx="25" ry="4" fill="#3a2410" opacity=".28" stroke="none"/><path d="M-22 -12 C -21 0, -12 4, 0 4 C 12 4, 21 0, 22 -12 Z" fill="#c98a52"/><ellipse cx="0" cy="-12" rx="22" ry="5.4" fill="#a86c3c"/><ellipse cx="0" cy="-11.4" rx="18.5" ry="3.8" fill="#8fd0e6" stroke="#5a9fb8" stroke-width="1"/><path d="M-9 -12 q 4 -1.6 9 0" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/><path d="M12 -15 C 18 -18, 25 -16, 27 -12 V 3 L 17 5 V -10 Z" fill="#f6efdf"/><path d="M18 1.4 L 27 -0.4 M18 -2 L 27 -3.8" fill="none" stroke="#7fa3c4" stroke-width="1.4"/></g>`;

export const GROWING_GOSPELS = {
  "MAT.8": {
    starts: { 27: 26 },
    pages: [
      [14, "At Peter’s house, the mother of Peter’s wife is sick in bed with a fever.", "home_room", [
        ["old_woman_ill", 226, 150, { y: 200, loop: "" }],
        ["jesus", 78, 120, { comes: -1 }],
        ["peter_open_sad", 326, 106, LEFT],
      ]],
      [15, "Jesus touches her hand, and the fever is gone. She gets up and begins to serve Him.", "home_room", [
        ["jesus", 92, 122],
        ["bread_basket", 160, 50, { y: 194, loop: "" }],
        ["old_woman_standing", 224, 112, { ...LEFT, comes: 1 }],
        ["peter_open", 306, 108, LEFT],
      ], { light: 92 }],
      [16, "That evening, many more people are brought to Jesus. He heals everyone who is sick.", "hills_dusk", [
        ...touches(98, "sick_man_sitting_ill", 112, { by: 48, becomes: "sick_man_sitting_begging" }),
        ["old_woman_standing", 250, 106, comesLeft],
        ["man_green_ill", 316, 104, comesLeft],
      ], { many: "worried" }],
      [25, "They wake Him up. “Lord, save us!” they cry. “We are perishing!”", { seconds: STORM, parts: theyWakeHim() }],
      [27, "“What kind of man is this?” they ask. “Even the winds and the sea obey Him!”", { seconds: STORM, parts: whoIsThis() }],
    ],
  },
  "MAT.9": {
    pages: [
      [10, "Jesus eats at Matthew’s house, and many tax collectors come too. Some leaders do not like it. “It is not the healthy who need a doctor, but the sick,” Jesus says.", "home_room", [
        ...seated(["matthew", 112], ["jesus", 182, { y: 176, talks: true }], ["levi", 246], ["man_blue", 306]),
        feast("feast_table_2"),
        ["leader_gray", 40, 104, { y: 182, shakes: true }],
      ]],
      [18, "A leader bows down in front of Jesus. His daughter has just died. He believes that she will live if Jesus puts His hand on her. Jesus gets up and goes with him.", "village_road", [
        ["jairus_kneeling", 132, 118, { ...LEFT, bows: true }],
        ["jesus", 230, 122, LEFT],
        ["peter_open_sad", 306, 106, LEFT],
      ]],
      [27, "Two blind men follow Jesus and call out for mercy. “Do you believe that I am able to do this?” He asks. “Yes, Lord,” they answer.", "village_road", [
        ["jesus", 112, 122, { talks: true }],
        ["young_man_troubled_blue", 214, 110, comesLeft],
        ["old_man_worried", 288, 106, comesLeft],
      ]],
      [29, "Jesus touches their eyes, and they can see! They tell everyone about Him.", "village_road", [
        ...touches(112, "young_man_troubled_blue", 110, { becomes: "young_man_standing_blue" }),
        ["old_man_joyful", 284, 106, hopsLeft(2)],
      ], { light: 168 }],
      [35, "Jesus goes to all the towns and villages. He teaches, and He heals the sick. He cares about the people, because they are like sheep without a shepherd.", "hills_dusk", [
        ["jesus", 180, 124],
        ["young_woman_standing_rust", 74, 102],
        ["girl_standing", 122, 80],
        ["man_green", 252, 104, LEFT],
        ["old_woman_standing", 318, 100, LEFT],
      ], { many: "calm", light: 180 }],
    ],
  },
  "MAT.15": {
    pages: [
      [23, "At first Jesus does not answer. His friends want Him to send her away, because she keeps on crying out.", "orchard_road", [
        ["young_woman_crying_rust", 74, 108, { mood: "cry" }],
        ["jesus_adult_solemn", 178, 122, LEFT],
        ["peter_open_sad", 250, 108, { ...LEFT, talks: true }],
        ["andrew", 316, 106, { ...LEFT, shakes: true }],
      ]],
      [27, "Jesus says that the children’s bread is not for the dogs. “Yes, Lord,” she says, “even the dogs eat the crumbs that fall from their master’s table.”", "orchard_road", [
        ["young_woman_worried_rust", 132, 108, { talks: true, start: 5 }],
        ["jesus", 230, 122, LEFT],
      ]],
      [33, "The disciples do not know what to do. Where could they find enough bread for so many people, so far from any town?", "hill_country_olive_fig_trees", [
        ["philip_apostle_worried", 96, 110, { talks: true }],
        ["andrew", 166, 108, { shakes: true }],
        ["jesus", 262, 122, LEFT],
      ], { many: "calm" }],
      [39, "Now nobody has to walk home hungry. Jesus sends the people on their way, and He sails across the lake.", "sea_of_galilee", [
        ["jesus", 96, 122],
        ["young_woman_joyful_gold", 200, 106, LEFT],
        ["girl_joyful", 254, 82, hopsLeft()],
        ["man_blue", 312, 106, LEFT],
      ]],
    ],
  },
  "MAT.17": {
    pages: [
      [9, "On the way down, Jesus tells them not to say what they saw until He has been raised from the dead.", "hills_road", [
        ["peter_open", 76, 106],
        ["james_son_of_zebedee", 138, 106],
        ["jesus", 226, 122, { ...LEFT, talks: true }],
        ["john_apostle", 304, 104, LEFT],
      ]],
      [15, "“Lord, have mercy on my son,” the father says. The boy is suffering. He often falls into the fire or into the water.", "hill_country_olive_fig_trees", [
        ["jesus_adult_solemn", 100, 122],
        ["father_kneeling_worried", 204, 120, { y: 190, talks: true }],
        ["boy_troubled", 282, 80, { ...LEFT, y: 182, shakes: true }],
        ["man_blue_sad", 334, 100, { ...LEFT, y: 180 }],
      ]],
      [16, "The father has already brought him to Jesus’ disciples, but they could not make him well. “Bring the boy here to Me,” Jesus says.", "hill_country_olive_fig_trees", [
        ["jesus", 98, 122, { talks: true }],
        ["father_kneeling_worried", 190, 116, { y: 190 }],
        ["boy_troubled", 258, 80, LEFT],
        ["andrew", 324, 106, { ...LEFT, shakes: true }],
      ]],
      [17, "“All things are possible to him who believes!” Jesus says. The father cries out, “I do believe; help my unbelief!”", "hill_country_olive_fig_trees", [
        ["jesus", 108, 122, { talks: true }],
        ["father_kneeling_worried", 208, 122, { talks: true, start: 4 }],
        ["boy_troubled", 288, 80, LEFT],
      ], { light: 108 }],
      [19, "Later, when they are alone with Jesus, the disciples ask why they could not help the boy.", "home_room", [
        ["andrew", 82, 110],
        ["philip_apostle_worried", 150, 110, { talks: true }],
        ["jesus", 262, 122, LEFT],
      ]],
      [20, "Jesus says they had so little faith. A mustard seed is tiny. But with faith that small, He says, “Nothing will be impossible for you.”", "mustard_seed_and_tree", []],
    ],
  },
  "MAT.20": {
    starts: { 8: 11 },
    pages: [
      [4, "The workers work hard, all through the long, hot day.", "hill_country_olive_fig_trees", [
        ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }],
        ["man_blue", 96, 110, { bows: true }],
        ["young_man_standing", 214, 108, { ...LEFT, bows: true, start: 3 }],
        ["levi", 288, 108, { ...LEFT, bows: true, start: 5 }],
      ]],
      [8, "When evening comes, the workers line up for their pay. The last ones go first, and they get a whole day’s pay!", "hills_dusk", [
        ["old_man_joyful", 84, 116, { talks: true }],
        ["youth_rust", 162, 98, hopsLeft(2)],
        ["man_green", 226, 108, LEFT],
        ["man_blue", 296, 110, comesLeft],
      ]],
      [10, "The first workers think that they will get more. But they get a day’s pay too, just as they agreed.", "hills_dusk", [
        ["old_man_joyful", 96, 116, { talks: true }],
        ["man_blue", 210, 110, comesLeft],
        ["levi", 284, 108, comesLeft],
      ]],
      [6, "It is almost evening, and some people are still standing there. “No one has hired us,” they say. The farmer sends them to his vineyard too.", "ancient_city_street", [
        ["old_man_joyful", 108, 116, { comes: -1, talks: true }],
        ["youth_rust_sad", 212, 98, LEFT],
        ["man_green_sad", 284, 108, LEFT],
      ]],
      [16, "“So the last will be first, and the first will be last,” Jesus says.", "hill_country_olive_fig_trees", [
        ["jesus", 180, 124, { talks: true }],
        ["peter_open", 84, 106],
        ["andrew", 268, 106, LEFT],
        ["john_apostle", 324, 102, LEFT],
      ]],
      [17, "On the road to Jerusalem, Jesus tells His friends what is coming. He will be hurt and put on a cross. On the third day He will be raised to life.", "desert_road_dawn", [
        ["jesus_adult_solemn", 180, 122, { talks: true }],
        ["peter_open_sad", 82, 106],
        ["andrew", 270, 106, LEFT],
        ["john_apostle_sorrow", 326, 102, LEFT],
      ]],
      [20, "The mother of James and John comes to Jesus with a request. She wants her sons to have the two best seats in His kingdom.", "desert_road_dawn", [
        ["jesus", 88, 122],
        ["old_woman_standing", 172, 104, { ...LEFT, bows: true, talks: true }],
        ["james_son_of_zebedee", 246, 108, LEFT],
        ["john_apostle", 314, 106, LEFT],
      ]],
      [24, "The other ten friends hear about it, and they are upset with the two brothers. So Jesus calls them all together.", "desert_road_dawn", [
        ["peter_open_sad", 62, 108, { talks: true }],
        ["andrew", 126, 108, { shakes: true }],
        ["jesus", 206, 122],
        ["james_son_of_zebedee_worried", 276, 106, LEFT],
        ["john_apostle_sorrow", 332, 102, LEFT],
      ]],
      [22, "“You do not know what you are asking,” Jesus tells them. His Father will choose who sits in those seats.", "desert_road_dawn", [
        ["jesus", 116, 122, { talks: true }],
        ["james_son_of_zebedee", 214, 108, LEFT],
        ["john_apostle", 284, 106, LEFT],
      ]],
      [32, "Jesus stops and calls them. “What do you want Me to do for you?” He asks. “Lord, let our eyes be opened,” they answer.", "desert_palm_road", [
        ["sick_man_sitting_begging", 92, 104, { talks: true, start: 5 }],
        ["young_man_troubled_blue", 166, 108, { talks: true, start: 6 }],
        ["jesus", 262, 122, { ...LEFT, talks: true }],
        ["man_green", 328, 104, LEFT],
      ]],
      [34, "Jesus feels sorry for them and touches their eyes. At once they can see! They get up and follow Him.", "desert_palm_road", [
        ["sick_man_standing_joyful", 110, 112],
        ...touches(232, "young_man_troubled_blue", 110, { left: true, becomes: "young_man_standing_blue" }),
      ], { light: 130 }],
    ],
  },
  "MRK.6": {
    starts: { 30: 38 },
    pages: [
      [5, "He puts His hands on a few sick people and heals them. But He is amazed that the people do not believe.", "ancient_city_street", [
        ...touches(104, "sick_man_sitting_ill", 112, { by: 48 }),
        ["man_blue", 256, 108, LEFT],
        ["elder_red", 314, 106, LEFT],
      ], { many: "worried" }],
      [12, "They go from place to place and tell people to turn back to God. Many sick people are made well!", "village_road", [
        ["peter_reaching", 78, 110, { talks: true }],
        ["andrew", 146, 108],
        ["sick_man_standing_joyful", 230, 108, hopsLeft()],
        ["young_woman_joyful_gold", 300, 104, comesLeft],
      ]],
      [7, "Jesus sends His twelve friends out two by two. They take a walking stick and no food, and they tell people to turn back to God.", "hills_road", [
        ["jesus", 72, 122, { talks: true }],
        ["peter_open", 158, 108, { goes: 1 }],
        ["andrew", 212, 106, { goes: 1 }],
        ["james_son_of_zebedee", 280, 106, { goes: 1, start: 2 }],
        ["john_apostle", 328, 102, { goes: 1, start: 2 }],
      ]],
      [20, "The king knows that John is a good and holy man. John’s words puzzle him, but he likes to listen to him.", "palace_throne", [
        ["john_the_baptist", 104, 116, { talks: true }],
        ["king_red", 250, 118, LEFT],
      ]],
      [31, "Jesus’ friends come back and tell Him everything. They are so busy that they cannot even eat! “Come with Me,” He says, and they go to find a quiet place to rest.", "sea_of_galilee", [
        ["peter_reaching", 78, 108, { talks: true }],
        ["andrew", 142, 106],
        ["jesus", 232, 122, { ...LEFT, talks: true, start: 5 }],
        ["james_son_of_zebedee", 310, 106, LEFT],
      ]],
      [34, "But the people run ahead and get there first! Jesus cares about them, because they are like sheep without a shepherd. He teaches them many things.", "green_pasture", [
        ["jesus_sitting_talking", 86, 112, { y: 194, talks: true }],
        ["man_blue", 182, 106, comesLeft],
        ["young_woman_standing_gold", 242, 104, comesLeft],
        ["boy_standing", 290, 82, comesLeft],
        ["old_man_joyful", 334, 102, comesLeft],
      ], { many: "glad" }],
      [46, "Jesus sends His friends ahead in the boat. Then He goes up on a mountain to pray.", "hills_night", [["jesus_praying", 180, 118]], { light: 180 }],
      [48, "Out on the lake, the wind is against them. They row and row, and it is very hard.", { seconds: SECONDS, parts: strongWind() }],
      [49, "Then Jesus comes to them, walking on the water! They are terrified. “Take courage! It is I. Do not be afraid,” He says.", { seconds: SECONDS, parts: comesInTheNight() }],
      [51, "He climbs into the boat with them, and the wind stops. His friends are amazed.", { seconds: CALMS, parts: windStops() }],
    ],
  },
  "MRK.7": {
    starts: { 24: 25 },
    pages: [
      [24, "Jesus goes to a place called Tyre and stays in a house. He does not want anyone to know, but people soon find out.", "village_road", [
        ["jesus", 112, 122, { comes: -1 }],
        ["peter_open", 188, 108, { comes: -1 }],
        ["young_woman_standing_gold", 300, 104, LEFT],
      ]],
      [28, "Jesus says that the children must eat first. It is not right to give their bread to the dogs. “Yes, Lord,” she says, “even the dogs under the table eat the children’s crumbs.”", "home_room", [
        ["jesus", 124, 122],
        ["young_woman_worried_rust", 226, 110, { ...LEFT, talks: true, start: 5 }],
      ]],
      [31, "Jesus walks a long way, back to the Sea of Galilee.", "sea_of_galilee", [
        ["jesus", 118, 122, { comes: -1 }],
        ["peter_open", 206, 108, { comes: -1 }],
        ["andrew", 270, 106, { comes: -1 }],
      ]],
      [33, "Jesus takes him away from the crowd. He puts His fingers in the man’s ears, and He touches his tongue.", "orchard_road", [
        ...touches(152, "kneeling_man_brown", 122),
      ]],
      [34, "Jesus looks up to heaven. “Ephphatha!” He says. That means, “Be opened!”", "orchard_road", [
        ["jesus", 134, 122, { talks: true }],
        ["kneeling_man_brown", 222, 122],
      ], { light: 180 }],
      [37, "“He has done all things well!” the people say. “He makes even the deaf hear and the mute speak!”", "sea_of_galilee", [
        ["old_man_joyful", 74, 106, { talks: true }],
        ["young_woman_joyful_gold", 136, 106, { hops: true }],
        ["kneeling_man_glad", 206, 122],
        ["girl_joyful", 262, 82, hopsLeft(2)],
        ["man_green", 322, 104, LEFT],
      ]],
    ],
  },
  "LUK.7": {
    starts: { 11: 14, 36: 38 },
    pages: [
      [3, "The officer hears about Jesus. He asks some Jewish leaders to go to Him and ask for help.", "ancient_city_street", [
        ["officer_standing", 96, 118, { talks: true }],
        ["elder_red", 212, 110, LEFT],
        ["man_blue", 284, 108, LEFT],
      ]],
      [8, "“I tell one to go, and he goes, and another to come, and he comes,” says the officer. He knows that Jesus only has to say the word.", "stone_hall", [
        ["officer_standing", 104, 120, { talks: true }],
        ["man_green", 214, 106, { goes: 1, start: 4 }],
      ]],
      [11, "Jesus and His friends come to a town called Nain. A big crowd is walking with them.", "ancient_fortress_gate", [
        ["andrew", 60, 92, { y: 172, comes: -1 }],
        ["young_woman_standing_gold", 122, 90, { y: 170, comes: -1 }],
        ["james_son_of_zebedee", 252, 92, { y: 172, comes: -1 }],
        ["john_apostle", 94, 106, { y: 194, comes: -1 }],
        ["peter_open", 226, 110, { y: 195, comes: -1 }],
        ["jesus", 166, 122, { comes: -1 }],
      ], { many: "calm" }],
      [12, "At the gate they meet people who are very sad. A young man has died, and they are carrying him out of the town. He was his mother’s only son.", "ancient_fortress_gate", [
        ["old_woman_grieving", 70, 102, { mood: "cry" }],
          ["widow_nain", 134, 108, { mood: "cry" }],
        ["man_blue_sad", 206, 112, LEFT],
          ["man_green_sad", 326, 112, LEFT],
        ],
        { hush: true, many: "worried", front: bier(266, 150) }],
      [13, "Jesus sees his mother, and He cares about her very much. “Do not weep,” He says.", "ancient_fortress_gate", [
        ["jesus", 136, 122],
        ["widow_nain", 230, 108, criesLeft],
      ]],
      [21, "Jesus is healing many people. “Go back and report to John what you have seen and heard,” He says. People who could not see can see, and people who could not walk can walk!", "village_road", [
        ["jesus", 112, 122, { talks: true }],
        ["levi", 200, 108, LEFT],
        ["man_blue", 256, 106, LEFT],
        ["sick_man_standing_joyful", 322, 106, hopsLeft()],
      ]],
      [36, "A leader named Simon asks Jesus to come and eat at his house.", "home_room", [
        ...seated(["levi", 60], ["man_blue", 300]),
        ["elder_red", 124, 112, { y: 178, talks: true }],
        feast("feast_table_2"),
        ["jesus", 232, 122, { ...comesLeft, y: 178 }],
      ]],
      [39, "Simon is not pleased. He thinks that Jesus must not know about all the wrong things she has done.", "home_room", [
        ...seated(["elder_red", 134, { shakes: true }], ["levi", 216, LEFT], ["man_blue", 290, LEFT]),
        feast("feast_table_2"),
      ]],
      [41, "So Jesus tells him a story. Two men owe money, one of them much more than the other. They cannot pay it back, and the man they owe forgives them both!", "ancient_city_street", [
        ["old_man_joyful", 104, 114, { talks: true }],
        ["man_blue", 206, 110, hopsLeft(4)],
        ["youth_rust", 274, 96, hopsLeft(5)],
      ]],
      [43, "Which one will love him more? Simon says it is the one who was forgiven more. “You have judged correctly,” Jesus says.", "home_room", [
        ...seated(["jesus", 122, { talks: true, start: 5 }], ["elder_red", 232, { ...LEFT, talks: true }], ["levi", 304, LEFT]),
        feast("feast_table_2"),
      ]],
      [44, "“Do you see this woman?” Jesus asks Simon. Simon did not give Him any water for His feet. But she washed them with her tears.", "home_room", [
        ["young_woman_worried_plum", 62, 106],
        ["jesus", 146, 122, { talks: true }],
        ["elder_red", 268, 112, LEFT],
      ]],
      [47, "She has done many wrong things, Jesus says, and they are forgiven. That is why she shows so much love.", "home_room", [
        ["jesus", 132, 122, { talks: true }],
        ["young_woman_worried_plum", 230, 110, LEFT],
      ]],
      [50, "“Your faith has saved you; go in peace,” Jesus tells the woman.", "home_room", [
        ["jesus", 132, 122, { talks: true }],
        ["young_woman_joyful_plum", 230, 110, LEFT],
      ], { light: 230 }],
    ],
  },
  "LUK.13": {
    pages: [
      [17, "The people who were against Him are ashamed. But the whole crowd is glad about all the wonderful things He does.", "stone_hall", [
        ["jesus", 86, 120],
        ["old_woman_standing", 160, 108, { hops: true }],
        ["young_woman_joyful_gold", 224, 106, hopsLeft(1)],
        ["boy_standing", 276, 84, hopsLeft(2)],
        ["man_green", 328, 104, LEFT],
      ], { many: "glad" }],
    ],
  },
  "JHN.1": {
    pages: [
      [12, "Some people do not know Him. But everyone who welcomes Him and believes in Him may become a child of God.", "hills_dusk", [
        ["jesus", 180, 124],
        ["girl_joyful", 112, 84, { hops: true }],
        ["old_woman_standing", 58, 102],
        ["boy_standing", 246, 84, LEFT],
        ["man_green", 308, 104, LEFT],
      ], { light: 180 }],
      [19, "Leaders ask John the Baptist who he is. He is not the Christ, he says. He has come to get people ready for the Lord.", "nile_bank", [
        ["zechariah_priest_neutral", 70, 112, { talks: true }],
        ["levi", 136, 108],
        ["john_the_baptist", 250, 118, { ...LEFT, talks: true, start: 5 }],
      ]],
      [37, "Two of John’s friends follow Jesus. “What do you want?” He asks. They ask where He is staying. “Come and see,” He says.", "nile_bank", [
        ["andrew", 78, 108, { comes: -1 }],
        ["levi", 142, 106, { comes: -1 }],
        ["jesus", 248, 122, { ...LEFT, talks: true }],
      ]],
      [43, "The next day Jesus finds Philip. “Follow Me,” He tells him.", "village_road", [
        ["jesus", 130, 122, { talks: true }],
        ["philip_apostle", 230, 110, hopsLeft(5)],
      ]],
    ],
  },
  "JHN.5": {
    pages: [
      [11, "“The man who made me well told me, ‘Pick up your mat and walk,’” he says. But he does not know who it was. Jesus has slipped away.", "bethesda_pools", [
        ["sick_man_standing_joyful", 108, 112, { talks: true }],
        ["leader_gray", 226, 114],
        ["leader_stern", 298, 118],
      ]],
      [15, "Now the man knows! He goes and tells the leaders that it was Jesus who made him well.", "temple_courtyard", [
        ["sick_man_standing_joyful", 116, 112, { comes: -1, talks: true, start: 1 }],
        ["leader_gray", 236, 114],
        ["leader_stern", 306, 118],
      ], { light: 116 }],
    ],
  },
  "JHN.13": {
    starts: { 1: 10 },
    pages: [
      [1, "It is almost time for the Passover. Jesus knows that He will soon go back to His Father. He loves His friends to the very end.", "home_night", [
        ...seated(["andrew", 60], ["peter_open", 120], ["jesus", 184], ["john_apostle", 246], ["james_son_of_zebedee", 304]),
        feast(),
      ], { light: 184 }],
      [4, "Jesus gets up from supper. He takes a towel and pours water into a bowl. Then He begins to wash His friends’ feet, like a servant would.", "home_night", [
        ["jesus", 124, 122],
        ["andrew", 262, 106, LEFT],
        ["john_apostle", 318, 102, LEFT],
      ], { front: basin(196, 190), light: 150 }],
      [6, "“Lord, are You going to wash my feet?” Peter asks. “Never shall You wash my feet!”", "home_night", [
        ["jesus", 112, 122],
        ["peter_open_sad", 254, 114, { ...LEFT, talks: true, shakes: true }],
        ["john_apostle", 322, 102, LEFT],
      ], { front: basin(180, 190) }],
      [9, "“Unless I wash you, you have no part with Me,” Jesus says. “Then, Lord,” Peter answers, “not only my feet, but my hands and my head as well!”", "home_night", [
        ["jesus", 112, 122, { talks: true }],
        ["peter_reaching", 254, 114, { ...LEFT, talks: true, start: 5 }],
        ["john_apostle", 322, 102, LEFT],
      ], { front: basin(180, 190), light: 112 }],
      [15, "“I have set you an example so that you should do as I have done for you,” Jesus tells them. His friends must help and serve each other too.", "home_night", [
        ["peter_open", 58, 108],
        ["andrew", 118, 106],
        ["jesus", 194, 122, { talks: true }],
        ["john_apostle", 266, 104, LEFT],
        ["james_son_of_zebedee", 322, 104, LEFT],
      ], { light: 194 }],
    ],
  },
  "JHN.8": {
    starts: { 9: 11 },
    pages: [
      [8, "He bends down and writes on the ground again. One by one, they all go away, the older ones first.", "temple_courtyard", [
        ["jesus_writes", 84, 106, { y: 192 }],
        ["accused_woman", 172, 108],
        ["leader_gray", 318, 112, { goes: 1, start: 1 }],
        ["leader_stern", 262, 114, { goes: 1, start: 3.2 }],
      ]],
      [9, "Everyone who was angry has gone away. Jesus stands up. “Woman, where are your accusers?” He asks. “Has no one condemned you?”", "temple_courtyard", [
        ["jesus", 130, 122, { talks: true }],
        ["accused_woman", 232, 110],
      ]],
    ],
  },
  "ACT.13": {
    pages: [
      [3, "Their friends pray and put their hands on them. Then they send them off.", "home_room_2", [
        ["old_man_joyful", 72, 108],
        ["paul_praying", 144, 106, { bows: true }],
        ["man_blue", 214, 110, { bows: true }],
        ["man_green", 288, 108, LEFT],
      ], { light: 180 }],
      [44, "The next Sabbath, almost the whole city comes to hear the word of the Lord.", "ancient_city_street", [
        ["paul_speaking", 66, 118, { talks: true }],
        ["man_blue", 124, 110],
        ["young_woman_standing_blue", 200, 104, comesLeft],
        ["boy_standing", 244, 82, comesLeft],
        ["man_green", 290, 106, comesLeft],
        ["old_woman_standing", 338, 102, comesLeft],
      ]],
    ],
  },
  "ACT.14": {
    starts: { 21: 24 },
    pages: [
      [20, "The next day Paul and Barnabas walk on to another town. They tell the good news there, and many people follow Jesus.", "village_road", [
        ["paul_speaking", 86, 118, { talks: true }],
        ["man_blue", 146, 110],
        ["young_woman_joyful_blue", 222, 106, LEFT],
        ["boy_standing", 270, 84, hopsLeft()],
        ["old_man_joyful", 322, 106, LEFT],
      ], { many: "glad" }],
      [23, "Then they go back to cheer up the new believers. In every church they choose leaders, and they pray for them.", "home_room", [
        ["paul_praying", 98, 108, { bows: true }],
        ["man_blue", 164, 110, { bows: true }],
        ["elder_red", 236, 108, LEFT],
        ["levi", 304, 108, LEFT],
      ], { light: 236 }],
    ],
  },
  "ACT.11": {
    pages: [
      [27, "Some prophets come to Antioch from Jerusalem. One of them, Agabus, stands up. The Holy Spirit has shown him that a time is coming when there will not be enough food.", "home_room", [
        ["silas", 96, 114, { talks: true }],
        ["man_blue", 192, 110, LEFT],
        ["paul", 256, 114, LEFT],
        ["young_woman_worried_rust", 320, 106, LEFT],
      ]],
    ],
  },
  "ACT.15": {
    pages: [
      [4, "In Jerusalem, the church welcomes them. Paul and Barnabas tell everyone what God has done.", "ancient_city_street", [
        ["man_blue", 72, 112, { comes: -1 }],
        ["paul", 140, 116, { comes: -1, talks: true }],
        ["elder_red", 232, 112, LEFT],
        ["old_man_joyful", 302, 108, hopsLeft(3)],
      ], { many: "glad" }],
      [13, "Then James speaks. “Brothers, listen to me!” he says. We should not make it hard for people of other nations who are turning to God.", "home_room", [
        ["reuben", 106, 118, { talks: true }],
        ["peter_open", 206, 112, LEFT],
        ["elder_red", 272, 110, LEFT],
        ["man_blue", 328, 106, LEFT],
      ], { light: 106 }],
      [32, "Judas and Silas stay with them for a while. They say many things to cheer them on and make them strong.", "home_room_2", [
        ["silas", 84, 114, { talks: true }],
        ["man_green", 150, 110],
        ["young_woman_joyful_gold", 226, 108, LEFT],
        ["old_man_joyful", 290, 108, LEFT],
      ]],
      [3, "So they set out for Jerusalem to ask the apostles. On the way they tell how people of other nations are following God, and it makes the believers very happy.", "hills_road", [
        ["man_blue", 78, 112, { comes: -1 }],
        ["paul", 144, 116, { comes: -1, talks: true }],
        ["young_woman_joyful_blue", 236, 106, hopsLeft(2)],
        ["old_man_joyful", 306, 106, LEFT],
      ]],
    ],
  },
  "LUK.2": {
    starts: { 48: 49 },
    pages: [
      [44, "They think He is with the other travelers. They look for Him among their family and friends, but He is not there.", "desert_palm_road", [
        ["old_man_worried", 62, 106],
        ["young_woman_worried_gold", 124, 102],
        ["mary_sad", 216, 108, { ...LEFT, talks: true }],
        ["joseph_sad", 290, 112, { ...LEFT, talks: true, start: 4 }],
      ], { many: "calm" }],
      [48, "“Child, why have You done this to us?” Mary asks. “Your father and I have been anxiously searching for You.”", "temple_courtyard", [
        ["mary_sad", 112, 108, { talks: true }],
        ["joseph_sad", 56, 112],
        ["jesus_boy", 206, 86, LEFT],
        ["elder_red", 298, 110, LEFT],
      ]],
      [51, "Mary keeps all these things in her heart, like a treasure.", "home_room", [
        ["mary", 128, 112],
        ["jesus_boy", 210, 86, LEFT],
        ["joseph", 286, 114, LEFT],
      ], { light: 128 }],
      [52, "Jesus grows taller and wiser. God is pleased with Him, and so are the people around Him.", "village_road", [
        ["young_woman_standing_gold", 82, 104],
        ["jesus_boy", 176, 92, LEFT],
        ["old_man_joyful", 258, 108, LEFT],
        ["man_blue", 322, 108, LEFT],
      ]],
    ],
  },
  "MRK.14": {
    pages: [
      [31, "“Even if I have to die with You, I will never deny You,” Peter says. All the other friends say the same thing.", "hills_night", [
        ["jesus_adult_solemn", 84, 122],
        ["peter_open_sad", 172, 114, { ...LEFT, talks: true }],
        ["andrew", 246, 106, { ...LEFT, talks: true, start: 5 }],
        ["james_son_of_zebedee_worried", 310, 104, LEFT],
      ]],
    ],
  },
  "MRK.10": {
    pages: [
      [28, "“Look, we have left everything and followed You,” Peter tells Him. Jesus promises that God will give them so much more, and life that never ends.", "desert_road_dawn", [
        ["jesus", 104, 122, { talks: true, start: 4 }],
        ["peter_reaching", 206, 112, { ...LEFT, talks: true }],
        ["andrew", 270, 106, LEFT],
        ["john_apostle", 326, 102, LEFT],
      ], { light: 104 }],
    ],
  },
  "LUK.4": {
    pages: [
      [14, "Jesus goes back to Galilee, and the Spirit gives Him power. He teaches in the synagogues, and everyone hears about Him.", "stone_hall", [
        ["jesus", 100, 122, { talks: true }],
        ["man_green", 200, 108, LEFT],
        ["old_woman_standing", 260, 104, LEFT],
        ["youth_rust", 318, 96, LEFT],
      ]],
      [42, "Early in the morning, Jesus goes to a quiet place by Himself. But the crowds look for Him, and they do not want Him to leave.", "desert_road_dawn", [
        ["jesus", 92, 122],
        ["man_blue", 200, 108, { ...LEFT, comes: 1, talks: true }],
        ["young_woman_worried_gold", 262, 104, comesLeft],
        ["boy_standing", 318, 82, comesLeft],
      ], { many: "calm" }],
      [43, "“I must preach the good news of the kingdom of God to the other towns as well,” Jesus says. And so He goes on, from town to town.", "hills_road", [
        ["man_blue", 56, 106],
        ["young_woman_joyful_gold", 116, 104],
        ["jesus", 214, 122, { goes: 1, start: 5 }],
      ]],
    ],
  },
  "MRK.3": {
    pages: [
      [9, "So many people push close to touch Him! Jesus asks His friends to have a boat ready.", "sea_of_galilee", [
        ["peter_reaching", 58, 108, { talks: true, start: 5 }],
        ["jesus", 136, 122, { talks: true }],
        ["sick_man_standing_worried", 226, 108, comesLeft],
        ["old_woman_standing", 282, 104, comesLeft],
        ["man_blue", 334, 106, comesLeft],
      ]],
      [16, "The twelve are Peter, James, John, Andrew, Philip, Bartholomew, Matthew, Thomas, another James, Thaddaeus, Simon, and Judas, who will turn against Him.", "hill_country_olive_fig_trees", [
        ["peter_open", 46, 104],
        ["james_son_of_zebedee", 98, 102],
        ["john_apostle", 146, 102],
        ["jesus", 206, 120],
        ["andrew", 264, 102, LEFT],
        ["philip_apostle", 314, 102, LEFT],
      ], { light: 206 }],
    ],
  },
  "ACT.3": {
    starts: { 6: 7 },
    pages: [
      [4, "Peter and John stop. “Look at us!” Peter says. The man looks up, and he hopes that they will give him something.", "temple_courtyard", [
        ["sick_man_sitting_begging", 116, 104],
        ["peter_reaching", 210, 114, { ...LEFT, talks: true }],
        ["john_apostle", 280, 108, LEFT],
      ]],
      [6, "“Silver or gold I do not have, but what I have I give you,” Peter says. “In the name of Jesus Christ of Nazareth, get up and walk!”", "temple_courtyard", [
        ["sick_man_sitting_begging", 116, 104],
        ["peter_reaching", 200, 118, { ...LEFT, talks: true }],
        ["john_apostle", 280, 108, LEFT],
      ], { light: 140 }],
      [8, "He goes into the temple with them, walking and jumping and praising God!", "temple_courtyard", [
        ["peter_open", 66, 112, { comes: -1 }],
        ["sick_man_standing_joyful", 168, 112, { hops: true, start: 1 }],
        ["john_apostle", 262, 108, LEFT],
      ], { light: 168 }],
      [10, "All the people know this man. He is the one who used to sit and beg at the gate! They are amazed.", "temple_courtyard", [
        ["sick_man_standing_joyful", 72, 110],
        ["man_blue", 164, 108, { ...LEFT, talks: true }],
        ["young_woman_joyful_gold", 226, 106, LEFT],
        ["old_man_joyful", 288, 108, LEFT],
        ["boy_standing", 336, 82, LEFT],
      ], { many: "glad" }],
      [12, "Everyone runs to see. “Why are you surprised by this?” Peter asks. He tells them that it was Jesus who made the man strong.", "temple_courtyard", [
        ["sick_man_standing_joyful", 54, 108],
        ["peter_reaching", 126, 116, { talks: true }],
        ["man_green", 222, 108, comesLeft],
        ["young_woman_standing_plum", 278, 106, comesLeft],
        ["youth_rust", 330, 94, comesLeft],
      ], { many: "glad" }],
    ],
  },
  "ACT.20": {
    pages: [
      [10, "“Do not be alarmed!” Paul tells everyone. “He is still alive!”", "village_road", [
        ["paul_speaking", 96, 116, { talks: true }],
        ["eutychus", 172, 100],
        ["young_woman_joyful_plum", 246, 106, LEFT],
        ["man_blue", 312, 108, LEFT],
      ], { light: 172, dark: 0.36 }],
      [24, "Paul must go to Jerusalem, and hard things may happen to him there. But he wants to finish the work Jesus gave him, telling people the good news.", "sea_of_galilee", [
        ["paul_speaking", 92, 116, { talks: true }],
        ["elder_red", 200, 110, LEFT],
        ["man_green", 262, 108, LEFT],
        ["levi", 322, 106, LEFT],
      ]],
      [38, "They are sad, for they will not see Paul again. They walk with him to the ship.", "sea_of_galilee", [
        ["man_blue_sad", 60, 106],
        ["young_woman_crying_plum", 122, 104, { mood: "cry" }],
        ["elder_red_sad", 188, 108],
        ["paul", 276, 112, { goes: 1, start: 4 }],
      ], { hush: true }],
    ],
  },
};
