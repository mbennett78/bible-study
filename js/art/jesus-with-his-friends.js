// After Jesus rises: Peter and John run to the tomb, Mary Magdalene sees Jesus, and He comes to His friends
// behind locked doors (John 20). Then the great catch of fish, and breakfast on the shore (John 21).
import { backdrop, paint, put, someone, storybook, together } from "./picture-book.js";
import { seenFrom } from "./camera.js";
import { MOMENT, fromTo, splash, timeline, walking } from "./real-motion.js";
import { boat, cave, sail, shadow, shine, waves } from "./scenery.js";

const air = { shade: false };
const LEFT = { flip: true };
const tomb = () => backdrop("empty_tomb_sunrise");
const night = (dark) => paint(shadow(dark));
const LINEN = "#f6efe0";
const SHOWS = { at: { "0-10": [0, 0, 0], "26-100": [0, 0, 1] } };

const COMES = 9;
const maryComes = () => [
  tomb(),
  night(0.42),
  walking(COMES, [put("mary_magdalene_worried", 30, 190, 106)], [[0.3, 30, 190], [6, 128, 190]], { step: 0.6, hop: 2.2, held: [98, 0] }),
];

const TELLS = 10;
const maryTells = () => [
  backdrop("flat_roof_home"),
  night(0.3),
  someone("peter_open_sad", 226, { size: 110, ...LEFT }),
  someone("john_apostle_sorrow", 298, { size: 106, ...LEFT }),
  walking(TELLS, [put("mary_magdalene_worried", -30, 190, 106)], [[0.2, -30, 190], [3.4, 142, 190]], { step: 0.28, hop: 5.5, held: [172, 0] }),
];

// The other disciple runs faster than Peter.
const RUN = 9;
const race = () => [
  backdrop("hill_country_olive_fig_trees"),
  walking(RUN, [put("peter_open", 40, 188, 108)], [[0.2, 40, 188], [7.4, 170, 188]], { step: 0.3, hop: 5, held: [110, 0] }),
  walking(RUN, [put("john_apostle", 66, 194, 106)], [[0.2, 66, 194], [7.2, 304, 194]], { step: 0.24, hop: 6.5, held: [210, 0] }),
];

// Inside the tomb: the stone bench, the linen cloths lying there, and the cloth for His head by itself.
const inside = (people) => [
  paint(cave("#7b6050")),
  paint(shine(52, 92, 120, "#ffe9b5", 0.8)),
  paint(`<g stroke="#5b2e16" stroke-width="2" stroke-linejoin="round"><path d="M176 138 h166 l8 12 v32 h-182 v-32 Z" fill="#a08067"/><path d="M168 150 h182" fill="none"/>
    <path d="M196 140 C 206 126, 226 134, 240 129 C 254 124, 268 132, 280 140 C 276 148, 288 154, 282 162 C 262 158, 240 168, 224 160 C 214 164, 204 160, 202 152 Z" fill="${LINEN}"/>
    <path d="M212 144 C 226 138, 240 146, 262 140 M 222 153 C 238 148, 250 156, 268 150" fill="none" stroke="#b9a98b" stroke-width="1.4"/>
    <rect x="304" y="131" width="30" height="13" rx="6.5" fill="${LINEN}"/><path d="M328 137.5 a4 4 0 1 0 -4 4" fill="none" stroke="#b9a98b" stroke-width="1.4"/></g>`),
  ...people,
];

const garden = (people) => [tomb(), ...people];
const home = (people, dark = 0) => [backdrop("home_night"), ...(dark ? [night(dark)] : []), ...people];

