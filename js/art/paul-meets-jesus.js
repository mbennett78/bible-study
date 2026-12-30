// Saul, also called Paul, meets Jesus on the road to Damascus (Acts 9:1-31), and Peter helps Aeneas
// and Tabitha (9:32-43).
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { MOMENT, fromTo, timeline, traveling } from "./real-motion.js";
import { beam, shaded, shine } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const air = { shade: false };
const at = (place, ...parts) => [backdrop(place), ...parts];
const INK = "#4a2c18";
const TOWN = "ancient_city_street";
const ANANIAS = "reuben";
const BARNABAS = "man_blue";

/* ---------- On the road ---------- */
const ROAD = 12;
const FAR = 270;
const onTheWay = () => at("wilderness_desert_road", ...traveling(ROAD, [["man_green", 70 - FAR, 106], ["paul_angry", 232 - FAR, 108], ["thomas_red", 152 - FAR, 100, 190]], FAR, [0.2, 9.6]));
const FLASH = 12;
// The light comes all at once, then stays.
const lightFromHeaven = (sudden) => at("road_to_damascus",
  paint(beam(270, 260, "#fff8dc"), { held: [0, 0, 0.55], at: timeline(FLASH)(sudden ? [0, 0.8, 1.1, 1.8, 3, FLASH] : fromTo(0, FLASH, 12), sudden ? (t) => [0, 0, t < 1 ? 0 : t < 2 ? 1 : 0.55] : (t) => [0, 0, 0.5 + 0.18 * Math.sin(t * 1.05)]) }),
);
const LED = 13;
const ledByTheHand = () => at("ancient_fortress_gate", ...traveling(LED, [["man_green_sad", 172 - 200, 108, 196], ["paul_blind", 120 - 200, 108, 194], ["thomas_red", 64 - 200, 102, 192]], 200, [0.2, 11], { step: 0.62 }));

/* ---------- Ananias ---------- */
const SEES = 13;
const heSeesAgain = () => {
  const x = 214;
  const opens = 5;
  return at("home_room",
    paint(shine(x, 130, 80, "#fff0b8", 0.7), { held: [0, 0, 1], at: timeline(SEES)([0, 3, 5, SEES], (t) => [0, 0, t < 4 ? 0 : 1]) }),
    someone(ANANIAS, 128, { size: 116 }),
    someone("paul_praying", x, { size: 104, held: [0, 0, 0], at: timeline(SEES)([0, opens, opens + MOMENT, SEES], (t) => [0, 0, t <= opens ? 1 : 0]) }),
    someone("paul", x, { size: 112, held: [0, 0, 1], at: timeline(SEES)([0, opens, opens + MOMENT, SEES], (t) => [0, 0, t <= opens ? 0 : 1]) }),
    // Something like scales falls from his eyes.
    ...[[-8, 2.6], [10, 3], [-4, 3.5], [7, 3.9]].map(([dx, start], i) =>
      paint(`<path d="M${x + dx - 4} 132 q 4 -5 8 0 q -4 5 -8 0 Z" fill="#dfe6e2" stroke="#7f8f8a" stroke-width=".9"/>`, {
        around: [x + dx, 132], held: [0, 0, 0],
        at: timeline(SEES)([0, start, ...fromTo(start + 0.1, start + 1.3, 5), start + 2.4, start + 2.6, SEES], (t) => {
          const s = Math.max(0, Math.min(1, (t - start) / 1.3));
          return [(i % 2 ? 9 : -9) * s, 60 * s * s, t <= start || t > start + 2.5 ? 0 : 1, 1, 160 * s];
        }),
      })),
  );
};
const DIPS = 13;
const LINE = 166; // where the water comes to on them
const isBaptized = () => {
  // He goes down under the water and comes up again.
  const down = (t) => (t < 3 || t > 7.4 ? 0 : 92 * Math.sin((Math.PI * (t - 3)) / 4.4) ** 0.8);
  const line = (y) => (LINE - y);
  return at("rocky_spring_oasis",
    paint(shaded(["#8fdce0", "#4fb4c2", "#2f8ba3"], (water) => `<path d="M-10 136 C 40 122, 110 128, 180 124 S 320 122, 370 138 V 210 H -10 Z" fill="${water}" stroke="#d9f3f3" stroke-width="2"/>`)),
    together([put(ANANIAS, 126, 200, 120, { ...air, ...still })], { held: [0, 0, 1, 1, 0, line(0)], at: timeline(DIPS)([0, DIPS], () => [0, 0, 1, 1, 0, line(0)]) }),
    together([put("paul_praying", 196, 198, 116, { ...air, ...still })], { held: [0, 0, 1, 1, 0, line(0)], at: timeline(DIPS)([0, 3, ...fromTo(3.1, 7.4, 14), DIPS], (t) => [0, down(t), 1, 1, 0, line(down(t))]) }),
    ...[126, 196].map((x) => paint(`<path d="M${x - 42} ${LINE} q 10 -4 21 0 t 21 0 t 21 0 t 21 0" fill="none" stroke="#e8fbfb" stroke-width="2" stroke-linecap="round"/><path d="M${x - 30} ${LINE + 8} q 10 -3 20 0 t 20 0 t 20 0" fill="none" stroke="#d3f1f3" stroke-width="1.500" stroke-linecap="round"/>`, { loop: "drift" })),
    ...[3.6, 6.4].map((start) => paint(`<ellipse cx="196" cy="${LINE + 2}" rx="34" ry="7" fill="none" stroke="#f2ffff" stroke-width="1.800"/>`, { around: [196, LINE + 2], held: [0, 0, 0], at: timeline(DIPS)([0, start, start + 0.2, start + 1.2, start + 2.6, DIPS], (t) => [0, 0, t > start && t < start + 1.3 ? 0.9 : 0, t <= start ? 0.8 : t < start + 1 ? 0.9 : t < start + 2 ? 1.6 : 2.2]) })),
  );
};

