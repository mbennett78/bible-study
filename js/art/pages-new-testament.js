// The kids' picture books for the New Testament. Tools: js/art/picture-book.js and scenery.js.
// Each page follows its passage, in order. God the Father is never drawn as a person.
import { WALK, madeWell, ridesHome } from "./along-the-way.js";
import {
  FILLS,
  LETS_DOWN,
  PULLS,
  fallsAtHisKnees,
  intoDeepWater,
  letsDownTheNets,
  netsFill,
} from "./nets-full-of-fish.js";
import { CALMS, STORM, allIsCalm, heSleeps } from "./the-storm-is-still.js";
import { DESERT_ROAD, downTheRoad } from "./on-the-road.js";
import { paulMeetsJesus } from "./paul-meets-jesus.js";
import { theHolySpiritComes } from "./the-holy-spirit-comes.js";
import { seenFrom } from "./camera.js";
import { childrenAndBartimaeus } from "./let-the-children-come.js";
import { prodigal } from "./lost-and-found.js";
import { roof } from "./through-the-roof.js";
import { paulsShipwreck } from "./pauls-shipwreck.js";
import { peterSetFree, singingInPrison } from "./prison-doors.js";
import { walksOnTheWater } from "./walks-on-the-water.js";
import { zacchaeus } from "./zacchaeus.js";
import { beforeTheBirth, jesusIsBorn } from "./birth-of-jesus.js";
import { fiveLoaves } from "./five-loaves.js";
import { goodSamaritan } from "./good-samaritan.js";
import { jesusIsAlive } from "./jesus-is-alive.js";
import { breakfastOnTheShore, marySeesJesus } from "./jesus-with-his-friends.js";
import { backdrop, onePicture, paint, pictureBook, put, someone, storybook } from "./picture-book.js";
import { drawScene } from "./pages-short-stories.js";
import { LOVE_GOD, LOVE_NEIGHBOR } from "./pages-whole-passages.js";
import { beam, crowd, moon, shadow, starlight, sun } from "./scenery.js";

// Changes used often: appearing, fading away. People stand in their places and never slide.
const shows = (start, end) => ({ [`0-${start}`]: [0, 0, 0], [`${end}-100`]: [0, 0, 1] });
const leaves = (start, end) => ({ [`0-${start}`]: [0, 0, 1], [`${end}-100`]: [0, 0, 0] });
const air = { shade: false };
const town = () => backdrop("ancient_city_street");

// An angel speaks to Joseph in a dream (1:20-23). Jesus is born, and Joseph names Him (1:24-25).
const josephsDream = (chapter) =>
  storybook(
    chapter,
    "dream",
    "Joseph is worried. While he sleeps, an angel tells him not to be afraid to take Mary as his wife. Then baby Jesus is born, and Joseph gives Him His name.",
    [
      {
        from: 1,
        words: "In a dream, an angel tells Joseph not to be afraid to take Mary as his wife.",
        seconds: 11,
        parts: [
          backdrop("home_night"),
          paint(beam(250, 160), { at: shows(15, 40) }),
          put("joseph_asleep", 118, 200, 158),
          put("angel_standing", 250, 160, 110, { ...air, at: shows(15, 45) }),
          put("lamp_on_table", 330, 192, 54),
        ],
      },
      {
        from: 24,
        words: "Baby Jesus is born, and Joseph gives Him His name.",
        seconds: 11,
        parts: [backdrop("mary_holds_baby_jesus")],
      },
    ],
  );

// Wise men follow the star to Jerusalem and on to the house (2:1-11); they bow and give gold,
// frankincense and myrrh. Warned in a dream, the family leaves for Egypt by night (2:13-14).
const magi = (chapter) =>
  storybook(
    chapter,
    "magi",
    "Wise men from the east ride their camels, following a star. They find the child Jesus with His mother Mary, bow down and give Him gold, frankincense and myrrh. Then by night Joseph takes Mary and Jesus safely to Egypt.",
    [
      {
        from: 1,
        words: "Wise men from the east follow a star to find the new King.",
        seconds: 13,
        parts: downTheRoad(
          13,
          DESERT_ROAD,
          [
            ["camel_saddled", 26, 84, 184],
            ["camel_saddled", 128, 84, 184],
            ["camel_saddled", 230, 84, 184],
            ["wise_man_red", 74, 98],
            ["wise_man_blue", 176, 100],
            ["wise_man_green", 278, 98],
          ],
          { night: starlight(18, 60) + sun(306, 30, 5, "#fff3c4"), hop: 1.4 },
        ),
      },
      {
        from: 9,
        words:
          "They find Jesus with His mother Mary. They bow down and give Him gold, frankincense and myrrh.",
        seconds: 12,
        parts: [backdrop("wise_men_visit_young_jesus_house")],
      },
      {
        from: 13,
        words: "At night, Joseph takes Mary and Jesus away to Egypt, where they will be safe.",
        seconds: 13,
        parts: downTheRoad(
          13,
          DESERT_ROAD,
          [
            ["donkey", 62, 92, 190],
            ["mary", 196, 102],
            ["boy_standing", 144, 56, 198],
            ["joseph_sad", 268, 110],
          ],
          { night: starlight(24, 60) + moon(60, 30, 10), hop: 1.4 },
        ),
      },
    ],
    1,
  );

// John baptizes in the Jordan. Jesus comes up from the water; the Spirit comes down like a dove
// (Matthew 3:13-17).
const baptism = (chapter) =>
  storybook(
    chapter,
    "baptism",
    "John the Baptist stands in the Jordan River. Jesus comes to be baptized. A light shines from heaven and a dove comes down.",
    [
      {
        from: { "MAT.3": 1, "MRK.1": 1 },
        words:
          "John lives in the wilderness and eats locusts and wild honey. He tells people to turn back to God.",
        seconds: 9,
        parts: [
          backdrop("wilderness_desert_road"),
          put("john_baptist_locust_food", 180, 190, 126, { loop: "breathe", talks: true }),
        ],
      },
      {
        from: { "MAT.3": 5, "MRK.1": 5, "LUK.3": 1 },
        words: "People come to John, and he baptizes them in the Jordan River.",
        seconds: 9,
        parts: [backdrop("john_baptizes_people")],
      },
      {
        from: { "MAT.3": 13, "MRK.1": 9, "LUK.3": 21 },
        words:
          "Jesus is baptized too. When He comes up out of the water, the Spirit comes down like a dove, and a voice speaks from heaven.",
        seconds: 12,
        parts: [backdrop("jesus_baptism")],
      },
    ],
  );

// Jesus goes up on the mountain and teaches the crowds (Matthew 5:1-2): the birds and the flowers (6:26-29).
const sermon = () =>
  pictureBook(
    "sermon",
    "Jesus goes up on a hillside and teaches many people. He tells them to look at the birds and the wildflowers, which God cares for.",
    [
      { seconds: 11, parts: [backdrop("sermon_on_mount")] },
      {
        seconds: 11,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          someone("jesus", 180, { size: 112 }),
          put("wildflowers", 86, 196, 88, { loop: "sway" }),
          put("wildflowers", 288, 194, 80, { loop: "sway", wait: 2 }),
          put("sparrow", 236, 190, 28),
          put("sparrow", 130, 194, 26, { flip: true }),
        ],
      },
    ],
  );

// Stories Jesus tells about the kingdom of heaven: the sower (Matthew 13:3-9, 18-23), the mustard seed
// (13:31-32), the treasure (13:44) and the pearl (13:45-46).
const parables = (chapter) =>
  storybook(
    chapter,
    "parables",
    "Jesus tells stories about the kingdom of heaven: a sower and four kinds of soil, a tiny mustard seed that grows big, a treasure hidden in a field, and one very precious pearl. Then He goes to His hometown.",
    [
      {
        from: 1,
        words:
          "A farmer scatters seed. Some falls on the path, some on rocks and some among thorns. The seed in good soil grows!",
        seconds: 12,
        parts: [backdrop("sower_four_soils")],
      },
      {
        from: 31,
        words: "A mustard seed is tiny, but it grows so big that birds come and rest in its branches.",
        seconds: 10,
        parts: [backdrop("mustard_seed_and_tree")],
      },
      {
        from: 44,
        words: "A man finds treasure hidden in a field. He gladly sells all he has to buy that field.",
        seconds: 9,
        parts: [backdrop("hidden_treasure")],
      },
      {
        from: 45,
        words: "A merchant finds one very precious pearl, and he sells everything he has to buy it.",
        seconds: 9,
        parts: [backdrop("pearl_of_great_price")],
      },
      {
        from: 53,
        words:
          "Jesus teaches in His hometown. People there remember Him as the carpenter’s son, and they do not believe Him.",
        seconds: 11,
        parts: [backdrop("joseph_carpentry")],
      },
    ],
  );

// Ten bridesmaids, five of them ready (Matthew 25:1-13). Servants trusted with their master's money
// (25:14-30).
const ready = (chapter) =>
  storybook(
    chapter,
    "ready",
    "Jesus tells two stories about being ready. Ten bridesmaids wait with lamps, and five have brought enough oil. A master trusts his servants with money, and two of them use it well.",
    [
      {
        from: 1,
        words:
          "Ten bridesmaids wait for the bridegroom. Five have extra oil for their lamps, and five do not.",
        seconds: 11,
        parts: [backdrop("ten_bridesmaids")],
      },
      {
        from: 14,
        words:
          "Jesus tells another story. A master goes on a trip, and he trusts three servants with his money.",
        seconds: 11,
        parts: [
          backdrop("home_room"),
          someone("elder_red", 64, { size: 112, talks: true }),
          someone("man_blue", 160, { size: 104, flip: true }),
          someone("man_green", 232, { size: 106, flip: true }),
          someone("youth_rust_sad", 314, { size: 92, flip: true, shakes: true }),
        ],
      },
    ],
  );

