// Rahab's house in the city wall (Joshua 2:15-21): the men go down a rope from her window at night, and
// later a red cord hangs there.
import { backdrop, paint, put, someone } from "./picture-book.js";
import { fromTo, timeline } from "./real-motion.js";
import { WALL_X, wallWindow } from "./paul-meets-jesus.js";

const still = { loop: "" };
const DOWN = 14;
const [HIGH, LOW] = [150, 192];
const HE = WALL_X - 15; // both his hands are around the rope
const rope = (color, wide) => `<path d="M${WALL_X} 62 C ${WALL_X - 3} 100, ${WALL_X + 3} 140, ${WALL_X} 184" fill="none" stroke="${color}" stroke-width="${wide}" stroke-linecap="round"/>`;

// Hand under hand, with a short rest at each grip.
const climbs = (name) => put(name, HE, HIGH, 92, { ...still, shade: false, pace: "linear", held: [0, LOW - HIGH], at: timeline(DOWN)([0, ...fromTo(0.8, 9, 30), DOWN], (t) => {
  const s = Math.max(0, Math.min(1, (t - 0.8) / 8.2));
  return [0, (LOW - HIGH) * (s - Math.sin(s * 5 * 2 * Math.PI) / (5 * 2 * Math.PI))];
}) });

export const downTheRope = () => ({
  seconds: DOWN,
  parts: [
    backdrop("city_wall_night"),
    // The first man is down already and keeps watch while the second comes down.
    someone("man_green", 262, { size: 104, flip: true }),
    climbs("spy_blue_climbs"),
    paint(rope("#5a3a1c", 4.4) + rope("#d3a566", 2.6)),
    climbs("hands_gripping"),
    ...wallWindow(put("rahab_worried", WALL_X, 98, 84, { loop: "breathe", shade: false })),
  ],
});

const CORD = "M170 62 C 166 74, 174 82, 169 94 C 166 102, 172 106, 170 112";
const cord = `<path d="${CORD}" fill="none" stroke="#5e1712" stroke-width="5" stroke-linecap="round"/><path d="${CORD}" fill="none" stroke="#c5342b" stroke-width="3.2" stroke-linecap="round"/><path d="M170 63 C 158 55, 158 70, 170 64 C 182 55, 182 70, 170 64 Z" fill="#c5342b" stroke="#5e1712" stroke-width="1.2" stroke-linejoin="round"/>`;
export const redCord = () => ({
  seconds: 10,
  parts: [backdrop("home_room"), paint(cord, { loop: "sway" }), someone("rahab_standing", 112, { size: 122 }), someone("old_woman_standing", 256, { size: 108, flip: true })],
});