/* ---------- Down the wall in a basket ---------- */
const DOWN = 14;
const WALL_X = 116;
const stones = Array.from({ length: 11 }, (_, row) => `<path d="M0 ${row * 18 + 4} H 214 ${Array.from({ length: 6 }, (_, i) => `M${i * 40 + (row % 2) * 20} ${row * 18 + 4} v18`).join(" ")}"/>`).join("");
const WALL = shaded(["#8d88b4", "#6c6897", "#4f4b78"], (stone) => `<path d="M-6 -6 H 214 V 188 H -6 Z" fill="${stone}" stroke="#2f2b50" stroke-width="2.200"/><g fill="none" stroke="#45416c" stroke-width="1.300" opacity=".75">${stones}</g>`);
// The window, and the wall above it, are drawn over the rope, so that it comes out at the sill.
const ABOVE = `<path d="M${WALL_X - 34} -4 h68 v24 h-68 Z" fill="#8984b1"/><path d="M${WALL_X - 34} 4 h68 M${WALL_X - 6} 4 v16" stroke="#45416c" stroke-width="1.300"/>`;
const WINDOW = `<path d="M${WALL_X - 30} 62 V 34 C ${WALL_X - 30} 6, ${WALL_X + 30} 6, ${WALL_X + 30} 34 V 62 Z" fill="#f0bf68" stroke="#2f2b50" stroke-width="3"/>`;
const SILL = `<path d="M${WALL_X - 37} 60 h74 v8 h-74 Z" fill="#9a95bd" stroke="#2f2b50" stroke-width="2"/>`;
const BASKET_BACK = `<ellipse cx="${WALL_X}" cy="98" rx="30" ry="7" fill="#6e4420" stroke="${INK}" stroke-width="1.600"/>`;
const BASKET = shaded(["#e2b574", "#c08c4c", "#8a5a2b"], (straw) => `<path d="M${WALL_X - 30} 98 C ${WALL_X - 28} 118, ${WALL_X - 24} 128, ${WALL_X - 18} 130 H ${WALL_X + 18} C ${WALL_X + 24} 128, ${WALL_X + 28} 118, ${WALL_X + 30} 98 C ${WALL_X + 18} 106, ${WALL_X - 18} 106, ${WALL_X - 30} 98 Z" fill="${straw}" stroke="${INK}" stroke-width="1.800"/><path d="M${WALL_X - 28} 110 q 28 9 56 0 M${WALL_X - 25} 120 q 25 7 50 0 M${WALL_X - 14} 104 v26 M${WALL_X} 105 v25 M${WALL_X + 14} 104 v26" fill="none" stroke="#7a4f24" stroke-width="1.300" opacity=".8"/>`);
const ROPES = `<path d="M${WALL_X - 20} -60 L ${WALL_X - 29} 98 M${WALL_X + 20} -60 L ${WALL_X + 29} 98" stroke="#5a3a1c" stroke-width="3.400" stroke-linecap="round"/><path d="M${WALL_X - 20} -60 L ${WALL_X - 29} 98 M${WALL_X + 20} -60 L ${WALL_X + 29} 98" stroke="#d3a566" stroke-width="1.900" stroke-linecap="round"/>`;
const downTheWall = () => at("desert_night",
  paint(WALL),
  together([paint(BASKET_BACK), together([put("paul", WALL_X, 142, 80, { ...air, ...still })], { within: [[WALL_X - 40, 20], [WALL_X + 40, 20], [WALL_X + 40, 116], [WALL_X - 40, 116]] }), paint(BASKET), paint(ROPES)], {
    around: [WALL_X, 40], held: [0, 30, 1],
    // Hand over hand, a little at a time, swinging just a bit.
    at: timeline(DOWN)([0, ...fromTo(1, 10.6, 24), DOWN], (t) => {
      const s = Math.max(0, Math.min(1, (t - 1) / 9.6));
      return [0, 56 * (s - Math.sin(s * 6 * 2 * Math.PI) / (6 * 2 * Math.PI)), 1, 1, s > 0 && s < 1 ? 0.9 * Math.sin(t * 1.9) : 0];
    }),
  }),
  paint(ABOVE), paint(WINDOW),
together([put("young_man_standing_blue", WALL_X - 13, 92, 72, { ...air, ...still }), put("young_man_standing_gold", WALL_X + 14, 90, 72, { ...air, ...still, ...LEFT })], { within: [[WALL_X - 28, 14], [WALL_X + 28, 14], [WALL_X + 28, 61], [WALL_X - 28, 61]] }),
  paint(SILL),
);