// The boat fills in the storm while Jesus sleeps; the disciples are afraid. He tells the wind and
// the sea to be still (Mark 4:37-41).
const storm = (chapter) =>
  storybook(
    chapter,
    "storm",
    "A great storm hits the boat, and Jesus is asleep. His friends are afraid and wake Him. Jesus tells the wind and the waves to be still, and the sea grows calm." +
      (chapter === "MAT.8" ? " Before this, a Roman officer asks Jesus to heal his servant." : ""),
    [
      {
        from: { "MAT.8": 5 },
        words:
          "A Roman officer believes that Jesus only has to say the word to heal his servant. Jesus says, “Go! As you have believed, so will it be done for you.” The servant is healed.",
        seconds: 12,
        parts: [backdrop("centurion_asks_jesus")],
      },
      {
        from: { "MAT.8": 23, "MRK.4": 1, "LUK.8": 1 },
        words: "A great storm hits the boat, and Jesus is asleep. His friends are afraid.",
        seconds: STORM,
        parts: heSleeps(),
      },
      {
        from: { "MAT.8": 26, "LUK.8": 24 },
        words: "Jesus gets up and speaks to the wind and the waves.",
        seconds: 9,
        parts: [backdrop("jesus_calms_storm")],
      },
      {
        from: { "MRK.4": 39 },
        words: "Jesus gets up and speaks to the wind and the sea. “Silence!” He commands. “Be still!”",
        seconds: 9,
        parts: [backdrop("jesus_calms_storm")],
      },
      {
        from: { "MAT.8": 27, "MRK.4": 40, "LUK.8": 25 },
        words: "The wind stops and the sea is calm. The disciples are amazed.",
        seconds: CALMS,
        parts: allIsCalm(),
      },
    ],
  );

// Five loaves and two fish feed over five thousand, with twelve baskets left (John 6:5-13).
const loaves = (chapter) =>
  storybook(
    chapter,
    "loaves",
    "A boy gives his small lunch of bread and fish. Jesus thanks God, and there is enough for the whole crowd, with baskets left over." +
      (chapter === "LUK.9"
        ? " Later, on a mountain, Jesus shines with bright light, and He makes a boy well."
        : ""),
    [
      {
        from: { "MRK.6": 1 },
        words:
          "Jesus teaches in His hometown. People there remember Him as the carpenter, Mary’s son, and they do not believe Him.",
        seconds: 11,
        parts: [backdrop("joseph_carpentry")],
      },
      {
        from: { "MRK.6": 14 },
        words: "John the Baptist is in prison, because he told King Herod what was right.",
        seconds: 10,
        parts: [backdrop("john_baptist_in_prison")],
      },
      {
        from: { "MRK.6": 21 },
        words:
          "At his birthday feast King Herod makes a foolish promise, and because of it John is put to death. John’s friends lay him in a tomb.",
        seconds: 10,
        parts: [backdrop("herod_banquet_covered_platter", { hush: true })],
        gentle: [backdrop("john_baptist_in_prison", { hush: true })],
      },
      {
        from: { "MRK.6": 30, "LUK.9": 1 },
        words: "A big crowd is hungry, and there are only five loaves and two fish.",
        seconds: 10,
        parts: [
          backdrop("sea_of_galilee"),
          someone("jesus", 224, { size: 112 }),
          someone("samuel_boy", 120, { size: 82, comes: -1 }),
          put("five_loaves_two_fish", 166, 198, 52, { at: shows(45, 58) }),
          someone("peter_open", 312, { size: 104, flip: true, talks: true }),
        ],
      },
      {
        from: { "MRK.6": 41, "LUK.9": 16 },
        words: "Jesus thanks God for the food.",
        seconds: 9,
        parts: [backdrop("feeding_five_thousand")],
      },
      {
        from: { "MRK.6": 42 },
        words: "There is bread and fish for everyone.",
        seconds: 10,
        parts: [backdrop("feeding_distribution_baskets")],
      },
      {
        from: { "MRK.6": 43, "LUK.9": 17 },
        words: "Everyone has enough, with twelve baskets left over!",
        seconds: 12,
        parts: [backdrop("feeding_twelve_baskets_leftovers")],
      },
      {
        from: { "LUK.9": 28 },
        words:
          "On a mountain, Jesus shines with bright light. Moses and Elijah talk with Him, and Peter, James and John see it.",
        seconds: 12,
        parts: [backdrop("transfiguration")],
      },
      {
        from: { "LUK.9": 37 },
        words: "The next day a father asks Jesus to help his only son, and Jesus makes the boy well.",
        seconds: 11,
        parts: [backdrop("boy_restored_mark9")],
      },
    ],
  );

// Another day, seven loaves and a few small fish feed four thousand (Matthew 15:32-38).
const fourThousand = () =>
  pictureBook(
    "seven",
    "A big crowd has been with Jesus for three days, and they are hungry. Jesus cares about them. He gives thanks for seven loaves and a few fish, and everyone has enough.",
    [
      {
        seconds: 14,
        parts: [
          backdrop("desert_dusk"),
          someone("jesus", 180, { y: 164, size: 104 }),
          someone("peter_open", 118, { y: 170, size: 86 }),
          someone("man_green", 54, { y: 172, size: 86 }),
          someone("elder_red", 250, { y: 170, size: 86, flip: true }),
          someone("youth_rust", 312, { y: 172, size: 78, flip: true }),
          someone("young_woman_standing_plum", 30, { size: 80 }),
          someone("young_woman_standing_gold", 321, { size: 80, flip: true }),
          ...[92, 150, 208, 266].map((x, i) =>
            put("loaves_and_fish", x, 199, 48, {
              at: { [`0-${15 + i * 12}`]: [0, 6, 0, 0.6], [`${27 + i * 12}-100`]: [0, 0, 1, 1] },
            }),
          ),
        ],
      },
    ],
  );

// Jesus helps the tired fishermen catch more fish than their nets can hold (Luke 5:4-10).
const nets = (chapter) =>
  storybook(
    chapter,
    "nets",
    "Peter and his friends have fished and caught nothing. Jesus tells them to let down their nets, and the nets fill with fish. Jesus asks Peter to follow Him.",
    [
      {
        from: 1,
        words: "A big crowd comes to the lake to hear Jesus teach about God.",
        seconds: 9,
        parts: [backdrop("jesus_shore_crowds")],
      },
      {
        from: 4,
        words: "“Put out into deep water and let down your nets for a catch,” Jesus tells Simon Peter.",
        seconds: PULLS,
        parts: intoDeepWater(),
      },
      {
        from: 5,
        words:
          "Peter and his friends have worked all night and caught nothing. But because Jesus says so, he lets down the nets.",
        seconds: LETS_DOWN,
        parts: letsDownTheNets(),
      },
      {
        from: 6,
        words: "Now there are so many fish that the nets begin to tear!",
        seconds: FILLS,
        parts: netsFill(),
      },
      {
        from: 8,
        words: "Peter falls at Jesus’ knees. “Go away from me, Lord,” he says, “for I am a sinful man.”",
        seconds: LETS_DOWN,
        parts: [seenFrom([140, 110, 1.35], [128, 108, 1.7], fallsAtHisKnees())],
      },
      {
        from: 10,
        words:
          "Jesus says to Simon Peter, “Do not be afraid.” He tells him, “From now on you will catch men.”",
        seconds: 11,
        parts: [backdrop("calling_fishermen")],
      },
    ],
  );

// "Let the little children come to Me" (Matthew 19, Luke 18; Mark 10 is in let-the-children-come.js).
const children = (chapter) =>
  chapter === "MRK.10"
    ? childrenAndBartimaeus(chapter)
    : storybook(
        chapter,
        "children",
        "Families bring their children to Jesus. The disciples try to send them away. Jesus welcomes the children, and He blesses them. A rich young man asks Him about eternal life." +
          (chapter === "MAT.19" ? "" : " Later a blind man calls out to Him, and Jesus gives him his sight."),
        [
          {
            from: { "MAT.19": 1, "LUK.18": 1 },
            words: "Families bring their children to Jesus, but the disciples try to send them away.",
            seconds: 8,
            parts: [
              backdrop("flat_roof_home"),
              someone("jesus", 256, { size: 110 }),
              someone("peter_open", 188, { flip: true, size: 104, shakes: true }),
              someone("young_woman_worried_rust", 50, { size: 104, comes: -1 }),
              someone("girl_scared", 98, { size: 76, comes: -1 }),
              someone("boy_scared", 136, { size: 74, comes: -1 }),
            ],
          },
          {
            from: { "MAT.19": 14, "LUK.18": 16 },
            words:
              "Jesus says, “Let the little children come to Me, and do not hinder them!” God’s kingdom belongs to people like these.",
            seconds: 12,
            parts: [backdrop("jesus_welcomes_blesses_children")],
          },
          {
            from: { "MAT.19": 16, "LUK.18": 18 },
            words:
              "A rich man asks Jesus how to have eternal life. Jesus tells him to give what he has to the poor. “Then come, follow Me.” The man is very sad.",
            seconds: 12,
            parts: [backdrop("rich_young_ruler")],
          },
          {
            from: { "LUK.18": 35 },
            words: "Jesus stops. He tells them to bring the blind man to Him.",
            seconds: 10,
            parts: [backdrop("bartimaeus_seeking")],
          },
          {
            from: { "LUK.18": 42 },
            words:
              "Jesus gives him his sight. “Your faith has healed you,” He says. The man follows Jesus along the road.",
            seconds: 10,
            parts: [backdrop("bartimaeus_healed")],
          },
        ],
      );

// The good shepherd cares for His sheep (John 10:11-14).
const sheep = () =>
  pictureBook(
    "sheep",
    "A shepherd cares for his sheep on green grass beside quiet water. One little lamb is by itself, and he goes and brings it back to the others.",
    [
      {
        seconds: 11,
        parts: [
          backdrop("green_pasture"),
          someone("jesus", 176, { size: 112 }),
          put("lamb", 104, 192, 60, { loop: "breathe" }),
          put("lamb", 236, 198, 56, { flip: true, loop: "breathe", wait: 2 }),
          put("lamb", 58, 197, 46, { loop: "breathe", wait: 4 }),
        ],
      },
      {
        seconds: 12,
        parts: [
          backdrop("hills_dusk"),
          put("lamb", 200, 192, 46, { loop: "breathe" }),
          someone("jesus", 146, { size: 112 }),
        ],
      },
    ],
  );

