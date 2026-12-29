// The kids' picture books for the Old Testament. Tools: js/art/picture-book.js and scenery.js.
// Each page follows its passage, in order. God is never drawn as a person.
import { backdrop, onePicture, paint, pictureBook, put, someone, storybook, together } from "./picture-book.js";
import { FALL_SECONDS, THROW_SECONDS, giantIsDown, stoneHits } from "./goliath-falls.js";
import { BACKWARD_SECONDS, BUILD_SECONDS, CALM_SECONDS, DOVE_SECONDS, LIFT_SECONDS, RAVEN_SECONDS, SHUT_SECONDS, TOSS_SECONDS, building, comesToRest, doorShuts, doveComesBack, doveFliesAway, insideTheArk, ravenFlies, tossed, walkingBackward, waterLifts, windAndCalm } from "./noah-and-the-ark.js";
import { OPENS_SECONDS, RETURNS_SECONDS, WOBBLE_SECONDS, chariotsHurry, seaOpens, seaReturns, wheelsWobble } from "./red-sea.js";
import { CARGO_SECONDS, OVERBOARD_SECONDS, STORM_SECONDS, cargo, jonahAndSailors, jonahOverboard, rowing, ship } from "./jonah-at-sea.js";
import { DAY_SECONDS, DUST_SECONDS, GROW_SECONDS, LAND_SECONDS, LEAP_SECONDS, LIGHT_SECONDS, SWORD_SECONDS, dayAndNight, dustToMan, fishAndBirds, guardedGarden, landRises, lightComes, plantsGrow, theyLeave } from "./in-the-beginning.js";
import { DEN_SECONDS, daniel } from "./lions-den.js";
import { RIVER_SECONDS, amongTheReeds, heIsCrying, makingTheBasket, princessSees, sisterWatches } from "./moses-basket.js";
import { BREAK_SECONDS, tabletsBreak } from "./tablets-break.js";
import { FIRE_PILLAR, altar, beam, dreamCloud, flames, grain, house, moon, rain, sail, shaded, shadow, starlight, table, tent, tower, waves } from "./scenery.js";

// Changes used often: appearing, fading away. People stand in their places and never slide.
const shows = (start, end) => ({ [`0-${start}`]: [0, 0, 0], [`${end}-100`]: [0, 0, 1] });
const leaves = (start, end) => ({ [`0-${start}`]: [0, 0, 1], [`${end}-100`]: [0, 0, 0] });
const air = { shade: false };
const HOPS = { at: { "0-14": [0, 0], 18: [0, -8], "22-40": [0, 0], 44: [0, -7], "48-70": [0, 0], 74: [0, -8], "78-100": [0, 0] } }; // small jumps for joy
const town = () => backdrop("ancient_city_street");

