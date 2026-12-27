// The kids' picture books for the New Testament. Tools: js/art/picture-book.js and scenery.js.
// Each page follows its passage, in order. God the Father is never drawn as a person.
import { backdrop, onePicture, paint, pictureBook, put, someone, storybook } from "./picture-book.js";
import {
  DESERT, EVENING, STORMY, beam, boat, cave, cityWall, crosses, hills, house, room, sail, shadow, sky, stable, table, tomb, water,
} from "./scenery.js";

// Moves used often: coming in from a side, going out, appearing, fading away.
const from = (dx, by = 45) => ({ "0": [dx], [`${by}-100`]: [0] });
const shows = (start, end) => ({ [`0-${start}`]: [0, 0, 0], [`${end}-100`]: [0, 0, 1] });
const leaves = (start, end) => ({ [`0-${start}`]: [0, 0, 1], [`${end}-100`]: [0, 0, 0] });
const air = { shade: false };
const town = () => backdrop("ancient_city_street");

// The angel tells Mary she will have a son, Jesus; she is troubled, then believes (1:26-38). She
// visits Elizabeth, who is full of joy (1:39-45).
const annunciation = (chapter) =>
  storybook(chapter, "news", "An angel tells Zechariah that he will have a son, John. The angel comes to Mary too. She is troubled at first, and the angel tells her not to be afraid. She will have a son, Jesus. Then Mary visits Elizabeth, and they are full of joy.", [
    { from: 1, words: "An angel tells Zechariah that he and Elizabeth will have a son, and his name will be John.", seconds: 12, parts: [
      paint(room(["#d8c3a0", "#b99a70"], "#8d6b47")), put("oil_lamp", 40, 150, 40, { ...air, loop: "twinkle" }), paint(beam(254, 170), { at: shows(8, 25) }), put("angel_standing", 254, 168, 112, { ...air, loop: "float", at: { "0-8": [0, -30, 0], "30-100": [0, 0, 1] } }),
      someone("zechariah_priest_neutral", 116, { size: 114, at: leaves(24, 30) }), someone("zechariah_startled", 116, { size: 114, at: shows(22, 28) }),
    ] },
    { from: 26, words: "An angel comes to Mary and tells her not to be afraid. She will have a son, Jesus.", seconds: 12, parts: [backdrop("mary_angel_annunciation")] },
    { from: 39, words: "Mary visits Elizabeth, and Elizabeth is full of joy.", seconds: 11, parts: [backdrop("hill_country_olive_fig_trees"), someone("mary", 128, { size: 112, at: from(-120, 45) }), someone("elizabeth_greeting_mary", 236, { flip: true, size: 114 })] },
    { from: 57, words: "Elizabeth’s baby is born. Zechariah writes that his name is John, and then he can talk again.", seconds: 11, parts: [paint(room(undefined, undefined, [180, 74])), someone("zechariah_writing_tablet", 98, { size: 114, at: leaves(55, 62) }), someone("zechariah_thankful", 98, { size: 114, at: shows(53, 60) }), someone("elizabeth_prayerful_gratitude", 268, { size: 112 }), put("baby_basket", 182, 198, 74, { loop: "sway" })] },
  ]);

// An angel speaks to Joseph in a dream (1:20-23). Jesus is born, and Joseph names Him (1:24-25).
const josephsDream = (chapter) =>
  storybook(chapter, "dream", "Joseph is worried. While he sleeps, an angel tells him not to be afraid to take Mary as his wife. Then baby Jesus is born, and Joseph gives Him His name.", [
    { from: 1, words: "In a dream, an angel tells Joseph not to be afraid to take Mary as his wife.", seconds: 11, parts: [
      paint(room(["#4b5478", "#3a4163"], "#5a4a48", [60, 76], true)), paint(beam(250, 160), { at: shows(15, 40) }),
      someone("joseph_sad", 120, { asleep: true, size: 112 }), put("angel_standing", 250, 160, 110, { ...air, loop: "float", at: { "0-15": [0, -24, 0], "45-100": [0, 0, 1] } }), put("oil_lamp", 330, 188, 38, { loop: "twinkle" }),
    ] },
    { from: 24, words: "Baby Jesus is born, and Joseph gives Him His name.", seconds: 11, parts: [paint(stable()), paint(beam(180, 170)), someone("joseph", 84, { size: 114 }), someone("mary", 276, { size: 108 }), put("baby_jesus", 180, 198, 88, { loop: "breathe" })] },
  ]);

// Mary and Joseph travel to Bethlehem (2:4-5). Jesus is born and laid in a manger (2:7). Shepherds
// are afraid, and the angel brings good news (2:8-14). They hurry to see Him (2:16). At twelve, He
// listens to the teachers in the temple (2:46-47).
const birth = (chapter) =>
  storybook(chapter, "birth", "Mary and Joseph travel to Bethlehem. Baby Jesus is born and laid in a manger. Shepherds in the fields are afraid when an angel comes, but the news is good, and they hurry to see the baby. Simeon and Anna thank God for Him. Later, when He is twelve, Jesus sits with the teachers in the temple.", [
    { from: 1, words: "Mary and Joseph travel to Bethlehem.", seconds: 9, parts: [backdrop("mary_joseph_journey_bethlehem")] },
    { from: 6, words: "Baby Jesus is born, and Mary lays Him in a manger.", seconds: 11, parts: [backdrop("jesus_birth_manger")] },
    { from: 8, words: "Shepherds in the fields are afraid when an angel comes, but the news is good!", seconds: 12, parts: [backdrop("shepherds_hear_angel")] },
    { from: 15, words: "The shepherds hurry to see the baby, and they praise God.", seconds: 11, parts: [backdrop("shepherds_visit_baby_jesus")] },
    { from: 21, words: "Mary and Joseph bring Jesus to the temple. Simeon has waited a long time to see Him. He and Anna thank God.", seconds: 11, parts: [backdrop("simeon_anna_baby")] },
    { from: 41, words: "When Jesus is twelve, He sits with the teachers in the temple, listening and asking questions.", seconds: 11, parts: [backdrop("boy_jesus_temple")] },
  ], 1);

// Wise men follow the star to Jerusalem and on to the house (2:1-11); they bow and give gold,
// frankincense and myrrh. Warned in a dream, the family leaves for Egypt by night (2:13-14).
const magi = (chapter) =>
  storybook(chapter, "magi", "Wise men from the east ride their camels, following a star. They find the child Jesus with His mother Mary, bow down and give Him gold, frankincense and myrrh. Then by night Joseph takes Mary and Jesus safely to Egypt.", [
    { from: 1, words: "Wise men from the east follow a star to find the new King.", seconds: 10, parts: [
      paint(sky("night")), put("star", 296, 72, 56, { ...air, loop: "twinkle" }), paint(hills(118, EVENING)),
      ...[["solomon", 262, 0], ["man_blue", 160, 0.4], ["elder_red", 58, 0.8]].flatMap(([who, x, wait]) => [put("camel", x - 38, 188, 82, { flip: true, loop: "walk", wait, at: { "0": [-120], "100": [20] } }), someone(who, x, { size: 98, loop: "walk", wait, at: { "0": [-120], "100": [20] } })]),
    ] },
    { from: 9, words: "They find Jesus with His mother Mary. They bow down and give Him gold, frankincense and myrrh.", seconds: 12, parts: [backdrop("wise_men_visit_young_jesus_house")] },
    { from: 13, words: "At night, Joseph takes Mary and Jesus away to Egypt, where they will be safe.", seconds: 10, parts: [
      paint(sky("night")), put("crescent_moon", 60, 66, 44, air), put("stars", 200, 60, 50, { ...air, loop: "twinkle" }), paint(hills(118, EVENING)), put("palm_tree", 330, 166, 110, { loop: "sway" }),
      someone("joseph_sad", 210, { loop: "walk", size: 106, at: { "0": [-60], "100": [40] } }), put("boy_standing", 50, 152, 52, { ...air, loop: "walk", at: { "0": [-60], "100": [40] } }), put("donkey_foal", 70, 192, 92, { loop: "walk", at: { "0": [-60], "100": [40] } }), someone("mary_sad", 140, { loop: "walk", size: 100, wait: 0.3, at: { "0": [-60], "100": [40] } }),
    ] },
  ], 1);

// John baptizes in the Jordan. Jesus comes up from the water; the Spirit comes down like a dove
// (Matthew 3:13-17).
const baptism = (chapter) =>
  storybook(chapter, "baptism", "John the Baptist stands in the Jordan River. Jesus comes to be baptized. A light shines from heaven and a dove comes down.", [
    { from: { "MAT.3": 1, "MRK.1": 1 }, words: "John lives in the wilderness and eats locusts and wild honey. He tells people to turn back to God.", seconds: 9, parts: [backdrop("wilderness_desert_road"), put("john_baptist_locust_food", 180, 190, 126, { loop: "breathe" })] },
    { from: { "MAT.3": 5, "MRK.1": 5, "LUK.3": 1 }, words: "People come to John, and he baptizes them in the Jordan River.", seconds: 9, parts: [backdrop("john_baptizes_people")] },
    { from: { "MAT.3": 13, "MRK.1": 9, "LUK.3": 21 }, words: "Jesus is baptized too. When He comes up out of the water, the Spirit comes down like a dove, and a voice speaks from heaven.", seconds: 12, parts: [backdrop("jesus_baptism")] },
  ]);

// Jesus goes up on the mountain and teaches the crowds (Matthew 5:1-2): the birds and the flowers (6:26-29).
const sermon = () =>
  pictureBook("sermon", "Jesus goes up on a hillside and teaches many people. He tells them to look at the birds and the wildflowers, which God cares for.", [
    { seconds: 11, parts: [paint(sky("day")), put("mount_of_olives", 180, 270, 336, { ...air, wide: true }), someone("jesus_sitting_talking", 180, { y: 160, size: 104 }), someone("ruth", 48, { size: 92 }), someone("peter", 104, { y: 199, size: 84 }), someone("man_green", 258, { y: 199, size: 88, flip: true }), someone("leah", 320, { size: 92, flip: true })] },
    { seconds: 11, parts: [backdrop("hill_country_olive_fig_trees"), someone("jesus", 180, { size: 112 }), put("wildflowers", 86, 196, 88, { loop: "sway" }), put("wildflowers", 288, 194, 80, { loop: "sway", wait: 2 }), put("sparrow", 270, 76, 46, { ...air, loop: "float", at: from(120, 40) }), put("sparrow", 84, 92, 40, { ...air, flip: true, loop: "float", wait: 2, at: from(-120, 50) })] },
  ]);

// Ask, and it will be given (Matthew 7:7-11). The house on the rock stands, and the house on the sand
// falls (7:24-27).
const houses = (chapter) =>
  storybook(chapter, "houses", "On the hillside Jesus teaches people to ask God for what they need. He tells of two houses in a storm. The house built on rock stands, and the house built on sand falls.", [
    { from: 1, words: "Jesus teaches on the hillside. He tells people to ask God, who gives good gifts to His children.", seconds: 10, parts: [paint(sky("day")), put("mount_of_olives", 180, 270, 336, { ...air, wide: true }), someone("jesus_sitting_talking", 180, { y: 160, size: 104 }), someone("ruth", 48, { size: 92 }), someone("peter", 104, { y: 199, size: 84 }), someone("man_green", 258, { y: 199, size: 88, flip: true }), someone("leah", 320, { size: 92, flip: true })] },
    { from: 24, words: "He tells of two houses. Rain and wind come. The one on rock stands, and the one on sand falls. Hear His words and do them!", seconds: 11, parts: [backdrop("wise_foolish_houses")] },
  ]);

// Stories Jesus tells about the kingdom of heaven: the sower (Matthew 13:3-9, 18-23), the mustard seed
// (13:31-32), the treasure (13:44) and the pearl (13:45-46).
const parables = (chapter) =>
  storybook(chapter, "parables", "Jesus tells stories about the kingdom of heaven: a sower and four kinds of soil, a tiny mustard seed that grows big, a treasure hidden in a field, and one very precious pearl. Then He goes to His hometown.", [
    { from: 1, words: "A farmer scatters seed. Some falls on the path, some on rocks and some among thorns. The seed in good soil grows!", seconds: 12, parts: [backdrop("sower_four_soils")] },
    { from: 31, words: "A mustard seed is tiny, but it grows so big that birds come and rest in its branches.", seconds: 10, parts: [backdrop("mustard_seed_and_tree")] },
    { from: 44, words: "A man finds treasure hidden in a field. He gladly sells all he has to buy that field.", seconds: 9, parts: [backdrop("hidden_treasure")] },
    { from: 45, words: "A merchant finds one very precious pearl, and he sells everything he has to buy it.", seconds: 9, parts: [backdrop("pearl_of_great_price")] },
    { from: 53, words: "Jesus teaches in His hometown. People there know Him as the carpenter’s son. The picture shows what that might have looked like.", seconds: 11, parts: [backdrop("joseph_carpentry")] },
  ]);

