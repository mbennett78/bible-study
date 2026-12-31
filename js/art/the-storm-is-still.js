// Jesus sleeps in the boat in a great storm, and tells the wind and the sea to be still (Mark 4:35-41).
import { backdrop, paint, together } from "./picture-book.js";
import { ease, foam, splash, timeline } from "./real-motion.js";
import { crowd, rain, shine, waves } from "./scenery.js";
import { GUSTS, boatOf, near, wind } from "./walks-on-the-water.js";

const LEFT = { flip: true };
const BOAT = [176, 142, 1.12];
export const STORM = 12;

// Waves break over the side of the boat each time it dips (4:37).
const breaking = (seconds, times) => [72, 278].flatMap((x, side) => {
  const mine = times.filter((_, i) => i % 2 === side);
  return mine.length ? [...splash(seconds, [x, 164], mine, { high: 40, wide: 32, drops: 9 }), foam(seconds, [x, 168], mine, 26)] : [];
});
const stormAt = (people) => [
  backdrop("storm_sea"), paint(rain, { loop: "rain" }), ...wind(STORM, GUSTS),
  boatOf(STORM, ...BOAT, people, () => 1), ...breaking(STORM, [1.4, 3.5, 5.6, 7.7, 9.8]), near(STORM, () => 1.2, 164),
];

// "But Jesus was in the stern, sleeping on the cushion." (4:38)
export const heSleeps = () => stormAt([["john_apostle_sorrow", 92, 164, 92], ["peter_open_sad", 152, 164, 98], ["jesus", 242, 176, 104, { ...LEFT, asleep: true }]]);
export const theyWakeHim = () => stormAt([["john_apostle_sorrow", 84, 164, 92], ["peter_open_sad", 146, 164, 100], ["jesus_adult_solemn", 236, 166, 106, LEFT]]);

// "And the wind died down, and it was perfectly calm." (4:39)
export const CALMS = 12;
export const allIsCalm = () => {
  const [from, to] = [1.5, 5.5];
  const wild = (t) => 0.95 - 0.82 * ease((t - from) / (to - from));
  const goes = (parts) => together(parts, { held: [0, 0, 0], at: timeline(CALMS)([0, from, to, CALMS], (t) => [0, 0, t <= from ? 1 : 0]) });
  return [
    backdrop("calm_lake"), paint(shine(180, 70, 130, "#fff3c4", 0.5), { loop: "glow" }), goes([backdrop("storm_sea")]), goes([paint(rain, { loop: "rain" })]), ...wind(CALMS, GUSTS.slice(0, 2)),
    boatOf(CALMS, ...BOAT, [["john_apostle", 92, 164, 92], ["jesus", 170, 166, 110], ["peter_open", 244, 164, 98, LEFT]], wild),
    paint(waves("lake_waves", 168), { loop: "drift", wait: 8 }), goes([near(CALMS, wild, 164)]),
  ];
};
const quiet = (people) => [backdrop("calm_lake"), boatOf(STORM, ...BOAT, people, () => 0.12), paint(waves("lake_waves", 168), { loop: "drift", wait: 8 })];
// "Who is this, that even the wind and the sea obey Him?" (4:41)
export const whoIsThis = () => quiet([["peter_open", 92, 164, 98], ["john_apostle", 150, 164, 92, LEFT], ["jesus", 244, 166, 106, LEFT]]);
// He teaches the people on the shore from the boat (4:1).
export const teachesFromTheBoat = () => {
  const [lake, ...rest] = quiet([["jesus_sitting_talking", 180, 168, 110]]);
  return [lake, paint(crowd(88, 83, 176, "calm") + crowd(272, 83, 176, "calm")), ...rest];
};