// Jesus is suddenly there, among them.
const jesusComes = (x, friends) => home([paint(shine(x, 112, 104, "#fff6cf", 0.9), SHOWS), ...friends, put("jesus", x, 190, 122, { ...air, loop: "breathe", ...SHOWS })]);
// Most of them stand farther back, as one group on each side.
const BEHIND = [["matthew", 24, 92], ["philip_apostle", 78, 92], ["simeon", 128, 90], ["levi", 248, 90, LEFT], ["reuben", 296, 92, LEFT], ["benjamin", 340, 90, LEFT]];
const others = () => together(BEHIND.map(([name, x, size, options]) => put(name, x, 168, size, { loop: "", ...options })));
const friends = () => [
  others(),
  someone("andrew", 44, { size: 106, y: 192 }), someone("peter_open", 102, { size: 110, y: 188 }), someone("john_apostle", 270, { size: 106, y: 188, ...LEFT }), someone("james_son_of_zebedee", 326, { size: 106, y: 193, ...LEFT }),
];

// The boat, with the friends in it; the waves come last, in front of it.
const inBoat = (names, x = 180, y = 166) => names.map(([name, dx, size, options]) => put(name, x + dx, y, size, { ...air, loop: "breathe", ...options }));
const sea = (names, { x = 180, behind = [], front = [], dark = 0 } = {}) => [
  backdrop("calm_lake"),
  ...(dark ? [night(dark)] : []),
  paint(sail(x, 140, 1.08, "furled"), { loop: "float" }),
  ...behind,
  ...inBoat(names, x),
  paint(boat(x, 140, 1.08), { loop: "float" }),
  ...front,
  paint(waves("lake_waves", 164), { loop: "drift", wait: 8 }),
  ...(dark ? [night(dark * 0.55)] : []),
];
const CREW = [["andrew", -62, 86], ["peter_open", -14, 92], ["john_apostle", 32, 86, LEFT], ["thomas_red", 72, 84, LEFT]];
const TIRED = [["andrew", -62, 86], ["peter_open_sad", -14, 92], ["john_apostle_sorrow", 32, 86, LEFT], ["thomas_red", 72, 84, LEFT]];

// A round net: slanting cords both ways, each cut off at the rim.
const mesh = (x, y, w, h) => {
  const cords = [-0.8, -0.55, -0.28, 0, 0.28, 0.55, 0.8].flatMap((c) =>
    [1, -1].map((side) => {
      const [half, slope] = [Math.sqrt(1 - c * c), Math.SQRT1_2];
      const at = (d) => `${(x + (c + d) * slope * w).toFixed(1)} ${(y + (d - c) * slope * side * h).toFixed(1)}`;
      return `M${at(-half)} L${at(half)}`;
    }),
  );
  return `<g fill="none" stroke="#f0e3c4"><path d="${cords.join(" ")}" stroke-width="1.4"/><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" stroke-width="2.6"/></g>`;
};
const CATCH = [[-34, 4, 34], [-14, 12, 36], [10, 13, 36], [32, 6, 34], [-24, -4, 32], [0, 0, 36], [22, -4, 32]];
const netOfFish = (x, y, w = 58, h = 26) => [
  ...CATCH.map(([dx, dy, size], i) => put("fish", x + dx, y + dy + 8, size, { ...air, flip: i % 2 > 0, loop: "float", wait: i * 0.5 })),
  paint(mesh(x, y, w, h)),
];

const shore = (people) => [backdrop("lake_dawn"), ...people];
const farBoat = (x = 250) => [paint(sail(x, 79, 0.56, "furled")), put("peter", x - 24, 90, 46, { ...air, loop: "breathe" }), put("john_apostle", x + 18, 90, 44, { ...air, ...LEFT, loop: "breathe" }), together([paint(boat(x, 79, 0.56))], { held: [0, 0, 1, 1, 0, 98], at: timeline(11)([0, 11], () => [0, 0, 1, 1, 0, 98]) }),
  // The water comes up its side.
  paint(`<path d="M${x - 50} 98 q 12 -3 25 0 t 25 0 t 25 0 t 25 0 M${x - 62} 102 q 10 -2 20 0 M${x + 34} 103 q 12 -2 26 0" fill="none" stroke="#e6f4fb" stroke-width="1.5" stroke-linecap="round"/>`, { loop: "drift" })];