// Ten bridesmaids, five of them ready (Matthew 25:1-13). Servants trusted with their master's money
// (25:14-30).
const ready = (chapter) =>
  storybook(chapter, "ready", "Jesus tells two stories about being ready. Ten bridesmaids wait with lamps, and five have brought enough oil. A master trusts his servants with money, and two of them use it well.", [
    { from: 1, words: "Ten bridesmaids wait for the bridegroom. Five have extra oil for their lamps, and five do not. Jesus says to be ready!", seconds: 11, parts: [backdrop("ten_bridesmaids")] },
    { from: 14, words: "A master trusts three servants with his money. Two use it well. One is afraid and hides his in the ground.", seconds: 11, parts: [paint(room(undefined, undefined, [180, 72])), someone("elder_red", 64, { size: 112 }), someone("man_blue", 160, { size: 104, flip: true }), someone("man_green", 232, { size: 106, flip: true }), someone("youth_rust_sad", 314, { size: 92, flip: true })] },
  ]);

// The boat fills in the storm while Jesus sleeps; the disciples are afraid. He tells the wind and
// the sea to be still (Mark 4:37-41).
const storm = (chapter) =>
  storybook(chapter, "storm", "A great storm hits the boat, and Jesus is asleep. His friends are afraid and wake Him. Jesus tells the wind and the waves to be still, and the sea grows calm." + (chapter === "MAT.8" ? " Before this, a Roman officer asks Jesus to heal his servant." : ""), [
    { from: { "MAT.8": 5 }, words: "A Roman officer asks Jesus to heal his servant. He believes that Jesus only has to say the word, and the servant is healed.", seconds: 12, parts: [backdrop("centurion_asks_jesus")] },
    { from: { "MAT.8": 23, "MRK.4": 1, "LUK.8": 1 }, words: "A great storm hits the boat, and Jesus is asleep. His friends are afraid.", seconds: 12, parts: [
      paint(sky("storm")), put("thunderstorm", 70, 84, 96, { ...air, loop: "drift" }), put("rain_cloud", 296, 80, 92, { ...air, loop: "drift", wait: 6 }), paint(water(122, ...STORMY), { loop: "drift" }),
      paint(sail(180, 140, 0.95), { loop: "sway" }), put("peter_sad", 124, 164, 86, { ...air, loop: "sway" }), put("man_blue_sad", 236, 162, 82, { ...air, flip: true, loop: "sway" }), put("jesus", 180, 172, 80, { ...air, asleep: true, loop: "sway" }),
      paint(boat(180, 136, 1.05), { loop: "sway" }), paint(water(172, ...STORMY), { loop: "drift", wait: 8 }), put("ocean_wave", 30, 198, 84, { ...air, loop: "float" }), put("ocean_wave", 336, 200, 78, { ...air, flip: true, loop: "float", wait: 2 }),
    ] },
    { from: { "MAT.8": 26, "MRK.4": 39, "LUK.8": 24 }, words: "Jesus speaks to the wind and the waves, and the sea grows calm.", seconds: 13, parts: [
      paint(sky("storm")), paint(sky("dawn"), { at: shows(25, 60) }), put("rain_cloud", 296, 80, 92, { ...air, at: { "0-20": [0], "55-100": [90, -20, 0] } }), put("sun", 60, 74, 60, { ...air, loop: "twinkle", at: shows(45, 70) }),
      paint(water(138), { loop: "drift" }), paint(sail(180, 140, 0.95)), ...["peter", "man_blue"].flatMap((n, i) => [put(`${n}_sad`, 110 + i * 142, 164, 84, { ...air, flip: i === 1, loop: "breathe", at: leaves(50, 62) }), put(n, 110 + i * 142, 164, 84, { ...air, flip: i === 1, loop: "breathe", at: shows(46, 58) })]),
      put("jesus", 180, 164, 104, { ...air, loop: "breathe" }), paint(boat(180, 136, 1.05), { loop: "float" }), paint(water(176), { loop: "drift", wait: 8 }),
    ] },
  ]);

// Jesus walks on the sea at night; the disciples are frightened. Peter walks to Him, is afraid and
// sinks, and Jesus takes hold of him (Matthew 14:25-32).
const walksOnWater = (chapter) =>
  storybook(chapter, "walk", "John the Baptist is in prison. Jesus feeds a big crowd. That night Jesus walks on the water toward His friends in the boat. Peter steps out to meet Him, becomes afraid and starts to sink. Jesus reaches out and saves him.", [
    { from: 1, words: "John the Baptist is in prison, because he told King Herod what was right.", seconds: 10, parts: [backdrop("john_baptist_in_prison")] },
    { from: 6, words: "At his birthday feast King Herod makes a foolish promise, and because of it John is put to death. John’s friends lay him in a tomb.", seconds: 10, parts: [backdrop("herod_banquet_covered_platter", { hush: true })], gentle: [backdrop("john_baptist_in_prison", { hush: true })] },
    { from: 13, words: "A big crowd follows Jesus, and He cares about them. With five loaves and two fish, He feeds them all.", seconds: 11, parts: [backdrop("feeding_five_thousand")] },
    { from: 22, words: "That night Jesus walks on the water toward His friends in the boat, and they are frightened.", seconds: 10, parts: [
      paint(sky("night")), put("full_moon", 60, 64, 44, air), paint(water(118, "#2f4a78", "#6d8bb8"), { loop: "drift" }), someone("jesus", 84, { ...air, y: 166, size: 88, at: from(-90, 90) }),
      paint(sail(272, 140, 0.8)), put("peter_sad", 244, 160, 72, { ...air, loop: "breathe" }), put("man_blue_sad", 304, 160, 70, { ...air, flip: true, loop: "breathe" }), paint(boat(272, 142, 0.8), { loop: "float" }), paint(water(172, "#2f4a78", "#6d8bb8"), { loop: "drift", wait: 8 }),
    ] },
    { from: 28, words: "Peter steps out, becomes afraid and starts to sink. Jesus reaches out and takes hold of him.", seconds: 12, parts: [backdrop("peter_reaching_on_water")] },
  ]);

// Five loaves and two fish feed over five thousand, with twelve baskets left (John 6:5-13).
const loaves = (chapter) =>
  storybook(chapter, "loaves", "A boy gives his small lunch of bread and fish. Jesus thanks God, and there is enough for the whole crowd, with baskets left over." + (chapter === "LUK.9" ? " Later, on a mountain, Jesus shines with bright light, and He makes a boy well." : ""), [
    { from: { "MRK.6": 1 }, words: "Jesus teaches in His hometown. People there know Him as the carpenter, Mary’s son. The picture shows what His younger days might have looked like.", seconds: 11, parts: [backdrop("joseph_carpentry")] },
    { from: { "MRK.6": 14 }, words: "John the Baptist is in prison, because he told King Herod what was right.", seconds: 10, parts: [backdrop("john_baptist_in_prison")] },
    { from: { "MRK.6": 21 }, words: "At his birthday feast King Herod makes a foolish promise, and because of it John is put to death. John’s friends lay him in a tomb.", seconds: 10, parts: [backdrop("herod_banquet_covered_platter", { hush: true })], gentle: [backdrop("john_baptist_in_prison", { hush: true })] },
    { from: { "MRK.6": 30, "LUK.9": 1, "JHN.6": 1 }, words: "A big crowd is hungry, and there are only five loaves and two fish.", seconds: 10, parts: [backdrop("sea_of_galilee"), someone("jesus", 224, { size: 112 }), someone("samuel_boy", 120, { size: 82, at: from(-120, 45) }), put("five_loaves_two_fish", 166, 198, 52, { at: shows(45, 58) }), someone("peter", 312, { size: 104, flip: true })] },
    { from: { "MRK.6": 41, "LUK.9": 16, "JHN.6": 10 }, words: "Jesus thanks God for the food.", seconds: 9, parts: [backdrop("feeding_five_thousand")] },
    { from: { "MRK.6": 42, "JHN.6": 11 }, words: "There is bread and fish for everyone.", seconds: 10, parts: [backdrop("feeding_distribution_baskets")] },
    { from: { "MRK.6": 43, "LUK.9": 17, "JHN.6": 12 }, words: "Everyone has enough, with twelve baskets left over!", seconds: 12, parts: [backdrop("feeding_twelve_baskets_leftovers")] },
    { from: { "LUK.9": 28 }, words: "On a mountain, Jesus shines with bright light. Moses and Elijah talk with Him, and Peter, James and John see it.", seconds: 12, parts: [backdrop("transfiguration")] },
    { from: { "LUK.9": 37 }, words: "The next day a father asks Jesus to help his only son, and Jesus makes the boy well.", seconds: 11, parts: [backdrop("boy_restored_mark9")] },
  ]);

// Another day, seven loaves and a few small fish feed four thousand (Matthew 15:32-38).
const fourThousand = () =>
  pictureBook("seven", "A big crowd has been with Jesus for three days, and they are hungry. Jesus cares about them. He gives thanks for seven loaves and a few fish, and everyone has enough.", [
    { seconds: 14, parts: [
      paint(sky("dusk")), paint(hills(98, DESERT)), someone("jesus", 180, { y: 164, size: 104 }), someone("peter", 118, { y: 170, size: 86 }), someone("man_green", 54, { y: 172, size: 86 }), someone("elder_red", 250, { y: 170, size: 86, flip: true }), someone("youth_rust", 312, { y: 172, size: 78, flip: true }), someone("leah", 30, { size: 80 }), someone("ruth", 332, { size: 80, flip: true }),
      ...[92, 150, 208, 266].map((x, i) => put("loaves_and_fish", x, 199, 48, { at: { [`0-${15 + i * 12}`]: [0, 6, 0, 0.6], [`${27 + i * 12}-100`]: [0, 0, 1, 1] } })),
    ] },
  ]);

// After He rose, Jesus stands on the shore at daybreak; the net fills, and breakfast is waiting on
// a charcoal fire (John 21:4-13).
const breakfast = (chapter) =>
  storybook(chapter, "breakfast", "Early in the morning Jesus stands on the shore, alive again. His friends in the boat catch a great many fish. On the beach Jesus has a warm fire, with fish and bread for breakfast.", [
    { from: 1, words: "Jesus stands on the shore, alive again. His friends catch a great many fish.", seconds: 10, parts: [paint(sky("dawn")), put("sun", 312, 82, 60, { ...air, loop: "twinkle" }), paint(water(112), { loop: "drift" }), put("peter", 214, 140, 64, { ...air, loop: "breathe" }), put("john_apostle", 262, 140, 62, { ...air, flip: true, loop: "breathe" }), paint(boat(238, 124, 0.72), { loop: "float" }), ...[[196, 170], [240, 176], [284, 170]].map(([x, y], i) => put("fish", x, y, 28, { ...air, loop: "float", wait: i, at: shows(30 + i * 8, 48 + i * 8) })), paint(`<path d="M-20 200 V 142 C 50 138, 110 160, 170 200 Z" fill="#ecd3a0"/>`), someone("jesus", 66, { size: 108 }), put("campfire", 122, 198, 34, { ...air, loop: "flicker" })] },
    { from: 9, words: "On the beach there is a warm fire. Jesus gives them bread and fish for breakfast.", seconds: 12, parts: [backdrop("resurrection_breakfast_shore")] },
  ]);

// Jesus helps the tired fishermen catch more fish than their nets can hold (Luke 5:4-10).
const nets = (chapter) =>
  storybook(chapter, "nets", "Peter and his friends have fished and caught nothing. Jesus tells them to let down their nets, and the nets fill with fish. Jesus asks Peter to follow Him.", [
    { from: 1, words: "Peter and his friends have fished all night and caught nothing.", seconds: 8, parts: [paint(sky("dawn")), paint(water(120), { loop: "drift" }), paint(sail(180, 142, 0.9)), put("peter_sad", 128, 166, 90, { ...air, loop: "breathe" }), put("jesus", 228, 164, 94, { ...air, flip: true, loop: "breathe" }), paint(boat(180, 138, 1.05), { loop: "float" }), paint(water(178), { loop: "drift", wait: 8 })] },
    { from: 6, words: "Now the nets are full of fish! Jesus asks Peter to follow Him.", seconds: 13, parts: [
      paint(sky("day")), put("sun", 316, 58, 52, { ...air, loop: "twinkle" }), paint(water(120), { loop: "drift" }), put("peter", 128, 166, 90, { ...air, loop: "breathe" }), put("jesus", 228, 164, 94, { ...air, flip: true, loop: "breathe" }), paint(boat(180, 138, 1.05), { loop: "float" }),
      paint(`<path d="M34 150 Q 40 214 180 204 Q 320 214 326 150" fill="none" stroke="#f0e3c4" stroke-width="2.6"/><path d="${Array.from({ length: 14 }, (_, i) => `M${44 + i * 21} ${168 + Math.abs(i - 6.5) * -1} l 21 34 m0 -34 l -21 34`).join(" ")}" stroke="#f0e3c4" stroke-width="1.4" opacity=".75"/>`, { at: shows(6, 26) }),
      ...[[52, 176, 36], [88, 192, 34], [124, 198, 30], [230, 198, 32], [270, 188, 36], [312, 176, 34], [178, 199, 34]].map(([x, y, size], i) => put("fish", x, y, size, { ...air, flip: x > 180, loop: "float", wait: i * 0.6, at: { [`0-${10 + i * 6}`]: [x > 180 ? 60 : -60, 30, 0], [`${28 + i * 6}-100`]: [0, 0, 1] } })),
    ] },
  ]);

