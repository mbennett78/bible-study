// The pages that are drawn for the big stories only (js/content/big-stories.js), where no chapter has the
// picture they need. Written like the pages in pages-short-stories.js; the number is the page's place here.
import { storybook } from "./picture-book.js";
import { pagesOf } from "./pages-short-stories.js";

const LEFT = { flip: true };
const LINE = "#5b3a1e";

// A small white church with a bell, a red roof and a door that stands open.
const church = (x, y) =>
  `<g transform="translate(${x} ${y})" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round"><ellipse cx="6" cy="1" rx="64" ry="6" fill="#3a2414" opacity=".2" stroke="none"/><path d="M-18 0 V -40 L 60 -40 V 0 Z" fill="#fbf4e4"/><path d="M-22 -38 L -8 -62 H 50 L 64 -38 Z" fill="#b4583f"/><path d="M-46 0 V -72 H -10 V 0 Z" fill="#fffaf0"/><path d="M-51 -70 L -28 -100 L -5 -70 Z" fill="#c46a4c"/><path d="M-28 -100 V -118 M-34 -112 H -22" fill="none" stroke-width="3"/><path d="M-36 -46 V -56 A 8 8 0 0 1 -20 -56 V -46 Z" fill="#7b5a3c"/><path d="M-33 -47 C -33 -56, -23 -56, -23 -47 Z" fill="#e9c35a" stroke-width="1.3"/><path d="M-37 0 V -22 A 9 9 0 0 1 -19 -22 V 0 Z" fill="#ffd98a"/><path d="M4 -12 V -24 A 6 6 0 0 1 16 -24 V -12 Z M28 -12 V -24 A 6 6 0 0 1 40 -24 V -12 Z" fill="#8fc3dc"/></g>`;
// White lilies, the Easter flower: [x, y, size]
const lily = ([x, y, s]) =>
  `<g transform="translate(${x} ${y}) scale(${s})" stroke-linejoin="round" stroke-linecap="round"><path d="M0 0 C -2 -14, 2 -24, 0 -36 M0 -20 C 6 -26, 10 -26, 14 -34" fill="none" stroke="#4a7a35" stroke-width="3"/><path d="M0 -4 C -10 -10, -16 -18, -18 -28 C -8 -24, -2 -16, 0 -4 Z M0 -4 C 8 -8, 16 -10, 22 -18 C 12 -20, 4 -14, 0 -4 Z" fill="#6fa14b" stroke="#3f6a2c" stroke-width="1.3"/>${[[0, -36, -8], [14, -34, 24]].map(([a, b, turn]) => `<g transform="translate(${a} ${b}) rotate(${turn})"><path d="M0 4 C -5 -4, -14 -8, -13 -16 C -8 -14, -6 -13, -4 -11 C -4 -17, -2 -20, 0 -22 C 2 -20, 4 -17, 4 -11 C 6 -13, 8 -14, 13 -16 C 14 -8, 5 -4, 0 4 Z" fill="#fffdf6" stroke="#8d8a6a" stroke-width="1.3"/><path d="M0 -2 V -12 M0 -4 L -3 -11 M0 -4 L 3 -11" stroke="#e0a63a" stroke-width="1.4"/></g>`).join("")}</g>`;
const lilies = (places) => places.map(lily).join("");
const potted = (x, y) => `${lily([x, y - 24, 1.2])}<path d="M${x - 19} ${y - 30} H ${x + 19} L ${x + 13} ${y} H ${x - 13} Z" fill="#c1714a" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${x - 21} ${y - 34} h 42 v 8 h -42 Z" fill="#d1845b" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round"/>`;
// A wooden table with an open Bible on it, and a candle at each side.
const openBible = (x, y) => {
  const candle = (dx) =>
    `<rect x="${dx - 6}" y="-60" width="12" height="28" rx="2" fill="#fff6dc"/><path d="M${dx} -78 C ${dx - 7} -68, ${dx - 5} -62, ${dx} -61 C ${dx + 5} -62, ${dx + 7} -68, ${dx} -78 Z" fill="#ffb93e"/><ellipse cx="${dx}" cy="-31" rx="12" ry="3.6" fill="#c9993f"/>`;
  const lines = (from, to, bend) =>
    [-60, -53, -46].map((ly) => `M${from} ${ly + bend} Q ${(from + to) / 2} ${ly - 5} ${to} ${ly}`).join(" ");
  return `<g transform="translate(${x} ${y})" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M-78 -28 V 6 M78 -28 V 6" stroke-width="11"/><path d="M-78 -28 V 6 M78 -28 V 6" stroke="#8a5a34" stroke-width="7"/><rect x="-100" y="-34" width="200" height="11" rx="3" fill="#a9713f"/>${candle(-80)}${candle(80)}<path d="M-54 -32 L -48 -70 Q -22 -80 0 -68 Q 22 -80 48 -70 L 54 -32 Q 24 -42 0 -32 Q -24 -42 -54 -32 Z" fill="#7a3b2a"/><path d="M-48 -36 L -43 -72 Q -20 -80 0 -69 Q 20 -80 43 -72 L 48 -36 Q 22 -45 0 -36 Q -22 -45 -48 -36 Z" fill="#fffaf0"/><path d="M0 -69 V -36" fill="none"/><path d="${lines(-39, -7, 0)} ${lines(39, 7, 0)}" fill="none" stroke="#a99a80" stroke-width="1.5"/></g>`;
};

const PAGES = [
  // Easter now
  [1, "Today, people all over the world still remember what Jesus did. At Easter they come together, and they sing, because Jesus is alive!", "green_pasture", [], { behind: church(182, 150), front: lilies([[40, 194, 1.1], [82, 198, 0.9], [286, 196, 1], [326, 192, 1.2]]) }],
  [2, "They read the story again: “He is not here; He has risen, just as He said!” Love is stronger than death.", "home_room", [], { light: 180, behind: openBible(180, 186), front: potted(42, 194) + potted(320, 194) }],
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
    ["moses_staff_worried", 118, 118, { goes: 1, start: 2.4 }],
  ]],
  [6, "Later, Paul comes to Jerusalem to visit Peter. He sees James there too, “the Lord’s brother.”", "home_room", [
    ["reuben", 88, 114, { talks: true }],
    ["peter_open", 172, 112],
    ["paul", 278, 114, { flip: true, comes: 1 }],
  ]],
  [7, "Jude writes a letter too. He calls himself “a servant of Jesus Christ and a brother of James.”", "home_room_2", [
    ["young_man_standing", 126, 112, { talks: true }],
    ["scroll_on_reading_stand", 222, 84, { y: 196, loop: "" }],
  ], { light: 222 }],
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
];

export const ownPages = () => storybook("OWN.1", "own", "Pages of the big Bible stories.", pagesOf(PAGES)).trim();
