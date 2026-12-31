// Abraham and Isaac go up the mountain (Genesis 22). Isaac carries the wood himself, the angel calls out in
// time, and God gives a ram in his place. Written like the pages in pages-short-stories.js.
import { pagesOf } from "./pages-short-stories.js";
import { starlight } from "./scenery.js";

const LEFT = { flip: true };
const MOUNTAIN = ["mount_sinai", 262, 96, { y: 112, loop: "", shade: false }];

export const upTheMountain = () => pagesOf([
  [1, "God tests Abraham. He asks him to give Isaac, the son he loves, as an offering on a mountain far away. Abraham gets up early and goes.", "hills_dusk",
    [["tent", 84, 124, { y: 178, loop: "" }], ["samaritan_donkey_with_pack", 206, 112, { goes: 1, start: 4 }], ["isaac_boy", 266, 86, { goes: 1, start: 4 }], ["abraham_walks", 320, 116, { goes: 1, start: 4 }]]],
  [4, "On the third day, Abraham sees the place far away. “Stay here with the donkey,” he tells his servants. “The boy and I will go over there to worship, and then we will return to you.”", "desert_hills",
    [MOUNTAIN, ["man_blue", 42, 104, { comes: -1 }], ["samaritan_donkey_with_pack", 108, 110, { comes: -1 }], ["youth_rust", 166, 94, { comes: -1 }], ["isaac_boy", 220, 86, { comes: -1 }], ["abraham", 288, 116, { comes: -1 }]]],
  [6, "Isaac carries the wood. He asks his father where the lamb is, and Abraham says God will provide it.", "desert_hills",
    [["isaac_carries_wood", 128, 92, { comes: -1 }], ["abraham_walks", 224, 118, { comes: -1 }]]],
  [9, "Abraham builds an altar and lays the wood on it.", "mountain_top",
    [["isaac_boy", 68, 88], ["altar_with_wood", 238, 128, { loop: "" }], ["abraham", 152, 118, { bows: true }]]],
  [11, "Just then the angel of the LORD calls to Abraham and tells him not to hurt the boy. Abraham stops. Isaac is safe!", "mountain_top",
    [["angel", 292, 88, { y: 92, shade: false, flip: true }], ["altar_with_wood", 236, 118, { loop: "" }], ["abraham_hugs_isaac", 122, 122]], { light: 290 }],
  [13, "God has provided a ram, caught in the bushes. Abraham names that place The LORD Will Provide.", "mountain_top",
    [["ram_in_bush", 286, 112, { shakes: true, start: 1 }], ["isaac_boy", 90, 88], ["abraham_amazed", 164, 118]]],
  [15, "The angel calls to Abraham again. God will bless him. His family will be as many as the stars in the sky and the sand by the sea.", "mountain_top",
    [["abraham_amazed", 150, 118], ["isaac_boy", 218, 86, LEFT]], { dark: 0.6, behind: starlight(34, 80) }],
  [18, "“And through your offspring all nations of the earth will be blessed, because you have obeyed My voice,” God says.", "mountain_top", [["abraham_praying", 180, 110]], { light: 180 }],
  [19, "Abraham goes back to his servants, and they set out for home together.", "wilderness_desert_road",
    [["man_blue", 40, 104, { goes: 1 }], ["youth_rust", 92, 92, { goes: 1 }], ["samaritan_donkey_with_pack", 152, 112, { goes: 1 }], ["isaac_boy", 214, 86, { goes: 1 }], ["abraham_walks", 282, 116, { goes: 1 }]]],
]);
