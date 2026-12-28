// The kids' storybooks told page by page with the painted people and places, one entry per chapter.
// Each page follows its passage. God is never drawn as a person.
//   "BOOK.chapter": [name for screen readers, [page, page ...]]
//   page: [first verse, words, painted place, people and things, options], drawn like a one-scene story
//   (js/art/pages-short-stories.js)
import { storybook } from "./picture-book.js";
import { NEW_TESTAMENT } from "./pages-full-stories-new.js";
import { drawScene } from "./pages-short-stories.js";
import { altar, cityWall, flames, shaded, table, tent } from "./scenery.js";

const LEFT = { flip: true };
const cries = { mood: "cry" };
const angry = { mood: "blush" };
const criesLeft = { flip: true, mood: "cry" };
const angryLeft = { flip: true, mood: "blush" };

// The red cord in Rahab's window (Joshua 2:18-21), and the wool Gideon put on the ground (Judges 6:37).
const RED_CORD = `<path d="M92 90 C 88 104, 97 116, 91 130 C 87 140, 94 146, 92 154" fill="none" stroke="#5e1712" stroke-width="5" stroke-linecap="round"/><path d="M92 90 C 88 104, 97 116, 91 130 C 87 140, 94 146, 92 154" fill="none" stroke="#c5342b" stroke-width="3.4" stroke-linecap="round"/>`;
const WOOL = shaded(["#fffaf0", "#e2d2b4"], (fill) => `<path d="M196 184 q -8 -10 5 -12 q 2 -9 13 -6 q 8 -8 17 0 q 12 -4 14 6 q 13 1 7 11 q -4 7 -14 4 q -10 6 -20 1 q -15 4 -22 -4 Z" fill="${fill}" stroke="#5b3a1e" stroke-width="1.8" stroke-linejoin="round"/>`);
// A cloth with bread and a jug set out on the ground, for a shared meal.
const CLOTH = `<path d="M128 176 h108 l 14 20 h-136 Z" fill="#e9d6ad" stroke="#5b3a1e" stroke-width="1.8" stroke-linejoin="round"/><path d="M121 186 h122" stroke="#b9713f" stroke-width="2" opacity=".6"/>`;