// Water becomes wine at a wedding: six stone jars, filled to the brim (John 2:1-10).
const cana = (chapter) =>
  storybook(
    chapter,
    "cana",
    "At a wedding the wine runs out, and Mary tells Jesus. He asks the servants to fill the big stone jars with water, and the water becomes good wine. Later, in Jerusalem, He clears the temple of the people buying and selling there.",
    [
      {
        from: 1,
        words: "At a wedding the wine runs out, and Mary tells Jesus.",
        seconds: 9,
        parts: [
          backdrop("home_room"),
          paint(
            `<path d="M0 16 q 45 30 90 0 q 45 30 90 0 q 45 30 90 0 q 45 30 90 0" fill="none" stroke="#7a9a55" stroke-width="7"/>`,
          ),
          someone("mary_sad", 118, { size: 108 }),
          someone("jesus", 206, { size: 112 }),
          someone("man_blue", 304, { flip: true, size: 104 }),
        ],
      },
      {
        from: 5,
        words: "Mary says to the servants, “Do whatever He tells you.”",
        seconds: 8,
        parts: [
          backdrop("home_room_2"),
          paint(
            `<path d="M0 16 q 45 30 90 0 q 45 30 90 0 q 45 30 90 0 q 45 30 90 0" fill="none" stroke="#7a9a55" stroke-width="7"/>`,
          ),
          someone("jesus", 58, { size: 110 }),
          put("mary_cana_directing", 158, 188, 114, { loop: "breathe", talks: true }),
          someone("youth_rust", 262, { size: 92, flip: true, bows: true }),
          someone("man_green", 326, { size: 104, flip: true, bows: true }),
        ],
      },
      {
        from: 7,
        words:
          "“Fill the jars with water,” Jesus tells the servants. They fill six big stone jars, and Jesus makes the water into good wine.",
        seconds: 13,
        parts: [backdrop("cana_wedding")],
      },
      {
        from: 13,
        words:
          "Jesus sends out the animals and turns over the tables of the money changers. “How dare you turn My Father’s house into a marketplace!” He says.",
        seconds: 12,
        parts: [backdrop("temple_cleansing_money_tables")],
      },
    ],
  );

// Jesus rides a young donkey into Jerusalem, with cloaks and branches on the road (Matthew 21:6-9; John 12:13).
const palms = (chapter) =>
  storybook(
    chapter,
    "palms",
    "Jesus sends two disciples to bring a young donkey. He rides it into Jerusalem. People lay cloaks and branches on the road and shout for joy." +
      (chapter === "JHN.12"
        ? " Before this, at supper in Bethany, Mary pours perfume on His feet."
        : " In the temple, He turns over the tables of the money changers."),
    [
      {
        from: { "JHN.12": 1 },
        words: "At supper in Bethany, Mary pours costly perfume on Jesus’ feet and wipes them with her hair.",
        seconds: 11,
        parts: [backdrop("mary_bethany_anoints")],
      },
      {
        from: { "MAT.21": 1, "MRK.11": 1 },
        words: "Jesus sends two of His disciples to bring Him a young donkey.",
        seconds: 9,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          someone("jesus", 84, { size: 112, talks: true }),
          someone("john_apostle", 268, { size: 98 }),
          someone("peter_open", 322, { size: 100 }),
        ],
      },
      {
        from: { "MAT.21": 7, "MRK.11": 7, "JHN.12": 12 },
        words: "He rides into Jerusalem. People lay cloaks and branches on the road and shout, “Hosanna!”",
        seconds: 12,
        parts: [backdrop("palm_sunday")],
      },
      {
        from: { "MAT.21": 12, "MRK.11": 15 },
        words:
          "In the temple, Jesus turns over the tables of the money changers. He says what is written: “My house will be called a house of prayer.”",
        seconds: 11,
        parts: [backdrop("temple_cleansing_money_tables")],
      },
    ],
  );

// The last supper: bread and the cup (Luke 22:19-20). The night brings sorrow (Matthew 26:37-39).
// "Like drops of blood" (Luke 22:44): one small drop that slides slowly down His face.
const sweat = `<path class="pb-drip" d="M134.4 61 q 1.5 2.6 0 3.6 q -1.5 -1 0 -3.6 Z" fill="#a3322b"/>`;
const night = `<rect width="360" height="200" fill="#10101f" opacity=".32"/>`;
const supper = (chapter) =>
  storybook(
    chapter,
    "supper",
    "Jesus washes the feet of His disciples. He eats a special supper with them, gives thanks and shares the bread and the cup. Afterward He goes out among the olive trees at night and prays, full of sorrow.",
    [
      {
        from: { "JHN.13": 1 },
        words:
          "So Jesus washes Peter’s feet too, and He dries them with the towel.",
        seconds: 11,
        parts: [backdrop("jesus_washes_peter_feet")],
      },
      {
        from: { "MAT.26": 1, "MRK.14": 1, "LUK.22": 1 },
        words:
          "Jesus eats a special supper with His disciples. He gives thanks and shares the bread and the cup.",
        seconds: 12,
        parts: [backdrop("last_supper")],
      },
      {
        from: { "MAT.26": 26 },
        words: "“Take and eat; this is My body.” Then He gives them the cup. “Drink from it, all of you.”",
        seconds: 12,
        parts: [backdrop("last_supper")],
      },
      {
        from: { "MRK.14": 22 },
        words: "“Take it; this is My body.” Then He gives them the cup, and they all drink from it.",
        seconds: 12,
        parts: [backdrop("last_supper")],
      },
      {
        from: { "LUK.22": 19 },
        words: "“This is My body, given for you; do this in remembrance of Me.”",
        seconds: 12,
        parts: [backdrop("last_supper")],
      },
      {
        from: { "JHN.13": 31 },
        words:
          "“A new commandment I give you: Love one another. As I have loved you, so you also must love one another.”",
        seconds: 11,
        parts: [backdrop("last_supper")],
      },
      {
        from: { "MAT.26": 34, "MRK.14": 30, "LUK.22": 34 },
        words:
          "Jesus tells Peter that before the rooster crows, Peter will say three times that he does not know Him. Peter does not think he ever would!",
        seconds: 11,
        parts: [
          backdrop("hills_night"),
          someone("jesus_adult_solemn", 128, { size: 122, talks: true }),
          someone("peter_open_sad", 232, { size: 112, flip: true, shakes: true, start: 5 }),
        ],
      },
      {
        from: { "LUK.22": 39 },
        words: "At night Jesus goes to the Mount of Olives, as He often does. He kneels down and prays.",
        seconds: 11,
        parts: [
          backdrop("garden_at_night"),
          paint(beam(186, 110)),
          someone("jesus_praying", 186, { size: 122 }),
        ],
      },
      {
        from: { "MAT.26": 36, "MRK.14": 32 },
        words: "At night Jesus goes to a place called Gethsemane to pray. He is in great sorrow.",
        seconds: 11,
        parts: [backdrop("gethsemane_jesus_praying", { hush: true })],
        gentle: [backdrop("garden_at_night"), someone("jesus_praying", 186, { size: 122 })],
      },
      {
        from: { "MAT.26": 39 },
        words:
          "Jesus prays, “My Father, if it is possible, let this cup pass from Me. Yet not as I will, but as You will.”",
        seconds: 12,
        parts: [backdrop("gethsemane_jesus_praying", { hush: true })],
        gentle: [backdrop("garden_at_night"), someone("jesus_praying", 186, { size: 122 })],
      },
      {
        from: { "MRK.14": 36 },
        words:
          "“Abba, Father,” He says, “all things are possible for You. Take this cup from Me. Yet not what I will, but what You will.”",
        seconds: 12,
        parts: [backdrop("gethsemane_jesus_praying", { hush: true })],
        gentle: [backdrop("garden_at_night"), someone("jesus_praying", 186, { size: 122 })],
      },
      {
        from: { "LUK.22": 42 },
        words:
          "Jesus prays, “Father, if You are willing, take this cup from Me. Yet not My will, but Yours be done.”",
        seconds: 12,
        parts: [
          backdrop("garden_at_night"),
          paint(beam(186, 110)),
          someone("jesus_praying", 186, { size: 122 }),
        ],
      },
      {
        from: { "LUK.22": 44 },
        words:
          "He is in anguish and prays even harder. His sweat is like drops of blood falling to the ground.",
        seconds: 12,
        parts: [backdrop("gethsemane_jesus_praying", { hush: true }), paint(sweat)],
        gentle: [backdrop("garden_at_night"), someone("jesus_praying", 186, { size: 122 })],
      },
      {
        from: { "MAT.26": 40, "MRK.14": 37, "LUK.22": 45 },
        words: "Jesus comes back and finds His friends asleep.",
        seconds: 9,
        parts: [backdrop("gethsemane_disciples_sleeping", { hush: true })],
      },
      {
        from: { "MAT.26": 42 },
        words:
          "Jesus prays again, “My Father, if this cup cannot pass unless I drink it, may Your will be done.” His friends fall asleep again.",
        seconds: 10,
        parts: [backdrop("jesus_prays_garden_disciples_sleep", { hush: true })],
        gentle: [backdrop("garden_at_night"), someone("jesus_praying", 186, { size: 122 })],
      },
      {
        from: { "MRK.14": 39 },
        words: "Jesus goes away and prays again, and they fall asleep again.",
        seconds: 10,
        parts: [backdrop("jesus_prays_garden_disciples_sleep", { hush: true })],
        gentle: [backdrop("garden_at_night"), someone("jesus_praying", 186, { size: 122 })],
      },
      {
        from: { "MAT.26": 47, "MRK.14": 43, "LUK.22": 47 },
        words: "Judas leads the men who come to take Jesus away. He greets Jesus with a kiss.",
        seconds: 9,
        parts: [backdrop("judas_betrayal", { hush: true })],
      },
      {
        from: { "LUK.22": 50 },
        words: "One of His friends hurts a servant’s ear, but Jesus says to stop, and He heals him.",
        seconds: 10,
        parts: [backdrop("jesus_heals_malchus")],
      },
      {
        from: { "MAT.26": 69, "MRK.14": 66, "LUK.22": 54 },
        words:
          "They take Jesus to the high priest’s house, and Peter waits outside by a fire. A servant girl says he was with Jesus. Peter is afraid, and says it is not true.",
        seconds: 10,
        parts: [backdrop("peter_first_denial")],
      },
      {
        from: { "MAT.26": 71, "MRK.14": 69, "LUK.22": 58 },
        words: "Peter is asked again. Again he says no.",
        seconds: 9,
        parts: [backdrop("peter_second_denial")],
      },
      {
        from: { "MAT.26": 73, "MRK.14": 70, "LUK.22": 59 },
        words: "For the third time, Peter says he does not know Jesus.",
        seconds: 9,
        parts: [backdrop("peter_third_denial")],
      },
      {
        from: { "MAT.26": 74, "MRK.14": 72, "LUK.22": 60 },
        words: "Then a rooster crows, and Peter remembers what Jesus told him.",
        seconds: 9,
        parts: [backdrop("rooster_crows")],
      },
      {
        from: { "MAT.26": 75, "LUK.22": 62 },
        words: "Peter goes outside and cries.",
        seconds: 9,
        parts: [backdrop("peter_weeps")],
      },
    ],
    0,
  );