// "Let the little children come to Me" (Mark 10:13-16).
const children = (chapter) =>
  storybook(chapter, "children", "Families bring their children to Jesus. The disciples try to send them away. Jesus welcomes the children, and He blesses them." + (chapter === "MAT.19" ? "" : " Later a blind man calls out to Him, and Jesus gives him his sight."), [
    { from: { "MAT.19": 1, "MRK.10": 1, "LUK.18": 1 }, words: "Families bring their children to Jesus, but the disciples try to send them away.", seconds: 8, parts: [backdrop("flat_roof_home"), someone("jesus", 256, { size: 110 }), someone("peter", 188, { flip: true, size: 104 }), someone("ruth_sad", 40, { size: 104 }), someone("girl_scared", 98, { size: 76 }), someone("boy_scared", 136, { size: 74 })] },
    { from: { "MAT.19": 14, "MRK.10": 14, "LUK.18": 16 }, words: "Jesus says to let the children come to Him, and He blesses them.", seconds: 12, parts: [backdrop("jesus_welcomes_blesses_children")] },
    { from: { "MRK.10": 46, "LUK.18": 35 }, words: "A blind man beside the road calls out to Jesus. Jesus stops and asks what he wants.", seconds: 10, parts: [backdrop("bartimaeus_seeking")] },
    { from: { "MRK.10": 52, "LUK.18": 42 }, words: "Jesus gives him his sight, and he follows Jesus along the road.", seconds: 10, parts: [backdrop("bartimaeus_healed")] },
  ]);

// Zacchaeus climbs a tree to see Jesus, who comes to his house; he gives back what he took (Luke 19:1-9).
const zacchaeus = (chapter) =>
  storybook(chapter, "zacchaeus", "Zacchaeus is too short to see over the crowd, so he climbs a tree. Jesus looks up and says He is coming to his house. Zacchaeus is glad, and he promises to give back what he took.", [
    { from: 1, words: "Zacchaeus wants to see Jesus, but he is too short to see over the crowd.", seconds: 9, parts: [backdrop("ancient_city_street"), someone("man_green", 250, { size: 106 }), someone("elder_red", 312, { size: 106, flip: true }), someone("young_woman_standing_gold", 194, { size: 98 }), someone("zacchaeus_standing_upward_gaze", 100, { size: 84 })] },
    { from: 4, words: "He runs ahead and climbs a tree. Jesus looks up and tells him to come down.", seconds: 11, parts: [backdrop("ancient_city_street"), put("zacchaeus_perched_sycamore", 268, 190, 172), someone("jesus", 116, { size: 112, at: from(-150, 50) }), someone("man_green", 38, { size: 98 })] },
    { from: 6, words: "Jesus comes to his house. Zacchaeus is glad, and he promises to give back what he took.", seconds: 10, parts: [paint(room(undefined, undefined, [180, 72])), someone("jesus", 92, { size: 112 }), someone("zacchaeus_joyful", 270, { flip: true, size: 92 }), paint(table(180, 192, 104))] },
  ]);

// A hurt man is passed by twice; a Samaritan stops, cares for him and takes him to an inn (Luke 10:30-35).
const samaritan = (chapter) =>
  storybook(chapter, "samaritan", "A man lies hurt beside the road, and others walk past him. A Samaritan stops, takes care of him, and brings him on his donkey to an inn to rest.", [
    { from: 1, words: "Jesus tells a story. A man lies hurt beside the road, and two others walk past him.", seconds: 12, parts: [backdrop("wilderness_desert_road"), someone("samaritan_priest_passing_by", 44, { y: 166, size: 86, loop: "walk", at: { "0": [-90], "100": [250] } }), someone("samaritan_levite_passing_by", 44, { flip: true, y: 166, size: 86, loop: "walk", at: { "0-20": [-110], "100": [130] } }), someone("samaritan_injured_traveler_reclining", 214, { size: 108 })] },
    { from: 33, words: "A Samaritan stops and takes care of him.", seconds: 11, parts: [backdrop("good_samaritan")] },
    { from: 35, words: "He asks the man at the inn to look after him until he comes back.", seconds: 9, parts: [town(), someone("young_man_standing", 234, { size: 106 }), put("samaritan_injured_traveler_reclining", 152, 196, 100), put("samaritan_donkey_with_pack", 58, 192, 104, { loop: "breathe" }), someone("man_blue", 302, { flip: true, size: 104 })] },
    { from: 38, words: "Martha is busy with all the work. Her sister Mary sits and listens to Jesus, and He says Mary has chosen well.", seconds: 11, parts: [backdrop("mary_martha_listening")] },
  ]);

// A son leaves home, spends everything and is hungry, and comes back. His father sees him far off,
// runs and hugs him, and there is a feast (Luke 15:13-24).
const prodigal = (chapter) =>
  storybook(chapter, "prodigal", "A son leaves home and wastes all his money. He is hungry, alone and sorry, and he starts home. His father sees him far away, runs to him and hugs him, and the family celebrates.", [
    { from: 1, words: "Jesus tells of a shepherd who has a hundred sheep and loses one. He looks until he finds it, and carries it home with joy.", seconds: 11, parts: [backdrop("lost_sheep")] },
    { from: 11, words: "Jesus tells a story. A son takes his share of the money, goes far away and wastes it all.", seconds: 8, parts: [backdrop("wilderness_desert_road"), someone("elder_red_sad", 60, { size: 108 }), someone("youth_rust", 250, { size: 98, loop: "walk", at: from(-120, 90) })] },
    { from: 14, words: "Now he has nothing. He feeds pigs, and he is so hungry that their food looks good to him.", seconds: 9, parts: [paint(sky("dusk")), paint(hills(110, DESERT)), put("pig_adult", 66, 178, 80, { loop: "breathe" }), put("pig_adult", 300, 182, 86, { flip: true, loop: "breathe", wait: 2 }), someone("youth_rust_sad", 178, { size: 104 }), put("piglet", 116, 198, 54, { loop: "breathe", wait: 1 }), put("piglet", 246, 199, 50, { flip: true, loop: "breathe", wait: 3 })] },
    { from: 20, words: "The son goes home. His father sees him far away, runs to him and hugs him.", seconds: 11, parts: [backdrop("prodigal_son_returning")] },
    { from: 22, words: "The family celebrates, for the son who was lost has come home.", seconds: 9, parts: [paint(room(undefined, undefined, [60, 76])), someone("elder_red", 128, { size: 112 }), someone("youth_rust", 204, { size: 98 }), paint(table(284, 192, 120)), someone("ruth", 334, { flip: true, size: 104 })] },
  ]);

// The good shepherd cares for His sheep (Psalm 23; John 10:11-14), beside quiet water.
const sheep = () =>
  pictureBook("sheep", "A shepherd cares for his sheep on green grass beside quiet water. One little lamb is by itself, and he goes and brings it back to the others.", [
    { seconds: 11, parts: [backdrop("green_pasture"), put("river", 312, 178, 104, air), someone("jesus", 176, { size: 112 }), put("lamb", 104, 192, 60, { loop: "breathe" }), put("lamb", 236, 198, 56, { flip: true, loop: "breathe", wait: 2 }), put("lamb", 58, 197, 46, { loop: "breathe", wait: 4 })] },
    { seconds: 12, parts: [
      paint(sky("dusk")), paint(hills(108, EVENING)), put("rocky_ground", 296, 184, 96), put("lamb", 300, 178, 46, { ...air, loop: "breathe", at: { "0-50": [0], "85-100": [-104, 12] } }), someone("jesus", 146, { size: 112, loop: "walk", at: { "0": [-120], "45-55": [70], "90-100": [0] } }),
    ] },
  ]);

// Water becomes wine at a wedding: six stone jars, filled to the brim (John 2:1-10).
const cana = (chapter) =>
  storybook(chapter, "cana", "At a wedding the wine runs out, and Mary tells Jesus. He asks the servants to fill the big stone jars with water, and the water becomes good wine. Later, in Jerusalem, He clears the temple of the people buying and selling there.", [
    { from: 1, words: "At a wedding the wine runs out, and Mary tells Jesus.", seconds: 9, parts: [paint(room(["#f3dcc2", "#e2bd94"], "#a9795a", [46, 74])), paint(`<path d="M0 16 q 45 30 90 0 q 45 30 90 0 q 45 30 90 0 q 45 30 90 0" fill="none" stroke="#7a9a55" stroke-width="7"/>`), someone("mary_sad", 118, { size: 108 }), someone("jesus", 206, { size: 112 }), someone("man_blue", 304, { flip: true, size: 104 })] },
    { from: 5, words: "Mary tells the servants to do whatever Jesus says.", seconds: 8, parts: [paint(room(["#f3dcc2", "#e2bd94"], "#a9795a")), paint(`<path d="M0 16 q 45 30 90 0 q 45 30 90 0 q 45 30 90 0 q 45 30 90 0" fill="none" stroke="#7a9a55" stroke-width="7"/>`), someone("jesus", 58, { size: 110 }), put("mary_cana_directing", 158, 188, 114, { loop: "breathe" }), someone("youth_rust", 262, { size: 92, flip: true }), someone("man_green", 326, { size: 104, flip: true })] },
    { from: 7, words: "Servants fill six big stone jars with water, and Jesus makes it into good wine.", seconds: 13, parts: [backdrop("cana_wedding")] },
    { from: 13, words: "Later Jesus goes to Jerusalem. In the temple He turns over the tables of the money changers and tells them not to make His Father’s house a market.", seconds: 12, parts: [backdrop("temple_cleansing_money_tables")] },
  ]);

// Jesus rides a young donkey into Jerusalem, with cloaks and branches on the road (Matthew 21:6-9; John 12:13).
const palms = (chapter) =>
  storybook(chapter, "palms", "Jesus sends two disciples to bring a young donkey. He rides it into Jerusalem. People lay cloaks and branches on the road and shout for joy." + (chapter === "JHN.12" ? " Before this, at supper in Bethany, Mary pours perfume on His feet." : " In the temple, He turns over the tables of the money changers."), [
    { from: { "JHN.12": 1 }, words: "At supper in Bethany, Mary pours costly perfume on Jesus’ feet and wipes them with her hair.", seconds: 11, parts: [backdrop("mary_bethany_anoints")] },
    { from: { "MAT.21": 1, "MRK.11": 1 }, words: "Jesus sends two of His disciples to bring Him a young donkey.", seconds: 9, parts: [backdrop("hill_country_olive_fig_trees"), someone("jesus", 84, { size: 112 }), someone("john_apostle", 268, { size: 98, at: { "0-15": [-90], "70-100": [0] } }), someone("peter", 322, { size: 100, at: { "0-15": [-90], "70-100": [0] } })] },
    { from: { "MAT.21": 7, "MRK.11": 7, "JHN.12": 12 }, words: "He rides into Jerusalem. People lay cloaks and branches on the road and shout, “Hosanna!”", seconds: 12, parts: [backdrop("palm_sunday")] },
    { from: { "MAT.21": 12, "MRK.11": 15 }, words: "In the temple, Jesus turns over the tables of the money changers. He says God’s house is a house of prayer.", seconds: 11, parts: [backdrop("temple_cleansing_money_tables")] },
  ]);