const OLD_TESTAMENT = {
  // Genesis
  "GEN.13": ["Abram and Lot have too many animals for one land. Abram lets Lot choose first, and God promises Abram the land", [
    [1, "Abram and his nephew Lot travel together. They have so many animals that there is not enough grass for them all.", "green_pasture", [["abraham", 112, 120], ["man_blue", 214, 112, LEFT], ["cow", 300, 78, { y: 164 }], ["lamb", 44, 54, { y: 192 }], ["lamb", 270, 54, { y: 196 }]]],
    [7, "The men who take care of the animals begin to quarrel.", "green_pasture", [["man_green_sad", 126, 114], ["youth_rust_sad", 62, 94], ["elisha_sad", 226, 112, LEFT], ["goat", 306, 66, { y: 192, flip: true }]]],
    [8, "Abram does not want to fight. He lets Lot choose first which way to go.", "hill_country_olive_fig_trees", [["abraham", 126, 122], ["man_blue", 234, 114, LEFT]]],
    [10, "Lot chooses the green valley by the Jordan River, and he sets off with his animals.", "nile_shore", [["man_blue", 176, 116], ["camel", 82, 100], ["lamb", 248, 54, { y: 194 }]]],
    [14, "God tells Abram to look all around. He promises to give this land to Abram and his family.", "hills_dusk", [["abraham", 180, 124]], { light: 180 }],
  ]],
  "GEN.14": ["Lot is carried off in a war. Abram rescues him, and Melchizedek blesses Abram", [
    [11, "There is a war between kings. Soldiers carry off Abram’s nephew Lot and all he has.", "desert_dusk", [["soldier_standing", 88, 116], ["man_blue_sad", 172, 110], ["soldier_standing", 256, 116]]],
    [13, "Someone gets away and tells Abram. Abram gathers his men and goes after them.", "hills_night", [["abraham", 118, 120], ["young_man_standing", 196, 110], ["joshua", 270, 112]]],
    [16, "Abram brings everyone home safely: Lot, the women and the other people, and all their things.", "desert_road_dawn", [["abraham", 262, 118], ["man_blue", 182, 110], ["young_woman_joyful_gold", 112, 106], ["girl_joyful", 56, 82]]],
    [18, "Melchizedek, a king and priest of God, brings bread and wine. He blesses Abram and praises God.", "hill_country_olive_fig_trees", [["king_red", 122, 120], ["flatbread_plate", 178, 44, { loop: "" }], ["abraham", 236, 118, LEFT]]],
  ]],
  "GEN.16": ["Hagar runs away into the desert, and an angel finds her by a spring", [
    [1, "Sarai has no children. She gives her servant Hagar to Abram as a wife, so that Hagar can have a child for them.", "hills_dusk", [["sarah_older_neutral", 84, 112], ["abraham", 174, 116], ["young_woman_standing_plum", 260, 110, LEFT]], { behind: tent(316, 168, 0.7) }],
    [4, "Hagar is going to have a baby. She looks down on Sarai, and Sarai is harsh with her, so Hagar runs away.", "desert_dusk", [["young_woman_crying_plum", 180, 116, cries], ["stones", 300, 70, { loop: "" }]]],
    [7, "An angel of the LORD finds her beside a spring in the desert. He tells her to go back, and promises her a very big family.", "rocky_spring_oasis", [["martha_concerned", 126, 114], ["angel_standing", 246, 128, LEFT]]],
    [13, "Hagar gives God a name: the God who sees me. She goes home, and her son Ishmael is born.", "hills_dusk", [["abraham", 110, 118], ["young_woman_joyful_plum", 222, 112, LEFT], ["baby_basket", 168, 66, { y: 196, loop: "" }]]],
  ]],
  "GEN.17": ["God gives Abraham a new name", [
    [1, "Abram is ninety-nine years old. God speaks to him, and Abram bows down to the ground.", "hills_dusk", [["abraham_praying", 180, 124]], { light: 180 }],
    [5, "God gives him a new name, Abraham, for he will be the father of many nations.", "hills_night", [["stars", 180, 60], ["abraham", 180, 124]]],
    [15, "Sarai gets a new name too. Now she is called Sarah, and God says that she will have a son.", "hills_dusk", [["sarah_older_neutral", 180, 118]], { behind: tent(290, 170, 0.85) }],
    [17, "Abraham laughs. He will be one hundred years old, and Sarah will be ninety! God says it is true, and to name the boy Isaac.", "hills_dusk", [["abraham", 130, 122], ["sarah_older_surprised", 232, 112, LEFT]]],
  ]],
  "GEN.19": ["Lot and his family are led to safety", [
    [1, "Two angels come to the city of Sodom in the evening. Lot asks them to stay at his house.", "ancient_fortress_gate", [["man_blue", 112, 112], ["young_man_standing_gold", 212, 114, LEFT], ["young_man_standing_blue", 280, 114, LEFT]]],
    [12, "The people of the city have done terrible things. The angels tell Lot to take his family and get out.", "home_night", [["young_man_standing_gold", 80, 112], ["young_man_standing_blue", 146, 112], ["man_blue_sad", 246, 110, LEFT]]],
    [16, "Lot waits too long. So the angels take him, his wife and his two daughters by the hand and lead them out.", "desert_road_dawn", [["young_man_standing_gold", 60, 112], ["man_blue", 122, 110], ["young_woman_standing_rust", 184, 108], ["girl_standing", 236, 88], ["girl_scared", 278, 88], ["young_man_standing_blue", 328, 110, LEFT]]],
    [17, "The angels say to run and not look back. God lets Lot go to a little town nearby.", "desert_road_dawn", [["man_blue", 230, 112], ["girl_scared", 164, 88], ["girl_standing", 112, 88]]],
    [24, "The LORD sends fire on the city, and it is gone. Lot’s wife looks back, and she becomes a pillar of salt.", "desert_dusk", [["man_blue_sad", 236, 108], ["girl_scared", 174, 86], ["girl_scared", 124, 84]], { hush: true, dark: 0.2 }],
    [29, "God remembered Abraham, and He kept Lot safe.", "hills_dusk", [["abraham", 180, 122]], { hush: true }],
  ]],
  "GEN.20": ["Abraham tells the truth", [
    [1, "Abraham and Sarah come to a new land. Abraham is afraid, so he says that Sarah is his sister.", "wilderness_desert_road", [["abraham_sad", 126, 118], ["sarah_older_neutral", 226, 112, LEFT]]],
    [2, "King Abimelech sends for Sarah. In a dream, God tells him that she is married.", "palace_night", [["king_red_sad", 180, 122]], { light: 180 }],
    [9, "The king asks Abraham why he did this. Abraham says that he was afraid.", "stone_hall", [["king_red", 122, 120], ["abraham_sad", 236, 118, LEFT]]],
    [14, "The king gives Sarah back, with sheep and cows, and says they may live anywhere in his land.", "green_pasture", [["king_red", 84, 118], ["abraham", 174, 114, LEFT], ["sarah_older_neutral", 238, 108, LEFT], ["cow", 316, 80, { y: 180, flip: true }]]],
    [17, "Abraham prays for the king and his family, and God makes them well.", "hills_dusk", [["abraham_praying", 180, 122]], { light: 180 }],
  ]],
  "GEN.26": ["Isaac keeps digging wells, and he makes peace", [
    [12, "God blesses Isaac. He has big crops and many sheep and cows. His neighbors are jealous, and they fill his wells with dirt.", "hill_country_olive_fig_trees", [["isaac", 128, 116], ["wheat_and_barley", 56, 88, { y: 194, loop: "sway" }], ["lamb", 206, 54, { y: 194 }], ["man_green_sad", 292, 112, LEFT]]],
    [17, "Isaac moves away and digs a new well, but others say the water is theirs. He digs another, and they quarrel about that one too.", "wilderness_desert_road", [["cistern", 188, 96, { loop: "" }], ["isaac_sad", 96, 114], ["man_green_sad", 262, 112, LEFT], ["elisha_sad", 324, 106, LEFT]]],
    [22, "Isaac does not fight. He moves on and digs again, and this time nobody quarrels. Now there is room for everyone!", "wilderness_desert_road", [["cistern", 188, 96, { loop: "" }], ["isaac", 96, 118], ["youth_rust", 270, 96, LEFT], ["girl_joyful", 322, 82, LEFT]]],
    [24, "That night the LORD tells Isaac not to be afraid. Isaac builds an altar and prays.", "hills_night", [["isaac", 108, 116]], { behind: altar(216, 186, 1), light: 180 }],
    [26, "The king comes to make peace. Isaac makes a feast for him, and they promise not to hurt each other.", "hills_dusk", [["isaac", 82, 114], ["king_red", 284, 118, LEFT], ["flatbread_plate", 182, 44, { y: 190, loop: "" }]], { behind: CLOTH }],
  ]],
  "GEN.30": ["Jacob’s family and flocks grow", [
    [1, "Rachel is very sad. Her sister Leah has children, and she does not.", "hills_dusk", [["young_woman_crying_plum", 180, 114, cries]], { behind: tent(296, 170, 0.85) }],
    [22, "God remembers Rachel. She has a baby boy, and she names him Joseph.", "home_room", [["jacob", 104, 118], ["young_woman_joyful_plum", 224, 112, LEFT], ["baby_basket", 166, 66, { y: 196, loop: "" }]], { light: 166 }],
    [25, "Jacob wants to take his family home. Laban asks him to stay, for God has blessed him because of Jacob.", "flat_roof_home", [["jacob", 176, 116], ["elder_red", 282, 114, LEFT]]],
    [32, "For his pay, Jacob asks only for the spotted and speckled goats and the dark lambs.", "green_pasture", [["jacob", 110, 116], ["goat", 190, 74], ["lamb", 246, 60, { y: 196 }], ["goat", 306, 66, { y: 188, flip: true }]]],
    [43, "Soon Jacob has very large flocks, and camels and donkeys too.", "green_pasture", [["jacob", 160, 118], ["camel", 66, 100], ["donkey", 246, 84, { y: 188 }], ["goat", 316, 64, { y: 194, flip: true }]]],
  ]],
  "GEN.31": ["Jacob goes home with his family, and he and Laban make peace", [
    [3, "God tells Jacob to go back to his own land, and promises to be with him.", "green_pasture", [["jacob", 176, 118], ["lamb", 254, 56, { y: 194 }], ["goat", 86, 64, { y: 192 }]], { light: 176 }],
    [17, "Jacob puts his children and his wives on camels and sets out for home. He does not tell his father-in-law, Laban.", "desert_road_dawn", [["camel", 48, 104], ["jacob", 122, 118], ["rachel", 200, 112], ["leah", 284, 112], ["lamb", 160, 46, { y: 198 }]]],
    [22, "Laban chases after them for seven days. In a dream, God warns him to be careful what he says to Jacob.", "hills_night", [["elder_red_sad", 180, 120]], { behind: tent(296, 170, 0.8) }],
    [44, "Jacob and Laban pile up stones as a promise. Each one says he will not go past them to hurt the other.", "hill_country_olive_fig_trees", [["stones", 184, 108, { loop: "" }], ["jacob", 92, 118], ["elder_red", 276, 116, LEFT]]],
    [54, "They eat together. In the morning Laban kisses his daughters and grandchildren, blesses them, and goes home.", "desert_road_dawn", [["elder_red", 96, 116], ["rachel", 196, 112, LEFT], ["leah", 288, 112, LEFT], ["boy_standing", 144, 78]]],
  ]],
  "GEN.32": ["Jacob is afraid to meet Esau. He prays, and a man wrestles with him all night", [
    [3, "Jacob hears that his brother Esau is coming with four hundred men. Jacob is very afraid.", "desert_dusk", [["youth_rust_sad", 92, 98], ["jacob", 204, 118, { flip: true, becomes: "jacob_sad" }], ["leah_sad", 296, 110, LEFT]]],
    [9, "Jacob prays. He asks God to keep him and his family safe, and remembers God’s promise.", "hills_dusk", [["jacob_sad", 180, 120]], { light: 180 }],
    [13, "He sends gifts ahead to Esau: goats, sheep, camels, cows and donkeys.", "wilderness_desert_road", [["youth_rust", 262, 98], ["camel", 196, 100, { y: 180 }], ["cow", 118, 84, { y: 188 }], ["goat", 60, 64, { y: 194 }], ["lamb", 152, 48, { y: 198 }]]],
    [24, "That night Jacob is alone, and a man wrestles with him until morning. Jacob will not let go until he is blessed.", "hills_night", [["jacob_sad", 146, 122], ["young_man_standing", 216, 120, LEFT]]],
    [28, "Jacob is given a new name, Israel. The sun rises, and he walks on with a limp. He knows he has met with God.", "desert_road_dawn", [["jacob_older_staff", 180, 118]], { light: 180 }],
  ]],
  "GEN.35": ["Jacob builds an altar at Bethel", [
    [1, "God tells Jacob to go back to Bethel. Jacob’s family gives up their false gods.", "hills_dusk", [["jacob", 100, 118], ["reuben", 196, 110, LEFT], ["young_woman_standing_blue", 268, 108, LEFT]]],
    [6, "At Bethel, Jacob builds an altar, for God was with him when he was in trouble.", "hills_dusk", [["jacob", 104, 118]], { behind: altar(204, 186, 1) }],
    [9, "God blesses him and says that his new name is Israel. Nations and kings will come from his family.", "hills_night", [["stars", 180, 60], ["jacob", 180, 124]], { light: 180 }],
    [16, "On the way, Rachel has a baby boy, Benjamin. But Rachel dies, and Jacob is very sad.", "desert_dusk", [["jacob_sad", 136, 116, cries], ["baby_basket", 224, 70, { y: 196, loop: "" }]], { hush: true }],
    [27, "Jacob comes home to his old father, Isaac.", "hill_country_olive_fig_trees", [["jacob", 124, 118], ["elder_red", 230, 114, LEFT]]],
  ]],
  "GEN.40": ["In prison, Joseph listens to two men tell their dreams", [
    [1, "Joseph is in prison in Egypt. Pharaoh’s cupbearer and his baker are put there too.", "stone_hall", [["boy_standing", 98, 112], ["man_blue_sad", 206, 110, LEFT], ["man_green_sad", 276, 110, LEFT]], { dark: 0.42 }],
    [5, "One night each of them has a strange dream. Joseph sees that they are sad. He says that God can tell what dreams mean.", "joseph_interprets_prison_dreams", []],
    [20, "Three days later it all happens just as Joseph said. The cupbearer goes back to work for Pharaoh.", "egypt_hall", [["man_blue", 112, 112], ["pharaoh_talking", 250, 122, LEFT]]],
    [23, "Joseph had asked the cupbearer to remember him. But he forgets, and Joseph has to wait.", "stone_hall", [["boy_standing", 180, 116]], { dark: 0.42 }],
  ]],
  "GEN.42": ["Joseph’s brothers come to Egypt for food, and they do not know who he is", [
    [1, "There is no food at home. Jacob sends ten of his sons to Egypt to buy grain. Benjamin, the youngest, stays with him.", "hills_dusk", [["jacob_older_staff", 96, 116], ["benjamin", 46, 88], ["judah", 196, 106], ["reuben", 262, 106], ["levi", 322, 104]]],
    [6, "The brothers bow down before the governor of Egypt. It is Joseph! He knows them, but they do not know him.", "joseph_brothers_first_trip", []],
    [21, "The brothers say they are being punished for what they did to Joseph. He understands them, and he turns away and cries.", "egypt_hall", [["joseph_egypt_sad", 292, 116, cries], ["reuben", 62, 106], ["judah", 126, 106], ["dan", 190, 104]]],
    [24, "Joseph keeps Simeon in Egypt, and tells the others to come back with their youngest brother. He fills their sacks with grain.", "egypt_hall", [["joseph_egypt", 78, 116], ["wheat_and_barley", 156, 74, { y: 194, loop: "" }], ["servant_male_jug", 216, 106, LEFT], ["donkey", 304, 90, { y: 192 }]]],
    [35, "At home they open the sacks and find their money inside! They are afraid, and Jacob is very sad.", "home_room", [["jacob_sad", 104, 118, cries], ["reuben", 206, 106, LEFT], ["asher", 272, 104, LEFT], ["wheat_and_barley", 326, 60, { y: 196, loop: "" }]]],
  ]],
  "GEN.43": ["The brothers go back to Egypt with Benjamin, and Joseph gives them a feast", [
    [1, "The food is gone, and they are hungry again. Judah promises to take care of Benjamin, so Jacob lets him go.", "hills_dusk", [["jacob_older_staff", 104, 118], ["benjamin", 184, 94], ["judah", 256, 112, LEFT]]],
    [15, "The brothers go back to Egypt with gifts, and with Benjamin.", "wilderness_desert_road", [["donkey", 60, 92, { y: 190 }], ["reuben", 134, 106], ["judah", 196, 106], ["benjamin", 252, 92], ["asher", 310, 104]]],
    [29, "Joseph sees his little brother Benjamin. He loves him so much that he hurries to another room to cry.", "joseph_meets_benjamin", []],
    [31, "Then Joseph washes his face and comes back. They all eat together, and Benjamin gets five times as much as anyone else!", "egypt_hall", [["joseph_egypt", 62, 114], ["reuben", 146, 104], ["benjamin", 206, 94], ["judah", 264, 104, LEFT], ["dan", 322, 102, LEFT]], { front: table(200, 198, 210) }],
  ]],
  "GEN.44": ["A silver cup is found in Benjamin’s sack, and Judah offers to take his place", [
    [1, "Joseph has a servant hide his silver cup in Benjamin’s sack. He wants to see what his brothers will do.", "egypt_hall", [["joseph_egypt", 104, 118], ["servant_male_jug", 218, 110, LEFT]]],
    [6, "The servant catches up with the brothers and looks in every sack. The cup is in Benjamin’s! They are so upset that they tear their clothes.", "silver_cup_in_benjamins_sack", []],
    [14, "They hurry back to the city and bow down in front of Joseph.", "egypt_hall", [["joseph_egypt", 292, 118, LEFT], ["reuben", 54, 104], ["judah", 118, 106], ["benjamin", 176, 90]]],
    [18, "Judah asks to stay as a slave so that Benjamin can go home. He knows it would break his father’s heart to lose him.", "egypt_hall", [["judah", 164, 118], ["benjamin", 78, 92], ["joseph_egypt", 270, 118, { flip: true, becomes: "joseph_egypt_sad" }]]],
  ]],
  "GEN.46": ["Jacob travels to Egypt and hugs Joseph again", [
    [1, "Jacob sets out for Egypt with his whole family. On the way, he stops to worship God.", "hills_dusk", [["jacob_older_staff", 104, 118], ["young_man_kneeling_rust", 296, 98, LEFT]], { behind: altar(206, 186, 1) }],
    [2, "In the night, God tells Jacob not to be afraid. God will go with him to Egypt.", "hills_night", [["jacob_older_staff", 180, 122]], { light: 180 }],
    [5, "His sons, their wives and the little ones ride in the wagons that Pharaoh sent.", "desert_road_dawn", [["donkey", 60, 90], ["jacob_older_staff", 138, 110], ["young_woman_standing_gold", 206, 106], ["boy_standing", 258, 80], ["judah", 314, 106]]],
    [28, "Joseph rides out to meet his father. He hugs him and cries for a long time.", "joseph_reunites_with_jacob", []],
  ]],
  "GEN.47": ["Jacob meets Pharaoh, and Joseph gives his family a place to live", [
    [1, "Joseph brings five of his brothers to Pharaoh. They tell him that they are shepherds.", "egypt_hall", [["joseph_egypt", 52, 112], ["reuben", 124, 102], ["judah", 184, 104], ["pharaoh_talking", 282, 122, LEFT]]],
    [7, "Then Joseph brings his father to meet Pharaoh, and Jacob blesses him.", "egypt_hall", [["jacob_older_staff", 118, 116], ["joseph_egypt", 52, 112], ["pharaoh_talking", 256, 124, LEFT]]],
    [11, "Joseph gives his family good land to live on, and food for everyone.", "nile_shore", [["joseph_egypt", 84, 114], ["wheat_and_barley", 150, 76, { y: 194, loop: "" }], ["jacob_older_staff", 226, 112, LEFT], ["girl_joyful", 282, 82, LEFT], ["lamb", 330, 50, { y: 194 }]]],
  ]],
  "GEN.48": ["Jacob blesses Joseph’s two sons", [
    [1, "Joseph hears that his father is ill. He goes to see him, and takes his two boys, Manasseh and Ephraim.", "home_room", [["joseph_egypt", 78, 118], ["boy_standing", 152, 88], ["samuel_boy", 202, 84], ["jacob_older_staff", 284, 116, LEFT]]],
    [8, "Jacob hugs and kisses the boys. He never thought he would see Joseph again, and now he sees Joseph’s children too!", "home_room", [["jacob_older_staff", 232, 122, LEFT], ["boy_standing", 176, 88], ["samuel_boy", 128, 84], ["joseph_egypt", 52, 116]]],
    [14, "Jacob puts his right hand on the younger boy, Ephraim. Joseph thinks it is a mistake, but Jacob means to do it. He blesses them both.", "home_room", [["joseph_egypt", 66, 118], ["samuel_boy", 156, 86], ["jacob_older_staff", 218, 122, LEFT], ["boy_standing", 278, 88, LEFT]], { light: 210 }],
  ]],
  "GEN.50": ["Joseph tells his brothers that God turned the wrong they did into good", [
    [1, "Jacob dies, and Joseph cries for him. The family takes him home to be buried, just as he asked.", "hills_dusk", [["joseph_egypt_sad", 122, 118, cries], ["judah", 210, 110, LEFT], ["man_green_sad", 284, 108, LEFT]], { hush: true }],
    [15, "Now the brothers are afraid that Joseph is still angry with them. They ask him to forgive them, and Joseph cries.", "egypt_hall", [["reuben", 62, 104], ["asher", 124, 104], ["judah", 184, 106], ["joseph_egypt_sad", 284, 118, criesLeft]]],
    [19, "Joseph tells them not to be afraid. They meant to hurt him, but God used it for good, to save many lives.", "joseph_reveals_himself", []],
    [22, "Joseph lives to be very old. He says that one day God will take His people back to the land He promised.", "hills_dusk", [["old_man_joyful", 116, 116], ["girl_standing", 192, 86, LEFT], ["boy_standing", 246, 86, LEFT], ["man_green", 306, 108, LEFT]]],
  ]],
  // Exodus to Judges
  "EXO.1": ["Pharaoh is cruel to God’s people, and two brave midwives save the babies", [
    [1, "Jacob’s family grows and grows in Egypt, until there are very many of them.", "nile_shore", [["old_man_joyful", 58, 108], ["young_woman_standing_gold", 126, 106], ["boy_standing", 176, 80], ["girl_standing", 220, 80], ["man_blue", 276, 108, LEFT], ["youth_rust", 328, 92, LEFT]]],
    [8, "A new king does not know about Joseph. He is afraid because God’s people are so many.", "egypt_hall", [["pharaoh_troubled", 232, 124, LEFT], ["elder_red", 118, 112]]],
    [11, "He makes them slaves, and they have to work very hard with clay and bricks.", "wilderness_desert_road", [["stones", 60, 92, { loop: "" }], ["man_blue_sad", 138, 108], ["youth_rust_sad", 206, 96], ["man_green_sad", 278, 108, LEFT], ["stones", 330, 70, { loop: "" }]]],
    [15, "Pharaoh gives a terrible order: the baby boys must not live. But two midwives, Shiphrah and Puah, honor God, and they do not obey him.", "egypt_hall", [["pharaoh_angry", 290, 122, angryLeft], ["young_woman_standing_blue", 92, 112], ["young_woman_standing_gold", 160, 112]]],
    [20, "The babies live! God is good to the midwives and gives them families of their own.", "home_room", [["young_woman_joyful_blue", 116, 114], ["baby_basket", 180, 78, { y: 198, loop: "" }], ["young_woman_joyful_gold", 246, 112, LEFT]]],
  ]],
  "EXO.4": ["God gives Moses signs, and Aaron comes to help him", [
    [1, "Moses is afraid that nobody will believe him. God tells him to throw down his staff, and it becomes a snake!", "wilderness_desert_road", [["moses_staff_raised", 126, 124], ["serpent", 244, 78, { y: 190 }]]],
    [4, "God tells him to pick it up by the tail, and it is a staff again.", "wilderness_desert_road", [["moses_staff_solemn", 180, 124]], { light: 180 }],
    [10, "Moses says he is not good at talking. God says that He will help him, and that his brother Aaron can speak for him.", "desert_dusk", [["moses_kneeling_prayer", 180, 120]], { light: 180 }],
    [27, "Aaron comes to meet Moses in the desert and kisses him. Moses tells him all that God said.", "wilderness_desert_road", [["moses_staff_solemn", 136, 118], ["man_green", 222, 114, LEFT]]],
    [29, "They show the people the signs. The people believe, and they bow down, because God has seen how much they are hurting.", "wilderness_desert_road", [["moses_staff_raised", 88, 118], ["young_man_kneeling_rust", 188, 98, LEFT], ["paul_praying", 256, 100, LEFT], ["old_woman_standing", 322, 104, LEFT]]],
  ]],
  "EXO.18": ["Jethro visits Moses and gives him good advice", [
    [5, "Moses’ father-in-law, Jethro, comes to see him in the desert. He brings Moses’ wife and two sons.", "wilderness_desert_road", [["elder_red", 74, 114], ["young_woman_joyful_gold", 142, 106], ["boy_standing", 192, 82], ["samuel_boy", 230, 76], ["moses_staff_solemn", 294, 118, LEFT]]],
    [9, "Jethro is so glad to hear how God saved His people from Egypt. He says that the LORD is greater than all gods.", "wilderness_desert_road", [["old_man_joyful", 130, 116], ["moses_staff_solemn", 228, 118, LEFT]], { behind: tent(310, 168, 0.8) }],
    [13, "The next day, people stand in line from morning until evening, and Moses helps them all by himself.", "wilderness_desert_road", [["moses_staff_solemn", 66, 118], ["man_blue", 148, 106, LEFT], ["young_woman_standing_rust", 204, 104, LEFT], ["man_green", 262, 106, LEFT], ["elisha", 322, 104, LEFT]]],
    [17, "Jethro says that this is too much for one person. Moses should choose good people to help him.", "desert_dusk", [["elder_red", 126, 118], ["moses_staff_solemn", 228, 118, LEFT]]],
    [24, "Moses listens. Now many leaders help with the small things, and Moses helps with the hard ones.", "wilderness_desert_road", [["moses_staff_solemn", 76, 116], ["man_blue", 160, 108], ["young_woman_standing_gold", 216, 104, LEFT], ["elder_red", 276, 108], ["youth_rust", 328, 92, LEFT]]],
  ]],
  "EXO.24": ["Moses goes up the mountain", [
    [3, "Moses tells the people all that God has said. They answer that they will do everything the LORD says.", "wilderness_desert_road", [["moses_staff_solemn", 96, 118], ["man_green", 200, 108, LEFT], ["young_woman_standing_gold", 260, 106, LEFT], ["boy_standing", 314, 82, LEFT]]],
    [4, "Moses writes down the words of the LORD. Early in the morning he builds an altar at the foot of the mountain.", "desert_road_dawn", [["moses_staff_solemn", 110, 118]], { behind: altar(222, 186, 1) }],
    [9, "Moses, Aaron and seventy elders go partway up the mountain to worship God.", "desert_road_dawn", [["mount_sinai", 262, 180, { y: 172, loop: "" }], ["moses_staff_solemn", 172, 116], ["elder_red", 106, 110], ["man_green", 46, 106]]],
    [15, "Moses goes higher, into the cloud. God’s glory looks like a fire on top of the mountain.", "desert_road_dawn", [["mount_sinai", 226, 186, { y: 172, loop: "" }], ["white_cloud", 226, 82, { y: 62, loop: "", shade: false }], ["moses_staff_solemn", 82, 116]], { light: 226 }],
    [18, "He stays there for forty days and forty nights.", "desert_night", [["mount_sinai", 180, 190, { y: 176, loop: "" }]], { light: 180 }],
  ]],
  "EXO.33": ["Moses asks to see God’s glory", [
    [7, "Moses sets up a tent outside the camp. When he goes in, a tall cloud comes down and stands at the door.", "wilderness_desert_road", [["moses_staff_solemn", 122, 118], ["white_cloud", 262, 80, { loop: "" }]], { behind: tent(262, 172, 1), light: 262 }],
    [11, "The LORD talks with Moses the way a person talks with a friend.", "desert_night", [["moses_kneeling_prayer", 180, 118]], { light: 180 }],
    [12, "Moses asks God to go with them. God promises that He will, and that He will give Moses rest.", "wilderness_desert_road", [["moses_staff_solemn", 180, 122]], { light: 180 }],
    [18, "Moses asks to see God’s glory. God says that nobody can see His face and live.", "desert_road_dawn", [["moses_kneeling_prayer", 180, 116]], { light: 180 }],
    [21, "So God hides him in a gap in the rock, and lets His goodness pass by.", "wilderness_desert_road", [["mount_sinai", 232, 180, { y: 172, shade: false, loop: "" }], ["moses_kneeling_prayer", 100, 112]], { light: 200 }],
  ]],
  "NUM.11": ["Too much to carry alone", [
    [4, "The people are tired of manna. They cry for meat, and remember the fish and melons in Egypt.", "wilderness_desert_road", [["man_green_sad", 92, 110], ["young_woman_crying_rust", 166, 106], ["youth_rust_sad", 232, 94, LEFT], ["man_blue_sad", 300, 108, LEFT]]],
    [11, "Moses is troubled. He tells God that these people are too heavy for him to carry alone.", "desert_dusk", [["moses_kneeling_prayer", 180, 116]], { light: 180 }],
    [16, "God gives him seventy elders to help. The Spirit rests on them too.", "wilderness_desert_road", [["moses_staff_solemn", 90, 118], ["elder_red", 190, 112, LEFT], ["man_green", 254, 108, LEFT], ["man_blue", 314, 104, LEFT]], { light: 240 }],
    [31, "A wind from God brings quail from the sea, and they fall all around the camp.", "quail_evening", []],
  ]],
  "NUM.12": ["Miriam becomes sick, and Moses prays for her", [
    [1, "Miriam and Aaron speak against their brother Moses. They are jealous, because God speaks to him.", "wilderness_desert_road", [["martha_concerned", 76, 114], ["man_green_sad", 148, 112], ["moses_staff_solemn", 270, 118, LEFT]], { behind: tent(330, 160, 0.6) }],
    [4, "God calls the three of them to His tent and comes down in a cloud. He says that Moses is His faithful servant.", "tabernacle_cloud", []],
    [10, "Miriam’s skin turns white and she is sick. Aaron says he is sorry, and Moses cries out to God to heal her.", "wilderness_desert_road", [["martha_concerned", 104, 118, { mood: "pale" }], ["moses_kneeling_prayer", 214, 120], ["man_green_sad", 304, 108, LEFT]]],
    [15, "Miriam stays outside the camp for seven days. Everyone waits for her, and then they travel on together.", "desert_road_dawn", [["moses_staff_solemn", 92, 116], ["young_woman_joyful_gold", 172, 112], ["man_green", 242, 110], ["girl_joyful", 306, 84]]],
  ]],
  "NUM.14": ["The people are afraid, but Joshua and Caleb trust God", [
    [1, "The people hear about the strong enemies in the land. They cry all night, and want to go back to Egypt.", "hills_night", [["young_woman_crying_rust", 64, 110, cries], ["man_blue_sad", 134, 108], ["girl_scared", 192, 84], ["elder_red_sad", 252, 110, LEFT], ["youth_rust_sad", 318, 94, LEFT]]],
    [6, "Joshua and Caleb say that the land is very good, and that the LORD is with them. They tell the people not to be afraid.", "wilderness_desert_road", [["joshua", 128, 118], ["old_man_joyful", 62, 112], ["man_blue_sad", 236, 108, LEFT], ["boy_scared", 300, 84, LEFT]]],
    [13, "The people will not listen. Moses asks God to forgive them, because God’s love is so great.", "desert_dusk", [["moses_kneeling_prayer", 180, 122]], { light: 180 }],
    [20, "God forgives them, but they will live in the desert for forty years. Joshua and Caleb will see the promised land.", "wilderness_desert_road", [["wilderness_tents", 180, 104, { y: 142, shade: false, loop: "" }], ["moses_staff_solemn", 96, 116], ["joshua", 214, 114, LEFT], ["man_green", 288, 112, LEFT]]],
  ]],
  "NUM.17": ["Aaron’s staff blooms", [
    [1, "The people have been grumbling about who should lead. God asks for twelve staffs, one from each tribe, with a name on each.", "wilderness_desert_road", [["moses_staff_solemn", 90, 118], ["elder_red", 190, 114, LEFT], ["man_green", 262, 108, LEFT]]],
    [7, "Moses leaves the staffs in God’s tent overnight.", "desert_night", [["tabernacle_sanctuary", 220, 124, { y: 180, loop: "" }], ["moses_staff_solemn", 90, 114]]],
    [8, "In the morning, Aaron’s staff has buds, flowers and ripe almonds on it!", "wilderness_desert_road", [["moses_staff_solemn", 110, 116], ["elder_red", 208, 116, LEFT], ["wildflowers", 266, 60, { y: 194, loop: "sway" }]]],
    [10, "God says to keep it as a sign, so that the people will stop grumbling.", "wilderness_desert_road", [["moses_staff_solemn", 86, 114], ["man_green", 186, 108, LEFT], ["young_woman_standing_gold", 250, 106, LEFT], ["boy_standing", 306, 82, LEFT]]],
  ]],
  "NUM.20": ["Water from the rock", [
    [1, "Miriam, Moses’ sister, dies in the desert and is buried there.", "desert_dusk", [["moses_staff_solemn", 124, 116], ["elder_red_sad", 226, 112, LEFT]], { hush: true }],
    [2, "There is no water, and the people quarrel with Moses and Aaron.", "wilderness_desert_road", [["moses_staff_solemn", 74, 116], ["elder_red_sad", 138, 110], ["man_blue_angry", 238, 110, angryLeft], ["man_green_sad", 306, 108, LEFT]]],
    [7, "God tells Moses to take the staff and speak to the rock, and water will come out.", "desert_road_dawn", [["moses_kneeling_prayer", 126, 114], ["stones", 254, 120, { loop: "" }]], { light: 126 }],
    [10, "Moses is angry, and he hits the rock two times. Water pours out, and everyone drinks.", "moses_water_from_rock", []],
    [12, "Moses did not trust God enough to do it God’s way. God says that he will not lead the people into the new land.", "desert_dusk", [["moses_staff_solemn", 180, 120]], { hush: true }],
    [28, "On a mountain, Moses gives Aaron’s priest clothes to Aaron’s son Eleazar. Aaron dies there, and everyone is sad.", "desert_dusk", [["moses_staff_solemn", 124, 116], ["young_man_troubled_blue", 230, 110, LEFT]], { hush: true }],
  ]],
  "JOS.1": ["God tells Joshua to be strong and brave", [
    [1, "Moses has died. Now God chooses Joshua to lead the people into the land He promised them.", "hills_dusk", [["joshua", 180, 122]], { light: 180 }],
    [6, "God tells Joshua to be strong and brave, and to think about His words day and night. God will be with him everywhere he goes.", "desert_road_dawn", [["joshua_armored_prayer", 180, 126]], { light: 180 }],
    [10, "Joshua tells the people to get their food ready. In three days they will cross the Jordan River.", "wilderness_desert_road", [["wilderness_tents", 180, 104, { y: 142, shade: false, loop: "" }], ["joshua", 100, 118], ["servant_female_basket", 208, 106, LEFT], ["man_blue", 276, 108, LEFT], ["boy_standing", 326, 82, LEFT]]],
    [16, "The people say they will follow Joshua, just as they followed Moses.", "wilderness_desert_road", [["joshua", 78, 116], ["young_man_joyful_rust", 172, 108, LEFT], ["old_man_joyful", 238, 108, LEFT], ["young_woman_joyful_gold", 304, 106, LEFT]]],
  ]],
  "JOS.2": ["Rahab hides two men from Israel", [
    [1, "Joshua sends two men to look over the city of Jericho. They stay at the house of a woman named Rahab.", "ancient_fortress_gate", [["man_blue", 96, 108], ["man_green", 160, 110], ["young_woman_standing_rust", 268, 112, LEFT]]],
    [3, "The king wants to catch them! Rahab hides the men under stalks of flax on her roof.", "rahab_two_spies_roof", []],
    [8, "Rahab has heard what the LORD has done, and she believes in Him. She asks the men to keep her family safe, and they promise.", "home_night", [["young_woman_standing_rust", 196, 118, LEFT], ["man_blue", 78, 108], ["man_green", 280, 110, LEFT]]],
    [15, "Her house is part of the city wall. She lets the men down by a rope through the window, and they get away.", "hills_night", [["man_blue", 220, 108], ["man_green", 286, 110]], { behind: cityWall(70, 192, 150, 130) }],
    [18, "Rahab ties a red cord in her window, so that they will know her house when they come back.", "home_room", [["young_woman_standing_rust", 176, 120, LEFT], ["old_woman_standing", 262, 106, LEFT]], { behind: RED_CORD }],
  ]],
  "JOS.4": ["Twelve stones help the people remember what God did", [
    [1, "All the people have crossed the Jordan River. God tells Joshua to choose twelve men, one from each tribe.", "nile_shore", [["joshua", 86, 118], ["man_blue", 184, 106, LEFT], ["man_green", 244, 108, LEFT], ["elisha", 308, 106, LEFT]]],
    [8, "Each man carries a big stone from the middle of the river.", "nile_shore", [["man_blue", 90, 110], ["stones", 144, 66, { loop: "" }], ["young_man_standing", 206, 110], ["stones", 262, 60, { loop: "" }], ["youth_rust", 312, 96]]],
    [18, "The priests carry the ark out of the river, and the water comes rushing back.", "nile_bank", [["ark_of_covenant_gold", 180, 110, { y: 186, loop: "" }], ["elder_red", 82, 112], ["man_green", 278, 110]]],
    [20, "Joshua sets up the twelve stones. One day children will ask about them, and hear how God dried up the river.", "nile_shore", [["stones", 156, 104, { loop: "" }], ["stones", 214, 86, { loop: "" }], ["joshua", 72, 114], ["boy_standing", 276, 86, LEFT], ["girl_standing", 324, 84, LEFT]]],
  ]],
  "JOS.5": ["Joshua meets the commander", [
    [10, "In the new land, God’s people keep the Passover. They remember how He brought them out of Egypt.", "hills_dusk", [["joshua", 96, 116], ["man_green", 200, 108, LEFT], ["young_woman_standing_gold", 260, 106, LEFT], ["boy_standing", 312, 82, LEFT]]],
    [11, "The next day they eat food that grew there. The manna stops, because they do not need it now.", "green_pasture", [["wheat_and_barley", 60, 90, { y: 194, loop: "sway" }], ["man_blue", 144, 110], ["flatbread_plate", 202, 46, { loop: "" }], ["young_woman_joyful_gold", 262, 108, LEFT]]],
    [13, "Near Jericho, Joshua sees a man with a sword in his hand. Joshua asks whose side he is on.", "wilderness_desert_road", [["joshua_armored_neutral", 118, 118], ["soldier_standing", 242, 126, LEFT]]],
    [14, "He is the commander of the LORD’s army. Joshua bows down and takes off his sandals, for the place is holy.", "wilderness_desert_road", [["joshua_armored_prayer", 122, 118], ["soldier_standing", 242, 126, LEFT]], { light: 242 }],
  ]],
  "JOS.7": ["Achan hides what he took", [
    [1, "God said not to take anything from Jericho for themselves. But a man named Achan does.", "desert_night", [["man_blue_sad", 126, 112]], { behind: tent(250, 172, 1) }],
    [4, "Israel loses its next battle, at a town called Ai. The people are very afraid.", "desert_dusk", [["soldier_standing", 90, 110], ["man_green_sad", 180, 108], ["youth_rust_sad", 256, 96, LEFT]], { hush: true }],
    [6, "Joshua falls down and prays. God tells him that somebody has stolen and lied.", "desert_dusk", [["joshua_armored_prayer", 180, 116]], { light: 180 }],
    [19, "Joshua asks Achan to tell the truth. He says that he hid a robe, silver and gold under his tent.", "desert_dusk", [["joshua_sad", 112, 116], ["man_blue_sad", 214, 108, LEFT]], { hush: true, behind: tent(306, 172, 0.8) }],
    [24, "Achan is punished for the wrong he did. It is a very sad day.", "desert_dusk", [["stones", 180, 120, { loop: "" }]], { hush: true, dark: 0.15 }],
  ]],
  "JOS.9": ["A trick with old bread", [
    [3, "The people of Gibeon are afraid of Israel. They put on old, patched clothes and pack dry, moldy bread.", "flat_roof_home", [["man_green", 166, 110], ["flatbread_plate", 222, 44, { loop: "" }], ["donkey", 300, 86, { y: 190 }]]],
    [6, "They tell Joshua that they came from far away, and they ask for peace.", "wilderness_desert_road", [["joshua", 92, 118], ["flatbread_plate", 164, 44, { loop: "" }], ["man_green", 226, 108, LEFT], ["donkey", 304, 88]]],
    [14, "Israel’s leaders do not ask the LORD about it. Joshua makes a promise of peace.", "wilderness_desert_road", [["joshua", 120, 118], ["man_green", 222, 110, LEFT], ["elder_red", 296, 108, LEFT]]],
    [16, "Three days later they find out that these men live close by!", "wilderness_desert_road", [["joshua_sad", 122, 118], ["man_blue_angry", 224, 110, angryLeft], ["youth_rust", 294, 96, LEFT]]],
    [19, "But they keep the promise. The people of Gibeon are safe, and they cut wood and carry water for God’s altar.", "hill_country_olive_fig_trees", [["man_green", 118, 112], ["servant_male_jug", 192, 106], ["youth_rust", 268, 96, LEFT]]],
  ]],
  "JOS.10": ["The sun stands still", [
    [5, "Five kings come to fight Gibeon. The people there send for Joshua to help.", "ancient_fortress_gate", [["youth_rust_sad", 124, 98], ["joshua_armored_neutral", 232, 118, LEFT]]],
    [8, "God tells Joshua not to be afraid. Joshua and his men march all night.", "hills_night", [["soldier_standing", 88, 112], ["joshua_armored_battle_ready", 180, 120], ["soldier_standing", 268, 112]]],
    [11, "God sends great hailstones down on their enemies.", "ancient_battle_armies_distance", [], { dark: 0.25 }],
    [12, "Joshua prays in front of all the people, and the sun stands still in the sky.", "hill_country_olive_fig_trees", [["sun", 212, 74, { y: 78, shade: false, loop: "glow" }], ["joshua_armored_battle_ready", 128, 122], ["man_green", 236, 104, LEFT], ["youth_rust", 292, 92, LEFT]]],
    [14, "There has never been a day like it. The LORD fights for His people.", "hills_dusk", [["joshua_armored_prayer", 180, 118]], { light: 180 }],
  ]],
  "JOS.14": ["Caleb asks for his hill country", [
    [6, "Caleb comes to see Joshua. Long ago, they were two of the twelve men who went to look at the land.", "wilderness_desert_road", [["joshua", 112, 118], ["old_man_joyful", 222, 114, LEFT]]],
    [7, "Back then the others were afraid. Caleb trusted God with his whole heart.", "spies_giant_grapes", []],
    [10, "Now Caleb is eighty-five years old, and he is as strong as he was then!", "hill_country_olive_fig_trees", [["old_man_joyful", 180, 122]]],
    [12, "He asks for the hill country God promised him. Joshua blesses him and gives him the land of Hebron.", "hill_country_olive_fig_trees", [["joshua", 124, 118], ["old_man_joyful", 228, 116, LEFT]], { light: 180 }],
  ]],
  "JOS.24": ["Joshua asks the people to choose whom they will serve", [
    [1, "Joshua is old. He calls all the people together at Shechem.", "hill_country_olive_fig_trees", [["old_man_joyful", 104, 120], ["man_blue", 206, 108, LEFT], ["young_woman_standing_gold", 262, 106, LEFT], ["youth_rust", 318, 94, LEFT]]],
    [2, "He reminds them of all God has done: He led Abraham, He brought them out of Egypt, and He gave them this land.", "hills_dusk", [["old_man_joyful", 116, 120], ["girl_standing", 200, 86, LEFT], ["boy_standing", 250, 86, LEFT], ["man_green", 310, 110, LEFT]]],
    [14, "Joshua says to choose today whom they will serve. He and his family will serve the LORD.", "hill_country_olive_fig_trees", [["old_man_joyful", 172, 120], ["old_woman_standing", 234, 108, LEFT], ["man_blue", 60, 106], ["youth_rust", 312, 96, LEFT]]],
    [16, "The people say that they will serve the LORD too. Joshua sets up a big stone under a tree to help them remember.", "hill_country_olive_fig_trees", [["stones", 188, 112, { loop: "" }], ["old_man_joyful", 92, 116], ["young_man_joyful_rust", 278, 110, LEFT], ["girl_joyful", 330, 82, LEFT]]],
  ]],
  "JDG.4": ["Deborah tells Barak that God will help His people", [
    [1, "A cruel king has hurt God’s people for twenty years. His army has nine hundred iron chariots. The people cry out to God.", "desert_dusk", [["soldier_standing", 62, 116], ["chariot", 150, 104, { loop: "" }], ["man_blue_sad", 254, 106, LEFT], ["girl_scared", 316, 84, LEFT]]],
    [4, "Deborah is a prophet and a judge. She sits under a palm tree, and people come to her for help.", "deborah_under_palm", []],
    [6, "She tells Barak that God wants him to lead the army. Barak will only go if she goes too, and Deborah says she will.", "hill_country_olive_fig_trees", [["deborah", 122, 120], ["joshua_armored_neutral", 240, 118, LEFT]]],
    [14, "The LORD goes ahead of them. The enemy army falls into confusion, and God’s people are free.", "hill_country_olive_fig_trees", [["joshua_armored_battle_ready", 120, 122], ["young_man_joyful_rust", 212, 108], ["man_green", 282, 108]], { light: 160 }],
  ]],
  "JDG.6": ["An angel visits Gideon, and God shows him signs", [
    [1, "Enemies keep taking the people’s food and animals. They hide in caves, and they cry out to God for help.", "desert_dusk", [["man_green_sad", 92, 110], ["girl_scared", 156, 84], ["ruth_sad", 226, 108, LEFT], ["youth_rust_sad", 304, 94, LEFT]]],
    [11, "Gideon is hiding while he beats out the wheat. An angel tells him that the LORD is with him, and that he is a mighty man.", "hill_country_olive_fig_trees", [["joshua", 122, 116, { becomes: "joshua_sad" }], ["wheat_and_barley", 62, 66, { y: 194, loop: "" }], ["angel_standing", 246, 126, LEFT]]],
    [17, "Gideon brings food and puts it on a rock. The angel touches it with his staff, and fire comes up from the rock!", "hill_country_olive_fig_trees", [["joshua_sad", 78, 114], ["stones", 184, 94, { y: 192, loop: "" }], ["campfire", 184, 60, { y: 160, shade: false, loop: "flicker" }], ["angel_standing", 288, 126, LEFT]], { light: 210 }],
    [25, "That night Gideon breaks down his town’s altar to a false god, and he builds an altar to the LORD.", "hills_night", [["joshua", 104, 116], ["youth_rust", 292, 94, LEFT]], { behind: altar(200, 186, 1) }],
    [36, "Gideon asks God for a sign. He leaves wool on the ground. One morning it is wet and the ground is dry. The next, the wool is dry and the ground is wet!", "desert_road_dawn", [["joshua", 112, 118]], { front: WOOL }],
  ]],
  "JDG.8": ["Gideon will not be king", [
    [4, "Gideon and his three hundred men are very tired, but they keep going.", "desert_dusk", [["joshua", 176, 116], ["man_green", 100, 108], ["youth_rust", 248, 96]]],
    [5, "They ask two towns for bread, and the towns will not help them.", "ancient_fortress_gate", [["joshua_sad", 110, 116], ["elder_red", 216, 112, LEFT], ["levi", 286, 108, LEFT]]],
    [22, "After Gideon wins, the people ask him to rule over them.", "hill_country_olive_fig_trees", [["joshua", 104, 118], ["man_green", 208, 110, LEFT], ["young_man_joyful_rust", 276, 108, LEFT]]],
    [23, "Gideon says no. The LORD will rule over them.", "hill_country_olive_fig_trees", [["joshua", 180, 122]], { light: 180 }],
    [24, "He makes something out of their gold, and the people start to worship it. That was wrong, and it hurt Gideon’s family.", "hills_dusk", [["man_blue_sad", 128, 110], ["joshua_sad", 226, 114, LEFT]], { hush: true }],
  ]],
  // Ruth
  "RUT.1": ["Ruth will not leave Naomi, and they go to Bethlehem together", [
    [1, "There is no food in Bethlehem. Naomi moves to Moab with her husband and their two sons.", "wilderness_desert_road", [["naomi", 112, 118], ["man_green", 196, 114], ["young_man_standing", 262, 106], ["youth_rust", 318, 94]]],
    [3, "Naomi’s husband dies, and later her sons die too. Naomi is left with her sons’ wives, Orpah and Ruth.", "hills_dusk", [["leah_sad", 74, 114], ["naomi_sad", 180, 120, cries], ["ruth_sad", 288, 114, LEFT]], { hush: true }],
    [8, "Naomi tells them to go home to their families. They all cry. Orpah kisses her and goes.", "desert_dusk", [["leah_sad", 62, 110, cries], ["naomi_sad", 178, 118, cries], ["ruth_sad", 284, 114, criesLeft]]],
    [16, "Ruth will not leave. She says that she will go where Naomi goes, and that Naomi’s God will be her God.", "desert_dusk", [["naomi_sad", 126, 122], ["ruth", 232, 120, LEFT]]],
    [19, "The two of them come to Bethlehem together, just when the barley harvest is beginning.", "hill_country_olive_fig_trees", [["wheat_and_barley", 44, 96, { y: 190, loop: "sway" }], ["naomi", 146, 118], ["ruth", 246, 120], ["wheat_and_barley", 330, 90, { y: 188, loop: "sway" }]]],
  ]],
  "RUT.2": ["Ruth gathers grain, and Boaz is kind to her", [
    [1, "Ruth goes out to pick up the grain that the workers leave behind, so that she and Naomi can eat.", "green_pasture", [["wheat_and_barley", 54, 100, { y: 190, loop: "sway" }], ["ruth", 156, 120], ["servant_female_basket", 262, 102, { y: 178 }], ["wheat_and_barley", 330, 96, { y: 188, loop: "sway" }]]],
    [5, "The field belongs to Boaz. He asks who she is, and hears how good she has been to Naomi.", "green_pasture", [["man_green", 134, 116], ["youth_rust", 214, 98, LEFT], ["ruth", 312, 102], ["wheat_and_barley", 52, 96, { y: 190, loop: "sway" }]]],
    [8, "Boaz tells Ruth to stay in his field, where she will be safe. He says she may drink from his water jars.", "green_pasture", [["man_green", 238, 118, LEFT], ["ruth", 112, 120], ["water_pitcher", 178, 50, { y: 192, loop: "" }], ["wheat_and_barley", 330, 96, { y: 190, loop: "sway" }]]],
    [14, "At lunchtime he shares his bread with her. He tells his workers to leave extra grain for her to find.", "green_pasture", [["ruth", 92, 116], ["flatbread_plate", 182, 46, { y: 190, loop: "" }], ["man_green", 270, 116, LEFT]], { behind: CLOTH }],
    [17, "Ruth brings a big load of barley home. Naomi is so glad! Boaz is a relative who can help them.", "home_room", [["ruth", 112, 120], ["wheat_and_barley", 182, 72, { y: 196, loop: "" }], ["naomi", 256, 122, LEFT]]],
  ]],
  "RUT.3": ["Ruth asks Boaz to take care of her family", [
    [1, "Naomi wants Ruth to have a home of her own. She tells Ruth to go and see Boaz.", "home_room", [["naomi", 126, 122], ["ruth", 238, 120, LEFT]]],
    [6, "Boaz is sleeping beside his pile of grain. In the middle of the night he wakes up, and Ruth is there!", "hills_night", [["wheat_and_barley", 60, 104, { y: 192, loop: "" }], ["man_green", 148, 114], ["ruth", 262, 118, LEFT]]],
    [9, "Ruth asks him to take care of her, as a close relative should. Boaz tells her not to be afraid. He will do all that he can.", "hills_night", [["man_green", 126, 118], ["ruth", 236, 122, LEFT]], { light: 180 }],
    [15, "Early in the morning, he sends her home with barley for Naomi.", "desert_road_dawn", [["ruth", 122, 120], ["wheat_and_barley", 188, 66, { y: 196, loop: "" }], ["naomi", 262, 118, LEFT]]],
  ]],
  "RUT.4": ["Ruth and Boaz have a baby, and Naomi holds him", [
    [1, "Boaz goes to the town gate and talks with the elders. He promises to care for Ruth and for Naomi’s family.", "ancient_fortress_gate", [["man_green", 110, 118], ["elder_red", 212, 112, LEFT], ["old_man_joyful", 274, 108, LEFT], ["man_blue", 328, 106, LEFT]]],
    [13, "Boaz and Ruth are married, and the LORD gives them a baby boy.", "home_room", [["man_green", 262, 118, LEFT], ["ruth", 122, 122], ["baby_basket", 194, 72, { y: 198, loop: "" }]]],
    [16, "Naomi holds the baby close and takes care of him. She was so sad, and now her neighbors are glad with her.", "home_room", [["sarah_infant_isaac", 170, 122], ["young_woman_joyful_blue", 74, 108], ["young_woman_joyful_gold", 268, 108, LEFT]]],
    [17, "They name him Obed. When he grows up, he will be the grandfather of King David.", "hills_dusk", [["ruth", 104, 114], ["baby_basket", 178, 74, { y: 198, loop: "" }], ["man_green", 252, 116, LEFT]], { light: 178 }],
  ]],
  // David and the kings
  "1SA.2": ["Hannah thanks God, and brings Samuel a little robe each year", [
    [1, "Hannah prays and thanks God. He heard her, and she is full of joy.", "ancient_temple_interior", [["hannah", 180, 124]], { light: 180 }],
    [11, "Young Samuel stays with Eli the priest and serves the LORD.", "ancient_temple_interior", [["elder_red", 124, 118], ["samuel_boy", 220, 98, LEFT]]],
    [18, "Every year his mother makes him a little robe and brings it to him.", "ancient_temple_interior", [["hannah", 112, 118], ["samuel_boy", 214, 98, LEFT], ["elder_red", 300, 112, LEFT]]],
    [21, "God gives Hannah three more sons and two daughters. Samuel grows up, and God and people are pleased with him.", "hills_dusk", [["hannah", 104, 118], ["boy_standing", 188, 84], ["girl_joyful", 236, 82], ["samuel_boy", 294, 98, LEFT]]],
  ]],
  "1SA.4": ["The ark is taken", [
    [1, "Israel loses a battle with the Philistines. The leaders decide to bring the ark of God to the camp.", "desert_dusk", [["elder_red_sad", 110, 114], ["man_green_sad", 184, 108], ["soldier_standing", 270, 112, LEFT]]],
    [5, "When the ark comes, everyone shouts so loudly that the ground shakes.", "wilderness_desert_road", [["ark_of_covenant_gold", 180, 110, { y: 184, loop: "" }], ["young_man_joyful_rust", 72, 110], ["old_man_joyful", 292, 108, LEFT]]],
    [10, "But Israel loses again, and the Philistines take the ark away.", "ancient_battle_empty_aftermath", [["man_green_sad", 128, 110], ["youth_rust_sad", 226, 96, LEFT]], { hush: true }],
    [13, "Old Eli waits by the road, worried about the ark. A man runs up and tells him the terrible news.", "ancient_fortress_gate", [["elder_red_sad", 122, 116], ["youth_rust_sad", 228, 98, LEFT]], { hush: true }],
    [18, "When Eli hears that the ark is gone, he falls back and dies. He had led Israel for forty years.", "desert_dusk", [["man_blue_sad", 124, 108], ["young_woman_crying_rust", 226, 108, criesLeft]], { hush: true }],
  ]],
  "1SA.5": ["The idol falls down", [
    [1, "The Philistines take the ark of God to the temple of their idol, Dagon.", "stone_hall", [["soldier_standing", 70, 112], ["ark_of_covenant_gold", 180, 112, { y: 186, loop: "" }], ["man_blue", 296, 108, LEFT]]],
    [3, "In the morning, the idol has fallen on its face in front of the ark. They set it up again.", "stone_hall", [["ark_of_covenant_gold", 130, 116, { y: 188, loop: "" }], ["stones", 252, 92, { loop: "" }]]],
    [4, "The next morning it has fallen again, and this time it is broken!", "stone_hall", [["ark_of_covenant_gold", 124, 116, { y: 188, loop: "" }], ["stones", 222, 80, { loop: "" }], ["man_blue_sad", 304, 108, LEFT]], { light: 124 }],
    [6, "The people there get sick, and they are afraid. They send the ark from city to city.", "ancient_city_street", [["man_blue_sad", 100, 110, { mood: "pale" }], ["old_woman_grieving", 184, 104], ["man_green_sad", 270, 108, { flip: true, mood: "pale" }]]],
    [11, "At last they say to send the ark of God back to its own place.", "ancient_fortress_gate", [["elder_red", 112, 114], ["man_blue_sad", 206, 110, LEFT], ["levi", 276, 110, LEFT]]],
  ]],
  "1SA.6": ["The ark comes home", [
    [1, "The ark has been with the Philistines for seven months. They ask how to send it back.", "stone_hall", [["elder_red", 104, 114], ["levi", 176, 110], ["man_blue", 262, 108, LEFT]]],
    [7, "They put it on a new cart, with gifts of gold. Two mother cows will pull it, with nobody to lead them.", "ancient_fortress_gate", [["ark_of_covenant_gold", 104, 92, { y: 178, loop: "" }], ["cow", 192, 92, { y: 184 }], ["cow", 242, 96, { y: 194 }]]],
    [12, "The cows go straight down the road to Israel. They do not turn to the right or to the left.", "wilderness_desert_road", [["ark_of_covenant_gold", 116, 92, { y: 178, loop: "" }], ["cow", 204, 92, { y: 184 }], ["cow", 254, 96, { y: 194 }]]],
    [13, "People working in the wheat field look up and see the ark. They are full of joy!", "green_pasture", [["ark_of_covenant_gold", 180, 96, { y: 180, loop: "" }], ["wheat_and_barley", 36, 80, { y: 194, loop: "sway" }], ["young_man_joyful_rust", 98, 108], ["young_woman_joyful_gold", 264, 106, LEFT], ["old_man_joyful", 324, 104, LEFT]]],
  ]],
  "1SA.7": ["A stone to say God helped us", [
    [3, "Samuel tells the people to put away their false gods and serve only the LORD, and they do.", "ancient_city_street", [["elder_red", 102, 118], ["man_green", 206, 108, LEFT], ["young_woman_standing_gold", 268, 106, LEFT], ["youth_rust", 322, 92, LEFT]]],
    [5, "They come together and say that they have done wrong. Samuel prays for them.", "hills_dusk", [["elder_red", 180, 120], ["young_man_kneeling_rust", 86, 98], ["paul_praying", 276, 100, LEFT]], { light: 180 }],
    [7, "The Philistines come to fight. God sends such loud thunder that they are confused, and they run away.", "hills_dusk", [["man_blue_sad", 118, 108], ["soldier_standing", 226, 110], ["soldier_standing", 290, 110]], { dark: 0.45 }],
    [12, "Samuel sets up a big stone and names it Ebenezer, to remember that God helped them.", "hill_country_olive_fig_trees", [["stones", 196, 124, { loop: "" }], ["elder_red", 102, 118], ["youth_rust", 288, 100, LEFT]]],
  ]],
  "1SA.8": ["The people ask for a king", [
    [1, "Samuel is old, and his sons are not honest like him.", "ancient_city_street", [["elder_red_sad", 124, 118], ["levi", 224, 110, LEFT], ["asher", 294, 108, LEFT]]],
    [4, "The elders ask for a king, so that they can be like all the other nations.", "ancient_city_street", [["elder_red_sad", 96, 118], ["man_green", 196, 106, LEFT], ["man_blue", 250, 106, LEFT], ["young_woman_standing_rust", 318, 110, LEFT]]],
    [6, "Samuel is troubled, and he prays. God says that it is not Samuel they are turning away from, but God.", "hills_dusk", [["elder_red_sad", 180, 122]], { light: 180 }],
    [10, "Samuel warns them. A king will take their sons, their fields and their animals.", "ancient_city_street", [["elder_red", 112, 118], ["man_green_sad", 216, 108, LEFT], ["man_blue", 286, 106, LEFT]]],
    [19, "But the people will not listen. God tells Samuel to give them a king.", "ancient_city_street", [["elder_red_sad", 98, 118], ["man_blue_angry", 200, 108, LEFT], ["levi", 264, 108, LEFT], ["youth_rust", 320, 92, LEFT]]],
  ]],
  "1SA.9": ["Saul looks for lost donkeys and meets Samuel", [
    [1, "A man named Saul is tall and handsome. His father’s donkeys are lost, so he goes with a servant to find them.", "wilderness_desert_road", [["young_man_standing_blue", 144, 124], ["youth_rust", 72, 94], ["stones", 286, 76, { loop: "" }]]],
    [5, "They look and look, but they cannot find them. The servant says that a man of God lives in the next town, and he can help.", "hill_country_olive_fig_trees", [["youth_rust", 118, 98], ["young_man_standing_blue", 214, 122, LEFT]]],
    [15, "God has told Samuel that this is the man who will lead His people.", "ancient_fortress_gate", [["elder_red", 104, 118], ["young_man_standing_blue", 212, 122, LEFT], ["youth_rust", 280, 94, LEFT]]],
    [19, "Samuel says that the donkeys have been found. Then he gives Saul the best seat at a big meal.", "home_room", [["elder_red", 76, 112], ["young_man_standing_blue", 160, 116], ["man_blue", 238, 106, LEFT], ["youth_rust", 300, 92, LEFT]], { front: table(180, 198, 230) }],
  ]],
  "1SA.10": ["Saul becomes the first king of Israel", [
    [1, "Samuel pours oil on Saul’s head. God has chosen him to lead His people.", "hills_dusk", [["elder_red", 128, 118], ["young_man_kneeling_rust", 226, 114, LEFT]], { light: 226 }],
    [9, "God changes Saul’s heart. The Spirit of God comes on him, and he speaks God’s words with the prophets.", "hill_country_olive_fig_trees", [["young_man_joyful_rust", 176, 118], ["harp", 246, 56, { y: 192, loop: "" }], ["man_green", 300, 108, LEFT], ["elisha", 66, 108]]],
    [17, "Samuel calls the people together to show them their king. But where is Saul? He is hiding among the baggage!", "wilderness_desert_road", [["elder_red", 62, 114], ["man_blue", 140, 106, LEFT], ["young_man_standing_blue", 276, 108], ["vegetable_basket", 246, 66, { y: 196, loop: "" }], ["servant_male_jug", 204, 98]], { behind: tent(318, 170, 0.8) }],
    [23, "Saul stands up, taller than everyone else. The people shout for their king!", "ancient_city_street", [["young_man_standing_blue", 180, 134], ["old_man_joyful", 96, 104], ["young_woman_joyful_gold", 264, 104, LEFT], ["girl_joyful", 322, 82, LEFT]]],
  ]],
  "1SA.12": ["Samuel says goodbye", [
    [1, "Samuel is old, with gray hair. He asks if he ever cheated anyone, and the people say no.", "hill_country_olive_fig_trees", [["elder_red", 104, 120], ["man_blue", 210, 108, LEFT], ["young_woman_standing_gold", 272, 108, LEFT], ["youth_rust", 324, 92, LEFT]]],
    [6, "He tells them all that God has done, ever since He brought their families out of Egypt.", "hill_country_olive_fig_trees", [["elder_red", 180, 122]]],
    [17, "It is time for the wheat harvest, when it does not rain. Samuel prays, and God sends thunder and rain!", "green_pasture", [["elder_red", 150, 118], ["wheat_and_barley", 268, 88, { y: 194, loop: "" }]], { dark: 0.3, wet: true }],
    [20, "Samuel tells the people not to be afraid. They should serve God with all their heart, and he will never stop praying for them.", "hills_dusk", [["elder_red", 120, 120], ["man_blue", 220, 108, LEFT], ["young_woman_standing_gold", 284, 106, LEFT]], { light: 120 }],
  ]],
  "1SA.13": ["Saul does not wait", [
    [5, "A huge Philistine army comes. The people of Israel are so afraid that they hide in caves and behind rocks.", "desert_dusk", [["stones", 238, 124, { loop: "" }], ["man_green_sad", 142, 106], ["youth_rust_sad", 80, 94]]],
    [8, "Samuel told Saul to wait for him. Saul waits seven days, and his men begin to leave.", "hills_dusk", [["saul_sad", 120, 120], ["soldier_standing", 236, 110], ["soldier_standing", 304, 106]]],
    [9, "Saul will not wait any longer. He makes the offering himself, and that was not his job.", "hills_dusk", [["saul_talking", 110, 120]], { behind: altar(228, 184, 1) }],
    [10, "Just then Samuel comes. He says that Saul did not do what the LORD told him.", "hills_dusk", [["elder_red_sad", 92, 116], ["saul_sad", 284, 118, LEFT]], { behind: altar(192, 184, 0.9) }],
    [14, "God will look for another king, a man after His own heart.", "hills_dusk", [["elder_red", 180, 120]], { light: 180 }],
  ]],
  "1SA.14": ["Jonathan trusts God", [
    [1, "Saul’s son Jonathan and his young helper go to look at the enemy. They do not tell his father.", "wilderness_desert_road", [["young_man_standing_blue", 130, 114], ["youth_rust", 204, 98, LEFT]]],
    [6, "Jonathan says that God can save by many or by few. His helper says that he is with him.", "wilderness_desert_road", [["young_man_standing_blue", 126, 116], ["youth_rust", 218, 98, LEFT]], { light: 170 }],
    [13, "They climb up the cliff on their hands and feet. God makes the ground shake, and the whole enemy army panics!", "desert_road_dawn", [["soldier_standing", 258, 104, { flip: true }], ["soldier_standing", 310, 100], ["young_man_standing_blue", 124, 114], ["youth_rust", 62, 96]]],
    [27, "Jonathan is hungry and eats some honey. He did not know that his father had said nobody may eat that day.", "hill_country_olive_fig_trees", [["young_man_standing_blue", 150, 118], ["soldier_standing", 250, 110, LEFT]]],
    [45, "Saul wants to punish him, but the people speak up. God used Jonathan to help them, so they save his life.", "hills_dusk", [["saul_angry", 88, 120], ["young_man_troubled_blue", 184, 112, LEFT], ["man_green", 260, 108, LEFT], ["man_blue", 318, 106, LEFT]]],
  ]],
  "1SA.15": ["Saul does not listen", [
    [1, "God gives King Saul a job to do. Samuel tells him to do all of it.", "stone_hall", [["elder_red", 122, 118], ["saul_talking", 236, 122, LEFT]]],
    [9, "Saul does only part of it. He keeps the best sheep and cows for himself and his men.", "green_pasture", [["saul_talking", 110, 120], ["cow", 220, 88, { y: 182 }], ["lamb", 296, 58, { y: 192 }]]],
    [13, "Saul says that he did it all. Samuel asks why he hears sheep and cows!", "hills_dusk", [["elder_red_sad", 118, 118], ["saul_talking", 232, 122, LEFT], ["lamb", 314, 58, { y: 186 }]]],
    [22, "Samuel says that listening to God is better than any gift. Saul will not always be king.", "hills_dusk", [["elder_red_sad", 122, 118], ["saul_sad", 236, 120, LEFT]]],
    [35, "Samuel goes home. He is very sad about Saul.", "hills_dusk", [["elder_red_sad", 180, 122, cries]], { hush: true }],
  ]],
  "1SA.18": ["Jonathan is David’s friend, and King Saul grows jealous", [
    [1, "Jonathan loves David as much as he loves himself. He gives David his own robe, his sword, his bow and his belt.", "david_jonathan_friendship", []],
    [6, "David wins his battles, and the women come out singing and dancing. They praise David even more than King Saul.", "ancient_fortress_gate", [["young_woman_joyful_blue", 74, 108], ["young_woman_joyful_gold", 140, 106], ["girl_joyful", 194, 84], ["david", 274, 114, LEFT]]],
    [8, "Saul is angry and jealous. From then on he watches David closely.", "stone_hall", [["saul_angry", 116, 122, { mood: "blush" }], ["david", 250, 108, LEFT]]],
    [10, "One day, while David is playing the harp, Saul throws a spear at him. David gets out of the way, two times!", "stone_hall", [["saul_sad_on_throne", 96, 122], ["david", 274, 112, { flip: true, becomes: "david_sad" }]]],
    [28, "Saul is afraid of David, because he can see that the LORD is with him.", "hills_dusk", [["david", 180, 122]], { light: 180 }],
  ]],
  "1SA.19": ["Michal helps David escape", [
    [1, "Saul wants to kill David. Jonathan tells his father that David has done only good, and Saul promises not to hurt him.", "stone_hall", [["saul_talking", 112, 122], ["young_man_standing_blue", 232, 114, LEFT]]],
    [9, "But one night Saul throws his spear at David again. David gets out of the way and runs.", "palace_night", [["saul_angry", 102, 120, angry], ["david_sad", 268, 108]]],
    [11, "David’s wife, Michal, tells him to go right away. She lets him down through a window, and he gets away.", "home_night", [["young_woman_standing_rust", 156, 118], ["david", 92, 104]]],
    [13, "She puts a statue in his bed, with goat hair on its head and a cover over it. Saul’s men think that it is David!", "home_night", [["young_woman_standing_rust", 126, 116], ["soldier_standing", 238, 114, LEFT]]],
    [18, "David runs to Samuel and tells him everything.", "hill_country_olive_fig_trees", [["elder_red", 118, 118], ["david", 226, 112, LEFT]]],
  ]],
  "1SA.20": ["Jonathan warns his friend David with a secret sign", [
    [1, "David asks Jonathan why King Saul wants to hurt him. Jonathan promises to help.", "hills_dusk", [["david", 126, 114], ["young_man_standing_blue", 224, 116, LEFT]]],
    [18, "They plan a secret sign. Jonathan will shoot arrows near the big stone where David is hiding.", "green_pasture", [["young_man_standing_blue", 106, 116], ["stones", 266, 112, { loop: "" }], ["david", 324, 92, LEFT]]],
    [27, "Saul is very angry with Jonathan for helping David. Now Jonathan knows that David is in danger.", "stone_hall", [["saul_angry", 116, 122, { mood: "blush" }], ["young_man_troubled_blue", 244, 114, LEFT]]],
    [35, "Jonathan shoots an arrow past the boy who helps him, and calls out that it is farther on. That is the sign to run.", "green_pasture", [["young_man_standing_blue", 88, 116], ["boy_standing", 194, 82], ["stones", 300, 104, { loop: "" }]]],
    [41, "The two friends hug and cry. They promise to be friends always, and David goes away.", "green_pasture", [["young_man_troubled_blue", 128, 114, { mood: "cry" }], ["david", 214, 112, { flip: true, becomes: "david_sad", mood: "cry" }], ["stones", 308, 84, { loop: "" }]]],
  ]],
  "1SA.21": ["Holy bread for David", [
    [1, "David is running from Saul. He comes to a priest named Ahimelech, but he does not tell him the truth about why he is there.", "home_room", [["elder_red", 120, 118], ["david_sad", 232, 112, LEFT]]],
    [3, "David is hungry, and the only bread there is the holy bread. The priest gives it to him.", "home_room", [["elder_red", 114, 116], ["flatbread_plate", 178, 46, { loop: "" }], ["david", 242, 112, LEFT]]],
    [8, "David asks for a sword too. The priest gives him the one that was Goliath’s.", "home_room", [["elder_red", 124, 118], ["david_determined_sling", 232, 116, LEFT]]],
    [10, "David goes to another king, in the city of Gath. The people there know who he is, and David is afraid.", "ancient_fortress_gate", [["david_sad", 112, 114], ["king_red", 222, 118, LEFT], ["soldier_standing", 296, 112, LEFT]]],
    [13, "So he acts strangely and scribbles on the gate, and the king does not want him there.", "ancient_fortress_gate", [["king_red_angry", 104, 118], ["david", 258, 112]]],
  ]],
  "1SA.22": ["David in the cave", [
    [1, "David hides in a cave. His family and many people who are in trouble come to him, and he becomes their leader.", "lions_den", [["david", 126, 114], ["man_green", 206, 106, LEFT], ["man_blue", 262, 104, LEFT], ["old_woman_standing", 316, 102, LEFT]]],
    [3, "David asks the king of Moab to keep his father and mother safe.", "stone_hall", [["king_red", 92, 118], ["david", 184, 110, LEFT], ["elder_red", 250, 110, LEFT], ["old_woman_standing", 314, 104, LEFT]]],
    [9, "A man named Doeg tells Saul that the priest helped David. Saul is furious.", "stone_hall", [["saul_angry", 116, 122, angry], ["levi", 232, 112, LEFT]]],
    [18, "Saul has the priests killed, though they did nothing wrong. It is a terrible day.", "desert_dusk", [["stones", 180, 104, { loop: "" }]], { hush: true, dark: 0.25 }],
    [20, "One young priest, Abiathar, gets away. David is so sorry, and he promises to keep him safe.", "lions_den", [["david_sad", 126, 114], ["young_man_troubled_blue", 230, 110, LEFT]]],
  ]],
  "1SA.24": ["David could hurt King Saul, but he will not", [
    [1, "King Saul takes three thousand men to look for David. He goes into a cave, and does not know that David is hiding far inside.", "lions_den", [["saul_talking", 236, 118, LEFT], ["david", 84, 104]], { dark: 0.35 }],
    [4, "David quietly cuts off a corner of Saul’s robe. Then he feels sorry even for that. He will not hurt the king God chose.", "lions_den", [["david", 150, 112], ["man_blue", 72, 104], ["saul_talking", 270, 118]], { dark: 0.35 }],
    [8, "David comes out and calls to Saul. He shows him the piece of robe: he could have hurt him, and he did not.", "wilderness_desert_road", [["david", 106, 114], ["saul_talking", 266, 120, LEFT]]],
    [16, "Saul cries out loud. He says that David has been good to him, even though he was bad to David. Then he goes home.", "hills_dusk", [["david", 110, 114], ["saul_sad", 246, 118, criesLeft]]],
  ]],
  "1SA.25": ["Abigail brings food and makes peace", [
    [4, "David’s men have kept a rich man’s shepherds safe. They ask him for some food, but Nabal is rude and says no.", "hill_country_olive_fig_trees", [["youth_rust", 78, 98], ["man_blue", 142, 108], ["reuben", 262, 114, LEFT], ["lamb", 324, 48, { y: 194 }]]],
    [12, "David is angry. He takes four hundred men and sets off to fight Nabal.", "wilderness_desert_road", [["david_determined_sling", 118, 116], ["soldier_standing", 198, 108], ["man_blue", 266, 106]]],
    [18, "Nabal’s wife, Abigail, hurries. She loads donkeys with bread, figs, raisins and grain, and goes to meet David.", "wilderness_desert_road", [["young_woman_standing_plum", 126, 118], ["donkey", 222, 92, { y: 190 }], ["vegetable_basket", 292, 60, { y: 194, loop: "" }]]],
    [23, "She bows down and asks David not to do something he will be sorry for. She says the LORD will take care of him.", "wilderness_desert_road", [["david", 112, 116], ["young_woman_standing_plum", 224, 116, LEFT], ["flatbread_plate", 170, 44, { loop: "" }], ["donkey_foal", 318, 82, { y: 184 }]]],
    [32, "David thanks God for sending Abigail. He takes the food and tells her to go home in peace.", "hills_dusk", [["david", 118, 118], ["young_woman_joyful_plum", 230, 116, LEFT]], { light: 180 }],
  ]],
  "1SA.26": ["David takes Saul’s spear and water jug, and does not hurt him", [
    [1, "Saul is hunting for David again. At night Saul and all his men are asleep in their camp.", "hills_night", [["david", 78, 112], ["man_green", 142, 106]], { behind: tent(280, 172, 1.1) }],
    [7, "David and Abishai creep into the camp. David will not let Abishai hurt the king, because the LORD chose him.", "hills_night", [["david", 116, 116], ["joshua_armored_neutral", 204, 112, LEFT]], { behind: tent(302, 172, 0.95) }],
    [12, "David takes only the spear and the water jug by Saul’s head. Nobody wakes up, for the LORD has put them all into a deep sleep.", "hills_night", [["water_pitcher", 224, 54, { loop: "" }], ["david", 154, 118]], { behind: tent(290, 172, 0.95) }],
    [13, "From a hill far away, David calls out and shows what he took. Saul says that he was wrong.", "desert_road_dawn", [["david", 96, 114], ["water_pitcher", 150, 46, { y: 192, loop: "" }], ["saul_sad", 282, 112, LEFT]]],
  ]],
  "1SA.30": ["David wins everyone back", [
    [1, "David and his men come home. Their town is burned, and their families have been taken away.", "desert_dusk", [["david_sad", 116, 114, cries], ["man_green_sad", 204, 108], ["man_blue_sad", 276, 108, LEFT]], { hush: true }],
    [6, "David finds strength in the LORD. He asks God what to do, and God says to go after them.", "desert_dusk", [["david", 180, 118]], { light: 180 }],
    [11, "They find a sick, hungry servant in a field and give him food and water. He shows them the way.", "wilderness_desert_road", [["david", 104, 114], ["flatbread_plate", 160, 44, { loop: "" }], ["sick_man_sitting_begging", 226, 106, { flip: true, mood: "mending" }]]],
    [18, "David brings every single person home. Nobody is missing!", "wilderness_desert_road", [["david", 130, 118], ["young_woman_joyful_gold", 212, 110, LEFT], ["girl_joyful", 270, 86, LEFT], ["boy_standing", 316, 84, LEFT]]],
    [23, "Some men were too tired to go and stayed behind. David says that everyone will share the same.", "hill_country_olive_fig_trees", [["david", 112, 116], ["vegetable_basket", 172, 56, { y: 194, loop: "" }], ["man_green", 238, 108, LEFT], ["man_blue", 304, 106, LEFT]]],
  ]],
  "2SA.1": ["David cries for Saul and Jonathan", [
    [2, "A man comes from the battle with torn clothes. He says that King Saul and his son Jonathan are dead.", "desert_dusk", [["david_sad", 118, 114], ["youth_rust_sad", 226, 98, LEFT]], { hush: true }],
    [11, "David and all his men cry, and they do not eat until evening.", "hills_dusk", [["man_green_sad", 96, 108], ["david_sad", 182, 116, cries], ["man_blue_sad", 268, 108, LEFT]], { hush: true }],
    [17, "David writes a sad song about them, and he wants everyone to learn it.", "hills_dusk", [["david", 180, 118]], { hush: true }],
    [26, "He sings about Jonathan, who was like a brother to him and loved him so much.", "hills_night", [["stars", 180, 60], ["david_sad", 180, 118, cries]], { hush: true }],
  ]],
  "2SA.5": ["David becomes king of all Israel", [
    [1, "All the tribes come to David and make him their king. He is thirty years old when he begins to rule.", "ancient_fortress_gate", [["david_king_standing", 180, 126], ["elder_red", 74, 108], ["man_blue", 286, 108, LEFT]]],
    [6, "David takes the strong city of Jerusalem, and he makes his home there.", "ancient_fortress_gate", [["david_king_joyful", 120, 122], ["soldier_standing", 216, 112, LEFT], ["man_green", 284, 108, LEFT]]],
    [10, "He becomes greater and greater, because God is with him.", "stone_hall", [["david_king_standing", 180, 124]], { light: 180 }],
    [19, "When enemies come, David asks God what to do before he does anything, and God helps him win.", "hills_dusk", [["david_king_standing", 180, 120]], { light: 180 }],
  ]],
  "2SA.7": ["God’s promise to David", [
    [1, "David lives in a beautiful house, but the ark of God is in a tent. He wants to build God a house.", "stone_hall", [["david_king_standing", 130, 122], ["elder_red", 244, 114, LEFT]]],
    [4, "That night, God speaks to the prophet Nathan.", "home_night", [["elder_red", 180, 120]], { light: 180 }],
    [8, "Nathan tells David that God took him from caring for sheep and made him king.", "green_pasture", [["david", 150, 116], ["lamb", 238, 60, { y: 192 }], ["lamb", 296, 52, { y: 186, flip: true }]]],
    [12, "David’s son will build the house. And God makes David a promise: his family’s kingdom will last forever.", "stone_hall", [["elder_red", 118, 116], ["david_king_joyful", 232, 122, LEFT]], { light: 232 }],
    [18, "David sits down before the LORD and thanks Him for being so good.", "home_night", [["david_king_standing", 180, 122]], { light: 180 }],
  ]],
  "2SA.9": ["David is kind to Mephibosheth", [
    [1, "King David asks if anyone is left in Saul’s family. He wants to be kind to them, for his friend Jonathan’s sake.", "stone_hall", [["david_king_standing", 116, 122], ["elder_red", 236, 112, LEFT]]],
    [3, "Jonathan has a son named Mephibosheth, and he cannot walk. David sends for him.", "home_room_2", [["sick_man_sitting_begging", 142, 110], ["man_blue", 246, 112, LEFT]]],
    [6, "Mephibosheth bows down. David tells him not to be afraid, and gives him back his grandfather’s land.", "stone_hall", [["david_king_joyful", 112, 122], ["sick_man_sitting_begging", 224, 112, LEFT]]],
    [11, "From then on Mephibosheth always eats at the king’s table, like one of the king’s own sons.", "stone_hall", [["david_king_joyful", 88, 118], ["youth_rust", 166, 100], ["girl_joyful", 226, 88, LEFT], ["young_man_joyful_rust", 288, 104, LEFT]], { front: table(184, 198, 240) }],
  ]],
  "1KI.1": ["Solomon is made king", [
    [5, "King David is very old. His son Adonijah says that he will be king, and he gives himself a party.", "hill_country_olive_fig_trees", [["young_man_standing_gold", 120, 116], ["man_blue", 220, 108, LEFT], ["levi", 288, 108, LEFT]]],
    [15, "Bathsheba goes to David. He had promised that their son Solomon would be the next king.", "stone_hall", [["david_king_standing", 122, 120], ["young_woman_standing_plum", 232, 112, LEFT]]],
    [32, "David keeps his promise. Solomon rides on the king’s own mule.", "ancient_city_street", [["donkey_foal", 182, 116, { y: 194 }], ["solomon", 172, 84, { y: 146, shade: false }], ["elder_red", 74, 112], ["soldier_standing", 286, 112, LEFT]]],
    [39, "Zadok the priest pours oil on his head. A trumpet sounds, and the people shout for joy!", "ancient_city_street", [["elder_red", 98, 116], ["solomon", 190, 120, LEFT], ["young_man_joyful_rust", 278, 108, LEFT], ["girl_joyful", 330, 84, LEFT]]],
    [50, "Adonijah is afraid. Solomon says that if he is good, he will be safe, and lets him go home.", "stone_hall", [["solomon", 122, 122], ["young_man_troubled_gold", 232, 112, LEFT]]],
  ]],
  "1KI.10": ["The queen of Sheba visits King Solomon", [
    [1, "The queen of Sheba hears about Solomon. She comes a long way, with camels carrying spices, gold and jewels.", "wilderness_desert_road", [["camel", 74, 112], ["queen_of_sheba", 178, 116], ["young_woman_standing_gold", 254, 106], ["camel", 322, 100, { y: 180 }]]],
    [2, "She asks King Solomon hard questions, and he answers every one.", "queen_sheba_visits_solomon", []],
    [6, "The queen can hardly believe how wise he is. She praises the LORD, who made Solomon king.", "palace_throne", [["solomon", 120, 122], ["queen_of_sheba_joyful", 240, 118, LEFT]]],
    [13, "Solomon gives her everything she asks for, and she travels home.", "desert_road_dawn", [["queen_of_sheba_joyful", 186, 116], ["camel", 92, 112], ["young_woman_standing_gold", 262, 106]]],
  ]],
  "1KI.12": ["The kingdom splits in two", [
    [1, "Solomon’s son Rehoboam is the new king. The people ask him to make their hard work lighter.", "stone_hall", [["king_red", 94, 120], ["elder_red", 196, 112, LEFT], ["man_green", 262, 108, LEFT], ["man_blue", 318, 104, LEFT]]],
    [6, "Wise old men tell him to be kind, and the people will always serve him.", "stone_hall", [["king_red", 122, 120], ["elder_red", 226, 114, LEFT], ["old_man_joyful", 296, 108, LEFT]]],
    [8, "But he listens to his young friends instead. They tell him to be even harder.", "palace_windows", [["king_red", 122, 120], ["young_man_standing_gold", 222, 112, LEFT], ["young_man_standing_blue", 288, 112, LEFT]]],
    [13, "The king speaks harshly to the people. Ten tribes leave him, and now there are two kingdoms.", "ancient_fortress_gate", [["king_red_angry", 84, 118, angry], ["man_green_sad", 212, 108], ["man_blue_sad", 268, 106], ["youth_rust_sad", 320, 92]]],
    [28, "The other king, Jeroboam, makes two golden calves and tells his people to worship them. That was very wrong.", "hills_dusk", [["man_blue", 104, 114], ["man_green_sad", 222, 108, LEFT], ["youth_rust_sad", 292, 94, LEFT]], { hush: true }],
  ]],
  "1KI.21": ["King Ahab takes Naboth’s vineyard", [
    [1, "King Ahab wants Naboth’s vineyard for a vegetable garden. Naboth says no. This land has always been in his family.", "hill_country_olive_fig_trees", [["grapevine", 44, 96, { y: 190, loop: "sway" }], ["man_green", 126, 112], ["king_red", 244, 118, LEFT]]],
    [4, "Ahab goes home angry. He lies down on his bed and will not eat.", "palace_night", [["king_red_sad", 180, 120]]],
    [7, "Queen Jezebel has people tell lies about Naboth, and he is killed. Then Ahab takes the vineyard.", "hill_country_olive_fig_trees", [["grapevine", 60, 104, { y: 190, loop: "" }], ["king_red", 186, 118]], { hush: true, dark: 0.25 }],
    [17, "God sends Elijah to tell Ahab that he has done a terrible wrong. God saw it all.", "hill_country_olive_fig_trees", [["grapevine", 40, 90, { y: 190, loop: "sway" }], ["king_red", 136, 118], ["elijah_staff_serious", 246, 118, LEFT]]],
    [27, "Ahab is very sorry. God sees it, and holds back the trouble for a time.", "stone_hall", [["king_red_sad", 180, 120, cries]]],
  ]],
  "2KI.6": ["God’s army of fire is all around Elisha", [
    [1, "Elisha’s friends are cutting down trees by the Jordan River. An iron ax head falls in, and it was borrowed!", "nile_shore", [["youth_rust_sad", 118, 100], ["elisha", 214, 114, LEFT], ["young_man_standing", 290, 108, LEFT]]],
    [6, "Elisha throws a stick into the water, and the iron floats! The man picks it up.", "nile_shore", [["elisha", 126, 116], ["youth_rust", 226, 100, LEFT]]],
    [15, "Another day, an army is all around the city, and Elisha’s servant is afraid. God lets him see that the hills are full of horses and chariots of fire.", "elisha_servant_chariots_fire", []],
    [18, "God makes the soldiers unable to see, and Elisha leads them to the king. He says not to hurt them, but to feed them.", "stone_hall", [["elisha", 58, 112], ["king_red", 130, 114], ["soldier_standing", 220, 104, LEFT], ["soldier_standing", 292, 104, LEFT]], { front: table(256, 198, 170) }],
    [23, "After a big feast, the soldiers go home, and they stop raiding the land.", "desert_road_dawn", [["soldier_standing", 218, 108], ["soldier_standing", 292, 108], ["elisha", 92, 114]]],
  ]],
  "2KI.7": ["Four sick men bring good news to a hungry city", [
    [1, "Enemies are all around the city, and nobody has any food. Elisha says that tomorrow there will be plenty.", "ancient_fortress_gate", [["elisha", 92, 116], ["man_green_sad", 196, 110, LEFT], ["girl_scared", 258, 84, LEFT], ["elder_red_sad", 316, 108, LEFT]]],
    [3, "Four men with a skin disease sit by the gate. They are starving, so they go to the enemy camp to look for food.", "desert_dusk", [["man_blue_sad", 82, 108], ["youth_rust_sad", 148, 96], ["man_green_sad", 214, 108], ["elisha_sad", 284, 108]]],
    [5, "Nobody is there! God made the enemy hear the sound of a great army, and they all ran away. The men eat and drink.", "hills_night", [["man_blue", 72, 106], ["flatbread_plate", 126, 46, { loop: "" }], ["young_man_joyful_rust", 184, 108, LEFT], ["youth_rust", 238, 96, LEFT]], { behind: tent(300, 170, 1) }],
    [9, "They say that it is not right to keep good news to themselves. They hurry back, and soon there is food for everyone.", "ancient_fortress_gate", [["young_man_joyful_rust", 86, 112], ["man_green", 148, 106], ["man_blue", 210, 106], ["old_man_joyful", 272, 108]]],
  ]],
  "2KI.11": ["Little Joash is hidden, and he becomes king at seven", [
    [1, "Cruel Queen Athaliah wants to get rid of the king’s whole family. Baby Joash’s aunt takes him away and hides him.", "palace_night", [["young_woman_standing_blue", 152, 118], ["baby_basket", 220, 74, { y: 198, loop: "" }]]],
    [3, "For six years Joash is hidden in God’s temple, where he is safe.", "ancient_temple_interior", [["young_woman_standing_blue", 116, 114], ["samuel_boy", 192, 86], ["elder_red", 272, 114, LEFT]]],
    [12, "When Joash is seven, Jehoiada the priest puts the crown on him. Everyone claps and shouts for the king!", "ancient_temple_interior", [["elder_red", 118, 118], ["samuel_boy", 190, 96], ["soldier_standing", 292, 118, LEFT]]],
    [17, "The priest and the people promise to belong to the LORD, and the city is at peace.", "ancient_city_street", [["elder_red", 72, 112], ["samuel_boy", 144, 90], ["young_woman_joyful_gold", 214, 106, LEFT], ["old_man_joyful", 278, 106, LEFT], ["girl_joyful", 328, 80, LEFT]]],
  ]],
  "2KI.18": ["Hezekiah trusts God", [
    [1, "Hezekiah becomes king when he is twenty-five. He trusts the LORD more than any king before or after him.", "stone_hall", [["king_red", 180, 122]], { light: 180 }],
    [4, "He breaks the idols that people were worshiping.", "hill_country_olive_fig_trees", [["king_red", 122, 118], ["stones", 236, 96, { loop: "" }]]],
    [13, "Then a strong army from Assyria comes against his cities.", "ancient_battle_armies_distance", [], { hush: true }],
    [28, "One of them shouts to the people on the wall. He says that God cannot save them!", "ancient_fortress_gate", [["soldier_standing", 96, 116], ["man_green_sad", 222, 108, LEFT], ["young_woman_crying_rust", 288, 106, LEFT]]],
    [36, "The people stay quiet, as Hezekiah told them to. His helpers bring him the news, and they are very sad.", "stone_hall", [["king_red_sad", 118, 120], ["man_green_sad", 226, 110, LEFT], ["elder_red_sad", 296, 110, LEFT]]],
  ]],
  "2KI.19": ["Hezekiah prays, and God saves the city", [
    [1, "A huge army is outside Jerusalem. King Hezekiah is very troubled, and he goes to God’s house.", "ancient_fortress_gate", [["king_red_sad", 112, 118], ["man_green_sad", 194, 108, LEFT], ["soldier_standing", 292, 112, LEFT]]],
    [14, "Hezekiah gets a letter with threats in it. He spreads it out in front of the LORD and prays for help.", "hezekiah_prays_letter", []],
    [20, "The prophet Isaiah sends a message: God has heard your prayer, and He will save this city.", "stone_hall", [["elder_red", 112, 118], ["king_red", 238, 120, { flip: true }]], { light: 180 }],
    [35, "That night God stops the enemy army, and their king goes home. Jerusalem is safe.", "ancient_fortress_gate", [["king_red", 100, 116], ["young_woman_joyful_blue", 188, 108, LEFT], ["old_man_joyful", 256, 108, LEFT], ["girl_joyful", 316, 84, LEFT]]],
  ]],
  "2KI.20": ["God hears Hezekiah’s prayer and makes him well", [
    [1, "King Hezekiah is so sick that he is about to die. Isaiah comes to tell him.", "palace_night", [["king_red_sad", 126, 118, { mood: "pale" }], ["elder_red_sad", 250, 114, LEFT]]],
    [2, "Hezekiah turns his face to the wall. He prays, and he cries hard.", "palace_night", [["king_red_sad", 180, 122, criesLeft]], { light: 180 }],
    [4, "Isaiah has not even left the palace when God sends him back. God has heard the prayer and seen the tears. He will make the king well.", "stone_hall", [["elder_red", 118, 118], ["king_red", 238, 120, { flip: true, mood: "mending" }]], { light: 238 }],
    [8, "Hezekiah asks for a sign, and God makes the shadow on the steps go backward!", "palace_windows", [["king_red", 122, 120], ["elder_red", 246, 114, LEFT]]],
  ]],
  "2KI.25": ["Far away from home", [
    [1, "The army of Babylon camps all around Jerusalem. After a long time, there is no more food.", "ancient_fortress_gate", [["soldier_standing", 60, 110], ["man_green_sad", 190, 108], ["girl_scared", 250, 84], ["old_woman_grieving", 306, 102, LEFT]], { hush: true }],
    [8, "They burn God’s temple and the houses, and they break down the walls.", "ancient_battle_empty_aftermath", [], { hush: true }],
    [11, "The people are taken far away to Babylon. It is a very sad time.", "desert_dusk", [["elder_red_sad", 74, 108], ["young_woman_crying_rust", 146, 112, cries], ["boy_scared", 206, 84], ["man_blue_sad", 262, 106], ["youth_rust_sad", 316, 94]], { hush: true }],
    [27, "Many years later, a new king of Babylon is kind to King Jehoiachin. He lets him out of prison, and he eats at the king’s table.", "palace_windows", [["king_red", 90, 118], ["man_green", 270, 110, LEFT]], { front: table(180, 198, 210) }],
  ]],
  "2CH.1": ["Solomon asks for wisdom", [
    [1, "Solomon is the new king, and God is with him. He takes the people to worship at God’s tent.", "hills_dusk", [["solomon", 88, 118], ["tabernacle_sanctuary", 226, 120, { y: 176, loop: "" }]]],
    [7, "That night God comes to Solomon and asks what he would like.", "hills_night", [["solomon", 180, 122]], { light: 180 }],
    [8, "Solomon asks for wisdom, so that he can lead the people well.", "stone_hall", [["solomon", 100, 120], ["man_green", 212, 108, LEFT], ["young_woman_standing_gold", 276, 106, LEFT], ["boy_standing", 326, 82, LEFT]]],
    [11, "God is pleased. He gives him wisdom, and riches and honor too.", "palace_throne", [["solomon", 180, 124]], { light: 180 }],
  ]],
  "2CH.6": ["Solomon prays for everyone", [
    [1, "The temple is finished. Solomon thanks God for keeping His promise to David.", "temple_courtyard", [["solomon", 180, 124]], { light: 180 }],
    [12, "He kneels in front of all the people and lifts his hands toward heaven.", "temple_courtyard", [["young_man_kneeling_rust", 74, 98], ["solomon", 180, 122], ["young_woman_standing_gold", 290, 106, LEFT]], { light: 180 }],
    [21, "He asks God to hear the people when they pray, and to forgive them.", "temple_courtyard", [["paul_praying", 98, 104], ["young_man_kneeling_rust", 180, 100], ["old_woman_standing", 270, 106, LEFT]], { light: 180 }],
    [32, "He even asks God to listen to people from faraway lands who come to pray there.", "desert_road_dawn", [["ethiopian_eunuch", 130, 116], ["camel", 236, 106]]],
  ]],
  "2CH.7": ["Fire from heaven at the temple", [
    [1, "Solomon finishes praying, and fire comes down from heaven. God’s glory fills the temple.", "temple_courtyard", [["solomon", 90, 116], ["young_man_kneeling_rust", 288, 104, LEFT]], { behind: altar(190, 178, 0.9), front: flames(190, 140, 0.9) }],
    [3, "The people bow down and thank the LORD, for He is good, and His love lasts forever.", "temple_courtyard", [["young_man_kneeling_rust", 86, 100], ["paul_praying", 176, 106], ["young_man_kneeling_rust", 270, 100, LEFT]], { light: 180 }],
    [8, "They have a great feast for many days, and then they go home happy.", "ancient_city_street", [["young_woman_joyful_gold", 78, 108], ["old_man_joyful", 150, 108], ["girl_joyful", 216, 84, LEFT], ["young_man_joyful_rust", 288, 110, LEFT]]],
    [12, "That night God tells Solomon that He heard his prayer. If the people turn back to Him and pray, He will forgive them.", "palace_night", [["solomon", 180, 122]], { light: 180 }],
  ]],
  "2CH.20": ["King Jehoshaphat prays, and the singers go first", [
    [1, "A big army is coming, and King Jehoshaphat is afraid. He asks God for help.", "ancient_city_street", [["youth_rust_sad", 84, 98], ["king_red", 196, 120, { flip: true, becomes: "king_red_sad" }], ["man_green_sad", 288, 108, LEFT]]],
    [5, "All the people come, even the little children. The king prays: we do not know what to do, but we are looking to You.", "temple_courtyard", [["young_man_kneeling_rust", 66, 96], ["king_red", 160, 120], ["young_woman_standing_gold", 238, 106, LEFT], ["boy_standing", 286, 80, LEFT]], { light: 160 }],
    [14, "God’s Spirit speaks through a man named Jahaziel. He tells them not to be afraid, for the battle is God’s.", "temple_courtyard", [["man_blue", 112, 116], ["king_red", 216, 118, LEFT], ["elder_red", 294, 110, LEFT]]],
    [21, "In the morning, singers walk out in front of the army, thanking the LORD. God wins the battle.", "wilderness_desert_road", [["young_man_joyful_rust", 270, 112], ["man_green", 206, 106], ["harp", 320, 50, { y: 192, loop: "" }], ["king_red", 128, 118], ["soldier_standing", 56, 110]]],
    [27, "They go home to Jerusalem full of joy, with harps and trumpets, to God’s house.", "ancient_city_street", [["king_red", 98, 118], ["harp", 160, 56, { y: 192, loop: "" }], ["young_woman_joyful_gold", 220, 108, LEFT], ["girl_joyful", 276, 84, LEFT], ["old_man_joyful", 326, 106, LEFT]]],
  ]],
  "2CH.24": ["Joash repairs the temple", [
    [1, "Joash is only seven when he becomes king. While Jehoiada the priest teaches him, he does what is right.", "stone_hall", [["elder_red", 122, 118], ["samuel_boy", 218, 96, LEFT]]],
    [4, "When he is older, King Joash wants to fix God’s house. It needs a lot of work.", "temple_courtyard", [["king_red", 122, 118], ["elder_red", 230, 112, LEFT]]],
    [8, "A box is set by the gate, and the people gladly bring their gifts until it is full.", "temple_courtyard", [["king_red", 92, 116], ["elder_red", 172, 112], ["old_man_joyful", 256, 108, LEFT], ["girl_joyful", 312, 84, LEFT]]],
    [12, "Workers fix the stone, the wood and the metal, and God’s house is strong again.", "temple_courtyard", [["man_green", 92, 110], ["stones", 170, 72, { loop: "" }], ["man_blue", 250, 108, LEFT], ["youth_rust", 312, 94, LEFT]]],
    [17, "After Jehoiada dies, Joash listens to other people and forgets the LORD. It ends sadly for him.", "stone_hall", [["king_red_sad", 122, 118], ["levi", 226, 110, LEFT], ["man_blue", 294, 106, LEFT]], { hush: true }],
  ]],
  "2CH.30": ["Everyone is invited to Passover", [
    [1, "King Hezekiah sends letters all over the land. Everyone is invited to come and keep the Passover.", "stone_hall", [["king_red", 112, 120], ["scroll_open", 174, 44, { y: 192, loop: "" }], ["youth_rust", 238, 100, LEFT]]],
    [10, "Some people laugh at the messengers. But others are humble, and they come.", "hill_country_olive_fig_trees", [["youth_rust", 104, 100], ["levi", 196, 110, LEFT], ["man_green", 278, 108, LEFT]]],
    [18, "Some of them did not get ready the right way. Hezekiah prays for them, and God forgives them.", "temple_courtyard", [["king_red", 180, 122]], { light: 180 }],
    [21, "They sing and praise God for seven days. It is so good that they stay for seven more!", "ancient_city_street", [["king_red", 84, 116], ["young_woman_joyful_blue", 168, 110], ["young_man_joyful_rust", 236, 108, LEFT], ["girl_joyful", 294, 86, LEFT]]],
  ]],
  "2CH.33": ["Manasseh says he is sorry", [
    [1, "Manasseh becomes king when he is twelve. He worships idols and does many terrible things.", "stone_hall", [["king_red_angry", 126, 120], ["man_green_sad", 238, 108, LEFT]], { hush: true }],
    [10, "God speaks to him, but he will not listen. Soldiers take him away in chains to Babylon.", "desert_dusk", [["soldier_standing", 88, 112], ["king_red_sad", 180, 116], ["soldier_standing", 272, 112]], { hush: true }],
    [12, "In his trouble he is very sorry, and he prays to God. God hears him and brings him home.", "home_night", [["king_red_sad", 180, 120, cries]], { light: 180 }],
    [14, "Manasseh knows now that the LORD is God. He takes away the idols and fixes God’s altar.", "temple_courtyard", [["king_red", 100, 118], ["man_blue", 292, 108, LEFT]], { behind: altar(204, 182, 0.9) }],
  ]],
  // Coming home from Babylon, and Esther
  "EZR.1": ["You may go home", [
    [1, "God moves the heart of King Cyrus of Persia. He says that God’s people may go home and build the temple again.", "palace_throne", [["king_red", 112, 126], ["elder_red", 222, 112, LEFT], ["man_blue", 290, 108, LEFT]]],
    [5, "Many people get ready to go. Their neighbors give them silver, gold and animals.", "ancient_city_street", [["young_woman_joyful_gold", 78, 108], ["vegetable_basket", 138, 54, { y: 194, loop: "" }], ["man_green", 204, 108, LEFT], ["donkey", 296, 90, { y: 190 }]]],
    [7, "The king gives back the gold and silver bowls that were taken from God’s temple long ago.", "palace_windows", [["king_red", 122, 122], ["elder_red", 238, 114, LEFT]]],
    [11, "They set off on the long trip to Jerusalem.", "desert_road_dawn", [["elder_red", 250, 112], ["young_woman_standing_blue", 188, 106], ["boy_standing", 136, 82], ["camel", 58, 104]]],
  ]],
  "EZR.3": ["Shouting and crying for joy", [
    [1, "The people are back in Jerusalem. First they build the altar, so that they can worship God.", "hill_country_olive_fig_trees", [["elder_red", 92, 114], ["man_green", 288, 108, LEFT]], { behind: altar(192, 184, 1) }],
    [7, "They send for cedar wood, and they pay the builders.", "sea_of_galilee", [["man_green", 122, 112], ["man_blue", 196, 110, LEFT], ["youth_rust", 262, 96, LEFT]]],
    [10, "The builders lay the first stones of the new temple. The priests blow trumpets, and everyone sings that God is good.", "ancient_city_street", [["elder_red", 78, 110], ["stones", 180, 104, { loop: "" }], ["young_man_joyful_rust", 270, 108, LEFT], ["girl_joyful", 324, 84, LEFT]]],
    [12, "Some old people remember the first temple, and they cry. Others shout for joy, and you cannot tell one sound from the other.", "ancient_city_street", [["old_man_joyful", 72, 108], ["elder_red_sad", 136, 108, cries], ["stones", 212, 96, { loop: "" }], ["young_man_joyful_rust", 288, 108, LEFT]]],
  ]],
  "EZR.6": ["The temple is finished", [
    [1, "King Darius has his helpers look for an old scroll. It says that King Cyrus told God’s people to build the temple.", "palace_throne", [["king_red", 116, 122], ["scroll_open", 176, 46, { y: 192, loop: "" }], ["youth_rust", 244, 100, LEFT]]],
    [6, "So the king says to let them work. He even pays for it!", "ancient_city_street", [["man_green", 92, 110], ["stones", 172, 92, { loop: "" }], ["man_blue", 262, 108, LEFT]]],
    [14, "The new temple is finished, and it is given to God!", "temple_courtyard", [["elder_red", 126, 114], ["man_green", 234, 110, LEFT]], { light: 180 }],
    [16, "Everyone is glad. They keep the Passover, for the LORD has filled them with joy.", "temple_courtyard", [["young_man_joyful_rust", 74, 110], ["elder_red", 146, 108], ["girl_joyful", 218, 86], ["young_woman_joyful_gold", 296, 112]]],
  ]],
  "EZR.8": ["A long and safe trip", [
    [15, "Ezra gathers the families by a river. They are going home to Jerusalem.", "nile_bank", [["elder_red", 92, 116], ["man_green", 184, 108, LEFT], ["young_woman_standing_gold", 248, 106, LEFT], ["girl_standing", 306, 82, LEFT]]],
    [21, "They stop eating for a time and ask God for a safe trip.", "hills_dusk", [["elder_red", 180, 118], ["young_man_kneeling_rust", 86, 98], ["paul_praying", 276, 100, LEFT]], { light: 180 }],
    [22, "Ezra does not ask the king for soldiers. He had told him that God takes care of everyone who looks to Him.", "wilderness_desert_road", [["elder_red", 82, 114], ["man_green", 154, 108], ["camel", 238, 100], ["girl_standing", 314, 84, LEFT]]],
    [31, "God keeps them safe from enemies all the way to Jerusalem.", "ancient_fortress_gate", [["elder_red", 118, 116], ["man_green", 190, 108], ["young_woman_joyful_gold", 256, 106, LEFT], ["girl_joyful", 312, 82, LEFT]]],
  ]],
  "NEH.1": ["Nehemiah cries for Jerusalem and prays", [
    [1, "Nehemiah works for the king of Persia, far from home. His brother comes from Jerusalem to see him.", "persian_palace_room", [["man_green", 120, 118], ["man_blue", 234, 110, LEFT]]],
    [3, "The news is sad. The walls of Jerusalem are broken down, and the gates are burned. Nehemiah sits down and cries.", "palace_night", [["man_green_sad", 126, 122, cries], ["man_blue_sad", 242, 110, LEFT]]],
    [5, "For days he does not eat, and he prays. He asks God to forgive His people, and to help him when he talks to the king.", "palace_night", [["man_green_sad", 180, 122]], { light: 180 }],
  ]],
  "NEH.5": ["Nehemiah helps the poor", [
    [1, "Some families are so poor that they have to sell their fields and houses to buy food.", "ancient_city_street", [["young_woman_crying_rust", 110, 108, cries], ["boy_standing", 172, 82], ["man_blue_sad", 256, 108, LEFT]]],
    [6, "Nehemiah is angry when he hears about it. He thinks it over, and then he speaks to the rich people.", "ancient_city_street", [["man_green_sad", 180, 120, { mood: "blush" }]]],
    [9, "He tells them that this is not right, and to give it all back. They say that they will.", "ancient_city_street", [["man_green", 106, 118], ["man_blue", 210, 110, LEFT], ["young_man_standing_gold", 280, 108, LEFT]]],
    [14, "Nehemiah is the governor, but he does not take the extra food. He shares his own table with many people.", "home_room", [["man_green", 76, 112], ["old_woman_standing", 160, 104], ["youth_rust", 230, 94, LEFT], ["girl_joyful", 296, 86, LEFT]], { front: table(184, 198, 230) }],
  ]],
  "NEH.8": ["Ezra reads God’s Law, and the people are glad", [
    [1, "Ezra reads God’s Law out loud from early morning until noon. Men, women and children stand and listen.", "ezra_reads_law", []],
    [7, "Helpers walk among the people and explain the words, so that everyone can understand.", "ancient_city_street", [["youth_rust", 84, 98], ["young_woman_standing_rust", 154, 106, LEFT], ["boy_standing", 206, 80, LEFT], ["elder_red", 268, 110], ["man_blue", 330, 104, LEFT]]],
    [9, "The people cry when they hear God’s words. Nehemiah and Ezra tell them not to be sad, for the joy of the LORD makes them strong.", "ancient_city_street", [["man_green", 68, 114], ["elder_red", 136, 112], ["young_woman_crying_plum", 228, 106, criesLeft], ["youth_rust_sad", 294, 94, criesLeft]]],
    [12, "They go home to eat and drink, and to share with people who have nothing.", "flat_roof_home", [["young_woman_joyful_gold", 176, 106], ["flatbread_plate", 224, 44, { loop: "" }], ["old_woman_standing", 276, 106, LEFT], ["girl_joyful", 326, 82, LEFT]]],
    [14, "They make little huts out of branches and live in them for seven days, to remember how God cared for them. Everyone is very happy.", "hill_country_olive_fig_trees", [["old_man_joyful", 68, 108], ["tree_grove", 186, 110, { y: 178, loop: "sway" }], ["girl_joyful", 156, 84, { y: 196 }], ["boy_standing", 214, 82, { y: 196, flip: true }], ["young_woman_joyful_blue", 294, 108, LEFT]]],
  ]],
  "NEH.12": ["A happy day on the wall", [
    [27, "The wall of Jerusalem is finished. Singers and players come from all around to celebrate.", "ancient_fortress_gate", [["man_green", 92, 112], ["young_woman_joyful_blue", 168, 108], ["harp", 222, 50, { y: 192, loop: "" }], ["young_man_joyful_rust", 288, 108, LEFT]]],
    [31, "Two big choirs walk along the top of the wall, singing thanks.", "hill_country_olive_fig_trees", [["young_woman_joyful_blue", 76, 98, { y: 126 }], ["man_green", 142, 84, { y: 118 }], ["young_man_joyful_rust", 214, 84, { y: 118 }], ["harp", 262, 40, { y: 118, loop: "" }], ["man_blue", 304, 84, { y: 118 }]], { behind: cityWall(180, 200, 350, 88) }],
    [43, "God gives them great joy. The women and children are happy too, and the sound is heard far away.", "temple_courtyard", [["old_man_joyful", 66, 108], ["young_woman_joyful_gold", 138, 108], ["girl_joyful", 200, 84], ["boy_standing", 250, 82, LEFT], ["young_woman_joyful_plum", 310, 108, LEFT]], { light: 180 }],
  ]],
  "EST.1": ["The king of Persia gives a great feast, and Queen Vashti says no", [
    [1, "King Xerxes shows off his riches for one hundred and eighty days. Then he gives a big feast in the palace garden.", "palace_throne", [["king_red", 120, 126], ["man_blue", 226, 106, LEFT], ["elder_red", 296, 110, LEFT]]],
    [10, "The king wants everyone to see how beautiful Queen Vashti is. He sends for her, but she will not come.", "persian_palace_room", [["esther_resolute", 246, 118, LEFT], ["servant_male_jug", 116, 108]]],
    [12, "The king is very angry. His helpers say that someone else should be queen.", "palace_throne", [["king_red_angry", 126, 126, { mood: "blush" }], ["elder_red", 236, 110, LEFT]]],
  ]],
  "EST.2": ["Esther becomes queen, and Mordecai saves the king", [
    [1, "The king is looking for a new queen. Young women come to the palace from all over his kingdom.", "persian_palace_room", [["young_woman_standing_blue", 70, 108], ["young_woman_standing_gold", 140, 108], ["young_woman_standing_plum", 210, 108], ["king_red", 306, 116, LEFT]]],
    [7, "One of them is Esther. Her mother and father have died, and her cousin Mordecai has raised her as his own daughter.", "flat_roof_home", [["man_green", 180, 116], ["young_woman_standing_plum", 270, 114, LEFT]]],
    [10, "Mordecai tells Esther not to say that she is Jewish. Every day he walks by the palace to see how she is.", "ancient_city_street", [["man_green", 180, 118]]],
    [17, "The king loves Esther more than all the others. He puts a crown on her head and makes her queen.", "palace_throne", [["king_red", 122, 124], ["esther_relieved", 234, 118, LEFT]]],
    [21, "Mordecai hears two men planning to kill the king. He tells Esther, and she tells the king. The king is saved!", "persian_palace_room", [["man_green", 72, 112], ["esther_worried", 164, 114], ["king_red", 276, 120, LEFT]]],
  ]],
  "EST.3": ["Haman makes a cruel plan", [
    [1, "The king makes a man named Haman very important. Everyone at the gate has to bow to him.", "ancient_fortress_gate", [["man_blue", 104, 118], ["young_man_kneeling_rust", 206, 98, LEFT], ["paul_praying", 282, 100, LEFT]]],
    [2, "Mordecai will not bow down. Haman is furious.", "ancient_fortress_gate", [["man_blue_angry", 122, 118, { mood: "blush" }], ["man_green", 240, 116, LEFT]]],
    [6, "Mordecai is Jewish, so Haman makes a cruel plan to destroy all the Jewish people. The king lets him do it.", "palace_throne", [["king_red", 112, 122], ["man_blue_angry", 232, 114, LEFT]]],
    [13, "Riders take the terrible letters all over the kingdom, and the people of the city are upset.", "ancient_city_street", [["horse", 82, 108, { y: 190 }], ["young_woman_crying_rust", 196, 108, LEFT], ["man_green_sad", 262, 110, LEFT], ["boy_scared", 322, 80, LEFT]]],
  ]],
  "EST.4": ["Mordecai asks Queen Esther to help her people", [
    [1, "Mordecai hears about the plan. He tears his clothes, puts on rough cloth and cries out loud in the city.", "ancient_city_street", [["man_green_sad", 180, 122, cries]]],
    [4, "Esther is very worried. She sends a helper to find out what is wrong.", "persian_palace_room", [["esther_worried", 128, 118], ["servant_male_jug", 242, 108, LEFT]]],
    [8, "Mordecai asks Esther to go to the king. But nobody may go to him without being called. She could die!", "persian_palace_room", [["servant_male_jug", 110, 108], ["esther_worried", 228, 118, LEFT]]],
    [14, "Mordecai says that perhaps she became queen for a time like this.", "ancient_fortress_gate", [["man_green", 138, 120], ["servant_male_jug", 240, 108, LEFT]]],
    [15, "Esther asks all her people to go without food for three days. Then she will go to the king, even if it costs her life.", "persian_palace_room", [["esther_resolute", 180, 122]], { light: 180 }],
  ]],
  "EST.5": ["Esther goes to the king, and he welcomes her", [
    [1, "Esther puts on her royal robes and stands where the king can see her. She has not been called.", "palace_throne", [["king_red", 104, 124], ["esther_worried", 252, 116, LEFT]]],
    [2, "The king is glad to see her! He holds out his gold scepter, and she comes near and touches it.", "palace_throne", [["king_red", 128, 124], ["esther_relieved", 226, 116, LEFT]]],
    [3, "He asks what she would like. Esther invites the king and Haman to a dinner, and then to another one the next day.", "persian_palace_room", [["esther", 80, 114], ["king_red", 184, 116, LEFT], ["man_blue", 272, 110, LEFT]], { front: table(190, 198, 220) }],
    [9, "Haman goes home happy, until he sees Mordecai, who will not stand up for him. He is so angry that he plans to have him killed.", "ancient_fortress_gate", [["man_blue_angry", 122, 118, { mood: "blush" }], ["man_green", 244, 116, LEFT]]],
  ]],
  "EST.6": ["The king cannot sleep, and Mordecai is honored", [
    [1, "That night the king cannot sleep, so someone reads to him. He hears that Mordecai once saved his life.", "palace_night", [["king_red", 122, 120], ["youth_rust", 232, 100, LEFT]]],
    [4, "Haman comes in. The king asks what to do for a man he wants to honor. Haman thinks the king means him!", "palace_throne", [["king_red", 116, 122], ["man_blue", 236, 114, LEFT]]],
    [10, "But it is for Mordecai! Now he rides the king’s own horse, and Haman has to lead him through the city.", "ancient_city_street", [["horse", 180, 128, { y: 194 }], ["man_green", 176, 88, { y: 134, shade: false }], ["man_blue_angry", 292, 112, angryLeft]]],
    [12, "Mordecai goes back to the king’s gate. Haman hurries home, very upset.", "ancient_fortress_gate", [["man_green", 252, 116, LEFT], ["man_blue_sad", 92, 112, LEFT]]],
  ]],
  "EST.7": ["Esther tells the king the truth", [
    [1, "At the second dinner, the king asks Esther once more what she would like.", "persian_palace_room", [["king_red", 92, 118], ["esther", 186, 114, LEFT], ["man_blue", 278, 110, LEFT]], { front: table(190, 198, 220) }],
    [3, "Esther asks the king to save her life, and the lives of her people. Someone is planning to destroy them all.", "persian_palace_room", [["esther_worried", 126, 118], ["king_red", 238, 120, { flip: true, becomes: "king_red_sad" }]]],
    [5, "The king asks who would dare to do that. Esther points to Haman, and Haman is terrified.", "persian_palace_room", [["esther_resolute", 68, 114], ["king_red_angry", 170, 120, { mood: "blush" }], ["man_blue_sad", 284, 112, { flip: true, mood: "pale" }]]],
    [9, "Haman is punished, and he can never hurt Mordecai or his people.", "palace_throne", [["king_red", 122, 122], ["esther_relieved", 234, 116, LEFT]]],
  ]],
  "EST.8": ["Esther’s people are saved", [
    [1, "The king gives Mordecai the ring that he took back from Haman. Now Mordecai will help the king.", "palace_throne", [["king_red", 102, 122], ["man_green", 212, 114, LEFT], ["esther_relieved", 300, 112, LEFT]]],
    [3, "But Haman’s letters are still out there. Esther falls at the king’s feet and cries. She asks him to stop the cruel plan.", "persian_palace_room", [["king_red", 114, 122], ["esther_worried", 228, 116, criesLeft]]],
    [9, "The king lets them write new letters, so that the Jewish people may protect themselves. Riders hurry off on fast horses!", "ancient_fortress_gate", [["horse", 122, 116, { y: 190 }], ["horse", 236, 116, { y: 192 }], ["youth_rust", 318, 94, LEFT]]],
    [15, "Mordecai comes out in royal robes, and the whole city shouts for joy.", "ancient_city_street", [["mordecai_royal", 130, 118], ["esther_relieved", 214, 112, LEFT], ["girl_joyful", 276, 84, LEFT], ["old_man_joyful", 326, 106, LEFT], ["young_woman_joyful_blue", 58, 106]]],
  ]],
  // The prophets
  "JER.1": ["God calls young Jeremiah", [
    [4, "God tells Jeremiah that He knew him before he was born, and chose him to speak for Him.", "hills_dusk", [["youth_rust", 180, 118]], { light: 180 }],
    [6, "Jeremiah says that he does not know how to speak. He is too young!", "hill_country_olive_fig_trees", [["youth_rust_sad", 180, 116]]],
    [7, "God tells him not to say that. He should not be afraid, for God will be with him.", "hill_country_olive_fig_trees", [["youth_rust", 180, 116]], { light: 180 }],
    [9, "God puts His words in Jeremiah’s mouth.", "hills_dusk", [["youth_rust", 180, 118]], { light: 180 }],
    [17, "He will make Jeremiah strong, like a city with a wall. People will fight against him, but they will not win.", "ancient_fortress_gate", [["youth_rust", 180, 118]]],
  ]],
  "JER.29": ["A letter to people far from home", [
    [1, "Jeremiah writes a letter to the people who were taken away to Babylon.", "home_room", [["elder_red", 130, 118], ["scroll_open", 192, 46, { y: 192, loop: "" }], ["youth_rust", 254, 98, LEFT]]],
    [5, "He tells them to build houses, plant gardens and have families there.", "flat_roof_home", [["man_green", 130, 110], ["young_woman_joyful_gold", 206, 106, LEFT], ["vegetable_basket", 262, 58, { y: 194, loop: "" }], ["girl_joyful", 316, 82, LEFT]]],
    [7, "They should pray for the city where they live, and do good there.", "home_night", [["paul_praying", 136, 104], ["old_woman_standing", 230, 106, LEFT]], { light: 136 }],
    [10, "After seventy years, God will bring them home. He has good plans for them, to give them hope.", "desert_road_dawn", [["elder_red", 250, 110], ["young_woman_joyful_gold", 188, 106], ["girl_joyful", 134, 82], ["camel", 58, 104]]],
    [13, "When they look for God with all their heart, they will find Him.", "hills_dusk", [["young_man_kneeling_rust", 180, 116]], { light: 180 }],
  ]],
  "JER.36": ["The king burns Jeremiah’s scroll, and he writes it again", [
    [1, "God tells Jeremiah to write down all His words. Jeremiah says them out loud, and Baruch writes them on a scroll.", "home_room", [["elder_red", 118, 118], ["youth_rust", 234, 106, LEFT], ["scroll_open", 180, 46, { y: 192, loop: "" }]]],
    [8, "Baruch reads the scroll in God’s temple, so that everyone can hear and turn back to God.", "temple_courtyard", [["youth_rust", 112, 106], ["man_blue", 214, 108, LEFT], ["young_woman_standing_rust", 272, 104, LEFT], ["man_green", 328, 106, LEFT]]],
    [21, "The king sits by his fire. He cuts up the scroll and burns it, piece by piece. He is not afraid at all.", "stone_hall", [["king_red_angry", 110, 122, { mood: "blush" }], ["campfire", 180, 62, { y: 194, loop: "flicker" }], ["scroll_open", 226, 44, { y: 190, loop: "" }], ["youth_rust_sad", 286, 106]]],
    [27, "But nobody can destroy God’s words. Jeremiah and Baruch write them all again, and add even more.", "home_night", [["elder_red", 118, 118], ["youth_rust", 234, 106, LEFT], ["scroll", 180, 44, { y: 192, loop: "" }], ["oil_lamp", 306, 44, { y: 190, loop: "" }]], { light: 180 }],
  ]],
  "JER.38": ["Ebed-melech pulls Jeremiah out of the well", [
    [1, "Some leaders do not like what Jeremiah says. They let him down into a deep well with no water in it, only mud.", "ancient_city_street", [["cistern", 176, 104, { loop: "" }], ["elder_red_sad", 176, 88, { y: 150, shade: false }], ["reuben", 82, 108], ["levi", 278, 110, LEFT]]],
    [7, "A man from Cush named Ebed-melech hears about it. He goes to the king and says that this is wrong.", "ancient_fortress_gate", [["ethiopian_eunuch", 118, 116], ["king_red", 232, 120, LEFT]]],
    [11, "He lets down ropes, with soft old rags to put under Jeremiah’s arms so that the ropes will not hurt him.", "ancient_city_street", [["cistern", 176, 104, { loop: "" }], ["elder_red_sad", 176, 88, { y: 150, shade: false }], ["ethiopian_eunuch", 276, 114, LEFT], ["man_green", 86, 106]]],
    [13, "They pull Jeremiah up, out of the well. He stays in the courtyard of the guard.", "ancient_city_street", [["cistern", 84, 92, { loop: "" }], ["elder_red", 172, 116], ["ethiopian_eunuch", 264, 114, LEFT]]],
  ]],
  "DAN.2": ["God shows Daniel the king’s dream", [
    [1, "King Nebuchadnezzar has a dream that troubles him. He wants his wise men to tell him what he dreamed, and what it means.", "palace_night", [["nebuchadnezzar_startled", 180, 122]]],
    [10, "Nobody can do it! The king is so angry that he orders all the wise men to be killed, and that means Daniel too.", "palace_throne", [["nebuchadnezzar_angry", 122, 124, { mood: "blush" }], ["elder_red_sad", 236, 110, LEFT], ["man_green_sad", 302, 108, LEFT]]],
    [17, "Daniel and his three friends pray. In the night, God shows Daniel the dream, and Daniel thanks Him.", "upper_room_windows", [["daniel_kneeling_prayer", 72, 112], ["shadrach_calm", 158, 104], ["meshach_calm", 226, 104], ["abednego_calm", 294, 104]], { light: 72 }],
    [27, "Daniel tells the king that no wise man can explain it, but there is a God in heaven who can. The king saw a big statue, and a stone that broke it.", "daniel_interprets_statue_dream", []],
    [46, "The king says that Daniel’s God is the God of gods. He puts Daniel in charge of many things.", "palace_throne", [["nebuchadnezzar_awed", 122, 122], ["daniel_standing", 236, 112, LEFT]]],
  ]],
  "DAN.4": ["A proud king learns to be humble", [
    [4, "King Nebuchadnezzar dreams of a huge tree that is cut down. Daniel tells him that he is the tree, and that he should turn away from doing wrong.", "palace_throne", [["daniel_serious", 112, 116], ["nebuchadnezzar_startled", 240, 122, LEFT]]],
    [28, "A year later the king walks on his roof. He says that he made this great city all by himself.", "ancient_fortress_gate", [["nebuchadnezzar_angry", 180, 118]]],
    [31, "He loses his kingdom that very hour, just as God said.", "ancient_fortress_gate", [["nebuchadnezzar_startled", 180, 118]]],
    [33, "For a long time he lives outside like an animal, and eats grass like an ox.", "green_pasture", [["ox", 126, 104], ["grass", 226, 72, { y: 196, loop: "sway" }]], { hush: true }],
    [34, "At last he looks up to heaven, and his mind comes back. He praises God, the King of heaven, and he gets his kingdom back.", "desert_road_dawn", [["nebuchadnezzar_awed", 180, 122]], { light: 180 }],
  ]],
  "HAG.1": ["Time to build God’s house", [
    [2, "The people live in nice houses, but God’s house is still broken down. They say that it is not time to build it yet.", "ancient_city_street", [["man_blue", 94, 110], ["young_woman_standing_gold", 162, 106], ["stones", 270, 116, { loop: "" }]]],
    [5, "The prophet Haggai tells them to think about it. They plant a lot, but they never have enough.", "ancient_city_street", [["elder_red", 112, 118], ["man_blue_sad", 218, 108, LEFT], ["young_woman_standing_gold", 282, 106, LEFT]]],
    [12, "The people listen. God says that He is with them.", "ancient_city_street", [["elder_red", 104, 116], ["man_blue", 204, 108, LEFT], ["man_green", 272, 108, LEFT], ["youth_rust", 326, 94, LEFT]], { light: 180 }],
    [14, "Everyone goes to work on God’s house!", "ancient_city_street", [["stones", 196, 110, { loop: "" }], ["man_green", 96, 112], ["man_blue", 296, 108, LEFT]]],
  ]],
};

const pagesOf = (pages) =>
  pages.map(([from, words, ...scene]) => ({ from, words, seconds: Math.max(8, Math.round(words.length / 13)), parts: drawScene(scene) }));

// By chapter, for STORIES (js/art/art.js) and MOVING_STORIES (moving-stories.js).
export const FULL_STORIES = Object.fromEntries(
  Object.entries({ ...OLD_TESTAMENT, ...NEW_TESTAMENT }).map(([chapter, [caption, pages]]) => {
    const name = `full-${chapter.replace(".", "-").toLowerCase()}`;
    const words = pages.map(([from, said]) => ({ from, words: said }));
    return [chapter, { caption, pages: words, draw: () => storybook(chapter, name, caption, pagesOf(pages)) }];
  }),
);