// The crosses stand far off; the sky is dark (Luke 23:44). His mother and friends grieve nearby
// (John 19:25-27). He is laid in a tomb (Luke 23:53).
const cross = (chapter) =>
  storybook(
    chapter,
    "cross",
    "Soldiers put a crown of thorns on Jesus. He carries His cross. The sky grows dark over three crosses on a faraway hill. Mary and the friends of Jesus stand together, very sad. Then a tomb is closed with a big stone.",
    [
      {
        from: { "MAT.27": 1 },
        words: "Judas is filled with remorse for what he has done, and he gives back the silver coins.",
        seconds: 9,
        parts: [backdrop("judas_remorse")],
      },
      {
        from: { "MAT.27": 5 },
        words: "Judas goes away, full of sorrow, and he dies.",
        seconds: 8,
        parts: [backdrop("quiet_landscape", { hush: true })],
      },
      {
        from: { "MAT.27": 11, "MRK.15": 1, "LUK.23": 1, "JHN.19": 1 },
        words: "Pilate, the governor, questions Jesus.",
        seconds: 9,
        parts: [
          backdrop("stone_hall"),
          someone("pontius_pilate_stern_questioning", 116, { size: 118, talks: true }),
          someone("jesus_adult_solemn", 236, { size: 112, flip: true }),
          someone("roman_tomb_guard_b_alert", 306, { size: 108, flip: true }),
        ],
      },
      {
        from: { "MAT.27": 22, "MRK.15": 13 },
        words: "The crowd shouts for Jesus to be put on a cross, and Pilate gives in.",
        seconds: 9,
        parts: [
          backdrop("stone_hall"),
          paint(crowd(180, 150, 340, "worried")),
          someone("pontius_pilate_stern_questioning", 70, { size: 116 }),
          someone("jesus_adult_solemn", 140, { size: 112 }),
          someone("leader_gray", 226, { size: 106, flip: true, talks: 1 }),
          someone("leader_stern", 276, { size: 108, flip: true, talks: 2 }),
          someone("roman_tomb_guard_b_alert", 330, { size: 108, flip: true }),
        ],
      },
      {
        from: { "MAT.27": 24 },
        words: "Pilate washes his hands in front of everyone, and he hands Jesus over.",
        seconds: 9,
        parts: [
          backdrop("stone_hall"),
          someone("pontius_pilate_handwashing", 150, { size: 120 }),
          someone("jesus_adult_solemn", 250, { size: 112, flip: true }),
        ],
      },
      {
        from: { "MAT.27": 27, "MRK.15": 16 },
        words:
          "Soldiers press a crown of thorns onto His head and make fun of Him. It hurts Jesus very much.",
        seconds: 11,
        parts: [backdrop("jesus_mocked_soldiers", { hush: true })],
        gentle: [backdrop("stone_hall"), someone("jesus_adult_solemn", 180, { size: 118 })],
      },
      {
        from: { "JHN.19": 2 },
        words:
          "Soldiers press a crown of thorns onto His head and hurt Him. Pilate brings Jesus out to the people.",
        seconds: 11,
        parts: [backdrop("jesus_pilate_after_mistreatment", { hush: true })],
        gentle: [backdrop("stone_hall"), someone("jesus_adult_solemn", 180, { size: 118 })],
      },
      {
        from: { "MAT.27": 31, "MRK.15": 20 },
        words: "Then the soldiers lead Jesus away to be put on a cross.",
        seconds: 9,
        parts: [
          town(),
          paint(shadow(0.4)),
          someone("mary_grieving", 60, { mood: "cry", size: 98 }),
          someone("john_apostle_sorrow", 322, { flip: true, size: 90 }),
          someone("jesus_carrying_cross_thorns", 176, { size: 128 }),
        ],
      },
      {
        from: { "LUK.23": 26, "JHN.19": 17 },
        words: "The crowd shouts for Jesus to be put on a cross, and Pilate gives in. Jesus is led away.",
        seconds: 9,
        parts: [
          town(),
          paint(shadow(0.4)),
          someone("mary_grieving", 60, { mood: "cry", size: 98 }),
          someone("john_apostle_sorrow", 322, { flip: true, size: 90 }),
          someone("jesus_carrying_cross_thorns", 176, { size: 128 }),
        ],
      },
      {
        from: { "MAT.27": 33, "MRK.15": 22, "LUK.23": 33 },
        words: "Jesus is put on a cross, with another man on each side of Him. Later the sky grows dark.",
        seconds: 12,
        parts: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "LUK.23": 34 },
        words: "Jesus says, “Father, forgive them, for they do not know what they are doing.”",
        seconds: 12,
        parts: [backdrop("cross_soldiers_check", { hush: true })],
        gentle: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "LUK.23": 39 },
        words:
          "One of the men beside Him asks Jesus to remember him. Jesus says, “Truly I tell you, today you will be with Me in Paradise.”",
        seconds: 12,
        parts: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "JHN.19": 25 },
        words:
          "Jesus’ mother stands near the cross, with other women and the disciple He loves. He says to her, “Woman, here is your son.”",
        seconds: 12,
        parts: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "JHN.19": 27 },
        words:
          "Then He says to the disciple, “Here is your mother.” From then on, this disciple takes her into his home.",
        seconds: 12,
        parts: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "MAT.27": 46 },
        words:
          "Jesus cries out in a loud voice, “Eli, Eli, lema sabachthani?” It means, “My God, My God, why have You forsaken Me?”",
        seconds: 12,
        parts: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "MRK.15": 34 },
        words:
          "Jesus cries out in a loud voice, “Eloi, Eloi, lema sabachthani?” It means, “My God, My God, why have You forsaken Me?”",
        seconds: 12,
        parts: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "MAT.27": 48, "MRK.15": 36 },
        words: "Someone lifts a sponge of sour wine up to Jesus.",
        seconds: 11,
        parts: [backdrop("cross_sour_wine", { hush: true }), paint(night, { at: shows(10, 90) })],
        gentle: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "JHN.19": 28 },
        words: "Jesus says, “I am thirsty.” Someone lifts a sponge of sour wine up to Him.",
        seconds: 11,
        parts: [backdrop("cross_sour_wine", { hush: true }), paint(night, { at: shows(10, 90) })],
        gentle: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "LUK.23": 46 },
        words: "Jesus calls out in a loud voice, “Father, into Your hands I commit My Spirit.”",
        seconds: 12,
        parts: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "JHN.19": 30 },
        words: "Jesus says, “It is finished.” He bows His head, and He dies.",
        seconds: 12,
        parts: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "MAT.27": 50, "MRK.15": 37, "LUK.23": 47, "JHN.19": 31 },
        words:
          chapter === "JHN.19"
            ? "Jesus has died for us. A soldier pierces His side with a spear, and blood and water come out."
            : chapter === "LUK.23"
              ? "Jesus has died. A soldier who sees it says He was a righteous man."
              : "Jesus dies on the cross. A soldier who sees it says that He truly was the Son of God.",
        seconds: 12,
        parts: [backdrop("cross_soldiers_check", { hush: true })],
        gentle: [backdrop("crucifixion_witnesses", { hush: true })],
      },
      {
        from: { "MAT.27": 57, "MRK.15": 42, "LUK.23": 50, "JHN.19": 38 },
        words: "A man named Joseph, from Arimathea, goes to Pilate and asks for the body of Jesus.",
        seconds: 10,
        parts: [backdrop("joseph_requests_body_from_pilate")],
      },
      {
        from: { "MAT.27": 59, "MRK.15": 46, "LUK.23": 53 },
        words: "Joseph wraps Jesus in linen and lays Him in a tomb.",
        seconds: 9,
        parts: [seenFrom([72, 112, 1.6], [72, 112, 1.6], [backdrop("nicodemus_spices_burial", { hush: true })])],
      },
      {
        from: { "JHN.19": 39 },
        words:
          "Nicodemus comes too, bringing spices. Together they wrap Jesus in linen and lay Him in a new tomb.",
        seconds: 11,
        parts: [backdrop("nicodemus_spices_burial", { hush: true })],
      },
      {
        from: { "MAT.27": 62 },
        words: "Soldiers seal the stone and stand guard at the tomb.",
        seconds: 8,
        parts: [
          backdrop("tomb_closed_night"),
          someone("roman_tomb_guard_a_alert", 160, { size: 116 }),
          someone("roman_tomb_guard_b_alert", 328, { size: 116, flip: true }),
        ],
      },
    ],
    1,
  );

// The women find the stone rolled away; an angel says He has risen (Matthew 28:2-6). Mary weeps, and
// Jesus speaks to her: He is alive (John 20:11-18).
const risen = (chapter) =>
  storybook(
    chapter,
    "risen",
    "Early in the morning, women come to the tomb, sad. The stone is rolled away, and an angel tells them Jesus has risen. Then they see Jesus, alive, and they are full of joy." +
      (chapter === "LUK.24"
        ? " Jesus walks along the road with two of His friends, and they do not know Him until He breaks the bread."
        : ""),
    [
      {
        from: { "MRK.16": 1 },
        words: "Early in the morning, the stone is rolled away from the tomb.",
        seconds: 13,
        parts: [
          backdrop("empty_tomb_sunrise"),
          paint(beam(206, 120), { at: shows(20, 40) }),
          put("angel_standing", 206, 168, 100, { ...air, at: shows(20, 42) }),
          someone("mary_magdalene_awe", 48, { size: 108 }),
          someone("young_woman_standing_blue", 330, { flip: true, size: 104 }),
        ],
      },
      {
        from: { "LUK.24": 13 },
        words:
          "Two of His friends are walking to Emmaus, very sad. Jesus walks with them, but they do not know it is Him.",
        seconds: 11,
        parts: [backdrop("road_to_emmaus")],
      },
      {
        from: { "LUK.24": 28 },
        words: "At supper Jesus breaks the bread, and then they know Him. Jesus is alive!",
        seconds: 10,
        parts: [
          backdrop("home_night"),
          someone("friend_gold", 84, { ...air, y: 182, size: 108 }),
          someone("jesus", 180, { ...air, y: 180, size: 114 }),
          someone("friend_red", 276, { ...air, y: 182, size: 104, flip: true }),
          put("feast_table", 180, 207, 270, { loop: "", shade: false }),
        ],
      },
      {
        from: { "MRK.16": 9 },
        words: "Mary Magdalene sees Jesus. He is alive!",
        seconds: 13,
        parts: [backdrop("mary_magdalene_risen_jesus")],
      },
      {
        from: { "LUK.24": 36 },
        words: "Jesus stands among His friends and shows them His hands and feet. He is really alive!",
        seconds: 11,
        parts: [
          backdrop("home_night"),
          someone("james_son_of_zebedee", 98, { size: 92, y: 168 }),
          someone("matthew", 256, { size: 92, y: 168, flip: true }),
          someone("friend_red", 330, { size: 94, y: 174, flip: true }),
          someone("jesus", 180, { size: 122 }),
          someone("john_apostle", 40, { size: 104, y: 190 }),
          someone("peter_open", 100, { size: 108, y: 195, bows: true }),
          someone("andrew", 288, { size: 106, y: 194, flip: true, bows: true }),
        ],
      },
    ],
  );

