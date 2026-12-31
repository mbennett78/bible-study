// The kids' picture books for the Old Testament. Tools: js/art/picture-book.js and scenery.js.
// Each page follows its passage, in order. God is never drawn as a person.
import { bonesRattle } from "./the-prophets.js";
import { BUILDS, RIDES, ridesByNight, startToBuild } from "./the-wall-goes-up.js";
import { RISES, towerRises } from "./tower-of-babel.js";
import { DESERT_ROAD, downTheRoad } from "./on-the-road.js";
import {
  backdrop,
  onePicture,
  paint,
  pictureBook,
  put,
  someone,
  storybook,
  together,
} from "./picture-book.js";
import { FALL_SECONDS, THROW_SECONDS, giantIsDown, stoneHits } from "./goliath-falls.js";
import {
  BACKWARD_SECONDS,
  BUILD_SECONDS,
  CALM_SECONDS,
  DOVE_SECONDS,
  LIFT_SECONDS,
  RAVEN_SECONDS,
  SHUT_SECONDS,
  TOSS_SECONDS,
  building,
  comesToRest,
  doorShuts,
  doveComesBack,
  leafInHerBeak,
  doveFliesAway,
  insideTheArk,
  ravenFlies,
  tossed,
  walkingBackward,
  waterLifts,
  windAndCalm,
  FAMILY_SECONDS,
  FOOD_SECONDS,
  PARADE_SECONDS,
  ROOF_SECONDS,
  SPRINGS_SECONDS,
  WAIT_SECONDS,
  cloudsGather,
  everyKind,
  everyoneOut,
  familyGoesIn,
  gatheringFood,
  longWait,
  roofLifts,
  springsBurst,
  toldToComeOut,
  TOLD_SECONDS,
  twoByTwo,
} from "./noah-and-the-ark.js";
import {
  CROSS_SECONDS,
  OPENS_SECONDS,
  RETURNS_SECONDS,
  WOBBLE_SECONDS,
  chariotsHurry,
  everyoneCrosses,
  seaOpens,
  seaReturns,
  wheelsWobble,
} from "./red-sea.js";
import {
  CARGO_SECONDS,
  OVERBOARD_SECONDS,
  SAILS_SECONDS,
  STORM_SECONDS,
  WAKES_SECONDS,
  captainWakesHim,
  cargo,
  jonahOverboard,
  jonahTells,
  rowing,
  runsAway,
  sailorsThankful,
  theLot,
  theStorm,
} from "./jonah-at-sea.js";
import {
  VINE_SECONDS,
  WIND_SECONDS,
  WORM_SECONDS,
  godCares,
  hotWind,
  vineGrows,
  waitsAndWatches,
  wormComes,
} from "./jonah-and-the-vine.js";
import {
  DAY_SECONDS,
  DUST_SECONDS,
  GROW_SECONDS,
  LAND_SECONDS,
  LEAP_SECONDS,
  LIGHT_SECONDS,
  SWORD_SECONDS,
  dayAndNight,
  dustToMan,
  fishAndBirds,
  guardedGarden,
  landRises,
  lightComes,
  plantsGrow,
  theyLeave,
} from "./in-the-beginning.js";
import { furnace } from "./friends-in-the-fire.js";
import { burningBushStory } from "./burning-bush.js";
import { elijahStory } from "./elijah-the-prophet.js";
import { gideonStory } from "./gideon.js";
import { hannahAndSamuel } from "./hannah-and-samuel.js";
import { jacobAndEsau } from "./jacob-and-esau.js";
import { josephForgives } from "./joseph-forgives.js";
import { letMyPeopleGo } from "./let-my-people-go.js";
import { joseph } from "./joseph-the-dreamer.js";
import { wallsOfJericho } from "./walls-of-jericho.js";
import { danielAndTheLions } from "./daniel-and-the-lions.js";
import { davidIsChosen } from "./david-is-chosen.js";
import { rebekahAtTheWell } from "./rebekah-at-the-well.js";
import { ruthAndBoaz } from "./ruth-and-boaz.js";
import { wiseKingSolomon } from "./wise-king-solomon.js";
import { naamanInTheRiver } from "./naaman-in-the-river.js";
import {
  RIVER_SECONDS,
  amongTheReeds,
  heIsCrying,
  makingTheBasket,
  princessSees,
  sisterWatches,
} from "./moses-basket.js";
import { samsonStory } from "./samson.js";
import { BREAK_SECONDS, tabletsBreak } from "./tablets-break.js";
import {
  FIRE_PILLAR,
  altar,
  beam,
  dreamCloud,
  flames,
  house,
  moon,
  rain,
  shaded,
  shadow,
  starlight,
  table,
  tent,
  tower,
} from "./scenery.js";

// Changes used often: appearing, fading away. People stand in their places and never slide.
const shows = (start, end) => ({ [`0-${start}`]: [0, 0, 0], [`${end}-100`]: [0, 0, 1] });
const leaves = (start, end) => ({ [`0-${start}`]: [0, 0, 1], [`${end}-100`]: [0, 0, 0] });
const air = { shade: false };
const HOPS = {
  at: {
    "0-14": [0, 0],
    18: [0, -8],
    "22-40": [0, 0],
    44: [0, -7],
    "48-70": [0, 0],
    74: [0, -8],
    "78-100": [0, 0],
  },
}; // small jumps for joy
const town = () => backdrop("ancient_city_street");