/* ---------- Peter, Aeneas and Tabitha ---------- */
const RISES = 11;
const aeneasGetsUp = () => at("home_room_2",
  someone("peter_open", 96, { size: 116 }),
  put("sick_man_lying_on_mat", 230, 200, 112, { ...still, held: [0, 0, 0], at: timeline(RISES)([0, 4, 4 + MOMENT, RISES], (t) => [0, 0, t <= 4 ? 1 : 0]) }),
  put("sick_man_standing_joyful", 230, 194, 116, { loop: "breathe", held: [0, 0, 1], at: timeline(RISES)([0, 4, 4 + MOMENT, 4.6, 5, RISES], (t) => [0, t > 4.3 && t < 4.8 ? -7 : 0, t <= 4 ? 0 : 1]) }),
);
// A tunic she has made, held up on a line across the room.
const tunic = (x, color, trim) => `<path d="M${x - 11} 45 L ${x - 25} 62 L ${x - 18} 69 L ${x - 12} 63 L ${x - 17} 112 H ${x + 17} L ${x + 12} 63 L ${x + 18} 69 L ${x + 25} 62 L ${x + 11} 45 Q ${x} 53 ${x - 11} 45 Z" fill="${color}" stroke="${INK}" stroke-width="1.600" stroke-linejoin="round"/><path d="M${x - 16} 106 H ${x + 16}" stroke="${trim}" stroke-width="3"/><path d="M${x - 13} 76 H ${x + 13}" stroke="${trim}" stroke-width="2.200"/><path d="M${x - 5} 82 L ${x - 7} 102 M${x + 5} 82 L ${x + 7} 102" stroke="${INK}" stroke-width="1" opacity=".35"/>`;
const clothesLine = `<path d="M20 40 Q 180 52 340 40" fill="none" stroke="#7a4f24" stroke-width="2"/>${tunic(56, "#b9789a", "#f3dfa8")}${tunic(116, "#7fa3b8", "#f7efdc")}${tunic(244, "#d9b26a", "#8c4a5e")}${tunic(302, "#8fae84", "#f3dfa8")}`;