// Six days of making (Genesis 1): light, sky, land and plants, sun, moon and stars, fish and birds,
// then the animals. "Very good" (1:31).
// Soft mist lying across the scene at height y.
const mist = (y, light) => shaded([["#fff", light], ["#fff", 0]], (soft) => `${[[60, 130, 16], [200, 160, 13], [330, 120, 18]].map(([x, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${soft}"/>`).join("")}`, { round: true });
const creation = (chapter) =>
  storybook(chapter, "making", "Light shines over dark waters. Then come the sky, the land and the trees, the sun, moon and stars, the fish and the birds, and all the animals. Last of all, God makes people.", [
    { from: 1, words: "In the beginning everything is dark, and there is only deep water. The Spirit of God is there, over the waters.", seconds: 10, parts: [backdrop("creation_waters_spirit_hovering"), paint(mist(92, 0.2), { loop: "drift" })] },
    { from: 3, words: "God says, “Let there be light,” and there is light!", seconds: LIGHT_SECONDS, parts: lightComes() },
    { from: 4, words: "God sees that the light is good. He calls the light “day,” and He calls the darkness “night.” That is the very first day.", seconds: 10, parts: [backdrop("creation_day1_light"), paint(mist(150, 0.18), { loop: "drift" })] },
    { from: 6, words: "On the second day, God makes the sky, with waters below it and waters above it.", seconds: 9, parts: [backdrop("creation_day2_sky_waters"), paint(mist(24, 0.3), { loop: "drift" }), paint(mist(176, 0.22), { loop: "float" })] },
    { from: 9, words: "On the third day, God gathers the water into one place, and up comes the dry land! He calls the land “earth” and the water “seas.”", seconds: LAND_SECONDS, parts: landRises() },
    { from: 11, words: "Then God tells the land to grow plants. Up come trees with fruit, and grain, and flowers!", seconds: GROW_SECONDS, parts: plantsGrow() },
    { from: 12, words: "Every plant has its own kind of seed, so that more can grow. God sees that it is good.", seconds: 9, parts: [backdrop("creation_day3_land_plants")] },
    { from: 14, words: "On the fourth day, God makes the sun, the moon and the stars.", seconds: 9, parts: [backdrop("creation_day4_lights")] },
    { from: 17, words: "The big light shines in the day, and the smaller light shines at night. They help us count the days and the years.", seconds: DAY_SECONDS, parts: dayAndNight() },
    { from: 20, words: "On the fifth day, God fills the sea with fish and the sky with birds.", seconds: 10, parts: [backdrop("creation_day5_fish_birds")] },
    { from: 22, words: "God blesses them. He wants fish to fill the sea, and birds to fill the earth. Splash!", seconds: LEAP_SECONDS, parts: fishAndBirds() },
    { from: 24, words: "On the sixth day, God makes the animals: big ones, little ones, and even the ones that crawl on the ground.", seconds: 11, parts: [
      backdrop("green_pasture"), put("camel", 58, 166, 92, { loop: "breathe" }), put("cow", 148, 172, 84, { loop: "breathe", wait: 2 }), put("lion_calm", 246, 172, 90, { loop: "breathe", wait: 1 }), put("donkey", 322, 172, 88, { flip: true, loop: "breathe", wait: 3 }),
      put("lamb", 104, 198, 48, HOPS), put("fox", 196, 198, 50, { loop: "breathe", wait: 1 }), put("goat", 292, 200, 54, { flip: true, loop: "breathe", wait: 2 }),
    ] },
    { from: 26, words: "Then God makes people, a man and a woman. He makes them in His own image, and He blesses them.", seconds: 12, parts: [backdrop("creation_day6_animals_people")] },
    { from: 29, words: "God gives them plants and fruit to eat. He looks at everything He has made, and it is very good!", seconds: 11, parts: [
      backdrop("green_pasture"), paint(beam(180, 230)), put("fruit_tree", 82, 178, 128, { loop: "sway" }), put("fig_tree", 278, 178, 122, { loop: "sway", wait: 2 }), put("wheat_and_barley", 176, 184, 82, { loop: "sway", wait: 1 }), put("wildflowers", 136, 200, 48, { loop: "sway" }), put("lamb", 218, 200, 48, HOPS),
    ] },
  ]);

// Noah and the ark (6:5-8:19). Everyone does wrong, but Noah walks with God. He builds, loads food, and
// the animals come. The LORD shuts the door, the water lifts the ark, and the storm tosses it. Then the
// wind, the mountain, the raven and the dove, and they all come out. What moves: noah-and-the-ark.js.
const pair = (name, x, y, size) => [0, 1].map((n) => put(name, x + n * size * 0.42, y + n * 5, size, { loop: "breathe", wait: x * 0.03 + n }));
// Day, then evening, again and again.
const mornings = { "0-14": [0, 0, 0], "24-38": [0, 0, 1], "48-62": [0, 0, 0], "76-100": [0, 0, 1] };
const noah = (chapter) =>
  storybook(chapter, "ark", "Noah builds a great ark. His family loads food, and the animals come two by two. Rain clouds roll in and the ark floats on the flood, safe. A dove brings an olive leaf. Then Noah, his family and the animals come out onto dry ground.", [
    { from: { "GEN.6": 5 }, words: "Long ago, people everywhere are doing bad things, all the time. They hurt each other, and it makes God very sad.", seconds: 10, parts: [
      town(), someone("man_green_angry", 120, { size: 112 }), someone("man_blue_angry", 206, { size: 110, flip: true }), someone("girl_scared", 292, { size: 82, flip: true }),
    ] },
    { from: { "GEN.6": 9 }, words: "But Noah is different. Noah walks with God and does what is right. He has three sons: Shem, Ham and Japheth.", seconds: 11, parts: [
      backdrop("green_pasture"), someone("noah_praying", 104, { size: 116 }), someone("man_green", 188, { size: 106, flip: true }), someone("man_blue", 246, { size: 104, flip: true }), someone("youth_rust", 304, { size: 94, flip: true }), put("lamb", 46, 194, 48, { loop: "breathe" }),
    ] },
    { from: { "GEN.6": 14 }, words: "God tells Noah that a great flood is coming. “Make for yourself an ark of gopher wood,” He says. An ark is a very big boat!", seconds: 11, parts: [
      backdrop("hills_dusk"), paint(beam(180, 170)), someone("noah_worried_storm", 180, { size: 120 }),
    ] },
    { from: { "GEN.6": 15 }, words: "Noah gets to work. The ark is huge! It has three decks, lots of rooms, a roof, and a door in the side.", seconds: BUILD_SECONDS, parts: building() },
    { from: { "GEN.6": 21 }, words: "God tells Noah to gather every kind of food, enough for his family and for all the animals.", seconds: 10, parts: [
      backdrop("green_pasture"), put("noahs_ark", 270, 172, 158), someone("old_woman_standing", 62, { size: 102 }), put("grain_basket", 112, 194, 54), put("vegetable_basket", 162, 196, 52), put("bread_basket", 208, 194, 48), someone("young_woman_standing_gold", 252, { y: 194, size: 100, flip: true }), put("wheat_and_barley", 326, 196, 84, { loop: "sway" }),
    ] },
    { from: { "GEN.6": 22 }, words: "Noah does everything just as God told him. At last the great ark is finished!", seconds: 9, parts: [
      backdrop("hill_country_olive_fig_trees"), put("noahs_ark", 230, 184, 178), someone("noah_relieved_joy", 84, { size: 114 }),
    ] },
    { from: { "GEN.7": 1 }, words: "Noah’s whole family goes into the ark, with plenty of food.", seconds: 10, parts: [
      backdrop("hill_country_olive_fig_trees"),
      put("noahs_ark", 250, 172, 172),
      someone("noah", 40, { y: 176, size: 92 }), someone("man_green", 104, { y: 174, size: 88 }), someone("man_blue", 158, { y: 176, size: 88 }), someone("youth_rust", 330, { y: 178, size: 84, flip: true }),
      someone("old_woman_standing", 60, { size: 84 }), someone("rebekah_standing", 142, { size: 84 }), someone("young_woman_standing_gold", 226, { size: 84 }), someone("leah_standing", 304, { size: 84, flip: true }),
    ] },
    { from: { "GEN.7": 8 }, words: "The animals come to Noah two by two, and rain is on the way.", seconds: 15, parts: [
      backdrop("green_pasture"), paint(`<rect width="360" height="200" fill="#27324f"/>`, { at: { "0": [0, 0, 0], "80-100": [0, 0, 0.42] } }),
      paint(rain, { loop: "rain", at: shows(45, 70) }),
      put("noahs_ark", 246, 182, 184),
      ...pair("camel", 39, 166, 78), ...pair("horse", 98, 166, 74), ...pair("goat", 160, 172, 56), ...pair("cow", 36, 192, 66), ...pair("lamb", 116, 193, 46),
      someone("noah_worried_storm", 322, { flip: true, size: 104 }),
    ] },
    { from: { "GEN.7": 14 }, words: "Here come the lions, the foxes and the donkeys! Every kind of animal comes, and every kind of bird.", seconds: 11, parts: [
      backdrop("green_pasture"), paint(`<rect width="360" height="200" fill="#27324f" opacity=".26"/>`), put("noahs_ark", 262, 180, 176),
      ...pair("lion_calm", 40, 160, 80), ...pair("donkey", 128, 164, 62), ...pair("fox", 34, 194, 56), ...pair("goat", 100, 194, 54), put("lamb", 168, 194, 44, HOPS), put("lamb", 200, 197, 42, { ...HOPS, flip: true, wait: 1 }),
      put("dove", 150, 66, 34, { ...air, loop: "float" }), put("dove", 186, 50, 32, { ...air, loop: "float", wait: 2 }), put("raven_flying", 62, 58, 38, { ...air, loop: "float", wait: 1 }), put("raven_flying", 100, 44, 34, { ...air, loop: "float", wait: 3 }),
    ] },
    { from: { "GEN.7": 16 }, words: "When everyone is safe inside, the LORD shuts the door.", seconds: SHUT_SECONDS, parts: doorShuts() },
    { from: { "GEN.7": 17 }, words: "It rains for forty days and forty nights. The water gets deeper and deeper, until it lifts the ark right off the ground!", seconds: LIFT_SECONDS, parts: waterLifts() },
    { from: { "GEN.7": 18 }, words: "The water rises higher and higher, but the ark floats safely on top.", seconds: TOSS_SECONDS, parts: tossed() },
    { from: { "GEN.7": 23 }, words: "Water covers everything, even the tallest mountains. But Noah, his family and all the animals are safe inside the ark.", seconds: TOSS_SECONDS, parts: insideTheArk() },
    { from: { "GEN.8": 1 }, words: "God remembers Noah and all the animals. He sends a wind, and the rain stops. Little by little, the water goes down.", seconds: CALM_SECONDS, parts: windAndCalm() },
    { from: { "GEN.8": 4 }, words: "Bump! The ark comes to rest on the mountains of Ararat.", seconds: CALM_SECONDS, parts: comesToRest() },
    { from: { "GEN.8": 7 }, words: "Noah opens the window and lets a raven out. It flies back and forth, back and forth.", seconds: RAVEN_SECONDS, parts: ravenFlies() },
    { from: { "GEN.8": 8 }, words: "Then Noah sends out a dove. But there is water everywhere, and no place for her to rest. So she comes back to Noah.", seconds: DOVE_SECONDS, parts: doveComesBack() },
    { from: { "GEN.8": 10 }, words: "Noah waits seven days and sends the dove out again. This time she comes back with a fresh olive leaf!", seconds: 10, parts: [backdrop("noah_dove")] },
    { from: { "GEN.8": 12 }, words: "Seven days later, he sends her out one more time. She does not come back. The water is going away!", seconds: DOVE_SECONDS, parts: doveFliesAway() },
    { from: { "GEN.8": 15 }, words: "Everyone comes out onto dry ground, and Noah thanks God.", seconds: 14, parts: [
      backdrop("green_pasture"), put("noahs_ark", 282, 152, 142), someone("noah_relieved_joy", 176, { size: 118 }), someone("man_green", 108, { y: 180, size: 98 }), someone("youth_rust", 238, { y: 182, size: 94, flip: true }),
      put("camel", 44, 178, 88, { loop: "breathe" }), put("lamb", 78, 199, 48, { loop: "breathe", wait: 2 }), put("fox", 292, 198, 52, { loop: "breathe", wait: 3 }), put("horse", 323, 192, 76, { loop: "breathe", wait: 1 }), put("dove", 66, 62, 44, { ...air, loop: "float" }),
    ] },
    { from: { "GEN.8": 20 }, words: "Noah builds an altar to the LORD, and he worships Him there. God is pleased.", seconds: 9, parts: [
      backdrop("hills_dusk"), paint(altar(214, 184, 1)), paint(flames(214, 140, 0.7), { loop: "flicker" }), someone("noah_praying", 116, { size: 116 }), someone("old_woman_standing", 304, { size: 100, flip: true }),
    ] },
    { from: { "GEN.8": 22 }, words: "There will always be a time to plant and a time to pick, God says. There will be cold and heat, summer and winter, day and night.", seconds: 14, parts: [
      backdrop("green_pasture"), put("wheat_and_barley", 60, 194, 92, { loop: "sway" }), put("wheat_and_barley", 308, 194, 92, { loop: "sway", wait: 2 }), someone("boy_standing", 150, { size: 86 }), someone("young_woman_standing_gold", 212, { size: 106, flip: true }),
      paint(shadow(0.55), { at: mornings }), paint(starlight(20, 60), { at: mornings }), paint(moon(300, 34), { at: mornings }),
    ] },
  ]);

// God shows Abram the stars: so many will his children be (15:5).
const stars = (chapter) =>
  storybook(chapter, "stars", "Abram stands outside his tent at night and looks up. The sky fills with more stars than anyone could count.", [
    { from: 1, words: "Abram talks with God in the night. He has no children of his own.", seconds: 7, parts: [backdrop("hills_dusk"), paint(tent(276, 174, 1.1)), someone("abraham_sad", 128)] },
    { from: 5, words: "God shows him the stars. That is how big Abram’s family will be!", seconds: 12, parts: [backdrop("abraham_stars_descendants")] },
  ]);

// Isaac is born to Abraham and Sarah in their old age; she says God has made her laugh (21:1-6).
const isaacBorn = (chapter) =>
  storybook(chapter, "isaacborn", "Abraham and Sarah are very old. At last they hold their baby boy, Isaac, and they are full of joy. Later Hagar and her son Ishmael are thirsty in the desert, and God shows her a well of water.", [
    { from: 1, words: "Abraham and Sarah are very old, and they have waited a long time for God’s promise.", seconds: 7, parts: [backdrop("hills_dusk"), paint(tent(282, 178, 1.15)), put("olive_tree", 40, 164, 96, { loop: "sway" }), someone("abraham_sad", 118), someone("sarah_older_neutral", 196)] },
    { from: 3, words: "At last baby Isaac is here, and Sarah laughs with joy.", seconds: 13, parts: [
      backdrop("green_pasture"),
      someone("abraham", 92, { size: 114 }), someone("sarah_infant_isaac", 268, { flip: true, size: 122 }),
      put("lamb", 332, 196, 44, { loop: "breathe" }),
    ] },
    { from: 14, words: "Hagar and her son Ishmael are sent away into the desert. Their water is gone, and Hagar cries.", seconds: 9, parts: [backdrop("wilderness_desert_road"), someone("young_woman_crying_rust", 158, { mood: "cry", size: 108 }), someone("boy_scared", 216, { size: 82, flip: true })] },
    { from: 17, words: "God hears the boy. He shows Hagar a well of water, and she gives Ishmael a drink.", seconds: 11, parts: [backdrop("hagar_ishmael_well")] },
  ]);

// Abraham's servant prays by the well (24:11-14). Rebekah gives him a drink and waters all ten camels
// (24:18-20). She rides to meet Isaac in the field, and he loves her (24:63-67).
const rebekah = (chapter) =>
  storybook(chapter, "rebekah", "Abraham's servant prays beside a well. Rebekah comes with her water jar, gives him a drink, and waters his camels too. Then she travels to meet Isaac in the field at evening.", [
    { from: 1, words: "Abraham’s servant stops by a well and prays for God’s help.", seconds: 8, parts: [
      backdrop("desert_dusk"), put("palm_tree", 330, 160, 110, { loop: "sway" }),
      put("camel", 58, 168, 90, { loop: "breathe" }), put("camel", 118, 178, 86, { loop: "breathe", wait: 3 }), put("cistern", 262, 192, 84), someone("elder_red", 184, { asleep: true }),
    ] },
    { from: 15, words: "Rebekah comes with her jar. She gives him a drink and waters his camels too.", seconds: 11, parts: [backdrop("rebekah_well_camels")] },
    { from: 61, words: "Rebekah travels a long way and meets Isaac in the field at evening.", seconds: 11, parts: [
      backdrop("hills_dusk"), paint(grain(150)),
      put("camel", 309, 180, 100, { loop: "breathe" }), someone("man_blue", 116), someone("rebekah_joyful", 236, { flip: true, size: 110 }),
    ] },
  ]);

// Jacob's dream on his way: a stairway to heaven, with angels (28:11-15).
const ladder = (chapter) =>
  storybook(chapter, "ladder", "Jacob walks alone and lies down with a stone for a pillow. He dreams of a stairway reaching up to heaven, with angels going up and down.", [
    { from: 1, words: "Jacob leaves home and walks a long way alone.", seconds: 8, parts: [backdrop("desert_dusk"), put("stones", 300, 180, 70), someone("jacob_sad", 160, { mood: "cry" })] },
    { from: 12, words: "He dreams of a stairway up to heaven, with angels going up and down. God promises to be with him.", seconds: 14, parts: [
      backdrop("hills_night"), paint(starlight(), { loop: "twinkle" }),
      paint(beam(206, 150), { at: shows(10, 35) }),
      paint(`<path d="M150 176 L 196 0 M262 176 L 216 0 ${Array.from({ length: 9 }, (_, i) => `M${153 + i * 4.8} ${166 - i * 18} H ${259 - i * 4.8}`).join(" ")}" stroke="#ffe9a8" stroke-width="5" stroke-linecap="round" fill="none"/>`, { at: shows(12, 38) }),
      put("angel_flying", 194, 104, 58, { ...air, loop: "float", at: { "0-20": [6, 60, 0], "40": [0, 40, 1], "100": [4, -20, 1] } }), put("angel_flying", 222, 88, 48, { ...air, flip: true, loop: "float", wait: 2, at: { "0-25": [-4, -40, 0], "45": [0, -20, 1], "100": [0, 50, 1] } }),
      put("stones", 34, 190, 46), put("jacob_asleep", 88, 199, 147, { loop: "breathe" }),
    ] },
  ]);

// Jacob bows, afraid of the brother he had wronged. Esau runs to meet him, and they weep (33:1-4).
const brothers = (chapter) =>
  storybook(chapter, "brothers", "Jacob comes slowly toward his brother Esau, worried. Esau runs to meet him, and the two brothers hug.", [
    { from: 1, words: "Jacob comes to meet his brother Esau, and he bows down low.", seconds: 8, parts: [
      backdrop("hill_country_olive_fig_trees"),
      someone("rachel_worried", 40, { size: 88 }), someone("leah_worried", 96, { size: 88 }), someone("jacob_sad", 172, { }),
      someone("esau_reunion", 316, { flip: true, y: 176, size: 74 }),
    ] },
    { from: 4, words: "Esau runs to meet him! The two brothers hug, and they cry.", seconds: 14, parts: [
      backdrop("hill_country_olive_fig_trees"),
      someone("esau_reunion", 206, { flip: true, size: 114 }), someone("jacob", 152, { size: 112, asleep: true }),
      someone("rachel_joyful", 44, { size: 88 }), someone("leah_joyful", 94, { size: 88 }), put("lamb", 300, 194, 52, { loop: "breathe" }),
    ] },
  ]);

// Jacob gives Joseph a special coat (37:3). His brothers throw him in an empty pit (37:23-24), and
// he is taken to Egypt (37:28).
const joseph = (chapter) =>
  storybook(chapter, "coat", "Jacob gives Joseph a beautiful coat. Joseph's brothers are jealous. They put him in an empty pit, and he is afraid. Then traders with camels take him far away to Egypt. His father cries for him.", [
    { from: 1, words: "Jacob gives Joseph a beautiful coat, and his brothers are jealous.", seconds: 9, parts: [backdrop("joseph_receives_colorful_coat")] },
    { from: 5, words: "Joseph tells them his dream: their bundles of grain bowed down to his. His brothers are angry.", seconds: 10, parts: [backdrop("joseph_dreams_of_sheaves")] },
    { from: 23, words: "Joseph’s brothers take his coat and put him in an empty pit.", seconds: 10, parts: [backdrop("joseph_in_the_pit")] },
    { from: 25, words: "They sell Joseph to traders with camels, who take him far away to Egypt.", seconds: 11, parts: [backdrop("joseph_sold_to_travelers")] },
    { from: 31, words: "The brothers dip the coat in goat’s blood and bring it to their father. Jacob thinks Joseph is dead, and he cries.", seconds: 11, parts: [backdrop("jacob_grieves_over_robe", { hush: true })] },
  ]);

// A mother hides her baby in a basket among the reeds, and his sister watches (2:3-4). Pharaoh's
// daughter finds him crying and is sorry for him (2:5-6), and his own mother nurses him (2:8-9).
const babyMoses = (chapter) =>
  storybook(chapter, "basket", "A mother sets her baby in a basket among the reeds, sad to let him go, while his sister watches. The king's daughter finds the baby. His own mother gets to care for him.", [
    { from: 1, words: "A Hebrew mother has a beautiful baby boy. Pharaoh wants to hurt the baby boys, so she hides him for three months. Shh!", seconds: 10, parts: [
      backdrop("home_night"), someone("young_woman_worried_plum", 126, { size: 118 }), put("baby_basket", 208, 197, 80, { loop: "breathe" }), someone("girl_standing", 284, { size: 90, flip: true }),
    ] },
    { from: 3, words: "Soon he is too big to hide. So she takes a basket made of reeds and covers it with tar, to keep the water out.", seconds: 10, parts: makingTheBasket() },
    { from: 3, words: "She lays her baby in the basket and sets it among the reeds by the river.", seconds: RIVER_SECONDS, parts: amongTheReeds() },
    { from: 4, words: "His sister stands a little way off and watches. What will happen to him?", seconds: RIVER_SECONDS, parts: sisterWatches() },
    { from: 5, words: "Pharaoh’s daughter comes down to the river to bathe. She sees the basket in the reeds, and she sends her servant to get it.", seconds: RIVER_SECONDS, parts: princessSees() },
    { from: 6, words: "She opens it, and there is a baby, and he is crying! She feels sorry for him. “This is one of the Hebrew children,” she says.", seconds: RIVER_SECONDS, parts: heIsCrying() },
    { from: 7, words: "His sister has an idea! She asks if she should find a Hebrew woman to feed the baby. “Go ahead,” Pharaoh’s daughter tells her.", seconds: 10, parts: [
      backdrop("nile_bank"), put("palm_tree", 340, 156, 126, { loop: "sway" }), someone("esther", 116, { size: 124 }), put("baby_basket", 184, 197, 76, { loop: "breathe" }), someone("girl_joyful", 252, { size: 96, flip: true }),
    ] },
    { from: 8, words: "The girl runs and gets the baby’s own mother! Now she can take care of him, and Pharaoh’s daughter will even pay her.", seconds: 11, parts: [
      backdrop("nile_bank"), put("palm_tree", 340, 156, 126, { loop: "sway" }), put("palm_tree", 296, 142, 92, { loop: "sway", wait: 3 }),
      someone("esther", 96, { size: 122 }), someone("girl_joyful", 316, { size: 96, flip: true }), someone("young_woman_joyful_plum", 236, { flip: true, size: 110 }), put("baby_basket", 166, 197, 76, { loop: "breathe" }),
    ] },
    { from: 10, words: "When he is older, his mother brings him to Pharaoh’s daughter, and he becomes her son. She names him Moses. “I drew him out of the water,” she says.", seconds: 11, parts: [
      backdrop("egypt_hall"), someone("young_woman_standing_plum", 88, { size: 112 }), someone("samuel_boy", 164, { size: 74, y: 192 }), someone("esther", 246, { size: 124, flip: true }),
    ] },
  ]);

// The bush burns and is not burned up; Moses takes off his sandals and hides his face (3:1-6).
const bush = (chapter) =>
  storybook(chapter, "bush", "Moses cares for sheep in the desert. He sees a bush full of fire that does not burn up. He takes off his sandals, for the ground is holy, and he covers his face.", [
    { from: 1, words: "Moses is watching the sheep when he sees a bush on fire, and it does not burn up.", seconds: 9, parts: [backdrop("moses_burning_bush_spotted")] },
    { from: 4, words: "God calls to him from the bush. Moses takes off his sandals, for the ground is holy, and he hides his face.", seconds: 11, parts: [backdrop("moses_barefoot_before_bush")] },
  ]);

// Trapped at the sea and afraid (14:9-12), Moses stretches out his hand and the water stands like a
// wall on each side (14:21-22). In the morning they are safe on the far shore (14:29-30).
const sea = (chapter) =>
  storybook(chapter, "redsea", "God's people are afraid. The sea is in front of them and chariots are behind. Moses lifts his staff, and the sea opens like two walls of water. Everyone walks through on dry ground and is safe. Then the water comes back.", [
    { from: 5, words: "The king of Egypt changes his mind. “What have we done?” he says. He wants God’s people back.", seconds: 9, parts: [backdrop("palace_throne"), someone("pharaoh_angry", 128, { size: 132 }), someone("man_blue_sad", 250, { size: 108, flip: true })] },
    { from: 7, words: "He takes his whole army with him, and 600 of his best chariots. They hurry after God’s people!", seconds: 10, parts: chariotsHurry() },
    { from: 10, words: "The sea is in front of God’s people, and Pharaoh’s army is behind. They are very afraid.", seconds: 9, parts: [
      backdrop("lake_dawn"),
      put("chariot", 42, 150, 50, { flip: false }), put("horse", 84, 150, 40, { loop: "breathe" }),
      someone("man_green_sad", 120, { size: 94 }), someone("moses_staff_solemn", 228, { size: 106 }), someone("young_woman_worried_rust", 60, { size: 94 }), someone("old_woman_grieving", 172, { size: 92 }),
    ] },
    { from: 13, words: "“Do not be afraid,” Moses tells them. “The LORD will fight for you; you need only to be still.”", seconds: 10, parts: [backdrop("lake_dawn"), someone("moses_staff_solemn", 104, { size: 120 }), someone("young_woman_worried_rust", 200, { size: 100, flip: true }), someone("boy_standing", 246, { size: 80, flip: true }), someone("man_green_sad", 298, { size: 104, flip: true })] },
    { from: 19, words: "The tall cloud moves behind God’s people. It stands between them and the army all night, and it gives light in the dark.", seconds: 12, parts: [backdrop("desert_night"), put("chariot", 44, 168, 50), put("horse", 84, 168, 42, { loop: "breathe" }), paint(FIRE_PILLAR, { loop: "flicker", at: { 0: [-46], 100: [-104] } }), someone("man_green", 236, { size: 104 }), someone("girl_standing", 282, { size: 78, flip: true }), someone("young_woman_standing_blue", 326, { size: 100, flip: true })] },
    { from: 21, words: "Moses stretches out his hand over the sea. All night long, the LORD pushes the water back with a strong wind.", seconds: OPENS_SECONDS, parts: seaOpens() },
    { from: 22, words: "God opens the sea like two walls of water, and everyone walks through on dry ground.", seconds: 15, parts: [
      backdrop("desert_road_dawn"), put("parted_sea_left_wall", 60, 196, 200, { ...air, wide: true }), put("parted_sea_right_wall", 300, 196, 200, { ...air, wide: true }),
      someone("man_green", 160, { size: 82 }), someone("youth_rust", 206, { size: 78 }), put("lamb", 184, 196, 40, { loop: "breathe" }),
      someone("moses_staff_raised", 70, { y: 197, size: 116 }),
    ] },
    { from: 23, words: "Pharaoh’s army follows them into the sea with horses and chariots.", seconds: 10, parts: [backdrop("red_sea_chariots_pursue")] },
    { from: 25, words: "God makes the chariot wheels wobble. The soldiers say that “the LORD is fighting for them,” and they want to turn back!", seconds: WOBBLE_SECONDS, parts: wheelsWobble() },
    { from: 26, words: "In the morning, Moses stretches out his hand again. The walls of water come crashing down!", seconds: RETURNS_SECONDS, parts: seaReturns() },
    { from: 28, words: "The water covers the whole army. God has saved His people.", seconds: 11, parts: [backdrop("red_sea_waters_return")] },
    { from: 31, words: "The people see how powerful the LORD is. They trust Him, and they trust Moses too.", seconds: 9, parts: [backdrop("lake_dawn"), paint(beam(180, 170)), someone("moses_staff_solemn", 92, { size: 116 }), someone("old_man_joyful", 168, { size: 104 }), someone("girl_joyful", 218, { size: 80, flip: true }), someone("young_woman_joyful_gold", 268, { size: 102, flip: true }), someone("youth_rust", 320, { size: 94, flip: true })] },
  ]);

// Miriam takes her tambourine, and all the women dance and sing to the Lord (15:20-21).
const miriam = () =>
  pictureBook("miriam", "Safe beside the sea, Miriam plays her tambourine. The women dance and sing to thank God.", [
    { seconds: 16, parts: [
      backdrop("lake_dawn"), put("palm_tree", 28, 168, 112, { loop: "sway" }),
      someone("moses_staff_solemn", 316, { y: 180, size: 88, flip: true }),
      someone("young_woman_joyful_plum", 78, { size: 108 }), someone("young_woman_joyful_blue", 262, { flip: true, size: 108 }),
      someone("miriam", 172, { size: 136 }),
    ] },
  ]);

// The priests carry the ark of the covenant into the full river, and the water stops (3:14-17).
const jordan = (chapter) =>
  storybook(chapter, "jordan", "The Jordan River is full to its banks. Priests step in carrying the ark of the covenant, the water stops, and all the people walk across on dry ground.", [
    { from: 1, words: "The river is in the way. The priests go first, carrying the ark of the covenant.", seconds: 8, parts: [
      backdrop("nile_shore"),
      someone("man_blue", 66, { y: 190, size: 100 }), someone("elder_red", 206, { y: 190, size: 100 }), put("ark_of_the_covenant", 136, 182, 84, { ...air }), someone("joshua_armored_neutral", 288, { y: 192, size: 106, flip: true }),
    ] },
    { from: 14, words: "When the priests step in, the water stops flowing.", seconds: 10, parts: [backdrop("jordan_crossing_ark")] },
    { from: 17, words: "The priests stand still in the middle, and all the people cross on dry ground.", seconds: 14, parts: [
      backdrop("wilderness_desert_road"), put("parted_sea_right_wall", 330, 192, 150, { ...air, wide: true }),
      someone("man_blue", 116, { y: 150, size: 76 }), someone("elder_red", 226, { y: 150, size: 76 }), put("ark_of_the_covenant", 172, 146, 64, air),
      someone("joshua_armored_neutral", 60, { size: 96 }), someone("youth_rust", 128, { size: 84 }), someone("young_woman_standing_gold", 196, { size: 88 }), put("lamb", 244, 197, 42, { loop: "breathe" }),
    ] },
  ]);

// Dust over the fallen wall, which settles
const DUST = shaded([["#e6cfa6", 0.85], ["#e6cfa6", 0]], (soft) => [[60, 118, 100], [180, 108, 130], [300, 118, 100]].map(([x, y, rx]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="56" fill="${soft}"/>`).join(""), { round: true });