const fire = (x, y = 194) => [paint(shine(x, y - 22, 46, "#ffcf7a", 0.7), { loop: "ember" }), put("campfire", x, y, 44, { ...air, loop: "flicker" })];

// Peter jumps into the sea and comes up again, on his way to Jesus.
const JUMP = 9;
const OVER = 2.8; // from here on he is in front of the boat
const jumps = () => {
  const leap = (t) => {
    if (t < 2.4) return [0, 0, 1, 1, 0];
    if (t < OVER) return [0, -36 * Math.sin((Math.PI / 2) * ((t - 2.4) / (OVER - 2.4))), 1, 1, 0];
    if (t < 3.6) { const s = (t - OVER) / (3.6 - OVER); return [-104 * s, -36 + 110 * s * s, 1, 1, -30 * s]; }
    if (t < 4.2) return [-104, 74 + 20 * ((t - 3.6) / 0.6), 1, 1, -30];
    const s = Math.min(1, t - 4.2);
    const on = Math.min(1, Math.max(0, (t - 4.8) / 3.8));
    return [-104 - 26 * on, 94 - 56 * s + 2 * Math.sin(t * 4), 1, 1, -30 + 26 * s];
  };
  const seen = (when) => (t) => { const [x, y, , size, turn] = leap(t); return [x, y, when(t) ? 1 : 0, size, turn]; };
  const moments = timeline(JUMP)([0, ...fromTo(2.4, OVER - MOMENT, 10), ...fromTo(OVER, JUMP, 120)], (t) => t);
  const peter = (when) => put("peter_open", 206, 166, 92, { ...air, flip: true, pace: "linear", held: seen(when)(JUMP), at: Object.fromEntries(Object.entries(moments).map(([percent, t]) => [percent, seen(when)(t)])) });
  return sea(CREW.filter(([name]) => name !== "peter_open"), {
    x: 232,
    behind: [peter((t) => t < OVER)],
    front: [peter((t) => t >= OVER), ...splash(JUMP, [104, 176], 3.5)],
  });
};

// The others row to land, and the full net comes along behind the boat.
const ROW = 11;
const rows = () => [
  backdrop("calm_lake"),
  walking(ROW, [
    paint(sail(200, 140, 1, "furled")), ...inBoat([["andrew", -52, 82, LEFT], ["john_apostle", -4, 84, LEFT], ["thomas_red", 46, 80, LEFT]], 200), paint(boat(200, 140, 1)),
    paint(`<path d="M284 142 Q 300 150 312 158" fill="none" stroke="#c9a66b" stroke-width="2.6"/>`), ...netOfFish(350, 172, 46, 22),
  ], [[0.2, 200, 170], [10, 140, 170]], { step: 1.1, hop: 1.4, held: [-40, 0] }),
  paint(waves("lake_waves", 164), { loop: "drift", wait: 8 }),
];

const HAUL = 11;
const hauls = () => shore([
  ...fire(306, 190),
  walking(HAUL, [...netOfFish(66, 170), paint(`<path d="M122 162 Q 140 158 150 150" fill="none" stroke="#c9a66b" stroke-width="2.6"/>`), put("peter_open", 172, 190, 108)], [[0.3, 172, 190], [8.6, 232, 190]], { step: 0.7, hop: 1.6, held: [50, 0] }),
]);

const lastPages = (mood) => [...fire(306, 192), someone("jesus", 128, { size: 122 }), someone(mood, 212, { size: 110, ...LEFT })];