// The last supper: bread and the cup (Luke 22:19-20). The night brings sorrow (Matthew 26:37-39).
// "Like drops of blood" (Luke 22:44): one small drop that slides slowly down His face.
const sweat = `<path class="pb-drip" d="M134.4 61 q 1.5 2.6 0 3.6 q -1.5 -1 0 -3.6 Z" fill="#a3322b"/>`;
const night = `<rect width="360" height="200" fill="#10101f" opacity=".32"/>`;
const supper = (chapter) =>
  storybook(chapter, "supper", "Jesus washes the feet of His disciples. He eats a special supper with them, gives thanks and shares the bread and the cup. Afterward He goes out among the olive trees at night and prays, full of sorrow.", [
    { from: { "JHN.13": 1 }, words: "Jesus kneels down and washes the feet of His disciples. Peter does not want Him to, but Jesus tells him it matters.", seconds: 11, parts: [backdrop("jesus_washes_peter_feet")] },
    { from: { "MAT.26": 1, "MRK.14": 1, "LUK.22": 1 }, words: "Jesus eats a special supper with His disciples. He gives thanks and shares the bread and the cup.", seconds: 12, parts: [backdrop("last_supper")] },
    { from: { "JHN.13": 31 }, words: "At supper Jesus gives them a new command: to love one another, as He has loved them.", seconds: 11, parts: [backdrop("last_supper")] },
    { from: { "LUK.22": 39 }, words: "At night Jesus goes to the Mount of Olives, as He often does. He kneels down and prays.", seconds: 11, parts: [backdrop("garden_at_night"), paint(beam(186, 110)), someone("jesus_praying", 186, { size: 122 })] },
    { from: { "MAT.26": 36, "MRK.14": 32 }, words: "At night Jesus goes to a place called Gethsemane to pray. He is in great sorrow.", seconds: 11, parts: [backdrop("gethsemane_jesus_praying", { hush: true })], gentle: [backdrop("garden_at_night"), someone("jesus_praying", 186, { size: 122 })] },
    { from: { "LUK.22": 44 }, words: "He is in anguish and prays even harder. His sweat is like drops of blood falling to the ground.", seconds: 12, parts: [backdrop("gethsemane_jesus_praying", { hush: true }), paint(sweat)], gentle: [backdrop("garden_at_night"), someone("jesus_praying", 186, { size: 122 })] },
    { from: { "MAT.26": 40, "MRK.14": 37, "LUK.22": 45 }, words: "Jesus comes back and finds His friends asleep.", seconds: 9, parts: [backdrop("gethsemane_disciples_sleeping", { hush: true })] },
    { from: { "MAT.26": 42, "MRK.14": 39 }, words: "Jesus goes away and prays again, and they fall asleep again.", seconds: 10, parts: [backdrop("jesus_prays_garden_disciples_sleep", { hush: true })], gentle: [backdrop("garden_at_night"), someone("jesus_praying", 186, { size: 122 })] },
    { from: { "MAT.26": 47, "MRK.14": 43, "LUK.22": 47 }, words: "Judas leads the men who come to take Jesus away. He greets Jesus with a kiss.", seconds: 9, parts: [backdrop("judas_betrayal", { hush: true })] },
    { from: { "LUK.22": 50 }, words: "One of His friends hurts a servant’s ear, but Jesus says to stop, and He heals him.", seconds: 10, parts: [backdrop("jesus_heals_malchus")] },
    { from: { "MAT.26": 69, "MRK.14": 66, "LUK.22": 54 }, words: "Peter waits by a fire. A servant girl says he was with Jesus. Peter is afraid, and says it is not true.", seconds: 10, parts: [backdrop("peter_first_denial")] },
    { from: { "MAT.26": 71, "MRK.14": 69, "LUK.22": 58 }, words: "Peter is asked again. Again he says no.", seconds: 9, parts: [backdrop("peter_second_denial")] },
    { from: { "MAT.26": 73, "MRK.14": 70, "LUK.22": 59 }, words: "For the third time, Peter says he does not know Jesus.", seconds: 9, parts: [backdrop("peter_third_denial")] },
    { from: { "MAT.26": 74, "MRK.14": 72, "LUK.22": 60 }, words: "Then a rooster crows, and Peter remembers what Jesus told him.", seconds: 9, parts: [backdrop("rooster_crows")] },
    { from: { "MAT.26": 75, "LUK.22": 62 }, words: "Peter goes outside and cries.", seconds: 9, parts: [backdrop("peter_weeps")] },
  ], 0);

// The crosses stand far off; the sky is dark (Luke 23:44). His mother and friends grieve nearby
// (John 19:25-27). He is laid in a tomb (Luke 23:53).
const cross = (chapter) =>
  storybook(chapter, "cross", "Soldiers put a crown of thorns on Jesus. He carries His cross. The sky grows dark over three crosses on a faraway hill. Mary and the friends of Jesus stand together, very sad. Then a tomb is closed with a big stone.", [
    { from: { "MAT.27": 1 }, words: "Judas is filled with remorse for what he has done, and he gives back the silver coins.", seconds: 9, parts: [backdrop("judas_remorse")] },
    { from: { "MAT.27": 5 }, words: "Judas goes away, full of sorrow, and he dies.", seconds: 8, parts: [backdrop("quiet_landscape", { hush: true })] },
    { from: { "MAT.27": 11, "MRK.15": 1, "LUK.23": 1, "JHN.19": 1 }, words: "Pilate, the governor, questions Jesus.", seconds: 9, parts: [paint(room(["#d8c3a0", "#b99a70"], "#8a6a52")), paint(`<path d="M34 188 V 22 M326 188 V 22" stroke="#efe3c8" stroke-width="26"/>`), someone("pontius_pilate_stern_questioning", 116, { size: 118 }), someone("jesus", 236, { size: 112, flip: true }), someone("roman_tomb_guard_b_alert", 306, { size: 108, flip: true })] },
    { from: { "MAT.27": 24 }, words: "Pilate washes his hands in front of the crowd, but he hands Jesus over.", seconds: 9, parts: [paint(room(["#d8c3a0", "#b99a70"], "#8a6a52")), paint(`<path d="M34 188 V 22 M326 188 V 22" stroke="#efe3c8" stroke-width="26"/>`), someone("pontius_pilate_handwashing", 150, { size: 120 }), someone("jesus", 250, { size: 112, flip: true })] },
    { from: { "MAT.27": 27, "MRK.15": 16 }, words: "Soldiers press a crown of thorns onto His head and make fun of Him. It hurts Jesus very much.", seconds: 11, parts: [backdrop("jesus_mocked_soldiers", { hush: true })], gentle: [paint(room(["#d8c3a0", "#b99a70"], "#8a6a52")), someone("jesus_adult_solemn", 180, { size: 118 })] },
    { from: { "JHN.19": 2 }, words: "Soldiers press a crown of thorns onto His head and hurt Him. Pilate brings Jesus out to the people.", seconds: 11, parts: [backdrop("jesus_pilate_after_mistreatment", { hush: true })], gentle: [paint(room(["#d8c3a0", "#b99a70"], "#8a6a52")), someone("jesus_adult_solemn", 180, { size: 118 })] },
    { from: { "MAT.27": 31, "MRK.15": 20, "LUK.23": 26, "JHN.19": 17 }, words: "Jesus is led away to the cross.", seconds: 9, parts: [town(), paint(shadow(0.4)), someone("mary_grieving", 60, { size: 98 }), someone("john_apostle_sorrow", 322, { flip: true, size: 90 }), someone("jesus_carrying_cross_thorns", 176, { size: 128, at: { "0": [-30], "100": [20] } })] },
    { from: { "MAT.27": 33, "MRK.15": 22, "LUK.23": 33, "JHN.19": 18 }, words: "Jesus is put on a cross, with another man on each side of Him." + (chapter === "JHN.19" ? "" : " Later the sky grows dark."), seconds: 14, parts: [
      paint(sky("dusk")), paint(shadow(0.55), { at: { "0-10": [0, 0, 0], "60-100": [0, 0, 1] } }), paint(`<path d="M60 150 C 120 96, 240 96, 300 150 Z" fill="#59505f"/>`), paint(crosses(180, 112, 0.95)), paint(hills(138, ["#59505f", "#4d4653", "#645a5c"])),
      someone("mary_mourning", 122, { size: 92 }), someone("mary_magdalene_grief", 48, { size: 96 }), someone("john_apostle_sorrow", 250, { flip: true, size: 90 }),
    ] },
    { from: { "JHN.19": 25 }, words: "Jesus’ mother stands near the cross, with other women and the disciple He loves. Jesus asks him to take care of her.", seconds: 12, parts: [backdrop("crucifixion_witnesses", { hush: true })] },
    { from: { "MAT.27": 48, "MRK.15": 36, "JHN.19": 28 }, words: "Someone lifts a sponge of sour wine up to Jesus.", seconds: 11, parts: [backdrop("cross_sour_wine", { hush: true }), paint(night, { at: shows(10, 90) })], gentle: [backdrop("crucifixion_witnesses", { hush: true })] },
    { from: { "MAT.27": 50, "MRK.15": 37, "LUK.23": 46, "JHN.19": 31 }, words: chapter === "JHN.19" ? "Jesus has died for us. A soldier pierces His side with a spear, and blood and water come out." : chapter === "LUK.23" ? "Jesus puts His spirit into His Father’s hands, and He dies. A soldier who sees it says He was a righteous man." : "Jesus dies on the cross. A soldier who sees it says that He truly was the Son of God.", seconds: 12, parts: [backdrop("cross_soldiers_check", { hush: true })], gentle: [backdrop("crucifixion_witnesses", { hush: true })] },
    { from: { "MAT.27": 57, "MRK.15": 42, "LUK.23": 50, "JHN.19": 38 }, words: "A man named Joseph, from Arimathea, goes to Pilate and asks for the body of Jesus.", seconds: 10, parts: [backdrop("joseph_requests_body_from_pilate")] },
    { from: { "MAT.27": 59, "MRK.15": 46, "LUK.23": 53 }, words: "Joseph wraps Jesus in linen and lays Him in a tomb.", seconds: 9, parts: [paint(sky("dusk")), paint(hills(116, EVENING)), paint(tomb(210, 180, 1.25, false)), put("olive_tree", 50, 172, 110, { loop: "sway" }), someone("mary_magdalene_grief", 92, { size: 108 })] },
    { from: { "JHN.19": 39 }, words: "Nicodemus comes too, bringing spices. Together they wrap Jesus in linen and lay Him in a new tomb.", seconds: 11, parts: [backdrop("nicodemus_spices_burial", { hush: true })] },
    { from: { "MAT.27": 62 }, words: "Soldiers seal the stone and stand guard at the tomb.", seconds: 8, parts: [paint(sky("night")), put("stars", 70, 60, 50, { ...air, loop: "twinkle" }), paint(hills(116, EVENING)), paint(tomb(180, 180, 1.25, false)), someone("roman_tomb_guard_a_alert", 70, { size: 116 }), someone("roman_tomb_guard_b_alert", 292, { size: 116, flip: true })] },
  ], 1);

// The women find the stone rolled away; an angel says He has risen (Matthew 28:2-6). Mary weeps, and
// Jesus speaks to her: He is alive (John 20:11-18).
const risen = (chapter) =>
  storybook(chapter, "risen", "Early in the morning, women come to the tomb, sad. The stone is rolled away, and an angel tells them Jesus has risen. Then they see Jesus, alive, and they are full of joy." + (chapter === "LUK.24" ? " Jesus walks along the road with two of His friends, and they do not know Him until He breaks the bread." : ""), [
    { from: { "MAT.28": 1 }, words: "Early in the morning, an angel comes down and rolls the stone away from the tomb. He tells the women that Jesus has risen.", seconds: 13, parts: [
      backdrop("tomb_open_without_stone"), paint(beam(200, 120), { at: shows(8, 22) }), put("angel_standing", 206, 142, 92, { ...air, at: { "0-8": [0, -20, 0], "24-100": [0, 0, 1] } }),
      put("tomb_round_stone", 257, 118, 84, { ...air, loop: "roll", at: { "0-30": [0], "62-100": [66] } }), someone("mary_magdalene_awe", 48, { size: 104, at: from(-90, 70) }), someone("young_woman_standing_blue", 118, { size: 98, at: from(-150, 75) }),
    ] },
    { from: { "MRK.16": 1, "LUK.24": 1 }, words: "Early in the morning, the stone is rolled away from the tomb.", seconds: 13, parts: [
      backdrop("empty_tomb_sunrise"), paint(beam(206, 120), { at: shows(20, 40) }), put("angel_standing", 206, 168, 100, { ...air, loop: "float", at: { "0-20": [0, -20, 0], "42-100": [0, 0, 1] } }),
      someone("mary_magdalene_awe", 48, { size: 108, at: from(-90, 25) }), someone("young_woman_standing_blue", 330, { flip: true, size: 104, at: from(90, 25) }),
    ] },
    { from: { "JHN.20": 1 }, words: "Early in the morning Mary Magdalene comes to the tomb. The stone has been moved away!", seconds: 9, parts: [backdrop("empty_tomb_sunrise"), someone("mary_magdalene_awe", 92, { size: 112, at: from(-110, 40) })] },
    { from: { "JHN.20": 11 }, words: "Mary stands outside the tomb crying. She looks in and sees two angels in white.", seconds: 10, parts: [backdrop("angels_at_tomb")] },
    { from: { "LUK.24": 13 }, words: "Two of His friends are walking to Emmaus, very sad. Jesus walks with them, but they do not know it is Him.", seconds: 11, parts: [backdrop("road_to_emmaus")] },
    { from: { "LUK.24": 28 }, words: "At supper Jesus breaks the bread, and then they know Him. Jesus is alive!", seconds: 10, parts: [paint(room(["#c9a57c", "#a37e58"], "#7d5a40", [320, 70], true)), put("oil_lamp", 52, 78, 34, { ...air, loop: "twinkle" }), someone("man_green", 84, { ...air, y: 182, size: 104 }), someone("jesus", 180, { ...air, y: 180, size: 114 }), someone("man_blue", 276, { ...air, y: 182, size: 102, flip: true }), paint(table(180, 198, 280))] },
    { from: { "MRK.16": 9, "JHN.20": 14 }, words: "Mary Magdalene sees Jesus. He is alive!", seconds: 13, parts: [backdrop("mary_magdalene_risen_jesus")] },
    { from: { "LUK.24": 36 }, words: "Jesus stands among His friends and shows them His hands and feet. He is really alive!", seconds: 11, parts: [paint(room(["#c9a57c", "#a37e58"], "#7d5a40", [320, 70], true)), someone("jesus", 180, { size: 118 }), someone("peter", 88, { size: 104 }), someone("john_apostle", 36, { size: 98 }), someone("man_blue", 270, { size: 102, flip: true }), someone("man_green", 326, { size: 98, flip: true })] },
    { from: { "MAT.28": 9 }, words: "Jesus is alive! The women meet Him, and they worship Him.", seconds: 13, parts: [backdrop("risen_jesus_tomb_sunrise")] },
    { from: { "JHN.20": 24 }, words: "Thomas does not believe it until he sees Jesus himself. Then he believes!", seconds: 11, parts: [backdrop("jesus_and_thomas")] },
  ]);

