// Moving scenes from 1 Samuel: Dagon's statue falls, the cows bring the ark home, Samuel's robe tears,
// Jonathan climbs the cliff, and David gets away from Saul.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { MOMENT, fromTo, puff, shaking, timeline, walking } from "./real-motion.js";
import { DESERT_ROAD, downTheRoad, GREEN_ROAD } from "./on-the-road.js";
import { cityWall, shaded, shadow, shine, starlight } from "./scenery.js";

const LEFT = { flip: true };
const still = { loop: "" };
const EDGE = 'stroke="#5b3a1e" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"';
// Seen only from one second to another.
const seen = (seconds, from, to, held = 0) => ({ held: [0, 0, held], at: timeline(seconds)([0, from, from + MOMENT, to, to + MOMENT, seconds], (t) => [0, 0, t > from && t <= to ? 1 : 0]) });

/* ---------- The idol falls (1 Samuel 5:3-4) ---------- */
// Dagon's stone statue, face down on the floor. The second morning its head and hands have broken off.
export const idol = (x, { broken = false } = {}) => shaded(["#cfc7b8", "#a89e8d", "#7d7466"], (stone) => {
  const head = broken ? `translate(${x - 74} 184) rotate(-24)` : `translate(${x - 47} 177) rotate(8)`;
  const hand = (hx, hy) => `<ellipse cx="${hx}" cy="${hy}" rx="7" ry="5"/>`;
  return `<g fill="${stone}" stroke="#4f473c" stroke-width="2" stroke-linejoin="round"><path d="M${x + 52} 160 h16 v34 h-16 Z"/><path d="M${x - 34} 172 C ${x - 26} 158, ${x + 18} 160, ${x + 54} 166 V190 C ${x + 18} 194, ${x - 26} 195, ${x - 34} 188 Z"/><path d="M${x - 24} 180 C ${x - 36} 184, ${x - 40} 190, ${x - 36} 193 L${x - 6} 193 C ${x - 4} 186, ${x - 14} 180, ${x - 24} 180 Z"/>${broken ? hand(x - 48, 192) + hand(x + 6, 197) : hand(x - 38, 192)}<g transform="${head}"><circle r="15"/><path d="M-13 -7 C -12 -24, 12 -24, 13 -7 Z"/><path d="M8 4 C 16 8, 16 16, 6 18 C -2 18, -8 14, -9 10 Z"/><path d="M-9 4 q 4 3 8 0" fill="none" stroke-width="1.6"/></g></g><path d="M${x + 14} 166 l5 9 l-3 7 M${x + 34} 168 l-4 10" fill="none" stroke="#4f473c" stroke-width="1.4"/>`;
});

export const FALLS = 11;
export const idolFalls = () => {
  const [falls, lands, morning] = [2.6, 3.5, 6];
  const tips = (t) => (t <= falls ? 90 : t >= lands ? 0 : 90 * (1 - ((t - falls) / (lands - falls)) ** 2.4));
  return [together([
    backdrop("stone_hall"),
    put("ark_of_covenant_gold", 72, 188, 112, still),
    together([paint(idol(222))], { pace: "linear", around: [286, 194], held: [0, 0, 1, 1, 0], at: timeline(FALLS)([0, ...fromTo(falls, lands, 14), lands + 0.12, lands + 0.26, FALLS], (t) => [0, 0, 1, 1, t > lands + 0.05 && t < lands + 0.2 ? 3 : tips(t)]) }),
    puff(FALLS, [[162, 192, 5], [192, 194, 7], [222, 193, 6]], [192, 194], [-6, -8], 2, lands, 1.6),
  ], shaking(FALLS, lands, 2.6)),
    paint(shadow(0.5), { held: [0, 0, 0], at: timeline(FALLS)([0, morning - 1.2, morning, FALLS], (t) => [0, 0, t < morning ? 1 : 0]) }),
    walking(FALLS, [put("man_blue_sad", 420, 192, 106, { ...LEFT, ...still })], [[morning + 0.2, 420, 192], [morning + 2.2, 344, 192]], { step: 0.5, hop: 1.8, held: [-76, 0] }),
  ];
};

