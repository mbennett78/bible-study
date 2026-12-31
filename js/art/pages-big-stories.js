// The pages that are drawn for the big stories only (js/content/big-stories.js), where no chapter has the
// picture they need. Written like the pages in pages-short-stories.js; the number is the page's place here.
import { backdrop, paint, put, storybook } from "./picture-book.js";
import { seenFrom } from "./camera.js";
import { crowd } from "./scenery.js";
import { pagesOf } from "./pages-short-stories.js";

const LEFT = { flip: true };

// White lilies, the Easter flower, in both lower corners
const LILIES = `<image href="img/kids/lilies.webp" x="277" y="110" width="83.4" height="92.7"/>`;
const lilies = LILIES + `<g transform="translate(360 0) scale(-1 1)">${LILIES}</g>`;

const PAGES = [
  // Easter now
  [1, "Today, people all over the world still remember what Jesus did. At Easter they come together, and they sing, because Jesus is alive!", { seconds: 11, parts: [
    backdrop("green_pasture"), put("stone_church", 184, 152, 148, { shade: false, loop: "" }),
    paint(crowd(180, 172, 350, "glad")), paint(lilies),
  ] }],
  [2, "They read the story again: “He is not here; He has risen, just as He said!” Love is stronger than death.", { seconds: 11, parts: [backdrop("risen_jesus_tomb_sunrise")] }],
  // Jesus' brothers James and Jude (1 Corinthians 15:7, Galatians 1:18-19, Jude 1, 21, 25)
  [3, "Jesus is alive! He appears to more than five hundred people at once. And then He appears to His own brother James.", "hill_country_olive_fig_trees", [
    ["jesus", 126, 122, { talks: true }],
    ["reuben", 232, 114, { flip: true, bows: true, start: 3.4 }],
  ], { light: 126 }],
  // Zechariah's song over his baby (Luke 1:67-79)
  [4, "Zechariah sings to his baby boy. “And you, child, will be called a prophet of the Most High.” John will go ahead of the Lord and get the way ready.", "home_room", [
    ["zechariah_thankful", 112, 118, { talks: true }],
    ["baby_in_basket", 190, 66, { y: 196, loop: "" }],
    ["elizabeth_prayerful_gratitude", 268, 114, LEFT],
  ], { light: 190 }],
  // Moses runs away (Exodus 2:11-15)
  [5, "Moses grows up. One day he sees an Egyptian beating one of God’s people, and he kills the Egyptian. Pharaoh is angry, so Moses runs far away.", "desert_hills", [
    ["moses_younger_worried", 84, 118, { goes: 1, start: 2.4 }],
  ]],
  [6, "Later, Paul comes to Jerusalem to visit Peter. He sees James there too, “the Lord’s brother.”", "home_room", [
    ["reuben", 88, 114, { talks: true }],
    ["peter_open", 172, 112],
    ["paul", 278, 114, { flip: true, comes: 1 }],
  ]],
  [7, "Jude writes a letter too. He calls himself “a servant of Jesus Christ and a brother of James.”", "home_room_2", [
    ["jude_writing", 176, 196, { y: 198, flip: true, loop: "" }],
  ], { light: 200 }],
  [8, "Jude tells everyone, “Keep yourselves in the love of God.” Once he did not believe in Jesus. Now he helps other people to believe.", "home_room", [
    ["young_man_standing", 104, 112, { talks: true }],
    ["young_woman_standing_plum", 196, 106, LEFT],
    ["boy_standing", 254, 84, LEFT],
    ["old_man_joyful", 314, 108, LEFT],
  ]],
  // Mary and Jesus' friend John with the believers (John 19:27, Acts 1:13-14)
  [9, "Jesus’ friend John takes care of Mary, just as Jesus asked him to. They pray together with the other believers, and they wait for what God has promised.", "home_room", [
    ["peter_open", 50, 108],
    ["john_apostle", 122, 112],
    ["mary", 192, 112, LEFT],
    ["young_woman_standing_rust", 256, 106, LEFT],
    ["james_son_of_zebedee", 320, 108, LEFT],
  ], { light: 160 }],
  // The shining city, near, before the whole picture on the last page (Revelation 21:1-2)
  [10, "At the end of the Bible, John sees what is coming: a new heaven and a new earth, and a shining city from God.", {
    seconds: 12,
    parts: [seenFrom([250, 56, 2.6], [246, 62, 1.9], [backdrop("new_heaven_new_earth")])],
  }],
];

export const ownPages = () => storybook("OWN.1", "own", "Pages of the big Bible stories.", pagesOf(PAGES)).trim();
