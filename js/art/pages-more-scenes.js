// More pages for the stories in pages-old-testament.js and pages-new-testament.js, so each one is long
// enough to be a little book. They join the story in the order of its verses.
//   "BOOK.chapter": [[first verse, words, painted place, people and things, options] ...], drawn like a
//   one-scene story (js/art/pages-short-stories.js)
// `starts` says where the first page of the older story starts now, when new pages come before it.
import { GOLD_STATUE } from "./pages-old-testament.js";
import { feast, pagesOf, seated } from "./pages-short-stories.js";
import { boat, moon, sail, tent, tower, waves } from "./scenery.js";

const LEFT = { flip: true };
const TOWER = tower(180, 172, 4);

const MORE_SCENES = {
  "MRK.5": { starts: { 25: 28, 41: 41 }, pages: [
    [24, "Jesus goes with Jairus. A big crowd follows along and presses in all around Him.", "ancient_city_street", [["elder_red_sad", 60, 108], ["jesus", 138, 118], ["young_woman_standing_gold", 206, 106, LEFT], ["man_blue", 266, 108, LEFT], ["old_man_joyful", 322, 106, LEFT]]],
    [25, "In the crowd is a woman who has been sick for twelve years. She has spent all her money on doctors, but she has only gotten worse.", "ancient_city_street", [["young_woman_ill_rust", 180, 114]]],
    [30, "“Who touched My garments?” Jesus asks. He looks all around to see who it was.", "ancient_city_street", [["peter_open", 58, 108], ["jesus", 146, 120], ["man_blue", 226, 108, LEFT], ["young_woman_worried_rust", 300, 104, LEFT]]],
    [33, "The woman is shaking. She comes and tells Him everything. “Daughter,” Jesus says, “your faith has healed you. Go in peace and be free of your affliction.”", "ancient_city_street", [["jesus", 120, 120], ["young_woman_worried_rust", 236, 108, LEFT]], { light: 120 }],
    [39, "At the house everyone is crying loudly. “The child is not dead, but asleep,” Jesus tells them. They laugh at Him, so He sends them outside.", "home_room", [["girl_ill", 96, 141, { y: 198, loop: "" }], ["jesus_adult_solemn", 192, 118], ["old_woman_grieving", 262, 102, LEFT], ["man_blue_sad", 322, 106, LEFT]]],
    [43, "Her mother and father are amazed! Then Jesus tells them to give her something to eat.", "home_room", [["jesus", 70, 118], ["girl_joyful", 160, 90], ["bread_on_table", 226, 78, { y: 196, loop: "" }], ["elder_red", 306, 110, LEFT]]],
  ] },
  "1SA.25": { pages: [
    [2, "Nabal is a very rich man, with three thousand sheep and a thousand goats. He is not kind. But his wife, Abigail, is wise.", "green_pasture", [["reuben", 96, 114], ["young_woman_standing_plum", 178, 110], ["goat", 250, 70, { y: 190 }], ["lamb", 306, 56, { y: 194 }]]],
    [14, "A servant runs to tell Abigail. “They were a wall around us, both day and night,” he says about David’s men.", "flat_roof_home", [["youth_rust", 146, 98], ["young_woman_standing_plum", 240, 112, LEFT]]],
    [36, "Abigail goes home. Nabal is having a feast fit for a king, so she waits until morning to tell him what happened.", "home_night", [...seated(["man_blue", 96], ["reuben", 162], ["man_green", 228]), feast("feast_table", 164), ["young_woman_standing_plum", 328, 108, LEFT]]],
    [39, "Not long after that, Nabal dies. Then David asks Abigail to be his wife, and she says yes.", "hill_country_olive_fig_trees", [["david", 134, 116], ["young_woman_joyful_plum", 230, 112, LEFT]]],
  ] },
  "LUK.15": { starts: { 11: 13, 20: 21, 22: 24 }, pages: [
    [8, "He tells of a woman who has ten silver coins and loses one. She lights a lamp and sweeps the whole house until she finds it. Then she calls her friends to be glad with her.", "home_night", [["lamp_on_table", 92, 60, { y: 194, loop: "" }], ["young_woman_joyful_plum", 184, 112], ["old_woman_standing", 276, 106, LEFT]], { light: 150 }],
    [11, "“There was a man who had two sons,” Jesus says. The younger son asks for his share of all that his father owns. So the father divides it between them.", "home_room", [["man_green", 72, 110], ["elder_red_sad", 176, 116], ["youth_rust", 270, 100, LEFT]]],
    [17, "Then he thinks about home. Even his father’s servants have plenty of food. He will go back and say that he is sorry.", "desert_dusk", [["youth_rust_sad", 186, 108], ["piglet", 288, 56, { y: 196 }]], { behind: moon(300, 36) }],
    [19, "So he gets up and starts the long walk home.", "wilderness_desert_road", [["youth_rust_sad", 214, 104]]],
    [22, "“Father, I have sinned against heaven and against you,” he says. But his father calls to the servants, “Quick! Bring the best robe and put it on him.” He gives him a ring and sandals too.", "flat_roof_home", [["man_blue", 74, 108], ["elder_red", 176, 116], ["youth_rust_sad", 262, 100, LEFT]]],
    [25, "The older son is out in the field. He comes near the house and hears music and dancing. He asks a servant what is going on.", "hill_country_olive_fig_trees", [["man_green", 122, 114], ["man_blue", 236, 108, LEFT]]],
    [28, "He is angry, and he will not go in. So his father comes outside and pleads with him.", "flat_roof_home", [["elder_red_sad", 150, 116], ["man_green_angry", 252, 112, { flip: true, mood: "blush" }]]],
    [31, "“Son, you are always with me,” his father says, “and all that is mine is yours.” But they had to celebrate, for his brother “was lost and is found.”", "flat_roof_home", [["elder_red", 158, 116], ["man_green", 244, 112, LEFT]], { light: 200 }],
  ] },
  "MAT.1": { starts: { 1: 20, 24: 25 }, pages: [
    [18, "Mary is going to marry Joseph. She is going to have a baby, and the baby is from the Holy Spirit.", "flat_roof_home", [["joseph", 124, 112], ["mary", 240, 108, LEFT]]],
    [21, "“You are to give Him the name Jesus,” the angel says, “because He will save His people from their sins.”", "home_night", [["joseph_asleep", 118, 158, { y: 200, loop: "" }], ["angel_standing", 262, 124, { flip: true, y: 172, shade: false }]], { light: 262 }],
    [24, "Joseph wakes up. He does just what the angel told him, and he takes Mary home as his wife.", "home_room", [["joseph", 134, 114], ["mary", 232, 108, LEFT]]],
  ] },
  "MAT.2": { starts: { 9: 11, 13: 14 }, pages: [
    [2, "They come to Jerusalem and ask, “Where is the One who has been born King of the Jews? We saw His star in the east and have come to worship Him.”", "ancient_fortress_gate", [["joshua", 78, 108], ["man_blue", 146, 104], ["elder_red", 212, 104], ["soldier_standing", 304, 112, LEFT]]],
    [3, "King Herod hears about it, and he is troubled. All Jerusalem is troubled with him.", "palace_throne", [["king_red_sad", 180, 124]]],
    [5, "Herod asks the priests and teachers where the Christ will be born. “In Bethlehem in Judea,” they tell him. God’s prophet wrote it down long ago.", "palace_windows", [["king_red", 92, 120], ["zechariah_priest_neutral", 208, 112, LEFT], ["elder_red", 284, 108, LEFT]]],
    [7, "Herod meets the wise men in secret. He asks them to find the Child and come back to tell him. He says that he wants to worship Him too.", "palace_night", [["king_red", 86, 120], ["joshua", 194, 110, LEFT], ["man_blue", 256, 106, LEFT], ["elder_red", 318, 106, LEFT]]],
    [9, "The star goes ahead of them, until it stops over the place where the Child is. The wise men are so happy!", "hills_night", [["star", 262, 60, { loop: "glow" }], ["joshua", 84, 106], ["man_blue", 150, 102], ["elder_red", 214, 102]]],
    [12, "In a dream, God warns the wise men not to go back to Herod. So they go home by another road.", "desert_road_dawn", [["camel", 62, 96], ["joshua", 126, 108], ["man_blue", 200, 104], ["camel", 268, 90], ["elder_red", 318, 102]]],
    [13, "An angel comes to Joseph in a dream. “Get up!” he says. “Take the Child and His mother and flee to Egypt.” King Herod wants to hurt the Child.", "home_night", [["joseph_asleep", 118, 158, { y: 200, loop: "" }], ["angel_standing_serious", 262, 124, { flip: true, y: 172, shade: false }]], { light: 262 }],
    [19, "Later, King Herod dies. In Egypt, an angel comes to Joseph in another dream and tells him that it is safe to go home.", "home_night", [["joseph_asleep", 238, 158, { flip: true, y: 200, loop: "" }], ["angel_standing", 98, 124, { y: 172, shade: false }]], { light: 98 }],
    [21, "Joseph takes Jesus and Mary back to the land of Israel. They make their home in a town called Nazareth.", "flat_roof_home", [["joseph", 196, 112], ["boy_standing", 252, 62, LEFT], ["mary", 308, 106, LEFT]]],
  ] },
  "LUK.14": { pages: [
    [8, "“When you are invited to a wedding banquet, do not sit in the place of honor,” He says. Someone more important may come, and then you would have to move.", "home_room_2", [...seated(["elder_red", 88], ["man_green", 142], ["levi", 196], ["zechariah_priest_neutral", 254]), feast()]],
    [10, "Take the last place instead. Then the one who invited you may say, “Friend, move up to a better place.”", "home_room", [["old_man_joyful", 100, 114], ["youth_rust", 212, 100, LEFT], ["bread_on_table", 304, 84, { y: 196, loop: "" }]]],
    [13, "Jesus says, “But when you host a banquet, invite the poor, the crippled, the lame, and the blind, and you will be blessed.”", "home_room", [["jesus", 104, 120], ["elder_red", 214, 112, LEFT], ["reuben", 288, 108, LEFT]]],
    [18, "One says he must go and see a field that he bought. Another wants to try out his new oxen. Another has just gotten married. They all say, “Please excuse me.”", "hill_country_olive_fig_trees", [["man_green", 66, 110], ["ox", 158, 96], ["reuben", 246, 108], ["young_woman_joyful_gold", 306, 104, LEFT]]],
  ] },
  "GEN.4": { starts: { 1: 3 }, pages: [
    [5, "Cain is so angry that his face falls.", "hills_dusk", [["james_son_of_zebedee_angry", 112, 114], ["reuben", 262, 112, LEFT]]],
    [9, "“I do not know!” Cain answers. “Am I my brother’s keeper?” But God knows what Cain has done.", "desert_dusk", [["james_son_of_zebedee_angry", 180, 114]], { light: 180 }],
    [13, "Now the ground will not grow food for Cain, and he must wander from place to place. Cain is afraid. So God puts a mark on him, to keep others from hurting him.", "desert_dusk", [["james_son_of_zebedee_worried", 180, 114]]],
    [16, "Cain goes away and lives in a land called Nod, east of Eden.", "wilderness_desert_road", [["james_son_of_zebedee_worried", 236, 104]]],
    [1, "Adam and Eve have two sons, Cain and Abel. Cain grows food in the field, and Abel takes care of sheep.", "green_pasture", [["james_son_of_zebedee", 84, 112], ["vegetable_basket", 142, 52, { y: 194, loop: "" }], ["reuben", 236, 114, LEFT], ["lamb", 296, 58, { y: 194 }]]],
    [6, "God asks Cain why he is angry. He tells Cain to do what is right.", "hill_country_olive_fig_trees", [["james_son_of_zebedee_angry", 180, 116]], { light: 180 }],
  ] },
  "GEN.11": { starts: { 1: 4, 5: 7 }, pages: [
    [5, "The LORD comes down to see the city and the tower that the people are building.", "desert_road_dawn", [["stones_bare", 84, 70, { y: 194, loop: "" }], ["man_blue", 276, 108, LEFT], ["youth_rust", 326, 94, LEFT]], { light: 180, behind: TOWER }],
    [8, "So they stop building. God sends them out to live all over the earth.", "wilderness_desert_road", [["man_green", 64, 108], ["young_woman_standing_gold", 124, 104], ["camel", 208, 96], ["joshua", 302, 110]]],
    [9, "The city is called Babel, because that is where God mixed up the language of the whole world.", "desert_dusk", [["stones_bare", 262, 70, { y: 194, loop: "" }]], { behind: TOWER }],
    [1, "Everyone in the world speaks the same language.", "green_pasture", [["man_green", 70, 114], ["young_woman_joyful_gold", 146, 108], ["boy_standing", 210, 86], ["joshua", 286, 116, LEFT]]],
    [2, "They come to a wide plain, and they settle there.", "wilderness_desert_road", [["man_green", 176, 112], ["young_woman_standing_gold", 238, 106], ["camel", 312, 96]], { behind: tent(84, 170, 0.8) }],
    [3, "“Come, let us make bricks,” they say. They want to build a city, with a tower that reaches up to the sky.", "desert_road_dawn", [["joshua", 96, 116], ["stones_bare", 180, 78, { y: 194, loop: "" }], ["man_green", 268, 114, LEFT]]],
  ] },
  "GEN.24": { starts: { 1: 11 }, pages: [
    [1, "Abraham is very old. He sends his servant far away, to his own family, to find a wife for his son Isaac.", "hills_dusk", [["abraham", 172, 120], ["elder_red", 268, 112, LEFT]], { behind: tent(76, 170, 0.8) }],
    [28, "Rebekah runs home and tells her family. Her brother Laban brings the servant to their house.", "home_room", [["rebekah", 84, 110], ["man_green", 186, 114, LEFT], ["elder_red", 284, 110, LEFT]]],
    [58, "“Will you go with this man?” they ask Rebekah. “I will go,” she says.", "home_room_2", [["old_woman_standing", 78, 108], ["man_green", 156, 114], ["rebekah", 262, 112, LEFT]]],
  ] },
  "NUM.22": { starts: { 21: 31 }, pages: [
    [7, "The men come to Balaam with money. King Balak wants him to put a curse on God’s people.", "flat_roof_home", [["joshua", 112, 114], ["man_green", 222, 110, LEFT], ["man_blue", 294, 108, LEFT]]],
    [12, "That night God tells Balaam, “Do not go with them. You are not to curse this people, for they are blessed.” So Balaam sends the men home.", "home_night", [["joshua", 180, 118]], { light: 180 }],
    [15, "King Balak sends more men, and they are even more important. The king will make Balaam rich if he comes!", "flat_roof_home", [["joshua", 90, 114], ["judah", 192, 110, LEFT], ["man_green", 256, 108, LEFT], ["man_blue", 318, 106, LEFT]]],
    [23, "In the morning Balaam sets out on his donkey. The angel of the LORD stands in the road with a sword. The donkey sees him and runs off into a field, but Balaam cannot see him. He hits his donkey.", "green_pasture", [["donkey_worried", 122, 98], ["joshua_angry", 226, 112, LEFT]]],
    [25, "The angel stands between two walls. The donkey presses against the wall, and it hurts Balaam’s foot. He hits her again.", "hill_country_olive_fig_trees", [["donkey_worried", 134, 98], ["joshua_angry", 234, 112, LEFT]]],
    [28, "The third time, the donkey lies down. Then God lets her talk! “What have I done to you that you have beaten me these three times?” she asks.", "wilderness_desert_road", [["donkey_worried", 128, 104], ["joshua_angry", 240, 114, LEFT]]],
    [34, "“I have sinned,” Balaam says to the angel. He did not know that the angel was there. The donkey had kept him safe.", "wilderness_desert_road", [["donkey", 66, 92], ["joshua_sad", 152, 112], ["angel_standing_serious", 268, 126, LEFT]], { light: 268 }],
    [36, "King Balak comes out to meet Balaam. But Balaam tells him that he can only say what God gives him to say.", "ancient_fortress_gate", [["king_red", 106, 120], ["joshua", 226, 112, LEFT]]],
    [20, "God lets Balaam go with them, but Balaam must do only what God tells him.", "home_night", [["joshua", 180, 118]], { light: 180 }],
    [35, "The angel tells Balaam to go on, but to say only what God tells him to say.", "wilderness_desert_road", [["donkey", 70, 92], ["joshua", 158, 114], ["angel_standing_serious", 266, 126, LEFT]]],
  ] },
  "2SA.9": { pages: [
    [4, "“Where is he?” the king asks. He is far away, in a place called Lo-debar. So David sends for him and has him brought to Jerusalem.", "ancient_fortress_gate", [["man_blue", 112, 110], ["sick_man_sitting_begging", 222, 106, LEFT]]],
    [7, "“Do not be afraid,” David says, “for surely I will show you kindness for the sake of your father Jonathan.”", "stone_hall", [["david_king_standing", 116, 122], ["sick_man_sitting_begging", 226, 112, LEFT]], { light: 116 }],
    [9, "David tells a servant named Ziba to work the land for Mephibosheth, so there will be food.", "hill_country_olive_fig_trees", [["david_king_standing", 118, 122], ["elder_red", 238, 112, LEFT]]],
    [12, "Mephibosheth has a little son of his own, named Mica.", "flat_roof_home", [["sick_man_sitting_begging", 178, 108], ["boy_standing", 262, 74, LEFT]]],
  ] },
  "2KI.22": { starts: { 1: 8 }, pages: [
    [1, "Josiah becomes king when he is only eight years old. He does what is right in God’s eyes.", "palace_throne", [["boy_standing", 180, 104]]],
    [3, "When Josiah has grown up, he has God’s temple repaired.", "temple_courtyard", [["solomon", 84, 118], ["man_blue", 204, 110, LEFT], ["stones_bare", 256, 60, { y: 194, loop: "" }], ["youth_rust", 306, 96, LEFT]]],
  ] },
  "DAN.3": { starts: { 1: 13, 19: 23, 26: 28 }, pages: [
    [1, "King Nebuchadnezzar sets up a giant gold statue. When the music plays, everyone must bow down to it.", "wilderness_desert_road", [["nebuchadnezzar_awed", 150, 116], ["harp", 214, 60, { y: 192, loop: "" }], ["young_man_kneeling_rust", 296, 92, LEFT]], { behind: GOLD_STATUE }],
    [3, "All the leaders of the land come and stand in front of the statue. A man calls out, “As soon as you hear the sound of the horn, flute, zither, lyre, harp, pipes, and all kinds of music, you must fall down and worship.”", "wilderness_desert_road", [["man_blue", 166, 112], ["elder_red", 244, 106, LEFT], ["man_green", 314, 106, LEFT]], { behind: GOLD_STATUE }],
    [12, "Some men go to the king. They tell him that Shadrach, Meshach and Abednego do not bow down to his statue.", "palace_throne", [["nebuchadnezzar_startled", 98, 120], ["reuben", 216, 108, LEFT], ["elder_red", 290, 106, LEFT]]],
    [16, "They tell the king that God can save them from the fire. Even if He does not, they will not bow to the statue.", "stone_hall", [["nebuchadnezzar_angry", 74, 118], ["shadrach_calm", 176, 104, LEFT], ["meshach_calm", 242, 104, LEFT], ["abednego_calm", 308, 104, LEFT]]],
    [19, "Now the king is even angrier. He orders his men to make the furnace seven times hotter, and to tie up the three friends.", "stone_hall", [["nebuchadnezzar_angry", 74, 118, { mood: "blush" }], ["soldier_standing", 142, 108], ["shadrach_concerned", 206, 102, LEFT], ["meshach_concerned", 262, 102, LEFT], ["abednego_concerned", 318, 102, LEFT]], { dark: 0.15 }],
    [26, "The king comes near the door of the furnace. “Shadrach, Meshach, and Abednego, servants of the Most High God, come out!” he calls. And out they walk!", "stone_hall", [["nebuchadnezzar_awed", 78, 118], ["shadrach_calm", 188, 104, LEFT], ["meshach_calm", 252, 104, LEFT], ["abednego_calm", 316, 104, LEFT]], { light: 252 }],
    [27, "Everyone gathers around to look. Not one hair is burned. Their clothes are fine, and they do not even smell like fire!", "wilderness_desert_road", [["man_blue", 48, 104], ["shadrach_joyful", 116, 104], ["meshach_joyful", 180, 104], ["abednego_joyful", 244, 104], ["elder_red", 314, 104, LEFT]]],
    [30, "The king gives the three friends even more important work to do in Babylon.", "palace_throne", [["nebuchadnezzar_awed", 88, 120], ["shadrach_joyful", 196, 104], ["meshach_joyful", 256, 104], ["abednego_joyful", 316, 104]]],
  ] },
  "MAT.21": { pages: [
    [6, "They find the donkey and her colt, just as Jesus said, and they bring them to Him.", "ancient_city_street", [["peter_open", 72, 112], ["donkey", 158, 98], ["donkey_foal", 226, 74], ["john_apostle", 304, 110, LEFT]]],
    [10, "The whole city asks, “Who is this?” The crowds answer, “This is Jesus, the prophet from Nazareth in Galilee.”", "ancient_fortress_gate", [["elder_red", 62, 108], ["young_woman_joyful_gold", 134, 108], ["girl_joyful", 196, 86], ["old_man_joyful", 254, 108, LEFT], ["man_green", 318, 110, LEFT]]],
  ] },
  "MRK.2": { starts: { 3: 4, 5: 10 }, pages: [
    [5, "Jesus sees how much they believe. “Son, your sins are forgiven,” He tells the man.", "home_room", [["jesus", 96, 120], ["sick_man_lying_on_mat", 200, 100, { flip: true, y: 196 }], ["elder_red", 300, 108, LEFT]], { light: 96 }],
    [6, "Some teachers of the law are sitting there. They think to themselves, “Who can forgive sins but God alone?” Jesus knows just what they are thinking.", "home_room_2", [["zechariah_priest_neutral", 84, 112], ["elder_red", 158, 110], ["man_blue_angry", 222, 108], ["jesus", 304, 118, LEFT]]],
    [3, "Four men bring a man who cannot walk. But they cannot get to Jesus, because of the crowd.", "ancient_city_street", [["man_green_sad", 54, 108], ["young_man_troubled_gold", 116, 104], ["sick_man_lying_on_mat", 188, 92, { y: 196 }], ["man_blue_sad", 262, 108, LEFT], ["youth_rust_sad", 322, 98, LEFT]]],
    [12, "Everyone is amazed. They praise God, for they have never seen anything like this!", "flat_roof_home", [["old_man_joyful", 74, 110], ["sick_man_standing_joyful", 168, 112], ["young_woman_joyful_gold", 244, 108, LEFT], ["girl_joyful", 306, 86, LEFT]]],
  ] },
  "LUK.19": { starts: { 1: 3, 4: 5, 6: 9 }, pages: [
    [1, "Jesus comes to Jericho. A very rich man named Zacchaeus lives there. He is a chief tax collector.", "ancient_fortress_gate", [["jesus", 104, 120], ["zacchaeus_joyful", 256, 92, LEFT]]],
    [4, "So he runs ahead of everyone and finds a sycamore tree. Jesus is going to come this way!", "ancient_city_street", [["tree_grove", 268, 150, { y: 190, loop: "" }], ["zacchaeus_joyful", 150, 92]]],
    [6, "Zacchaeus hurries down and welcomes Jesus. But some people grumble, because they call Zacchaeus a sinner.", "ancient_city_street", [["jesus", 84, 120], ["zacchaeus_joyful", 160, 90, LEFT], ["elder_red_sad", 252, 110, LEFT], ["man_blue_angry", 318, 108, LEFT]]],
    [8, "Zacchaeus stands up. “Look, Lord, half of my possessions I give to the poor, and if I have cheated anyone, I will repay it fourfold,” he says.", "home_room", [...seated(["peter_open", 86], ["jesus", 150]), ["zacchaeus_joyful", 252, 96, { flip: true, y: 176, shade: false }], feast()]],
  ] },
  "JHN.2": { starts: { 1: 3 }, pages: [
    [1, "There is a wedding in the town of Cana. Mary is there. Jesus and His disciples are invited too.", "home_room", [...seated(["mary", 82], ["jesus", 146], ["peter_open", 212], ["john_apostle", 276]), feast("feast_table_2")]],
    [4, "“My hour has not yet come,” Jesus tells her.", "home_room", [["mary_sad", 134, 110], ["jesus", 228, 118, LEFT]]],
    [8, "“Now draw some out,” Jesus says, “and take it to the master of the banquet.” The servants do just what He says.", "home_room_2", [["jesus", 84, 120], ["servant_male_jug", 190, 112, LEFT], ["youth_rust", 268, 98, LEFT]]],
    [11, "This is the first of the signs that Jesus does. It shows how great He is, and His disciples believe in Him.", "home_room", [...seated(["andrew", 84], ["jesus", 150], ["peter_open", 216], ["john_apostle", 278]), feast("feast_table_2")], { light: 150 }],
    [9, "The master of the feast tastes it. “But you have saved the fine wine until now!” he says to the bridegroom.", "home_room_2", [["old_man_joyful", 122, 114], ["young_man_standing_gold", 238, 110, LEFT]]],
  ] },
  "JHN.4": { starts: { 1: 7 }, pages: [
    [4, "Jesus is walking to Galilee, through a land called Samaria. He comes to a well that belonged to Jacob long ago. He is tired, so He sits down. His disciples go into town to buy food.", "hills_dusk", [["cistern", 170, 84, { y: 192, loop: "" }], ["jesus_sitting_talking", 92, 106], ["peter_open", 262, 104], ["john_apostle", 318, 102]]],
    [9, "The woman is surprised. Jews and Samaritans do not have much to do with each other. “How can You ask for a drink from me, a Samaritan woman?” she says.", "hill_country_olive_fig_trees", [["jesus_sitting_talking", 156, 106], ["cistern", 226, 72, { y: 194, loop: "" }], ["young_woman_standing_rust", 294, 110, LEFT]]],
    [15, "“Sir, give me this water so that I will not get thirsty,” she says. Jesus tells her things about her life that no stranger could know.", "hill_country_olive_fig_trees", [["jesus_sitting_talking", 156, 106], ["cistern", 226, 72, { y: 194, loop: "" }], ["young_woman_standing_rust", 294, 110, LEFT]]],
    [25, "The woman says that she knows the Messiah is coming. Jesus answers, “I who speak to you am He.”", "hill_country_olive_fig_trees", [["jesus_sitting_talking", 156, 106], ["cistern", 226, 72, { y: 194, loop: "" }], ["young_woman_standing_rust", 294, 110, LEFT]], { light: 156 }],
    [27, "Just then His disciples come back with food. They are surprised to see Him talking with her, but nobody asks Him why.", "hills_dusk", [["jesus", 90, 118], ["bread_basket", 158, 46, { y: 194, loop: "" }], ["peter_open", 226, 110, LEFT], ["john_apostle", 300, 108, LEFT]]],
    [34, "“Rabbi, eat something,” they say. But Jesus tells them, “My food is to do the will of Him who sent Me and to finish His work.”", "hill_country_olive_fig_trees", [["jesus_sitting_talking", 108, 108], ["bread_basket", 174, 46, { y: 194, loop: "" }], ["peter_open", 240, 110, LEFT], ["john_apostle", 308, 108, LEFT]]],
    [40, "Many people in her town believe in Jesus. They ask Him to stay, and He stays with them for two days.", "ancient_city_street", [["jesus", 88, 120], ["young_woman_standing_rust", 172, 108, LEFT], ["man_green", 242, 110, LEFT], ["young_woman_joyful_blue", 308, 106, LEFT]]],
    [42, "“We have heard for ourselves,” they tell the woman, “and we know that this man truly is the Savior of the world.”", "ancient_city_street", [["young_woman_standing_rust", 92, 108], ["man_green", 178, 110, LEFT], ["old_man_joyful", 248, 108, LEFT], ["girl_joyful", 314, 84, LEFT]]],
  ] },
  "JHN.6": { starts: { 1: 9, 10: 11, 11: 12, 12: 13 }, pages: [
    [2, "A big crowd follows Jesus, because they have seen Him heal people who were sick. He goes up on a mountain and sits down with His disciples.", "hill_country_olive_fig_trees", [["jesus_sitting_talking", 172, 108], ["peter_open", 72, 108], ["andrew", 258, 108, LEFT], ["john_apostle", 320, 106, LEFT]]],
    [5, "He looks up and sees all the people coming. “Where can we buy bread for these people to eat?” He asks Philip. Jesus already knows what He is going to do.", "hill_country_olive_fig_trees", [["jesus", 126, 120], ["philip_apostle", 232, 112, LEFT]]],
    [7, "Philip thinks about how much it would cost. Even two hundred silver coins would not buy enough for everyone to have a little piece!", "hill_country_olive_fig_trees", [["philip_apostle_worried", 180, 116]]],
    [10, "“Have the people sit down,” Jesus says. There is plenty of soft grass. About five thousand men are there!", "green_pasture", [["jesus", 80, 120], ["boy_standing", 156, 82], ["bread_basket", 206, 46, { y: 194, loop: "" }], ["peter_open", 266, 110, LEFT], ["andrew", 324, 108, LEFT]]],
    [14, "The people see what Jesus has done. “Truly this is the Prophet who is to come into the world,” they say.", "hill_country_olive_fig_trees", [["old_man_joyful", 66, 108], ["young_woman_joyful_gold", 134, 108], ["girl_joyful", 194, 86], ["man_green", 254, 108, LEFT], ["boy_standing", 312, 82, LEFT]]],
    [8, "Andrew tells Jesus about a boy with five loaves and two small fish. “But what difference will these make among so many?”", "hill_country_olive_fig_trees", [["jesus", 84, 120], ["andrew", 186, 114, LEFT], ["samuel_boy", 262, 88, LEFT], ["five_loaves_two_fish", 316, 52, { y: 196, loop: "" }]]],
  ] },
  "JHN.9": { starts: { 1: 6 }, pages: [
    [1, "Jesus is walking along, and He sees a man who has been blind since the day he was born.", "ancient_city_street", [["jesus", 96, 118], ["peter_open", 38, 104], ["sick_man_sitting_begging", 246, 104, LEFT]]],
    [2, "His disciples want to know why the man was born blind. It is not because anyone did wrong, Jesus tells them, “but this happened so that the works of God would be displayed in him.”", "ancient_city_street", [["peter_open", 70, 110], ["john_apostle", 134, 108], ["jesus", 236, 118, LEFT]]],
    [11, "“The man they call Jesus made some mud and anointed my eyes,” he tells them. “So I went and washed and received my sight.”", "ancient_city_street", [["sick_man_standing_joyful", 130, 112], ["young_woman_standing_gold", 224, 106, LEFT], ["man_green", 294, 108, LEFT]]],
    [15, "They take him to the leaders, and the leaders ask how he can see. “He put mud on my eyes, and I washed, and now I can see,” the man says.", "temple_courtyard", [["sick_man_standing_joyful", 106, 112], ["zechariah_priest_neutral", 214, 112, LEFT], ["man_blue", 290, 108, LEFT]]],
    [18, "The leaders do not believe him, so they send for his mother and father. “We know he is our son, and we know he was born blind,” they say.", "stone_hall", [["elder_red", 78, 112], ["old_man_worried", 218, 110, LEFT], ["old_woman_standing", 286, 104, LEFT]]],
    [34, "The leaders are angry, and they throw him out. But Jesus hears about it, and He goes to find him.", "ancient_fortress_gate", [["sick_man_standing_worried", 118, 104], ["jesus", 268, 116, LEFT]]],
    [8, "His neighbors can hardly believe it is the same man. “I am the one,” he keeps telling them.", "ancient_city_street", [["young_woman_standing_gold", 66, 106], ["man_green", 130, 110], ["sick_man_standing_joyful", 218, 112, LEFT], ["old_woman_standing", 304, 104, LEFT]]],
    [24, "The leaders ask him about it again and again. He says, “I was blind, but now I see!”", "stone_hall", [["elder_red", 70, 114], ["man_blue_angry", 140, 112], ["sick_man_standing_joyful", 260, 112, LEFT]]],
  ] },
  "JHN.11": { starts: { 1: 35, 38: 43 }, pages: [
    [1, "Lazarus is very sick. His sisters, Mary and Martha, send word to Jesus.", "home_room", [["mary_of_bethany_grieving", 70, 106], ["sick_man_ill", 180, 144, { y: 198, loop: "" }], ["martha_concerned", 290, 108, LEFT]]],
    [6, "Jesus loves Martha, Mary and Lazarus. He waits two days, and then He tells His disciples it is time to go to them.", "lake_dawn", [["jesus", 100, 120], ["peter_open", 206, 112, LEFT], ["thomas", 282, 110, LEFT]]],
    [11, "“Our friend Lazarus has fallen asleep, but I am going there to wake him up,” Jesus says. He means that Lazarus has died.", "desert_road_dawn", [["jesus_adult_solemn", 98, 120], ["peter_open_sad", 186, 112, LEFT], ["john_apostle_sorrow", 252, 108, LEFT], ["thomas", 316, 108, LEFT]]],
    [17, "When Jesus comes near, Lazarus has been in the tomb for four days. Friends have come to the house to comfort Martha and Mary.", "home_room", [["old_woman_grieving", 62, 104], ["mary_of_bethany_grieving", 140, 106], ["martha_concerned", 214, 108], ["man_blue_sad", 302, 108, LEFT]], { hush: true }],
    [20, "Martha goes out to meet Jesus. “Lord, if You had been here, my brother would not have died,” she says. “Your brother will rise again,” Jesus tells her.", "flat_roof_home", [["jesus_adult_solemn", 138, 120], ["martha_concerned", 244, 110, LEFT]]],
    [25, "“I am the resurrection and the life. Whoever believes in Me will live, even though he dies,” Jesus says. “Do you believe this?” “Yes, Lord,” she answers.", "flat_roof_home", [["jesus", 138, 120], ["martha_concerned", 244, 110, LEFT]], { light: 138 }],
    [32, "Mary hurries to Jesus and falls at His feet. She is crying, and so are the friends who came with her.", "hill_country_olive_fig_trees", [["jesus_adult_solemn", 116, 120], ["mary_of_bethany_grieving", 200, 104, { flip: true, mood: "cry" }], ["man_blue_sad", 272, 106, LEFT], ["old_woman_grieving", 326, 100, LEFT]], { hush: true }],
    [39, "The tomb is a cave with a stone across it. “Take away the stone,” Jesus says.", "tomb_closed", [["jesus_adult_solemn", 84, 118], ["martha_concerned", 158, 106]]],
    [41, "So they take away the stone. Jesus looks up and says, “Father, I thank You that You have heard Me.”", "tomb_open_without_stone", [["jesus_praying", 96, 118], ["mary_of_bethany_listening", 170, 98]], { light: 96 }],
  ] },
  "ACT.9": { starts: { 1: 3 }, pages: [
    [1, "Saul wants to put people who follow Jesus in prison. He sets out for the city of Damascus.", "ancient_fortress_gate", [["paul_sad", 144, 116], ["soldier_standing", 236, 112]]],
    [8, "Saul gets up, but he cannot see. The men lead him by the hand to Damascus. For three days he does not eat or drink.", "wilderness_desert_road", [["man_green_sad", 112, 112], ["paul_sad", 184, 112], ["man_blue_sad", 258, 110, LEFT]]],
    [20, "Saul is baptized. Right away he begins to tell people that Jesus is the Son of God.", "ancient_city_street", [["paul", 96, 116], ["young_woman_standing_gold", 200, 106, LEFT], ["man_green", 262, 110, LEFT], ["boy_standing", 320, 84, LEFT]]],
  ] },
  "ACT.12": { starts: { 1: 7, 12: 16 }, pages: [
    [6, "It is night. Peter is asleep between two soldiers, with chains on his hands. More guards watch the door.", "stone_hall", [["soldier_standing", 66, 114], ["peter_asleep", 180, 152, { y: 200, loop: "" }], ["soldier_standing", 296, 114, LEFT]], { dark: 0.4 }],
    [9, "Peter follows the angel out. He thinks it must be a dream! They walk past one guard, and then another.", "stone_hall", [["angel_standing", 214, 124], ["peter_open", 122, 112]], { dark: 0.3, light: 214 }],
    [10, "They come to the big iron gate, and it opens all by itself! They walk down the street, and then the angel is gone.", "ancient_city_street", [["peter_open", 170, 112]], { dark: 0.35 }],
    [11, "Now Peter knows that it is real. “The Lord has sent His angel and rescued me,” he says.", "ancient_city_street", [["peter_open", 180, 118]], { dark: 0.35, light: 180 }],
    [14, "“Peter is standing at the gate!” Rhoda tells everyone. They do not believe her, but Peter keeps on knocking.", "home_night", [["young_woman_joyful_gold", 84, 106], ["mary", 196, 106, LEFT], ["man_green", 262, 108, LEFT], ["old_woman_standing", 322, 102, LEFT]]],
    [17, "Peter waves his hand to ask them to be quiet. He tells them how the Lord brought him out of prison.", "home_night", [["peter_open", 102, 114], ["mary", 204, 106, LEFT], ["young_woman_joyful_gold", 264, 104, LEFT], ["man_green", 322, 106, LEFT]], { light: 102 }],
    [1, "King Herod puts Peter in prison, and many soldiers guard him.", "stone_hall", [["soldier_standing", 82, 116], ["peter_open_sad", 180, 108], ["soldier_standing", 278, 116, LEFT]], { dark: 0.3 }],
    [5, "Peter’s friends in the church keep praying to God for him.", "home_night", [["young_man_kneeling_rust", 92, 98], ["mary_sad", 180, 106], ["old_woman_standing", 272, 104, LEFT]]],
    [13, "Peter knocks at the gate of a house. A servant girl named Rhoda hears his voice. She is so happy that she forgets to let him in!", "flat_roof_home", [["young_woman_joyful_gold", 120, 104], ["peter_open", 266, 112, LEFT]]],
  ] },
  "ACT.16": { starts: { 1: 13, 16: 25, 32: 34 }, pages: [
    [11, "Paul and his friends sail across the sea to tell more people about Jesus. They come to a city called Philippi.", "calm_sea", [["paul", 148, 104, { y: 166, shade: false }], ["silas", 214, 102, { y: 166, shade: false }]], { behind: sail(180, 140, 1.05), front: boat(180, 140, 1.05) + waves("calm_waves", 164) }],
    [15, "Lydia and her family are baptized. “Come and stay at my house,” she tells Paul and his friends.", "flat_roof_home", [["young_woman_joyful_plum", 126, 110], ["paul", 224, 112, LEFT], ["silas", 294, 110, LEFT]]],
    [18, "In the city there is a servant girl with a bad spirit that troubles her. Paul tells it to leave her in the name of Jesus Christ, and it does!", "ancient_city_street", [["paul", 116, 114], ["young_woman_standing_gold", 236, 104, LEFT]], { light: 236 }],
    [19, "The men who own her are angry, because now they cannot use her to make money. They drag Paul and Silas to the rulers.", "ancient_city_street", [["man_blue_angry", 66, 110], ["paul_sad", 142, 110], ["silas_worried", 210, 108], ["soldier_standing", 294, 114, LEFT]]],
    [23, "Paul and Silas are beaten and put in prison, even though they did nothing wrong. The jailer has to guard them.", "stone_hall", [["paul_sad", 116, 110], ["silas_worried", 184, 108], ["joshua", 290, 114, LEFT]], { dark: 0.3, hush: true }],
    [28, "The jailer thinks that everyone has run away. But Paul calls out, “Do not harm yourself! We are all here!”", "stone_hall", [["paul_sad", 96, 114], ["silas_worried", 162, 112], ["joshua_sad", 274, 114, LEFT]], { dark: 0.3 }],
    [33, "That same night the jailer washes their sore backs. Then he and his whole family are baptized.", "home_night", [["joshua", 98, 114], ["water_pitcher", 160, 46, { y: 194, loop: "" }], ["paul", 220, 112, LEFT], ["silas", 288, 110, LEFT]]],
    [40, "In the morning the rulers let Paul and Silas go free. They go back to Lydia’s house to cheer up the other believers.", "flat_roof_home", [["paul", 90, 112], ["silas", 154, 110], ["young_woman_joyful_plum", 244, 108, LEFT], ["man_green", 312, 106, LEFT]]],
    [30, "The jailer asks, “Sirs, what must I do to be saved?” They tell him, “Believe in the Lord Jesus and you will be saved, you and your household.”", "stone_hall", [["joshua_sad", 96, 114], ["paul", 214, 114, LEFT], ["silas", 292, 112, LEFT]], { dark: 0.2 }],
  ] },
};

// For one chapter: where its first pages start now, and the pages that join it.
export const moreScenes = (chapter) => {
  const { starts = {}, pages = [] } = MORE_SCENES[chapter] || {};
  return { starts, pages: pagesOf(pages).map((page) => ({ ...page, joins: true })) };
};
