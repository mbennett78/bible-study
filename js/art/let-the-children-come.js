// Jesus welcomes the little children, a rich young man goes away sad, and blind Bartimaeus is healed
// (Mark 10:13-52).
import { backdrop, changes, paint, put, someone, storybook } from "./picture-book.js";
import { fromTo, onFoot, timeline, walking } from "./real-motion.js";
import { shine } from "./scenery.js";

const LEFT = { flip: true };
const air = { shade: false };
const still = { loop: "" };
const at = (place, ...parts) => [backdrop(place), ...parts];
const home = (...parts) => at("flat_roof_home", ...parts);
const road = (...parts) => at("wilderness_desert_road", ...parts);
const gate = (...parts) => at("ancient_fortress_gate", ...parts);

// People walking in together: [name, where they stop, size, options], from `from` steps away.
const walkIn = (seconds, people, from, arrive) =>
  people.map(([name, x, size, options = {}], i) =>
    walking(seconds, [put(name, x + from, 192, size, { ...still, ...options })], [[0.3 + i * 0.12, x + from, 192], [arrive + i * 0.25, x, 192]], { step: 0.5 + i * 0.03, held: [-from, 0] }),
  );

const COME = 11;
const familiesCome = () => home(
  someone("jesus", 268, { size: 116, ...LEFT }),
  ...walkIn(COME, [["young_woman_joyful_blue", 60, 106], ["boy_standing", 108, 78], ["girl_joyful", 156, 80], ["young_man_standing", 200, 104]].reverse(), -230, 5.4),
);
const RUN = 11;
const childrenCome = () => home(
  paint(shine(196, 120, 110, "#fff0c0", 0.7), { loop: "glow" }),
  someone("young_woman_joyful_blue", 40, { size: 106 }),
  someone("jesus", 200, { size: 120, ...LEFT }),
  ...[["boy_standing", 150, 82, 88], ["girl_joyful", 116, 82, 74]].map(([name, x, size, start], i) =>
    walking(RUN, [put(name, start - 20, 194, size, still)], [[0.8 + i * 0.7, start - 20, 194], [3.6 + i * 0.9, x, 194]], { step: 0.3, hop: 6, held: [x - start + 20, 0] }),
  ),
  walking(RUN, [put("samuel_boy", 340, 194, 82, { ...LEFT, ...still })], [[1.2, 340, 194], [4.6, 254, 194]], { step: 0.3, hop: 6, held: [-86, 0] }),
  someone("young_woman_joyful_gold", 326, { size: 104, ...LEFT }),
);

const KNEEL = 11;
const runsUp = () => road(
  someone("jesus", 104, { size: 120 }),
  someone("peter_open", 40, { size: 106 }),
  walking(KNEEL, [put("rich_young_man", 372, 192, 108, { ...LEFT, ...still, at: timeline(KNEEL)([0, 4.4, 4.8, KNEEL], (t) => [0, 0, t < 4.6 ? 1 : 0]), held: [0, 0, 0] })], [[0.4, 372, 192], [4.2, 212, 192]], { step: 0.3, hop: 6, held: [-160, 0] }),
  put("rich_young_man_kneeling", 212, 194, 92, { loop: "breathe", held: [0, 0, 1], at: timeline(KNEEL)([0, 4.4, 4.8, KNEEL], (t) => [0, t < 4.6 ? -8 : 0, t < 4.6 ? 0 : 1]) }),
);
const AWAY = 12;
const goesAway = () => road(
  someone("jesus_adult_solemn", 70, { size: 118 }),
  walking(AWAY, [put("rich_young_man_sad", 142, 192, 108, still)], [[1.6, 142, 192], [10.5, 214, 112, 0.34]], { step: 0.75, hop: 1.4, held: [84, -26, 1, 0.72] }),
);

