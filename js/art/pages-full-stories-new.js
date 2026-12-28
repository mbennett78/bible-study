// The New Testament part of the kids' storybooks told page by page. How an entry is written: pages-full-stories.js.
import { shaded, table } from "./scenery.js";

const LEFT = { flip: true };
const criesLeft = { flip: true, mood: "cry" };
const angry = { mood: "blush" };
const angryLeft = { flip: true, mood: "blush" };

// A Roman silver coin, large enough to see (Luke 20:24).
const COIN = shaded(["#f4f1ea", "#c9c4b8", "#8f897c"], (silver) => `<circle cx="150" cy="142" r="6.5" fill="${silver}" stroke="#5b3a1e" stroke-width="1.3"/><path d="M148 145 q .5 -2 -.5 -3 q -1 -3 2 -3.5 q 2.5 0 2.5 2 l 1 1 l -1 .5 q 0 1.5 -1.5 1.5 l .5 1.5 Z" fill="#7d7769"/>`);

export const NEW_TESTAMENT = {
  // Matthew
  "MAT.10": ["Jesus sends out the twelve", [
    [1, "Jesus calls His twelve friends. He gives them power to heal people who are sick.", "hill_country_olive_fig_trees", [["andrew", 38, 100], ["peter", 90, 106], ["jesus", 180, 122], ["john_apostle", 252, 104, LEFT], ["philip_apostle", 300, 102, LEFT], ["matthew", 328, 100, LEFT]]],
    [7, "He sends them to tell people, “The kingdom of heaven is near.” He says, “Freely you have received; freely give.”", "ancient_city_street", [["peter", 88, 110], ["andrew", 150, 106], ["old_woman_standing", 236, 106, LEFT], ["boy_standing", 290, 84, LEFT]]],
    [16, "Some people will not be kind to them. Jesus says, “Do not worry about how to respond or what to say. In that hour you will be given what to say.”", "hills_dusk", [["jesus_adult_solemn", 180, 122], ["james_son_of_zebedee", 88, 106], ["thomas", 272, 106, LEFT]]],
    [29, "The Father cares about every little sparrow. Jesus says, “So do not be afraid; you are worth more than many sparrows.”", "green_pasture", [["jesus", 156, 122], ["sparrow", 236, 28, { y: 188 }], ["sparrow", 282, 36, { y: 192 }]]],
    [42, "Jesus says that anyone who gives even a cup of cold water to one of these little ones, because he is His disciple, “will never lose his reward.”", "ancient_city_street", [["girl_standing", 128, 90], ["water_pitcher", 180, 48, { y: 194, loop: "" }], ["philip_apostle", 242, 108, LEFT]]],
  ]],
  "MAT.12": ["Jesus does good on the Sabbath", [
    [1, "On the Sabbath, the day of rest, Jesus’ friends are hungry. They pick some grain to eat, and some leaders say that is wrong.", "green_pasture", [["wheat_and_barley", 40, 92, { y: 194, loop: "sway" }], ["peter", 106, 108], ["john_apostle", 160, 104], ["jesus", 226, 120], ["zechariah_priest_neutral", 312, 110, LEFT]]],
    [9, "Then Jesus sees a man whose hand does not work. People watch to see if He will heal on the Sabbath.", "stone_hall", [["jesus", 126, 122], ["young_man_troubled_blue", 212, 112, LEFT], ["zechariah_priest_neutral", 306, 112, LEFT]]],
    [11, "Jesus says that anyone would lift a sheep out of a pit on the Sabbath. “How much more valuable is a man than a sheep! Therefore it is lawful to do good on the Sabbath.”", "green_pasture", [["jesus_adult_solemn", 144, 122], ["lamb", 232, 62, { y: 192 }]]],
    [13, "Jesus says to the man, “Stretch out your hand.” He does, and it is well!", "stone_hall", [["jesus", 130, 122], ["young_man_standing_blue", 218, 112, LEFT]], { light: 218 }],
    [22, "Jesus heals a man who cannot see or talk, and the crowds are amazed.", "ancient_city_street", [["jesus", 116, 122], ["sick_man_standing_joyful", 200, 112, LEFT], ["young_woman_joyful_gold", 268, 106, LEFT], ["old_man_joyful", 324, 106, LEFT]]],
  ]],
  "MAT.16": ["Peter says who Jesus is", [
    [13, "Jesus asks His friends, “Who do people say the Son of Man is?” They have heard many different answers.", "rocky_spring_oasis", [["jesus", 222, 122, LEFT], ["philip_apostle", 140, 108], ["john_apostle", 84, 104], ["andrew", 34, 100]]],
    [15, "“But what about you?” Jesus asks. “Who do you say I am?” Peter answers, “You are the Christ, the Son of the living God.”", "rocky_spring_oasis", [["peter", 128, 118], ["jesus", 226, 122, LEFT]], { light: 226 }],
    [21, "Jesus tells them that He will suffer and be killed, and that He will be raised on the third day.", "desert_dusk", [["jesus_adult_solemn", 180, 122], ["peter_sad", 88, 110], ["john_apostle_sorrow", 270, 106, LEFT]]],
    [22, "Peter does not want this to happen, and says so. Jesus tells him, “For you do not have in mind the things of God, but the things of men.”", "desert_dusk", [["peter_sad", 124, 116], ["jesus_adult_solemn", 228, 122, LEFT]]],
    [24, "Jesus says, “If anyone wants to come after Me, he must deny himself and take up his cross and follow Me.”", "hills_dusk", [["jesus_sitting_talking", 180, 118], ["peter", 78, 106], ["andrew", 276, 104, LEFT], ["matthew", 326, 100, LEFT]]],
  ]],
  "MAT.20": ["The workers in the vineyard", [
    [1, "Jesus tells a story. Early in the morning a farmer hires workers for his vineyard, and they agree on a day’s pay.", "hill_country_olive_fig_trees", [["grapevine", 322, 62, { y: 82, shade: false, loop: "" }], ["old_man_joyful", 118, 116], ["man_blue", 216, 110, LEFT], ["young_man_standing", 282, 108, LEFT]]],
    [3, "All through the day he goes back and hires more. Even late in the afternoon he finds people with no work, and he sends them too.", "ancient_city_street", [["old_man_joyful", 112, 116], ["youth_rust", 214, 98, LEFT], ["man_green", 284, 108, LEFT]]],
    [8, "In the evening everyone gets the same pay. The ones who worked all day grumble.", "hills_dusk", [["old_man_joyful", 92, 114], ["youth_rust", 166, 96, LEFT], ["man_blue_angry", 250, 110, angryLeft], ["levi", 318, 108, LEFT]]],
    [13, "The farmer says he has been fair, and he may be generous with what is his. God is generous like that.", "hills_dusk", [["old_man_joyful", 132, 118], ["man_blue", 236, 110, LEFT]], { light: 132 }],
    [26, "Jesus says, “Whoever wants to become great among you must be your servant.” He says that He “did not come to be served, but to serve.”", "desert_road_dawn", [["jesus", 180, 122], ["james_son_of_zebedee", 88, 108], ["john_apostle", 266, 106, LEFT], ["peter", 322, 106, LEFT]]],
    [30, "Two blind men by the road call out to Jesus. He feels sorry for them and touches their eyes, and they can see!", "wilderness_desert_road", [["jesus", 116, 122], ["sick_man_standing_joyful", 206, 112, LEFT], ["young_man_joyful_rust", 278, 110, LEFT]]],
  ]],
  // Mark
  "MRK.7": ["Jesus helps a little girl, and a man who cannot hear", [
    [1, "Some leaders are upset because Jesus’ friends do not wash their hands the special way before they eat.", "ancient_city_street", [["zechariah_priest_neutral", 74, 114], ["elder_red", 138, 110], ["jesus", 230, 120, LEFT], ["peter", 306, 108, LEFT]]],
    [14, "Jesus says that it is not food that makes a person unclean. “What comes out of a man, that is what defiles him.” Bad things come from inside, from the heart.", "ancient_city_street", [["jesus_adult_solemn", 122, 122], ["young_woman_standing_gold", 216, 108, LEFT], ["man_green", 280, 108, LEFT], ["girl_standing", 332, 80, LEFT]]],
    [24, "A mother from another country falls at Jesus’ feet. Her little girl is troubled by an evil spirit, and she begs Him to help.", "home_room", [["jesus", 124, 122], ["young_woman_crying_rust", 226, 108, criesLeft]]],
    [29, "She trusts Him. “Because of this answer, you may go,” Jesus tells her. At home she finds that her little girl is well!", "home_room_2", [["young_woman_joyful_plum", 142, 112], ["girl_joyful", 228, 84, LEFT]], { light: 228 }],
    [32, "People bring a man who cannot hear and can hardly talk. Jesus touches his ears and his tongue. He looks up to heaven and says, “Be opened!”", "sea_of_galilee", [["jesus", 138, 122], ["young_man_troubled_blue", 222, 112, LEFT]]],
    [35, "Right away he can hear, and he talks clearly! Everyone is amazed at what Jesus does.", "sea_of_galilee", [["jesus", 92, 120], ["young_man_joyful_rust", 176, 110], ["man_green", 252, 108, LEFT], ["young_woman_joyful_gold", 316, 106, LEFT]]],
  ]],
  // Luke
  "LUK.4": ["Jesus says no to the devil, and reads in His hometown", [
    [1, "Jesus is in the desert for forty days, and He is hungry. The devil tempts Him, and each time Jesus answers with God’s Word.", "jesus_temptation_wilderness", []],
    [16, "In Nazareth, where He grew up, Jesus reads from the scroll of Isaiah: “The Spirit of the Lord is on Me, because He has anointed Me to preach good news to the poor.”", "stone_hall", [["scroll_on_reading_stand", 214, 84, { loop: "" }], ["jesus", 146, 124], ["elder_red", 48, 106], ["man_blue", 308, 106, LEFT]]],
    [21, "Jesus says, “Today this Scripture is fulfilled in your hearing.” At first the people speak well of Him.", "stone_hall", [["jesus", 116, 122], ["old_man_joyful", 208, 110, LEFT], ["man_green", 268, 108, LEFT], ["young_woman_standing_gold", 324, 106, LEFT]]],
    [28, "Then they get very angry. They push Him out of town to the edge of a hill, but He walks right through the crowd and leaves.", "desert_dusk", [["man_blue_angry", 84, 112, angry], ["levi", 146, 110], ["jesus_adult_solemn", 262, 122]]],
    [38, "Peter’s mother-in-law has a high fever. Jesus tells the fever to go, and she gets up and takes care of everyone.", "home_room", [["jesus", 114, 120], ["old_woman_standing", 206, 112, { flip: true, mood: "mending" }], ["peter", 296, 110, LEFT]]],
    [40, "As the sun goes down, people bring everyone who is sick. Jesus puts His hands on each one and heals them.", "hills_dusk", [["jesus", 176, 122], ["sick_man_standing_joyful", 88, 110], ["boy_standing", 246, 82, LEFT], ["young_woman_joyful_blue", 308, 108, LEFT]], { light: 176 }],
  ]],
  "LUK.12": ["Do not worry", [
    [13, "A man wants Jesus to tell his brother to share with him. Jesus says, “Guard yourselves against every form of greed.” Life is more than the things we have.", "ancient_city_street", [["jesus", 116, 122], ["man_green", 226, 110, LEFT], ["youth_rust", 292, 96, LEFT]]],
    [16, "He tells a story. A rich man grows so much food that he plans to build bigger barns and keep it all for himself.", "hill_country_olive_fig_trees", [["wheat_and_barley", 62, 100, { y: 194, loop: "sway" }], ["young_man_standing_gold", 166, 116], ["vegetable_basket", 242, 58, { y: 194, loop: "" }], ["wheat_and_barley", 304, 92, { y: 194, loop: "sway" }]]],
    [20, "But that night the man dies, and he can take none of it with him. He was not rich toward God.", "hills_night", [["grain_basket", 118, 60, { y: 190, loop: "" }], ["vegetable_basket", 180, 60, { y: 194, loop: "" }], ["grain_basket", 242, 60, { y: 190, loop: "" }]], { hush: true }],
    [22, "Jesus says, “Do not worry about your life.” God feeds the birds. “How much more valuable you are than the birds!”", "green_pasture", [["jesus_sitting_talking", 150, 118], ["sparrow", 238, 28, { y: 188 }], ["sparrow", 288, 36, { y: 190 }]]],
    [27, "“Consider how the lilies grow,” Jesus says. “They do not labor or spin.” Even King Solomon was not dressed like one of these. God will take care of you too.", "green_pasture", [["jesus_sitting_talking", 180, 116], ["wildflowers", 74, 80, { y: 194, loop: "sway" }], ["wildflowers", 300, 84, { y: 196, loop: "sway" }]]],
    [35, "Jesus says, “Be dressed for service and keep your lamps burning.” Be ready, like servants waiting for their master to come home.", "home_night", [["servant_male_jug", 116, 110], ["lamp_on_table", 180, 56, { y: 194, loop: "" }], ["servant_female_basket", 244, 108, LEFT]], { light: 180 }],
  ]],
  "LUK.13": ["A woman stands up straight", [
    [6, "Jesus tells a story about a fig tree with no fruit. The gardener asks for one more year to take care of it.", "hill_country_olive_fig_trees", [["man_blue", 118, 114], ["youth_rust", 222, 100, LEFT]]],
    [10, "On the Sabbath, Jesus sees a woman who has been bent over for eighteen years. She cannot stand up straight.", "stone_hall", [["jesus", 124, 122], ["old_woman_grieving", 226, 104, LEFT]]],
    [12, "“Woman, you are set free from your disability,” Jesus says, and He puts His hands on her. Right away she stands up straight and praises God!", "stone_hall", [["jesus", 128, 122], ["old_woman_standing", 222, 116, LEFT]], { light: 222 }],
    [14, "One leader is upset that Jesus healed on the day of rest. Jesus says that people give their animals water on that day too.", "ancient_city_street", [["jesus_adult_solemn", 118, 122], ["zechariah_priest_neutral", 212, 114, LEFT], ["donkey", 306, 92, { y: 190, flip: true }]]],
    [18, "God’s kingdom is like a tiny mustard seed. It grows into a tree, and birds rest in its branches.", "mustard_seed_and_tree", []],
    [34, "Jesus is sad for Jerusalem. “How often I have longed to gather your children together as a hen gathers her chicks under her wings,” He says.", "hills_dusk", [["jesus_weeping", 180, 122]]],
  ]],
  "LUK.14": ["Everyone is invited", [
    [1, "Jesus goes to a leader’s house to eat on the Sabbath. A sick man is there, and Jesus heals him.", "home_room", [["jesus", 124, 120], ["sick_man_standing_joyful", 212, 110, LEFT], ["zechariah_priest_neutral", 304, 112, LEFT]]],
    [7, "Some guests want the best seats. Jesus tells them to sit in the last place. He says, “The one who humbles himself will be exalted.”", "home_room", [["jesus", 88, 116], ["reuben", 176, 108, LEFT], ["elder_red", 248, 110, LEFT], ["man_green", 312, 106, LEFT]], { front: table(200, 198, 220) }],
    [16, "In His story, a man gets a big dinner ready. But one guest after another is too busy to come.", "home_room_2", [["old_man_joyful", 80, 114], ["youth_rust_sad", 294, 98, LEFT]], { front: table(186, 198, 170) }],
    [21, "So he sends his servant to bring in people who are poor, and people who cannot see or walk.", "ancient_city_street", [["youth_rust", 118, 102], ["sick_man_sitting_begging", 216, 106, LEFT], ["old_woman_standing", 300, 108, LEFT]]],
    [23, "There is still room, so he sends for even more. He wants his house to be full!", "home_room", [["old_man_joyful", 60, 110], ["sick_man_standing_joyful", 134, 106], ["young_woman_joyful_plum", 214, 108], ["samuel_boy", 306, 90, LEFT]], { front: table(180, 198, 220) }],
  ]],
  "LUK.16": ["The rich man and Lazarus", [
    [19, "Jesus tells about a rich man who wears fine clothes and has a feast every day.", "palace_windows", [["young_man_standing_gold", 150, 118], ["vegetable_basket", 244, 64, { y: 194, loop: "" }]]],
    [20, "At his gate lies a poor man named Lazarus. He is sick and hungry, and he would be glad to have the crumbs.", "ancient_city_street", [["young_man_standing_gold", 262, 114], ["sick_man_sitting_begging", 124, 112, { mood: "pale" }]]],
    [22, "Lazarus dies, and angels carry him to Abraham’s side. There he is comforted.", "hills_dusk", [["abraham", 126, 120], ["sick_man_standing_joyful", 208, 112, LEFT], ["angel_standing", 300, 122, LEFT]], { light: 180 }],
    [23, "The rich man dies too, and he is in pain. A great space is between them, and no one can cross it.", "desert_night", [["young_man_troubled_gold", 180, 114]], { hush: true, dark: 0.25 }],
    [27, "He wants his brothers to be warned. Abraham says that they have God’s Word, and they should listen to it.", "home_night", [["scroll_on_reading_stand", 180, 62, { y: 194, loop: "" }], ["lamp_on_table", 262, 56, { y: 194, loop: "" }]], { light: 180 }],
  ]],
  "LUK.20": ["Leaders ask Jesus hard questions", [
    [1, "Jesus is teaching in the temple. The leaders want to know who said that He could do these things.", "temple_courtyard", [["jesus", 116, 122], ["zechariah_priest_neutral", 218, 114, LEFT], ["elder_red", 290, 110, LEFT]]],
    [3, "Jesus asks them, “John’s baptism—was it from heaven, or from men?” They are afraid to answer.", "temple_courtyard", [["jesus_adult_solemn", 112, 122], ["zechariah_startled", 218, 114, LEFT], ["elder_red_sad", 292, 110, LEFT]]],
    [20, "Some men try to trick Him. They ask if it is right to pay taxes to Caesar, the Roman ruler.", "temple_courtyard", [["jesus", 126, 122], ["man_blue", 220, 110, LEFT], ["levi", 290, 110, LEFT]]],
    [24, "Jesus asks whose picture is on the coin. It is Caesar’s. Jesus says, “Give to Caesar what is Caesar’s, and to God what is God’s.”", "temple_courtyard", [["jesus", 122, 122], ["man_blue", 250, 110, LEFT]], { front: COIN }],
    [37, "Jesus tells them that the dead are raised. He says, “He is not the God of the dead, but of the living, for to Him all are alive.”", "temple_courtyard", [["jesus", 180, 124], ["young_woman_standing_gold", 82, 106], ["man_green", 276, 108, LEFT]], { light: 180 }],
  ]],
  // John
  "JHN.1": ["The Word came to live with us", [
    [1, "In the beginning was the Word, and the Word was with God, and the Word was God. Everything was made through Him.", "creation_day1_light", []],
    [14, "The Word became a person and lived with us. John tells us that this is Jesus Christ.", "jesus_birth_manger", []],
    [29, "John the Baptist sees Jesus coming. He says, look, the Lamb of God, who takes away the sin of the world!", "nile_bank", [["john_the_baptist", 116, 118], ["jesus", 238, 122, LEFT]], { light: 238 }],
    [40, "Andrew follows Jesus. Then he hurries to find his brother, and he brings Peter to Him.", "nile_bank", [["jesus", 104, 122], ["andrew", 206, 110, LEFT], ["peter", 276, 110, LEFT]]],
    [45, "Philip tells his friend Nathanael about Jesus. Nathanael is not so sure, and Philip says to come and see.", "hill_country_olive_fig_trees", [["philip_apostle", 126, 114], ["reuben", 232, 112, LEFT]]],
    [47, "Jesus already knows all about him. He saw him under the fig tree! Nathanael says that Jesus is the Son of God.", "hill_country_olive_fig_trees", [["jesus", 126, 122], ["reuben", 224, 110, LEFT], ["philip_apostle", 292, 108, LEFT]]],
  ]],
  "JHN.7": ["Jesus calls the thirsty to come to Him", [
    [2, "It is time for a big feast in Jerusalem. Jesus’ own brothers do not believe in Him yet.", "flat_roof_home", [["levi", 148, 110], ["man_blue", 214, 108], ["jesus", 302, 120, LEFT]]],
    [14, "In the middle of the feast, Jesus teaches in the temple. People wonder how He knows so much.", "temple_courtyard", [["jesus", 114, 122], ["old_man_joyful", 210, 108, LEFT], ["man_green", 272, 108, LEFT], ["young_woman_standing_rust", 328, 106, LEFT]]],
    [37, "On the last day He stands and calls out, “If anyone is thirsty, let him come to Me and drink.”", "temple_courtyard", [["jesus", 176, 124], ["man_green", 72, 104], ["young_woman_standing_gold", 268, 108, LEFT], ["youth_rust", 326, 94, LEFT]], { light: 176 }],
    [45, "The guards sent to arrest Him come back without Him. They say that nobody ever talked like this man.", "stone_hall", [["soldier_standing", 90, 112], ["soldier_standing", 158, 112], ["zechariah_priest_neutral", 270, 114, LEFT]]],
    [50, "Nicodemus, one of the leaders, says that they should listen to Jesus before they judge Him.", "stone_hall", [["elder_red", 122, 116], ["zechariah_priest_neutral", 226, 114, LEFT], ["levi", 298, 110, LEFT]]],
  ]],
  "JHN.14": ["A place for you", [
    [1, "“Do not let your hearts be troubled,” Jesus tells His friends. “In My Father’s house are many rooms.” He is going there to prepare a place for them, and He will come back.", "home_night", [["jesus", 180, 124], ["thomas", 90, 108], ["philip_apostle", 266, 108, LEFT], ["peter", 36, 102], ["john_apostle", 324, 102, LEFT]]],
    [5, "Thomas asks how they can know the way. Jesus answers, “I am the way and the truth and the life. No one comes to the Father except through Me.”", "home_night", [["thomas", 122, 112], ["jesus", 230, 122, LEFT]], { light: 230 }],
    [8, "Philip asks to see the Father. Jesus says, “Anyone who has seen Me has seen the Father.”", "home_night", [["jesus", 126, 122], ["philip_apostle", 234, 112, LEFT]], { light: 126 }],
    [16, "“I will not leave you as orphans; I will come to you,” Jesus says. The Father will send the Holy Spirit to teach them all things.", "home_night", [["jesus", 180, 122], ["john_apostle", 94, 106], ["matthew", 268, 106, LEFT]]],
    [27, "“Peace I leave with you; My peace I give to you,” Jesus says. “Do not let your hearts be troubled; do not be afraid.”", "home_night", [["jesus", 180, 124]], { light: 180 }],
  ]],
  "JHN.15": ["The vine and the branches", [
    [1, "Jesus says, “I am the true vine, and My Father is the keeper of the vineyard.”", "hill_country_olive_fig_trees", [["grapevine", 322, 62, { y: 82, shade: false, loop: "" }], ["jesus", 166, 122], ["peter", 78, 108]]],
    [5, "“I am the vine and you are the branches,” Jesus says. “The one who remains in Me, and I in him, will bear much fruit.”", "hill_country_olive_fig_trees", [["jesus", 180, 122], ["john_apostle", 92, 108], ["philip_apostle", 262, 106, LEFT], ["grapevine", 322, 62, { y: 82, shade: false, loop: "" }]]],
    [9, "“As the Father has loved Me, so have I loved you,” Jesus says. “This is My commandment, that you love one another as I have loved you.”", "hills_dusk", [["jesus", 180, 122], ["james_son_of_zebedee", 92, 108], ["john_apostle", 266, 106, LEFT]]],
    [13, "“Greater love has no one than this, that he lay down his life for his friends,” Jesus says. And He says, “I have called you friends.”", "hills_dusk", [["jesus_adult_solemn", 180, 124]], { light: 180 }],
    [26, "Some people will not like them. But the Holy Spirit will come, and they will tell others about Jesus.", "hills_night", [["jesus", 140, 122], ["peter", 226, 108, LEFT], ["andrew", 282, 104, LEFT]]],
  ]],
  "JHN.17": ["Jesus prays for us", [
    [1, "Jesus looks up to heaven and prays, “Father, the hour has come. Glorify Your Son, that Your Son may glorify You.”", "hills_night", [["jesus_praying", 180, 126]], { light: 180 }],
    [9, "He prays for His friends. “Holy Father, protect them by Your name, the name You gave Me, so that they may be one as We are one.”", "hills_night", [["jesus_praying", 126, 122], ["peter", 226, 106, LEFT], ["john_apostle", 282, 104, LEFT], ["andrew", 328, 100, LEFT]], { light: 126 }],
    [20, "He prays for everyone who will believe in Him one day, “that all of them may be one, as You, Father, are in Me, and I am in You.”", "hills_night", [["stars", 180, 60], ["jesus_praying", 180, 126]], { light: 180 }],
  ]],
  // Acts
  "ACT.4": ["Peter and John will not stop telling about Jesus", [
    [1, "Peter and John tell everyone that Jesus is alive. The leaders are upset and lock them up for the night.", "temple_courtyard", [["peter", 104, 114], ["john_apostle", 166, 108], ["soldier_standing", 236, 114, LEFT], ["zechariah_priest_neutral", 308, 112, LEFT]]],
    [7, "The next day they ask who made the lame man well. Filled with the Holy Spirit, Peter says that it was Jesus.", "stone_hall", [["peter", 100, 116], ["john_apostle", 164, 108], ["zechariah_priest_neutral", 256, 114, LEFT], ["elder_red", 316, 108, LEFT]], { light: 100 }],
    [18, "The leaders tell them never to speak about Jesus again. Peter and John say that they cannot stop telling what they saw and heard.", "stone_hall", [["zechariah_startled", 92, 114], ["peter", 206, 116, LEFT], ["john_apostle", 272, 108, LEFT]]],
    [23, "They go back to their friends, and all of them pray for courage. The place shakes, and the Holy Spirit fills them.", "home_room_2", [["young_man_kneeling_rust", 82, 98], ["peter", 160, 112], ["paul_praying", 238, 100, LEFT], ["young_woman_standing_blue", 304, 108, LEFT]], { light: 180 }],
    [32, "The believers share everything they have, so nobody goes without. Barnabas sells a field and gives the money to help.", "home_room", [["peter", 66, 112], ["man_blue", 136, 110, LEFT], ["vegetable_basket", 184, 52, { y: 194, loop: "" }], ["old_woman_standing", 246, 106, LEFT], ["boy_standing", 312, 84, LEFT]]],
  ]],
  "ACT.6": ["Seven helpers are chosen", [
    [1, "More and more people believe in Jesus. But some of the widows are not getting their share of food each day.", "ancient_city_street", [["old_woman_grieving", 122, 108], ["old_woman_standing", 196, 110], ["man_green", 286, 110, LEFT]]],
    [2, "The apostles ask the people to choose seven good, wise men to help. Stephen is one of them.", "ancient_city_street", [["peter", 70, 112], ["john_apostle", 128, 106], ["young_man_standing_blue", 214, 110, LEFT], ["philip_apostle", 276, 108, LEFT], ["man_blue", 330, 104, LEFT]]],
    [6, "The apostles pray and lay their hands on them. Now everyone is cared for, and more people believe.", "home_room", [["peter", 104, 114], ["young_man_standing_blue", 180, 110, LEFT], ["old_woman_standing", 256, 108, LEFT], ["bread_on_table", 308, 58, { y: 194, loop: "" }]], { light: 180 }],
    [8, "Stephen does wonderful things by God’s power. Some men tell lies about him and take him to the leaders.", "stone_hall", [["man_blue_angry", 72, 112], ["young_man_troubled_blue", 164, 112], ["zechariah_priest_neutral", 278, 114, LEFT]]],
    [15, "Everyone there looks at Stephen. His face is like the face of an angel.", "stone_hall", [["young_man_standing_blue", 180, 122], ["zechariah_startled", 300, 112, LEFT]], { light: 180 }],
  ]],
  "ACT.11": ["Jesus’ followers are called Christians", [
    [1, "Peter tells the believers in Jerusalem how God sent him to people who are not Jewish.", "home_room_2", [["peter", 112, 116], ["elder_red", 212, 112, LEFT], ["man_green", 284, 108, LEFT]]],
    [18, "They praise God. He gives new life to people from every nation!", "home_room_2", [["peter", 80, 114], ["old_man_joyful", 160, 110], ["silas", 238, 110, LEFT], ["young_woman_joyful_blue", 306, 108, LEFT]]],
    [22, "In the city of Antioch, many people believe. Barnabas goes to see, and he is so glad that he cheers them on.", "ancient_city_street", [["man_blue", 104, 116], ["young_woman_joyful_gold", 196, 108, LEFT], ["youth_rust", 260, 96, LEFT], ["girl_joyful", 318, 82, LEFT]]],
    [25, "Barnabas goes to find Saul, who is also called Paul. They teach there for a whole year.", "ancient_city_street", [["man_blue", 72, 112], ["paul", 146, 116], ["young_man_standing", 236, 108, LEFT], ["young_woman_standing_gold", 302, 106, LEFT]]],
    [26, "In Antioch, Jesus’ followers are called Christians for the first time.", "ancient_city_street", [["old_man_joyful", 62, 108], ["young_woman_joyful_blue", 128, 108], ["young_man_joyful_rust", 200, 110], ["girl_joyful", 260, 82, LEFT], ["man_green", 318, 108, LEFT]]],
    [28, "They hear that food will run out all over, so everyone gives what they can for the believers in Judea.", "home_room", [["paul", 90, 114], ["man_blue", 156, 110], ["vegetable_basket", 212, 60, { y: 194, loop: "" }], ["young_woman_standing_rust", 276, 108, LEFT]]],
  ]],
  "ACT.13": ["Paul and Barnabas set out", [
    [2, "The church at Antioch is praying. The Holy Spirit chooses Barnabas and Saul for a special job.", "home_room_2", [["man_blue", 122, 112], ["paul_praying", 196, 108], ["old_man_joyful", 282, 108, LEFT]], { light: 160 }],
    [4, "They sail to the island of Cyprus to tell people about Jesus. A helper named John comes too.", "sea_of_galilee", [["paul", 122, 118], ["man_blue", 192, 112], ["youth_rust", 256, 98, LEFT]]],
    [7, "The governor there wants to hear God’s Word. A magician tries to stop him, and for a time the magician cannot see.", "stone_hall", [["paul", 96, 118], ["pontius_pilate_stern_questioning", 202, 114, LEFT], ["man_green_sad", 296, 110, LEFT]]],
    [12, "The governor sees what has happened, and he believes. He is amazed at the teaching about the Lord.", "stone_hall", [["paul", 124, 118], ["man_blue", 60, 110], ["roman_governor_glad", 234, 116, LEFT]], { light: 234 }],
    [14, "In another city, Paul tells how God kept His promise, and raised Jesus from the dead to save us.", "ancient_city_street", [["paul", 112, 120], ["elder_red", 208, 110, LEFT], ["young_woman_standing_gold", 268, 106, LEFT], ["youth_rust", 324, 96, LEFT]]],
    [48, "Many people who are not Jewish are glad, and they believe. Others send Paul and Barnabas away, but the new believers are full of joy.", "ancient_city_street", [["young_woman_joyful_gold", 84, 108], ["old_man_joyful", 152, 108], ["girl_joyful", 212, 82], ["young_man_joyful_rust", 278, 110, LEFT]]],
  ]],
  "ACT.14": ["A man in Lystra walks", [
    [8, "In Lystra there is a man who has never been able to walk. He listens closely to Paul.", "ancient_city_street", [["paul", 112, 118], ["man_blue", 48, 108], ["sick_man_sitting_begging", 222, 108, LEFT]]],
    [10, "Paul tells him to stand up, and he jumps to his feet and walks!", "ancient_city_street", [["paul", 118, 118], ["sick_man_standing_joyful", 218, 114, LEFT]], { light: 218 }],
    [11, "The people think that Paul and Barnabas are gods! They bring bulls and flowers to worship them.", "ancient_fortress_gate", [["paul_sad", 82, 116], ["man_blue_sad", 144, 110], ["ox", 244, 92, { y: 190, flip: true }], ["old_man_joyful", 318, 108, LEFT]]],
    [14, "Paul and Barnabas run into the crowd. They say that they are only people too, and to turn to the living God, who made everything.", "ancient_city_street", [["paul", 104, 118], ["man_blue", 170, 112], ["man_green", 254, 108, LEFT], ["young_woman_standing_gold", 318, 106, LEFT]]],
    [19, "Some angry men throw stones at Paul and leave him, thinking he is dead. But his friends come around him, and he gets up.", "desert_dusk", [["paul_sad", 176, 114, { mood: "pale" }], ["man_blue_sad", 100, 110], ["youth_rust_sad", 246, 96, LEFT]], { hush: true }],
    [21, "They go back to cheer up the new believers. Then they sail home and tell all that God has done.", "sea_of_galilee", [["paul", 126, 116], ["man_blue", 194, 112], ["young_woman_joyful_blue", 268, 108, LEFT], ["old_man_joyful", 326, 106, LEFT]]],
  ]],
  "ACT.15": ["Good news for everyone", [
    [1, "Some people say that believers who are not Jewish must keep the law of Moses to be saved. Paul and Barnabas do not agree.", "home_room_2", [["zechariah_priest_neutral", 86, 114], ["levi", 152, 110], ["paul", 242, 116, LEFT], ["man_blue", 310, 110, LEFT]]],
    [6, "The leaders meet in Jerusalem. Peter says that we are all saved in the same way, through the grace of the Lord Jesus.", "home_room", [["peter", 124, 118], ["elder_red", 224, 112, LEFT], ["man_green", 294, 110, LEFT]], { light: 124 }],
    [12, "Everyone is quiet while Barnabas and Paul tell about the wonders God has done.", "home_room", [["man_blue", 82, 112], ["paul", 152, 116], ["elder_red", 246, 112, LEFT], ["peter", 314, 110, LEFT]]],
    [22, "James agrees, and they write a letter. Judas and Silas help take it to Antioch.", "home_room", [["reuben", 100, 114], ["scroll_on_reading_stand", 164, 62, { y: 194, loop: "" }], ["silas", 226, 112, LEFT], ["paul", 298, 114, LEFT]]],
    [30, "The people read the letter, and it makes them very glad.", "ancient_city_street", [["silas", 84, 112], ["young_woman_joyful_gold", 168, 108, LEFT], ["old_man_joyful", 236, 108, LEFT], ["girl_joyful", 296, 82, LEFT]]],
    [36, "Later, Paul and Barnabas do not agree about taking John Mark along. Barnabas and Mark sail to Cyprus, and Paul goes with Silas.", "sea_of_galilee", [["youth_rust", 62, 96], ["man_blue_sad", 126, 110, LEFT], ["paul_sad", 232, 114], ["silas", 302, 110]]],
  ]],
  "ACT.19": ["The good news comes to Ephesus", [
    [1, "In Ephesus, Paul meets some men who know only about John’s baptism. They are baptized in the name of Jesus, and the Holy Spirit comes on them.", "nile_bank", [["paul", 112, 118], ["young_man_joyful_rust", 212, 110, LEFT], ["man_green", 278, 108, LEFT]], { light: 212 }],
    [8, "Paul teaches there for more than two years. God does amazing things through him, and sick people get well.", "ancient_city_street", [["paul", 112, 118], ["sick_man_standing_joyful", 210, 112, LEFT], ["young_woman_joyful_plum", 286, 108, LEFT]]],
    [18, "People who did magic bring their scrolls and burn them in front of everyone.", "ancient_city_street", [["campfire", 186, 86, { y: 194, loop: "flicker" }], ["scroll_open", 146, 36, { y: 196, loop: "" }], ["paul", 74, 116], ["man_green", 262, 108, LEFT], ["young_woman_standing_gold", 320, 106, LEFT]]],
    [23, "Demetrius makes silver shrines for a false goddess. He is afraid of losing his business, and he gets everyone angry.", "ancient_city_street", [["man_blue_angry", 132, 114, angry], ["levi", 220, 110, LEFT], ["man_green", 288, 108, LEFT]]],
    [29, "A big crowd shouts for two hours! At last the city clerk quiets them, and everyone goes home.", "ancient_city_street", [["elder_red", 116, 116], ["man_blue_sad", 214, 110, LEFT], ["youth_rust", 274, 98, LEFT], ["man_green", 326, 106, LEFT]]],
  ]],
  "ACT.21": ["Paul goes to Jerusalem", [
    [5, "Whole families walk with Paul to the beach. They kneel down and pray, and they say goodbye.", "sea_of_galilee", [["young_man_kneeling_rust", 82, 98], ["paul_praying", 176, 110], ["young_woman_standing_gold", 254, 106, LEFT], ["boy_standing", 312, 82, LEFT]]],
    [10, "A prophet named Agabus ties his own hands and feet with Paul’s belt. This is what will happen to Paul in Jerusalem.", "home_room_2", [["elder_red_sad", 124, 116], ["paul", 236, 116, LEFT]]],
    [12, "Everyone cries and begs him not to go. Paul says that he is ready to die for the Lord Jesus.", "home_room_2", [["paul_sad", 134, 118], ["young_woman_crying_plum", 226, 108, criesLeft], ["youth_rust_sad", 292, 98, LEFT]]],
    [17, "In Jerusalem the believers are glad to see him. He tells them what God has done, and they praise God.", "home_room", [["paul", 114, 118], ["reuben", 206, 112, LEFT], ["old_man_joyful", 276, 108, LEFT]]],
    [30, "Then an angry crowd grabs Paul at the temple and wants to kill him. Soldiers run in, and they stop the crowd.", "temple_courtyard", [["man_blue_angry", 58, 110, angry], ["levi", 118, 110], ["paul_sad", 206, 114], ["soldier_standing", 278, 116, LEFT]]],
    [40, "Paul asks if he may talk to the people. He stands on the steps, and everyone gets quiet.", "ancient_fortress_gate", [["paul", 126, 118], ["soldier_standing", 52, 112], ["man_green", 232, 108, LEFT], ["man_blue", 296, 106, LEFT]]],
  ]],
  "ACT.22": ["Paul tells his story", [
    [1, "Paul tells the crowd about himself. He used to hurt people who followed Jesus.", "ancient_fortress_gate", [["paul_sad", 118, 118], ["man_green", 226, 108, LEFT], ["man_blue", 288, 106, LEFT], ["soldier_standing", 46, 112]]],
    [6, "On the road to Damascus, a bright light shone around him, and he heard Jesus call his name.", "road_to_damascus", []],
    [12, "Paul could not see. A man named Ananias came to him, and he could see again. Ananias told him to get up and be baptized.", "home_room", [["reuben", 122, 114], ["paul", 228, 114, LEFT]], { light: 228 }],
    [22, "The crowd starts to shout again. The soldiers take Paul inside, and they are going to whip him.", "stone_hall", [["soldier_standing", 100, 114], ["paul_sad", 184, 114], ["roman_tomb_guard_a_alert", 270, 118, LEFT]]],
    [25, "Paul tells them that he is a Roman citizen. It is against the law to hurt him, and the commander is afraid.", "stone_hall", [["paul", 126, 118], ["soldier_standing", 238, 114, LEFT]]],
  ]],
  "ACT.23": ["Paul’s nephew helps to save him", [
    [1, "Paul stands in front of the leaders. They start to argue with each other, and it gets so loud that the soldiers take Paul away.", "stone_hall", [["paul", 64, 114], ["soldier_standing", 132, 112], ["zechariah_priest_neutral", 232, 114, LEFT], ["levi", 300, 110]]],
    [11, "That night the Lord stands near Paul and tells him to be brave. Paul will tell about Him in Rome too.", "home_night", [["paul", 180, 118]], { light: 180 }],
    [12, "More than forty men make a secret plan to kill Paul. But his nephew hears about it!", "ancient_city_street", [["levi", 84, 112], ["man_blue_angry", 154, 110, LEFT], ["youth_rust", 304, 98, LEFT]], { dark: 0.25 }],
    [16, "He tells Paul, and then he bravely tells the commander.", "stone_hall", [["youth_rust", 142, 104], ["soldier_standing", 236, 122, LEFT]]],
    [23, "That night, hundreds of soldiers ride and walk with Paul and take him safely away.", "hills_night", [["soldier_standing", 74, 114], ["horse", 178, 122, { y: 192 }], ["paul", 176, 82, { y: 134, shade: false }], ["soldier_standing", 290, 114]]],
  ]],
  "ACT.24": ["Paul speaks to Governor Felix", [
    [1, "The leaders come to Governor Felix. They blame Paul for things he did not do.", "stone_hall", [["pontius_pilate_stern_questioning", 78, 118], ["zechariah_priest_neutral", 184, 114, LEFT], ["levi", 246, 110, LEFT], ["paul", 318, 112, LEFT]]],
    [10, "Paul answers calmly. He worships God, and he believes that the dead will be raised.", "stone_hall", [["paul", 126, 120], ["soldier_standing", 50, 112], ["pontius_pilate_stern_questioning", 248, 118, LEFT]]],
    [24, "Felix and his wife, Drusilla, listen to Paul talk about faith in Jesus. Felix gets scared and sends him away.", "palace_windows", [["paul", 104, 118], ["pontius_pilate_stern_questioning", 216, 118, LEFT], ["young_woman_standing_plum", 294, 110, LEFT]]],
    [27, "Felix leaves Paul under guard for two years. Paul’s friends are allowed to take care of him.", "stone_hall", [["paul", 122, 116], ["timothy", 198, 104, LEFT], ["bread_on_table", 160, 58, { y: 194, loop: "" }], ["soldier_standing", 298, 114, LEFT]]],
  ]],
  "ACT.25": ["Paul asks to see Caesar", [
    [1, "There is a new governor, named Festus. The leaders ask him to send Paul to Jerusalem, because they plan to kill him on the way.", "palace_windows", [["zechariah_priest_neutral", 84, 114], ["levi", 150, 110], ["pontius_pilate_stern_questioning", 262, 118, LEFT]]],
    [8, "Paul says that he has done nothing wrong.", "stone_hall", [["paul", 122, 118], ["soldier_standing", 50, 112], ["pontius_pilate_stern_questioning", 248, 118, LEFT]]],
    [11, "He asks to have Caesar decide. Festus says that he will go to Caesar!", "stone_hall", [["pontius_pilate_stern_questioning", 118, 120], ["paul", 238, 118, LEFT]]],
    [13, "King Agrippa and Bernice come to visit. They want to hear what Paul has to say.", "palace_throne", [["king_red", 112, 120], ["young_woman_standing_gold", 186, 110], ["roman_governor_glad", 276, 116, LEFT]]],
  ]],
  "ACT.26": ["Paul speaks to King Agrippa", [
    [1, "King Agrippa tells Paul that he may speak. Paul is glad to tell his story.", "palace_throne", [["paul", 116, 120], ["king_red", 234, 120, LEFT], ["young_woman_standing_gold", 306, 110, LEFT]]],
    [12, "He tells how a light brighter than the sun shone on the road, and how Jesus spoke to him.", "road_to_damascus", []],
    [16, "Jesus sent him to help people turn from darkness to light, so that God would forgive their sins.", "palace_throne", [["paul", 180, 122]], { light: 180 }],
    [24, "Festus shouts that Paul is out of his mind. Paul says that his words are true.", "palace_throne", [["pontius_pilate_stern_questioning", 112, 118], ["paul", 236, 118, LEFT]]],
    [28, "Paul wishes that everyone listening would believe too. The king says that Paul has done nothing wrong.", "palace_throne", [["paul", 112, 118], ["king_red", 226, 120, LEFT], ["young_woman_standing_gold", 302, 110, LEFT]]],
  ]],
  // Hebrews
  "HEB.11": ["People who trusted God", [
    [1, "Faith is being sure of what we hope for, even when we cannot see it yet.", "hills_night", [["stars", 180, 60], ["abraham", 180, 122]]],
    [7, "By faith, Noah built an ark before the flood came, and his family was saved.", "hills_dusk", [["noahs_ark", 226, 176, { y: 190, loop: "" }], ["noah", 72, 114]]],
    [8, "By faith, Abraham went where God sent him, though he did not know where he was going.", "wilderness_desert_road", [["abraham", 214, 120], ["sarah_older_neutral", 140, 110], ["camel", 60, 100]]],
    [11, "Sarah was too old to have a baby. But God kept His promise, and she had a son.", "home_room", [["sarah_infant_isaac", 180, 120]], { light: 180 }],
    [24, "By faith, Moses chose to be with God’s people instead of living like a prince in Egypt.", "wilderness_desert_road", [["moses_staff_solemn", 128, 120], ["man_green", 228, 108, LEFT], ["young_woman_standing_gold", 290, 106, LEFT]]],
    [30, "By faith, the walls of Jericho fell. And Rahab was kept safe, because she welcomed the spies.", "rahab_two_spies_roof", []],
    [32, "There is no time to tell about them all: Gideon, Samson, David, Samuel and many more. They trusted God!", "hills_dusk", [["samson_strong", 76, 116], ["david", 160, 106], ["joshua_armored_neutral", 236, 112, LEFT], ["elder_red", 308, 110, LEFT]]],
  ]],
};