// Philip explains Isaiah to a man from Ethiopia in his chariot (Acts 8:27-35), who is baptized and
// goes on his way with joy (8:36-39).
const philip = (chapter) =>
  storybook(
    chapter,
    "philip",
    "A man from Ethiopia reads a scroll in his chariot. Philip comes and tells him the good news about Jesus. They stop at some water, and the man is baptized, full of joy.",
    [
      {
        from: 1,
        words:
          "On the road Philip meets an important man from Ethiopia. The man is riding home in his chariot, and he is reading a scroll.",
        seconds: WALK,
        parts: ridesHome(),
      },
      {
        from: 36,
        words:
          "They come to some water, and both go down into it. Philip baptizes the man, and he goes on his way full of joy.",
        seconds: 12,
        parts: [backdrop("philip_and_ethiopian_baptism")],
      },
    ],
  );

// Mary weeps, and Jesus weeps too (John 11:32-35). He calls Lazarus, who comes out still wrapped in
// linen, and he is unwrapped (11:43-44).
const lazarus = (chapter) =>
  storybook(
    chapter,
    "lazarus",
    "Lazarus has died, and his sisters are very sad. Jesus cries too. Then He calls Lazarus out of the tomb. He comes out wrapped in linen, alive, and they unwrap him.",
    [
      {
        from: 1,
        words: "Then Jesus cries too. “See how He loved him!” the people say.",
        seconds: 10,
        parts: [
          backdrop("tomb_closed"),
          someone("jesus_weeping", 186, { mood: "cry", size: 124, y: 190 }),
          someone("mary_of_bethany_grieving", 104, { mood: "cry", size: 112 }),
          someone("martha_concerned", 42, { size: 112 }),
        ],
      },
      {
        from: 38,
        words:
          "Then He calls in a loud voice, “Lazarus, come out!” Lazarus comes out alive, still wrapped in linen!",
        seconds: 12,
        parts: [backdrop("lazarus_raised")],
      },
      {
        from: 45,
        words:
          "They have unwrapped him. His sisters have their brother back, and many people believe in Jesus.",
        seconds: 10,
        parts: [
          backdrop("flat_roof_home"),
          someone("jesus", 76, { size: 112 }),
          someone("lazarus_alive_joyful", 180, { size: 114, hops: true }),
          put("martha_serving", 262, 188, 112, { flip: true, hops: true, start: 3 }),
          someone("mary_of_bethany_listening", 322, { size: 108, flip: true }),
        ],
      },
    ],
  );