// Around Jericho once a day, and seven times on the seventh; a shout, and the wall falls (6:12-20).
const walls = (chapter) =>
  storybook(chapter, "jericho", "Joshua and the people march around the strong walls of Jericho with the ark of the covenant. On the seventh day they shout, and the walls fall down.", [
    { from: 1, words: "Joshua and the people march around the walls of Jericho, once each day for six days.", seconds: 11, parts: [
      backdrop("ancient_fortress_gate"),
      someone("joshua_armored_neutral", 250, { size: 86, y: 194 }), someone("man_blue", 180, { size: 78, y: 194 }), put("ark_of_the_covenant", 126, 188, 58, { ...air, loop: "breathe" }), someone("elder_red", 72, { size: 78, y: 194 }),
    ] },
    { from: 15, words: "On the seventh day they march seven times and shout, and the walls fall down!", seconds: 12, parts: [
      backdrop("desert_road_dawn"),
      put("stones", 48, 142, 62), put("rocky_ground", 104, 148, 78), put("stones", 160, 144, 70, { flip: true }), put("rocky_ground", 222, 146, 82, { flip: true }), put("stones", 276, 142, 66), put("stones", 326, 146, 60, { flip: true }), paint(DUST, { at: leaves(20, 60) }),
      someone("joshua_armored_neutral", 62, { y: 196, size: 106 }), someone("youth_rust", 134, { y: 198, size: 88 }), someone("man_green", 300, { y: 197, size: 98, flip: true }),
    ] },
  ]);

// Hannah weeps and prays for a child (1:10-13), and Eli blesses her (1:17). Samuel is born (1:20).
const hannah = (chapter) =>
  storybook(chapter, "hannah", "Hannah is very sad. She prays to God for a child, and Eli the priest tells her to go in peace. Then God gives her a baby boy, Samuel.", [
    { from: 1, words: "Hannah is very sad. She cries and prays to God for a child.", seconds: 11, parts: [backdrop("ancient_temple_interior"), someone("hannah_sad", 206, { mood: "cry", size: 138 }), someone("elder_red", 88, { size: 104 })] },
    { from: 19, words: "God gives her a baby boy, and she names him Samuel.", seconds: 11, parts: [backdrop("home_room"), someone("hannah", 146, { size: 138 }), put("baby_basket", 234, 200, 82, { at: shows(3, 18) })] },
  ]);

// Samuel hears his name in the night and runs to Eli three times (3:3-8). Then he answers the Lord,
// ready to listen (3:10).
const samuel = (chapter) =>
  storybook(chapter, "samuel", "In the night, young Samuel hears someone call his name. He runs to Eli, but Eli did not call. It is God who calls, and Samuel listens.", [
    { from: 1, words: "Young Samuel lies down to sleep in the night.", seconds: 7, parts: [backdrop("home_night"), put("lamp_on_table", 306, 194, 54), put("samuel_boy_asleep", 170, 200, 174, { loop: "breathe" })] },
    { from: 4, words: "Someone calls his name! He runs to Eli, but Eli did not call.", seconds: 8, parts: [backdrop("home_night"), put("lamp_on_table", 48, 194, 54), someone("elder_red", 266, { flip: true }), someone("samuel_boy", 150, { size: 92 })] },
    { from: 10, words: "It is God who calls, and Samuel listens.", seconds: 11, parts: [backdrop("home_night"), paint(beam(180, 190), { at: shows(10, 45) }), put("lamp_on_table", 306, 194, 54), someone("samuel_boy", 180, { size: 114 })] },
  ]);

// David, the youngest, keeps the sheep (16:11). Samuel anoints him with oil (16:13). Later he plays
// for King Saul, who feels better (16:23).
const anointing = (chapter) =>
  storybook(chapter, "anointing", "Young David cares for the sheep. Samuel pours oil on him, for God has chosen him. Later David plays his harp for troubled King Saul, and the king is calmed.", [
    { from: 1, words: "David is the youngest brother, and he is out caring for the sheep.", seconds: 8, parts: [backdrop("green_pasture"), someone("david", 180, { size: 112 }), put("lamb", 92, 188, 64, { loop: "breathe" }), put("lamb", 262, 196, 58, { flip: true, loop: "breathe", wait: 2 }), put("lamb", 36, 168, 44, { loop: "breathe", wait: 3 })] },
    { from: 12, words: "Samuel pours oil on David, for God has chosen him.", seconds: 9, parts: [backdrop("green_pasture"), paint(beam(214, 120), { at: shows(25, 55) }), someone("man_blue", 42, { y: 172, size: 84 }), someone("man_green", 320, { y: 172, size: 84, flip: true }), someone("elder_red", 128, { size: 114 }), someone("david", 214, { size: 104 })] },
    { from: 14, words: "King Saul is troubled. David plays his harp, and Saul feels better.", seconds: 10, parts: [backdrop("stone_hall"), someone("saul_sad_on_throne", 256, { flip: true, size: 118, at: { "0-55": [0, 0, 1], "70-100": [0, 0, 0] } }), someone("saul_talking", 256, { flip: true, size: 118, at: shows(55, 70) }), someone("david", 112, { size: 106 })] },
  ]);

// Solomon asks God, in a dream, for a heart that knows right from wrong (3:5-9), and wakes (3:15).
const solomon = (chapter) =>
  storybook(chapter, "solomon", "Young King Solomon dreams at night. He asks God for wisdom to care for the people well. God is pleased.", [
    { from: 1, words: "God speaks to King Solomon in a dream, and Solomon asks for wisdom.", seconds: 12, parts: [backdrop("palace_night"), paint(beam(200, 190), { at: shows(20, 60) }), put("solomon_asleep", 196, 200, 185, { loop: "breathe" }), put("lamp_on_table", 318, 188, 62)] },
    { from: 15, words: "Solomon wakes up. God has made him very wise.", seconds: 10, parts: [backdrop("stone_hall"), someone("solomon", 190, { size: 122 }), someone("man_green", 296, { flip: true, size: 98 }), put("scroll_on_reading_stand", 118, 194, 64)] },
  ]);

// Elijah repairs the Lord's altar and pours on water; fire falls from heaven (18:30-39).
const elijah = (chapter) =>
  storybook(chapter, "elijah", "Elijah builds God's altar of stones and pours water all over it. He prays, and fire comes down from heaven. The people see that the Lord is God.", [
    { from: 1, words: "Elijah builds God’s altar again with stones, and water is poured all over it.", seconds: 9, parts: [backdrop("hill_country_olive_fig_trees"), paint(altar(226, 186, 1.25)), put("water_pitcher", 292, 194, 44), put("water_pitcher", 322, 190, 40), someone("elijah_staff_serious", 116, { size: 114 })] },
    { from: 36, words: "Elijah prays, and fire comes down from heaven. The people see that the Lord is God.", seconds: 14, parts: [
      backdrop("hills_dusk"), paint(beam(206, 90, "#ffd98a"), { at: shows(18, 30) }), paint(altar(206, 178, 1.25)),
      paint(flames(206, 130, 1.25), { loop: "flicker", at: { "0-18": [0, -190, 0], "34-100": [0, 0, 1] } }), someone("elijah_prayer", 100, { size: 110 }),
      someone("man_green", 296, { size: 90, flip: true }), someone("man_blue", 329, { size: 86, flip: true, y: 180 }),
    ] },
  ]);

// Jonah sails the other way; a storm (1:3-4). A great fish swallows him, and he prays (1:17-2:1). On
// dry land (2:10) he goes to Nineveh, and the people turn from doing wrong (3:3-10).
const jonah = (chapter) =>
  storybook(chapter, "jonah", "Jonah runs away from God on a ship, and a storm comes. A great fish swallows him, and inside it he prays. God brings him back to land, and Jonah tells the city of Nineveh to turn back to God. They listen.", [
    { from: { "JON.1": 1 }, words: "God tells Jonah to go to the big city of Nineveh. The people there are doing wrong.", seconds: 9, parts: [backdrop("hills_dusk"), paint(beam(180, 170)), someone("jonah", 180, { size: 118 })] },
    { from: { "JON.1": 3 }, words: "But Jonah runs away from God. He finds a ship that is going the other way, and he gets on it.", seconds: 10, parts: [
      backdrop("calm_sea"), paint(sail(184, 140, 0.9)), put("jonah_worried", 146, 158, 88, { ...air, loop: "breathe" }), put("man_blue", 220, 158, 84, { ...air, flip: true, loop: "breathe" }), paint(ship(), { loop: "float" }), paint(waves("calm_waves", 162), { loop: "drift", wait: 8 }),
    ] },
    { from: { "JON.1": 4 }, words: "God sends a great storm. The sailors are afraid, and Jonah knows it is because he ran away.", seconds: STORM_SECONDS, parts: jonahAndSailors() },
    { from: { "JON.1": 5 }, words: "The sailors throw their jars and baskets into the sea, to make the ship lighter. And where is Jonah? He is fast asleep down below!", seconds: CARGO_SECONDS, parts: cargo() },
    { from: { "JON.1": 9 }, words: "Jonah says he worships the LORD, “who made the sea and the dry land.” Throw me in, he says, and the sea will grow calm.", seconds: STORM_SECONDS, parts: jonahAndSailors() },
    { from: { "JON.1": 13 }, words: "The sailors do not want to do that. They row as hard as they can! But the storm only gets worse.", seconds: STORM_SECONDS, parts: rowing() },
    { from: { "JON.1": 15 }, words: "So they pick Jonah up and throw him into the sea. And the wild sea grows calm!", seconds: OVERBOARD_SECONDS, parts: jonahOverboard() },
    { from: { "JON.1": 16 }, words: "The sailors see how great the LORD is, and they make promises to Him.", seconds: 9, parts: [
      backdrop("calm_sea"), paint(beam(184, 170)), paint(sail(184, 140, 0.9)), put("man_blue", 140, 158, 84, { ...air, loop: "breathe" }), put("man_green", 224, 158, 84, { ...air, flip: true, loop: "breathe" }), paint(ship(), { loop: "float" }), paint(waves("calm_waves", 162), { loop: "drift", wait: 8 }),
    ] },
    { from: { "JON.1": 17 }, words: "The LORD sends a great fish, and it swallows Jonah.", seconds: 9, parts: [backdrop("jonah_great_fish")] },
    { from: { "JON.2": 1 }, words: "Inside the fish, Jonah prays to God. He is there for three days and three nights.", seconds: 10, parts: [backdrop("jonah_prays_in_fish")] },
    { from: { "JON.2": 10 }, words: "God speaks to the fish, and it brings Jonah back to dry land.", seconds: 9, parts: [backdrop("jonah_on_shore")] },
    { from: { "JON.3": 1 }, words: "God sends Jonah again, and this time he goes. He warns the people of Nineveh.", seconds: 10, parts: [backdrop("jonah_nineveh_warning")] },
    { from: { "JON.3": 5 }, words: "The people of Nineveh believe God. Even the king takes off his robe and sits in ashes. They turn away from doing wrong, and God forgives them.", seconds: 12, parts: [backdrop("nineveh_repentance")] },
    { from: { "JON.4": 1 }, words: "Jonah is angry that God was kind to Nineveh. He goes outside the city and sits down to watch it.", seconds: 10, parts: [
      backdrop("wilderness_desert_road"), put("jonah_worried", 130, 190, 136, { loop: "breathe" }), put("stones", 318, 194, 88),
    ] },
    { from: { "JON.4": 6 }, words: "God grows a leafy plant to give Jonah shade. The next day it dries up, and Jonah is upset. God teaches him to care about all the people of Nineveh.", seconds: 13, parts: [
      backdrop("wilderness_desert_road"), paint(`<rect width="360" height="200" fill="#e8923a" opacity=".12"/>`), put("jonah_relieved", 170, 194, 104, { loop: "breathe" }), paint(LEAFY_PLANT, { loop: "sway" }),
    ] },
  ]);