/* ---------- The cows bring the ark home (6:12) ---------- */
// The new cart, with its floor in the middle of x and a pole to the cows.
const WHEEL = (x) => `<image href="img/kids/cart_wheel.webp" x="${x - 19}" y="153" width="38" height="38"/>`;
const bed = (x) => shaded(["#d3a262", "#a06d36", "#7a4e24"], (wood) => `<g stroke="#5b3a1a" stroke-width="2" stroke-linejoin="round"><path d="M${x + 50} 163 L${x + 128} 158 l0 5 L${x + 50} 169 Z" fill="${wood}"/><path d="M${x - 58} 157 h116 v11 h-116 Z" fill="${wood}"/></g>`);
export const cart = (x) => bed(x) + WHEEL(x - 34) + WHEEL(x + 34);
// It rolls along a road that goes by, until the page ends. The riders stand in it, so they are drawn first; a load stands on top.
export const rollingCart = (seconds, x, { riders = [], load = [] }) => {
  const stops = seconds - 0.8;
  const jolt = (t) => (t > stops ? [0, 0] : [0, -0.9 * Math.abs(Math.sin(t * 5.2)), 1, 1, 0.5 * Math.sin(t * 5.2)]);
  const wheel = (at) => together([paint(WHEEL(at))], { pace: "linear", around: [at, 172], held: [0, 0, 1, 1, 0], at: timeline(seconds)([0, stops, seconds], (t) => [0, 0, 1, 1, t ? 0 : -1440]) });
  return together([...riders, paint(bed(x)), wheel(x - 34), wheel(x + 34), ...load], { pace: "linear", around: [x, 188], at: timeline(seconds)(fromTo(0, seconds, 110), jolt) });
};
export const ROLLS = 14;
export const cowsBringTheArk = () => {
  const scene = downTheRoad(ROLLS, DESERT_ROAD, GREEN_ROAD, [["cow", 226, 92, 182], ["cow", 286, 96, 194]], { step: 0.6, hop: 0.7 });
  const rolling = rollingCart(ROLLS, 92, { load: [put("ark_of_covenant_gold", 92, 159, 84, { ...still, shade: false })] });
  return [...scene.slice(0, -2), rolling, ...scene.slice(-2)];
};
// "The sons of Israel took their father Jacob in the carts Pharaoh had sent to carry him, along with their children and
// wives." (Genesis 46:5)
export const wagonsToEgypt = () => {
  const inWagon = (name, x, size, options) => put(name, x, 163, size, { ...still, shade: false, ...options });
  const scene = downTheRoad(ROLLS, DESERT_ROAD, [["ox", 236, 92, 182], ["ox", 296, 96, 194]], { step: 0.6, hop: 0.7 });
  const wagon = rollingCart(ROLLS, 98, { riders: [inWagon("young_woman_standing_gold", 60, 84), inWagon("jacob_older_staff", 104, 92), inWagon("boy_standing", 142, 66)] });
  return [...scene.slice(0, -2), wagon, ...scene.slice(-2)];
};