// A camel and the eye of a needle, as big as each other only in a thought.
const thought = `<g fill="#fffaf0" stroke="#8a7a66" stroke-width="1.6"><circle cx="126" cy="98" r="4"/><circle cx="142" cy="88" r="7"/><path d="M168 126 C 142 124, 142 88, 164 82 C 156 44, 192 24, 212 36 C 226 10, 276 10, 288 32 C 318 20, 350 42, 340 70 C 362 84, 354 122, 326 122 C 316 142, 282 144, 268 132 C 250 146, 212 144, 204 130 C 192 138, 174 136, 168 126 Z"/></g>`;
const needle = `<path d="M184 124 L 180 52 C 179 34, 197 34, 196 52 L 192 124 L 188 132 Z M188 42 C 184 42, 184.500 62, 188 62 C 191.500 62, 192 42, 188 42 Z" fill="#c9d1d6" fill-rule="evenodd" stroke="#59646b" stroke-width="1.6" stroke-linejoin="round"/>`;
const TRY = 11;
const camelTries = () => road(
  someone("jesus", 76, { size: 120 }),
  paint(thought),
  paint(needle),
  walking(TRY, onFoot(TRY, "camel", 308, 122, 76, [0.6, 7.2], { ...air, ...LEFT }), [[0.6, 308, 122], [3.4, 240, 122], [4.2, 240, 122], [5.2, 254, 122], [6.2, 254, 122], [7.2, 240, 122]], { step: 0.55, hop: 1.2, held: [-66, 0] }),
);

const SITS = [212, 194, 96];
const calling = (options = {}) => put("bartimaeus_calling", ...SITS, { loop: "breathe", ...LEFT, ...options });
const CROWD = 12;
const heComes = () => gate(
  ...walkIn(CROWD, [["jesus", 96, 116], ["peter_open", 48, 104], ["young_woman_standing_gold", 10, 100]], -190, 7),
  calling(),
);

// His red cloak, as it flies off and as it lies on the ground.
const cloak = `<path d="M-42 11 C -38 5, -30 6, -24 1 C -18 -6, -8 -3, -2 -9 C 6 -14, 14 -6, 20 -4 C 28 -2, 30 4, 42 7 C 46 12, 34 13, 26 13 C 16 18, 4 13, -6 16 C -18 19, -26 13, -42 11 Z" fill="#b4574a" stroke="#4d1f18" stroke-width="1.7" stroke-linejoin="round"/><path d="M-24 1 C -12 4, -2 2, 8 8 C 14 11, 20 10, 26 13 M-2 -9 C 2 -4, 12 -2, 18 4 C 24 7, 32 6, 42 7" fill="none" stroke="#7a3329" stroke-width="1.6" stroke-linecap="round"/><path d="M-34 8 C -22 9, -14 8, -4 12 M-12 -3 C 0 -2, 6 2, 16 7" fill="none" stroke="#d98a6c" stroke-width="1.5" stroke-linecap="round"/><path d="M-42 11 l -5 2 M-38 12 l -4 4 M-33 13 l -3 4 M42 7 l 5 1 M42 9 l 5 3 M39 12 l 4 3" stroke="#8f4338" stroke-width="1.6" stroke-linecap="round"/>`;
const CLOAK_LIES = [290, 172];
const lyingCloak = paint(`<g transform="translate(${CLOAK_LIES.join(" ")})">${cloak}</g>`);
const UP = 11;
const throwsItOff = () => {
  const [cx, cy] = CLOAK_LIES;
  return gate(
    someone("jesus", 74, { size: 118 }),
    calling({ loop: "", at: timeline(UP)([0, 1.5, 1.8, UP], (t) => [0, t < 1.7 ? 0 : -6, t < 1.7 ? 1 : 0]), held: [0, 0, 0] }),
    paint(`<g transform="translate(${cx} ${cy})">${cloak}</g>`, {
      pace: "linear",
      around: [cx, cy],
      held: [0, 0, 1],
      at: timeline(UP)([0, 1.5, ...fromTo(1.55, 2.9, 14), UP], (t) => {
        const s = Math.max(0, Math.min(1, (t - 1.55) / 1.35));
        return [(212 - cx) * (1 - s), -50 * (1 - s) - 150 * s * (1 - s), t < 1.54 ? 0 : 1, 0.8 + 0.2 * s, -200 * (1 - s)];
      }),
    }),
    walking(UP, [put("bartimaeus_blind", 212, 192, 114, { ...still, held: [0, 0, 1], at: timeline(UP)([0, 1.5, 1.8, 2.05, 2.3, UP], (t) => [0, t === 2.05 ? -16 : 0, t < 1.7 ? 0 : 1]) })], [[3.4, 212, 192], [7.6, 148, 192]], { step: 0.55, hop: 2, held: [-64, 0] }),
  );
};