// The leafy plant that shades Jonah (4:6)
const LEAFY_PLANT = shaded(["#a3bd63", "#56803a"], (light) => shaded(["#8aa94f", "#456c30"], (dark) => `<path d="M262 196 C 272 150, 262 110, 246 76 C 226 46, 190 40, 152 50" fill="none" stroke="#5b3a1e" stroke-width="11" stroke-linecap="round"/><path d="M262 196 C 272 150, 262 110, 246 76 C 226 46, 190 40, 152 50" fill="none" stroke="#6f8f3c" stroke-width="7" stroke-linecap="round"/>${
  [[265, 160, 0.7, 15], [264, 136, 0.75, 195], [259, 108, 0.9, 10], [244, 72, 0.95, 20], [247, 76, 0.9, -45], [226, 56, 0.95, -80], [222, 54, 0.8, 95], [194, 48, 1, -110], [196, 50, 0.8, 80], [168, 48, 0.95, -100], [158, 50, 0.9, 160], [156, 50, 0.95, -150]]
    .map(([x, y, size, turn], i) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})"><path d="M0 0 C 4 -22, 22 -28, 34 -20 C 48 -18, 54 -6, 58 0 C 54 6, 48 18, 34 20 C 22 28, 4 22, 0 0 Z" fill="${i % 2 ? dark : light}" stroke="#3f4d22" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 0 H46 M18 0 L 32 -13 M18 0 L 32 13" fill="none" stroke="#dbe3a4" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round"/></g>`).join("")
}`, { x2: 1 }), { x2: 1 });


// Daniel prays at his window three times a day (6:10). He is put in the lions' den (6:16). The lions
// are fierce, and creep toward him; then God shuts their mouths, and they come no closer (6:22). At
// first light the king runs to the den, and Daniel is safe (6:19-23).
// A lion that snarls until the angel shuts its mouth
const calmed = (x, y, size, wait, flip) => [
  put("lion_fierce", x, y, size, { flip, loop: "breathe", wait, at: { "0-45": [0, 0, 1], "55-100": [0, 0, 0] } }),
  put("lion_calm", x, y, size, { flip, loop: "breathe", wait, at: shows(45, 55) }),
];
const LIONS_DEN = [
  { from: 1, words: "King Darius trusts Daniel and plans to put him in charge of the whole kingdom.", seconds: 6, parts: [
    backdrop("palace_throne"), someone("darius_talking", 116, { size: 142, loop: "breathe" }), someone("daniel_standing", 246, { size: 126, flip: true }),
  ] },
  { from: 4, words: "Other leaders want Daniel in trouble. They get the king to sign a law: pray only to the king, or go to the lions.", seconds: 7, parts: [
    backdrop("palace_windows"), someone("darius_talking", 74, { size: 138 }), put("scroll_on_reading_stand", 146, 190, 74, { at: shows(25, 55) }),
    someone("man_green", 212, { size: 112, flip: true }), someone("elder_red", 270, { size: 116, flip: true, wait: 2 }), someone("man_blue", 322, { size: 110, flip: true, wait: 4 }),
  ] },
  { from: 10, words: "Daniel still prays to God by his open windows, three times a day, just as before. The men find him there.", seconds: 8, parts: [
    backdrop("upper_room_windows"), put("daniel_kneeling_prayer", 100, 192, 134, { loop: "breathe" }),
    someone("man_green", 320, { size: 110, flip: true }), someone("elder_red", 272, { size: 114, flip: true, wait: 2 }),
  ] },
  { from: 12, words: "The men tell the king. He is very upset, and tries until sundown to save Daniel. But the law cannot be changed.", seconds: 7, parts: [
    backdrop("palace_throne"), paint(`<rect width="360" height="200" fill="#8a3f2a" opacity=".24"/>`), someone("darius_worried", 92, { size: 146, loop: "breathe" }),
    someone("man_green", 222, { size: 112, flip: true }), someone("elder_red", 278, { size: 116, flip: true, wait: 2 }), someone("man_blue", 322, { size: 110, flip: true, wait: 4 }),
  ] },
  { from: 16, words: "The king has to obey his own law. “May your God, whom you serve continually, deliver you!” he tells Daniel.", seconds: 9, parts: [
    backdrop("palace_throne"), paint(shadow(0.3), { at: shows(10, 90) }), someone("darius_worried", 124, { size: 142 }), someone("daniel_troubled", 238, { size: 124, flip: true }),
  ] },
  { from: 16, words: "Daniel is thrown into the lions’ den, and a stone covers the opening.", seconds: DEN_SECONDS, parts: daniel() },
  { from: 18, words: "The king will not eat, and he cannot sleep all night.", seconds: 8, parts: [
    backdrop("palace_night"), put("lamp_on_table", 306, 192, 66), someone("darius_worried", 190, { size: 148, loop: "breathe" }),
  ] },
  { from: 19, words: "At first light the king hurries to the den. He calls out sadly to ask if God has kept Daniel safe.", seconds: 7, parts: [
    backdrop("desert_road_dawn"), paint(shadow(0.45), { at: leaves(5, 80) }), someone("darius_worried", 150, { size: 140 }), put("stones", 288, 194, 118), put("stones", 334, 182, 84, { flip: true }),
  ] },
  { from: 21, words: "Daniel is alive! He tells the king that God sent His angel and shut the lions’ mouths.", seconds: 9, parts: [
    backdrop("lions_den_covered"), ...calmed(84, 148, 84, 3), ...calmed(296, 146, 82, 1, true),
    put("angel_standing", 232, 176, 126, { ...air, flip: true, loop: "breathe", at: shows(10, 45) }), someone("daniel_joyful", 150, { size: 118 }),
    ...calmed(56, 201, 108, 5), ...calmed(306, 201, 106, 2, true),
  ] },
  { from: 23, words: "The king is overjoyed! Daniel is lifted out of the den without a scratch, because he trusted in God.", seconds: 8, parts: [
    backdrop("desert_road_dawn"), put("stones", 326, 190, 104), someone("darius_joyful", 112, { size: 142, loop: "breathe" }), someone("daniel_relief", 226, { size: 128, flip: true, at: shows(0, 35) }),
  ] },
  { from: 25, words: "King Darius writes to everyone that Daniel’s God is the living God, who saves.", seconds: 7, parts: [
    backdrop("palace_windows"), someone("darius_talking", 92, { size: 142 }), put("scroll_on_reading_stand", 164, 190, 74), someone("daniel_standing", 232, { size: 126 }), someone("man_blue", 316, { size: 110, flip: true }),
  ] },
];
const lions = (chapter) =>
  storybook(chapter, "den", "Daniel prays to God, and the king’s law sends him to the lions. God keeps him safe all night.", LIONS_DEN);

// Eve listens to the serpent and they eat what God had told them not to (3:1-6). They hide among
// the trees, and God calls to them (3:8-9).
// The serpent's tongue flicks in and out now and then.
const tongue = `<path class="pb-tongue" d="M253.6 32.4 l -1.6 3.6 l -2 1.4 m 2 -1.4 l .4 2.4" fill="none" stroke="#b3262a" stroke-width=".9" stroke-linecap="round"/>`;
const fall = (chapter) =>
  storybook(chapter, "hiding", "In the garden, a serpent tricks Eve, and she and Adam eat the fruit God told them not to eat. They cover themselves with fig leaves, and they hide. God comes and calls to them. He makes them clothes, and they have to leave the garden.", [
    { from: 1, words: "The serpent is trickier than all the other animals. “Did God really say, ‘You must not eat from any tree in the garden?’” he asks the woman.", seconds: 11, parts: [
      backdrop("garden_eden_four_rivers"), put("fruit_tree", 262, 186, 166, { loop: "sway" }), put("serpent", 246, 200, 66, { loop: "sway", wait: 1 }), someone("eve_bare", 118, { size: 114 }), put("tree_grove", 118, 212, 112, air),
    ] },
    { from: 2, words: "“We may eat the fruit of the trees of the garden,” she says. But God has told them not to eat from the tree in the middle, or they will die.", seconds: 11, parts: [
      backdrop("garden_eden_four_rivers"), put("serpent", 292, 196, 82, { loop: "sway" }), someone("eve_bare", 126, { size: 120 }), put("tree_grove", 126, 212, 112, air), put("wildflowers", 206, 200, 54, { loop: "sway" }),
    ] },
    { from: 4, words: "“You will not surely die,” the serpent says. That is a lie! He tells her that the fruit will make her like God.", seconds: 10, parts: [backdrop("eden_serpent"), paint(tongue)] },
    { from: 6, words: "The fruit looks so good. Eve takes some and eats it. She gives some to Adam, and he eats it too.", seconds: 10, parts: [
      backdrop("garden_eden_four_rivers"), put("fruit_tree", 60, 184, 158, { loop: "sway" }), someone("eve_with_fruit", 158, { size: 116 }), someone("adam_bare", 262, { size: 118, flip: true }), put("tree_grove", 158, 225, 112, air), put("tree_grove", 262, 212, 112, air),
    ] },
    { from: 7, words: "Right away, everything feels different. They see that they have no clothes on, so they sew fig leaves together to cover themselves.", seconds: 11, parts: [backdrop("eden_after_fall", { hush: true })] },
    { from: 8, words: "Then they hear God in the garden. They are afraid, and they hide among the trees.", seconds: 13, parts: [
      backdrop("hills_dusk"), put("tree_grove", 60, 176, 130, { loop: "sway" }), put("tree_grove", 316, 172, 120, { loop: "sway", wait: 2 }), paint(beam(60, 120), { at: shows(30, 60) }),
      someone("adam_sad", 164, { ...air, size: 100 }), someone("eve_empty_hands_sad", 226, { ...air, size: 98 }), put("tree_grove", 196, 206, 92, air), put("grass", 130, 202, 74, { ...air, loop: "sway" }), put("grass", 264, 202, 74, { ...air, loop: "sway", wait: 2 }),
    ] },
    { from: 9, words: "“Where are you?” God calls. Adam says that he was afraid, so he hid.", seconds: 11, parts: [
      backdrop("hills_dusk"), put("tree_grove", 60, 176, 130, { loop: "sway" }), put("tree_grove", 316, 172, 120, { loop: "sway", wait: 2 }), paint(beam(180, 170)), someone("adam_sad", 150, { size: 116 }), someone("eve_empty_hands_sad", 226, { size: 112 }), put("grass", 270, 202, 66, { ...air, loop: "sway" }),
    ] },
    { from: 11, words: "God asks if they ate from the tree. Adam says Eve gave him the fruit. Eve says, “The serpent deceived me.”", seconds: 11, parts: [
      backdrop("hills_dusk"), paint(beam(140, 170)), someone("adam_sad", 96, { size: 116 }), someone("eve_empty_hands_sad", 176, { size: 112 }), put("serpent", 292, 198, 70, { loop: "sway" }),
    ] },
    { from: 14, words: "God tells the serpent that it will crawl in the dust from now on. One day, a child from the woman’s family will crush its head.", seconds: 11, parts: [
      backdrop("desert_dusk"), paint(beam(180, 150)), put("serpent", 180, 198, 92, { loop: "sway" }), put("stones_bare", 62, 200, 70), put("grass", 300, 202, 66, { loop: "sway" }),
    ] },
    { from: 17, words: "Now life will be harder, God tells them. Thorns will grow, and Adam will have to work hard for their food.", seconds: 10, parts: [
      backdrop("desert_road_dawn"), someone("adam_sad", 142, { size: 116 }), someone("eve_empty_hands_sad", 214, { size: 112 }), put("grass", 62, 200, 78, { loop: "sway" }), put("grass", 292, 200, 82, { loop: "sway", wait: 2 }), put("stones_bare", 330, 202, 62),
    ] },
    { from: 21, words: "But God still takes care of them. He makes warm clothes of animal skin for Adam and Eve, and He dresses them.", seconds: 11, parts: [
      backdrop("green_pasture"), paint(beam(180, 190)), someone("adam_skins", 142, { size: 120 }), someone("eve_skins", 220, { size: 116 }),
    ] },
    { from: 23, words: "Then Adam and Eve have to leave the beautiful garden. God sends them out to work the ground.", seconds: SWORD_SECONDS, parts: theyLeave() },
    { from: 24, words: "God puts angels called cherubim by the garden, with a sword of fire that turns every way. They guard the way to the tree of life.", seconds: SWORD_SECONDS, parts: guardedGarden() },
  ]);

// Noah builds an altar (8:20), and God's bow in the cloud is the sign of His promise (9:12-16).
const rainbow = (chapter) =>
  storybook(chapter, "bow", "Noah and his family stand on dry ground, and God blesses them. God puts a rainbow in the clouds, the sign of His promise never to flood the whole earth again.", [
    { from: 1, words: "Noah and his family are safe on dry ground, and God blesses them.", seconds: 9, parts: [
      backdrop("green_pasture"),
      paint(altar(180, 180, 0.8)), paint(flames(180, 142, 0.5), { loop: "flicker" }), someone("noah_praying", 104, { size: 104 }), someone("man_green", 250, { flip: true, size: 98 }), someone("old_woman_standing", 40, { size: 92 }), someone("young_woman_standing_plum", 322, { size: 92, flip: true }),
    ] },
    { from: 8, words: "God makes a promise to Noah, to his family, and to every living creature. “Never again will there be a flood to destroy the earth.”", seconds: 11, parts: [
      backdrop("green_pasture"), paint(beam(180, 190)), put("camel", 42, 180, 84, { loop: "breathe" }), someone("noah_relieved_joy", 128, { size: 114 }), someone("old_woman_standing", 192, { size: 100 }), someone("youth_rust", 244, { size: 94, flip: true }), put("lamb", 292, 196, 48, { ...HOPS }), put("fox", 330, 194, 52, { flip: true, loop: "breathe" }),
    ] },
    { from: 12, words: "God puts a rainbow in the clouds. It is the sign of His promise never to flood the whole earth again.", seconds: 12, parts: [backdrop("noah_rainbow")] },
    { from: 20, words: "After the flood, Noah becomes a farmer. He plants a vineyard, and big bunches of grapes grow there.", seconds: 10, parts: [
      backdrop("hill_country_olive_fig_trees"), ...[196, 252, 308].map((x, i) => put("grapevine", x, 190 - (i % 2) * 8, 78, { loop: "sway", wait: i * 1.7 })), someone("noah_relieved_joy", 98, { size: 116 }),
    ] },
    { from: 21, words: "One day Noah drinks too much of the wine. He falls asleep in his tent, and he is not covered up.", seconds: 10, parts: [
      backdrop("hills_dusk"), paint(tent(180, 176, 1.25)), put("grapevine", 60, 190, 66, { loop: "sway" }),
    ] },
    { from: 22, words: "Noah’s son Ham sees him there. Ham goes out and tells his two brothers, Shem and Japheth.", seconds: 10, parts: [
      backdrop("hills_dusk"), paint(tent(302, 174, 1)), someone("youth_rust", 214, { size: 100, flip: true }), someone("man_green_sad", 74, { size: 112 }), someone("man_blue_sad", 136, { size: 110 }),
    ] },
    { from: 23, words: "Shem and Japheth lay a big cloak across their shoulders. They walk into the tent backward, so that they will not look.", seconds: BACKWARD_SECONDS, parts: walkingBackward() },
    { from: 23, words: "They cover their father, and they keep their faces turned away. That is how they show him respect.", seconds: 11, parts: [backdrop("noah_tent")] },
    { from: 24, words: "When Noah wakes up, he learns what happened. He is upset about what Ham did. He asks God to bless Shem and Japheth.", seconds: 11, parts: [
      backdrop("desert_road_dawn"), paint(tent(52, 172, 0.9)), someone("noah_worried_storm", 142, { size: 116 }), someone("man_green", 236, { size: 110, flip: true }), someone("man_blue", 298, { size: 108, flip: true }),
    ] },
    { from: 28, words: "Noah lives for a long, long time after the flood. He is 950 years old when he dies.", seconds: 10, parts: [
      backdrop("hills_dusk"), put("olive_tree", 306, 168, 120, { loop: "sway" }), someone("noah_praying", 168, { size: 118 }),
    ] },
  ]);

// They build a tower to make a name for themselves; God mixes up their language, and they scatter
// (11:4-9).
const babel = (chapter) =>
  storybook(chapter, "babel", "People build a tall tower to make themselves famous. God mixes up their language, and they cannot understand one another. They stop building and go off in every direction.", [
    { from: 1, words: "People build a tall tower to make themselves famous.", seconds: 9, parts: [backdrop("wilderness_desert_road"), paint(tower(190, 170, 4)), someone("man_green", 62, { size: 98 }), someone("joshua", 306, { size: 98, flip: true }), put("stones", 122, 196, 40)] },
    { from: 5, words: "God mixes up their language. They cannot understand one another, and they scatter in every direction.", seconds: 12, parts: [
      backdrop("desert_dusk"), paint(tower(190, 170, 5)),
      ...[["man_green_sad", 60, false], ["youth_rust_sad", 116, false], ["joshua_sad", 252, true], ["young_woman_worried_rust", 312, true]].map(([n, x, flip]) => someone(n, x, { flip: !flip, size: 92 })),
      ...[[92, "△ ○"], [168, "□ ~"], [246, "◇ +"], [306, "∩ ∴"]].map(([x, t], i) => paint(`<path d="M${x - 24} 46 q 0 -16 24 -16 t 24 16 t -24 16 q -4 0 -8 -1 l -8 10 l 1 -13 q -9 -4 -9 -12" fill="#fff" stroke="#5b3a1e" stroke-width="1.8"/><text x="${x}" y="52" font-size="17" text-anchor="middle" fill="#5b3a1e">${t}</text>`, { at: { "0-6": [0, 0, 0], [`${12 + i * 4}-34`]: [0, 0, 1], "42-100": [0, 0, 0] } })),
    ] },
  ], 0);

// Pharaoh dreams of seven fat cows and seven thin ones (41:1-4). Joseph says the answer comes from
// God (41:16, 25-36), and he is put in charge and stores up grain (41:41-49).
const herd = (name, y, wait) => [0, 1, 2, 3, 4, 5, 6].map((i) => put(name, 172 + (i % 4) * 46 + (i > 3 ? 22 : 0), y + (i > 3 ? 26 : 0), 40, { ...air, loop: "breathe", wait: wait + i * 0.7 }));
const dreams = (chapter) =>
  storybook(chapter, "cows", "Pharaoh dreams of seven fat cows and seven thin cows, and he is troubled. Joseph tells him the meaning, which comes from God. Pharaoh puts Joseph in charge, and he stores up grain so people will have food.", [
    { from: 1, words: "Pharaoh dreams of seven fat cows and seven thin cows, and he is troubled.", seconds: 12, parts: [
      backdrop("egypt_hall"), paint(`<rect width="360" height="200" fill="#1d2450" opacity=".5"/>`), someone("pharaoh_troubled", 74, { size: 116 }), paint(`<path d="M150 92 C 118 60, 160 14, 206 26 C 230 4, 296 6, 312 26 C 356 28, 368 86, 336 104 C 344 150, 280 164, 244 146 C 200 164, 144 146, 150 92 Z" fill="#dff0f4" stroke="#fff" stroke-width="3"/><circle cx="126" cy="104" r="7" fill="#dff0f4"/><circle cx="112" cy="112" r="4" fill="#dff0f4"/>`),
      ...herd("cow", 70, 0), ...herd("cow_thin", 118, 1).map((cow) => ({ ...cow, at: shows(38, 55) })),
    ] },
    { from: 14, words: "Joseph tells him the meaning, which comes from God.", seconds: 10, parts: [backdrop("joseph_interprets_pharaoh_dreams")] },
    { from: 39, words: "Pharaoh puts Joseph in charge, and he stores up grain so people will have food.", seconds: 11, parts: [backdrop("joseph_governs_egypt_grain")] },
  ]);

// Joseph weeps and tells his brothers who he is; they are afraid. He forgives them (45:1-15; 50:15-21).
const forgive = (chapter) =>
  storybook(chapter, "forgive", "Joseph's brothers are afraid when they learn who he is. Joseph cries. He tells them not to be afraid, for God used it all to save lives, and he hugs them. Their father Jacob hears that Joseph is alive.", [
    { from: 1, words: "Joseph cries and tells his brothers who he is. They are afraid, but he tells them God sent him ahead to save lives, and he hugs them.", seconds: 12, parts: [backdrop("joseph_reveals_himself")] },
    { from: 25, words: "The brothers tell Jacob that Joseph is alive! He cannot believe it, until he sees the wagons Joseph sent.", seconds: 11, parts: [backdrop("jacob_learns_joseph_alive")] },
  ]);

// Moses and Aaron ask Pharaoh to let the people go, and he will not (5:1-2). Trouble after trouble
// comes to Egypt; locusts are one of them (10:12-15).
const pharaoh = (chapter) =>
  storybook(chapter, "letgo", "Moses and Aaron ask Pharaoh to let God's people go. Pharaoh says no, again and again. God sends one trouble after another to Egypt, and still Pharaoh will not listen.", [
    { from: { "EXO.5": 1 }, words: "Moses and Aaron ask Pharaoh to let God’s people go. Pharaoh says no.", seconds: 10, parts: [backdrop("egypt_hall"), someone("moses_staff_solemn", 128, { size: 112 }), someone("man_green", 58, { size: 104 }), someone("pharaoh_angry", 272, { mood: "blush", size: 120 })] },
    { from: { "EXO.5": 6 }, words: "Now Pharaoh makes God’s people work even harder. They are tired and sad, and Moses prays.", seconds: 10, parts: [backdrop("wilderness_desert_road"), put("stones", 318, 186, 90), someone("moses_kneeling_prayer", 92, { size: 108 }), someone("man_blue_sad", 206, { size: 98, flip: true }), someone("youth_rust_sad", 262, { mood: "cry", size: 92, flip: true })] },
    { from: { "EXO.6": 1 }, words: "God tells Moses that He has heard His people crying. He will bring them out of Egypt.", seconds: 10, parts: [backdrop("desert_road_dawn"), paint(beam(180, 170), { at: shows(10, 40) }), someone("moses_kneeling_prayer", 180, { size: 114 })] },
    { from: { "EXO.6": 9 }, words: "Moses tells the people, but they are too sad and tired to listen.", seconds: 9, parts: [backdrop("wilderness_desert_road"), someone("moses_staff_solemn", 98, { size: 114 }), someone("man_blue_sad", 214, { size: 98, flip: true }), someone("young_woman_crying_rust", 272, { mood: "cry", size: 98, flip: true }), someone("youth_rust_sad", 324, { size: 92, flip: true })] },
    { from: { "EXO.7": 1 }, words: "Aaron throws down his staff, and it becomes a snake. Pharaoh still will not listen.", seconds: 10, parts: [backdrop("egypt_hall"), someone("moses_staff_solemn", 48, { size: 112 }), someone("man_green", 112, { size: 104 }), put("serpent", 188, 194, 66, { loop: "breathe" }), someone("pharaoh_angry", 286, { mood: "blush", size: 120 })] },
    { from: { "EXO.7": 14 }, words: "The river turns to blood, and no one can drink from it. Pharaoh will not let the people go.", seconds: 11, parts: [backdrop("nile_turned_red")] },
    { from: { "EXO.8": 1 }, words: "Frogs come up from the river. They are in the houses, the beds and the bowls!", seconds: 11, parts: [backdrop("frogs")] },
    { from: { "EXO.8": 16 }, words: "The dust turns into tiny gnats, all over the people and the animals.", seconds: 11, parts: [backdrop("gnats")] },
    { from: { "EXO.8": 20 }, words: "Thick swarms of flies fill the houses of Egypt. There are none where God’s people live.", seconds: 11, parts: [backdrop("flies")] },
    { from: { "EXO.9": 1 }, words: "The animals of Egypt get sick and die. The animals of God’s people are well.", seconds: 11, parts: [backdrop("livestock_disease")] },
    { from: { "EXO.9": 8 }, words: "Painful sores break out on the people of Egypt. Still Pharaoh will not listen.", seconds: 11, parts: [backdrop("boils")] },
    { from: { "EXO.9": 13 }, words: "Terrible hail falls on Egypt, with thunder and lightning. The plants in the fields are ruined.", seconds: 11, parts: [backdrop("hail")] },
    { from: { "EXO.10": 1 }, words: "Locusts cover the land and eat every green plant the hail left.", seconds: 11, parts: [backdrop("locusts")] },
    { from: { "EXO.10": 21 }, words: "It is dark in Egypt for three days. But there is light where God’s people live.", seconds: 11, parts: [backdrop("darkness")] },
    { from: { "EXO.11": 1 }, words: "God tells Moses there will be one more trouble, the saddest of all. Then Pharaoh will let the people go.", seconds: 10, parts: [backdrop("desert_dusk"), someone("moses_kneeling_prayer", 180, { size: 114 })] },
    { from: { "EXO.11": 4 }, words: "Moses warns Pharaoh, but Pharaoh will not listen.", seconds: 9, parts: [backdrop("egypt_hall"), someone("moses_staff_raised", 104, { size: 114 }), someone("pharaoh_angry", 266, { mood: "blush", size: 120 })] },
  ]);

// The doorframes are marked (12:22-23), and families eat the first Passover, ready to leave (12:8-11).
const passover = (chapter) =>
  storybook(chapter, "passover", "It is night in Egypt. God's people have marked their doorframes, and God passes over their homes. Inside, a family eats together, dressed and ready for a long trip.", [
    { from: 1, words: "God’s people mark their doorframes, so God will pass over their homes.", seconds: 9, parts: [backdrop("passover_doorway")] },
    { from: 8, words: "Each family eats together, dressed and ready for a long trip.", seconds: 12, parts: [backdrop("home_night"), someone("elder_red", 60, { ...air, size: 108 }), someone("girl_standing", 124, { ...air, size: 80 }), someone("man_green", 270, { ...air, size: 108, flip: true }), someone("youth_rust", 212, { ...air, size: 86, flip: true }), paint(table(170, 198, 250)), someone("young_woman_standing_plum", 316, { size: 104, flip: true })] },
    { from: 29, words: "In every home of Egypt someone has died, and there is loud crying. God’s people are safe. Pharaoh tells them to go.", seconds: 11, parts: [backdrop("passover_mourning", { hush: true })], gentle: [backdrop("passover_doorway", { hush: true })] },
  ]);

// Jacob, his father's blessing, and Esau's tears (Genesis 27:18-29, 30-38).
const blessing = (chapter) =>
  storybook(chapter, "blessing", "Isaac is old and cannot see. Jacob pretends to be his brother Esau, and he gets the blessing. Then Esau comes and cries.", [
    { from: 18, words: "Isaac is old and cannot see. Jacob wears goat skins so he will feel like his brother Esau, and Isaac gives him the blessing.", seconds: 12, parts: [backdrop("jacob_receives_isaac_blessing")] },
    { from: 30, words: "Esau comes home and finds out what Jacob did. He cries out loud.", seconds: 10, parts: [backdrop("esau_discovers_blessing", { hush: true })] },
  ]);

// Jacob meets Rachel, is tricked by Laban, and marries her too (Genesis 29:9-30).
const rachel = (chapter) =>
  storybook(chapter, "rachel", "Jacob meets Rachel at a well. He works seven years to marry her, but her father gives him Leah instead. Then he marries Rachel too, and works seven more years.", [
    { from: 1, words: "Jacob comes to a well. He rolls away the stone and gives water to Rachel’s sheep.", seconds: 10, parts: [backdrop("jacob_meets_rachel")] },
    { from: 21, words: "Jacob has worked seven years to marry Rachel. But her father Laban tricks him and gives him her sister Leah.", seconds: 11, parts: [backdrop("jacob_leah_wedding")] },
    { from: 28, words: "Then Jacob marries Rachel too, and he works seven more years for Laban.", seconds: 10, parts: [backdrop("jacob_rachel_wedding")] },
  ]);

// The people grumble, hungry in the desert (16:2-3). In the morning bread from God lies on the
// ground, thin as frost, and each one gathers enough (16:13-18).
const manna = (chapter) =>
  storybook(chapter, "manna", "God's people are hungry in the desert. In the evening God sends quail, small birds to eat. In the morning small white flakes cover the ground. It is bread from God, and everyone gathers enough to eat.", [
    { from: 1, words: "God’s people are hungry in the desert, and they grumble.", seconds: 8, parts: [backdrop("desert_dusk"), paint(tent(308, 168, 0.95)), someone("man_green_sad", 74, { size: 104 }), someone("moses_staff_solemn", 238, { flip: true, size: 108 }), someone("youth_rust_sad", 130, { size: 90 }), someone("young_woman_worried_rust", 182, { size: 102 })] },
    { from: 13, words: "That evening God sends quail, and the birds cover the camp.", seconds: 10, parts: [backdrop("quail_evening")] },
    { from: 14, words: "In the morning, small white flakes cover the ground. It is bread from God, and everyone gathers enough to eat.", seconds: 12, parts: [backdrop("manna_morning")] },
  ]);

// Thunder and cloud on Mount Sinai (19:16-20); Moses comes down with the two tablets (34:29).
const tablets = () =>
  pictureBook("tablets", "Thunder and thick clouds cover Mount Sinai, and the people tremble. God gives Moses the Ten Commandments on two stone tablets, and Moses carries them down to the people.", [
    { seconds: 11, parts: [
      backdrop("desert_night"), put("mount_sinai", 190, 176, 168, { ...air, wide: true }), paint(beam(190, 90), { at: shows(25, 50) }), someone("moses_kneeling_prayer", 190, { ...air, y: 74, size: 46, at: shows(30, 48) }),
      paint(rain, { loop: "rain" }), someone("man_green_sad", 60, { size: 88 }), someone("youth_rust_sad", 112, { size: 78 }), someone("young_woman_worried_rust", 316, { size: 90, flip: true }),
    ] },
    { seconds: 12, parts: [backdrop("desert_road_dawn"), put("mount_sinai", 256, 158, 140, { ...air, wide: true }), paint(beam(180, 130)), someone("moses_reading_tablets", 180, { size: 120 }), someone("man_green", 62, { size: 98 }), someone("joshua", 300, { flip: true, size: 100 }), someone("young_woman_standing_plum", 112, { size: 78 })] },
  ]);

// Three hundred men with horns, jars and torches; the jars break, they shout, and the army flees
// (7:16-22).
const gideon = (chapter) =>
  storybook(chapter, "gideon", "At night Gideon and his few men stand around a big camp, each with a jar that hides a torch. They break the jars, the lights blaze, they shout, and the enemy army runs away.", [
    { from: 1, words: "Gideon has only a few men. At night they stand around the big camp with torches hidden in jars.", seconds: 9, parts: [backdrop("hills_night"), paint(starlight(), { loop: "twinkle" }), ...[60, 130, 200, 270, 330].map((x, i) => paint(tent(x, 138 + (i % 2) * 6, 0.42))), ...[["joshua", 180], ["man_green", 104], ["youth_rust", 256]].flatMap(([n, x]) => [someone(n, x, { size: 98 }), put("water_pitcher", x + 34, 192, 32)])] },
    { from: 19, words: "They break the jars, the lights blaze, they shout, and the enemy army runs away.", seconds: 13, parts: [
      backdrop("hills_night"), ...[60, 130, 200, 270, 330].map((x, i) => paint(tent(x, 138 + (i % 2) * 6, 0.42))),
      ...[["joshua", 180], ["man_green", 104], ["youth_rust", 256], ["man_blue", 34], ["elisha", 316]].flatMap(([n, x], i) => [someone(n, x, { size: 98 }), put("water_pitcher", x + 34, 192, 32, { at: { "0-12": [0, 0, 1], "18-100": [0, 6, 0, 0.6, 50] } }), paint(`<path d="M${x + 34} 178 v-34" stroke="#6f4424" stroke-width="5" stroke-linecap="round"/>${flames(x + 34, 148, 0.42)}`, { loop: "flicker", wait: i * 0.2, at: shows(14, 20) })]),
    ] },
  ]);

// A chariot and horses of fire, and Elijah goes up in a whirlwind; Elisha picks up his cloak (2:11-13).
const elisha = (chapter) =>
  storybook(chapter, "whirlwind", "Elijah and Elisha walk together. A chariot and horses of fire appear, and Elijah goes up to heaven in a whirlwind. Elisha calls out to him, and then picks up his cloak.", [
    { from: 1, words: "Elijah and Elisha walk together.", seconds: 8, parts: [backdrop("wilderness_desert_road"), someone("elijah_staff_serious", 176, { size: 110 }), someone("elisha", 98, { size: 106 })] },
    { from: 11, words: "A chariot and horses of fire appear, and Elijah goes up to heaven in a whirlwind. Elisha is left with his cloak.", seconds: 14, parts: [
      backdrop("desert_dusk"), paint(beam(214, 210), { at: shows(4, 18) }),
      put("fiery_chariot_and_horses", 250, 140, 146, { ...air, at: shows(6, 20) }), put("elijah_awe", 150, 96, 76, { ...air, at: shows(24, 38) }),
      someone("elisha_startled", 92, { size: 108, at: leaves(70, 76) }), someone("elisha_mantle_grieving", 92, { mood: "cry", size: 112, at: shows(68, 76) }),
    ] },
  ]);

// A widow is about to lose her sons (4:1). She pours, and the oil fills every jar (4:3-7).
const oil = (chapter) =>
  storybook(chapter, "oil", "A widow may lose her two sons, for she cannot pay what she owes. Elisha tells her to borrow empty jars. She pours her little bit of oil, and it fills every jar.", [
    { from: 1, words: "A widow cannot pay what she owes, and she may lose her two sons.", seconds: 9, parts: [backdrop("flat_roof_home"), someone("elisha", 240, { flip: true, size: 110 }), someone("young_woman_crying_rust", 122, { mood: "cry", size: 110 }), someone("samuel_boy_sad", 36, { size: 74 }), someone("isaac_sad", 188, { size: 70, y: 180 })] },
    { from: 5, words: "She pours her little bit of oil, and it fills every jar.", seconds: 14, parts: [
      backdrop("home_room"), someone("young_woman_standing_rust", 92, { size: 110 }), someone("samuel_boy", 330, { size: 80, y: 172 }), someone("isaac", 196, { size: 78, y: 170 }),
      ...[160, 198, 236, 274, 312].flatMap((x, i) => [put("water_pitcher", x, 198, 48), paint(`<ellipse cx="${x - 4}" cy="153" rx="9" ry="3.2" fill="#f2c94c"/><path d="M${x - 4} 144 v-10 M${x - 13} 147 l-5 -7 M${x + 5} 147 l5 -7" stroke="#ffe680" stroke-width="2.4" stroke-linecap="round"/>`, { at: shows(12 + i * 13, 20 + i * 13) })]),
    ] },
  ]);

// Naaman goes away angry, his servants talk with him, and he dips seven times (5:9-14).
// The painted river again, over whoever stands in it, and rings on the water around them
const RIVER_WATER = `<image href="img/kids/place_nile_bank.webp" width="360" height="202.67" y="-1.33" style="clip-path: inset(51% 26% 34% 36%)"/>`;
const RIPPLES = `<g fill="none" stroke="#eaf7fb" stroke-linecap="round"><path d="M168 103 q 28 9 56 0" stroke-width="2" opacity=".9"/><path d="M156 105 q 40 15 80 0" stroke-width="1.6" opacity=".65"/><path d="M144 108 q 52 18 104 0" stroke-width="1.2" opacity=".4"/></g>`;
const naaman = () =>
  pictureBook("naaman", "Naaman is sick, and he is upset when Elisha sends word to wash in the Jordan River. His servants talk with him. He dips in the water seven times and is healed.", [
    { seconds: 9, parts: [backdrop("flat_roof_home"), put("horse", 40, 180, 90, { loop: "breathe" }), someone("joshua_sad", 196, { mood: "blush", size: 110, flip: true }), someone("youth_rust", 116, { size: 92 }), someone("man_blue", 286, { size: 88, flip: true, y: 180 })] },
    { seconds: 21, parts: [
      backdrop("nile_bank"),
      put("joshua_sad", 196, 130, 78, { ...air, at: leaves(62, 70) }), put("joshua", 196, 130, 78, { ...air, at: shows(62, 70) }), paint(RIVER_WATER), paint(RIPPLES),
      someone("youth_rust", 66, { size: 96 }), someone("man_blue", 306, { size: 100, flip: true }),
    ] },
  ]);

// The painted city wall with pieces of it broken down
const BROKEN_WALL = `<image href="img/kids/place_ancient_fortress_gate.webp" width="360" height="202.67" y="-1.33" style="clip-path: polygon(0 40%, 6% 38%, 9% 43%, 14% 41%, 17% 49%, 21% 47%, 24% 54%, 30% 53%, 33% 46%, 37% 44%, 41% 37%, 46% 35%, 49% 22%, 54% 20%, 58% 30%, 62% 33%, 66% 45%, 72% 47%, 77% 44%, 80% 34%, 84% 30%, 88% 21%, 92% 23%, 95% 38%, 100% 41%, 100% 60%, 0 60%)"/>`;

// Nehemiah looks at the broken wall by night (2:12-15), then everyone helps build it (2:17-18; 4:6).
const wall = (chapter) =>
  storybook(chapter, "rebuild", "Nehemiah rides around Jerusalem at night and looks over the broken wall. Then the people work side by side, and the wall goes up again.", [
    { from: { "NEH.2": 1 }, words: "Nehemiah rides around Jerusalem at night and looks over the broken wall.", seconds: 9, parts: [backdrop("hills_dusk"), paint(BROKEN_WALL + shadow(0.55)), paint(moon(300, 34)), put("stones", 136, 168, 56), put("stones", 262, 170, 60, { flip: true }), put("donkey_foal", 134, 196, 78, { loop: "breathe" }), someone("man_green_sad", 200, { size: 106 })] },
    { from: { "NEH.2": 17 }, words: "Nehemiah asks the people to help, and they start to build.", seconds: 14, parts: [
      backdrop("hill_country_olive_fig_trees"), paint(BROKEN_WALL),
      someone("man_green", 60, { y: 194, size: 100 }), someone("youth_rust", 128, { y: 196, size: 84 }), put("stones", 176, 197, 40), someone("man_blue", 232, { y: 194, size: 96, flip: true }), someone("young_woman_standing_plum", 312, { size: 96, flip: true }),
    ] },
  ]);

// The Book of the Law is found (22:8) and read to the king, who grieves (22:10-11). He reads it to
// all the people (23:2-3).
const josiah = (chapter) =>
  storybook(chapter, "josiah", "A lost scroll of God's Law is found in the temple. King Josiah hears it and tears his robe, because the people have not obeyed God. He reads it to everyone, and they promise to follow the Lord.", [
    { from: { "2KI.22": 1 }, words: "A lost scroll of God’s Law is found in the temple.", seconds: 8, parts: [backdrop("ancient_temple_interior"), someone("elder_red", 112, { size: 110 }), put("scroll_on_reading_stand", 184, 194, 72), paint(beam(184, 90)), someone("man_blue", 254, { flip: true, size: 108 })] },
    { from: { "2KI.22": 11 }, words: "King Josiah hears it and tears his robe, because the people have not obeyed God.", seconds: 9, parts: [backdrop("stone_hall"), someone("youth_rust", 112, { size: 98 }), someone("solomon_sad", 246, { mood: "cry", flip: true, size: 120 })] },
    { seconds: 11, parts: [town(), someone("solomon", 168, { y: 176, size: 118 }), put("scroll_on_reading_stand", 206, 192, 58), someone("elder_red", 60, { size: 98 }), someone("man_green", 300, { flip: true, size: 98 }), someone("young_woman_standing_gold", 112, { size: 78 }), someone("samuel_boy", 246, { size: 72, y: 197, flip: true })] },
  ]);

// Three friends come to sit with Job in his grief, and for seven days no one speaks (2:11-13).
const jobFriends = () =>
  pictureBook("jobfriends", "Job has lost so much, and he is very sad. Three friends come from far away and sit with him quietly.", [
    { seconds: 16, parts: [backdrop("desert_dusk"), put("stones", 334, 174, 60), someone("job_grieving", 256, { mood: "cry", size: 112 }), someone("elder_red_sad", 60, { size: 104 }), someone("man_green_sad", 124, { size: 104 }), someone("elisha_sad", 184, { size: 100 })] },
  ]);

// God answers Job out of the whirlwind (38:1) and tells of the sea, the stars and the animals (38-41).
const jobStorm = (chapter) =>
  storybook(chapter, "jobstorm", "God speaks to Job out of a great storm. He tells of the sea, the stars and the wild animals He made. Job listens.", [
    { from: { "JOB.38": 1 }, words: "God speaks to Job out of a great storm.", seconds: 10, parts: [backdrop("hills_night"), paint(rain, { loop: "rain" }), paint(beam(180, 150)), someone("job_kneeling", 180, { size: 116 })] },
    { from: { "JOB.38": 4 }, words: "He tells of the sea, the stars and the wild animals He made.", seconds: 13, parts: [
      backdrop("lake_night"), put("whale", 292, 74, 48, { ...air, loop: "float" }),
      someone("job_neutral", 180, { size: 108 }), put("lion_calm", 70, 196, 104, { loop: "breathe" }), put("horse", 270, 196, 78, { loop: "breathe", wait: 2 }), put("goat", 330, 198, 58, { flip: true, loop: "breathe", wait: 3 }),
    ] },
  ]);

// God blesses the end of Job's life more than the beginning (42:12-17).
const jobHappy = () =>
  pictureBook("jobhappy", "God gives Job back more than he had before. His home is full of family, and his animals fill the fields.", [
    { seconds: 16, parts: [backdrop("hill_country_olive_fig_trees"), paint(house(60, 160, 0.85)), put("camel", 316, 164, 84, { loop: "breathe" }), put("donkey_foal", 262, 160, 66, { loop: "breathe", wait: 2 }), someone("job", 170, { size: 116 }), someone("old_woman_standing", 96, { size: 98 }), someone("samuel_boy", 224, { size: 78 }), someone("young_woman_standing_gold", 284, { size: 92, flip: true }), put("lamb", 334, 199, 42, { loop: "breathe" })] },
  ]);

// The king's gold statue (3:1)
export const GOLD_STATUE = shaded(["#ffeaa0", "#e6b23a", "#8f6114"], (gold) => `<g stroke="#6f4a10" stroke-width="1.6" stroke-linejoin="round" fill="${gold}"><path d="M34 182 v-9 h62 v9 Z M41 173 v-10 h48 v10 Z"/><path d="M50 163 C 51 140, 51 128, 49 112 H 81 C 79 128, 79 140, 80 163 Z"/><path d="M42 92 C 42 80, 54 76, 65 76 C 76 76, 88 80, 88 92 C 88 104, 82 114, 65 114 C 48 114, 42 104, 42 92 Z"/><path d="M53 58 C 53 46, 77 46, 77 58 V 66 C 77 80, 53 80, 53 66 Z"/><path d="M50 57 C 50 36, 80 36, 80 57 Z"/></g><path d="M46 100 C 56 90, 74 90, 84 100 M50 106 C 60 98, 70 98, 80 106 M57 116 V 162 M65 116 V 162 M73 116 V 162 M50 57 H 80 M59 65 h3 M68 65 h3 M61 71 h8" fill="none" stroke="#6f4a10" stroke-width="1.2" stroke-linecap="round" opacity=".7"/><path d="M53 84 C 50 88, 49 92, 49 97 M54 120 V 158 M58 44 C 55 47, 54 50, 54 54" fill="none" stroke="#fff6cf" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>`, { x2: 1, y2: 0.3 });

// The king is furious that three men will not bow (3:13-19). In the fire he sees four, walking and
// unharmed (3:24-25). They come out without a singed hair (3:26-27).
const furnace = (chapter) =>
  storybook(chapter, "furnace", "Three friends will not bow to the king's gold statue, and the king is furious. They are thrown into a blazing furnace. The king sees a fourth one with them in the fire, and they are not hurt. They come out safe.", [
    { from: 1, words: "Three friends will not bow to the king’s gold statue, and the king is furious.", seconds: 9, parts: [
      backdrop("wilderness_desert_road"), paint(GOLD_STATUE),
      someone("nebuchadnezzar_angry", 134, { mood: "blush", size: 114 }), someone("shadrach_calm", 216, { size: 100, flip: true }), someone("meshach_calm", 270, { size: 100, flip: true }), someone("abednego_calm", 324, { size: 100, flip: true }),
    ] },
    { from: 19, words: "They are thrown into a blazing fire. But the king sees a fourth one with them, and they are not hurt!", seconds: 13, parts: [
      backdrop("furnace_fourth_figure"), someone("nebuchadnezzar_startled", 46, { size: 108 }),
    ] },
    { from: 26, words: "They come out safe, and the king praises their God.", seconds: 9, parts: [backdrop("wilderness_desert_road"), someone("nebuchadnezzar_awed", 78, { size: 114 }), someone("shadrach_joyful", 172, { size: 104 }), someone("meshach_joyful", 240, { size: 104 }), someone("abednego_joyful", 308, { size: 104 })] },
  ]);

// God tells Abram to go, and he sets out with Sarai, Lot and all they had; he builds an altar and
// pitches his tent (Genesis 12:1-8).
const abram = (chapter) =>
  storybook(chapter, "abram", "God tells Abram to leave his home and go to a land He will show him. Abram sets out with Sarai, his nephew Lot and all they have. In the new land he builds an altar to the Lord.", [
    { from: 1, words: "God tells Abram to leave his home and go to a land He will show him.", seconds: 8, parts: [backdrop("flat_roof_home"), paint(beam(130, 170), { at: shows(12, 40) }), someone("abraham", 130, { size: 116 })] },
    { from: 4, words: "Abram sets out with Sarai, his nephew Lot and all they have.", seconds: 11, parts: [
      backdrop("wilderness_desert_road"), put("camel", 58, 178, 104, { loop: "breathe" }),
      someone("abraham", 246, { size: 112 }), someone("timothy", 186, { size: 98, wait: 1.3 }), someone("sarah_older_neutral", 122, { size: 104, wait: 0.6 }),
    ] },
    { from: 6, words: "They come to the land of Canaan. God promises to give this land to Abram’s family.", seconds: 11, parts: [backdrop("abraham_promised_land")] },
    { from: 8, words: "Abram builds an altar to the Lord.", seconds: 11, parts: [backdrop("hills_dusk"), put("olive_tree", 40, 164, 118, { loop: "sway" }), paint(tent(306, 172, 0.95)), paint(altar(196, 188, 1)), paint(beam(150, 150), { at: shows(15, 40) }), someone("abraham", 116, { size: 112 }), someone("sarah_older_neutral", 268, { size: 96 })] },
  ]);

// Goliath shouts, and Israel is afraid (1 Samuel 17:8-11, 24). David brings food and hears him
// (17:20-23). He tells Saul that he will go (17:32), picks five smooth stones, and
// comes in the name of the Lord with only a sling (17:40-49).
const valley = () => backdrop("ancient_battle_armies_distance"); // the two armies on their hills
// Ten round cheeses in a pile on a cloth, in front of (x, y).
const cheeses = (x, y) =>
  `<ellipse cx="${x}" cy="${y + 3}" rx="50" ry="9" fill="#f4ead6" stroke="#5b3a1e" stroke-width="1.4"/>` +
  [4, 3, 2, 1].map((many, row) => Array.from({ length: many }, (_, i) => `<g transform="translate(${x + (i - (many - 1) / 2) * 20} ${y - row * 11})"><path d="M-9.5 -7 V 0 C -9.5 5, 9.5 5, 9.5 0 V -7 Z" fill="#edc463" stroke="#5b3a1e" stroke-width="1.4"/><ellipse cy="-7" rx="9.5" ry="3.8" fill="#fbe6a4" stroke="#5b3a1e" stroke-width="1.4"/></g>`).join("")).join("");
const giant = (chapter) =>
  storybook(chapter, "giant", "A giant named Goliath shouts at God's people, and they are afraid. David is only a boy, but he trusts God to help him. He picks five smooth stones. Goliath comes closer, and David swings his sling. The stone hits, and God's people are safe.", [
    { from: 1, words: "God’s people stand on one hill. Their enemies, the Philistines, stand on another hill. The valley is in between.", seconds: 12, parts: [together([valley()], { around: [180, 40], at: { 0: [0, 0, 1, 1], 100: [0, 0, 1, 1.12] } })] },
    { from: 4, words: "A giant named Goliath shouts at God’s people, and they are afraid.", seconds: 10, parts: [valley(), someone("goliath", 272, { size: 168, y: 192, flip: true }), someone("man_green_sad", 46, { size: 86 }), someone("youth_rust_sad", 94, { size: 78 }), someone("man_blue_sad", 140, { size: 84 })] },
    { from: 16, words: "Every morning and every evening, Goliath comes out again. He does this for forty days!", seconds: 14, parts: [valley(), paint(shadow(0.42), { at: mornings }), paint(starlight(14, 40), { at: mornings }), someone("goliath", 180, { size: 168, y: 192 })] },
    { from: 17, words: "Jesse, David’s father, gives him roasted grain and ten loaves of bread to take to his brothers. There are ten cheeses for their commander too.", seconds: 12, parts: [backdrop("hill_country_olive_fig_trees"), someone("old_man_joyful", 66, { size: 114 }), someone("david", 136, { size: 100, flip: true }), put("grain_basket", 196, 190, 54), put("bread_basket", 246, 192, 48), paint(cheeses(306, 186))] },
    { from: 20, words: "David gets up early. He leaves the sheep with a keeper, and off he goes!", seconds: 10, parts: [backdrop("desert_road_dawn"), paint(shadow(0.4), { at: leaves(5, 70) }), someone("man_green", 62, { size: 110 }), put("lamb", 118, 194, 52, { loop: "breathe" }), put("lamb", 166, 190, 46, { loop: "breathe", wait: 2, flip: true }), someone("david", 246, { size: 102 }), put("bread_basket", 306, 192, 48)] },
    { from: 31, words: "King Saul hears about David and sends for him. “Your servant will go and fight him!” David says.", seconds: 9, parts: [backdrop("wilderness_desert_road"), paint(tent(312, 170, 0.9)), someone("saul_talking", 98, { size: 122 }), someone("david_determined_sling", 204, { size: 100, flip: true })] },
    { from: 33, words: "“You are just a boy,” Saul tells David. Goliath has been a fighter since he was young.", seconds: 11, parts: [backdrop("wilderness_desert_road"), paint(dreamCloud("valley_empty_hill", 236, 58, [142, 84]), { at: shows(20, 40) }), put("goliath", 236, 96, 82, { ...air, at: shows(20, 40) }), someone("saul_sad", 104, { size: 124 }), someone("david_determined_sling", 196, { size: 84, flip: true })] },
    { from: 40, words: "David picks five smooth stones from the stream.", seconds: 7, parts: [backdrop("rocky_spring_oasis"), someone("david_determined_sling", 120, { size: 116 }), paint([150, 162, 174, 156, 168].map((x, i) => `<ellipse cx="${x}" cy="${184 + (i > 2 ? 7 : 0)}" rx="5.4" ry="4" fill="#b9b3a8" stroke="#5b3a1e" stroke-width="1.4"/>`).join(""))] },
    { from: 41, words: "Goliath comes closer with his spear and shield. David says he comes in the name of the LORD.", seconds: 10, parts: [backdrop("david_faces_goliath")] },
    { from: 48, words: "David runs to meet him and slings a stone. It hits Goliath on the forehead!", seconds: THROW_SECONDS, parts: stoneHits() },
    { from: 49, words: "Down goes the giant! Goliath falls facedown on the ground.", seconds: FALL_SECONDS, parts: giantIsDown() },
    { from: 52, words: "God’s people shout. God has saved them!", seconds: 8, parts: [valley(), someone("david", 180, { size: 114 }), someone("man_green", 92, { size: 104 }), someone("man_blue", 268, { size: 102, flip: true }), someone("youth_rust", 326, { size: 90, flip: true })] },
  ], 4);

// Three visitors come to Abraham's tent; Sarah hears that she will have a son, and laughs (18:1-15).
const visitors = (chapter) =>
  storybook(chapter, "visitors", "Three visitors come to Abraham's tent, and he brings them food. Sarah listens at the door and hears that she will have a son. She laughs, for she is very old. But nothing is too hard for God.", [
    { from: 1, words: "Three visitors come to Abraham’s tent, and he hurries to bring them food.", seconds: 10, parts: [backdrop("wilderness_desert_road"), paint(tent(52, 172, 1.1)), someone("abraham", 120, { size: 108 }), put("bread_basket", 166, 196, 48), someone("man_blue", 212, { size: 100, flip: true }), someone("man_green", 262, { size: 102, flip: true }), someone("asher", 312, { size: 100, flip: true })] },
    { from: 9, words: "Sarah hears that she will have a son, and she laughs to herself. She is very old! But nothing is too hard for the Lord.", seconds: 10, parts: [backdrop("wilderness_desert_road"), paint(tent(116, 182, 2)), someone("sarah_older_surprised", 116, { size: 116 }), someone("abraham", 240, { size: 106 }), someone("asher", 308, { size: 100, flip: true })] },
  ]);

// Abraham and Isaac go up the mountain (22:1-8). The angel stops Abraham, and Isaac is not harmed
// (22:11-12). A ram is caught in the bushes (22:13-14).
const moriah = (chapter) =>
  storybook(chapter, "moriah", "God tests Abraham. He walks to a mountain with his son Isaac, and Isaac asks where the lamb is. An angel calls to Abraham to stop, and Isaac is safe. God provides a ram instead.", [
    { from: 1, words: "God tells Abraham to go to a mountain far away. Abraham gets up early and goes with his son Isaac.", seconds: 10, parts: [backdrop("abraham_isaac_travel_to_mountain")] },
    { from: 6, words: "Isaac carries the wood. He asks his father where the lamb is, and Abraham says God will provide it.", seconds: 10, parts: [backdrop("isaac_carrying_wood_asks_father")] },
    { from: 9, words: "Abraham builds an altar and lays the wood on it.", seconds: 8, parts: [backdrop("abraham_prepares_stone_altar")] },
    { from: 11, words: "The angel of the LORD calls to Abraham to stop. Isaac is safe!", seconds: 10, parts: [backdrop("angel_stops_abraham_ram_in_brush")] },
    { from: 13, words: "God has provided a ram, caught in the bushes. Abraham names that place The LORD Will Provide.", seconds: 10, parts: [backdrop("father_son_relieved_after_rescue")] },
  ]);

// The twins grow up (25:27). Esau comes in tired and hungry and trades his birthright for stew (25:29-34).
const stew = (chapter) =>
  storybook(chapter, "stew", "Isaac and Rebekah have twin boys, Esau and Jacob. Esau loves to hunt, and Jacob stays by the tents. One day Esau is so hungry that he trades his birthright to Jacob for some stew.", [
    { from: 1, words: "Isaac and Rebekah have twin boys, Esau and Jacob.", seconds: 9, parts: [backdrop("wilderness_desert_road"), paint(tent(180, 172, 1.7)), someone("man_blue", 96, { size: 110 }), someone("rebekah_joyful", 264, { size: 110, flip: true }), put("baby_basket", 158, 197, 62, { loop: "sway" }), put("baby_basket", 208, 198, 62, { wait: 2 })] },
    { from: 29, words: "Esau comes home tired and very hungry. He trades his birthright to Jacob for a bowl of stew.", seconds: 11, parts: [backdrop("esau_sells_birthright")] },
  ]);

// Daniel and his friends are taken to Babylon (1:1-7). They ask for vegetables and water (1:8-16),
// and the king finds no one like them (1:17-20).
const vegetables = (chapter) =>
  storybook(chapter, "vegetables", "Daniel and his three friends are taken far away to Babylon. Daniel asks to eat vegetables and drink water instead of the king's food. God makes them strong and wise, and the king finds no one like them.", [
    { from: 1, words: "Daniel and his three friends are taken from home to the king’s palace in Babylon.", seconds: 9, parts: [backdrop("palace_throne"), someone("daniel_serious", 82, { size: 108 }), ...[["shadrach_concerned", 158], ["meshach_concerned", 224], ["abednego_concerned", 290]].map(([n, x], i) => someone(n, x, { size: 100, wait: i * 2 }))] },
    { from: 8, words: "Daniel does not want the king’s food. He asks for vegetables and water for ten days.", seconds: 11, parts: [backdrop("palace_windows"), someone("daniel_vegetables_and_water", 118, { size: 118 }), put("vegetable_basket", 204, 197, 54), someone("shadrach_calm", 256, { size: 100, flip: true }), someone("meshach_calm", 316, { size: 100, flip: true })] },
    { from: 17, words: "God gives them wisdom. The king talks with them and finds no one else like them.", seconds: 11, parts: [backdrop("palace_throne"), someone("nebuchadnezzar_awed", 62, { size: 122 }), someone("daniel_relief", 148, { size: 108 }), ...[["shadrach_joyful", 212], ["meshach_joyful", 270], ["abednego_joyful", 328]].map(([n, x], i) => someone(n, x, { size: 98, wait: i * 2, flip: true }))] },
  ]);

// Samson: the angel's promise and his birth (Judges 13:2-5, 24), his strength (14:5-6), his hair is
// cut and his strength is gone (16:17-21), and his last prayer (16:28).
const samson = (chapter) =>
  storybook(chapter, "samson", "An angel promises a baby boy who will be set apart for God. Samson grows up, and God makes him very strong. His enemies trick him and cut his hair, and his strength is gone. He prays, and God makes him strong once more.", [
    { from: { "JDG.13": 1 }, words: "The angel of the LORD tells a husband and wife that they will have a son, set apart for God.", seconds: 10, parts: [backdrop("hill_country_olive_fig_trees"), paint(beam(262, 170), { at: shows(5, 25) }), put("angel_standing", 262, 180, 112, { ...air, at: shows(5, 25) }), someone("man_blue", 58, { size: 106 }), someone("young_woman_standing_gold", 140, { size: 104 })] },
    { from: { "JDG.13": 24 }, words: "Baby Samson is born. He grows up, and the LORD blesses him.", seconds: 9, parts: [backdrop("home_room"), someone("man_blue", 92, { size: 108 }), someone("young_woman_joyful_gold", 268, { size: 108, flip: true }), put("baby_basket", 180, 198, 78, { loop: "sway" })] },
    { from: { "JDG.14": 1, "JDG.15": 1, "JDG.16": 1 }, words: "God makes Samson very strong. His enemies want to find out why.", seconds: 9, parts: [backdrop("hill_country_olive_fig_trees"), put("stones", 60, 188, 80), someone("samson_strong", 180, { size: 122 })] },
    { from: { "JDG.16": 4 }, words: "Delilah asks him again and again for the secret of his strength, and at last he tells her.", seconds: 9, parts: [backdrop("home_room_2"), someone("delilah", 112, { size: 114 }), someone("samson_strong", 246, { size: 122, flip: true })] },
    { from: { "JDG.16": 18 }, words: "While Samson sleeps, his hair is cut. His strength is gone, and his enemies take him away to prison.", seconds: 11, parts: [backdrop("lions_den"), paint(shadow(0.42)), someone("samson_weak", 180, { size: 114 }), put("chain_shackles", 268, 192, 56)] },
    { from: { "JDG.16": 28 }, words: "Samson prays to the LORD to remember him and make him strong once more.", seconds: 11, parts: [backdrop("stone_hall"), paint(beam(180, 110), { at: shows(20, 45) }), someone("samson_praying", 180, { size: 118 })] },
    { from: { "JDG.16": 29 }, words: "He pushes the two great pillars with all his might, and the building falls.", seconds: 9, parts: [backdrop("samson_pillars")] },
    { from: { "JDG.16": 31 }, words: "Samson has died, and so have his enemies. His family comes and takes him home to be buried.", seconds: 9, parts: [backdrop("samson_temple_ruins")] },
  ], 2);

// David brings the ark to Jerusalem and dances before the Lord (2 Samuel 6:12-15).
const kingDavid = (chapter) =>
  storybook(chapter, "dancing", "King David brings the ark of God to Jerusalem. The people shout and blow horns, and David dances before the Lord with all his might.", [
    { from: 1, words: "King David wants to bring the ark of God to Jerusalem.", seconds: 9, parts: [backdrop("wilderness_desert_road"), someone("david_king_standing", 92, { size: 118 }), put("ark_of_covenant_gold", 212, 190, 98), someone("man_green", 306, { size: 102, flip: true })] },
    { from: 12, words: "The ark comes in with shouts of joy, and David dances before the LORD with all his might.", seconds: 11, parts: [town(), put("ark_of_covenant_gold", 270, 176, 82), someone("david_king_joyful", 156, { size: 122 }), someone("young_woman_joyful_plum", 48, { size: 92 }), someone("youth_rust", 332, { size: 88, flip: true })] },
  ]);

// Nathan's story of the one little lamb, and David is sorry (2 Samuel 12:1-13).
const nathan = (chapter) =>
  storybook(chapter, "nathan", "King David has done wrong. Nathan tells him a story about a poor man's one little lamb. David understands, and he tells God that he has sinned.", [
    { from: 1, words: "King David has done wrong. God sends Nathan to tell him a story about a poor man and his one little lamb.", seconds: 11, parts: [backdrop("stone_hall"), someone("elder_red", 104, { size: 112 }), put("lamb", 178, 197, 44), someone("david_king_standing", 264, { size: 118, flip: true })] },
    { from: 13, words: "David is very sorry. He says he has sinned against the LORD, and Nathan tells him God has taken away his sin.", seconds: 11, parts: [backdrop("stone_hall"), paint(beam(214, 130), { at: shows(20, 50) }), someone("david_king_kneeling_sorry", 214, { size: 116 }), someone("elder_red", 98, { size: 110 })] },
  ]);

// Ravens bring Elijah bread and meat by the brook (1 Kings 17:4-6). A widow shares her last flour, and
// the jar and the jug never run out (17:10-16). Her son dies, Elijah prays, and he lives (17:17-23).
const ravens = (chapter) =>
  storybook(chapter, "ravens", "There is no rain. Elijah stays by a brook, and ravens bring him food. A widow shares her last flour and oil, and God keeps them from running out. When her son dies, Elijah prays, and the boy lives again.", [
    { from: 1, words: "There is no rain. God sends Elijah to a brook, and ravens bring him bread and meat.", seconds: 11, parts: [
      backdrop("rocky_spring_oasis"), someone("elijah_awe", 112, { size: 112 }), ...[[214, 74, 54, 10, 55], [286, 100, 60, 30, 75]].map(([x, y, size, start, end], i) => put("raven_flying", x, y, size, { ...air, flip: true, loop: "float", wait: i * 1.1, at: { [`0-${start}`]: [190, -60, 1], [`${end}-100`]: [0, 0, 1] } })),
      put("stones", 180, 198, 52), put("flatbread_plate", 178, 178, 34, { shade: false, at: shows(60, 75) }),
    ] },
    { from: 8, words: "At the town gate he meets a widow. She has only a little flour and oil left for herself and her son.", seconds: 10, parts: [backdrop("ancient_fortress_gate"), someone("elijah", 88, { size: 114 }), someone("young_woman_crying_plum", 226, { mood: "cry", size: 104, flip: true }), someone("samuel_boy_sad", 312, { size: 76 })] },
    { from: 14, words: "She makes bread for Elijah first. God keeps the flour and the oil from running out.", seconds: 11, parts: [backdrop("home_room"), someone("elijah", 74, { size: 112, y: 182 }), someone("samuel_boy", 204, { size: 82, y: 172 }), someone("young_woman_joyful_plum", 302, { size: 108, y: 176 }), paint(table(160, 200, 150)), put("water_pitcher", 220, 178, 44)] },
    { from: 17, words: "Her son becomes ill and dies. Elijah prays, and God gives the boy his life back.", seconds: 13, parts: [backdrop("home_room_2"), paint(beam(206, 170), { at: shows(40, 60) }), someone("elijah_prayer", 84, { size: 108 }), put("samuel_boy_ill", 214, 200, 152, { at: leaves(56, 66) }), someone("samuel_boy", 206, { size: 82, at: shows(56, 66) })] },
  ]);

// The people make a gold calf while Moses is on the mountain (Exodus 32:1-6). He comes down with the
// tablets (32:15), throws them down in anger (32:19), and goes back up to pray for the people (32:30-32).
const calf = (chapter) =>
  storybook(chapter, "calf", "While Moses is on the mountain with God, the people make a gold calf and worship it. Moses comes down with the two stone tablets. When he sees the calf, he throws the tablets down, and they break. Then he goes back up to ask God to forgive the people.", [
    { from: 1, words: "Moses starts down the mountain. He is carrying two stone tablets with God’s own writing on them.", seconds: 10, parts: [backdrop("moses_descends_with_tablets")] },
    { from: 19, words: "When Moses comes near the camp, he sees the calf and the dancing. Now he is very angry!", seconds: 10, parts: [backdrop("wilderness_desert_road"), someone("moses_angry_tablets", 76, { size: 128 }), someone("young_woman_joyful_gold", 160, { size: 92 }), put("gold_calf", 226, 190, 92, { shade: true }), someone("young_man_joyful_rust", 288, { size: 96, flip: true }), someone("young_woman_joyful_blue", 330, { size: 90, flip: true })] },
    { from: 19, words: "Moses throws the tablets out of his hands, and they break at the bottom of the mountain!", seconds: BREAK_SECONDS, parts: tabletsBreak() },
    { from: 19, words: "The stone tablets lie in pieces. The people have done a great wrong.", seconds: 8, parts: [backdrop("moses_broken_tablets_on_ground", { hush: true })] },
    { from: 31, words: "Moses goes back up to ask God to forgive them.", seconds: 9, parts: [backdrop("moses_ascends_sinai")] },
  ]);

// David stays home from the war and takes Bathsheba, the wife of Uriah (2 Samuel 11:1-5). He has Uriah
// sent where the fighting is worst, and Uriah dies (11:14-17). It is evil in the Lord's sight (11:27).
const rooftop = (chapter) =>
  storybook(chapter, "rooftop", "King David sees Bathsheba, another man’s wife, and takes her for himself. Then he sends her husband Uriah into the worst of the fighting, and Uriah dies. What David has done is wrong in the LORD’s sight.", [
    { from: 1, words: "From his roof King David sees Bathsheba. She is another man’s wife, but David takes her for himself.", seconds: 10, parts: [backdrop("david_bathsheba_distant")] },
    { from: 14, words: "Then David does something even worse. He has Uriah sent to the worst of the fighting.", seconds: 10, parts: [backdrop("ancient_battle_armies_distance"), someone("soldier_standing", 180, { size: 108 })] },
    { from: 27, words: "What David has done is wrong in the LORD’s sight.", seconds: 10, parts: [backdrop("ancient_battle_empty_aftermath")] },
  ]);

// Ezekiel's vision: a valley of dry bones (Ezekiel 37:1-2), told to live (37:4-10), a promise that
// God will bring His people home (37:11-14).
const bones = (chapter) =>
  storybook(chapter, "bones", "In a vision, God shows Ezekiel a valley full of dry bones. Ezekiel speaks God’s words, and the bones become living people. God promises to bring His people home.", [
    { from: 1, words: "In a vision, God shows Ezekiel a valley full of dry bones.", seconds: 9, parts: [backdrop("ezekiel_dry_bones_valley")] },
    { from: 4, words: "Ezekiel speaks God’s words to the bones, and they begin to come together.", seconds: 10, parts: [backdrop("ezekiel_bones_connect")] },
    { from: 9, words: "Breath comes into them, and they live! They stand up, a very great army.", seconds: 11, parts: [backdrop("wilderness_desert_road"), paint(beam(180, 300), { at: shows(5, 40) }), ...["soldier_standing", "young_man_standing", "young_woman_standing_rust", "young_man_standing_blue", "soldier_standing", "young_man_standing_gold"].map((name, i) => someone(name, 40 + i * 56, { size: 96, y: 180 + (i % 2) * 12, at: shows(10 + i * 6, 26 + i * 6) }))] },
    { from: 11, words: "God says His people feel like dry bones, with no hope. He promises to give them life and bring them home.", seconds: 11, parts: [backdrop("hill_country_olive_fig_trees"), someone("ezekiel_prophet", 60, { size: 116 }), someone("young_woman_joyful_plum", 134, { size: 98 }), someone("young_man_joyful_rust", 200, { size: 98, y: 192 }), someone("old_man_joyful", 268, { size: 102 }), someone("girl_joyful", 326, { size: 76, y: 196 })] },
  ]);

// God rests on the seventh day (Genesis 2:1-3). He plants a garden and puts the man there, and Adam names
// the animals (2:8, 15, 19-20). God makes the woman, and brings her to him (2:21-23).
const eden = (chapter) =>
  storybook(chapter, "eden", "God rests, for all His work is done. He makes a man and plants a garden in Eden for him to take care of. Adam names the animals. Then God makes Eve, so Adam is not alone.", [
    { from: 1, words: "God has finished making everything. On the seventh day He rests, and He makes that day special.", seconds: 10, parts: [backdrop("creation_day7_rest")] },
    { from: 7, words: "God forms the first man out of dust from the ground. He breathes life into him, and the man is alive!", seconds: DUST_SECONDS, parts: dustToMan() },
    { from: 8, words: "God plants a garden in Eden. It has every kind of beautiful tree, and a river that divides into four.", seconds: 10, parts: [backdrop("garden_eden_four_rivers")] },
    { from: 9, words: "Two special trees grow in the middle. One is the tree of life. The other is the tree of the knowledge of good and evil.", seconds: 11, parts: [
      together([backdrop("garden_eden_four_rivers")], { around: [172, 48], at: { "0-10": [0, 0, 1, 1], "70-100": [0, 0, 1, 1.75] }, held: [0, 0, 1, 1.75] }),
    ] },
    { from: 15, words: "God puts the man in the garden to take care of it.", seconds: 10, parts: [
      backdrop("garden_eden_four_rivers"), put("fruit_tree", 52, 174, 130, { loop: "sway" }), someone("adam_bare", 176, { size: 116 }), put("tree_grove", 176, 212, 112, air), put("wildflowers", 246, 200, 56, { loop: "sway" }), put("vegetable_basket", 296, 196, 48),
    ] },
    { from: 16, words: "“You may eat freely from every tree of the garden,” God tells him. But there is one tree he must not eat from: the tree of the knowledge of good and evil.", seconds: 12, parts: [
      backdrop("garden_eden_four_rivers"), paint(beam(112, 130)), someone("adam_bare", 112, { size: 114 }), put("tree_grove", 112, 212, 112, air), put("fruit_tree", 268, 188, 156, { loop: "sway" }),
    ] },
    { from: 19, words: "God brings the animals and the birds to Adam, to see what he will call them. Adam gives every one of them a name!", seconds: 11, parts: [backdrop("garden_eden_four_rivers"), put("fruit_tree", 40, 168, 120, { loop: "sway" }), someone("adam_bare", 132, { size: 108 }), put("tree_grove", 132, 212, 108, air), put("camel", 226, 172, 84, { flip: true, loop: "breathe" }), put("lamb", 196, 198, 48, { flip: true, ...HOPS }), put("cow", 310, 178, 82, { flip: true, loop: "breathe", wait: 1 }), put("fox", 266, 199, 50, { flip: true, loop: "breathe", wait: 3 }), put("dove", 176, 74, 34, { loop: "float" })] },
    { from: 21, words: "But not one of them is the right helper for Adam. So God makes him fall into a deep sleep. He takes one of Adam’s ribs, and from it He makes a woman.", seconds: 12, parts: [
      backdrop("garden_eden_four_rivers"), paint(shadow(0.32)), paint(beam(190, 150)), put("adam_asleep", 150, 200, 108, { ...air, loop: "breathe" }), put("tree_grove", 208, 214, 92, air), put("tree_grove", 280, 218, 78, air), put("grass", 86, 210, 52, { ...air, loop: "sway" }), put("wildflowers", 280, 202, 54, { loop: "sway" }),
    ] },
    { from: 22, words: "God brings her to Adam, and Adam is so glad! “This is now bone of my bones and flesh of my flesh,” he says.", seconds: 10, parts: [backdrop("adam_eve_eden")] },
  ]);

// Cain and Abel bring gifts to God, and Cain is angry (Genesis 4:3-7). He takes his brother's life, and God
// calls to him (4:8-10). Seth is born (4:25).
const cain = (chapter) =>
  storybook(chapter, "cain", "Adam and Eve have two sons, Cain and Abel. The brothers bring gifts to God. Cain is very angry, and he does a terrible thing to his brother. God asks him where Abel is, and Cain has to go away. Later God gives Adam and Eve another son, Seth.", [
    { from: 1, words: "Adam and Eve have a son, and they name him Cain. “With the help of the LORD I have brought forth a man,” Eve says. Later his brother Abel is born.", seconds: 11, parts: [
      backdrop("green_pasture"), paint(tent(300, 168, 0.75)), someone("adam_skins", 76, { size: 118 }), someone("boy_standing", 134, { size: 76, y: 192 }), someone("samuel_boy", 176, { size: 64, y: 194 }), someone("eve_skins", 230, { size: 114 }),
    ] },
    { from: 2, words: "The boys grow up. Abel takes care of sheep.", seconds: 10, parts: [
      backdrop("green_pasture"), someone("reuben", 120, { size: 118 }), put("lamb", 196, 192, 58, HOPS), put("lamb", 252, 176, 48, { flip: true, loop: "breathe", wait: 2 }), put("goat", 306, 196, 66, { flip: true, loop: "breathe", wait: 1 }), put("lamb", 50, 196, 52, { loop: "breathe", wait: 3 }),
    ] },
    { from: 2, words: "Cain works in the field and grows food.", seconds: 10, parts: [
      backdrop("hill_country_olive_fig_trees"), put("wheat_and_barley", 70, 186, 104, { loop: "sway" }), put("wheat_and_barley", 286, 186, 108, { loop: "sway", wait: 2 }), someone("james_son_of_zebedee", 168, { size: 118 }), put("vegetable_basket", 226, 198, 54), put("wheat_and_barley", 334, 200, 86, { loop: "sway", wait: 1 }),
    ] },
    { from: 3, words: "Cain and Abel bring gifts to God. Cain brings some of his crops. Abel brings the very best of his flock. God is pleased with Abel’s gift, but not with Cain’s.", seconds: 11, parts: [backdrop("cain_abel_offerings")] },
    { from: 5, words: "Cain is so angry that his face falls.", seconds: 9, parts: [backdrop("hills_dusk"), someone("james_son_of_zebedee_angry", 112, { size: 114, mood: "blush" }), someone("reuben", 262, { size: 112, flip: true })] },
    { from: 6, words: "“Why are you angry?” God asks. If Cain does what is right, all will be well. But wrong is waiting for him, like something crouching at his door.", seconds: 11, parts: [backdrop("hill_country_olive_fig_trees"), paint(beam(180, 150)), someone("james_son_of_zebedee_angry", 180, { size: 116 })] },
    { from: 8, words: "Cain does not listen. “Let us go out to the field,” he says to his brother Abel.", seconds: 10, parts: [
      backdrop("wilderness_desert_road"), put("grass", 58, 198, 76, { loop: "sway" }), someone("james_son_of_zebedee_angry", 136, { size: 116 }), someone("reuben", 220, { size: 114 }), put("grass", 304, 200, 72, { loop: "sway", wait: 2 }),
    ] },
    { from: 8, words: "Out in the field, Cain takes his brother’s life.", seconds: 10, parts: [backdrop("cain_abel_aftermath", { hush: true })], gentle: [backdrop("green_pasture", { hush: true })] },
    { from: 9, words: "“Where is your brother Abel?” God asks. “I do not know!” Cain answers. “Am I my brother’s keeper?”", seconds: 10, parts: [backdrop("desert_dusk"), paint(beam(180, 150)), someone("james_son_of_zebedee_angry", 180, { size: 114 })] },
    { from: 10, words: "But God knows what Cain has done. Now the ground will not grow food for him, and he must wander from place to place.", seconds: 11, parts: [
      backdrop("desert_dusk"), someone("james_son_of_zebedee_worried", 178, { size: 116 }), put("stones_bare", 76, 200, 82), put("grass", 292, 202, 58),
    ] },
    { from: 13, words: "“My punishment is greater than I can bear,” Cain says. He is afraid that someone will hurt him. So God puts a mark on him, to keep him safe.", seconds: 11, parts: [
      backdrop("desert_dusk"), paint(beam(180, 170)), someone("james_son_of_zebedee_worried", 180, { size: 118 }),
    ] },
    { from: 16, words: "Cain goes away and lives in a land called Nod, east of Eden.", seconds: 10, parts: [backdrop("wilderness_desert_road"), someone("james_son_of_zebedee_worried", 236, { size: 104 })] },
    { from: 17, words: "Cain has a son named Enoch. Then he builds a city, and he names it after his son.", seconds: 10, parts: [
      backdrop("desert_road_dawn"), paint(house(254, 172, 0.85)), paint(house(326, 180, 0.75)), someone("james_son_of_zebedee", 88, { size: 112 }), someone("samuel_boy", 146, { size: 70, y: 192 }), put("stones_bare", 190, 200, 58),
    ] },
    { from: 25, words: "God gives Adam and Eve another son. They name him Seth.", seconds: 10, parts: [backdrop("adam_eve_seth")] },
    { from: 26, words: "Seth grows up and has a son named Enosh. At that time, people begin to pray to the LORD and call on His name.", seconds: 10, parts: [
      backdrop("hills_dusk"), paint(beam(180, 230)), someone("adam_skins", 64, { size: 110, asleep: true }), someone("eve_skins", 124, { size: 106, asleep: true }), someone("young_man_kneeling_rust", 206, { size: 104 }), someone("samuel_boy", 280, { size: 72, y: 192, asleep: true }),
    ] },
  ]);

// The people are thirsty, and God tells Moses to strike the rock (Exodus 17:1-6). In the battle, Aaron and Hur
// hold up his hands (17:10-13).
const rock = (chapter) =>
  storybook(chapter, "rock", "God's people are thirsty in the desert. Moses strikes a rock, as God told him, and water pours out. Later, in a battle, his friends help Moses hold up his hands until the sun goes down.", [
    { from: 1, words: "God’s people are thirsty. Moses strikes a rock, as God told him, and water pours out for everyone.", seconds: 12, parts: [backdrop("moses_water_from_rock")] },
    { from: 8, words: "An army comes to fight them. While Moses holds up his hands, God’s people are winning. When he is tired, Aaron and Hur hold his hands up for him.", seconds: 11, parts: [backdrop("desert_dusk"), put("stones", 330, 186, 80), someone("elder_red", 106, { size: 104 }), someone("moses_staff_raised", 180, { size: 118 }), someone("man_blue", 256, { size: 102, flip: true })] },
  ]);

// Twelve men look over the land (Numbers 13:1-20) and bring back grapes on a pole (13:23). Most are afraid;
// Caleb is not (13:27-31).
const spies = (chapter) =>
  storybook(chapter, "spies", "Moses sends twelve men to look over the land God promised. They come back with a bunch of grapes so big that two men carry it. Many of them are afraid of the people there, but Caleb is not.", [
    { from: 1, words: "Moses sends twelve men to look over the land that God promised.", seconds: 9, parts: [backdrop("wilderness_desert_road"), put("wilderness_tents", 44, 158, 90, air), someone("moses_staff_solemn", 112, { size: 116 }), ...[["joshua", 206], ["man_green", 264], ["man_blue", 320]].map(([n, x]) => someone(n, x, { size: 98 }))] },
    { from: 21, words: "The land is good! They bring back figs, pomegranates, and grapes so big that two men carry them on a pole.", seconds: 11, parts: [backdrop("spies_giant_grapes")] },
    { from: 27, words: "The people who live there are strong, and most of the men are afraid. But Caleb says they can do it.", seconds: 10, parts: [backdrop("wilderness_desert_road"), someone("moses_staff_solemn", 60, { size: 114 }), someone("man_green", 146, { size: 106 }), ...[["man_blue_sad", 232], ["youth_rust_sad", 284], ["elder_red_sad", 320]].map(([n, x]) => someone(n, x, { size: 98, flip: true }))] },
  ]);

// King Balak sends for Balaam (Numbers 22:4-7). His donkey sees the angel of the LORD, and at last Balaam does
// too (22:21-35).
const balaam = (chapter) =>
  storybook(chapter, "balaam", "King Balak wants a man named Balaam to speak against God's people. On the road, Balaam's donkey sees the angel of the LORD and stops. God lets the donkey talk, and then Balaam sees the angel too.", [
    { from: 1, words: "King Balak is afraid of God’s people. He sends men to ask Balaam to speak against them.", seconds: 9, parts: [backdrop("stone_hall"), someone("king_red_angry", 104, { mood: "blush", size: 116 }), someone("elder_red", 232, { size: 104, flip: true }), someone("man_green", 296, { size: 102, flip: true })] },
    { from: 21, words: "Then God lets Balaam see the angel too, standing in the road with a sword. Balaam bows down to the ground.", seconds: 13, parts: [backdrop("balaam_donkey_angel")] },
  ]);

// Belshazzar's feast with the temple cups (Daniel 5:1-4), the hand that writes on the wall (5:5-6), and
// Daniel's answer (5:17-28).
const writing = (chapter) =>
  storybook(chapter, "writing", "King Belshazzar gives a great feast and drinks from the cups of God's temple. The fingers of a hand write on the wall, and the king is frightened. Daniel tells him what the writing means.", [
    { from: 1, words: "King Belshazzar gives a great feast. They drink from gold cups that were taken from God’s temple.", seconds: 9, parts: [backdrop("persian_palace_room"), someone("man_green", 84, { ...air, y: 182, size: 102 }), someone("elder_red", 180, { ...air, y: 180, size: 102 }), someone("man_blue", 276, { ...air, y: 182, size: 102, flip: true }), paint(table(180, 198, 290))] },
    { from: 5, words: "The fingers of a hand write on the wall! The king is so frightened that his knees knock together. They send for Daniel.", seconds: 12, parts: [backdrop("writing_on_wall")] },
    { from: 17, words: "Daniel tells the king the truth. The king was proud and did not honor God, and now his kingdom will be given to others.", seconds: 10, parts: [backdrop("persian_palace_room"), someone("daniel_serious", 180, { size: 122 })] },
  ]);

// Jeremiah watches a potter shape clay (Jeremiah 18:1-4), and God speaks to him about His people (18:5-6).
const potter = (chapter) =>
  storybook(chapter, "potter", "Jeremiah watches a potter shape a clay jar. It goes wrong, so the potter makes it into a new one. God says His people are like clay in His hand.", [
    { from: 1, words: "God sends Jeremiah to watch a potter. A clay jar goes wrong, so the potter shapes it into a new one.", seconds: 11, parts: [backdrop("jeremiah_potter")] },
    { from: 5, words: "God says His people are like that clay in the potter’s hand.", seconds: 10, parts: [backdrop("jeremiah_potter")] },
  ]);

// Elijah is afraid and runs away (1 Kings 19:3-4). An angel brings bread and water (19:5-8). Wind, earthquake,
// fire, and then a whisper (19:11-13). Elisha follows him (19:19-21).
const whisper = (chapter) =>
  storybook(chapter, "whisper", "Elijah is afraid and runs into the desert. An angel brings him bread and water. On a mountain there is a strong wind, an earthquake and a fire, and then a soft whisper, and God speaks to him. Then Elijah finds Elisha.", [
    { from: 1, words: "Queen Jezebel wants to hurt Elijah. He is afraid, and he runs away into the desert.", seconds: 9, parts: [backdrop("wilderness_desert_road"), someone("elijah_awe", 200, { size: 114 })] },
    { from: 5, words: "He is so tired that he lies down under a tree. An angel wakes him and gives him bread and water.", seconds: 11, parts: [backdrop("wilderness_desert_road"), put("olive_tree", 70, 182, 140, { loop: "sway" }), paint(beam(262, 150), { at: shows(10, 30) }), someone("elijah_prayer", 126, { size: 108 }), put("angel_standing", 262, 172, 112, { ...air, at: shows(10, 35) }), put("flatbread_plate", 186, 197, 40, { at: shows(30, 45) }), put("water_pitcher", 222, 198, 40, { at: shows(30, 45) })] },
    { from: 9, words: "On the mountain there is a great wind, an earthquake and a fire. Then comes a soft whisper. Elijah covers his face with his cloak, and God speaks to him.", seconds: 13, parts: [backdrop("elijah_cave_whisper")] },
    { from: 19, words: "Elijah finds Elisha plowing a field, and puts his cloak on him. Elisha leaves home and goes with him.", seconds: 9, parts: [backdrop("green_pasture"), put("ox", 316, 182, 100, { loop: "breathe" }), someone("elijah", 104, { size: 114 }), someone("elisha", 212, { size: 108, flip: true })] },
  ]);

// Bringing an offering to the tent of meeting (Leviticus 1): only the bringing is shown.
const offering = (chapter) =>
  storybook(chapter, "offering", "A man brings a lamb to the priest beside the altar, at the tent where God's people worship.", [
    { from: 1, words: "God tells His people how to bring their offerings to Him. A man brings a lamb, and the priest prays beside the altar.", seconds: 11, parts: [backdrop("sacrificial_offering_temple", { hush: true })] },
  ]);
const tabernacle = onePicture("The tabernacle stands finished in the desert, and a bright cloud covers it.", "The tabernacle, a tent for worshiping God, is finished. A cloud covers it, and the glory of the LORD fills it.", "tabernacle_cloud");
const bronze = onePicture("Moses holds up a bronze snake on a pole, and the people look at it.", "Snakes bite the people, and they are sorry for what they said. God tells Moses to put a bronze snake on a pole. Everyone who looks at it lives.", "bronze_serpent_pole");
const nebo = onePicture("Moses stands on a mountain and looks out over the land God promised.", "God shows Moses the whole land He promised to His people. Moses sees it from the mountain, and there he dies.", "moses_promised_land", { hush: true });
const temple = onePicture("The ark is in the new temple, and a bright cloud fills it while King Solomon and the priests watch.", "The priests bring the ark into the new temple. A cloud fills it, for the glory of the LORD is there.", "solomon_temple_cloud");
const sheba = onePicture("The queen of Sheba brings gifts to King Solomon and asks him questions.", "The queen of Sheba comes a long way to ask King Solomon hard questions. He answers them all, and she praises God.", "queen_sheba_visits_solomon");
const hezekiah = onePicture("King Hezekiah kneels in the temple with a letter spread out in front of him.", "King Hezekiah gets a letter with threats in it. He spreads it out before the LORD and prays, and God saves the city.", "hezekiah_prays_letter");
const seraphs = onePicture("In the temple, Isaiah sees a bright throne, smoke, and seraphs with six wings.", "Isaiah sees a vision of the LORD’s glory. Seraphs, each with six wings, call to one another that the LORD is holy.", "isaiah_temple_seraphs");
const malachi = onePicture("The prophet Malachi teaches the people, with baskets of grain beside him.", "Malachi gives the people God’s message: come back to Me, and bring your whole gift.", "malachi_prophetic_teaching");

export const OLD_TESTAMENT_PAGES = {
  blessing: { caption: "Jacob takes Esau’s blessing", draw: blessing },
  rachel: { caption: "Jacob meets Rachel", draw: rachel },
  tabernacle: { caption: "The cloud covers the tabernacle", draw: tabernacle },
  bronze: { caption: "People look at the bronze snake and live", draw: bronze },
  nebo: { caption: "Moses sees the promised land", draw: nebo },
  temple: { caption: "A cloud fills Solomon’s temple", draw: temple },
  sheba: { caption: "The queen of Sheba visits Solomon", draw: sheba },
  hezekiah: { caption: "King Hezekiah prays", draw: hezekiah },
  seraphs: { caption: "Isaiah sees the LORD’s glory", draw: seraphs },
  malachi: { caption: "Malachi speaks for God", draw: malachi },
  offering: { caption: "Bringing an offering to God", draw: offering },
  ravens: { caption: "Ravens bring Elijah food, and a widow shares her last bread", draw: ravens },
  calf: { caption: "The gold calf and the broken tablets", draw: calf },
  rooftop: { caption: "King David does wrong", draw: rooftop },
  bones: { caption: "Ezekiel sees dry bones come to life", draw: bones },
  creation: { caption: "God made everything, and it was very good", draw: creation },
  eden: { caption: "God plants a garden for Adam and Eve", draw: eden },
  cain: { caption: "Two brothers bring gifts to God", draw: cain },
  rock: { caption: "God gives His people water from a rock", draw: rock },
  spies: { caption: "Twelve men see the land God promised", draw: spies },
  balaam: { caption: "Balaam’s donkey sees the angel", draw: balaam },
  writing: { caption: "Daniel reads the writing on the wall", draw: writing },
  potter: { caption: "Jeremiah watches the potter", draw: potter },
  whisper: { caption: "God speaks to Elijah in a whisper", draw: whisper },
  fall: { caption: "Adam and Eve hide, and God calls to them", draw: fall },
  ark: { caption: "God keeps Noah and his family safe", draw: noah },
  rainbow: { caption: "God sets His rainbow in the clouds as a promise", draw: rainbow },
  babel: { caption: "God mixes up the language of the builders at Babel", draw: babel },
  abram: { caption: "Abram goes where God leads him", draw: abram },
  visitors: { caption: "Sarah laughs at God’s wonderful promise", draw: visitors },
  isaac: { caption: "God keeps Isaac safe", draw: moriah },
  stew: { caption: "Esau trades his birthright for stew", draw: stew },
  vegetables: { caption: "Daniel and his friends ask for vegetables", draw: vegetables },
  samson: { caption: "God makes Samson strong", draw: samson },
  kingdavid: { caption: "David dances before the Lord", draw: kingDavid },
  nathan: { caption: "David tells God he is sorry", draw: nathan },
  stars: { caption: "God promises Abram a family as many as the stars", draw: stars },
  isaacborn: { caption: "God keeps His promise, and Isaac is born", draw: isaacBorn },
  rebekah: { caption: "God leads the way to Rebekah", draw: rebekah },
  ladder: { caption: "God promises to be with Jacob wherever he goes", draw: ladder },
  brothers: { caption: "Jacob and Esau hug again", draw: brothers },
  joseph: { caption: "Joseph is taken far from home", draw: joseph },
  dreams: { caption: "Joseph explains Pharaoh’s dreams", draw: dreams },
  forgive: { caption: "Joseph forgives his brothers", draw: forgive },
  basket: { caption: "Baby Moses is kept safe", draw: babyMoses },
  bush: { caption: "God speaks to Moses from the burning bush", draw: bush },
  pharaoh: { caption: "Moses and Aaron ask Pharaoh to let God’s people go", draw: pharaoh },
  passover: { caption: "God’s people share the first Passover supper", draw: passover },
  sea: { caption: "God opens a way through the sea", draw: sea },
  miriam: { caption: "Miriam and the women sing to the Lord", draw: miriam },
  manna: { caption: "God sends bread from heaven in the desert", draw: manna },
  tablets: { caption: "God gives Moses the Ten Commandments", draw: tablets },
  jordan: { caption: "God’s people cross the Jordan on dry ground", draw: jordan },
  walls: { caption: "The walls of Jericho fall down", draw: walls },
  gideon: { caption: "God helps Gideon and his few men", draw: gideon },
  hannah: { caption: "Hannah prays, and God gives her Samuel", draw: hannah },
  samuel: { caption: "Samuel listens when God calls", draw: samuel },
  anointing: { caption: "God chooses David", draw: anointing },
  giant: { caption: "God helps David stand up to Goliath", draw: giant },
  solomon: { caption: "Solomon asks God for wisdom", draw: solomon },
  elijah: { caption: "Elijah prays, and God answers with fire", draw: elijah },
  elisha: { caption: "Elijah goes up to heaven in a whirlwind", draw: elisha },
  oil: { caption: "God fills every jar with oil for the widow", draw: oil },
  naaman: { caption: "Naaman dips seven times in the Jordan and is healed", draw: naaman },
  josiah: { caption: "King Josiah hears God’s Word read aloud", draw: josiah },
  wall: { caption: "Nehemiah and the people rebuild Jerusalem’s wall", draw: wall },
  jobfriends: { caption: "Three friends come to sit with Job in his sadness", draw: jobFriends },
  jobstorm: { caption: "God speaks to Job out of the storm", draw: jobStorm },
  jobhappy: { caption: "God blesses Job again", draw: jobHappy },
  furnace: { caption: "God keeps three friends safe in the fire", draw: furnace },
  lions: { caption: "God keeps Daniel safe from the lions", draw: lions },
  jonah: { caption: "Jonah prays, and God gives him another chance", draw: jonah },
};
