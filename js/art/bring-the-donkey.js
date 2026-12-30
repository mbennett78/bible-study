// Two disciples bring Jesus the donkey and her colt (Matthew 21:6-7).
import { backdrop, put, someone } from "./picture-book.js";
import { traveling, walking } from "./real-motion.js";

const LEFT = { flip: true };
const still = { loop: "" };

export const BRINGS = 12;
export const bringsTheDonkey = () => [backdrop("hill_country_olive_fig_trees"),
  someone("jesus", 302, { size: 118, ...LEFT }),
  ...traveling(BRINGS, [["donkey", 168 - 250, 98, 196], ["peter_open", 226 - 250, 110, 194], ["john_apostle", 40 - 250, 104, 193]], 250, [0.3, 8.4], { step: 0.5, hop: 1.6 }),
  walking(BRINGS, [put("donkey_foal", 104 - 250, 197, 70, { ...LEFT, ...still, flip: false })], [[0.3, 104 - 250, 197], [8.4, 104, 197]], { step: 0.26, hop: 4, held: [250, 0] }),
];