const PAGES = [
  { from: 1, words: "Saul is angry with the people who follow Jesus. He gets letters from the high priest, so that he can put them in prison.", seconds: 11, parts: at("temple_courtyard", someone("paul_angry", 132, { size: 122 }), someone("zechariah_priest_neutral", 236, { size: 120, ...LEFT })) },
  { from: 3, words: "He sets out for the city of Damascus to find them there.", seconds: ROAD, parts: onTheWay() },
  { from: 3, words: "Suddenly a light from heaven flashes all around him! Saul falls to the ground.", seconds: FLASH, parts: lightFromHeaven(true) },
  { from: 4, words: "“Saul, Saul, why do you persecute Me?” says a voice. “Who are You, Lord?” Saul asks. “I am Jesus,” He replies.", seconds: FLASH, parts: lightFromHeaven(false) },
  { from: 6, words: "Jesus tells him to go into the city. Saul gets up, but he cannot see! So the men lead him to Damascus.", seconds: LED, parts: ledByTheHand() },
  { from: 9, words: "For three days Saul cannot see. He does not eat or drink. He is praying.", seconds: 10, parts: at("home_night", someone("paul_praying", 190, { size: 112 }), put("bread_basket", 292, 192, 44, still), put("lamp_on_table", 82, 194, 66, still)) },
  { from: 10, words: "A man named Ananias follows Jesus. The Lord tells him, “Go to the house of Judas on Straight Street,” and ask for Saul.", seconds: 11, parts: at("flat_roof_home", paint(beam(180, 170), { loop: "glow" }), someone(ANANIAS, 180, { size: 126 })) },
  { from: 13, words: "Ananias is afraid. He has heard about all the harm Saul has done. “Go!” says the Lord. “This man is My chosen instrument.”", seconds: 11, parts: at("flat_roof_home", paint(beam(180, 170), { loop: "glow" }), someone("reuben_worried", 180, { size: 126 })) },
  { from: 17, words: "So Ananias goes. He puts his hands on Saul and calls him “Brother Saul.” The Lord Jesus has sent him to help.", seconds: 11, parts: at("home_room", someone(ANANIAS, 150, { size: 118 }), someone("paul_praying", 208, { size: 104, ...LEFT })) },
  { from: 18, words: "Something like scales falls from Saul’s eyes, and he can see again!", seconds: SEES, parts: heSeesAgain() },
  { from: 18, words: "Saul gets up and is baptized.", seconds: DIPS, parts: isBaptized() },
  { from: 19, words: "He eats some food and feels strong again. He stays with the friends of Jesus in Damascus.", seconds: 10, parts: at("home_room_2", someone("paul", 116, { size: 114 }), put("bread_on_table", 186, 198, 76, still), someone(ANANIAS, 256, { size: 114, ...LEFT }), someone("young_woman_standing_gold", 318, { size: 102, ...LEFT })) },
  { from: 20, words: "Right away Saul tells everyone about Jesus. “He is the Son of God,” he says. The people can hardly believe it!", seconds: 11, parts: at(TOWN, someone("paul", 98, { size: 122 }), someone("man_green_sad", 212, { size: 112, ...LEFT }), someone("young_woman_worried_gold", 270, { size: 102, ...LEFT }), someone("silas_worried", 324, { size: 104, ...LEFT })) },
  { from: 23, words: "Some people want to kill Saul, and they watch the city gates. So one night his friends let him down the wall in a basket!", seconds: DOWN, parts: downTheWall() },
  { from: 26, words: "In Jerusalem, the friends of Jesus are afraid of Saul. They do not believe that he follows Jesus now.", seconds: 11, parts: at(TOWN, someone("paul_sad", 86, { size: 116 }), someone("john_apostle_sorrow", 214, { size: 104, ...LEFT }), someone("philip_apostle_worried", 266, { size: 106, ...LEFT }), someone("james_son_of_zebedee_worried", 322, { size: 108, ...LEFT })) },
  { from: 27, words: "But Barnabas helps him. He tells them how Saul saw the Lord, and how boldly he spoke about Jesus.", seconds: 11, parts: at(TOWN, someone("paul", 66, { size: 112 }), someone(BARNABAS, 140, { size: 118 }), someone("john_apostle", 236, { size: 104, ...LEFT }), someone("peter_open", 306, { size: 114, ...LEFT })) },
  { from: 31, words: "Now the church has peace. It grows and grows, and the Holy Spirit helps them.", seconds: 10, parts: at("hill_country_olive_fig_trees", someone("young_woman_joyful_gold", 60, { size: 104 }), someone("young_man_joyful_rust", 122, { size: 106 }), someone("silas", 192, { size: 110 }), someone("girl_joyful", 246, { size: 76, ...LEFT }), someone("young_woman_joyful_plum", 302, { size: 106, ...LEFT })) },
  { from: 32, words: "Peter visits the believers in Lydda. A man named Aeneas lives there. He cannot walk, and he has been in bed for eight years.", seconds: 11, parts: at("home_room_2", someone("peter_open_sad", 96, { size: 116 }), put("sick_man_lying_on_mat", 230, 200, 112, still)) },
  { from: 34, words: "“Aeneas,” Peter says, “Jesus Christ heals you! Get up and put away your mat.” And right away he gets up!", seconds: RISES, parts: aeneasGetsUp() },
  { from: 36, words: "In the town of Joppa lives Tabitha, who follows Jesus. She is always doing kind things, and she makes clothes for people.", seconds: 11, parts: at("home_room", paint(clothesLine), someone("young_woman_standing_plum", 180, { size: 112 }), someone("old_woman_standing", 316, { size: 104, ...LEFT })) },
  { from: 37, words: "But Tabitha gets sick and dies. Her friends lay her in an upstairs room and send for Peter. “Come to us without delay.”", seconds: 11, parts: at("home_room_2", put("tabitha_lying", 220, 200, 138, still), someone("old_woman_grieving", 60, { size: 104 }), someone("young_woman_crying_rust", 122, { size: 102 })) },
  { from: 39, words: "Peter comes. The women are crying, and they show him the clothes that Tabitha made for them.", seconds: 11, parts: at("home_room", paint(clothesLine), someone("peter_open_sad", 180, { size: 116 }), someone("young_woman_crying_rust", 272, { size: 104, ...LEFT }), someone("old_woman_grieving", 334, { size: 106, ...LEFT })) },
  { from: 40, words: "Peter asks them all to go out. He kneels down and prays. Then he says, “Tabitha, get up!”", seconds: 11, parts: at("home_room_2", paint(beam(150, 170), { loop: "glow" }), someone("peter_open", 84, { size: 116 }), put("tabitha_lying", 232, 200, 138, still)) },
  { from: 40, words: "She opens her eyes, sees Peter and sits up! He takes her by the hand. Tabitha is alive!", seconds: 11, parts: at("peter_tabitha") },
  { from: 42, words: "Everyone in Joppa hears about it, and many people believe in the Lord.", seconds: 10, parts: at(TOWN, someone("peter_open", 64, { size: 112 }), someone("young_woman_joyful_plum", 136, { size: 108 }), someone("old_woman_standing", 212, { size: 104, ...LEFT }), someone("young_man_joyful_rust", 270, { size: 104, ...LEFT }), someone("girl_joyful", 322, { size: 76, ...LEFT })) },
];
export const paulMeetsJesus = (chapter) =>
  storybook(chapter, "damascus", "Saul is on the road to Damascus when a bright light shines from heaven. He hears Jesus speak, and he cannot see. Ananias helps him, and Saul sees again and is baptized. Later Peter prays for Tabitha, who has died, and she lives again.", PAGES);
