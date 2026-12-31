// Moments from 1 Chronicles that need more than people coming and going.
import { backdrop, paint, someone, put } from "./picture-book.js";
import { splash, timeline } from "./real-motion.js";

const POURS = 11;
const TIPS = 2; // the second David tips the jar
const LAST = 7.6;
const pouring = (t) => t > TIPS + 0.8 && t < LAST;
const steps = [0, TIPS, TIPS + 0.9, LAST, LAST + 0.3, POURS];
// David pours the water out on the ground as a gift to the LORD (1 Chronicles 11:18).
export const pouredOut = {
  seconds: POURS,
  parts: [
    backdrop("wilderness_desert_road"),
    paint(`<ellipse cx="203" cy="190" rx="42" ry="7" fill="#8a6237" opacity=".6"/>`, { around: [203, 190], held: [0, 0, 1], at: timeline(POURS)(steps, (t) => [0, 0, t > TIPS + 0.9 ? 1 : 0, t < LAST ? 0.3 : 1]) }),
    someone("david_king_standing", 148, { size: 120 }),
    paint(`<path d="M181 135 C 194 135, 203 146, 204 190 H 194 C 195 160, 190 147, 179 143 Z" fill="#a9d8ea" opacity=".9" stroke="#5a9fba" stroke-width="1"/>`, { held: [0, 0, 1], at: timeline(POURS)(steps, (t) => [0, 0, pouring(t) ? 1 : 0]) }),
    ...splash(POURS, [199, 189], TIPS + 1.1, { high: 12, wide: 26, drops: 6 }),
    ...splash(POURS, [199, 189], TIPS + 3.4, { high: 12, wide: 26, drops: 6 }),
    put("water_pitcher", 164, 154, 40, { loop: "", shade: false, around: [162, 138], held: [0, 0, 1, 1, 75], at: timeline(POURS)([0, TIPS, TIPS + 0.9, POURS], (t) => [0, 0, 1, 1, t > TIPS + 0.5 ? 75 : 0]) }),
  ],
};
