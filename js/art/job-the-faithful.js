// Job loses everything, and he still trusts God (Job 1-2, 38 and 42). Written like the other pages in
// pages-full-stories.js: chapter: [its name, its pages].
import { feast, seated } from "./pages-short-stories.js";
import { herds } from "./scenery.js";

const LEFT = { flip: true };
const ASHES = `<path d="M8 203 C 12 190, 32 192, 42 183 C 60 188, 76 176, 98 181 C 120 174, 136 184, 152 184 C 170 188, 188 192, 192 203 Z" fill="#a39a93" stroke="#6d625b" stroke-width="1.4" stroke-linejoin="round"/><path d="M32 195 q 6 -3 12 0 M54 190 q 7 -3 13 0 M134 191 q 6 -3 12 0 M160 196 q 6 -3 11 0" fill="none" stroke="#d3ccc6" stroke-width="1.6" stroke-linecap="round"/>`;
const HERD = [["camel", 156, 98, { y: 184 }], ["ox", 244, 88, { y: 186 }], ["donkey", 322, 78, { y: 188, flip: true }], ["lamb", 112, 48, { y: 198 }]];

export const JOB = {
  "JOB.1": ["Job loses everything", [
    [1, "Job is a good man. He honors God and stays away from evil.", "hills_dusk", [["job_prays", 180, 116, { bows: true }]], { light: 180 }],
    [2, "He has seven sons and three daughters, and many sheep, camels, oxen and donkeys.", "green_pasture", [["job_open_arms", 58, 116, { talks: true }], ...HERD], { behind: herds() }],
    [6, "Satan says that Job only honors God because God gives him good things. God lets Job be tested.", "desert_night", [["job_wonders", 180, 118]], { hush: true }],
    [13, "One sad day, men come running with bad news. Robbers have taken Job’s animals, and many of his servants are dead.", "wilderness_desert_road",
      [["job_wonders", 104, 118], ["man_blue_sad", 226, 108, { ...LEFT, comes: 1 }], ["youth_rust_sad", 296, 94, { ...LEFT, comes: 1 }]]],
    [18, "Another man says that a strong wind blew down the house, and all Job’s children have died.", "desert_dusk",
      [["job_weeps", 118, 118, { shakes: true, start: 3 }], ["man_green_sad", 240, 110, { ...LEFT, comes: 1 }]]],
    [20, "Job is very, very sad. But he bows down and worships God. “Blessed be the name of the LORD,” he says.", "hills_dusk", [["job_prays", 180, 112, { bows: true }]], { light: 180 }],
  ]],
  "JOB.2": ["Three friends come to sit with Job in his sadness", [
    [7, "Then Job gets very sick, with sores that hurt from his head to his feet. He sits down in the ashes.", "desert_dusk", [["job_sits_ill", 100, 112]], { behind: ASHES, hush: true }],
    [9, "His wife is upset, and she tells him to give up on God. But Job does not say anything wrong about God.", "desert_dusk",
      [["job_sits_ill", 100, 112], ["old_woman_grieving", 242, 112, { ...LEFT, talks: true }]], { behind: ASHES }],
    [11, "Job’s three friends hear about his trouble. They come from far away to comfort him.", "desert_dusk",
      [["job_sits_ill", 100, 112], ["job_friend_blue_sad", 212, 110, { ...LEFT, comes: 1 }], ["job_friend_brown_sad", 268, 110, { ...LEFT, comes: 1 }], ["job_friend_gray_sad", 322, 110, { ...LEFT, comes: 1 }]], { behind: ASHES }],
    [13, "They sit on the ground with him for seven days and seven nights. Nobody says a word, because they can see how much he hurts.", "desert_night",
      [["job_sits_ill", 100, 112], ["job_friend_blue", 206, 104, LEFT], ["job_friend_brown", 266, 104, LEFT], ["job_friend_gray", 324, 104, LEFT]], { behind: ASHES, hush: true }],
  ]],
  "JOB.42": ["God blesses Job again", [
    [1, "Job tells God that He can do all things. He is sorry that he talked about things too wonderful for him to know.", "hills_dusk", [["job_looks_up", 180, 116]], { light: 180 }],
    [10, "Job prays for his friends. Then God gives him back twice as much as he had before.", "hills_dusk",
      [["job_prays", 78, 112, { bows: true }], ["job_friend_blue", 200, 104, LEFT], ["job_friend_brown", 262, 104, LEFT], ["job_friend_gray", 322, 104, LEFT]], { light: 84 }],
    [11, "His brothers, his sisters and his friends come and eat with him in his house. They comfort him and bring him gifts.", "home_room_2",
      [["job_glad", 180, 114], ...seated(["old_man_joyful", 56], ["old_woman_standing", 118], ["young_woman_joyful_gold", 244], ["young_man_joyful_rust", 306]), feast("feast_table_2")]],
    [12, "God blesses Job even more than before. The fields are full of sheep, camels, oxen and donkeys.", "green_pasture",
      [["job_open_arms", 52, 116, { talks: true }], ...HERD, ["lamb", 200, 46, { y: 199 }], ["lamb", 282, 46, { y: 199, flip: true }]], { behind: herds(2) }],
    [13, "He has seven sons and three daughters. Job lives a long, long time, and he sees his children’s children.", "hill_country_olive_fig_trees",
      [["job_glad", 180, 120], ["young_woman_joyful_blue", 60, 102], ["young_woman_joyful_gold", 116, 102, { hops: true }], ["samuel_boy", 230, 78, { hops: true, start: 2 }], ["girl_joyful", 270, 80, { hops: true, start: 3 }], ["young_man_joyful_rust", 322, 104, LEFT]], { light: 180, many: "glad" }],
  ]],
};