// A sound like wind, and what looked like flames of fire on each of them (Acts 2:1-4); Peter
// speaks to the crowd (2:14).
const pentecost = (chapter) =>
  storybook(chapter, "pentecost", "The friends of Jesus are together in one house. A sound like a strong wind fills it, and what looks like little flames rests on each of them. Then Peter goes out and tells the crowd about Jesus. Many believe and are baptized.", [
    { from: 1, words: "A sound like a strong wind fills the house, and what looks like little flames rests on each of them.", seconds: 12, parts: [backdrop("pentecost")] },
    { from: 14, words: "Peter stands up and tells the crowd about Jesus.", seconds: 10, parts: [town(), someone("peter", 180, { y: 176, size: 112 }), someone("elder_red", 52, { size: 96 }), someone("ethiopian_eunuch", 304, { flip: true, size: 98 }), someone("leah", 104, { size: 80 }), someone("ruth", 252, { size: 80, flip: true })] },
    { from: 37, words: "Peter tells them to repent and be baptized. About three thousand people are baptized that day.", seconds: 12, parts: [backdrop("peter_baptizing_believers")] },
  ]);

// Philip explains Isaiah to a man from Ethiopia in his chariot (Acts 8:27-35), who is baptized and
// goes on his way with joy (8:36-39).
const philip = (chapter) =>
  storybook(chapter, "philip", "A man from Ethiopia reads a scroll in his chariot. Philip comes and tells him the good news about Jesus. They stop at some water, and the man is baptized, full of joy.", [
    { from: 1, words: "A man from Ethiopia reads a scroll in his chariot, and Philip tells him the good news about Jesus.", seconds: 11, parts: [backdrop("wilderness_desert_road"), put("palm_tree", 30, 156, 100, { loop: "sway" }), someone("ethiopian_eunuch_questioning", 146, { ...air, y: 162, size: 98 }), put("chariot", 160, 194, 104, { flip: false }), put("horse", 248, 190, 92, { loop: "breathe" }), someone("philip_evangelist_scroll", 62, { size: 98, at: from(-90, 40) })] },
    { from: 36, words: "They come to some water, and both go down into it. Philip baptizes the man, and he goes on his way full of joy.", seconds: 12, parts: [backdrop("philip_and_ethiopian_baptism")] },
  ]);

// A light from heaven on the road to Damascus; Saul cannot see (Acts 9:3-9). Ananias comes, afraid at
// first, and Saul sees again (9:10-18).
const damascus = (chapter) =>
  storybook(chapter, "damascus", "Saul is on the road to Damascus when a bright light shines from heaven. He hears Jesus speak, and he cannot see. Then Ananias comes and lays his hands on him, and Saul sees again. Later Peter prays for Tabitha, who has died, and she lives again.", [
    { from: 1, words: "A bright light shines from heaven. Saul hears Jesus speak, and he cannot see.", seconds: 11, parts: [backdrop("road_to_damascus")] },
    { from: 10, words: "Ananias comes and lays his hands on him, and Saul can see again.", seconds: 12, parts: [paint(room(undefined, undefined, [60, 76])), paint(beam(214, 130), { at: shows(35, 60) }), someone("paul_praying", 214, { size: 108, at: leaves(50, 60) }), someone("paul", 214, { size: 108, at: shows(46, 56) }), someone("man_blue", 120, { size: 110, at: from(-130, 35) })] },
    { from: 36, words: "A kind woman named Tabitha has died, and her friends are crying. Peter prays and tells her to get up, and she is alive again!", seconds: 11, parts: [backdrop("peter_tabitha")] },
  ]);

// Peter sleeps in prison, in chains. An angel wakes him; the chains fall off and the gate opens
// (Acts 12:6-10). His praying friends are amazed (12:12-16).
const bars = `<path d="${[70, 100, 130, 160, 190, 220, 250, 280].map((x) => `M${x} 0 V 152`).join(" ")} M56 26 H 296 M56 120 H 296" stroke="#4a4250" stroke-width="5" opacity=".75"/>`;
const freed = (chapter) =>
  storybook(chapter, "freed", "Peter sleeps in a dark prison. An angel comes in a bright light and wakes him, and he walks out free. His friends, who were praying for him, are amazed to see him.", [
    { from: 1, words: "Peter is chained in prison. An angel comes in a bright light, the chains fall off, and he walks out.", seconds: 14, parts: [
      paint(cave("#33477a")), paint(bars), paint(shadow(0.35), { at: leaves(18, 40) }), paint(beam(238, 180), { at: shows(18, 40) }), put("angel_standing", 246, 168, 112, { ...air, loop: "float", at: { "0-18": [0, -24, 0], "42-100": [0, 0, 1] } }),
      someone("peter_imprisoned", 134, { at: leaves(45, 52) }), someone("peter_chains_released", 134, { at: shows(43, 50) }),
    ] },
    { from: 12, words: "His friends have been praying for him, and they are amazed to see him.", seconds: 11, parts: [paint(room(["#c9a57c", "#a37e58"], "#7d5a40", [46, 70], true)), put("oil_lamp", 200, 78, 34, { ...air, loop: "twinkle" }), someone("mary", 120, { size: 104 }), someone("rebekah", 60, { size: 108 }), someone("man_green", 190, { size: 102 }), someone("peter", 288, { flip: true, at: from(110, 40) })] },
  ]);

// Mary weeps, and Jesus weeps too (John 11:32-35). He calls Lazarus, who comes out still wrapped in
// linen, and he is unwrapped (11:43-44).
const lazarus = (chapter) =>
  storybook(chapter, "lazarus", "Lazarus has died, and his sisters are very sad. Jesus cries too. Then He calls Lazarus out of the tomb. He comes out wrapped in linen, alive, and they unwrap him.", [
    { from: 1, words: "Lazarus has died, and his sisters are very sad. Jesus cries too.", seconds: 10, parts: [paint(sky("dusk")), paint(hills(112)), paint(tomb(290, 178, 1.05, false)), someone("jesus_weeping", 186, { size: 124, y: 190 }), someone("mary_of_bethany_grieving", 104, { size: 112 }), someone("martha_concerned", 42, { size: 112 })] },
    { from: 38, words: "Jesus calls Lazarus out of the tomb, and he comes out alive, still wrapped in linen!", seconds: 12, parts: [backdrop("lazarus_raised")] },
    { from: 45, words: "They have unwrapped him. His sisters have their brother back, and many people believe in Jesus.", seconds: 10, parts: [backdrop("flat_roof_home"), someone("jesus", 76, { size: 112 }), someone("lazarus_alive_joyful", 180, { size: 114 }), put("martha_serving", 262, 188, 112, { flip: true }), someone("mary_of_bethany_listening", 322, { size: 108, flip: true })] },
  ]);

// Rich people give large amounts; a poor widow gives two small coins, all she has (Mark 12:41-44).
const coin = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#c9853c" stroke="#5b3a1e" stroke-width="1.6"/>`;
const chest = `<path d="M150 190 v-34 h56 v34 Z" fill="#a86d3c" stroke="#5b3a1e" stroke-width="2.2"/><path d="M146 156 h64 v-9 h-64 Z" fill="#d9a266" stroke="#5b3a1e" stroke-width="2.2"/><path d="M168 151 h20" stroke="#4e3527" stroke-width="4"/>`;
const mite = (chapter) =>
  storybook(chapter, "mite", "At the temple, rich people drop in lots of money. Then a poor widow gives two small coins. Jesus tells His disciples that she gave more than all the others, for it was all she had." + (chapter === "MRK.12" ? " Before this, Jesus answers questions, and He tells which commands are the greatest." : ""), [
    { from: { "MRK.12": 13 }, words: "In the temple, leaders ask Jesus hard questions, and He answers them.", seconds: 11, parts: [backdrop("pharisee_sadducee_debate")] },
    { from: { "MRK.12": 28 }, words: "Which command is the greatest? Jesus says to love God with all your heart, and to love your neighbor as yourself.", seconds: 12, parts: [backdrop("jesus_greatest_commandments")] },
    { from: { "MRK.12": 41, "LUK.21": 1 }, words: "At the temple, rich people put in lots of money.", seconds: 8, parts: [backdrop("temple_courtyard"), paint(chest), someone("king_red", 96, { size: 112 }), paint([0, 1, 2, 3, 4].map((i) => `<circle cx="${160 + i * 9}" cy="${132 - (i % 2) * 9}" r="6" fill="#f2c94c" stroke="#a97a1f" stroke-width="1.6"/>`).join(""), { at: { "0-20": [-14, -20, 0], "35": [0, -10, 1], "60-100": [0, 18, 0] } }), someone("jesus", 300, { flip: true, size: 108 }) ] },
    { from: { "MRK.12": 42, "LUK.21": 2 }, words: "A poor widow gives two small coins. Jesus says she gave more than all the others.", seconds: 13, parts: [backdrop("temple_courtyard"), paint(beam(130, 150), { at: shows(35, 60) }), paint(chest), someone("old_woman_standing", 92, { size: 106 }), paint(coin(168, 130) + coin(186, 124), { at: { "0-12": [-26, -4, 0], "24": [-14, -8, 1], "50-100": [0, 22, 0] } }), someone("jesus", 270, { flip: true, size: 112 }), someone("peter", 332, { flip: true, size: 102 })] },
  ]);

// Paul and Silas sing at midnight (Acts 16:25). An earthquake opens the doors (16:26). The jailer is
// afraid, then believes, and takes them home for a meal (16:29-34).
const prison = (chapter) =>
  storybook(chapter, "singing", "Lydia hears about Jesus beside a river, and she believes. Later Paul and Silas are locked in prison, and at midnight they sing and pray to God. The ground shakes and the doors fly open. The jailer is afraid, but Paul tells him no one has left. The jailer believes in Jesus and feeds them at his home.", [
    { from: 1, words: "Paul sits by a river and tells the women there about Jesus. Lydia, who sells purple cloth, listens and believes.", seconds: 11, parts: [backdrop("lydia_river")] },
    { from: 16, words: "Paul and Silas are locked in prison with their feet fastened. At midnight they pray and sing to God.", seconds: 11, parts: [backdrop("paul_silas_praying_in_prison")] },
    { from: 26, words: "The ground shakes, the doors open and the chains fall off. The jailer is afraid, but Paul tells him everyone is still here.", seconds: 12, parts: [backdrop("paul_silas_earthquake")] },
    { from: 32, words: "The jailer believes in Jesus, and he feeds them at his home.", seconds: 10, parts: [paint(room(undefined, undefined, [320, 72], true)), put("oil_lamp", 180, 74, 34, { ...air, loop: "twinkle" }), someone("paul", 84, { ...air, size: 106 }), someone("silas", 146, { ...air, size: 104 }), someone("joshua", 246, { ...air, size: 106, flip: true }), paint(table(180, 198, 230)), someone("leah", 326, { size: 98, flip: true })] },
  ]);

// Many days of storm (Acts 27:20); an angel tells Paul that everyone will live (27:23-25). The ship
// breaks up, and all reach land (27:41-44).
const ship = (chapter) =>
  storybook(chapter, "shipwreck", "Paul sails through a terrible storm, and the people on the ship are afraid. At night an angel tells Paul that everyone will live. The ship breaks apart on the sand, and every person gets safely to shore.", [
    { from: 1, words: "Paul’s ship sails into a terrible storm.", seconds: 9, parts: [paint(sky("storm")), put("thunderstorm", 60, 84, 92, { ...air, loop: "drift" }), put("rain_cloud", 304, 80, 90, { ...air, loop: "drift", wait: 6 }), paint(water(124, ...STORMY), { loop: "drift" }), paint(sail(180, 140, 0.95), { loop: "sway" }), put("paul_sad", 144, 164, 84, { ...air, loop: "sway" }), put("joshua_sad", 218, 164, 82, { ...air, flip: true, loop: "sway" }), put("youth_rust_sad", 98, 160, 66, { ...air, loop: "sway" }), paint(boat(180, 136, 1.1), { loop: "sway" }), paint(water(172, ...STORMY), { loop: "drift", wait: 8 }), put("ocean_wave", 334, 200, 84, { ...air, flip: true, loop: "float" })] },
    { from: 21, words: "An angel has told Paul that everyone will live.", seconds: 10, parts: [paint(sky("night")), paint(water(124, "#2f4a78", "#6d8bb8"), { loop: "drift" }), paint(beam(236, 130), { at: shows(10, 30) }), put("angel_standing", 236, 142, 90, { ...air, loop: "float", at: { "0-10": [0, -20, 0], "34-100": [0, 0, 1] } }), put("paul", 140, 166, 92, { ...air, loop: "breathe" }), paint(boat(180, 138, 1.1), { loop: "float" }), paint(water(174, "#2f4a78", "#6d8bb8"), { loop: "drift", wait: 8 })] },
    { from: 39, words: "The ship breaks apart on the sand, and every person gets safely to shore.", seconds: 11, parts: [paint(sky("dawn")), put("sun", 54, 72, 56, { ...air, loop: "twinkle" }), paint(water(106), { loop: "drift" }), paint(`<g transform="rotate(-14 282 116)">${boat(282, 112, 0.6)}</g>`, { loop: "sway" }), paint(hills(134, ["#d9bd85", "#c9b27c", "#ecd3a0"])), someone("paul", 176, { size: 110 }), someone("joshua", 246, { flip: true, size: 102, at: from(90, 35) }), someone("youth_rust", 108, { size: 92, at: from(-90, 40) }), someone("man_blue", 312, { flip: true, size: 98, at: from(110, 50) }), put("campfire", 50, 196, 42, { ...air, loop: "flicker", at: shows(55, 70) })] },
  ]);

