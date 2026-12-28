// The kids' storybooks told page by page with the painted people and places, one entry per chapter.
// Each page follows its passage. God is never drawn as a person.
//   "BOOK.chapter": [name for screen readers, [page, page ...]]
//   page: [first verse, words, painted place, people and things, options], drawn like a one-scene story
//   (js/art/pages-short-stories.js)
import { storybook } from "./picture-book.js";
import { NEW_TESTAMENT } from "./pages-full-stories-new.js";
import { drawScene } from "./pages-short-stories.js";
import { altar, cityWall, shaded, table, tent } from "./scenery.js";

const LEFT = { flip: true };
const cries = { mood: "cry" };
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
  "GEN.26": ["Isaac keeps digging wells, and he makes peace", [
    [12, "God blesses Isaac. He has big crops and many sheep and cows. His neighbors are jealous, and they fill his wells with dirt.", "hill_country_olive_fig_trees", [["isaac", 128, 116], ["wheat_and_barley", 56, 88, { y: 194, loop: "sway" }], ["lamb", 206, 54, { y: 194 }], ["man_green_sad", 292, 112, LEFT]]],
    [17, "Isaac moves away and digs a new well, but others say the water is theirs. He digs another, and they quarrel about that one too.", "wilderness_desert_road", [["cistern", 188, 96, { loop: "" }], ["isaac_sad", 96, 114], ["man_green_sad", 262, 112, LEFT], ["elisha_sad", 324, 106, LEFT]]],
    [22, "Isaac does not fight. He moves on and digs again, and this time nobody quarrels. Now there is room for everyone!", "wilderness_desert_road", [["cistern", 188, 96, { loop: "" }], ["isaac", 96, 118], ["youth_rust", 270, 96, LEFT], ["girl_joyful", 322, 82, LEFT]]],
    [24, "That night the LORD tells Isaac not to be afraid. Isaac builds an altar and prays.", "hills_night", [["isaac", 108, 116]], { behind: altar(216, 186, 1), light: 180 }],
    [26, "The king comes to make peace. Isaac makes a feast for him, and they promise not to hurt each other.", "hills_dusk", [["isaac", 82, 114], ["king_red", 284, 118, LEFT], ["flatbread_plate", 182, 44, { y: 190, loop: "" }]], { behind: CLOTH }],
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
  // Samuel, Kings and Chronicles
  "1SA.2": ["Hannah thanks God, and brings Samuel a little robe each year", [
    [1, "Hannah prays and thanks God. He heard her, and she is full of joy.", "ancient_temple_interior", [["hannah", 180, 124]], { light: 180 }],
    [11, "Young Samuel stays with Eli the priest and serves the LORD.", "ancient_temple_interior", [["elder_red", 124, 118], ["samuel_boy", 220, 98, LEFT]]],
    [18, "Every year his mother makes him a little robe and brings it to him.", "ancient_temple_interior", [["hannah", 112, 118], ["samuel_boy", 214, 98, LEFT], ["elder_red", 300, 112, LEFT]]],
    [21, "God gives Hannah three more sons and two daughters. Samuel grows up, and God and people are pleased with him.", "hills_dusk", [["hannah", 104, 118], ["boy_standing", 188, 84], ["girl_joyful", 236, 82], ["samuel_boy", 294, 98, LEFT]]],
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
  "1SA.18": ["Jonathan is David’s friend, and King Saul grows jealous", [
    [1, "Jonathan loves David as much as he loves himself. He gives David his own robe, his sword, his bow and his belt.", "david_jonathan_friendship", []],
    [6, "David wins his battles, and the women come out singing and dancing. They praise David even more than King Saul.", "ancient_fortress_gate", [["young_woman_joyful_blue", 74, 108], ["young_woman_joyful_gold", 140, 106], ["girl_joyful", 194, 84], ["david", 274, 114, LEFT]]],
    [8, "Saul is angry and jealous. From then on he watches David closely.", "stone_hall", [["saul_angry", 116, 122, { mood: "blush" }], ["david", 250, 108, LEFT]]],
    [10, "One day, while David is playing the harp, Saul throws a spear at him. David gets out of the way, two times!", "stone_hall", [["saul_sad_on_throne", 96, 122], ["david", 274, 112, { flip: true, becomes: "david_sad" }]]],
    [28, "Saul is afraid of David, because he can see that the LORD is with him.", "hills_dusk", [["david", 180, 122]], { light: 180 }],
  ]],
  "1SA.20": ["Jonathan warns his friend David with a secret sign", [
    [1, "David asks Jonathan why King Saul wants to hurt him. Jonathan promises to help.", "hills_dusk", [["david", 126, 114], ["young_man_standing_blue", 224, 116, LEFT]]],
    [18, "They plan a secret sign. Jonathan will shoot arrows near the big stone where David is hiding.", "green_pasture", [["young_man_standing_blue", 106, 116], ["stones", 266, 112, { loop: "" }], ["david", 324, 92, LEFT]]],
    [27, "Saul is very angry with Jonathan for helping David. Now Jonathan knows that David is in danger.", "stone_hall", [["saul_angry", 116, 122, { mood: "blush" }], ["young_man_troubled_blue", 244, 114, LEFT]]],
    [35, "Jonathan shoots an arrow past the boy who helps him, and calls out that it is farther on. That is the sign to run.", "green_pasture", [["young_man_standing_blue", 88, 116], ["boy_standing", 194, 82], ["stones", 300, 104, { loop: "" }]]],
    [41, "The two friends hug and cry. They promise to be friends always, and David goes away.", "green_pasture", [["young_man_troubled_blue", 128, 114, { mood: "cry" }], ["david", 214, 112, { flip: true, becomes: "david_sad", mood: "cry" }], ["stones", 308, 84, { loop: "" }]]],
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
  "2SA.9": ["David is kind to Mephibosheth", [
    [1, "King David asks if anyone is left in Saul’s family. He wants to be kind to them, for his friend Jonathan’s sake.", "stone_hall", [["david_king_standing", 116, 122], ["elder_red", 236, 112, LEFT]]],
    [3, "Jonathan has a son named Mephibosheth, and he cannot walk. David sends for him.", "home_room_2", [["sick_man_sitting_begging", 142, 110], ["man_blue", 246, 112, LEFT]]],
    [6, "Mephibosheth bows down. David tells him not to be afraid, and gives him back his grandfather’s land.", "stone_hall", [["david_king_joyful", 112, 122], ["sick_man_sitting_begging", 224, 112, LEFT]]],
    [11, "From then on Mephibosheth always eats at the king’s table, like one of the king’s own sons.", "stone_hall", [["david_king_joyful", 88, 118], ["youth_rust", 166, 100], ["girl_joyful", 226, 88, LEFT], ["young_man_joyful_rust", 288, 104, LEFT]], { front: table(184, 198, 240) }],
  ]],
  "1KI.10": ["The queen of Sheba visits King Solomon", [
    [1, "The queen of Sheba hears about Solomon. She comes a long way, with camels carrying spices, gold and jewels.", "wilderness_desert_road", [["camel", 74, 112], ["queen_of_sheba", 178, 116], ["young_woman_standing_gold", 254, 106], ["camel", 322, 100, { y: 180 }]]],
    [2, "She asks King Solomon hard questions, and he answers every one.", "queen_sheba_visits_solomon", []],
    [6, "The queen can hardly believe how wise he is. She praises the LORD, who made Solomon king.", "palace_throne", [["solomon", 120, 122], ["queen_of_sheba_joyful", 240, 118, LEFT]]],
    [13, "Solomon gives her everything she asks for, and she travels home.", "desert_road_dawn", [["queen_of_sheba_joyful", 186, 116], ["camel", 92, 112], ["young_woman_standing_gold", 262, 106]]],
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
  "2CH.20": ["King Jehoshaphat prays, and the singers go first", [
    [1, "A big army is coming, and King Jehoshaphat is afraid. He asks God for help.", "ancient_city_street", [["youth_rust_sad", 84, 98], ["king_red", 196, 120, { flip: true, becomes: "king_red_sad" }], ["man_green_sad", 288, 108, LEFT]]],
    [5, "All the people come, even the little children. The king prays: we do not know what to do, but we are looking to You.", "temple_courtyard", [["young_man_kneeling_rust", 66, 96], ["king_red", 160, 120], ["young_woman_standing_gold", 238, 106, LEFT], ["boy_standing", 286, 80, LEFT]], { light: 160 }],
    [14, "God’s Spirit speaks through a man named Jahaziel. He tells them not to be afraid, for the battle is God’s.", "temple_courtyard", [["man_blue", 112, 116], ["king_red", 216, 118, LEFT], ["elder_red", 294, 110, LEFT]]],
    [21, "In the morning, singers walk out in front of the army, thanking the LORD. God wins the battle.", "wilderness_desert_road", [["young_man_joyful_rust", 270, 112], ["man_green", 206, 106], ["harp", 320, 50, { y: 192, loop: "" }], ["king_red", 128, 118], ["soldier_standing", 56, 110]]],
    [27, "They go home to Jerusalem full of joy, with harps and trumpets, to God’s house.", "ancient_city_street", [["king_red", 98, 118], ["harp", 160, 56, { y: 192, loop: "" }], ["young_woman_joyful_gold", 220, 108, LEFT], ["girl_joyful", 276, 84, LEFT], ["old_man_joyful", 326, 106, LEFT]]],
  ]],
  // Nehemiah and Esther
  "NEH.1": ["Nehemiah cries for Jerusalem and prays", [
    [1, "Nehemiah works for the king of Persia, far from home. His brother comes from Jerusalem to see him.", "persian_palace_room", [["man_green", 120, 118], ["man_blue", 234, 110, LEFT]]],
    [3, "The news is sad. The walls of Jerusalem are broken down, and the gates are burned. Nehemiah sits down and cries.", "palace_night", [["man_green_sad", 126, 122, cries], ["man_blue_sad", 242, 110, LEFT]]],
    [5, "For days he does not eat, and he prays. He asks God to forgive His people, and to help him when he talks to the king.", "palace_night", [["man_green_sad", 180, 122]], { light: 180 }],
  ]],
  "NEH.8": ["Ezra reads God’s Law, and the people are glad", [
    [1, "Ezra reads God’s Law out loud from early morning until noon. Men, women and children stand and listen.", "ezra_reads_law", []],
    [7, "Helpers walk among the people and explain the words, so that everyone can understand.", "ancient_city_street", [["youth_rust", 84, 98], ["young_woman_standing_rust", 154, 106, LEFT], ["boy_standing", 206, 80, LEFT], ["elder_red", 268, 110], ["man_blue", 330, 104, LEFT]]],
    [9, "The people cry when they hear God’s words. Nehemiah and Ezra tell them not to be sad, for the joy of the LORD makes them strong.", "ancient_city_street", [["man_green", 68, 114], ["elder_red", 136, 112], ["young_woman_crying_plum", 228, 106, criesLeft], ["youth_rust_sad", 294, 94, criesLeft]]],
    [12, "They go home to eat and drink, and to share with people who have nothing.", "flat_roof_home", [["young_woman_joyful_gold", 176, 106], ["flatbread_plate", 224, 44, { loop: "" }], ["old_woman_standing", 276, 106, LEFT], ["girl_joyful", 326, 82, LEFT]]],
    [14, "They make little huts out of branches and live in them for seven days, to remember how God cared for them. Everyone is very happy.", "hill_country_olive_fig_trees", [["old_man_joyful", 68, 108], ["tree_grove", 186, 110, { y: 178, loop: "sway" }], ["girl_joyful", 156, 84, { y: 196 }], ["boy_standing", 214, 82, { y: 196, flip: true }], ["young_woman_joyful_blue", 294, 108, LEFT]]],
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
