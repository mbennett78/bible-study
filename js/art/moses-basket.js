// Baby Moses in his basket (Exodus 2:3-6): it rocks on the river, with rings spreading in the water.
import { backdrop, paint, put, someone, together } from "./picture-book.js";
import { fromTo, timeline } from "./real-motion.js";
import { shaded, tear } from "./scenery.js";

export const RIVER_SECONDS = 12;
const air = { shade: false };
const move = timeline(RIVER_SECONDS);
const TURN = (2 * Math.PI) / RIVER_SECONDS;

// Rings in the water around (x, y), one after another.
const rings = (x, y, wide) =>
  [0, 4, 8].map((starts) =>
    paint(`<ellipse cx="${x}" cy="${y}" rx="${wide}" ry="${wide * 0.2}" fill="none" stroke="#eaf6fb" stroke-width="1.6"/>`, {
      pace: "linear",
      around: [x, y],
      held: [0, 0, 0.5, 1],
      at: move(fromTo(0, RIVER_SECONDS, 48), (t) => {
        const s = ((t - starts + RIVER_SECONDS) % RIVER_SECONDS) / 4;
        return s < 1 ? [0, 0, 0.75 * Math.sin(Math.PI * s), 0.6 + 0.9 * s] : [0, 0, 0, 0.6];
      }),
    }),
  );

// The basket at (x, y), rocking. cries: the baby wakes and
// the basket shakes a little.
export const floating = (x, y, size, { cries = false } = {}) => [
  ...rings(x, y - size * 0.06, size * 0.5),
  together(
    [put("baby_moses_in_reed_basket", x, y, size, air), ...(cries ? [paint(tear(x - size * 0.16, y - size * 0.62, 1.5)), paint(tear(x + size * 0.01, y - size * 0.6, 1.5))] : [])],
    {
      pace: "linear",
      around: [x, y],
      held: [0, 0],
      at: move(fromTo(0, RIVER_SECONDS, 96), (t) => {
        const cry = cries ? 1.1 * Math.sin(t * TURN * 16) * Math.max(0, Math.sin(t * TURN * 2)) : 0;
        return [0, 1.8 * Math.sin(t * TURN * 3), 1, 1, 2.6 * Math.sin(t * TURN * 3 + 1) + cry];
      }),
    },
  ),
];

const reeds = (...places) => places.map(([x, y, size], i) => put("papyrus_reeds", x, y, size, { ...air, loop: "sway", wait: i * 1.7 }));

export const amongTheReeds = () => [
  backdrop("nile_bank"), ...reeds([170, 132, 60]), ...floating(216, 132, 66), ...reeds([262, 136, 58]),
  someone("young_woman_crying_plum", 92, { mood: "cry", size: 110 }),
];
export const sisterWatches = () => [
  backdrop("nile_shore"), ...reeds([110, 116, 60]), ...floating(164, 114, 66), ...reeds([218, 122, 62]),
  someone("girl_scared", 296, { size: 92, flip: true }), ...reeds([264, 194, 74], [330, 196, 86]),
];
export const princessSees = () => [
  backdrop("nile_shore"), put("palm_tree", 342, 158, 124, { loop: "sway" }), ...reeds([30, 116, 58]), ...floating(112, 113, 58), ...reeds([172, 120, 54]),
  someone("pharaohs_daughter", 232, { flip: true, size: 124 }), someone("servant_female_basket", 304, { flip: true, size: 108 }),
];
export const heIsCrying = () => [
  backdrop("nile_shore"), put("palm_tree", 334, 158, 124, { loop: "sway" }), ...reeds([92, 116, 62]), ...floating(148, 116, 76, { cries: true }), ...reeds([204, 118, 56]),
  someone("pharaohs_daughter_surprised", 254, { flip: true, size: 130 }), ...reeds([36, 194, 84]),
];

// Cut reeds in a bundle on the floor, ready to weave.
const cutReeds = [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${286 + (i % 2) * 5} ${196 - i * 3} L${344 - (i % 3) * 4} ${193 - i * 3.4}" stroke="#4f5a26" stroke-width="5.4" stroke-linecap="round"/><path d="M${286 + (i % 2) * 5} ${196 - i * 3} L${344 - (i % 3) * 4} ${193 - i * 3.4}" stroke="${i % 2 ? "#a3ad57" : "#8a9a45"}" stroke-width="3.4" stroke-linecap="round"/>`).join("") + `<path d="M313 178 L316 197" stroke="#6d4722" stroke-width="3" stroke-linecap="round"/>`;

// A basket of reeds, open and empty, with a pot of tar beside it (2:3).
const basket = shaded(["#d9a95f", "#b27d3c", "#8a5a28"], (reed) =>
  `<path d="M122 158 C 124 190, 134 198, 180 198 C 226 198, 236 190, 238 158 Z" fill="${reed}" stroke="#5b3a1a" stroke-width="2.2"/><ellipse cx="180" cy="158" rx="58" ry="11" fill="#6d4722" stroke="#5b3a1a" stroke-width="2.2"/>` +
  [170, 180, 190].map((y, i) => `<path d="M${125 + i * 3} ${y} Q 180 ${y + 10}, ${235 - i * 3} ${y}" fill="none" stroke="#7a4f24" stroke-width="1.4"/>`).join("") +
  Array.from({ length: 11 }, (_, i) => `<path d="M${130 + i * 10} ${166 + (i > 0 && i < 10 ? 2 : 0)} l ${(5 - i) * 1.1} ${[4, 20, 25, 27, 28, 28, 28, 27, 25, 20, 4][i]}" stroke="#7a4f24" stroke-width="1.2"/>`).join("") +
  `<path d="M268 176 C 262 196, 304 196, 298 176 Z" fill="#7c4a2c" stroke="#4b2a15" stroke-width="2"/><ellipse cx="283" cy="176" rx="15" ry="4.4" fill="#211812" stroke="#4b2a15" stroke-width="2"/>`);
export const makingTheBasket = () => [backdrop("home_room"), someone("young_woman_worried_plum", 70, { size: 116 }), together([paint(basket)], { around: [190, 198], held: [0, 0, 1, 0.66], at: { "0-100": [0, 0, 1, 0.66] } }), paint(cutReeds)];