// Jairus asks Jesus to help his little girl (Mark 5:22-24). "Do not be afraid; just believe" (5:36).
// Jesus takes her by the hand and she gets up, and He tells them to give her food (5:41-43).
const jairus = (chapter) =>
  storybook(chapter, "jairus", "Jesus sets a troubled man free beside the sea. Then Jairus begs Jesus to help his little girl, who is very sick. Sad news comes that she has died. Jesus tells him not to be afraid. He takes her hand and tells her to get up, and she does. Then He asks them to give her something to eat.", [
    { from: 1, words: "Jesus sets a troubled man free, and the man wants to stay with Him. A herd of pigs rushes down into the sea.", seconds: 11, parts: [backdrop("pigs_and_restored_man")] },
    { from: 21, words: "Jairus begs Jesus to help his little girl, who is very sick.", seconds: 9, parts: [backdrop("sea_of_galilee"), someone("man_green", 330, { size: 92, flip: true }), someone("jesus", 236, { size: 114, flip: true }), someone("elder_red_sad", 132, { size: 106, at: from(-140, 40) })] },
    { from: 25, words: "On the way, a woman who has been ill for twelve years touches His cloak, and she is healed.", seconds: 11, parts: [backdrop("woman_touches_cloak")] },
    { from: 35, words: "Sad news comes that she has died. Jesus tells Jairus not to be afraid.", seconds: 9, parts: [backdrop("ancient_city_street"), someone("man_green_sad", 320, { size: 98, flip: true, at: from(110, 40) }), someone("elder_red_sad", 226, { size: 106, flip: true }), someone("jesus", 126, { size: 114 })] },
    { from: 41, words: "Jesus takes her hand and tells her to get up, and she does!", seconds: 10, parts: [backdrop("jairus_daughter_restored")] },
  ]);

// Jesus rests by Jacob's well and asks a Samaritan woman for a drink (John 4:6-7). He tells her about
// living water (4:14). She leaves her jar and tells the town, and they come (4:28-30). An
// official believes Jesus, and his son is healed from far away (4:46-53).
const WELL = `<path d="M146 192 v-34 q 38 -12 76 0 v34 q -38 12 -76 0 Z" fill="#b5a692" stroke="#5b3a1e" stroke-width="2.2"/><ellipse cx="184" cy="158" rx="38" ry="9" fill="#4f7f97" stroke="#5b3a1e" stroke-width="2.2"/><path d="M148 174 q 36 12 72 0 M166 164 v12 M202 164 v12 M184 180 v14" fill="none" stroke="#7d6f5e" stroke-width="2"/>`;
const well = (chapter) =>
  storybook(chapter, "well", "Jesus is tired and rests beside a well. A woman comes for water, and He asks her for a drink. He tells her about living water that lasts forever. She leaves her jar and hurries to tell everyone, and they come to see Him. Later a father asks Jesus to heal his son, who is ill in another town. Jesus says the boy will live, and that very hour he gets better.", [
    { from: 1, words: "Jesus is tired and rests beside a well. He asks a woman for a drink, and tells her about living water.", seconds: 12, parts: [backdrop("woman_at_jacobs_well")] },
    { from: 28, words: "She leaves her jar and hurries to tell everyone, and they come to see Him.", seconds: 11, parts: [paint(sky("dusk")), paint(hills(110)), paint(cityWall(330, 146, 100, 48)), someone("jesus", 76, { size: 108 }), paint(`<g transform="translate(-40 0)">${WELL}</g>`), put("water_pitcher", 196, 198, 40), someone("mary_magdalene", 240, { size: 108, at: from(110, 45) }), someone("man_blue", 296, { flip: true, size: 98, y: 180, loop: "walk", at: from(110, 55) }), someone("youth_rust", 338, { flip: true, size: 92, y: 184, loop: "walk", wait: 1, at: from(110, 60) })] },
    { from: 46, words: "In Cana, a royal official begs Jesus to come and heal his son, who is close to death in Capernaum.", seconds: 10, parts: [backdrop("official_pleads_for_son")] },
    { from: 50, words: "Jesus tells him his son will live. The father believes Him and starts for home. The boy got well at that very hour, and the whole household believed.", seconds: 11, parts: [backdrop("official_son_recovers")] },
  ]);

// One sheep of a hundred goes astray, and the shepherd looks for it and rejoices (Matthew 18:12-14).
const lamb = (x, y, size, wait, options = {}) => put("lamb", x, y, size, { loop: "breathe", wait, ...options });
const lostSheep = (chapter) =>
  storybook(chapter, "lost", "A shepherd has a hundred sheep, and one wanders off. He goes out to look for it. When he finds it, he is so happy! Jesus says God does not want even one little one to be lost.", [
    { from: 1, words: "Jesus calls a little child to stand with Him, and says to be humble like this child.", seconds: 9, parts: [backdrop("flat_roof_home"), someone("jesus", 150, { size: 114 }), someone("boy_standing", 214, { size: 78, at: from(130, 50) }), someone("peter", 48, { size: 102 }), someone("john_apostle", 316, { size: 100, flip: true })] },
    { from: 10, words: "Jesus tells of a shepherd with a hundred sheep.", seconds: 8, parts: [backdrop("green_pasture"), ...[[210, 160, 44], [252, 172, 48], [298, 162, 44], [230, 194, 54], [288, 196, 56], [336, 188, 52]].map(([x, y, size], i) => lamb(x, y, size, i * 0.7)), someone("joshua", 134, { size: 112 })] },
    { from: 12, words: "One sheep wanders away. The shepherd leaves the others and goes to look for it.", seconds: 11, parts: [paint(sky("dusk")), paint(hills(104, DESERT)), put("stones", 246, 178, 80), put("stones", 334, 170, 70), lamb(294, 192, 50, 1), someone("joshua_sad", 176, { size: 108, loop: "walk", at: from(-230, 75) })] },
    { from: 13, words: "He finds it, and he is so happy! God does not want even one little one to be lost.", seconds: 10, parts: [backdrop("lost_sheep")] },
  ]);

// Ten men with leprosy call to Jesus from far off (Luke 17:12-14). All are healed, and one comes back
// to thank Him (17:15-19).
const lepers = (chapter) =>
  storybook(chapter, "thanks", "Ten sick men stand far away and call out to Jesus for help. He sends them to the priests, and on the way they are healed. One man comes back, praising God, and thanks Jesus.", [
    { from: 1, words: "Ten sick men stand far away and call out to Jesus for help.", seconds: 10, parts: [backdrop("wilderness_desert_road"), paint(house(330, 146, 0.6)), ...[["man_green_sad", 150, 150], ["elder_red_sad", 182, 146], ["man_blue_sad", 214, 151], ["youth_rust_sad", 246, 147], ["joshua_sad", 278, 152], ["timothy_sad", 166, 166], ["man_green_sad", 198, 168], ["elder_red_sad", 230, 167], ["youth_rust_sad", 262, 168], ["man_blue_sad", 294, 170]].map(([n, x, y]) => someone(n, x + 16, { size: 58, y, flip: true })), someone("jesus", 66, { size: 116 })] },
    { from: 15, words: "All ten are healed. One man comes back, praising God, and thanks Jesus.", seconds: 12, parts: [backdrop("wilderness_desert_road"), ...[["man_green", 250, 140], ["elder_red", 280, 138], ["youth_rust", 308, 141], ["joshua", 336, 139]].map(([n, x, y]) => someone(n, x, { size: 46, y, loop: "walk" })), paint(beam(150, 200), { at: shows(35, 60) }), someone("jesus", 92, { size: 116 }), someone("man_blue", 196, { flip: true, size: 102, at: { "0": [160], "40": [0], "60-100": [0, 6, 1, 1, -12] } })] },
  ]);

// Jesus is taken up, and a cloud hides Him (Acts 1:8-9). Two dressed in white say that He will come
// back (1:10-11).
const ascension = (chapter) =>
  storybook(chapter, "ascension", "Jesus tells His friends to share the good news about Him everywhere. He is taken up into the sky, and a cloud hides Him. Two men dressed in white tell them that Jesus will come back. They go back to Jerusalem and pray together.", [
    { from: 1, words: "Jesus tells His friends to share the good news about Him everywhere. He is taken up into the sky, and a cloud hides Him.", seconds: 12, parts: [backdrop("ascension")] },
    { from: 10, words: "Two men dressed in white tell them that Jesus will come back.", seconds: 11, parts: [backdrop("hill_country_olive_fig_trees"), put("white_cloud", 180, 62, 88, { ...air, loop: "float" }), someone("peter", 46, { size: 98 }), someone("james_son_of_zebedee", 98, { size: 92, y: 180 }), someone("john_apostle", 270, { size: 94, y: 182, flip: true }), someone("philip_apostle", 322, { size: 98, flip: true }), ...[148, 218].map((x) => put("angel_standing", x, 180, 90, { flip: x > 180, loop: "breathe", at: shows(8, 25) }))] },
    { from: 12, words: "They go back to Jerusalem. The disciples, the women, Mary the mother of Jesus and His brothers all pray together.", seconds: 11, parts: [backdrop("mary_with_believers_praying")] },
  ]);

// At the gate called Beautiful, Peter heals a man in the name of Jesus, and he goes in walking and
// leaping and praising God (Acts 3:1-8).
const TEMPLE_GATE = `${cityWall(180, 166, 372, 122, false)}<path d="M18 166 v-62 a34 34 0 0 1 68 0 v62 Z" fill="#c9853c" stroke="#5b3a1e" stroke-width="2.4"/><path d="M52 71 v95 M28 100 h14 v22 h-14 Z M62 100 h14 v22 h-14 Z M28 132 h14 v22 h-14 Z M62 132 h14 v22 h-14 Z" fill="none" stroke="#f2c94c" stroke-width="2.6"/><path d="M0 166 H 360 V 200 H 0 Z" fill="#ecd3a0" stroke="#5b3a1e" stroke-width="1.6"/>`;
const gate = (chapter) =>
  storybook(chapter, "gate", "A man who has never walked sits by the temple gate, asking for money. Peter has no silver or gold. In the name of Jesus, he tells the man to walk, and takes his hand. The man jumps up and praises God.", [
    { from: 1, words: "A man who has never walked sits by the temple gate, asking for money.", seconds: 10, parts: [paint(sky("day")), paint(TEMPLE_GATE), someone("youth_rust_sad", 124, { y: 226, size: 96 }), someone("peter", 220, { flip: true, size: 110, at: from(150, 50) }), someone("john_apostle", 286, { size: 106, flip: true, at: from(150, 50) })] },
    { from: 6, words: "In the name of Jesus, Peter tells him to walk. The man jumps up and praises God!", seconds: 11, parts: [paint(sky("day")), paint(TEMPLE_GATE), paint(beam(110, 150), { at: shows(5, 25) }), someone("youth_rust", 128, { size: 98, at: { "0-10": [0, 30], "24": [0, 0], "36": [0, -26], "46": [0, 0], "58": [0, -26], "68": [0, 0], "80": [0, -22], "90-100": [0, 0] } }), someone("peter", 208, { flip: true, size: 110 }), someone("john_apostle", 268, { size: 106, flip: true }), someone("leah", 332, { size: 104, flip: true })] },
  ]);

// The house is full. Four friends open the roof and let a man down to Jesus (Mark 2:3-5). Jesus
// forgives him and heals him, and he walks out in front of everyone (2:11-12).
const roof = (chapter) =>
  storybook(chapter, "roof", "The house is so full that no one else can get in. Four friends open the roof and lower down a man who cannot walk. Jesus forgives his sins and tells him to get up, and the man walks.", [
    { from: 1, words: "So many people come to hear Jesus that the house is full.", seconds: 8, parts: [paint(room(undefined, undefined, [60, 72])), someone("young_man_standing", 112, { size: 94, y: 176 }), someone("elder_red", 304, { size: 96, y: 176, flip: true }), someone("jesus", 208, { size: 112 }), someone("young_woman_standing_gold", 44, { size: 98 }), someone("isaac", 150, { size: 76, y: 198 }), someone("man_blue", 344, { size: 100, flip: true }), someone("girl_standing", 266, { size: 74, y: 198, flip: true })] },
    { from: 3, words: "Four friends open the roof and lower down a man who cannot walk.", seconds: 12, parts: [backdrop("paralytic_lowered_roof")] },
    { from: 5, words: "Jesus forgives his sins and tells him to get up. The man stands, takes his mat and walks!", seconds: 11, parts: [paint(room(undefined, undefined, [60, 72])), someone("elder_red", 118, { size: 98, y: 176 }), someone("young_woman_standing_gold", 46, { size: 98 }), someone("jesus", 292, { size: 114, flip: true }), put("sick_man_lying_on_mat", 202, 194, 100, { at: leaves(20, 30) }), someone("sick_man_standing_joyful", 202, { size: 108, at: shows(26, 36) })] },
  ]);