export const marySeesJesus = (chapter) =>
  storybook(chapter, "risen", "Mary Magdalene finds the stone moved away and runs to tell Peter and John. She stands crying by the tomb, and Jesus comes to her, alive. Then He comes to His friends, and they are full of joy.", [
    { from: 1, words: "It is early, and still dark. Mary Magdalene comes to the tomb. The stone has been moved away!", seconds: COMES, parts: maryComes() },
    { from: 2, words: "She runs to Peter and another disciple. “They have taken the Lord out of the tomb,” she says, “and we do not know where they have put Him!”", seconds: TELLS, parts: maryTells() },
    { from: 3, words: "Peter and the other disciple run to the tomb. The other disciple runs faster than Peter!", seconds: RUN, parts: race() },
    { from: 5, words: "The other disciple gets there first. He bends down and looks in. The linen cloths are lying there, but he does not go in.", seconds: 10, parts: garden([someone("john_apostle", 196, { y: 170, size: 98, loop: "", at: { "0-22": [0, 0, 1, 1, 0], "40-100": [0, 0, 1, 1, 13] } })]) },
    { from: 6, words: "Peter goes right in. He sees the linen cloths. The cloth from Jesus’ head is rolled up, lying by itself.", seconds: 11, parts: inside([someone("peter_open_sad", 106, { size: 120 })]) },
    { from: 8, words: "Then the other disciple goes in too. He sees, and he believes.", seconds: 10, parts: inside([someone("peter_open", 48, { size: 112 }), someone("john_apostle", 124, { size: 114 })]) },
    { from: 11, words: "Mary stands outside, crying. She looks in and sees two angels in white. “Woman, why are you weeping?” they ask.", seconds: 11, parts: [backdrop("angels_at_tomb")] },
    { from: 14, words: "Mary turns around and sees Jesus standing there. But she does not know it is Him! She thinks He is the gardener.", seconds: 11, parts: garden([someone("mary_magdalene_worried", 236, { size: 108, ...LEFT }), someone("jesus", 96, { size: 120 })]) },
    { from: 16, words: "Jesus says to her, “Mary.” Now she knows Him! “Rabboni!” she says. That means “Teacher.”", seconds: 12, parts: [backdrop("mary_magdalene_risen_jesus")] },
    { from: 18, words: "Mary goes to tell the disciples, “I have seen the Lord!”", seconds: 10, parts: [backdrop("flat_roof_home"), someone("mary_magdalene_joyful", 122, { size: 110 }), someone("peter_open", 218, { size: 110, ...LEFT }), someone("john_apostle", 284, { size: 106, ...LEFT })] },
    { from: 19, words: "That evening the disciples are together. They are afraid, so the doors are locked.", seconds: 10, parts: home([others(), someone("andrew", 52, { size: 102 }), someone("peter_open_sad", 132, { size: 110 }), someone("john_apostle_sorrow", 210, { size: 106, ...LEFT }), someone("james_son_of_zebedee", 286, { size: 102, ...LEFT })], 0.12) },
    { from: 19, words: "Then Jesus comes and stands among them! “Peace be with you!” He says.", seconds: 11, parts: jesusComes(180, friends()) },
    { from: 20, words: "He shows them His hands and His side. The disciples are so happy to see the Lord!", seconds: 11, parts: home([paint(shine(180, 112, 104, "#fff6cf", 0.8), { loop: "glow" }), ...friends(), someone("jesus", 180, { size: 126 })]) },
    { from: 24, words: "Thomas was not there. “We have seen the Lord!” they tell him. But Thomas will not believe it unless he sees for himself.", seconds: 11, parts: home([someone("peter_open", 78, { size: 110 }), someone("john_apostle", 146, { size: 106 }), someone("thomas_red", 252, { size: 112, ...LEFT })]) },
    { from: 26, words: "Eight days later Thomas is with them, and the doors are locked. Jesus comes and stands among them. “Peace be with you,” He says.", seconds: 11, parts: jesusComes(168, [others(), someone("peter_open", 88, { size: 108 }), someone("andrew", 34, { size: 102 }), someone("thomas_red", 252, { size: 108, ...LEFT }), someone("john_apostle", 320, { size: 102, ...LEFT })]) },
    { from: 27, words: "“Put your finger here and look at My hands,” Jesus tells Thomas. “Stop doubting and believe.” Thomas answers, “My Lord and my God!”", seconds: 12, parts: [backdrop("jesus_and_thomas")] },
    { from: 29, words: "“Because you have seen Me, you have believed,” Jesus says. “Blessed are those who have not seen and yet have believed.”", seconds: 11, parts: home([paint(shine(136, 112, 104, "#fff6cf", 0.8), { loop: "glow" }), someone("jesus", 136, { size: 124 }), someone("john_apostle", 300, { size: 104, ...LEFT }), someone("peter_open", 232, { size: 108, ...LEFT })]) },
  ]);