// What Bartimaeus sees: first nothing at all, then light, then Jesus.
const SEE = 11;
const heSees = () => gate(
  paint(shine(180, 96, 150, "#fff3c4", 0.8), { loop: "glow" }),
  put("jesus", 180, 236, 206, { ...air, loop: "breathe" }),
  paint(`<rect x="-10" y="-10" width="380" height="220" fill="#fff6dc"/>`, { held: [0, 0, 0], at: timeline(SEE)([0, 1.6, 2.6, 5, SEE], (t) => [0, 0, t < 2 ? 1 : t === 2.6 ? 0.75 : 0]) }),
  paint(`<rect x="-10" y="-10" width="380" height="220" fill="#15121c"/>`, { held: [0, 0, 0], at: timeline(SEE)([0, 1, 2.6, SEE], (t) => [0, 0, t < 2 ? 0.96 : 0]) }),
);
const FOLLOW = 13;
const follows = () => at("ancient_city_street",
  ...walkIn(FOLLOW, [["jesus", 270, 118], ["bartimaeus_sees", 200, 112, LEFT], ["peter_open", 138, 106], ["young_woman_joyful_gold", 84, 102], ["boy_standing", 40, 80]], -250, 8),
);

// prettier-ignore
export const childrenAndBartimaeus = (chapter) =>
  storybook(chapter, "children", "Families bring their children to Jesus, and the disciples try to stop them. Jesus welcomes the children and blesses them. A rich young man goes away sad. Then a blind man named Bartimaeus calls out to Jesus, and Jesus gives him his sight.", [
    { from: 13, words: "Families bring their little children to Jesus. They want Him to place His hands on them.", seconds: COME, parts: familiesCome() },
    { from: 13, words: "But the disciples tell them to stop.", seconds: 9, parts: home(someone("jesus", 316, { size: 112, ...LEFT }), someone("james_son_of_zebedee_worried", 254, { size: 104, ...LEFT }), someone("peter_open_sad", 196, { size: 108, ...LEFT }), someone("young_woman_worried_blue", 40, { size: 106 }), someone("boy_scared", 88, { size: 78 }), someone("girl_scared", 130, { size: 80 })) },
    { from: 14, words: "Jesus sees it, and He is not pleased with them. “Let the little children come to Me, and do not hinder them!” He says.", seconds: 11, parts: home(someone("jesus_adult_solemn", 180, { size: 122, ...LEFT }), someone("peter_open_sad", 264, { size: 106, ...LEFT }), someone("james_son_of_zebedee_worried", 322, { size: 102, ...LEFT }), ...changes("boy_scared", "boy_standing", 50, 45, { size: 80 }), ...changes("girl_scared", "girl_joyful", 98, 50, { size: 82 })) },
    { from: 14, words: "Come, little ones! “For the kingdom of God belongs to such as these,” Jesus says.", seconds: RUN, parts: childrenCome() },
    { from: 15, words: "“Truly I tell you, anyone who does not receive the kingdom of God like a little child will never enter it.”", seconds: 11, parts: at("green_pasture", paint(shine(180, 110, 120, "#fff0c0", 0.7), { loop: "glow" }), someone("jesus_sitting_talking", 180, { size: 112 }), someone("girl_joyful", 84, { size: 82 }), someone("boy_standing", 270, { size: 82, ...LEFT }), someone("samuel_boy", 322, { size: 80, ...LEFT }), someone("young_man_standing", 34, { size: 102 })) },
    { from: 16, words: "He takes the children in His arms. He places His hands on them, and He blesses them.", seconds: 12, parts: at("jesus_welcomes_blesses_children") },
    { from: 17, words: "Then a man runs up and kneels down. “Good Teacher,” he asks, “what must I do to inherit eternal life?”", seconds: KNEEL, parts: runsUp() },
    { from: 19, words: "Jesus tells him God’s commandments. “Teacher,” he replies, “all these I have kept from my youth.”", seconds: 10, parts: road(someone("jesus", 108, { size: 120 }), someone("peter_open", 42, { size: 106 }), someone("rich_young_man", 226, { size: 108, ...LEFT }), someone("john_apostle", 316, { size: 104, ...LEFT })) },
    { from: 21, words: "Jesus looks at him and loves him. “Go, sell everything you own and give to the poor, and you will have treasure in heaven. Then come, follow Me.”", seconds: 13, parts: at("rich_young_ruler") },
    { from: 22, words: "But the man goes away very sad, because he is very rich.", seconds: AWAY, parts: goesAway() },
    { from: 25, words: "“It is easier for a camel to pass through the eye of a needle than for a rich man to enter the kingdom of God,” Jesus says.", seconds: TRY, parts: camelTries() },
    { from: 26, words: "The disciples are amazed. “Who then can be saved?” they ask. Jesus says, “All things are possible with God.”", seconds: 11, parts: road(paint(shine(104, 110, 110, "#fff0c0", 0.7), { loop: "glow" }), someone("jesus", 104, { size: 120 }), someone("peter_open", 206, { size: 110, ...LEFT }), someone("john_apostle", 268, { size: 106, ...LEFT }), someone("andrew", 324, { size: 104, ...LEFT })) },
    { from: 43, words: "Later Jesus tells them, “Whoever wants to become great among you must be your servant.”", seconds: 10, parts: at("hills_dusk", someone("jesus", 180, { size: 120 }), someone("james_son_of_zebedee", 108, { size: 106 }), someone("andrew", 48, { size: 104 }), someone("john_apostle", 252, { size: 106, ...LEFT }), someone("peter_open", 316, { size: 106, ...LEFT })) },
    { from: 46, words: "Beside the road near Jericho sits a man named Bartimaeus. He is blind, and he has to beg.", seconds: 10, parts: gate(calling(), someone("man_green", 60, { size: 104, ...LEFT })) },
    { from: 47, words: "He hears that Jesus is coming! “Jesus, Son of David, have mercy on me!” he cries out.", seconds: CROWD, parts: heComes() },
    { from: 48, words: "Many people tell him to be quiet. But he shouts even louder, “Son of David, have mercy on me!”", seconds: 11, parts: gate(someone("man_blue_angry", 62, { size: 108 }), someone("elder_red", 122, { size: 106 }), calling(), someone("man_green_angry", 316, { size: 106, ...LEFT })) },
    { from: 49, words: "Jesus stops. “Call him,” He says. “Take courage!” the people tell the blind man. “Get up! He is calling for you.”", seconds: 11, parts: at("bartimaeus_seeking") },
    { from: 50, words: "Bartimaeus throws off his cloak! He jumps up and comes to Jesus.", seconds: UP, parts: throwsItOff() },
    { from: 51, words: "“What do you want Me to do for you?” Jesus asks. “Rabboni,” says the blind man, “let me see again.”", seconds: 11, parts: gate(lyingCloak, someone("jesus", 100, { size: 120 }), someone("bartimaeus_blind", 196, { size: 114 })) },
    { from: 52, words: "“Go,” says Jesus, “your faith has healed you.” And right away, he can see!", seconds: SEE, parts: heSees() },
    { from: 52, words: "Now Bartimaeus follows Jesus along the road.", seconds: FOLLOW, parts: follows() },
  ]);