/* ---------- Samuel's robe tears (15:27) ---------- */
// A torn piece of cloth; (x, y) is where the hand holds it.
export const cloth = (x, y, color = "#6a5a72", s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 -2 C 0 -5, 6 -4, 9 -1 C 12 6, 10 13, 13 20 L 8 17 L 5 23 L 1 17 L -4 22 L -5 14 C -8 8, -7 3, -5 -2 Z" fill="${color}" ${EDGE}/><path d="M0 2 C 1 8, 0 12, 1 16 M6 3 C 6 8, 7 12, 7 15" fill="none" stroke="#2f2233" stroke-width="1" opacity=".5"/><path d="M-6 -3 C -6 -9, 5 -10, 8 -5 C 9 0, 4 3, -1 2 C -5 2, -6 0, -6 -3 Z" fill="#e2a876" stroke="#5b3a1e" stroke-width="1.2"/><path d="M-2 -1 l 1 3 M2 -2 l 1 3" stroke="#a96d42" stroke-width=".8" stroke-linecap="round"/></g>`;
export const TEARS = 11;
export const robeTears = () => {
  const [grabs, tears] = [2.6, 3.6];
  return [backdrop("hills_dusk"),
    walking(TEARS, [put("samuel_old_sad", 178, 194, 118, still)], [[grabs, 178, 194], [tears, 184, 194], [tears + 2.2, 262, 194]], { step: 0.55, hop: 1.4, held: [84, 0] }),
    together([put("saul_sad", 112, 194, 120, still), paint(cloth(143, 152), seen(TEARS, tears, TEARS, 1))], { pace: "linear", around: [112, 194], held: [0, 0], at: timeline(TEARS)([0, 1.6, grabs, tears, tears + 0.4, TEARS], (t) => (t >= grabs && t <= tears ? [6, 0, 1, 1, 9] : [0, 0, 1, 1, t === tears + 0.4 ? -3 : 0])) }),
  ];
};

/* ---------- Up the cliff (14:4-15) ---------- */
const CLIFF = `<image href="img/kids/cliff.webp" x="166" y="76" width="210" height="132"/>`;
const guards = (options = {}) => [[270, 0], [322, 0.3]].map(([x, late], i) => put("soldier_standing", x, 88 + i * 3, 74, { ...LEFT, ...still, ...options, start: 1 + late }));
export const lookUpTheCliff = () => [backdrop("desert_road_dawn"), paint(CLIFF), ...guards(), someone("youth_rust", 54, { size: 92 }), someone("young_man_standing_blue", 116, { size: 108, talks: true })];
export const guardsCall = () => [backdrop("desert_road_dawn"), paint(CLIFF), ...guards({ talks: true }), someone("youth_rust", 54, { size: 92 }), someone("young_man_standing_blue", 116, { size: 108 })];
export const CLIMBS = 14;
export const upTheCliff = () => {
  const shakes = 8.2;
  // He pulls himself up from ledge to ledge.
  const climb = (name, x, size, start, places) => walking(CLIMBS, [put(name, x, 194, size, { ...still, shade: false })], [[start, x, 194], ...places.map(([after, ...place]) => [start + after, ...place])], { step: 0.42, hop: 2.4, held: [places.at(-1)[1] - x, places.at(-1)[2] - 194] });
  const flees = (x, y, i) => walking(CLIMBS, [together([put("soldier_standing", x, y, 74, still)], { pace: "linear", around: [x, y], at: timeline(CLIMBS)(fromTo(0, CLIMBS, 120), (t) => (t < shakes || t > shakes + 1.8 ? [0, 0] : [1.6 * Math.sin(t * 24 + i), 0, 1, 1, 5 * Math.sin(t * 15 + i)])) })], [[shakes + 1.4 + i * 0.25, x, y], [shakes + 4 + i * 0.2, 420 + i * 16, y]], { step: 0.3, hop: 3, held: [90, 0] });
  return [together([
    backdrop("desert_road_dawn"), paint(CLIFF),
    flees(326, 91, 0), flees(290, 88, 1),
    climb("youth_rust", 48, 76, 1.4, [[1.6, 160, 192], [2.8, 188, 162], [4, 206, 136], [5.4, 212, 132]]),
    climb("young_man_standing_blue", 104, 88, 0.4, [[1.4, 170, 188], [2.7, 194, 160], [4, 212, 134], [5.3, 230, 106], [6.4, 250, 86]]),
    puff(CLIMBS, [[196, 164, 4], [214, 138, 4], [232, 110, 4]], [214, 138], [-10, 14], 1.6, 3.2, 1.8),
    puff(CLIMBS, [[270, 86, 5], [300, 88, 7], [336, 90, 6]], [300, 88], [0, -9], 2, shakes, 2),
    puff(CLIMBS, [[196, 200, 6], [250, 202, 8], [320, 202, 7]], [260, 202], [-6, -8], 1.8, shakes + 0.2, 2),
  ], shaking(CLIMBS, shakes, 4))];
};

/* ---------- David gets away (19:12-13) ---------- */
export const ESCAPES = 12;
export const downFromTheWindow = () => {
  const [x, top] = [236, 30]; // the window: its middle and the top of its opening
  const [start, down] = [1.6, 7.4];
  const sill = top + 46;
  const drop = (t) => (t <= start ? -86 : t >= down ? 0 : -86 * (1 - (t - start) / (down - start)));
  const rope = (length) => `<path d="M${x} ${sill - 4 - length} V ${sill + 34}" stroke="#7a5a34" stroke-width="3.4" stroke-linecap="round"/><path d="M${x} ${sill - 4 - length} V ${sill + 34}" stroke="#d8b680" stroke-width="2" stroke-dasharray="3 2.4"/>`;
  return [backdrop("hills_night"), paint(starlight(24, 60), { loop: "glow" }),
    paint(cityWall(262, 200, 220, 190, false)), paint(shadow(0.34)),
    paint(`<path d="M${x - 24} ${sill} V ${top + 14} Q ${x - 24} ${top - 6} ${x} ${top - 6} T ${x + 24} ${top + 14} V ${sill} Z" fill="#e8b45e" ${EDGE}/>`), paint(shine(x, top + 20, 54, "#ffd98a", 0.5), { loop: "glow" }),
    together([put("young_woman_worried_rust", x, sill + 52, 100, { ...still, shade: false })], { within: [[x - 23, top - 4], [x + 23, top - 4], [x + 23, sill], [x - 23, sill]] }),
    paint(`<path d="M${x - 30} ${sill} h60 v7 h-60 Z" fill="#c9a263" ${EDGE}/>`),
    // The rope runs out over the sill as he goes down, and he swings a little.
    together([
      together([paint(rope(110)), put("david_nervous", x, 194, 84, { ...still, shade: false })], { pace: "linear", around: [x, sill], held: [0, 0], at: timeline(ESCAPES)([0, ...fromTo(start, down, 40), ESCAPES], (t) => [0, drop(t), 1, 1, t > start && t < down ? 2 * Math.sin(t * 3.1) : 0]) }),
    ], { within: [[150, sill + 1], [350, sill + 1], [350, 200], [150, 200]] }),
    puff(ESCAPES, [[x - 12, 194, 4], [x + 12, 194, 4]], [x, 194], [0, -5], 1.7, down, 1.3),
  ];
};
// The statue in David's bed, with goat hair on its head and a cover over it.
export const STATUE_IN_BED = `<g ${EDGE}><path d="M44 186 v12 M164 186 v12" stroke="#5a371f" stroke-width="7"/><path d="M34 172 h140 v14 h-140 Z" fill="#9a6a3c"/><path d="M36 162 q 0 -7 8 -7 h122 q 8 0 8 7 v10 h-138 Z" fill="#e9d9b8"/><path d="M42 156 q -2 -13 14 -13 h12 q 9 3 7 14 Z" fill="#f6ecd4"/><path d="M52 148 C 48 134, 60 126, 71 129 C 83 131, 86 142, 82 152 C 74 158, 58 158, 52 148 Z" fill="#b9b1a2"/><path d="M50 150 C 43 138, 49 124, 62 124 C 70 119, 84 125, 83 134 C 76 131, 72 136, 66 134 C 62 139, 56 138, 55 144 Z" fill="#4a3322"/><path d="M80 158 C 82 140, 100 138, 120 141 C 144 141, 172 146, 176 160 V 178 C 150 184, 104 184, 78 176 Z" fill="#8a4a3c"/><path d="M80 164 C 108 172, 146 170, 176 166" fill="none" stroke="#d9a05a" stroke-width="3"/></g>`;

/* ---------- The arrow (20:18-37) ---------- */
const BOW = (x, y) => `<path d="M${x} ${y - 34} C ${x + 17} ${y - 18}, ${x + 17} ${y + 18}, ${x} ${y + 34}" fill="none" stroke="#5a371f" stroke-width="4.4" stroke-linecap="round"/><path d="M${x} ${y - 34} C ${x + 17} ${y - 18}, ${x + 17} ${y + 18}, ${x} ${y + 34}" fill="none" stroke="#a8703c" stroke-width="2.4" stroke-linecap="round"/><path d="M${x} ${y - 34} V ${y + 34}" stroke="#f3e6c8" stroke-width="1"/>`;
const ARROW = `<path d="M-17 0 H 15" stroke="#6f4424" stroke-width="2.2" stroke-linecap="round"/><path d="M13 -3.4 L 22 0 L 13 3.4 Z" fill="#8d8a86" stroke="#4a4038" stroke-width="1"/><path d="M-18 0 l -6 -4 h 7 l 5 4 l -5 4 h -7 Z" fill="#f2ead8" stroke="#6f4424" stroke-width=".9"/>`;
const hiding = (mood, options = {}) => [put(mood, 318, 184, 92, { ...LEFT, ...options }), put("stones", 292, 196, 116, still)];
export const secretPlan = () => [backdrop("green_pasture"), ...hiding("david_ready"), someone("young_man_standing_blue", 106, { size: 116, talks: true })];
export const SHOOTS = 12;
export const arrowSign = () => {
  const [shoots, lands] = [2.4, 3.7];
  const [from, to] = [[92, 138], [214, 190]];
  const flight = (t) => {
    const s = Math.min(1, Math.max(0, (t - shoots) / (lands - shoots)));
    const slope = Math.atan2(to[1] - from[1] - 74 * (1 - 2 * s), to[0] - from[0]);
    return [from[0] + (to[0] - from[0]) * s, from[1] + (to[1] - from[1]) * s - 74 * s * (1 - s), 1, 1, (slope * 180) / Math.PI];
  };
  return [backdrop("green_pasture"),
    ...hiding("david_ready_sad", still),
    together([someone("young_man_standing_blue", 62, { size: 116, loop: "" }), paint(BOW(84, 138))], { pace: "linear", around: [62, 194], held: [0, 0], at: timeline(SHOOTS)([0, 0.8, shoots - 0.2, shoots, shoots + 0.5, 5, 5.4, 5.8, 6.2, SHOOTS], (t) => [0, 0, 1, 1, t === shoots - 0.2 ? -5 : t === shoots ? 2 : t === 5.4 || t === 6.2 ? 3 : 0]) }),
    paint(ARROW, { pace: "linear", around: [0, 0], held: flight(lands), at: timeline(SHOOTS)([0, shoots, shoots + MOMENT, ...fromTo(shoots, lands, 16).slice(1), SHOOTS], (t) => (t <= shoots ? [...from, 0, 1, 0] : flight(t))) }),
    puff(SHOOTS, [[222, 196, 3], [232, 197, 3]], [226, 196], [3, -4], 1.5, lands, 1),
    walking(SHOOTS, [put("boy_standing", 140, 198, 82, still)], [[lands + 1.6, 140, 198], [lands + 3.4, 186, 198]], { step: 0.36, hop: 3, held: [46, 0] }),
  ];
};

// Goliath's sword, wrapped in a cloth, on a low table (21:9); (x, y) is the middle of the table's foot.
export const wrappedSword = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="46" ry="4" fill="#3a2414" opacity=".25"/><path d="M-36 -20 v20 M36 -20 v20" stroke="#5a371f" stroke-width="6"/><path d="M-46 -26 h92 v8 h-92 Z" fill="#a86d3c" ${EDGE}/><g transform="translate(0 -31) rotate(-3)"><path d="M-14 -4 H 56 L 66 0 L 56 4 H -14 Z" fill="#d5dade" ${EDGE}/><path d="M-10 0 H 58" stroke="#8b949b" stroke-width="1.2"/><path d="M-19 -11 h6 v22 h-6 Z" fill="#c79a3e" ${EDGE}/><path d="M-40 -3.5 h22 v7 h-22 Z" fill="#6b4226" ${EDGE}/><circle cx="-43" cy="0" r="5" fill="#c79a3e" ${EDGE}/><path d="M-6 -7 C 6 -11, 26 -9, 38 -7 C 40 -2, 39 4, 37 8 C 24 11, 8 10, -5 8 C -8 3, -8 -3, -6 -7 Z" fill="#8f9bb0" ${EDGE}/><path d="M4 -9 C 8 -3, 8 3, 5 10 M17 -9 C 21 -3, 21 4, 18 10 M29 -8 C 33 -2, 32 4, 29 9" fill="none" stroke="#5b6780" stroke-width="1.2"/></g></g>`;

/* ---------- The corner of Saul's robe (24:4) ---------- */
export const CUTS = 11;
export const cutsTheRobe = () => {
  const reaches = 3.6;
  return [backdrop("lions_den"), paint(shadow(0.24)),
    someone("man_blue", 54, { size: 96, y: 188, talks: true, start: 1 }),
    put("saul_talking", 274, 190, 116, { loop: "breathe" }),
    // He steps up softly behind the king, bends down, and steps back with the piece in his hand.
    walking(CUTS, [together([put("david_ready", 130, 196, 100, still), paint(cloth(146, 156, "#8e2f35", 0.8), seen(CUTS, reaches + 0.6, CUTS, 1))], { pace: "linear", around: [130, 196], held: [0, 0], at: timeline(CUTS)([0, reaches - 0.6, reaches, reaches + 0.8, reaches + 1.4, CUTS], (t) => [0, 0, 1, 1, t >= reaches && t <= reaches + 0.8 ? 22 : 0]) })],
      [[0.6, 130, 196], [reaches - 0.7, 212, 196], [reaches + 1.8, 212, 196], [reaches + 4, 142, 196]], { step: 0.7, hop: 1, held: [12, 0] }),
  ];
};