export const breakfastOnTheShore = (chapter) =>
  storybook(chapter, "breakfast", "Jesus’ friends fish all night and catch nothing. In the morning Jesus stands on the shore, and their net fills with fish. On the beach He has a warm fire, with fish and bread for breakfast.", [
    { from: 3, words: "“I am going fishing,” Peter tells his friends. “We will go with you,” they say.", seconds: 10, parts: [backdrop("lake_night"), someone("peter_open", 106, { size: 114 }), someone("john_apostle", 190, { size: 106, ...LEFT }), someone("thomas_red", 252, { size: 104, ...LEFT }), someone("andrew", 314, { size: 104, ...LEFT })] },
    { from: 3, words: "They get into the boat and fish. But all that night they catch nothing.", seconds: 11, parts: sea(TIRED, { dark: 0.5 }) },
    { from: 4, words: "Early in the morning Jesus stands on the shore. His friends do not know it is Him. “Children, do you have any fish?” He calls. “No,” they answer.", seconds: 11, parts: shore([...farBoat(), someone("jesus", 84, { size: 126 })]) },
    { from: 6, words: "“Cast the net on the right side of the boat, and you will find some.” They do, and there are so many fish that they cannot pull the net in!", seconds: 12, parts: sea(CREW, { front: netOfFish(180, 170, 74, 27).map((part) => ({ ...part, at: { "0-14": [0, 22, 0], "34-100": [0, 0, 1] } })) }) },
    { from: 7, words: "“It is the Lord!” says the disciple Jesus loves. When Peter hears that, he jumps into the sea!", seconds: JUMP, parts: jumps() },
    { from: 8, words: "The other disciples come in the boat. They pull the net behind them, full of fish.", seconds: ROW, parts: rows() },
    { from: 9, words: "On the shore there is a fire, with fish on it, and some bread. “Bring some of the fish you have just caught,” Jesus says.", seconds: 11, parts: shore([...fire(190), put("loaves_and_fish", 246, 194, 50), someone("jesus", 104, { size: 124 }), someone("peter_open", 318, { size: 108, ...LEFT })]) },
    { from: 11, words: "Peter pulls the net onto the shore. It is full of big fish, 153 of them! But the net is not torn.", seconds: HAUL, parts: hauls() },
    { from: 12, words: "“Come, have breakfast,” Jesus says to them. He gives them the bread, and the fish too.", seconds: 12, parts: [backdrop("resurrection_breakfast_shore")] },
    { from: 15, words: "After breakfast, Jesus asks Peter, “Simon son of John, do you love Me?” Jesus asks him three times, and Peter is hurt.", seconds: 11, parts: shore(lastPages("peter_open_sad")) },
    { from: 17, words: "“Lord, You know all things,” Peter says. “You know I love You.” Jesus tells him, “Feed My sheep.”", seconds: 11, parts: [seenFrom([150, 130, 1.5], [150, 130, 1.65], shore(lastPages("peter_open")))] },
    { from: 19, words: "Then Jesus tells him, “Follow Me.”", seconds: 10, parts: shore([walking(10, [put("peter_open", 70, 190, 110)], [[0.8, 70, 190], [8.6, 176, 190]], { step: 0.55, hop: 2.4, held: [90, 0] }), walking(10, [put("jesus", 158, 190, 122)], [[0.4, 158, 190], [8.4, 268, 190]], { step: 0.58, hop: 2.4, held: [90, 0] })]) },
  ]);