// Jesus is tempted in the wilderness, and answers with Scripture (Matthew 4:1-11). By the sea He calls
// fishermen, and they leave their nets and follow Him (4:18-22).
const calling = (chapter) =>
  storybook(chapter, "calling", "Jesus goes without food in the wilderness for forty days. The devil tempts Him, and He answers with God’s word. Later, beside the sea, He calls fishermen, and they leave their nets and follow Him.", [
    { from: 1, words: "Jesus is in the wilderness without food for forty days. The devil tempts Him, but He answers with God’s word.", seconds: 11, parts: [backdrop("wilderness_desert_road"), put("stones", 284, 186, 84), someone("jesus_adult_solemn", 156, { size: 116 })] },
    { from: 18, words: "Beside the Sea of Galilee, Jesus sees two brothers fishing. He calls them to follow Him.", seconds: 10, parts: [backdrop("calling_fishermen")] },
    { from: 20, words: "Right away they leave their nets and go with Him.", seconds: 9, parts: [backdrop("sea_of_galilee"), someone("jesus", 246, { size: 112 }), someone("peter", 170, { size: 104, at: from(-60, 60) }), someone("andrew", 106, { size: 102, at: from(-60, 70) }), someone("john_apostle", 44, { size: 98, at: from(-60, 80) })] },
  ]);

// On the island of Patmos John hears a voice like a trumpet (Revelation 1:9-10) and sees Jesus in
// glory, who tells him not to be afraid (1:12-17) and to write what he has seen (1:19).
const patmos = (chapter) =>
  storybook(chapter, "patmos", "John is on the island of Patmos. He hears a voice as loud as a trumpet and sees Jesus shining in glory. Jesus tells him not to be afraid, and to write down what he sees.", [
    { from: 1, words: "John is on the island of Patmos when he hears a voice as loud as a trumpet.", seconds: 9, parts: [backdrop("john_patmos_island")] },
    { from: 12, words: "He sees Jesus shining in glory, bright as the sun. Jesus tells him not to be afraid.", seconds: 11, parts: [paint(sky("dawn")), paint(water(108), { loop: "drift" }), paint(hills(128, ["#d9bd85", "#c9b27c", "#ecd3a0"])), paint(beam(236, 260), { loop: "twinkle", at: shows(5, 40) }), ...[166, 190, 214, 238, 262, 286, 310].map((x, i) => put("oil_lamp", x, 118 + (i % 2) * 8, 24, { ...air, at: shows(10 + i * 4, 24 + i * 4) })), someone("john_revelator_awe", 84, { size: 116 })] },
    { from: 19, words: "Jesus tells him to write down what he has seen.", seconds: 9, parts: [paint(sky("day")), paint(water(108), { loop: "drift" }), paint(hills(128, ["#d9bd85", "#c9b27c", "#ecd3a0"])), someone("john_revelator_writing_scroll", 180, { size: 120 })] },
  ]);

// Leaders bring a woman to Jesus in the temple courts, and He writes on the ground (John 8:3-6). They
// leave one by one, and He does not condemn her (8:9-11).
const mercy = (chapter) =>
  storybook(chapter, "mercy", "Leaders bring a woman who has done wrong and want to punish her. Jesus bends down and writes on the ground. One by one they leave. Jesus does not condemn her, and tells her to go and sin no more.", [
    { from: 1, words: "Leaders bring a woman who has done wrong, and they want to punish her. Jesus bends down and writes on the ground.", seconds: 11, parts: [backdrop("woman_accused_jesus_writes")] },
    { from: 9, words: "One by one they leave. Jesus does not condemn her. He tells her to go and sin no more.", seconds: 11, parts: [backdrop("temple_courtyard"), someone("jesus", 134, { size: 114 }), someone("young_woman_standing_rust", 238, { size: 108, flip: true })] },
  ]);

// By the Sheep Gate in Jerusalem, Jesus meets a man ill for thirty-eight years (John 5:2-6), and
// tells him to pick up his mat and walk (5:8-9).
const bethesda = (chapter) =>
  storybook(chapter, "bethesda", "A man who has been ill for thirty-eight years lies near a pool in Jerusalem. Jesus tells him to get up, and he is well.", [
    { from: 1, words: "Near a pool in Jerusalem lies a man who has been ill for thirty-eight years.", seconds: 9, parts: [backdrop("ancient_fortress_gate"), someone("jesus", 84, { size: 112, at: from(-110, 60) }), put("sick_man_lying_on_mat", 224, 192, 118)] },
    { from: 8, words: "Jesus tells him to get up, pick up his mat and walk. At once the man is well!", seconds: 11, parts: [backdrop("pool_of_bethesda")] },
  ]);

// Judas leads soldiers to the garden, and Jesus steps forward (John 18:3-8). Peter says three times that he
// is not a disciple, and a rooster crows (18:15-18, 25-27). Pilate questions Jesus (18:33-37).
const arrest = (chapter) =>
  storybook(chapter, "arrest", "Judas brings soldiers to the garden, and they take Jesus away. Peter is afraid, and three times he says he is not a friend of Jesus. A rooster crows. Then Pilate, the governor, asks Jesus questions.", [
    { from: 1, words: "Judas brings soldiers to the garden at night. Jesus knows what will happen, and He steps forward to meet them.", seconds: 10, parts: [backdrop("garden_at_night"), someone("jesus_adult_solemn", 128, { size: 114 }), someone("judas_iscariot", 224, { size: 100, flip: true, at: from(130, 50) }), someone("soldier_standing", 284, { size: 106, flip: true, at: from(130, 55) }), someone("soldier_standing", 334, { size: 104, flip: true, at: from(130, 60) })] },
    { from: 15, words: "Peter follows Jesus. A servant girl asks if he is one of His disciples, and Peter says no.", seconds: 10, parts: [backdrop("peter_first_denial")] },
    { from: 25, words: "Peter is warming himself by the fire. They ask him again, and again he says no.", seconds: 9, parts: [backdrop("peter_second_denial")] },
    { from: 26, words: "A man says he saw Peter in the garden with Jesus. Peter says no a third time.", seconds: 9, parts: [backdrop("peter_third_denial")] },
    { from: 27, words: "Right away, a rooster crows.", seconds: 8, parts: [backdrop("rooster_crows")] },
    { from: 28, words: "Jesus is taken to Pilate, the governor. Jesus tells him that His kingdom is not of this world.", seconds: 10, parts: [paint(room(["#d8c3a0", "#b99a70"], "#8a6a52")), paint(`<path d="M34 188 V 22 M326 188 V 22" stroke="#efe3c8" stroke-width="26"/>`), someone("pontius_pilate_stern_questioning", 116, { size: 118 }), someone("jesus", 236, { size: 112, flip: true })] },
  ]);

// On a mountain the face and clothes of Jesus shine, and Moses and Elijah talk with Him (Matthew 17:1-3;
// Mark 9:2-4). Then a father brings his son, and Jesus makes him well (Matthew 17:14-18; Mark 9:17-27).
const mountain = (chapter) =>
  storybook(chapter, "mountain", "Jesus takes three disciples up a high mountain. He shines with bright light, and Moses and Elijah talk with Him. Afterward a father asks Jesus to help his son, and Jesus makes the boy well.", [
    { from: 1, words: "On a high mountain, Jesus shines with bright light. Moses and Elijah come and talk with Him, and Peter, James and John see it.", seconds: 12, parts: [backdrop("transfiguration")] },
    { from: { "MAT.17": 14, "MRK.9": 14 }, words: "A father asks Jesus to help his son, who has been in great trouble for a long time.", seconds: 9, parts: [backdrop("hill_country_olive_fig_trees"), someone("jesus", 104, { size: 114 }), someone("man_green_sad", 226, { size: 104, flip: true }), someone("boy_scared", 292, { size: 78, flip: true })] },
    { from: { "MAT.17": 18, "MRK.9": 25 }, words: "Jesus makes the boy well. He takes him by the hand, and the boy stands up.", seconds: 11, parts: [backdrop("boy_restored_mark9")] },
  ]);

// Jesus heals a man who cannot walk (Matthew 9:2-7), calls Matthew (9:9), heals a woman who touches His
// cloak (9:20-22), and takes a girl by the hand, and she gets up (9:23-25).
const healings = (chapter) =>
  storybook(chapter, "healings", "Jesus tells a man who cannot walk to get up, and he does. He calls Matthew to follow Him. A woman touches His cloak and is made well. He takes a little girl by the hand, and she gets up.", [
    { from: 1, words: "Friends bring a man who cannot walk. Jesus forgives his sins and tells him to get up, and he goes home.", seconds: 11, parts: [backdrop("ancient_city_street"), someone("young_man_standing", 326, { size: 98, flip: true }), someone("jesus", 96, { size: 114 }), put("sick_man_lying_on_mat", 214, 194, 104, { at: leaves(35, 45) }), someone("sick_man_standing_joyful", 214, { size: 108, at: shows(41, 51) })] },
    { from: 9, words: "Jesus sees Matthew collecting taxes and tells him to follow Him. Matthew gets up and goes with Him.", seconds: 9, parts: [backdrop("ancient_city_street"), someone("jesus", 110, { size: 114 }), someone("matthew", 246, { size: 106, flip: true, at: { "0-40": [40], "80-100": [0] } })] },
    { from: 20, words: "A woman who has been ill for twelve years touches His cloak, and she is healed.", seconds: 11, parts: [backdrop("woman_touches_cloak")] },
    { from: 23, words: "A leader’s little girl has died. Jesus takes her by the hand, and she gets up.", seconds: 11, parts: [backdrop("jairus_daughter_restored")] },
  ]);

// Paul talks until midnight in an upstairs room, and Eutychus falls asleep in the window (Acts 20:7-9).
// He falls and is picked up dead; Paul puts his arms around him, and he is alive (20:10-12).
const eutychus = (chapter) =>
  storybook(chapter, "eutychus", "Paul talks late into the night. A young man named Eutychus falls asleep in the window and falls. Paul runs down and puts his arms around him, and he is alive. Everyone is comforted.", [
    { from: 1, words: "Paul talks with the believers until midnight. A young man named Eutychus is sitting in the window, and he falls asleep.", seconds: 11, parts: [backdrop("eutychus_upper_room")] },
    { from: 9, words: "Eutychus falls from the window and dies. Paul hurries down and puts his arms around him, and he is alive!", seconds: 11, parts: [backdrop("eutychus_restored")] },
    { from: 36, words: "Before Paul sails away, he kneels and prays with his friends. They hug him and cry.", seconds: 9, parts: [backdrop("sea_of_galilee"), someone("paul_praying", 180, { size: 108 }), someone("young_man_kneeling_rust", 92, { size: 92 }), someone("young_woman_crying_plum", 282, { size: 100, flip: true })] },
  ]);

// Jesus puts mud on the eyes of a man born blind and sends him to wash in the pool of Siloam (John 9:1-7).
// Neighbors can hardly believe it (9:8-9). Jesus finds him, and he believes (9:35-38).
const blind = (chapter) =>
  storybook(chapter, "blind", "Jesus meets a man who has been blind since he was born. He puts mud on the man's eyes and tells him to wash in a pool. The man washes, and he can see! Later Jesus finds him, and he believes.", [
    { from: 1, words: "Jesus meets a man who has been blind since he was born. He puts mud on the man’s eyes.", seconds: 9, parts: [backdrop("ancient_city_street"), someone("jesus", 108, { size: 114 }), put("sick_man_sitting_begging", 232, 192, 104, { loop: "breathe" })] },
    { from: 7, words: "Jesus tells him to wash in the pool of Siloam. The man washes, and he can see!", seconds: 11, parts: [backdrop("man_born_blind_pool")] },
    { from: 35, words: "Jesus finds him again. The man says, “Lord, I believe,” and he worships Jesus.", seconds: 9, parts: [backdrop("temple_courtyard"), someone("jesus", 112, { size: 114 }), someone("young_man_kneeling_rust", 232, { size: 96, flip: true })] },
  ]);

