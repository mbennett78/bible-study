// More pages for the stories in pages-old-testament.js and pages-new-testament.js, so each one is long
// enough to be a little book. They join the story in the order of its verses.
//   "BOOK.chapter": [[first verse, words, painted place, people and things, options] ...], drawn like a
//   one-scene story (js/art/pages-short-stories.js)
// `starts` says where the first page of the older story starts now, when new pages come before it.
import { GOLD_STATUE } from "./pages-old-testament.js";
import { pagesOf } from "./pages-short-stories.js";
import { tent } from "./scenery.js";

const LEFT = { flip: true };

const MORE_SCENES = {
  "GEN.4": { starts: { 1: 3 }, pages: [
    [1, "Adam and Eve have two sons, Cain and Abel. Cain grows food in the field, and Abel takes care of sheep.", "green_pasture", [["james_son_of_zebedee", 84, 112], ["vegetable_basket", 142, 52, { y: 194, loop: "" }], ["reuben", 236, 114, LEFT], ["lamb", 296, 58, { y: 194 }]]],
    [6, "God asks Cain why he is angry. He tells Cain to do what is right.", "hill_country_olive_fig_trees", [["james_son_of_zebedee", 180, 116]], { light: 180 }],
  ] },
  "GEN.11": { starts: { 1: 4 }, pages: [
    [1, "Everyone in the world speaks the same language.", "green_pasture", [["man_green", 70, 114], ["young_woman_joyful_gold", 146, 108], ["boy_standing", 210, 86], ["joshua", 286, 116, LEFT]]],
    [2, "They come to a wide plain, and they settle there.", "wilderness_desert_road", [["man_green", 176, 112], ["young_woman_standing_gold", 238, 106], ["camel", 312, 96]], { behind: tent(84, 170, 0.8) }],
    [3, "“Come, let us make bricks,” they say. They want to build a city, with a tower that reaches up to the sky.", "desert_road_dawn", [["joshua", 96, 116], ["stones_bare", 180, 78, { y: 194, loop: "" }], ["man_green", 268, 114, LEFT]]],
  ] },
  "GEN.24": { starts: { 1: 11 }, pages: [
    [1, "Abraham is very old. He sends his servant far away, to his own family, to find a wife for his son Isaac.", "hills_dusk", [["abraham", 172, 120], ["elder_red", 268, 112, LEFT]], { behind: tent(76, 170, 0.8) }],
    [28, "Rebekah runs home and tells her family. Her brother Laban brings the servant to their house.", "home_room", [["rebekah", 84, 110], ["man_green", 186, 114, LEFT], ["elder_red", 284, 110, LEFT]]],
    [58, "“Will you go with this man?” they ask Rebekah. “I will go,” she says.", "home_room_2", [["old_woman_standing", 78, 108], ["man_green", 156, 114], ["rebekah", 262, 112, LEFT]]],
  ] },
  "NUM.22": { pages: [
    [20, "God lets Balaam go with them, but Balaam must do only what God tells him.", "home_night", [["elder_red", 180, 118]], { light: 180 }],
    [35, "The angel tells Balaam to go on, but to say only what God tells him to say.", "wilderness_desert_road", [["donkey", 70, 92], ["elder_red", 158, 114], ["angel_standing", 266, 126, LEFT]]],
  ] },
  "2SA.9": { pages: [
    [9, "David tells a servant named Ziba to work the land for Mephibosheth, so there will be food.", "hill_country_olive_fig_trees", [["david_king_standing", 118, 122], ["elder_red", 238, 112, LEFT]]],
  ] },
  "2KI.22": { starts: { 1: 8 }, pages: [
    [1, "Josiah becomes king when he is only eight years old. He does what is right in God’s eyes.", "palace_throne", [["boy_standing", 180, 104]]],
    [3, "When Josiah has grown up, he has God’s temple repaired.", "temple_courtyard", [["solomon", 84, 118], ["man_blue", 204, 110, LEFT], ["stones_bare", 256, 60, { y: 194, loop: "" }], ["youth_rust", 306, 96, LEFT]]],
  ] },
  "DAN.3": { starts: { 1: 8 }, pages: [
    [1, "King Nebuchadnezzar sets up a giant gold statue. When the music plays, everyone must bow down to it.", "wilderness_desert_road", [["nebuchadnezzar_awed", 150, 116], ["harp", 214, 60, { y: 192, loop: "" }], ["young_man_kneeling_rust", 296, 92, LEFT]], { behind: GOLD_STATUE }],
    [16, "They tell the king that God can save them from the fire. Even if He does not, they will not bow to the statue.", "stone_hall", [["nebuchadnezzar_angry", 74, 118], ["shadrach_calm", 176, 104, LEFT], ["meshach_calm", 242, 104, LEFT], ["abednego_calm", 308, 104, LEFT]]],
  ] },
  "MAT.21": { pages: [
    [6, "They find the donkey and her colt, just as Jesus said, and they bring them to Him.", "ancient_city_street", [["peter", 72, 112], ["donkey", 158, 98], ["donkey_foal", 226, 74], ["john_apostle", 304, 110, LEFT]]],
    [10, "The whole city asks, “Who is this?” The crowds answer, “This is Jesus, the prophet from Nazareth in Galilee.”", "ancient_fortress_gate", [["elder_red", 62, 108], ["young_woman_joyful_gold", 134, 108], ["girl_joyful", 196, 86], ["old_man_joyful", 254, 108, LEFT], ["man_green", 318, 110, LEFT]]],
  ] },
  "MRK.2": { pages: [
    [3, "Four men bring a man who cannot walk. But they cannot get to Jesus, because of the crowd.", "ancient_city_street", [["man_green_sad", 54, 108], ["young_man_troubled_gold", 116, 104], ["sick_man_lying_on_mat", 188, 92, { y: 196 }], ["man_blue_sad", 262, 108, LEFT], ["youth_rust_sad", 322, 98, LEFT]]],
    [12, "Everyone is amazed. They praise God, for they have never seen anything like this!", "flat_roof_home", [["old_man_joyful", 74, 110], ["sick_man_standing_joyful", 168, 112], ["young_woman_joyful_gold", 244, 108, LEFT], ["girl_joyful", 306, 86, LEFT]]],
  ] },
  "LUK.19": { starts: { 1: 3 }, pages: [
    [1, "Jesus comes to Jericho. A very rich man named Zacchaeus lives there. He is a chief tax collector.", "ancient_fortress_gate", [["jesus", 104, 120], ["zacchaeus_joyful", 256, 92, LEFT]]],
    [6, "Zacchaeus hurries down and welcomes Jesus. But some people grumble, because they call Zacchaeus a sinner.", "ancient_city_street", [["jesus", 84, 120], ["zacchaeus_joyful", 160, 90, LEFT], ["elder_red_sad", 252, 110, LEFT], ["man_blue_angry", 318, 108, LEFT]]],
  ] },
  "JHN.2": { pages: [
    [9, "The master of the feast tastes it. “But you have saved the fine wine until now!” he says to the bridegroom.", "home_room_2", [["old_man_joyful", 122, 114], ["young_man_standing_gold", 238, 110, LEFT]]],
  ] },
  "JHN.4": { pages: [
    [40, "Many people in her town believe in Jesus. They ask Him to stay, and He stays with them for two days.", "ancient_city_street", [["jesus", 88, 120], ["young_woman_standing_rust", 172, 108, LEFT], ["man_green", 242, 110, LEFT], ["young_woman_joyful_blue", 308, 106, LEFT]]],
  ] },
  "JHN.6": { pages: [
    [8, "Andrew tells Jesus about a boy with five loaves and two small fish. “But what difference will these make among so many?”", "hill_country_olive_fig_trees", [["jesus", 84, 120], ["andrew", 186, 114, LEFT], ["samuel_boy", 262, 88, LEFT], ["five_loaves_two_fish", 316, 52, { y: 196, loop: "" }]]],
  ] },
  "JHN.9": { pages: [
    [8, "His neighbors can hardly believe it is the same man. “I am the one,” he keeps telling them.", "ancient_city_street", [["young_woman_standing_gold", 66, 106], ["man_green", 130, 110], ["sick_man_standing_joyful", 218, 112, LEFT], ["old_woman_standing", 304, 104, LEFT]]],
    [24, "The leaders ask him about it again and again. He says, “I was blind, but now I see!”", "stone_hall", [["elder_red", 70, 114], ["man_blue_angry", 140, 112], ["sick_man_standing_joyful", 260, 112, LEFT]]],
  ] },
  "JHN.11": { starts: { 1: 17 }, pages: [
    [1, "Lazarus is very sick. His sisters, Mary and Martha, send word to Jesus.", "home_room", [["mary_of_bethany_grieving", 70, 106], ["sick_man_lying_on_mat", 180, 100, { y: 196, mood: "pale" }], ["martha_concerned", 290, 108, LEFT]]],
    [6, "Jesus loves Martha, Mary and Lazarus. He waits two days, and then He tells His disciples it is time to go to them.", "lake_dawn", [["jesus", 100, 120], ["peter", 206, 112, LEFT], ["thomas", 282, 110, LEFT]]],
  ] },
  "ACT.9": { starts: { 1: 3 }, pages: [
    [1, "Saul wants to put people who follow Jesus in prison. He sets out for the city of Damascus.", "ancient_fortress_gate", [["paul_sad", 144, 116], ["soldier_standing", 236, 112]]],
    [8, "Saul gets up, but he cannot see. The men lead him by the hand to Damascus. For three days he does not eat or drink.", "wilderness_desert_road", [["man_green_sad", 112, 112], ["paul_sad", 184, 112], ["man_blue_sad", 258, 110, LEFT]]],
    [20, "Saul is baptized. Right away he begins to tell people that Jesus is the Son of God.", "ancient_city_street", [["paul", 96, 116], ["young_woman_standing_gold", 200, 106, LEFT], ["man_green", 262, 110, LEFT], ["boy_standing", 320, 84, LEFT]]],
  ] },
  "ACT.12": { starts: { 1: 6, 12: 16 }, pages: [
    [1, "King Herod puts Peter in prison, and many soldiers guard him.", "stone_hall", [["soldier_standing", 82, 116], ["peter_sad", 180, 108], ["soldier_standing", 278, 116, LEFT]], { dark: 0.3 }],
    [5, "Peter’s friends in the church keep praying to God for him.", "home_night", [["young_man_kneeling_rust", 92, 98], ["mary_sad", 180, 106], ["old_woman_standing", 272, 104, LEFT]]],
    [13, "Peter knocks at the gate of a house. A servant girl named Rhoda hears his voice. She is so happy that she forgets to let him in!", "home_night", [["servant_female_basket", 120, 104], ["peter", 266, 112, LEFT]]],
  ] },
  "ACT.16": { pages: [
    [30, "The jailer asks, “Sirs, what must I do to be saved?” They tell him, “Believe in the Lord Jesus and you will be saved, you and your household.”", "stone_hall", [["joshua_sad", 96, 114], ["paul", 214, 114, LEFT], ["silas", 292, 112, LEFT]], { dark: 0.2 }],
  ] },
};

// For one chapter: where its first pages start now, and the pages that join it.
export const moreScenes = (chapter) => {
  const { starts = {}, pages = [] } = MORE_SCENES[chapter] || {};
  return { starts, pages: pagesOf(pages).map((page) => ({ ...page, joins: true })) };
};
