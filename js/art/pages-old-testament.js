// The kids' picture books for the Old Testament. Tools: js/art/picture-book.js and scenery.js.
// Each page follows its passage, in order. God is never drawn as a person.
import { paint, pictureBook, put } from "./picture-book.js";
import { beam, cave, hills, room, sky } from "./scenery.js";

// Daniel prays at his window three times a day (6:10). He is put in the lions' den, and God keeps
// the lions' mouths shut (6:16, 22). At first light the king runs to the den and finds him safe (6:19-23).
const lions = () =>
  pictureBook("den", "Daniel kneels to pray by his open window. In the den at night, the lions rest quietly beside him in a warm light. In the morning the king hurries over, and Daniel is safe.", [
    { seconds: 9, parts: [
      paint(room(undefined, undefined, [256, 78])),
      put("oil_lamp", 60, 172, 40, { loop: "twinkle" }),
      put("daniel", 176, 188, 118, { loop: "breathe" }),
      put("scroll_open", 316, 184, 44),
    ] },
    { seconds: 14, parts: [
      paint(cave("#8c9cc4")),
      paint(beam(180, 170), { loop: "twinkle" }),
      put("lion", 62, 168, 84, { loop: "breathe", wait: 2 }),
      put("lion", 300, 166, 80, { flip: true, loop: "breathe", wait: 4.4 }),
      put("daniel", 180, 184, 108, { loop: "breathe", wait: 1 }),
      put("lion", 112, 197, 72, { loop: "breathe", wait: 5.6, at: { "0-10": [-46], "45-100": [0] } }),
      put("lion", 250, 198, 70, { flip: true, loop: "breathe", wait: 3.1 }),
    ] },
    { seconds: 12, parts: [
      paint(sky("dawn") + hills(112)),
      put("sun", 60, 100, 74, { shade: false, loop: "twinkle", at: { "0": [0, 40], "60-100": [0, 0] } }),
      put("olive_tree", 330, 160, 96, { loop: "sway" }),
      put("stones", 258, 178, 60),
      put("daniel", 206, 186, 110, { loop: "breathe", wait: 1 }),
      put("solomon", 116, 188, 116, { loop: "walk", at: { "0": [-150], "45-100": [0] } }),
    ] },
  ]);

export const OLD_TESTAMENT_PAGES = {
  lions: { caption: "God keeps Daniel safe with the lions", draw: lions },
};