// Rich people give large amounts; a poor widow gives two small coins, all she has (Mark 12:41-44).
const coin = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="4" fill="#c9853c" stroke="#5b3a1e" stroke-width="1.6"/>`;
const mite = (chapter) =>
  storybook(
    chapter,
    "mite",
    "At the temple, rich people drop in lots of money. Then a poor widow gives two small coins. Jesus tells His disciples that she gave more than all the others, for it was all she had." +
      (chapter === "MRK.12"
        ? " Before this, Jesus answers questions, and He tells which commands are the greatest."
        : ""),
    [
      {
        from: { "MRK.12": 13 },
        words: "In the temple, leaders ask Jesus hard questions, and He answers them.",
        seconds: 11,
        parts: [backdrop("pharisee_sadducee_debate")],
      },
      {
        from: { "MRK.12": 28 },
        words: "A man asks Jesus, “Which commandment is the most important of all?”",
        seconds: 10,
        parts: [backdrop("jesus_greatest_commandments")],
      },
      {
        from: { "MRK.12": 29 },
        words: "“This is the most important: ‘Hear, O Israel, the Lord our God, the Lord is One.’”",
        seconds: 10,
        parts: [backdrop("jesus_greatest_commandments")],
      },
      {
        from: { "MRK.12": 30 },
        words:
          "“Love the Lord your God with all your heart and with all your soul and with all your mind and with all your strength.”",
        seconds: 12,
        parts: drawScene(LOVE_GOD),
      },
      {
        from: { "MRK.12": 31 },
        words:
          "“The second is this: ‘Love your neighbor as yourself.’ No other commandment is greater than these.”",
        seconds: 12,
        parts: drawScene(LOVE_NEIGHBOR),
      },
      {
        from: { "MRK.12": 41, "LUK.21": 1 },
        words: "At the temple, rich people put in lots of money.",
        seconds: 8,
        parts: [
          backdrop("temple_courtyard"),
          paint(crowd(180, 150, 340, "calm")),
          put("temple_money_box", 178, 194, 74, { loop: "" }),
          someone("young_man_standing_gold", 96, { size: 112, comes: -1 }),
          someone("young_man_standing_blue", 42, { size: 106, comes: -1 }),
          someone("jesus", 300, { flip: true, size: 108 }),
        ],
      },
      {
        from: { "MRK.12": 42, "LUK.21": 2 },
        words:
          chapter === "MRK.12"
            ? "A poor widow comes. She has only two small coins, and she puts them both in."
            : "A poor widow gives two small coins. Jesus says that this poor widow has put in more than all the others. She gave all she had to live on.",
        seconds: 13,
        parts: [
          backdrop("temple_courtyard"),
          paint(beam(130, 150), { at: shows(35, 60) }),
          put("temple_money_box", 178, 194, 74, { loop: "" }),
          someone("old_woman_standing", 92, { size: 106, comes: -1 }),
          paint(coin(166, 162) + coin(180, 158)),
          someone("jesus", 270, { flip: true, size: 112, talks: true, start: 4 }),
          someone("peter_open", 325, { flip: true, size: 102 }),
        ],
      },
    ],
  );

// Jairus asks Jesus to help his little girl (Mark 5:22-24). "Do not be afraid; just believe" (5:36).
// Jesus takes her by the hand and she gets up, and He tells them to give her food (5:41-43).
// The rest of the hundred sheep, grazing farther off (Luke 15:4, Matthew 18:12).
const farSheep = Array.from({ length: 34 }, (_, i) => {
  const row = i % 3;
  const size = 17 + row * 5;
  return `<image href="img/kids/${i % 4 === 1 ? "sheep_resting" : "sheep_walk_a"}.webp" x="${18 + ((i * 53) % 326)}" y="${111 + row * 9}" width="${size}" height="${size}"/>`;
}).join("");
const jairus = (chapter) =>
  storybook(
    chapter,
    "jairus",
    "Jesus sets a troubled man free beside the sea. Then Jairus begs Jesus to help his little girl, who is very sick. Sad news comes that she has died. Jesus tells him not to be afraid. He takes her hand and tells her to get up, and she does. Then He asks them to give her something to eat.",
    [
      {
        from: 1,
        words:
          "Jesus sets a troubled man free, and the man wants to stay with Him. A herd of pigs rushes down into the sea.",
        seconds: 11,
        parts: [backdrop("pigs_and_restored_man")],
      },
      {
        from: 21,
        words: "Jairus begs Jesus to help his little girl, who is very sick.",
        seconds: 9,
        parts: [
          backdrop("sea_of_galilee"),
          someone("man_blue", 320, { size: 92, flip: true, talks: true }),
          someone("jesus", 236, { size: 114, flip: true }),
          someone("man_green_sad", 132, { mood: "cry", size: 106, bows: true }),
        ],
      },
      {
        from: 25,
        words:
          "“If only I touch His garments, I will be healed,” she keeps saying. She reaches out and touches His cloak, and right away she is well!",
        seconds: 11,
        parts: [backdrop("woman_touches_cloak")],
      },
      {
        from: 35,
        words:
          "Sad news comes that Jairus’ daughter has died. Jesus says to Jairus, “Do not be afraid; just believe.”",
        seconds: 9,
        parts: [
          backdrop("ancient_city_street"),
          someone("man_blue_sad", 320, { size: 98, flip: true, comes: 1 }),
          someone("man_green_sad", 226, { mood: "cry", size: 106, flip: true, shakes: true }),
          someone("jesus", 126, { size: 114, talks: true, start: 5 }),
        ],
      },
      {
        from: 41,
        words: "Jesus takes her hand and says, “Little girl, I say to you, get up!” And she does!",
        seconds: 10,
        parts: [backdrop("jairus_daughter_restored")],
      },
    ],
  );

// Jesus rests by Jacob's well and asks a Samaritan woman for a drink (John 4:6-7). He tells her about
// living water (4:14). She leaves her jar and tells the town, and they come (4:28-30). An
// official believes Jesus, and his son is healed from far away (4:46-53).
const well = (chapter) =>
  storybook(
    chapter,
    "well",
    "Jesus is tired and rests beside a well. A woman comes for water, and He asks her for a drink. He tells her about living water that lasts forever. She leaves her jar and hurries to tell everyone, and they come to see Him. Later a father asks Jesus to heal his son, who is ill in another town. Jesus says the boy will live, and that very hour he gets better.",
    [
      {
        from: 1,
        words:
          "A woman comes to the well to get water. “Give Me a drink,” Jesus says to her.",
        seconds: 12,
        parts: [backdrop("woman_at_jacobs_well")],
      },
      {
        from: 28,
        words: "She leaves her jar and hurries to tell everyone, and they come to see Him.",
        seconds: 11,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          someone("jesus", 76, { size: 108 }),
          put("cistern", 146, 194, 76),
          put("water_pitcher", 196, 198, 40),
          someone("woman_at_well", 240, { size: 108, comes: 1, start: 3 }),
          someone("man_blue", 296, { flip: true, size: 98, y: 180, comes: 1, start: 3 }),
          someone("youth_rust", 338, { flip: true, size: 92, y: 184, wait: 1, comes: 1, start: 3 }),
        ],
      },
      {
        from: 46,
        words:
          "In Cana, a royal official begs Jesus to come and heal his son, who is close to death in Capernaum.",
        seconds: 10,
        parts: [backdrop("official_pleads_for_son")],
      },
      {
        from: 50,
        words:
          "“Go,” says Jesus. “Your son will live.” The father believes Him and starts for home. The boy got well at that very hour, and the whole household believed.",
        seconds: 11,
        parts: [backdrop("official_son_recovers")],
      },
    ],
  );

// One sheep of a hundred goes astray, and the shepherd looks for it and rejoices (Matthew 18:12-14).
const lamb = (x, y, size, wait, options = {}) =>
  put("lamb", x, y, size, { loop: "breathe", wait, ...options });
const lostSheep = (chapter) =>
  storybook(
    chapter,
    "lost",
    "A shepherd has a hundred sheep, and one wanders off. He goes out to look for it. When he finds it, he is so happy! Jesus says God does not want even one little one to be lost.",
    [
      {
        from: 1,
        words:
          "Jesus calls a little child to stand with Him. He says, “And whoever welcomes a little child like this in My name welcomes Me.”",
        seconds: 9,
        parts: [
          backdrop("flat_roof_home"),
          someone("jesus", 150, { size: 114 }),
          someone("boy_standing", 214, { size: 78, comes: 1 }),
          someone("peter_open", 48, { size: 102 }),
          someone("john_apostle", 316, { size: 100, flip: true }),
        ],
      },
      {
        from: 10,
        words: "Jesus tells of a shepherd with a hundred sheep.",
        seconds: 8,
        parts: [
          backdrop("green_pasture"),
          paint(farSheep),
          ...[
            [210, 160, 44],
            [252, 172, 48],
            [298, 162, 44],
            [230, 194, 54],
            [288, 196, 56],
            [336, 188, 52],
          ].map(([x, y, size], i) => lamb(x, y, size, i * 0.7)),
          someone("young_man_standing", 134, { size: 112, talks: true }),
        ],
      },
      {
        from: 12,
        words: "One sheep wanders away. The shepherd leaves the others and goes to look for it.",
        seconds: 11,
        parts: [
          backdrop("desert_dusk"),
          put("stones", 246, 178, 80),
          put("stones", 334, 170, 70),
          lamb(294, 192, 50, 1),
          someone("young_man_troubled", 176, { size: 108 }),
        ],
      },
      {
        from: 13,
        words:
          "He finds it, and he is so happy! Jesus says that our Father in heaven is not willing that any of these little ones should be lost.",
        seconds: 10,
        parts: [backdrop("lost_sheep")],
      },
    ],
  );

// Ten men with leprosy call to Jesus from far off (Luke 17:12-14). All are healed, and one comes back
// to thank Him (17:15-19).
const lepers = (chapter) =>
  storybook(
    chapter,
    "thanks",
    "Ten sick men stand far away and call out to Jesus for help. He sends them to the priests, and on the way they are healed. One man comes back, praising God, and thanks Jesus.",
    [
      {
        from: 11,
        words: "Ten men with a skin disease stand far away and call out, “Jesus, Master, have mercy on us!”",
        seconds: 9,
        parts: [backdrop("ten_lepers_call_to_jesus")],
      },
      {
        from: 14,
        words: "“Go, show yourselves to the priests,” Jesus tells them. On the way, they are made well!",
        seconds: WALK,
        parts: madeWell(),
      },
      {
        from: 15,
        words:
          "One of them comes back, praising God in a loud voice. He bows down at Jesus’ feet and thanks Him.",
        seconds: 10,
        parts: [backdrop("one_leper_returns_grateful")],
      },
      {
        from: 17,
        words: "“Were not all ten cleansed?” Jesus asks. “Where then are the other nine?”",
        seconds: 9,
        parts: drawScene([
          "lake_dawn",
          [
            ["jesus", 126, 120, { talks: true }],
            ["thankful_man_kneeling", 244, 98],
          ],
        ]),
      },
      {
        from: 19,
        words: "Then Jesus says to him, “Rise and go; your faith has made you well!”",
        seconds: 9,
        parts: drawScene([
          "lake_dawn",
          [
            ["jesus", 116, 120, { talks: true }],
            ["thankful_man_standing", 240, 110, { flip: true, hops: true, start: 5 }],
          ],
        ]),
      },
    ],
  );

// Jesus is taken up, and a cloud hides Him (Acts 1:8-9). Two dressed in white say that He will come
// back (1:10-11).
const ascension = (chapter) =>
  storybook(
    chapter,
    "ascension",
    "Jesus tells His friends to share the good news about Him everywhere. He is taken up into the sky, and a cloud hides Him. Two men dressed in white tell them that Jesus will come back. They go back to Jerusalem and pray together.",
    [
      {
        from: 1,
        words:
          "Jesus tells His friends, “You will be My witnesses,” all the way “to the ends of the earth.” He is taken up into the sky, and a cloud hides Him.",
        seconds: 12,
        parts: [backdrop("ascension")],
      },
      {
        from: 10,
        words: "Two men dressed in white tell them that Jesus will come back.",
        seconds: 11,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          someone("peter_open", 46, { size: 98 }),
          someone("james_son_of_zebedee", 98, { size: 92, y: 180 }),
          someone("john_apostle", 270, { size: 94, y: 182, flip: true }),
          someone("philip_apostle", 322, { size: 98, flip: true }),
          ...[148, 218].map((x) =>
            put("angel_standing", x, 180, 90, { flip: x > 180, loop: "breathe", at: shows(8, 25) }),
          ),
        ],
      },
      {
        from: 12,
        words:
          "They go back to Jerusalem. The disciples, the women, Mary the mother of Jesus and His brothers all pray together.",
        seconds: 11,
        parts: [backdrop("mary_with_believers_praying")],
      },
    ],
  );

// At the gate called Beautiful, Peter heals a man in the name of Jesus, and he goes in walking and
// leaping and praising God (Acts 3:1-8).
const gate = (chapter) =>
  storybook(
    chapter,
    "gate",
    "A man who has never walked sits by the temple gate, asking for money. Peter has no silver or gold. In the name of Jesus, he tells the man to walk, and takes his hand. The man jumps up and praises God.",
    [
      {
        from: 1,
        words: "A man who has never walked sits by the temple gate, asking for money.",
        seconds: 10,
        parts: [
          backdrop("temple_courtyard"),
          someone("sick_man_sitting_begging", 112, { size: 104 }),
          someone("peter_open", 220, { flip: true, size: 110, comes: 1 }),
          someone("john_apostle", 286, { size: 106, flip: true, comes: 1 }),
        ],
      },
      {
        from: 6,
        words: "Peter takes his hand and helps him up. At once his feet and ankles are strong! The man jumps up.",
        seconds: 11,
        parts: [backdrop("peter_john_heal_lame_man")],
      },
    ],
  );

// Jesus is tempted in the wilderness, and answers with Scripture (Matthew 4:1-11). By the sea He calls
// fishermen, and they leave their nets and follow Him (4:18-22).
const calling = (chapter) =>
  storybook(
    chapter,
    "calling",
    "Jesus goes without food in the wilderness for forty days. The devil tempts Him, and He answers with God’s word. Later, beside the sea, He calls fishermen, and they leave their nets and follow Him.",
    [
      {
        from: 1,
        words:
          "God’s Spirit leads Jesus into the wilderness. He has no food for forty days. Then the devil comes to tempt Him to do wrong.",
        seconds: 11,
        parts: [backdrop("jesus_temptation_wilderness")],
      },
      {
        from: 18,
        words:
          "Beside the Sea of Galilee, Jesus sees two brothers fishing. “Come, follow Me,” Jesus says, “and I will make you fishers of men.”",
        seconds: 10,
        parts: [backdrop("calling_fishermen")],
      },
      {
        from: 20,
        words: "Right away they leave their nets and go with Him.",
        seconds: 9,
        parts: [
          backdrop("sea_of_galilee"),
          someone("jesus", 246, { size: 112, goes: 1 }),
          someone("peter_open", 170, { size: 104, goes: 1 }),
          someone("andrew", 106, { size: 102, goes: 1 }),
          someone("john_apostle", 44, { size: 98, goes: 1 }),
        ],
      },
    ],
  );

// On the island of Patmos John hears a voice like a trumpet (Revelation 1:9-10) and sees Jesus in
// glory, who tells him not to be afraid (1:12-17) and to write what he has seen (1:19).
const patmos = (chapter) =>
  storybook(
    chapter,
    "patmos",
    "John is on the island of Patmos. He hears a voice as loud as a trumpet and sees Jesus shining in glory. Jesus tells him not to be afraid, and to write down what he sees.",
    [
      {
        from: 1,
        words: "John is on the island of Patmos when he hears a voice as loud as a trumpet.",
        seconds: 9,
        parts: [backdrop("john_patmos_island")],
      },
      {
        from: 12,
        words:
          "He sees Jesus shining in glory, bright as the sun. Jesus says, “Do not be afraid. I am the First and the Last, the Living One.”",
        seconds: 11,
        parts: [
          backdrop("lake_dawn"),
          paint(beam(236, 260), { loop: "twinkle", at: shows(5, 40) }),
          someone("john_revelator_awe", 84, { size: 116 }),
        ],
      },
      {
        from: 19,
        words: "Jesus tells him to write down what he has seen.",
        seconds: 9,
        parts: [backdrop("nile_shore"), someone("john_revelator_writing_scroll", 180, { size: 120 })],
      },
    ],
  );

// Leaders bring a woman to Jesus in the temple courts, and He writes on the ground (John 8:3-6). They
// leave one by one, and He does not condemn her (8:9-11).
const mercy = (chapter) =>
  storybook(
    chapter,
    "mercy",
    "Leaders bring a woman who has done wrong and want to punish her. Jesus bends down and writes on the ground. One by one they leave. Jesus does not condemn her, and tells her to go and sin no more.",
    [
      {
        from: 1,
        words:
          "Leaders bring a woman who has done wrong, and they want to punish her. Jesus bends down and writes on the ground.",
        seconds: 11,
        parts: [backdrop("woman_accused_jesus_writes")],
      },
      {
        from: 9,
        words:
          "“No one, Lord,” she answers. “Then neither do I condemn you,” Jesus tells her. “Now go and sin no more.”",
        seconds: 11,
        parts: [
          backdrop("temple_courtyard"),
          someone("jesus", 134, { size: 114, talks: true }),
          someone("young_woman_standing_rust", 238, { size: 108, flip: true, bows: true }),
        ],
      },
    ],
  );

// By the Sheep Gate in Jerusalem, Jesus meets a man ill for thirty-eight years (John 5:2-6), and
// tells him to pick up his mat and walk (5:8-9).
const bethesda = (chapter) =>
  storybook(
    chapter,
    "bethesda",
    "A man who has been ill for thirty-eight years lies near a pool in Jerusalem. Jesus tells him to get up, and he is well.",
    [
      {
        from: 1,
        words: "Near a pool in Jerusalem lies a man who has been ill for thirty-eight years.",
        seconds: 9,
        parts: [
          backdrop("bethesda_pools"),
          someone("jesus", 84, { size: 112, comes: -1 }),
          put("sick_man_lying_ill", 224, 192, 118),
        ],
      },
      {
        from: 8,
        words: "Jesus tells him, “Get up, pick up your mat, and walk.” At once the man is well!",
        seconds: 11,
        parts: [backdrop("pool_of_bethesda")],
      },
    ],
  );

// Judas leads soldiers to the garden, and Jesus steps forward (John 18:3-8). Peter says three times that he
// is not a disciple, and a rooster crows (18:15-18, 25-27). Pilate questions Jesus (18:33-37).
const arrest = (chapter) =>
  storybook(
    chapter,
    "arrest",
    "Judas brings soldiers to the garden, and they take Jesus away. Peter is afraid, and three times he says he is not a friend of Jesus. A rooster crows. Then Pilate, the governor, asks Jesus questions.",
    [
      {
        from: 1,
        words:
          "Judas brings soldiers to the garden at night. Jesus knows what will happen, and He steps forward to meet them.",
        seconds: 10,
        parts: [
          backdrop("garden_at_night"),
          someone("jesus_adult_solemn", 128, { size: 114 }),
          someone("judas_iscariot", 224, { size: 100, flip: true, comes: 1 }),
          someone("soldier_standing", 284, { size: 106, flip: true, comes: 1 }),
          someone("soldier_standing", 334, { size: 104, flip: true, comes: 1 }),
        ],
      },
      {
        from: 15,
        words: "Peter follows Jesus. A servant girl asks if he is one of His disciples, and Peter says no.",
        seconds: 10,
        parts: [backdrop("peter_first_denial")],
      },
      {
        from: 25,
        words: "Peter is warming himself by the fire. They ask him again, and again he says no.",
        seconds: 9,
        parts: [backdrop("peter_second_denial")],
      },
      {
        from: 26,
        words: "A man says he saw Peter in the garden with Jesus. Peter says no a third time.",
        seconds: 9,
        parts: [backdrop("peter_third_denial")],
      },
      {
        from: 27,
        words: "Right away a rooster crows, just as Jesus had said.",
        seconds: 8,
        parts: [backdrop("rooster_crows")],
      },
      {
        from: 28,
        words:
          "Jesus is taken to Pilate, the governor. Jesus answers him, “My kingdom is not of this world.”",
        seconds: 10,
        parts: [
          backdrop("stone_hall"),
          someone("pontius_pilate_stern_questioning", 116, { size: 118, talks: true }),
          someone("jesus_adult_solemn", 236, { size: 112, flip: true }),
        ],
      },
    ],
  );

// On a mountain the face and clothes of Jesus shine, and Moses and Elijah talk with Him (Matthew 17:1-3;
// Mark 9:2-4). Then a father brings his son, and Jesus makes him well (Matthew 17:14-18; Mark 9:17-27).
const mountain = (chapter) =>
  storybook(
    chapter,
    "mountain",
    "Jesus takes three disciples up a high mountain. He shines with bright light, and Moses and Elijah talk with Him. Afterward a father asks Jesus to help his son, and Jesus makes the boy well.",
    [
      {
        from: 1,
        words:
          "On a high mountain, Jesus shines with bright light. Moses and Elijah come and talk with Him, and Peter, James and John see it.",
        seconds: 12,
        parts: [backdrop("transfiguration")],
      },
      {
        from: { "MAT.17": 14, "MRK.9": 14 },
        words: "A father asks Jesus to help his son, who has been in great trouble for a long time.",
        seconds: 9,
        parts: [
          backdrop("hill_country_olive_fig_trees"),
          someone("jesus", 104, { size: 114 }),
          someone("man_green_sad", 226, { size: 104, flip: true, comes: 1, talks: true }),
          someone("boy_scared", 292, { size: 78, flip: true, comes: 1 }),
        ],
      },
      {
        from: { "MAT.17": 18, "MRK.9": 25 },
        words: "Jesus makes the boy well. He takes him by the hand, and the boy stands up.",
        seconds: 11,
        parts: [backdrop("boy_restored_mark9")],
      },
    ],
  );

// Jesus heals a man who cannot walk (Matthew 9:2-7), calls Matthew (9:9), heals a woman who touches His
// cloak (9:20-22), and takes a girl by the hand, and she gets up (9:23-25).
const healings = (chapter) =>
  storybook(
    chapter,
    "healings",
    "Jesus tells a man who cannot walk to get up, and he does. He calls Matthew to follow Him. A woman touches His cloak and is made well. He takes a little girl by the hand, and she gets up.",
    [
      {
        from: 1,
        words:
          "Friends bring a man who cannot walk. “Take courage, son; your sins are forgiven,” Jesus says. “Get up, pick up your mat, and go home.” And he does!",
        seconds: 11,
        parts: [
          backdrop("ancient_city_street"),
          someone("young_man_standing", 326, { size: 98, flip: true }),
          someone("jesus", 96, { size: 114 }),
          put("sick_man_lying_on_mat", 214, 194, 104, { mood: "pale", at: leaves(35, 45) }),
          someone("sick_man_standing_joyful", 214, { size: 108, at: shows(41, 51) }),
        ],
      },
      {
        from: 9,
        words:
          "Jesus sees Matthew collecting taxes. “Follow Me,” He tells him, and Matthew gets up and goes with Him.",
        seconds: 9,
        parts: [
          backdrop("ancient_city_street"),
          someone("jesus", 110, { size: 114, comes: -1, talks: true, start: 3 }),
          someone("matthew", 246, { size: 106, flip: true, hops: true, start: 6 }),
        ],
      },
      {
        from: 20,
        words:
          "A woman who has been ill for twelve years touches His cloak. “Take courage, daughter,” Jesus says, “your faith has healed you.”",
        seconds: 11,
        parts: [backdrop("woman_touches_cloak")],
      },
      {
        from: 23,
        words: "At the leader’s house, people laugh when Jesus says that the girl is only asleep. He takes her by the hand, and she gets up!",
        seconds: 11,
        parts: [backdrop("jairus_daughter_restored")],
      },
    ],
  );

// Paul talks until midnight in an upstairs room, and Eutychus falls asleep in the window (Acts 20:7-9).
// He falls and is picked up dead; Paul puts his arms around him, and he is alive (20:10-12).
const eutychus = (chapter) =>
  storybook(
    chapter,
    "eutychus",
    "Paul talks late into the night. A young man named Eutychus falls asleep in the window and falls. Paul runs down and puts his arms around him, and he is alive. Everyone is comforted.",
    [
      {
        from: 1,
        words:
          "Paul talks with the believers until midnight. A young man named Eutychus is sitting in the window, and he falls asleep.",
        seconds: 11,
        parts: [backdrop("eutychus_upper_room")],
      },
      {
        from: 9,
        words:
          "Eutychus falls from the window and dies. Paul hurries down and puts his arms around him, and he is alive!",
        seconds: 11,
        parts: [backdrop("eutychus_restored")],
      },
      {
        from: 36,
        words: "Before Paul sails away, he kneels and prays with his friends. They hug him and cry.",
        seconds: 9,
        parts: [
          backdrop("sea_of_galilee"),
          someone("paul_praying", 180, { size: 108, bows: true }),
          someone("young_man_kneeling_rust", 92, { size: 92 }),
          someone("young_woman_crying_plum", 282, { mood: "cry", size: 100, flip: true }),
        ],
      },
    ],
  );

// Jesus puts mud on the eyes of a man born blind and sends him to wash in the pool of Siloam (John 9:1-7).
// Neighbors can hardly believe it (9:8-9). Jesus finds him, and he believes (9:35-38).
const blind = (chapter) =>
  storybook(
    chapter,
    "blind",
    "Jesus meets a man who has been blind since he was born. He puts mud on the man's eyes and tells him to wash in a pool. The man washes, and he can see! Later Jesus finds him, and he believes.",
    [
      {
        from: 1,
        words: "Jesus makes some mud and puts it on the man’s eyes.",
        seconds: 9,
        parts: [
          backdrop("ancient_city_street"),
          someone("jesus", 108, { size: 114 }),
          put("sick_man_sitting_begging", 232, 192, 104, { loop: "breathe" }),
        ],
      },
      {
        from: 7,
        words: "Jesus tells him, “Go, wash in the Pool of Siloam.” The man washes, and he can see!",
        seconds: 11,
        parts: [backdrop("man_born_blind_pool")],
      },
      {
        from: 35,
        words: "Jesus finds him again. The man says, “Lord, I believe,” and he worships Jesus.",
        seconds: 9,
        parts: [
          backdrop("temple_courtyard"),
          someone("jesus", 112, { size: 114 }),
          someone("bearded_man_kneeling", 232, { size: 96, flip: true, bows: true }),
        ],
      },
    ],
  );

// John sees a new heaven and a new earth, and the holy city (Revelation 21:1-2); God wipes away every tear
// (21:4). The river of life and the tree of life (22:1-2); Jesus says He is coming soon (22:20).
const newEarth = (chapter) =>
  storybook(
    chapter,
    "newearth",
    "John sees a new heaven and a new earth, and a shining city. God will live with His people and wipe away every tear. There is a river of life and a tree full of fruit. Jesus says He is coming soon.",
    [
      {
        from: { "REV.21": 1, "REV.22": 1 },
        words:
          chapter === "REV.21"
            ? "John sees a new heaven and a new earth, and a shining city from God."
            : "John sees the river of life, clear as crystal, and the tree of life, full of fruit.",
        seconds: 12,
        parts: [backdrop("new_heaven_new_earth")],
      },
      {
        from: { "REV.21": 3, "REV.22": 6 },
        words:
          chapter === "REV.21"
            ? "God will live with His people. He will wipe away every tear, and no one will be sad or hurt anymore."
            : "Jesus says He is coming soon, and John writes it all down.",
        seconds: 10,
        parts: [backdrop("lake_dawn"), someone("john_revelator_writing_scroll", 180, { size: 120 })],
      },
    ],
  );

// John the Baptist asks from prison whether Jesus is the one (Luke 7:18-23, Matthew 11:2-6). A woman, never
// named, wets Jesus' feet with her tears at Simon's house, and He forgives her (Luke 7:36-50).
const ASKS =
  "John the Baptist is in prison. He sends friends to ask Jesus if He is the one they are waiting for.";
const forgiven = (chapter) =>
  storybook(
    chapter,
    "forgiven",
    "Jesus gives a widow back her son. " +
      ASKS +
      " Later a woman cries at the feet of Jesus, and He forgives her.",
    [
      {
        from: 11,
        words:
          "“Young man,” Jesus says, “I tell you, get up!” The young man sits up and begins to talk! Jesus gives him back to his mother.",
        seconds: 12,
        parts: [backdrop("jesus_raises_widows_son")],
      },
      { from: 18, words: ASKS, seconds: 10, parts: [backdrop("john_baptist_in_prison")] },
      {
        from: 36,
        words:
          "A woman comes in, crying. Her tears fall on Jesus’ feet. She wipes them with her hair and pours perfume on them.",
        seconds: 12,
        parts: [backdrop("unnamed_woman_anoints", { hush: true })],
      },
    ],
  );

// Gamaliel, a respected teacher, tells the council to let the apostles go (Acts 5:34-39), and they keep
// on teaching about Jesus (5:42).
const gamaliel = (chapter) =>
  storybook(
    chapter,
    "gamaliel",
    "The leaders want to stop the apostles from teaching about Jesus. A wise teacher named Gamaliel tells them to be careful and let the apostles go. The apostles keep on teaching.",
    [
      {
        from: 33,
        words:
          "The leaders are angry with the apostles. A wise teacher named Gamaliel tells them to be careful and to let the apostles go.",
        seconds: 12,
        parts: [backdrop("gamaliel_council_counsel")],
      },
      {
        from: 41,
        words: "The apostles keep on telling people the good news about Jesus, every day.",
        seconds: 10,
        parts: [
          backdrop("temple_courtyard"),
          someone("peter_open", 150, { size: 110, talks: true }),
          someone("john_apostle", 214, { size: 102 }),
          someone("man_blue", 52, { size: 94, comes: -1 }),
          someone("young_woman_standing_gold", 312, { flip: true, size: 92, comes: 1 }),
        ],
      },
    ],
  );

// Chapters with one picture.
const asks = onePicture(ASKS, ASKS, "john_baptist_in_prison");
const creatures = onePicture(
  "John sees a bright throne in heaven with a rainbow around it. Four living creatures praise God: like a lion, an ox, a man and an eagle.",
  "John sees a throne in heaven with a rainbow around it. Four living creatures never stop praising God.",
  "revelation_four_living_creatures",
);
const corinth = onePicture(
  "Believers in Corinth meet in a home and listen to teaching about Jesus.",
  "Believers in Corinth meet together and learn about Jesus.",
  "early_believers_corinth_home",
);
const chains = onePicture(
  "Paul is in chains, and he writes a letter to encourage his friends.",
  "Paul is a prisoner, and he writes a letter to encourage his friends.",
  "paul_writing_epistle_prison",
);
const marriage = onePicture(
  "A husband and wife sit together and listen to each other.",
  "Paul teaches husbands and wives to love and respect each other.",
  "marriage_caring_couple",
);
const home = onePicture(
  "A family shares a meal together, with children, parents and grandparents.",
  "Paul teaches families to be kind and patient, and to forgive one another.",
  "family_loving_children",
);
const beast = onePicture(
  "John sits by the sea and writes. In his vision a strange beast rises from the water, far away in the mist.",
  "In a vision, John sees a beast come up out of the sea. He writes down what he sees, and he calls God’s people to be patient and faithful.",
  "revelation_sea_beast_symbolic",
);

const stephen = onePicture(
  "Stephen stands before angry leaders and looks up toward heaven, where bright light shines.",
  "Stephen tells the leaders about Jesus, and they are very angry. He looks up and sees Jesus at God’s right hand. They take his life, and he asks God to forgive them.",
  "stephen_looks_to_heaven",
  { hush: true },
);
const cornelius = (chapter) =>
  storybook(
    chapter,
    "cornelius",
    "Peter sees a vision of a big sheet full of animals. Then he visits Cornelius, a Roman officer, whose family has gathered to listen.",
    [
      {
        from: 1,
        words:
          "Cornelius is a Roman officer who prays to God every day. An angel comes to him and calls him by name!",
        seconds: 11,
        parts: [
          backdrop("home_room"),
          someone("joshua_armored_neutral", 236, { size: 116, flip: true, shakes: true, start: 3 }),
          someone("angel_standing", 118, { size: 122, talks: true }),
        ],
      },
      {
        from: 5,
        words:
          "“Now send men to Joppa to call for a man named Simon who is called Peter,” the angel says. So Cornelius sends three men.",
        seconds: 11,
        parts: [
          backdrop("wilderness_desert_road"),
          someone("soldier_standing", 108, { size: 112, goes: 1 }),
          someone("man_green", 44, { size: 106, goes: 1 }),
          someone("man_blue", 172, { size: 106, goes: 1 }),
        ],
      },
      {
        from: 9,
        words:
          "Peter is praying on a roof. In a vision he sees a big sheet full of animals. God is teaching him that no one should be called unclean.",
        seconds: 12,
        parts: [backdrop("peter_sheet_vision")],
      },
      {
        from: 19,
        words: "The three men are at the door! The Holy Spirit tells Peter to go with them.",
        seconds: 11,
        parts: [
          backdrop("ancient_city_street"),
          someone("peter_open", 98, { size: 114, comes: -1 }),
          someone("soldier_standing", 210, { size: 112, flip: true }),
          someone("man_green", 268, { size: 106, flip: true, bows: true, start: 3 }),
          someone("man_blue", 324, { size: 106, flip: true }),
        ],
      },
      {
        from: 24,
        words:
          "Peter comes to the house of Cornelius. All his family and friends are there, and Peter tells them the good news about Jesus.",
        seconds: 12,
        parts: [backdrop("peter_visits_cornelius")],
      },
      {
        from: 44,
        words:
          "While Peter is still speaking, the Holy Spirit comes on everyone who hears. They praise God, and they are baptized in the name of Jesus.",
        seconds: 11,
        parts: [backdrop("peter_baptizing_believers")],
      },
    ],
  );
const athens = onePicture(
  "Paul stands on a hill in Athens and speaks to the people about God.",
  "Paul tells the people of Athens about the God who made the world and everything in it.",
  "paul_speaks_in_athens",
);
const malta = onePicture(
  "On the island of Malta, Paul shakes a snake off his hand into the fire while people watch.",
  "After the shipwreck, the people of Malta light a warm fire. A snake bites Paul’s hand, but he shakes it off and is not hurt.",
  "paul_malta_snake",
);
const lambScroll = onePicture(
  "John sees a Lamb beside a scroll with seven seals, in front of a bright throne.",
  "Then John sees the Lamb, Jesus, who died and is alive. He takes the scroll. Only He is worthy to open it!",
  "revelation_lamb_scroll",
);
const shore = onePicture(
  "Jesus stands beside the sea and speaks to a very big crowd.",
  "Big crowds follow Jesus to the sea. He makes many people well.",
  "jesus_shore_crowds",
);

export const NEW_TESTAMENT_PAGES = {
  stephen: { caption: "Stephen looks up to heaven", draw: stephen },
  cornelius: { caption: "Peter visits Cornelius", draw: cornelius },
  athens: { caption: "Paul speaks in Athens", draw: athens },
  malta: { caption: "God keeps Paul safe on Malta", draw: malta },
  lamb: { caption: "The Lamb and the scroll", draw: lambScroll },
  shore: { caption: "Crowds come to Jesus by the sea", draw: shore },
  asks: { caption: "John sends friends to ask Jesus a question", draw: asks },
  forgiven: { caption: "Jesus forgives a woman who loves Him much", draw: forgiven },
  creatures: { caption: "John sees a throne in heaven", draw: creatures },
  gamaliel: { caption: "Gamaliel gives wise advice", draw: gamaliel },
  corinth: { caption: "Believers in Corinth learn together", draw: corinth },
  chains: { caption: "Paul writes from prison", draw: chains },
  marriage: { caption: "Husbands and wives love each other", draw: marriage },
  home: { caption: "Families are kind to one another", draw: home },
  beast: { caption: "John writes down what he sees", draw: beast },
  arrest: { caption: "Jesus is taken away, and Peter is afraid", draw: arrest },
  mountain: { caption: "Jesus shines on the mountain and heals a boy", draw: mountain },
  healings: { caption: "Jesus heals and helps people", draw: healings },
  eutychus: { caption: "Paul and the young man in the window", draw: eutychus },
  blind: { caption: "Jesus helps a man who was born blind", draw: blind },
  newearth: { caption: "A new heaven and a new earth", draw: newEarth },
  roof: { caption: "Four friends bring a man to Jesus", draw: roof },
  parables: { caption: "Jesus tells stories about the kingdom of heaven", draw: parables },
  ready: { caption: "Jesus says to be ready", draw: ready },
  calling: { caption: "Jesus calls fishermen to follow Him", draw: calling },
  patmos: { caption: "John writes down what Jesus shows him", draw: patmos },
  mercy: { caption: "Jesus shows mercy to a woman", draw: mercy },
  bethesda: { caption: "Jesus heals a man by the pool", draw: bethesda },
  annunciation: { caption: "An angel brings Mary good news", draw: beforeTheBirth },
  manger: { caption: "Jesus is born, just as the angel said", draw: josephsDream },
  shepherds: { caption: "Jesus is born, and shepherds come to see Him", draw: jesusIsBorn },
  magi: { caption: "Wise men follow the star to Jesus", draw: magi },
  baptism: { caption: "Jesus is baptized in the Jordan", draw: baptism },
  sermon: { caption: "Jesus teaches the people on the mountain", draw: sermon },
  storm: { caption: "Jesus calms the storm", draw: storm },
  water: { caption: "Jesus walks on the water and saves Peter", draw: walksOnTheWater },
  loaves: {
    caption: "Jesus feeds the crowd",
    draw: (chapter) => (chapter === "JHN.6" ? fiveLoaves : loaves)(chapter),
  },
  jairus: { caption: "Jesus makes people well", draw: jairus },
  fourthousand: { caption: "Jesus feeds another hungry crowd", draw: fourThousand },
  breakfast: { caption: "Jesus makes breakfast on the shore", draw: breakfastOnTheShore },
  nets: { caption: "Jesus fills the nets with fish", draw: nets },
  children: { caption: "Jesus welcomes the children", draw: children },
  zacchaeus: { caption: "Jesus comes to Zacchaeus’ house", draw: zacchaeus },
  samaritan: { caption: "The good Samaritan stops to help", draw: goodSamaritan },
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
  tomb: {
    caption: "Jesus is alive!",
    draw: (chapter) =>
      (chapter === "MAT.28" ? jesusIsAlive : chapter === "JHN.20" ? marySeesJesus : risen)(chapter),
  },
  ascension: { caption: "Jesus goes up to heaven", draw: ascension },
  pentecost: { caption: "The Holy Spirit comes", draw: theHolySpiritComes },
  gate: { caption: "Peter helps a man walk, in the name of Jesus", draw: gate },
  philip: { caption: "Philip shares the good news about Jesus", draw: philip },
  damascus: { caption: "Jesus speaks to Saul on the road", draw: paulMeetsJesus },
  peter: { caption: "An angel leads Peter out of prison", draw: peterSetFree },
  prison: { caption: "Paul and Silas sing to God in prison", draw: singingInPrison },
  ship: { caption: "God keeps everyone safe when Paul’s ship wrecks", draw: paulsShipwreck },
};
