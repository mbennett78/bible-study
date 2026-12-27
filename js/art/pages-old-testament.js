// The kids' picture books for the Old Testament. Tools: js/art/picture-book.js and scenery.js.
// Each page follows its passage, in order. God is never drawn as a person.
import { paint, pictureBook, put } from "./picture-book.js";
import { beam, cave, hills, room, sky } from "./scenery.js";

// Daniel prays at his window three times a day (6:10). He is put in the lions' den (6:16). The lions
// are fierce, and creep toward him; then God shuts their mouths, and they come no closer (6:22). At
// first light the king runs to the den, and Daniel is safe (6:19-23).
const creep = (dx, dy) => ({ "0-8": [0, 0], "44": [dx, dy], "56-100": [dx * 0.55, dy * 0.55] });
const lions = () =>
  pictureBook("den", "Daniel prays by his open window. In the dark den, fierce lions creep toward him, and he prays with a worried face. A light shines down, and the lions stop and come no closer. In the morning the king hurries over, and Daniel is safe.", [
    { seconds: 8, parts: [
      paint(room(undefined, undefined, [256, 78])),
      put("oil_lamp", 60, 172, 40, { loop: "twinkle" }),
      put("daniel", 176, 188, 118, { loop: "breathe" }),
      put("scroll_open", 316, 184, 44),
    ] },
    { seconds: 20, parts: [
      paint(cave("#53618c")),
      paint(`<rect width="360" height="200" fill="#1c1a33" opacity=".45"/>`, { at: { "0-46": [0, 0, 1], "60-100": [0, 0, 0.25] } }),
      put("lion_fierce", 96, 150, 78, { loop: "breathe", wait: 2, at: creep(12, 2) }),
      put("lion_fierce", 266, 149, 76, { flip: true, loop: "breathe", wait: 4.4, at: creep(-12, 2) }),
      paint(beam(180, 170), { at: { "0-46": [0, 0, 0], "60-100": [0, 0, 1] } }),
      put("daniel_worried", 180, 178, 104, { loop: "breathe", wait: 1 }),
      put("lion_fierce", 50, 199, 100, { loop: "breathe", wait: 5.6, at: creep(30, 0) }),
      put("lion_fierce", 312, 199, 98, { flip: true, loop: "breathe", wait: 3.1, at: creep(-28, 0) }),
    ] },
    { seconds: 12, parts: [
      paint(sky("dawn") + hills(112)),
      put("sun", 60, 100, 74, { shade: false, loop: "twinkle", at: { "0": [0, 40], "60-100": [0, 0] } }),
      put("olive_tree", 330, 160, 96, { loop: "sway" }),
      put("stones", 258, 178, 60),
      put("daniel", 206, 186, 110, { loop: "breathe", wait: 1 }),
      put("solomon", 116, 188, 116, { loop: "walk", at: { "0": [-150], "45-100": [0] } }),
    ] },
  ], 1);

export const OLD_TESTAMENT_PAGES = {
  lions: { caption: "God keeps Daniel safe from the lions", draw: lions },
};