// Six days of making (Genesis 1): light, sky, land and plants, sun, moon and stars, fish and birds,
// then the animals. "Very good" (1:31).
// Soft mist lying across the scene at height y.
const mist = (y, light) =>
  shaded(
    [
      ["#fff", light],
      ["#fff", 0],
    ],
    (soft) =>
      `${[
        [60, 130, 16],
        [200, 160, 13],
        [330, 120, 18],
      ]
        .map(([x, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${soft}"/>`)
        .join("")}`,
    { round: true },
  );
const creation = (chapter) =>
  storybook(
    chapter,
    "making",
    "Light shines over dark waters. Then come the sky, the land and the trees, the sun, moon and stars, the fish and the birds, and all the animals. Last of all, God makes people.",
    [
      {
        from: 1,
        words:
          "In the beginning everything is dark, and there is only deep water. The Spirit of God is there, over the waters.",
        seconds: 10,
        parts: [backdrop("creation_waters_spirit_hovering"), paint(mist(92, 0.2), { loop: "drift" })],
      },
      {
        from: 3,
        words: "God says, “Let there be light,” and there is light!",
        seconds: LIGHT_SECONDS,
        parts: lightComes(),
      },
      {
        from: 4,
        words:
          "God sees that the light is good. He calls the light “day,” and He calls the darkness “night.” That is the very first day.",
        seconds: 10,
        parts: [backdrop("creation_day1_light"), paint(mist(150, 0.18), { loop: "drift" })],
      },
      {
        from: 6,
        words: "On the second day, God makes the sky, with waters below it and waters above it.",
        seconds: 9,
        parts: [
          backdrop("creation_day2_sky_waters"),
          paint(mist(24, 0.3), { loop: "drift" }),
          paint(mist(176, 0.22), { loop: "float" }),
        ],
      },
      {
        from: 9,
        words:
          "On the third day, God gathers the water into one place, and up comes the dry land! He calls the land “earth” and the water “seas.”",
        seconds: LAND_SECONDS,
        parts: landRises(),
      },
      {
        from: 11,
        words: "Then God tells the land to grow plants. Up come trees with fruit, and grain, and flowers!",
        seconds: GROW_SECONDS,
        parts: plantsGrow(),
      },
      {
        from: 12,
        words: "Every plant has its own kind of seed, so that more can grow. God sees that it is good.",
        seconds: 9,
        parts: [backdrop("creation_day3_land_plants")],
      },
      {
        from: 14,
        words: "On the fourth day, God makes the sun, the moon and the stars.",
        seconds: 9,
        parts: [backdrop("creation_day4_lights")],
      },
      {
        from: 17,
        words:
          "The big light shines in the day, and the smaller light shines at night. They help us count the days and the years.",
        seconds: DAY_SECONDS,
        parts: dayAndNight(),
      },
      {
        from: 20,
        words: "On the fifth day, God fills the sea with fish and the sky with birds.",
        seconds: 10,
        parts: [backdrop("creation_day5_fish_birds")],
      },
      {
        from: 22,
        words: "God blesses them. He wants fish to fill the sea, and birds to fill the earth. Splash!",
        seconds: LEAP_SECONDS,
        parts: fishAndBirds(),
      },
      {
        from: 24,
        words:
          "On the sixth day, God makes the animals: big ones, little ones, and even the ones that crawl on the ground.",
        seconds: 11,
        parts: [
          backdrop("creation_meadow"),
          put("camel", 58, 166, 92, { loop: "breathe" }),
          put("cow", 148, 172, 84, { loop: "breathe", wait: 2 }),
          put("lion", 246, 172, 90, { loop: "breathe", wait: 1 }),
          put("donkey", 322, 172, 88, { flip: true, loop: "breathe", wait: 3 }),
          put("lamb", 104, 198, 48, HOPS),
          put("fox", 196, 198, 50, { loop: "breathe", wait: 1 }),
          put("goat", 292, 200, 54, { flip: true, loop: "breathe", wait: 2 }),
        ],
      },
      {
        from: 26,
        words:
          "Then God makes people, a man and a woman. He makes them in His own image, and He blesses them.",
        seconds: 12,
        parts: [backdrop("creation_day6_animals_people")],
      },
      {
        from: 29,
        words:
          "God gives them plants and fruit to eat. He looks at everything He has made, and it is very good!",
        seconds: 11,
        parts: [
          backdrop("creation_meadow"),
          paint(beam(180, 230)),
          put("fig_tree", 268, 186, 112, { loop: "sway", wait: 2 }),
          put("grapevine_growing", 84, 190, 84, { loop: "sway" }),
          put("wheat_and_barley", 176, 184, 82, { loop: "sway", wait: 1 }),
          put("wildflowers", 136, 200, 48, { loop: "sway" }),
          put("lamb", 218, 200, 48, HOPS),
        ],
      },
    ],
  );

// Noah and the ark (6:5-8:19). Everyone does wrong, but Noah walks with God. He builds, loads food, and
// the animals come. The LORD shuts the door, the water lifts the ark, and the storm tosses it. Then the
// wind, the mountain, the raven and the dove, and they all come out. What moves: noah-and-the-ark.js.
// Day, then evening, again and again.
const mornings = { "0-14": [0, 0, 0], "24-38": [0, 0, 1], "48-62": [0, 0, 0], "76-100": [0, 0, 1] };
const noah = (chapter) =>
  storybook(
    chapter,
    "ark",
    "Noah builds a great ark. His family loads food, and the animals come two by two. Rain clouds roll in and the ark floats on the flood, safe. A dove brings an olive leaf. Then Noah, his family and the animals come out onto dry ground.",
    [
      {
        from: { "GEN.6": 5 },
        words:
          "Long ago, people everywhere are doing bad things, all the time. They hurt each other, and it makes God very sad.",
        seconds: 10,
        parts: [
          town(),
          someone("man_green_angry", 120, { size: 112 }),
          someone("man_blue_angry", 206, { size: 110, flip: true }),
          someone("girl_scared", 292, { size: 82, flip: true }),
        ],
      },
      {
        from: { "GEN.6": 9 },
        words:
          "But Noah is different. Noah walks with God and does what is right. He has three sons: Shem, Ham and Japheth.",
        seconds: 11,
        parts: [
          backdrop("green_pasture"),
          someone("noah_praying", 104, { size: 116 }),
          someone("noah_son_green_calm", 190, { size: 108, flip: true }),
          someone("noah_son_blue_calm", 250, { size: 108, flip: true }),
          someone("noah_son_gold_calm", 312, { size: 106, flip: true }),
          put("lamb", 46, 194, 48, { loop: "breathe" }),
        ],
      },
      {
        from: { "GEN.6": 14 },
        words:
          "God tells Noah that a great flood is coming. “Make for yourself an ark of gopher wood,” He says. An ark is a very big boat!",
        seconds: 11,
        parts: [
          backdrop("hills_dusk"),
          paint(beam(180, 170)),
          someone("noah_worried_storm", 180, { size: 120 }),
        ],
      },
      {
        from: { "GEN.6": 15 },
        words:
          "Noah gets to work. The ark is huge! It has three decks, lots of rooms, a roof, and a door in the side.",
        seconds: BUILD_SECONDS,
        parts: building(),
      },
      {
        from: { "GEN.6": 21 },
        words: "God tells Noah to gather every kind of food, enough for his family and for all the animals.",
        seconds: FOOD_SECONDS,
        parts: gatheringFood(),
      },
      {
        from: { "GEN.6": 22 },
        words: "Noah does everything just as God told him. At last the great ark is finished!",
        seconds: 9,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          put("noahs_ark", 244, 184, 172),
          someone("noah_relieved_joy", 62, { size: 114 }),
          put("noah_son_green_joyful", 118, 190, 100, HOPS),
          put("noah_son_gold_joyful", 164, 196, 100, { ...HOPS, wait: 1 }),
        ],
      },
      {
        from: { "GEN.7": 4 },
        words:
          "“For seven days from now I will send rain on the earth,” God tells Noah. It will rain for forty days and forty nights.",
        seconds: CALM_SECONDS,
        parts: cloudsGather(),
      },
      {
        from: { "GEN.7": 8 },
        words: "The animals come to Noah two by two, and rain is on the way.",
        seconds: PARADE_SECONDS,
        parts: twoByTwo(),
      },
      {
        from: { "GEN.7": 9 },
        words:
          "Here come the donkeys, the lions and the foxes! Every kind of animal comes, and every kind of bird.",
        seconds: PARADE_SECONDS,
        parts: everyKind(),
      },
      {
        from: { "GEN.7": 13 },
        words: "Noah’s whole family goes into the ark, with plenty of food.",
        seconds: FAMILY_SECONDS,
        parts: familyGoesIn(),
      },
      {
        from: { "GEN.7": 16 },
        words: "When everyone is safe inside, the LORD shuts the door.",
        seconds: SHUT_SECONDS,
        parts: doorShuts(),
      },
      {
        from: { "GEN.7": 17 },
        words: "Then the flood begins! Water bursts up out of the ground, and rain pours down from the sky.",
        seconds: SPRINGS_SECONDS,
        parts: springsBurst(),
      },
      {
        from: { "GEN.7": 17 },
        words:
          "It rains for forty days and forty nights. The water gets deeper and deeper, until it lifts the ark right off the ground!",
        seconds: LIFT_SECONDS,
        parts: waterLifts(),
      },
      {
        from: { "GEN.7": 18 },
        words: "The water rises higher and higher, but the ark floats safely on top.",
        seconds: TOSS_SECONDS,
        parts: tossed(),
      },
      {
        from: { "GEN.7": 23 },
        words:
          "Water covers everything, even the tallest mountains. But Noah, his family and all the animals are safe inside the ark.",
        seconds: TOSS_SECONDS,
        parts: insideTheArk(),
      },
      {
        from: { "GEN.7": 24 },
        words:
          "Days go by, and nights go by. For 150 days there is water everywhere, and the ark floats on and on.",
        seconds: WAIT_SECONDS,
        parts: longWait(),
      },
      {
        from: { "GEN.8": 1 },
        words:
          "God remembers Noah and all the animals. He sends a wind, and the rain stops. Little by little, the water goes down.",
        seconds: CALM_SECONDS,
        parts: windAndCalm(),
      },
      {
        from: { "GEN.8": 4 },
        words: "Bump! The ark comes to rest on the mountains of Ararat.",
        seconds: CALM_SECONDS,
        parts: comesToRest(),
      },
      {
        from: { "GEN.8": 7 },
        words: "Noah opens the window and lets a raven out. It flies back and forth, back and forth.",
        seconds: RAVEN_SECONDS,
        parts: ravenFlies(),
      },
      {
        from: { "GEN.8": 8 },
        words:
          "Then Noah sends out a dove. But there is water everywhere, and no place for her to rest. So she comes back to Noah.",
        seconds: DOVE_SECONDS,
        parts: doveComesBack(),
      },
      {
        from: { "GEN.8": 10 },
        words:
          "Noah waits seven days and sends the dove out again. This time she comes back with a fresh olive leaf!",
        seconds: 10,
        parts: leafInHerBeak(),
      },
      {
        from: { "GEN.8": 12 },
        words:
          "Seven days later, he sends her out one more time. She does not come back. The water is going away!",
        seconds: DOVE_SECONDS,
        parts: doveFliesAway(),
      },
      {
        from: { "GEN.8": 13 },
        words: "Noah takes the cover off the ark and looks out. The ground is dry!",
        seconds: ROOF_SECONDS,
        parts: roofLifts(),
      },
      {
        from: { "GEN.8": 16 },
        words:
          "“Come out of the ark,” God tells Noah. It is time for his family and all the animals to come out!",
        seconds: TOLD_SECONDS,
        parts: toldToComeOut(),
      },
      {
        from: { "GEN.8": 18 },
        words:
          "Out they all come, onto dry ground! First come the people, and then the animals, one kind after another.",
        seconds: PARADE_SECONDS,
        parts: everyoneOut(),
      },
      {
        from: { "GEN.8": 20 },
        words: "Noah builds an altar to the LORD, and he worships Him there. God is pleased.",
        seconds: 9,
        parts: [
          backdrop("mountain_after_flood"),
          paint(altar(214, 184, 1)),
          paint(flames(214, 140, 0.7), { loop: "flicker" }),
          someone("noah_praying", 128, { size: 116 }),
          someone("noahs_wife_joyful", 52, { size: 104 }),
          someone("noah_son_blue_joyful", 280, { size: 106, flip: true }),
          someone("noah_daughter_teal_joyful", 328, { size: 100, flip: true }),
        ],
      },
      {
        from: { "GEN.8": 22 },
        words:
          "There will always be a time to plant and a time to pick, God says. There will be cold and heat, summer and winter, day and night.",
        seconds: 14,
        parts: [
          backdrop("green_pasture"),
          put("wheat_and_barley", 60, 194, 92, { loop: "sway" }),
          put("wheat_and_barley", 308, 194, 92, { loop: "sway", wait: 2 }),
          someone("boy_standing", 150, { size: 86 }),
          someone("young_woman_standing_gold", 212, { size: 106, flip: true }),
          paint(shadow(0.55), { at: mornings }),
          paint(starlight(20, 60), { at: mornings }),
          paint(moon(300, 34), { at: mornings }),
        ],
      },
    ],
  );

// God shows Abram the stars: so many will his children be (15:5).
const stars = (chapter) =>
  storybook(
    chapter,
    "stars",
    "Abram stands outside his tent at night and looks up. The sky fills with more stars than anyone could count.",
    [
      {
        from: 1,
        words: "Abram talks with God in the night. He has no children of his own.",
        seconds: 7,
        parts: [
          backdrop("hills_dusk"),
          paint(tent(276, 174, 1.1)),
          someone("abraham_sad", 128, { talks: true }),
        ],
      },
      {
        from: 5,
        words: "God shows him the stars. That is how big Abram’s family will be!",
        seconds: 12,
        parts: [backdrop("abraham_stars_descendants")],
      },
    ],
  );

// Isaac is born to Abraham and Sarah in their old age; she says God has made her laugh (21:1-6).
const isaacBorn = (chapter) =>
  storybook(
    chapter,
    "isaacborn",
    "Abraham and Sarah are very old. At last they hold their baby boy, Isaac, and they are full of joy. Later Hagar and her son Ishmael are thirsty in the desert, and God shows her a well of water.",
    [
      {
        from: 1,
        words: "Abraham and Sarah are very old, and they have waited a long time for God’s promise.",
        seconds: 7,
        parts: [
          backdrop("hills_dusk"),
          paint(tent(282, 178, 1.15)),
          put("olive_tree", 40, 164, 96, { loop: "sway" }),
          someone("abraham_sad", 118),
          someone("sarah_older_neutral", 196),
        ],
      },
      {
        from: 3,
        words: "At last baby Isaac is here, and Sarah laughs with joy.",
        seconds: 13,
        parts: [
          backdrop("green_pasture"),
          someone("abraham", 92, { size: 114, hops: true }),
          someone("sarah_infant_isaac", 268, { flip: true, size: 122 }),
          put("lamb", 332, 196, 44, { loop: "breathe" }),
        ],
      },
      {
        from: 17,
        words: "God hears the boy. He shows Hagar a well of water, and she gives Ishmael a drink.",
        seconds: 11,
        parts: [backdrop("hagar_ishmael_well")],
      },
    ],
  );

// Jacob bows, afraid of the brother he had wronged. Esau runs to meet him, and they weep (33:1-4).
const brothers = (chapter) =>
  storybook(
    chapter,
    "brothers",
    "Jacob comes slowly toward his brother Esau, worried. Esau runs to meet him, and the two brothers hug.",
    [
      {
        from: 1,
        words: "Jacob comes to meet his brother Esau, and he bows down low.",
        seconds: 8,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          someone("rachel_worried", 40, { size: 88 }),
          someone("leah_worried", 96, { size: 88 }),
          someone("jacob_sad", 172, { bows: true }),
          someone("esau_reunion", 316, { flip: true, y: 176, size: 74, comes: 1 }),
        ],
      },
      {
        from: 4,
        words: "Esau runs to meet him! The two brothers hug, and they cry.",
        seconds: 14,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          someone("esau_reunion", 206, { flip: true, size: 114 }),
          someone("jacob", 152, { size: 112, asleep: true }),
          someone("rachel_joyful", 44, { size: 88, hops: true }),
          someone("leah_joyful", 94, { size: 88, hops: true }),
          put("lamb", 300, 194, 52, { loop: "breathe" }),
        ],
      },
    ],
  );

// A mother hides her baby in a basket among the reeds, and his sister watches (2:3-4). Pharaoh's
// daughter finds him crying and is sorry for him (2:5-6), and his own mother nurses him (2:8-9).
const babyMoses = (chapter) =>
  storybook(
    chapter,
    "basket",
    "A mother sets her baby in a basket among the reeds, sad to let him go, while his sister watches. The king's daughter finds the baby. His own mother gets to care for him.",
    [
      {
        from: 1,
        words:
          "A Hebrew mother has a beautiful baby boy. Pharaoh wants to hurt the baby boys, so she hides him for three months. Shh!",
        seconds: 10,
        parts: [
          backdrop("home_night"),
          someone("young_woman_worried_plum", 126, { size: 118 }),
          put("baby_in_basket", 208, 197, 80, { loop: "breathe" }),
          someone("girl_standing", 284, { size: 90, flip: true }),
        ],
      },
      {
        from: 3,
        words:
          "Soon he is too big to hide. So she takes a basket made of reeds and covers it with tar, to keep the water out.",
        seconds: 10,
        parts: makingTheBasket(),
      },
      {
        from: 3,
        words: "She lays her baby in the basket and sets it among the reeds by the river.",
        seconds: RIVER_SECONDS,
        parts: amongTheReeds(),
      },
      {
        from: 4,
        words: "His sister stands a little way off and watches. What will happen to him?",
        seconds: RIVER_SECONDS,
        parts: sisterWatches(),
      },
      {
        from: 5,
        words:
          "Pharaoh’s daughter comes down to the river to bathe. She sees the basket in the reeds, and she sends her servant to get it.",
        seconds: RIVER_SECONDS,
        parts: princessSees(),
      },
      {
        from: 6,
        words:
          "She opens it, and there is a baby, and he is crying! She feels sorry for him. “This is one of the Hebrew children,” she says.",
        seconds: RIVER_SECONDS,
        parts: heIsCrying(),
      },
      {
        from: 7,
        words:
          "His sister has an idea! She asks if she should find a Hebrew woman to feed the baby. “Go ahead,” Pharaoh’s daughter tells her.",
        seconds: 10,
        parts: [
          backdrop("nile_bank"),
          put("palm_tree", 340, 156, 126, { loop: "sway" }),
          someone("esther", 116, { size: 124 }),
          put("baby_in_basket", 184, 197, 76, { loop: "breathe" }),
          someone("girl_joyful", 252, { size: 96, flip: true }),
        ],
      },
      {
        from: 8,
        words:
          "The girl runs and gets the baby’s own mother! Now she can take care of him, and Pharaoh’s daughter will even pay her.",
        seconds: 11,
        parts: [
          backdrop("nile_bank"),
          put("palm_tree", 340, 156, 126, { loop: "sway" }),
          put("palm_tree", 296, 142, 92, { loop: "sway", wait: 3 }),
          someone("esther", 96, { size: 122 }),
          someone("girl_joyful", 316, { size: 96, flip: true }),
          someone("young_woman_joyful_plum", 236, { flip: true, size: 110 }),
          put("baby_in_basket", 166, 197, 76, { loop: "breathe" }),
        ],
      },
      {
        from: 10,
        words:
          "When he is older, his mother brings him to Pharaoh’s daughter, and he becomes her son. She names him Moses. “I drew him out of the water,” she says.",
        seconds: 11,
        parts: [
          backdrop("egypt_hall"),
          someone("young_woman_standing_plum", 88, { size: 112 }),
          someone("samuel_boy", 164, { size: 74, y: 192 }),
          someone("esther", 246, { size: 124, flip: true }),
        ],
      },
    ],
  );

// Trapped at the sea and afraid (14:9-12), Moses stretches out his hand and the water stands like a
// wall on each side (14:21-22). In the morning they are safe on the far shore (14:29-30).
const sea = (chapter) =>
  storybook(
    chapter,
    "redsea",
    "God's people are afraid. The sea is in front of them and chariots are behind. Moses lifts his staff, and the sea opens like two walls of water. Everyone walks through on dry ground and is safe. Then the water comes back.",
    [
      {
        from: 5,
        words:
          "The king of Egypt changes his mind. “What have we done?” he says. He wants God’s people back.",
        seconds: 9,
        parts: [
          backdrop("palace_throne"),
          someone("pharaoh_angry", 128, { size: 132 }),
          someone("man_blue_sad", 250, { size: 108, flip: true }),
        ],
      },
      {
        from: 7,
        words:
          "He takes his whole army with him, and 600 of his best chariots. They hurry after God’s people!",
        seconds: 10,
        parts: chariotsHurry(),
      },
      {
        from: 10,
        words: "The sea is in front of God’s people, and Pharaoh’s army is behind. They are very afraid.",
        seconds: 9,
        parts: [
          backdrop("lake_dawn"),
          put("chariot", 42, 150, 50, { flip: false }),
          put("horse", 84, 150, 40, { loop: "breathe" }),
          someone("man_green_sad", 120, { size: 94 }),
          someone("moses_staff_solemn", 228, { size: 106 }),
          someone("young_woman_worried_rust", 60, { size: 94 }),
          someone("old_woman_grieving", 172, { size: 92 }),
        ],
      },
      {
        from: 13,
        words:
          "“Do not be afraid,” Moses tells them. “The LORD will fight for you; you need only to be still.”",
        seconds: 10,
        parts: [
          backdrop("lake_dawn"),
          someone("moses_staff_solemn", 104, { size: 120 }),
          someone("young_woman_worried_rust", 200, { size: 100, flip: true }),
          someone("boy_standing", 246, { size: 80, flip: true }),
          someone("man_green_sad", 298, { size: 104, flip: true }),
        ],
      },
      {
        from: 19,
        words:
          "The tall cloud moves behind God’s people. It stands between them and the army all night, and it gives light in the dark.",
        seconds: 12,
        parts: [
          backdrop("desert_night"),
          put("chariot", 44, 168, 50),
          put("horse", 84, 168, 42, { loop: "breathe" }),
          paint(FIRE_PILLAR, { loop: "flicker", at: { 0: [-46], 100: [-104] } }),
          someone("man_green", 236, { size: 104 }),
          someone("girl_standing", 282, { size: 78, flip: true }),
          someone("young_woman_standing_blue", 326, { size: 100, flip: true }),
        ],
      },
      {
        from: 21,
        words:
          "Moses stretches out his hand over the sea. All night long, the LORD pushes the water back with a strong wind.",
        seconds: OPENS_SECONDS,
        parts: seaOpens(),
      },
      {
        from: 22,
        words: "God opens the sea like two walls of water, and everyone walks through on dry ground.",
        seconds: CROSS_SECONDS,
        parts: everyoneCrosses(),
      },
      {
        from: 23,
        words: "Pharaoh’s army follows them into the sea with horses and chariots.",
        seconds: 10,
        parts: [backdrop("red_sea_chariots_pursue")],
      },
      {
        from: 25,
        words:
          "God makes the chariot wheels wobble. The soldiers say that “the LORD is fighting for them,” and they want to turn back!",
        seconds: WOBBLE_SECONDS,
        parts: wheelsWobble(),
      },
      {
        from: 26,
        words: "In the morning, Moses stretches out his hand again. The walls of water come crashing down!",
        seconds: RETURNS_SECONDS,
        parts: seaReturns(),
      },
      {
        from: 28,
        words: "The water covers the whole army. God has saved His people.",
        seconds: 11,
        parts: [backdrop("red_sea_waters_return")],
      },
      {
        from: 31,
        words: "The people see how powerful the LORD is. They trust Him, and they trust Moses too.",
        seconds: 9,
        parts: [
          backdrop("lake_dawn"),
          paint(beam(180, 170)),
          someone("moses_staff_solemn", 92, { size: 116 }),
          someone("old_man_joyful", 168, { size: 104 }),
          someone("girl_joyful", 218, { size: 80, flip: true }),
          someone("young_woman_joyful_gold", 268, { size: 102, flip: true }),
          someone("youth_rust", 320, { size: 94, flip: true }),
        ],
      },
    ],
  );

// Miriam takes her tambourine, and all the women dance and sing to the Lord (15:20-21).
const miriam = () =>
  pictureBook(
    "miriam",
    "Safe beside the sea, Miriam plays her tambourine. The women dance and sing to thank God.",
    [
      {
        seconds: 16,
        parts: [
          backdrop("lake_dawn"),
          put("palm_tree", 28, 168, 112, { loop: "sway" }),
          someone("moses_staff_solemn", 316, { y: 180, size: 88, flip: true }),
          someone("young_woman_joyful_plum", 78, { size: 108 }),
          someone("young_woman_joyful_blue", 262, { flip: true, size: 108 }),
          someone("miriam", 172, { size: 136 }),
        ],
      },
    ],
  );

// The priests carry the ark of the covenant into the full river, and the water stops (3:14-17).
const jordan = (chapter) =>
  storybook(
    chapter,
    "jordan",
    "The Jordan River is full to its banks. Priests step in carrying the ark of the covenant, the water stops, and all the people walk across on dry ground.",
    [
      {
        from: 1,
        words: "The river is in the way. The priests go first, carrying the ark of the covenant.",
        seconds: 8,
        parts: [
          backdrop("nile_shore"),
          someone("man_blue", 66, { y: 190, size: 100, comes: -1 }),
          someone("elder_red", 206, { y: 190, size: 100, comes: -1 }),
          put("ark_of_the_covenant", 136, 182, 84, { ...air, comes: -1 }),
          someone("joshua_armored_neutral", 288, { y: 192, size: 106, flip: true }),
        ],
      },
      {
        from: 14,
        words: "When the priests step in, the water stops flowing.",
        seconds: 10,
        parts: [backdrop("jordan_crossing_ark")],
      },
      {
        from: 17,
        words: "The priests stand still in the middle, and all the people cross on dry ground.",
        seconds: 14,
        parts: [
          backdrop("wilderness_desert_road"),
          put("parted_sea_right_wall", 330, 192, 150, { ...air, wide: true }),
          someone("man_blue", 116, { y: 150, size: 76 }),
          someone("elder_red", 226, { y: 150, size: 76 }),
          put("ark_of_the_covenant", 172, 146, 64, air),
          someone("joshua_armored_neutral", 60, { size: 96 }),
          someone("youth_rust", 128, { size: 84, goes: 1 }),
          someone("young_woman_standing_gold", 196, { size: 88, goes: 1 }),
          put("lamb", 244, 197, 42, { loop: "breathe", goes: 1 }),
        ],
      },
    ],
  );

// Jonah sails the other way; a storm (1:3-4). A great fish swallows him, and he prays (1:17-2:1). On
// dry land (2:10) he goes to Nineveh, and the people turn from doing wrong (3:3-10).
const jonah = (chapter) =>
  storybook(
    chapter,
    "jonah",
    "Jonah runs away from God on a ship, and a storm comes. A great fish swallows him, and inside it he prays. God brings him back to land, and Jonah tells the city of Nineveh to turn back to God. They listen.",
    [
      {
        from: { "JON.1": 1 },
        words: "God tells Jonah to go to the big city of Nineveh. The people there are doing wrong.",
        seconds: 9,
        parts: [backdrop("hills_dusk"), paint(beam(180, 170)), someone("jonah", 180, { size: 118 })],
      },
      {
        from: { "JON.1": 3 },
        words:
          "But Jonah runs away from God. He finds a ship that is going the other way, and he gets on it.",
        seconds: SAILS_SECONDS,
        parts: runsAway(),
      },
      {
        from: { "JON.1": 4 },
        words:
          "God sends a great wind. The storm is so strong that the ship could break apart! The sailors are very afraid.",
        seconds: STORM_SECONDS,
        parts: theStorm(),
      },
      {
        from: { "JON.1": 5 },
        words:
          "The sailors throw their jars and baskets into the sea, to make the ship lighter. And where is Jonah? He is fast asleep down below!",
        seconds: CARGO_SECONDS,
        parts: cargo(),
      },
      {
        from: { "JON.1": 6 },
        words: "The captain finds him. “How can you sleep?” he asks. “Get up and call upon your God.”",
        seconds: WAKES_SECONDS,
        parts: captainWakesHim(),
      },
      {
        from: { "JON.1": 7 },
        words:
          "The sailors cast lots, to find out why the storm has come. The lot falls on Jonah. It is because he ran away from God.",
        seconds: STORM_SECONDS,
        parts: theLot(),
      },
      {
        from: { "JON.1": 9 },
        words:
          "Jonah says he worships the LORD, “who made the sea and the dry land.” Throw me in, he says, and the sea will grow calm.",
        seconds: STORM_SECONDS,
        parts: jonahTells(),
      },
      {
        from: { "JON.1": 13 },
        words:
          "The sailors do not want to do that. They row as hard as they can! But the storm only gets worse.",
        seconds: STORM_SECONDS,
        parts: rowing(),
      },
      {
        from: { "JON.1": 15 },
        words: "So they pick Jonah up and throw him into the sea. And the wild sea grows calm!",
        seconds: OVERBOARD_SECONDS,
        parts: jonahOverboard(),
      },
      {
        from: { "JON.1": 16 },
        words: "The sailors see how great the LORD is, and they make promises to Him.",
        seconds: SAILS_SECONDS,
        parts: sailorsThankful(),
      },
      {
        from: { "JON.1": 17 },
        words: "The LORD sends a great fish, and it swallows Jonah.",
        seconds: 9,
        parts: [backdrop("jonah_great_fish")],
      },
      {
        from: { "JON.2": 1 },
        words: "Inside the fish, Jonah prays to God. He is there for three days and three nights.",
        seconds: 10,
        parts: [backdrop("jonah_prays_in_fish")],
      },
      {
        from: { "JON.2": 10 },
        words: "God speaks to the fish, and it brings Jonah back to dry land.",
        seconds: 9,
        parts: [backdrop("jonah_on_shore")],
      },
      {
        from: { "JON.3": 1 },
        words: "God sends Jonah again, and this time he goes. He warns the people of Nineveh.",
        seconds: 10,
        parts: [backdrop("jonah_nineveh_warning")],
      },
      {
        from: { "JON.3": 5 },
        words:
          "The people of Nineveh believe God. Even the king takes off his robe and sits in ashes. They turn away from doing wrong, and God forgives them.",
        seconds: 12,
        parts: [backdrop("nineveh_repentance")],
      },
      {
        from: { "JON.4": 1 },
        words:
          "Jonah is angry that God was kind to Nineveh. He goes outside the city, makes a little shelter, and waits to see what will happen.",
        seconds: 10,
        parts: waitsAndWatches(),
      },
      {
        from: { "JON.4": 6 },
        words: "God makes a leafy vine grow up over Jonah, to give him shade. Jonah is so happy with it!",
        seconds: VINE_SECONDS,
        parts: vineGrows(),
      },
      {
        from: { "JON.4": 7 },
        words: "But early the next day, God sends a little worm. It nibbles the vine, and the vine dries up.",
        seconds: WORM_SECONDS,
        parts: wormComes(),
      },
      {
        from: { "JON.4": 8 },
        words:
          "A hot wind blows, and the sun beats down on Jonah’s head. Now he is angry about the vine, too.",
        seconds: WIND_SECONDS,
        parts: hotWind(),
      },
      {
        from: { "JON.4": 10 },
        words:
          "God tells Jonah: You cared about a plant that you did not even grow. “So should I not care about the great city of Nineveh,” with all its people and animals?",
        seconds: 12,
        parts: godCares(),
      },
    ],
  );

// Eve listens to the serpent and they eat what God had told them not to (3:1-6). They hide among
// the trees, and God calls to them (3:8-9).
// The serpent's tongue flicks in and out now and then.
const tongue = `<path class="pb-tongue" d="M253.6 32.4 l -1.6 3.6 l -2 1.4 m 2 -1.4 l .4 2.4" fill="none" stroke="#b3262a" stroke-width=".9" stroke-linecap="round"/>`;
const fall = (chapter) =>
  storybook(
    chapter,
    "hiding",
    "In the garden, a serpent tricks Eve, and she and Adam eat the fruit God told them not to eat. They cover themselves with fig leaves, and they hide. God comes and calls to them. He makes them clothes, and they have to leave the garden.",
    [
      {
        from: 1,
        words:
          "The serpent is trickier than all the other animals. “Did God really say, ‘You must not eat from any tree in the garden?’” he asks the woman.",
        seconds: 11,
        parts: [
          backdrop("garden_eden_four_rivers"),
          put("fruit_tree", 262, 186, 166, { loop: "sway" }),
          put("serpent", 246, 200, 66, { loop: "sway", wait: 1 }),
          someone("eve_bare", 118, { size: 114 }),
          put("tree_grove", 118, 212, 112, air),
        ],
      },
      {
        from: 2,
        words:
          "“We may eat the fruit of the trees of the garden,” she says. But God has told them not to eat from the tree in the middle, or they will die.",
        seconds: 11,
        parts: [
          backdrop("garden_eden_four_rivers"),
          put("serpent", 292, 196, 82, { loop: "sway" }),
          someone("eve_bare", 126, { size: 120 }),
          put("tree_grove", 126, 212, 112, air),
          put("wildflowers", 206, 200, 54, { loop: "sway" }),
        ],
      },
      {
        from: 4,
        words:
          "“You will not surely die,” the serpent says. That is a lie! He tells her that the fruit will make her like God.",
        seconds: 10,
        parts: [
          backdrop("eden_serpent"),
          paint(tongue),
          put("tree_grove", 56, 210, 112, air),
          put("tree_grove", 148, 214, 112, air),
        ],
      },
      {
        from: 6,
        words:
          "The fruit looks so good. Eve takes some and eats it. She gives some to Adam, and he eats it too.",
        seconds: 10,
        parts: [
          backdrop("garden_eden_four_rivers"),
          put("fruit_tree", 60, 184, 158, { loop: "sway" }),
          someone("eve_with_fruit", 158, { size: 116 }),
          someone("adam_bare", 262, { size: 118, flip: true }),
          put("tree_grove", 158, 225, 112, air),
          put("tree_grove", 262, 212, 112, air),
        ],
      },
      {
        from: 7,
        words:
          "Right away, everything feels different. They see that they have no clothes on, so they sew fig leaves together to cover themselves.",
        seconds: 11,
        parts: [backdrop("eden_after_fall", { hush: true })],
      },
      {
        from: 8,
        words: "Then they hear God in the garden. They are afraid, and they hide among the trees.",
        seconds: 13,
        parts: [
          backdrop("hills_dusk"),
          put("tree_grove", 60, 176, 130, { loop: "sway" }),
          put("tree_grove", 316, 172, 120, { loop: "sway", wait: 2 }),
          paint(beam(60, 120), { at: shows(30, 60) }),
          someone("adam_sad", 164, { ...air, size: 100 }),
          someone("eve_empty_hands_sad", 226, { ...air, size: 98 }),
          put("tree_grove", 196, 206, 92, air),
          put("grass", 130, 202, 74, { ...air, loop: "sway" }),
          put("grass", 264, 202, 74, { ...air, loop: "sway", wait: 2 }),
        ],
      },
      {
        from: 9,
        words: "“Where are you?” God calls. Adam says that he was afraid, so he hid.",
        seconds: 11,
        parts: [
          backdrop("hills_dusk"),
          put("tree_grove", 60, 176, 130, { loop: "sway" }),
          put("tree_grove", 316, 172, 120, { loop: "sway", wait: 2 }),
          paint(beam(180, 170)),
          someone("adam_sad", 150, { size: 116 }),
          someone("eve_empty_hands_sad", 226, { size: 112 }),
          put("grass", 270, 202, 66, { ...air, loop: "sway" }),
        ],
      },
      {
        from: 11,
        words:
          "God asks if they ate from the tree. Adam says Eve gave him the fruit. Eve says, “The serpent deceived me.”",
        seconds: 11,
        parts: [
          backdrop("hills_dusk"),
          paint(beam(140, 170)),
          someone("adam_sad", 96, { size: 116 }),
          someone("eve_empty_hands_sad", 176, { size: 112 }),
          put("serpent", 292, 198, 70, { loop: "sway" }),
        ],
      },
      {
        from: 14,
        words:
          "God tells the serpent that it will crawl in the dust from now on. One day, a child from the woman’s family will crush its head.",
        seconds: 11,
        parts: [
          backdrop("desert_dusk"),
          paint(beam(180, 150)),
          put("serpent", 180, 198, 92, { loop: "sway" }),
          put("stones_bare", 62, 200, 70),
          put("grass", 300, 202, 66, { loop: "sway" }),
        ],
      },
      {
        from: 17,
        words:
          "Now life will be harder, God tells them. Thorns will grow, and Adam will have to work hard for their food.",
        seconds: 10,
        parts: [
          backdrop("desert_road_dawn"),
          someone("adam_sad", 142, { size: 116 }),
          someone("eve_empty_hands_sad", 214, { size: 112 }),
          put("grass", 62, 200, 78, { loop: "sway" }),
          put("grass", 292, 200, 82, { loop: "sway", wait: 2 }),
          put("stones_bare", 330, 202, 62),
        ],
      },
      {
        from: 21,
        words:
          "But God still takes care of them. He makes warm clothes of animal skin for Adam and Eve, and He dresses them.",
        seconds: 11,
        parts: [
          backdrop("green_pasture"),
          paint(beam(180, 190)),
          someone("adam_skins", 142, { size: 120 }),
          someone("eve_skins", 220, { size: 116 }),
        ],
      },
      {
        from: 23,
        words: "Then Adam and Eve have to leave the beautiful garden. God sends them out to work the ground.",
        seconds: SWORD_SECONDS,
        parts: theyLeave(),
      },
      {
        from: 24,
        words:
          "God puts angels called cherubim by the garden, with a sword of fire that turns every way. They guard the way to the tree of life.",
        seconds: SWORD_SECONDS,
        parts: guardedGarden(),
      },
    ],
  );

// Noah builds an altar (8:20), and God's bow in the cloud is the sign of His promise (9:12-16).
const rainbow = (chapter) =>
  storybook(
    chapter,
    "bow",
    "Noah and his family stand on dry ground, and God blesses them. God puts a rainbow in the clouds, the sign of His promise never to flood the whole earth again.",
    [
      {
        from: 1,
        words: "Noah and his family are safe on dry ground, and God blesses them.",
        seconds: 9,
        parts: [
          backdrop("mountain_after_flood"),
          paint(altar(180, 180, 0.8)),
          paint(flames(180, 142, 0.5), { loop: "flicker" }),
          someone("noah_praying", 104, { size: 104 }),
          someone("noahs_wife_joyful", 40, { size: 98 }),
          someone("noah_son_green_joyful", 250, { flip: true, size: 102 }),
          someone("noah_daughter_green_joyful", 316, { size: 96, flip: true }),
        ],
      },
      {
        from: 8,
        words:
          "God makes a promise to Noah, to his family, and to every living creature. “Never again will there be a flood to destroy the earth.”",
        seconds: 11,
        parts: [
          backdrop("mountain_after_flood"),
          paint(beam(180, 190)),
          put("camel", 42, 180, 84, { loop: "breathe" }),
          someone("noah_relieved_joy", 128, { size: 114 }),
          someone("noahs_wife_joyful", 192, { size: 100 }),
          someone("noah_son_gold_joyful", 246, { size: 104, flip: true }),
          put("lamb", 292, 196, 48, HOPS),
          put("fox", 330, 194, 52, { flip: true, loop: "breathe" }),
        ],
      },
      {
        from: 12,
        words:
          "God puts a rainbow in the clouds. It is the sign of His promise never to flood the whole earth again.",
        seconds: 12,
        parts: [backdrop("noah_rainbow")],
      },
      {
        from: 20,
        words:
          "After the flood, Noah becomes a farmer. He plants a vineyard, and big bunches of grapes grow there.",
        seconds: 10,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          ...[186, 252, 318].map((x, i) =>
            put("grapevine_growing", x, 190 - (i % 2) * 8, 92, { loop: "sway", wait: i * 1.7 }),
          ),
          someone("noah_relieved_joy", 98, { size: 116 }),
        ],
      },
      {
        from: 21,
        words: "One day Noah drinks too much wine. He falls fast asleep in his tent, and he needs a cover.",
        seconds: 10,
        parts: [
          backdrop("hills_dusk"),
          paint(tent(180, 176, 1.25)),
          put("grapevine_growing", 50, 190, 88, { loop: "sway" }),
        ],
      },
      {
        from: 22,
        words: "Noah’s son Ham sees him there. Ham goes out and tells his two brothers, Shem and Japheth.",
        seconds: 10,
        parts: [
          backdrop("hills_dusk"),
          paint(tent(302, 174, 1)),
          someone("noah_son_gold_calm", 218, { size: 110, flip: true }),
          someone("noah_son_green_frightened", 74, { size: 112 }),
          someone("noah_son_blue_nervous", 138, { size: 112 }),
        ],
      },
      {
        from: 23,
        words:
          "Shem and Japheth lay a big cloak across their shoulders. They walk into the tent backward, so that they will not look.",
        seconds: BACKWARD_SECONDS,
        parts: walkingBackward(),
      },
      {
        from: 23,
        words:
          "They cover their father, and they keep their faces turned away. That is how they show him respect.",
        seconds: 11,
        parts: [backdrop("noah_tent")],
      },
      {
        from: 24,
        words:
          "When Noah wakes up, he learns what happened. He is upset about what Ham did. He asks God to bless Shem and Japheth.",
        seconds: 11,
        parts: [
          backdrop("desert_road_dawn"),
          paint(tent(52, 172, 0.9)),
          someone("noah_angry", 118, { size: 116 }),
          someone("noah_son_gold_embarrassed", 196, { size: 108, flip: true }),
          someone("noah_son_green_calm", 266, { size: 110, flip: true }),
          someone("noah_son_blue_calm", 322, { size: 110, flip: true }),
        ],
      },
      {
        from: 28,
        words: "Noah lives for a long, long time after the flood. He is 950 years old when he dies.",
        seconds: 10,
        parts: [
          backdrop("hills_dusk"),
          put("olive_tree", 306, 168, 120, { loop: "sway" }),
          someone("noah_praying", 168, { size: 118 }),
        ],
      },
    ],
  );

// They build a tower to make a name for themselves; God mixes up their language, and they scatter
// (11:4-9).
const babel = (chapter) =>
  storybook(
    chapter,
    "babel",
    "People build a tall tower to make themselves famous. God mixes up their language, and they cannot understand one another. They stop building and go off in every direction.",
    [
      {
        from: 1,
        words: "People build a tall tower to make themselves famous.",
        seconds: RISES,
        parts: towerRises(),
      },
      {
        from: 5,
        words:
          "God mixes up their language. They cannot understand one another, and they scatter in every direction.",
        seconds: 12,
        parts: [
          backdrop("desert_dusk"),
          paint(tower(184, 174, 4)),
          ...[
            ["man_green_sad", 60, false],
            ["youth_rust_sad", 116, false],
            ["joshua_sad", 252, true],
            ["young_woman_worried_rust", 312, true],
          ].map(([n, x, flip]) => someone(n, x, { flip: !flip, size: 92 })),
          ...[
            [92, "△ ○"],
            [168, "□ ~"],
            [246, "◇ +"],
            [306, "∩ ∴"],
          ].map(([x, t], i) =>
            paint(
              `<path d="M${x - 24} 46 q 0 -16 24 -16 t 24 16 t -24 16 q -4 0 -8 -1 l -8 10 l 1 -13 q -9 -4 -9 -12" fill="#fff" stroke="#5b3a1e" stroke-width="1.8"/><text x="${x}" y="52" font-size="17" text-anchor="middle" fill="#5b3a1e">${t}</text>`,
              { at: { "0-6": [0, 0, 0], [`${12 + i * 4}-34`]: [0, 0, 1], "42-100": [0, 0, 0] } },
            ),
          ),
        ],
      },
    ],
    0,
  );

// Jacob meets Rachel, is tricked by Laban, and marries her too (Genesis 29:9-30).
const rachel = (chapter) =>
  storybook(
    chapter,
    "rachel",
    "Jacob meets Rachel at a well. He works seven years to marry her, but her father gives him Leah instead. Then he marries Rachel too, and works seven more years.",
    [
      {
        from: 1,
        words: "Jacob comes to a well. He rolls away the stone and gives water to Rachel’s sheep.",
        seconds: 10,
        parts: [backdrop("jacob_meets_rachel")],
      },
      {
        from: 21,
        words:
          "Jacob has worked seven years to marry Rachel. But her father Laban tricks him and gives him her sister Leah.",
        seconds: 11,
        parts: [backdrop("jacob_leah_wedding")],
      },
      {
        from: 28,
        words: "Then Jacob marries Rachel too, and he works seven more years for Laban.",
        seconds: 10,
        parts: [backdrop("jacob_rachel_wedding")],
      },
    ],
  );

// The people grumble, hungry in the desert (16:2-3). In the morning bread from God lies on the
// ground, thin as frost, and each one gathers enough (16:13-18).
const manna = (chapter) =>
  storybook(
    chapter,
    "manna",
    "God's people are hungry in the desert. In the evening God sends quail, small birds to eat. In the morning small white flakes cover the ground. It is bread from God, and everyone gathers enough to eat.",
    [
      {
        from: 1,
        words: "God’s people are hungry in the desert, and they grumble.",
        seconds: 8,
        parts: [
          backdrop("desert_dusk"),
          paint(tent(308, 168, 0.95)),
          someone("man_green_sad", 74, { size: 104, talks: true }),
          someone("moses_staff_solemn", 238, { flip: true, size: 108 }),
          someone("youth_rust_sad", 130, { size: 90, talks: true, start: 3 }),
          someone("young_woman_worried_rust", 182, { size: 102 }),
        ],
      },
      {
        from: 13,
        words: "That evening God sends quail, and the birds cover the camp.",
        seconds: 10,
        parts: [backdrop("quail_evening")],
      },
      {
        from: 14,
        words:
          "In the morning, small white flakes cover the ground. It is bread from God, and everyone gathers enough to eat.",
        seconds: 12,
        parts: [backdrop("manna_morning")],
      },
    ],
  );

// Thunder and cloud on Mount Sinai (19:16-20); Moses comes down with the two tablets (34:29).
const tablets = () =>
  pictureBook(
    "tablets",
    "Thunder and thick clouds cover Mount Sinai, and the people tremble. God gives Moses the Ten Commandments on two stone tablets, and Moses carries them down to the people.",
    [
      {
        seconds: 11,
        parts: [
          backdrop("desert_night"),
          put("mount_sinai", 190, 176, 168, { ...air, wide: true }),
          paint(beam(190, 90), { at: shows(25, 50) }),
          someone("moses_kneeling_prayer", 190, { ...air, y: 74, size: 46, at: shows(30, 48) }),
          paint(rain, { loop: "rain" }),
          someone("man_green_sad", 60, { size: 88 }),
          someone("youth_rust_sad", 112, { size: 78 }),
          someone("young_woman_worried_rust", 316, { size: 90, flip: true }),
        ],
      },
      {
        seconds: 12,
        parts: [
          backdrop("desert_road_dawn"),
          put("mount_sinai", 256, 158, 140, { ...air, wide: true }),
          paint(beam(180, 130)),
          someone("moses_reading_tablets", 180, { size: 120 }),
          someone("man_green", 62, { size: 98 }),
          someone("joshua", 300, { flip: true, size: 100 }),
          someone("young_woman_standing_plum", 112, { size: 78 }),
        ],
      },
    ],
  );

// A widow is about to lose her sons (4:1). She pours, and the oil fills every jar (4:3-7).
const oil = (chapter) =>
  storybook(
    chapter,
    "oil",
    "A widow may lose her two sons, for she cannot pay what she owes. Elisha tells her to borrow empty jars. She pours her little bit of oil, and it fills every jar.",
    [
      {
        from: 1,
        words: "A widow cannot pay what she owes, and she may lose her two sons.",
        seconds: 9,
        parts: [
          backdrop("flat_roof_home"),
          someone("elisha", 240, { flip: true, size: 110 }),
          someone("young_woman_crying_rust", 122, { mood: "cry", size: 110, talks: true }),
          someone("samuel_boy_sad", 36, { size: 74 }),
          someone("isaac_sad", 188, { size: 70, y: 180 }),
        ],
      },
      {
        from: 5,
        words: "She pours her little bit of oil, and it fills every jar.",
        seconds: 14,
        parts: [
          backdrop("home_room"),
          someone("young_woman_standing_rust", 92, { size: 110 }),
          someone("samuel_boy", 330, { size: 80, y: 172 }),
          someone("isaac", 196, { size: 78, y: 170 }),
          ...[160, 198, 236, 274, 312].flatMap((x, i) => [
            put("water_pitcher", x, 198, 48),
            paint(
              `<ellipse cx="${x - 4}" cy="153" rx="9" ry="3.2" fill="#f2c94c"/><path d="M${x - 4} 144 v-10 M${x - 13} 147 l-5 -7 M${x + 5} 147 l5 -7" stroke="#ffe680" stroke-width="2.4" stroke-linecap="round"/>`,
              { at: shows(12 + i * 13, 20 + i * 13) },
            ),
          ]),
        ],
      },
    ],
  );

// Nehemiah looks at the broken wall by night (2:12-15), then everyone helps build it (2:17-18; 4:6).
const wall = (chapter) =>
  storybook(
    chapter,
    "rebuild",
    "Nehemiah rides around Jerusalem at night and looks over the broken wall. Then the people work side by side, and the wall goes up again.",
    [
      {
        from: { "NEH.2": 1 },
        words: "Nehemiah rides around Jerusalem at night and looks over the broken wall.",
        seconds: RIDES,
        parts: ridesByNight(),
      },
      {
        from: { "NEH.2": 17 },
        words: "Nehemiah asks the people to help, and they start to build.",
        seconds: BUILDS,
        parts: startToBuild(),
      },
    ],
  );

// The Book of the Law is found (22:8) and read to the king, who grieves (22:10-11). He reads it to
// all the people (23:2-3).
const josiah = (chapter) =>
  storybook(
    chapter,
    "josiah",
    "A lost scroll of God's Law is found in the temple. King Josiah hears it and tears his robe, because the people have not obeyed God. He reads it to everyone, and they promise to follow the Lord.",
    [
      {
        from: { "2KI.22": 1 },
        words: "A lost scroll of God’s Law is found in the temple.",
        seconds: 8,
        parts: [
          backdrop("ancient_temple_interior"),
          someone("elder_red", 112, { size: 110, bows: true }),
          put("scroll_on_reading_stand", 184, 194, 72),
          paint(beam(184, 90)),
          someone("man_blue", 254, { flip: true, size: 108, hops: true }),
        ],
      },
      {
        from: { "2KI.22": 11 },
        words: "King Josiah hears it and tears his robe, because the people have not obeyed God.",
        seconds: 9,
        parts: [
          backdrop("stone_hall"),
          someone("youth_rust", 112, { size: 98, talks: true }),
          someone("solomon_sad", 246, { mood: "cry", flip: true, size: 120, bows: true, start: 4 }),
        ],
      },
      {
        seconds: 11,
        parts: [
          town(),
          someone("solomon", 168, { y: 176, size: 118 }),
          put("scroll_on_reading_stand", 206, 192, 58),
          someone("elder_red", 60, { size: 98 }),
          someone("man_green", 300, { flip: true, size: 98 }),
          someone("young_woman_standing_gold", 112, { size: 78 }),
          someone("samuel_boy", 246, { size: 72, y: 197, flip: true }),
        ],
      },
    ],
  );

// Three friends come to sit with Job in his grief, and for seven days no one speaks (2:11-13).
const jobFriends = () =>
  pictureBook(
    "jobfriends",
    "Job has lost so much, and he is very sad. Three friends come from far away and sit with him quietly.",
    [
      {
        seconds: 16,
        parts: [
          backdrop("desert_dusk"),
          put("stones", 334, 174, 60),
          someone("job_grieving", 256, { mood: "cry", size: 112 }),
          someone("elder_red_sad", 60, { size: 104 }),
          someone("man_green_sad", 124, { size: 104 }),
          someone("elisha_sad", 184, { size: 100 }),
        ],
      },
    ],
  );

// God answers Job out of the whirlwind (38:1) and tells of the sea, the stars and the animals (38-41).
const jobStorm = (chapter) =>
  storybook(
    chapter,
    "jobstorm",
    "God speaks to Job out of a great storm. He tells of the sea, the stars and the wild animals He made. Job listens.",
    [
      {
        from: { "JOB.38": 1 },
        words: "God speaks to Job out of a great storm.",
        seconds: 10,
        parts: [
          backdrop("hills_night"),
          paint(rain, { loop: "rain" }),
          paint(beam(180, 150)),
          someone("job_kneeling", 180, { size: 116 }),
        ],
      },
      {
        from: { "JOB.38": 4 },
        words: "He tells of the sea, the stars and the wild animals He made.",
        seconds: 13,
        parts: [
          backdrop("lake_night"),
          put("whale", 292, 74, 48, { ...air, loop: "float" }),
          someone("job_neutral", 180, { size: 108 }),
          put("lion_calm", 70, 196, 104, { loop: "breathe" }),
          put("horse", 270, 196, 78, { loop: "breathe", wait: 2 }),
          put("goat", 330, 198, 58, { flip: true, loop: "breathe", wait: 3 }),
        ],
      },
    ],
  );

// God tells Abram to go, and he sets out with Sarai, Lot and all they had; he builds an altar and
// pitches his tent (Genesis 12:1-8).
const abram = (chapter) =>
  storybook(
    chapter,
    "abram",
    "God tells Abram to leave his home and go to a land He will show him. Abram sets out with Sarai, his nephew Lot and all they have. In the new land he builds an altar to the Lord.",
    [
      {
        from: 1,
        words: "God tells Abram to leave his home and go to a land He will show him.",
        seconds: 8,
        parts: [
          backdrop("flat_roof_home"),
          paint(beam(130, 170), { at: shows(12, 40) }),
          someone("abraham", 130, { size: 116, bows: true }),
        ],
      },
      {
        from: 4,
        words: "Abram sets out with Sarai, his nephew Lot and all they have.",
        seconds: 13,
        parts: downTheRoad(
          13,
          DESERT_ROAD,
          [
            ["camel", 52, 108, 190],
            ["sheep", 118, 46, 199],
            ["sarah_older_neutral", 166, 104],
            ["man_blue", 226, 98],
            ["abraham", 292, 114],
          ],
          { hop: 1.5 },
        ),
      },
      {
        from: 6,
        words: "They come to the land of Canaan. God promises to give this land to Abram’s family.",
        seconds: 11,
        parts: [backdrop("abraham_promised_land")],
      },
      {
        from: 8,
        words: "Abram builds an altar to the Lord.",
        seconds: 11,
        parts: [
          backdrop("hills_dusk"),
          put("olive_tree", 40, 164, 118, { loop: "sway" }),
          paint(tent(306, 172, 0.95)),
          paint(altar(196, 188, 1)),
          paint(beam(150, 150), { at: shows(15, 40) }),
          someone("abraham", 116, { size: 112, bows: true }),
          someone("sarah_older_neutral", 268, { size: 96 }),
        ],
      },
    ],
  );

// Goliath shouts, and Israel is afraid (1 Samuel 17:8-11, 24). David brings food and hears him
// (17:20-23). He tells Saul that he will go (17:32), picks five smooth stones, and
// comes in the name of the Lord with only a sling (17:40-49).
const valley = () => backdrop("ancient_battle_armies_distance"); // the two armies on their hills
// Ten round cheeses in a pile on a cloth, in front of (x, y).
const cheeses = (x, y) =>
  `<ellipse cx="${x}" cy="${y + 3}" rx="50" ry="9" fill="#f4ead6" stroke="#5b3a1e" stroke-width="1.4"/>` +
  [4, 3, 2, 1]
    .map((many, row) =>
      Array.from(
        { length: many },
        (_, i) =>
          `<g transform="translate(${x + (i - (many - 1) / 2) * 20} ${y - row * 11})"><path d="M-9.5 -7 V 0 C -9.5 5, 9.5 5, 9.5 0 V -7 Z" fill="#edc463" stroke="#5b3a1e" stroke-width="1.4"/><ellipse cy="-7" rx="9.5" ry="3.8" fill="#fbe6a4" stroke="#5b3a1e" stroke-width="1.4"/></g>`,
      ).join(""),
    )
    .join("");
const giant = (chapter) =>
  storybook(
    chapter,
    "giant",
    "A giant named Goliath shouts at God's people, and they are afraid. David is only a boy, but he trusts God to help him. He picks five smooth stones. Goliath comes closer, and David swings his sling. The stone hits, and God's people are safe.",
    [
      {
        from: 1,
        words:
          "God’s people stand on one hill. Their enemies, the Philistines, stand on another hill. The valley is in between.",
        seconds: 12,
        parts: [together([valley()], { around: [180, 40], at: { 0: [0, 0, 1, 1], 100: [0, 0, 1, 1.12] } })],
      },
      {
        from: 4,
        words: "A giant named Goliath shouts at God’s people, and they are afraid.",
        seconds: 10,
        parts: [
          valley(),
          someone("goliath", 272, { size: 168, y: 192, flip: true }),
          someone("man_green_sad", 46, { size: 86 }),
          someone("youth_rust_sad", 94, { size: 78 }),
          someone("man_blue_sad", 140, { size: 84 }),
        ],
      },
      {
        from: 16,
        words: "Every morning and every evening, Goliath comes out again. He does this for forty days!",
        seconds: 14,
        parts: [
          valley(),
          paint(shadow(0.42), { at: mornings }),
          paint(starlight(14, 40), { at: mornings }),
          someone("goliath", 180, { size: 168, y: 192 }),
        ],
      },
      {
        from: 17,
        words:
          "Jesse, David’s father, gives him roasted grain and ten loaves of bread to take to his brothers. There are ten cheeses for their commander too.",
        seconds: 12,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          someone("old_man_joyful", 66, { size: 114 }),
          someone("david", 136, { size: 100, flip: true }),
          put("grain_basket", 196, 190, 54),
          put("bread_basket", 246, 192, 48),
          paint(cheeses(306, 186)),
        ],
      },
      {
        from: 20,
        words: "David gets up early. He leaves the sheep with a keeper, and off he goes!",
        seconds: 10,
        parts: [
          backdrop("desert_road_dawn"),
          paint(shadow(0.4), { at: leaves(5, 70) }),
          someone("man_green", 62, { size: 110 }),
          put("lamb", 118, 194, 52, { loop: "breathe" }),
          put("lamb", 166, 190, 46, { loop: "breathe", wait: 2, flip: true }),
          someone("david", 246, { size: 102 }),
          put("bread_basket", 306, 192, 48),
        ],
      },
      {
        from: 31,
        words:
          "King Saul hears about David and sends for him. “Your servant will go and fight him!” David says.",
        seconds: 9,
        parts: [
          backdrop("wilderness_desert_road"),
          paint(tent(312, 170, 0.9)),
          someone("saul_talking", 98, { size: 122 }),
          someone("david_determined_sling", 204, { size: 100, flip: true }),
        ],
      },
      {
        from: 33,
        words: "“You are just a boy,” Saul tells David. Goliath has been a fighter since he was young.",
        seconds: 11,
        parts: [
          backdrop("wilderness_desert_road"),
          paint(dreamCloud("valley_empty_hill", 236, 58, [142, 84]), { at: shows(20, 40) }),
          put("goliath", 236, 96, 82, { ...air, at: shows(20, 40) }),
          someone("saul_sad", 104, { size: 124 }),
          someone("david_determined_sling", 196, { size: 84, flip: true }),
        ],
      },
      {
        from: 40,
        words: "David picks five smooth stones from the stream.",
        seconds: 7,
        parts: [
          backdrop("stream_ford"),
          someone("david_determined_sling", 120, { size: 116 }),
          paint(
            [150, 162, 174, 156, 168]
              .map(
                (x, i) =>
                  `<ellipse cx="${x}" cy="${184 + (i > 2 ? 7 : 0)}" rx="5.4" ry="4" fill="#b9b3a8" stroke="#5b3a1e" stroke-width="1.4"/>`,
              )
              .join(""),
          ),
        ],
      },
      {
        from: 41,
        words: "Goliath comes closer with his spear and shield. David says he comes in the name of the LORD.",
        seconds: 10,
        parts: [backdrop("david_faces_goliath")],
      },
      {
        from: 48,
        words: "David runs to meet him and slings a stone. It hits Goliath on the forehead!",
        seconds: THROW_SECONDS,
        parts: stoneHits(),
      },
      {
        from: 49,
        words: "Down goes the giant! Goliath falls facedown on the ground.",
        seconds: FALL_SECONDS,
        parts: giantIsDown(),
      },
      {
        from: 52,
        words: "God’s people shout. God has saved them!",
        seconds: 8,
        parts: [
          valley(),
          someone("david", 180, { size: 114 }),
          someone("man_green", 92, { size: 104 }),
          someone("man_blue", 268, { size: 102, flip: true }),
          someone("youth_rust", 326, { size: 90, flip: true }),
        ],
      },
    ],
    4,
  );

// Three visitors come to Abraham's tent; Sarah hears that she will have a son, and laughs (18:1-15).
const visitors = (chapter) =>
  storybook(
    chapter,
    "visitors",
    "Three visitors come to Abraham's tent, and he brings them food. Sarah listens at the door and hears that she will have a son. She laughs, for she is very old. But nothing is too hard for God.",
    [
      {
        from: 1,
        words: "Three visitors come to Abraham’s tent, and he hurries to bring them food.",
        seconds: 10,
        parts: [
          backdrop("wilderness_desert_road"),
          paint(tent(52, 172, 1.1)),
          someone("abraham", 120, { size: 108, bows: true }),
          put("bread_basket", 166, 196, 48),
          someone("man_blue", 212, { size: 100, flip: true, comes: 1 }),
          someone("man_green", 262, { size: 102, flip: true, comes: 1 }),
          someone("asher", 312, { size: 100, flip: true, comes: 1 }),
        ],
      },
      {
        from: 9,
        words:
          "Sarah hears that she will have a son, and she laughs to herself. She is very old! But nothing is too hard for the Lord.",
        seconds: 10,
        parts: [
          backdrop("wilderness_desert_road"),
          paint(tent(124, 180, 1.9)),
          someone("sarah_older_surprised", 94, { size: 116, start: 3 }),
          someone("abraham", 240, { size: 106, talks: true }),
          someone("asher", 308, { size: 100, flip: true, talks: true }),
        ],
      },
    ],
  );

// Abraham and Isaac go up the mountain (22:1-8). The angel stops Abraham, and Isaac is not harmed
// (22:11-12). A ram is caught in the bushes (22:13-14).
const moriah = (chapter) =>
  storybook(
    chapter,
    "moriah",
    "God tests Abraham. He walks to a mountain with his son Isaac, and Isaac asks where the lamb is. An angel calls to Abraham to stop, and Isaac is safe. God provides a ram instead.",
    [
      {
        from: 1,
        words:
          "God tells Abraham to go to a mountain far away. Abraham gets up early and goes with his son Isaac.",
        seconds: 10,
        parts: [backdrop("abraham_isaac_travel_to_mountain")],
      },
      {
        from: 6,
        words:
          "Isaac carries the wood. He asks his father where the lamb is, and Abraham says God will provide it.",
        seconds: 10,
        parts: [backdrop("isaac_carrying_wood_asks_father")],
      },
      {
        from: 9,
        words: "Abraham builds an altar and lays the wood on it.",
        seconds: 8,
        parts: [backdrop("abraham_prepares_stone_altar")],
      },
      {
        from: 11,
        words: "The angel of the LORD calls to Abraham to stop. Isaac is safe!",
        seconds: 10,
        parts: [backdrop("angel_stops_abraham_ram_in_brush")],
      },
      {
        from: 13,
        words:
          "God has provided a ram, caught in the bushes. Abraham names that place The LORD Will Provide.",
        seconds: 10,
        parts: [backdrop("father_son_relieved_after_rescue")],
      },
    ],
  );

// Daniel and his friends are taken to Babylon (1:1-7). They ask for vegetables and water (1:8-16),
// and the king finds no one like them (1:17-20).
const vegetables = (chapter) =>
  storybook(
    chapter,
    "vegetables",
    "Daniel and his three friends are taken far away to Babylon. Daniel asks to eat vegetables and drink water instead of the king's food. God makes them strong and wise, and the king finds no one like them.",
    [
      {
        from: 1,
        words: "Daniel and his three friends are taken from home to the king’s palace in Babylon.",
        seconds: 9,
        parts: [
          backdrop("palace_throne"),
          someone("daniel_serious", 82, { size: 108, comes: -1 }),
          ...[
            ["shadrach_concerned", 158],
            ["meshach_concerned", 224],
            ["abednego_concerned", 290],
          ].map(([n, x], i) => someone(n, x, { size: 100, wait: i * 2 })),
        ],
      },
      {
        from: 8,
        words: "Daniel does not want the king’s food. He asks for vegetables and water for ten days.",
        seconds: 11,
        parts: [
          backdrop("palace_windows"),
          someone("daniel_vegetables_and_water", 118, { size: 118 }),
          put("vegetable_basket", 204, 197, 54),
          someone("shadrach_calm", 256, { size: 100, flip: true }),
          someone("meshach_calm", 316, { size: 100, flip: true }),
        ],
      },
      {
        from: 15,
        words: "After ten days, Daniel and his friends look healthier than everyone who ate the king’s food!",
        seconds: 10,
        parts: [
          backdrop("palace_windows"),
          someone("daniel_joyful", 118, { size: 118, hops: true }),
          someone("shadrach_joyful", 206, { size: 100, flip: true }),
          someone("meshach_joyful", 264, { size: 100, flip: true, hops: true, start: 2 }),
          someone("abednego_joyful", 322, { size: 100, flip: true }),
        ],
      },
      {
        from: 17,
        words: "God gives them wisdom. The king talks with them and finds no one else like them.",
        seconds: 11,
        parts: [
          backdrop("palace_throne"),
          someone("nebuchadnezzar_awed", 62, { size: 122, bows: true }),
          someone("daniel_relief", 148, { size: 108, talks: true }),
          ...[
            ["shadrach_joyful", 212],
            ["meshach_joyful", 270],
            ["abednego_joyful", 328],
          ].map(([n, x], i) => someone(n, x, { size: 98, wait: i * 2, flip: true })),
        ],
      },
    ],
  );

// David brings the ark to Jerusalem and dances before the Lord (2 Samuel 6:12-15).
const kingDavid = (chapter) =>
  storybook(
    chapter,
    "dancing",
    "King David brings the ark of God to Jerusalem. The people shout and blow horns, and David dances before the Lord with all his might.",
    [
      {
        from: 1,
        words: "King David wants to bring the ark of God to Jerusalem.",
        seconds: 9,
        parts: [
          backdrop("wilderness_desert_road"),
          someone("david_king_standing", 92, { size: 118, talks: true }),
          put("ark_of_covenant_gold", 212, 190, 98),
          someone("man_green", 306, { size: 102, flip: true }),
        ],
      },
      {
        from: 12,
        words: "The ark comes in with shouts of joy, and David dances before the LORD with all his might.",
        seconds: 11,
        parts: [
          town(),
          put("ark_of_covenant_gold", 270, 176, 82),
          someone("david_king_joyful", 156, { size: 122 }),
          someone("young_woman_joyful_plum", 48, { size: 92 }),
          someone("youth_rust", 332, { size: 88, flip: true }),
        ],
      },
    ],
  );

// Nathan's story of the one little lamb, and David is sorry (2 Samuel 12:1-13).
const nathan = (chapter) =>
  storybook(
    chapter,
    "nathan",
    "King David has done wrong. Nathan tells him a story about a poor man's one little lamb. David understands, and he tells God that he has sinned.",
    [
      {
        from: 1,
        words:
          "King David has done wrong. God sends Nathan to tell him a story about a poor man and his one little lamb.",
        seconds: 11,
        parts: [
          backdrop("stone_hall"),
          someone("elder_red", 104, { size: 112, talks: true }),
          put("lamb", 178, 197, 44),
          someone("david_king_standing", 264, { size: 118, flip: true }),
        ],
      },
      {
        from: 13,
        words:
          "David is very sorry. He says he has sinned against the LORD, and Nathan tells him God has taken away his sin.",
        seconds: 11,
        parts: [
          backdrop("stone_hall"),
          paint(beam(214, 130), { at: shows(20, 50) }),
          someone("david_king_kneeling_sorry", 214, { size: 116 }),
          someone("elder_red", 98, { size: 110, bows: true }),
        ],
      },
    ],
  );

// The people make a gold calf while Moses is on the mountain (Exodus 32:1-6). He comes down with the
// tablets (32:15), throws them down in anger (32:19), and goes back up to pray for the people (32:30-32).
const calf = (chapter) =>
  storybook(
    chapter,
    "calf",
    "While Moses is on the mountain with God, the people make a gold calf and worship it. Moses comes down with the two stone tablets. When he sees the calf, he throws the tablets down, and they break. Then he goes back up to ask God to forgive the people.",
    [
      {
        from: 1,
        words:
          "Moses starts down the mountain. He is carrying two stone tablets with God’s own writing on them.",
        seconds: 10,
        parts: [backdrop("moses_descends_with_tablets")],
      },
      {
        from: 19,
        words: "When Moses comes near the camp, he sees the calf and the dancing. Now he is very angry!",
        seconds: 10,
        parts: [
          backdrop("wilderness_desert_road"),
          someone("moses_angry_tablets", 76, { size: 128 }),
          someone("young_woman_joyful_gold", 160, { size: 92 }),
          put("gold_calf", 226, 190, 92, { shade: true }),
          someone("young_man_joyful_rust", 288, { size: 96, flip: true }),
          someone("young_woman_joyful_blue", 330, { size: 90, flip: true }),
        ],
      },
      {
        from: 19,
        words: "Moses throws the tablets out of his hands, and they break at the bottom of the mountain!",
        seconds: BREAK_SECONDS,
        parts: tabletsBreak(),
      },
      {
        from: 19,
        words: "The stone tablets lie in pieces. The people have done a great wrong.",
        seconds: 8,
        parts: [backdrop("moses_broken_tablets_on_ground", { hush: true })],
      },
      {
        from: 31,
        words: "Moses goes back up to ask God to forgive them.",
        seconds: 9,
        parts: [backdrop("moses_ascends_sinai")],
      },
    ],
  );

// David stays home from the war and takes Bathsheba, the wife of Uriah (2 Samuel 11:1-5). He has Uriah
// sent where the fighting is worst, and Uriah dies (11:14-17). It is evil in the Lord's sight (11:27).
const rooftop = (chapter) =>
  storybook(
    chapter,
    "rooftop",
    "King David sees Bathsheba, another man’s wife, and takes her for himself. Then he sends her husband Uriah into the worst of the fighting, and Uriah dies. What David has done is wrong in the LORD’s sight.",
    [
      {
        from: 1,
        words:
          "From his roof King David sees Bathsheba. She is another man’s wife, but David takes her for himself.",
        seconds: 10,
        parts: [backdrop("david_bathsheba_distant")],
      },
      {
        from: 14,
        words: "Then David does something even worse. He has Uriah sent to the worst of the fighting.",
        seconds: 10,
        parts: [backdrop("ancient_battle_armies_distance"), someone("soldier_standing", 180, { size: 108 })],
      },
      {
        from: 27,
        words: "What David has done is wrong in the LORD’s sight.",
        seconds: 10,
        parts: [backdrop("ancient_battle_empty_aftermath")],
      },
    ],
  );

// Ezekiel's vision: a valley of dry bones (Ezekiel 37:1-2), told to live (37:4-10), a promise that
// God will bring His people home (37:11-14).
const bones = (chapter) =>
  storybook(
    chapter,
    "bones",
    "In a vision, God shows Ezekiel a valley full of dry bones. Ezekiel speaks God’s words, and the bones become living people. God promises to bring His people home.",
    [
      {
        from: 1,
        words: "In a vision, God shows Ezekiel a valley full of dry bones.",
        seconds: 9,
        parts: [backdrop("ezekiel_dry_bones_valley")],
      },
      {
        from: 4,
        words: "Ezekiel speaks God’s words to the bones, and they begin to come together.",
        ...bonesRattle,
      },
      {
        from: 9,
        words: "Breath comes into them, and they live! They stand up, a very great army.",
        seconds: 11,
        parts: [
          backdrop("wilderness_desert_road"),
          paint(beam(180, 300), { at: shows(5, 40) }),
          ...[
            "soldier_standing",
            "young_man_standing",
            "young_woman_standing_rust",
            "young_man_standing_blue",
            "soldier_standing",
            "young_man_standing_gold",
          ].map((name, i) =>
            someone(name, 40 + i * 56, {
              size: 96,
              y: 180 + (i % 2) * 12,
              at: shows(10 + i * 6, 26 + i * 6),
            }),
          ),
        ],
      },
      {
        from: 11,
        words:
          "God says His people feel like dry bones, with no hope. He promises to give them life and bring them home.",
        seconds: 11,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          someone("ezekiel_prophet", 60, { size: 116 }),
          someone("young_woman_joyful_plum", 134, { size: 98 }),
          someone("young_man_joyful_rust", 200, { size: 98, y: 192 }),
          someone("old_man_joyful", 268, { size: 102 }),
          someone("girl_joyful", 326, { size: 76, y: 196 }),
        ],
      },
    ],
  );

// God rests on the seventh day (Genesis 2:1-3). He plants a garden and puts the man there, and Adam names
// the animals (2:8, 15, 19-20). God makes the woman, and brings her to him (2:21-23).
const eden = (chapter) =>
  storybook(
    chapter,
    "eden",
    "God rests, for all His work is done. He makes a man and plants a garden in Eden for him to take care of. Adam names the animals. Then God makes Eve, so Adam is not alone.",
    [
      {
        from: 1,
        words:
          "God has finished making everything. On the seventh day He rests, and He makes that day special.",
        seconds: 10,
        parts: [backdrop("creation_day7_rest")],
      },
      {
        from: 7,
        words:
          "God forms the first man out of dust from the ground. He breathes life into him, and the man is alive!",
        seconds: DUST_SECONDS,
        parts: dustToMan(),
      },
      {
        from: 8,
        words:
          "God plants a garden in Eden. It has every kind of beautiful tree, and a river that divides into four.",
        seconds: 10,
        parts: [backdrop("garden_eden_four_rivers")],
      },
      {
        from: 9,
        words:
          "Two special trees grow in the middle. One is the tree of life. The other is the tree of the knowledge of good and evil.",
        seconds: 11,
        parts: [
          together([backdrop("garden_eden_four_rivers")], {
            around: [172, 48],
            at: { "0-10": [0, 0, 1, 1], "70-100": [0, 0, 1, 1.75] },
            held: [0, 0, 1, 1.75],
          }),
        ],
      },
      {
        from: 15,
        words: "God puts the man in the garden to take care of it.",
        seconds: 10,
        parts: [
          backdrop("garden_eden_four_rivers"),
          put("fruit_tree", 52, 174, 130, { loop: "sway" }),
          someone("adam_bare", 176, { size: 116 }),
          put("tree_grove", 176, 212, 112, air),
          put("wildflowers", 246, 200, 56, { loop: "sway" }),
        ],
      },
      {
        from: 16,
        words:
          "“You may eat freely from every tree of the garden,” God tells him. But there is one tree he must not eat from: the tree of the knowledge of good and evil.",
        seconds: 12,
        parts: [
          backdrop("garden_eden_four_rivers"),
          paint(beam(112, 130)),
          someone("adam_bare", 112, { size: 114 }),
          put("tree_grove", 112, 212, 112, air),
          put("fruit_tree", 268, 188, 156, { loop: "sway" }),
        ],
      },
      {
        from: 19,
        words:
          "God brings the animals and the birds to Adam, to see what he will call them. Adam gives every one of them a name!",
        seconds: 11,
        parts: [
          backdrop("garden_eden_four_rivers"),
          put("fruit_tree", 40, 168, 120, { loop: "sway" }),
          someone("adam_bare", 132, { size: 108 }),
          put("tree_grove", 132, 212, 108, air),
          put("camel", 226, 172, 84, { flip: true, loop: "breathe" }),
          put("lamb", 196, 198, 48, { flip: true, ...HOPS }),
          put("cow", 310, 178, 82, { flip: true, loop: "breathe", wait: 1 }),
          put("fox", 266, 199, 50, { flip: true, loop: "breathe", wait: 3 }),
          put("dove", 176, 74, 34, { loop: "float" }),
        ],
      },
      {
        from: 21,
        words:
          "But not one of them is the right helper for Adam. So God makes him fall into a deep sleep. He takes one of Adam’s ribs, and from it He makes a woman.",
        seconds: 12,
        parts: [
          backdrop("garden_eden_four_rivers"),
          paint(shadow(0.32)),
          paint(beam(190, 150)),
          put("adam_asleep", 150, 200, 108, { ...air, loop: "breathe" }),
          put("tree_grove", 208, 214, 92, air),
          put("tree_grove", 280, 218, 78, air),
          put("grass", 86, 210, 52, { ...air, loop: "sway" }),
          put("wildflowers", 280, 202, 54, { loop: "sway" }),
        ],
      },
      {
        from: 22,
        words:
          "God brings her to Adam, and Adam is so glad! “This is now bone of my bones and flesh of my flesh,” he says.",
        seconds: 10,
        parts: [
          backdrop("adam_eve_eden"),
          put("tree_grove", 78, 220, 116, air),
          put("tree_grove", 156, 224, 112, air),
        ],
      },
    ],
  );

// Cain and Abel bring gifts to God, and Cain is angry (Genesis 4:3-7). He takes his brother's life, and God
// calls to him (4:8-10). Seth is born (4:25).
const cain = (chapter) =>
  storybook(
    chapter,
    "cain",
    "Adam and Eve have two sons, Cain and Abel. The brothers bring gifts to God. Cain is very angry, and he does a terrible thing to his brother. God asks him where Abel is, and Cain has to go away. Later God gives Adam and Eve another son, Seth.",
    [
      {
        from: 1,
        words:
          "Adam and Eve have a son, and they name him Cain. “With the help of the LORD I have brought forth a man,” Eve says. Later his brother Abel is born.",
        seconds: 11,
        parts: [
          backdrop("green_pasture"),
          paint(tent(300, 168, 0.75)),
          someone("adam_skins", 76, { size: 118 }),
          someone("boy_standing", 134, { size: 76, y: 192 }),
          someone("samuel_boy", 176, { size: 64, y: 194 }),
          someone("eve_skins", 230, { size: 114 }),
        ],
      },
      {
        from: 2,
        words: "The boys grow up. Abel takes care of sheep.",
        seconds: 10,
        parts: [
          backdrop("green_pasture"),
          someone("reuben", 120, { size: 118 }),
          put("lamb", 196, 192, 58, HOPS),
          put("lamb", 252, 176, 48, { flip: true, loop: "breathe", wait: 2 }),
          put("goat", 306, 196, 66, { flip: true, loop: "breathe", wait: 1 }),
          put("lamb", 50, 196, 52, { loop: "breathe", wait: 3 }),
        ],
      },
      {
        from: 2,
        words: "Cain works in the field and grows food.",
        seconds: 10,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          put("wheat_and_barley", 70, 186, 104, { loop: "sway" }),
          put("wheat_and_barley", 286, 186, 108, { loop: "sway", wait: 2 }),
          someone("james_son_of_zebedee", 168, { size: 118 }),
          put("vegetable_basket", 226, 198, 54),
          put("wheat_and_barley", 334, 200, 86, { loop: "sway", wait: 1 }),
        ],
      },
      {
        from: 3,
        words:
          "Cain and Abel bring gifts to God. Cain brings some of his crops. Abel brings the very best of his flock. God is pleased with Abel’s gift, but not with Cain’s.",
        seconds: 11,
        parts: [backdrop("cain_abel_offerings")],
      },
      {
        from: 5,
        words: "Cain is so angry that his face falls.",
        seconds: 9,
        parts: [
          backdrop("hills_dusk"),
          someone("james_son_of_zebedee_angry", 112, { size: 114, mood: "blush" }),
          someone("reuben", 262, { size: 112, flip: true }),
        ],
      },
      {
        from: 6,
        words:
          "“Why are you angry?” God asks. If Cain does what is right, all will be well. But wrong is waiting for him, like something crouching at his door.",
        seconds: 11,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          paint(beam(180, 150)),
          someone("james_son_of_zebedee_angry", 180, { size: 116 }),
        ],
      },
      {
        from: 8,
        words: "Cain does not listen. “Let us go out to the field,” he says to his brother Abel.",
        seconds: 10,
        parts: [
          backdrop("wilderness_desert_road"),
          put("grass", 58, 198, 76, { loop: "sway" }),
          someone("james_son_of_zebedee_angry", 136, { size: 116 }),
          someone("reuben", 220, { size: 114 }),
          put("grass", 304, 200, 72, { loop: "sway", wait: 2 }),
        ],
      },
      {
        from: 8,
        words: "Out in the field, Cain hurts his brother so badly that Abel dies.",
        seconds: 10,
        parts: [backdrop("cain_abel_aftermath", { hush: true })],
        gentle: [backdrop("green_pasture", { hush: true })],
      },
      {
        from: 9,
        words:
          "“Where is your brother Abel?” God asks. “I do not know!” Cain answers. “Am I my brother’s keeper?”",
        seconds: 10,
        parts: [
          backdrop("desert_dusk"),
          paint(beam(180, 150)),
          someone("james_son_of_zebedee_angry", 180, { size: 114 }),
        ],
      },
      {
        from: 10,
        words:
          "But God knows what Cain has done. Now the ground will not grow food for him, and he must wander from place to place.",
        seconds: 11,
        parts: [
          backdrop("desert_dusk"),
          someone("james_son_of_zebedee_worried", 178, { size: 116 }),
          put("stones_bare", 76, 200, 82),
          put("grass", 292, 202, 58),
        ],
      },
      {
        from: 13,
        words:
          "“My punishment is greater than I can bear,” Cain says. He is afraid that someone will hurt him. So God puts a mark on him, to keep him safe.",
        seconds: 11,
        parts: [
          backdrop("desert_dusk"),
          paint(beam(180, 170)),
          someone("james_son_of_zebedee_worried", 180, { size: 118 }),
        ],
      },
      {
        from: 16,
        words: "Cain goes away and lives in a land called Nod, east of Eden.",
        seconds: 10,
        parts: [
          backdrop("wilderness_desert_road"),
          someone("james_son_of_zebedee_worried", 236, { size: 104 }),
        ],
      },
      {
        from: 17,
        words: "Cain has a son named Enoch. Then he builds a city, and he names it after his son.",
        seconds: 10,
        parts: [
          backdrop("desert_road_dawn"),
          paint(house(254, 172, 0.85)),
          paint(house(326, 180, 0.75)),
          someone("james_son_of_zebedee", 88, { size: 112 }),
          someone("samuel_boy", 146, { size: 70, y: 192 }),
          put("stones_bare", 190, 200, 58),
        ],
      },
      {
        from: 25,
        words: "God gives Adam and Eve another son. They name him Seth.",
        seconds: 10,
        parts: [backdrop("adam_eve_seth")],
      },
      {
        from: 26,
        words:
          "Seth grows up and has a son named Enosh. At that time, people begin to pray to the LORD and call on His name.",
        seconds: 10,
        parts: [
          backdrop("hills_dusk"),
          paint(beam(180, 230)),
          someone("adam_skins", 64, { size: 110, asleep: true }),
          someone("eve_skins", 124, { size: 106, asleep: true }),
          someone("young_man_kneeling_rust", 206, { size: 104 }),
          someone("samuel_boy", 280, { size: 72, y: 192, asleep: true }),
        ],
      },
    ],
  );

// The people are thirsty, and God tells Moses to strike the rock (Exodus 17:1-6). In the battle, Aaron and Hur
// hold up his hands (17:10-13).
const rock = (chapter) =>
  storybook(
    chapter,
    "rock",
    "God's people are thirsty in the desert. Moses strikes a rock, as God told him, and water pours out. Later, in a battle, his friends help Moses hold up his hands until the sun goes down.",
    [
      {
        from: 1,
        words:
          "God’s people are thirsty. Moses strikes a rock, as God told him, and water pours out for everyone.",
        seconds: 12,
        parts: [backdrop("moses_water_from_rock")],
      },
      {
        from: 8,
        words:
          "When Moses is too tired, Aaron and Hur help him. They hold up his hands for him, one on each side.",
        seconds: 11,
        parts: [
          backdrop("desert_dusk"),
          put("stones", 330, 186, 80),
          someone("elder_red", 106, { size: 104 }),
          someone("moses_staff_raised", 180, { size: 118 }),
          someone("man_blue", 256, { size: 102, flip: true }),
        ],
      },
    ],
  );

// Twelve men look over the land (Numbers 13:1-20) and bring back grapes on a pole (13:23). Most are afraid;
// Caleb is not (13:27-31).
const spies = (chapter) =>
  storybook(
    chapter,
    "spies",
    "Moses sends twelve men to look over the land God promised. They come back with a bunch of grapes so big that two men carry it. Many of them are afraid of the people there, but Caleb is not.",
    [
      {
        from: 1,
        words: "Moses sends twelve men to look over the land that God promised.",
        seconds: 9,
        parts: [
          backdrop("wilderness_desert_road"),
          put("wilderness_tents", 44, 158, 90, air),
          someone("moses_staff_solemn", 112, { size: 116 }),
          ...[
            ["joshua", 206],
            ["man_green", 264],
            ["man_blue", 320],
          ].map(([n, x]) => someone(n, x, { size: 98, goes: 1 })),
        ],
      },
      {
        from: 21,
        words:
          "The land is good! They bring back figs, pomegranates, and grapes so big that two men carry them on a pole.",
        seconds: 11,
        parts: [backdrop("spies_giant_grapes")],
      },
      {
        from: 27,
        words:
          "The people who live there are strong, and most of the men are afraid. But Caleb says they can do it.",
        seconds: 10,
        parts: [
          backdrop("wilderness_desert_road"),
          someone("moses_staff_solemn", 60, { size: 114 }),
          someone("man_green", 146, { size: 106, talks: true }),
          ...[
            ["man_blue_sad", 232],
            ["youth_rust_sad", 284],
            ["elder_red_sad", 320],
          ].map(([n, x]) => someone(n, x, { size: 98, flip: true })),
        ],
      },
    ],
  );

// King Balak sends for Balaam (Numbers 22:4-7). His donkey sees the angel of the LORD, and at last Balaam does
// too (22:21-35).
const balaam = (chapter) =>
  storybook(
    chapter,
    "balaam",
    "King Balak wants a man named Balaam to speak against God's people. On the road, Balaam's donkey sees the angel of the LORD and stops. God lets the donkey talk, and then Balaam sees the angel too.",
    [
      {
        from: 1,
        words: "King Balak is afraid of God’s people. He sends men to ask Balaam to speak against them.",
        seconds: 9,
        parts: [
          backdrop("stone_hall"),
          someone("king_red_angry", 104, { mood: "blush", size: 116, talks: true }),
          someone("elder_red", 232, { size: 104, flip: true, goes: 1 }),
          someone("man_green", 296, { size: 102, flip: true, goes: 1 }),
        ],
      },
      {
        from: 21,
        words:
          "Then God lets Balaam see the angel too, standing in the road with a sword. Balaam bows down to the ground.",
        seconds: 13,
        parts: [backdrop("balaam_donkey_angel")],
      },
    ],
  );

// Belshazzar's feast with the temple cups (Daniel 5:1-4), the hand that writes on the wall (5:5-6), and
// Daniel's answer (5:17-28).
const writing = (chapter) =>
  storybook(
    chapter,
    "writing",
    "King Belshazzar gives a great feast and drinks from the cups of God's temple. The fingers of a hand write on the wall, and the king is frightened. Daniel tells him what the writing means.",
    [
      {
        from: 1,
        words:
          "King Belshazzar gives a great feast. They drink from gold cups that were taken from God’s temple.",
        seconds: 9,
        parts: [
          backdrop("persian_palace_room"),
          someone("man_green", 84, { ...air, y: 182, size: 102, hops: true }),
          someone("elder_red", 180, { ...air, y: 180, size: 102 }),
          someone("man_blue", 276, { ...air, y: 182, size: 102, flip: true, talks: true }),
          paint(table(180, 198, 290)),
        ],
      },
      {
        from: 5,
        words:
          "The fingers of a hand write on the wall! The king is so frightened that his knees knock together. They send for Daniel.",
        seconds: 12,
        parts: [backdrop("writing_on_wall")],
      },
      {
        from: 17,
        words:
          "Daniel tells the king the truth. He knew what God did when Nebuchadnezzar was proud. But he was proud too, and he did not honor God.",
        seconds: 10,
        parts: [
          backdrop("persian_palace_room"),
          someone("daniel_serious", 120, { size: 118, talks: true }),
          someone("king_red_sad", 248, { size: 124, flip: true, shakes: true }),
        ],
      },
    ],
  );

// Jeremiah watches a potter shape clay (Jeremiah 18:1-4), and God speaks to him about His people (18:5-6).
const potter = (chapter) =>
  storybook(
    chapter,
    "potter",
    "Jeremiah watches a potter shape a clay jar. It goes wrong, so the potter makes it into a new one. God says His people are like clay in His hand.",
    [
      {
        from: 1,
        words:
          "Jeremiah watches the potter work at his wheel. A clay jar goes wrong, so the potter shapes it into a new one.",
        seconds: 11,
        parts: [backdrop("jeremiah_potter")],
      },
      {
        from: 5,
        words: "God says His people are like that clay in the potter’s hand.",
        seconds: 10,
        parts: [backdrop("jeremiah_potter")],
      },
    ],
  );

// Bringing an offering to the tent of meeting (Leviticus 1): only the bringing is shown.
const offering = (chapter) =>
  storybook(
    chapter,
    "offering",
    "A man brings a lamb to the priest beside the altar, at the tent where God's people worship.",
    [
      {
        from: 1,
        words:
          "God tells His people how to bring their offerings to Him. A man brings a lamb, and the priest prays beside the altar.",
        seconds: 11,
        parts: [backdrop("sacrificial_offering_temple", { hush: true })],
      },
    ],
  );
const tabernacle = onePicture(
  "The tabernacle stands finished in the desert, and a bright cloud covers it.",
  "The tabernacle, a tent for worshiping God, is finished. A cloud covers it, and the glory of the LORD fills it.",
  "tabernacle_cloud",
);
const bronze = onePicture(
  "Moses holds up a bronze snake on a pole, and the people look at it.",
  "Moses makes a bronze snake and puts it up on a pole. Everyone who looks at it lives!",
  "bronze_serpent_pole",
);
const nebo = onePicture(
  "Moses stands on a mountain and looks out over the land God promised.",
  "God shows Moses the whole land He promised to His people. Moses sees it from the mountain, and there he dies.",
  "moses_promised_land",
  { hush: true },
);
const temple = onePicture(
  "The ark is in the new temple, and a bright cloud fills it while King Solomon and the priests watch.",
  "The temple is finished! The priests bring the ark into it. A cloud fills it, for the glory of the LORD is there.",
  "solomon_temple_cloud",
);
const sheba = onePicture(
  "The queen of Sheba brings gifts to King Solomon and asks him questions.",
  "The queen of Sheba comes a long way to ask King Solomon hard questions. He answers them all, and she praises God.",
  "queen_sheba_visits_solomon",
);
const hezekiah = onePicture(
  "King Hezekiah kneels in the temple with a letter spread out in front of him.",
  "King Hezekiah gets a letter with threats in it. He spreads it out before the LORD and prays, and God saves the city.",
  "hezekiah_prays_letter",
);
const seraphs = onePicture(
  "In the temple, Isaiah sees a bright throne, smoke, and seraphs with six wings.",
  "Isaiah sees a vision of the LORD’s glory. Seraphs, each with six wings, call to one another that the LORD is holy.",
  "isaiah_temple_seraphs",
);
const malachi = onePicture(
  "The prophet Malachi teaches the people, with baskets of grain beside him.",
  "Malachi gives the people God’s message: come back to Me, and bring your whole gift.",
  "malachi_prophetic_teaching",
);

export const OLD_TESTAMENT_PAGES = {
  blessing: { caption: "Jacob takes Esau’s blessing", draw: jacobAndEsau },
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
  ravens: { caption: "Ravens bring Elijah food, and a widow shares her last bread", draw: elijahStory },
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
  whisper: { caption: "God speaks to Elijah in a whisper", draw: elijahStory },
  fall: { caption: "Adam and Eve hide, and God calls to them", draw: fall },
  ark: { caption: "God keeps Noah and his family safe", draw: noah },
  rainbow: { caption: "God sets His rainbow in the clouds as a promise", draw: rainbow },
  babel: { caption: "God mixes up the language of the builders at Babel", draw: babel },
  abram: { caption: "Abram goes where God leads him", draw: abram },
  visitors: { caption: "Sarah laughs at God’s wonderful promise", draw: visitors },
  isaac: { caption: "God keeps Isaac safe", draw: moriah },
  stew: { caption: "Esau trades his birthright for stew", draw: jacobAndEsau },
  vegetables: { caption: "Daniel and his friends ask for vegetables", draw: vegetables },
  samson: { caption: "God makes Samson strong", draw: samsonStory },
  kingdavid: { caption: "David dances before the Lord", draw: kingDavid },
  nathan: { caption: "David tells God he is sorry", draw: nathan },
  stars: { caption: "God promises Abram a family as many as the stars", draw: stars },
  isaacborn: { caption: "God keeps His promise, and Isaac is born", draw: isaacBorn },
  rebekah: { caption: "God leads the way to Rebekah", draw: rebekahAtTheWell },
  ladder: { caption: "God promises to be with Jacob wherever he goes", draw: jacobAndEsau },
  brothers: { caption: "Jacob and Esau hug again", draw: brothers },
  joseph: { caption: "Joseph is taken far from home", draw: joseph },
  dreams: { caption: "Joseph explains Pharaoh’s dreams", draw: joseph },
  forgive: { caption: "Joseph forgives his brothers", draw: josephForgives },
  basket: { caption: "Baby Moses is kept safe", draw: babyMoses },
  bush: { caption: "God speaks to Moses from the burning bush", draw: burningBushStory },
  pharaoh: { caption: "Moses and Aaron ask Pharaoh to let God’s people go", draw: letMyPeopleGo },
  passover: { caption: "God’s people share the first Passover supper", draw: letMyPeopleGo },
  sea: { caption: "God opens a way through the sea", draw: sea },
  miriam: { caption: "Miriam and the women sing to the Lord", draw: miriam },
  manna: { caption: "God sends bread from heaven in the desert", draw: manna },
  tablets: { caption: "God gives Moses the Ten Commandments", draw: tablets },
  jordan: { caption: "God’s people cross the Jordan on dry ground", draw: jordan },
  walls: { caption: "The walls of Jericho fall down", draw: wallsOfJericho },
  gideon: { caption: "God helps Gideon and his few men", draw: gideonStory },
  ruth: { caption: "Ruth stays with Naomi and gathers grain in the field of Boaz", draw: ruthAndBoaz },
  hannah: { caption: "Hannah prays, and God gives her Samuel", draw: hannahAndSamuel },
  samuel: { caption: "Samuel listens when God calls", draw: hannahAndSamuel },
  anointing: { caption: "God chooses David", draw: davidIsChosen },
  giant: { caption: "God helps David stand up to Goliath", draw: giant },
  solomon: { caption: "Solomon asks God for wisdom", draw: wiseKingSolomon },
  elijah: { caption: "Elijah prays, and God answers with fire", draw: elijahStory },
  elisha: { caption: "Elijah goes up to heaven in a whirlwind", draw: elijahStory },
  oil: { caption: "God fills every jar with oil for the widow", draw: oil },
  naaman: { caption: "Naaman dips seven times in the Jordan and is healed", draw: naamanInTheRiver },
  josiah: { caption: "King Josiah hears God’s Word read aloud", draw: josiah },
  wall: { caption: "Nehemiah and the people rebuild Jerusalem’s wall", draw: wall },
  jobfriends: { caption: "Three friends come to sit with Job in his sadness", draw: jobFriends },
  jobstorm: { caption: "God speaks to Job out of the storm", draw: jobStorm },
  furnace: { caption: "God keeps three friends safe in the fire", draw: furnace },
  lions: { caption: "God keeps Daniel safe from the lions", draw: danielAndTheLions },
  jonah: { caption: "Jonah prays, and God gives him another chance", draw: jonah },
};