// John sees a new heaven and a new earth, and the holy city (Revelation 21:1-2); God wipes away every tear
// (21:4). The river of life and the tree of life (22:1-2); Jesus says He is coming soon (22:20).
const newEarth = (chapter) =>
  storybook(chapter, "newearth", "John sees a new heaven and a new earth, and a shining city. God will live with His people and wipe away every tear. There is a river of life and a tree full of fruit. Jesus says He is coming soon.", [
    { from: { "REV.21": 1, "REV.22": 1 }, words: (chapter === "REV.21" ? "John sees a new heaven and a new earth, and a shining city from God." : "John sees the river of life, clear as crystal, and the tree of life, full of fruit."), seconds: 12, parts: [backdrop("new_heaven_new_earth")] },
    { from: { "REV.21": 3, "REV.22": 6 }, words: chapter === "REV.21" ? "God will live with His people. He will wipe away every tear, and no one will be sad or hurt anymore." : "Jesus says He is coming soon, and John writes it all down.", seconds: 10, parts: [paint(sky("dawn")), put("sun", 300, 66, 58, { ...air, loop: "twinkle" }), paint(water(108), { loop: "drift" }), paint(hills(128, ["#d9bd85", "#c9b27c", "#ecd3a0"])), someone("john_revelator_writing_scroll", 180, { size: 120 })] },
  ]);

// Nicodemus comes to Jesus at night (John 3:1-21), and he comes back at the burial (19:39). John is still
// baptizing at Aenon, where there is plenty of water (3:23).
const nicodemus = (chapter) =>
  storybook(chapter, "nicodemus", "A leader named Nicodemus comes to Jesus at night to ask Him questions. Jesus tells him about new life, and about God's love for the world. John the Baptist is still baptizing people.", [
    { from: 1, words: "A leader named Nicodemus comes to Jesus at night to ask Him questions. Jesus tells him about new life from God, and how much God loves the world.", seconds: 13, parts: [backdrop("nicodemus_listens_to_jesus")] },
    { from: 22, words: "John the Baptist is still baptizing people, at a place with plenty of water.", seconds: 10, parts: [backdrop("john_baptizes_people")] },
  ]);

// John the Baptist asks from prison whether Jesus is the one (Luke 7:18-23, Matthew 11:2-6). A woman, never
// named, wets Jesus' feet with her tears at Simon's house, and He forgives her (Luke 7:36-50).
const ASKS = "John the Baptist is in prison. He sends friends to ask Jesus if He is the one they are waiting for.";
const forgiven = (chapter) =>
  storybook(chapter, "forgiven", "Jesus gives a widow back her son. " + ASKS + " Later a woman cries at the feet of Jesus, and He forgives her.", [
    { from: 11, words: "A widow’s only son has died, and she is crying. Jesus tells him to get up, and he is alive again!", seconds: 12, parts: [backdrop("jesus_raises_widows_son")] },
    { from: 18, words: ASKS, seconds: 10, parts: [backdrop("john_baptist_in_prison")] },
    { from: 36, words: "A woman cries at Jesus’ feet and pours perfume on them. Jesus tells her that her sins are forgiven.", seconds: 12, parts: [backdrop("unnamed_woman_anoints", { hush: true })] },
  ]);

// The leaders' questions in the temple, and the two greatest commands (Matthew 22:15-40).
const greatest = (chapter) =>
  storybook(chapter, "greatest", "Leaders ask Jesus hard questions in the temple, and He answers them. He says the greatest commands are to love God and to love your neighbor.", [
    { from: 15, words: "In the temple, leaders ask Jesus hard questions, and He answers them.", seconds: 11, parts: [backdrop("pharisee_sadducee_debate")] },
    { from: 34, words: "Which command is the greatest? Jesus says to love God with all your heart, and to love your neighbor as yourself.", seconds: 12, parts: [backdrop("jesus_greatest_commandments")] },
  ]);

// Gamaliel, a respected teacher, tells the council to let the apostles go (Acts 5:34-39), and they keep
// on teaching about Jesus (5:42).
const gamaliel = (chapter) =>
  storybook(chapter, "gamaliel", "The leaders want to stop the apostles from teaching about Jesus. A wise teacher named Gamaliel tells them to be careful and let the apostles go. The apostles keep on teaching.", [
    { from: 33, words: "The leaders are angry with the apostles. A wise teacher named Gamaliel tells them to be careful and to let the apostles go.", seconds: 12, parts: [backdrop("gamaliel_council_counsel")] },
    { from: 41, words: "The apostles keep on telling people the good news about Jesus, every day.", seconds: 10, parts: [backdrop("temple_courtyard"), someone("peter", 150, { size: 110 }), someone("john_apostle", 214, { size: 102 }), someone("man_blue", 52, { size: 94 }), someone("ruth", 312, { flip: true, size: 92 })] },
  ]);

// Chapters with one picture.
const asks = onePicture(ASKS, ASKS, "john_baptist_in_prison");
const creatures = onePicture("John sees a bright throne in heaven with a rainbow around it. Four living creatures praise God: like a lion, an ox, a man and an eagle.", "John sees a throne in heaven with a rainbow around it. Four living creatures never stop praising God.", "revelation_four_living_creatures");
const corinth = onePicture("Believers in Corinth meet in a home and listen to teaching about Jesus.", "Believers in Corinth meet together and learn about Jesus.", "early_believers_corinth_home");
const chains = onePicture("Paul is in chains, and he writes a letter to encourage his friends.", "Paul is a prisoner, and he writes a letter to encourage his friends.", "paul_writing_epistle_prison");
const love = onePicture("People are patient and kind to one another: helping, sharing and caring for someone old.", "Paul teaches that love is patient and kind. The picture shows ways people can love each other.", "love_patient_kind");
const marriage = onePicture("A husband and wife sit together and listen to each other.", "Paul teaches husbands and wives to love and respect each other.", "marriage_caring_couple");
const home = onePicture("A family shares a meal together, with children, parents and grandparents.", "Paul teaches families to be kind and patient, and to forgive one another.", "family_loving_children");
const beast = onePicture("John sits by the sea and writes. In his vision a strange beast rises from the water, far away in the mist.", "In a vision, John sees a beast come up out of the sea. He writes down what he sees, and he calls God’s people to be patient and faithful.", "revelation_sea_beast_symbolic");

// Children and parents (Ephesians 6:1-4), then the armor of God (6:10-18), a picture of faith and not of a fight.
const armor = (chapter) =>
  storybook(chapter, "armor", "A family shares a meal together. Then a soldier shows the armor of God to some children: belt, breastplate, shoes, shield, helmet and sword.", [
    { from: 1, words: "Paul teaches children to obey their parents, and fathers to raise their children gently.", seconds: 10, parts: [backdrop("family_loving_children")] },
    { from: 10, words: "Paul says to put on the armor of God: truth, righteousness, peace, faith, salvation and God’s Word.", seconds: 12, parts: [backdrop("armor_of_god")] },
  ]);

const stephen = onePicture("Stephen stands before angry leaders and looks up toward heaven, where bright light shines.", "Stephen tells the leaders about Jesus, and they are very angry. He looks up and sees Jesus at God’s right hand. They take his life, and he asks God to forgive them.", "stephen_looks_to_heaven", { hush: true });
const cornelius = onePicture("Peter comes to the house of Cornelius, a Roman officer, whose family has gathered to listen.", "Cornelius is a Roman officer who prays to God. Peter comes to his house and tells everyone there the good news about Jesus.", "peter_visits_cornelius");
const athens = onePicture("Paul stands on a hill in Athens and speaks to the people about God.", "Paul tells the people of Athens about the God who made the world and everything in it.", "paul_speaks_in_athens");
const malta = onePicture("On the island of Malta, Paul shakes a snake off his hand into the fire while people watch.", "After the shipwreck, the people of Malta light a warm fire. A snake bites Paul’s hand, but he shakes it off and is not hurt.", "paul_malta_snake");
const lambScroll = onePicture("John sees a Lamb beside a scroll with seven seals, in front of a bright throne.", "In his vision, John sees a scroll with seven seals. Only the Lamb, Jesus, is worthy to open it.", "revelation_lamb_scroll");
const shore = onePicture("Jesus stands beside the sea and speaks to a very big crowd.", "Big crowds follow Jesus to the sea. He makes many people well.", "jesus_shore_crowds");

export const NEW_TESTAMENT_PAGES = {
  stephen: { caption: "Stephen looks up to heaven", draw: stephen },
  cornelius: { caption: "Peter visits Cornelius", draw: cornelius },
  athens: { caption: "Paul speaks in Athens", draw: athens },
  malta: { caption: "God keeps Paul safe on Malta", draw: malta },
  lamb: { caption: "The Lamb and the scroll", draw: lambScroll },
  shore: { caption: "Crowds come to Jesus by the sea", draw: shore },
  nicodemus: { caption: "Nicodemus comes to Jesus at night", draw: nicodemus },
  asks: { caption: "John sends friends to ask Jesus a question", draw: asks },
  forgiven: { caption: "Jesus forgives a woman who loves Him much", draw: forgiven },
  creatures: { caption: "John sees a throne in heaven", draw: creatures },
  greatest: { caption: "Jesus tells the greatest commands", draw: greatest },
  gamaliel: { caption: "Gamaliel gives wise advice", draw: gamaliel },
  corinth: { caption: "Believers in Corinth learn together", draw: corinth },
  chains: { caption: "Paul writes from prison", draw: chains },
  love: { caption: "Love is patient and kind", draw: love },
  marriage: { caption: "Husbands and wives love each other", draw: marriage },
  home: { caption: "Families are kind to one another", draw: home },
  armor: { caption: "The armor of God", draw: armor },
  beast: { caption: "John writes down what he sees", draw: beast },
  arrest: { caption: "Jesus is taken away, and Peter is afraid", draw: arrest },
  mountain: { caption: "Jesus shines on the mountain and heals a boy", draw: mountain },
  healings: { caption: "Jesus heals and helps people", draw: healings },
  eutychus: { caption: "Paul and the young man in the window", draw: eutychus },
  blind: { caption: "Jesus helps a man who was born blind", draw: blind },
  newearth: { caption: "A new heaven and a new earth", draw: newEarth },
  roof: { caption: "Four friends bring a man to Jesus", draw: roof },
  houses: { caption: "Build your house on the rock", draw: houses },
  parables: { caption: "Jesus tells stories about the kingdom of heaven", draw: parables },
  ready: { caption: "Jesus says to be ready", draw: ready },
  calling: { caption: "Jesus calls fishermen to follow Him", draw: calling },
  patmos: { caption: "John writes down what Jesus shows him", draw: patmos },
  mercy: { caption: "Jesus shows mercy to a woman", draw: mercy },
  bethesda: { caption: "Jesus heals a man by the pool", draw: bethesda },
  annunciation: { caption: "An angel brings Mary good news", draw: annunciation },
  manger: { caption: "Jesus is born, just as the angel said", draw: josephsDream },
  shepherds: { caption: "Jesus is born, and shepherds come to see Him", draw: birth },
  magi: { caption: "Wise men follow the star to Jesus", draw: magi },
  baptism: { caption: "Jesus is baptized in the Jordan", draw: baptism },
  sermon: { caption: "Jesus teaches the people on the mountain", draw: sermon },
  storm: { caption: "Jesus calms the storm", draw: storm },
  water: { caption: "Jesus walks on the water and saves Peter", draw: walksOnWater },
  loaves: { caption: "Jesus feeds the crowd", draw: loaves },
  jairus: { caption: "Jesus makes people well", draw: jairus },
  fourthousand: { caption: "Jesus feeds another hungry crowd", draw: fourThousand },
  breakfast: { caption: "Jesus makes breakfast on the shore", draw: breakfast },
  nets: { caption: "Jesus fills the nets with fish", draw: nets },
  children: { caption: "Jesus welcomes the children", draw: children },
  zacchaeus: { caption: "Jesus comes to Zacchaeus’ house", draw: zacchaeus },
  samaritan: { caption: "The good Samaritan stops to help", draw: samaritan },
  lepers: { caption: "One man comes back to thank Jesus", draw: lepers },
  prodigal: { caption: "The father runs to welcome his son home", draw: prodigal },
  sheep: { caption: "The good shepherd cares for his sheep", draw: sheep },
  lostsheep: { caption: "The shepherd looks for one lost sheep", draw: lostSheep },
  cana: { caption: "Jesus turns water into wine", draw: cana },
  well: { caption: "Jesus talks with a woman at the well", draw: well },
  lazarus: { caption: "Jesus calls, “Lazarus, come out!”", draw: lazarus },
  mite: { caption: "A poor widow gives all she has, two small coins", draw: mite },
  palms: { caption: "Jesus rides into Jerusalem", draw: palms },
  supper: { caption: "Jesus shares the last supper", draw: supper },
  cross: { caption: "Jesus gives His life for us", draw: cross },
  tomb: { caption: "Jesus is alive!", draw: risen },
  ascension: { caption: "Jesus goes up to heaven", draw: ascension },
  pentecost: { caption: "The Holy Spirit comes", draw: pentecost },
  gate: { caption: "Peter helps a man walk, in the name of Jesus", draw: gate },
  philip: { caption: "Philip shares the good news about Jesus", draw: philip },
  damascus: { caption: "Jesus speaks to Saul on the road", draw: damascus },
  peter: { caption: "An angel leads Peter out of prison", draw: freed },
  prison: { caption: "Paul and Silas sing to God in prison", draw: prison },
  ship: { caption: "God keeps everyone safe when Paul’s ship wrecks", draw: ship },
};
