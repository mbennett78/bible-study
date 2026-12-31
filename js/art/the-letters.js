// Walking and running in the letters of the New Testament, along a road that passes by.
import { DESERT_ROAD, GREEN_ROAD, downTheRoad } from "./on-the-road.js";

const WALK = 12;
// The letters: "I press on toward the goal" (Philippians 3:14), "let us walk in step with the Spirit"
// (Galatians 5:25), Timothy in training (1 Timothy 4:8), "the race set out for us" (Hebrews 12:1), Abraham
// setting out (Hebrews 11:8), and Onesimus going home with the letter (Philemon 12).
const goes = (road, who, move) => ({ seconds: WALK, parts: downTheRoad(WALK, road, who, move) });
const RUNNING = { step: 0.34, hop: 5 };
export const pressOn = goes(DESERT_ROAD, [["paul", 170, 114]], RUNNING);
export const inStep = goes(GREEN_ROAD, [["old_man_joyful", 62, 104, 188], ["young_woman_joyful_gold", 128, 104], ["girl_joyful", 192, 84, 190], ["man_green", 254, 110]]);
export const inTraining = goes(DESERT_ROAD, [["timothy", 170, 112]], RUNNING);
export const theRace = goes(GREEN_ROAD, [["boy_standing", 72, 86, 190], ["young_woman_joyful_gold", 136, 104], ["jesus", 256, 120]], { step: 0.42, hop: 4 });
export const abrahamGoes = goes(DESERT_ROAD, [["camel", 62, 104], ["sarah_older_neutral", 152, 106], ["abraham", 226, 114]]);
export const onesimusGoes = goes(DESERT_ROAD, [["young_man_standing", 170, 112]]);
