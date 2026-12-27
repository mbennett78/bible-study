// What the wheel's friends wear in each season: wings and a heart, a scarf, a flower necklace.
//   crewTrim(id)   the drawing for a season: [behind the friend, in front of the friend]
// A piece moves when it has one of the "ss-" classes in styles/season-art.css.

// Puts a drawing somewhere: how far across and down, and how big.
const at = (x, y, size, art) => `<g transform="translate(${x} ${y}) scale(${size})">${art}</g>`;
// The same drawing, facing the other way.
const flip = (art) => `<g transform="scale(-1 1)">${art}</g>`;
// Makes a drawing move. `wait` is in seconds, so neighbors don't move as one.
const move = (how, art, wait = 0) =>
  `<g class="ss-${how}"${wait ? ` style="animation-delay:-${wait}s"` : ""}>${art}</g>`;

const HEART = "M0 9 C-14 0 -10 -10 -4 -9 C-1.5 -8.6 0 -6 0 -4.6 C0 -6 1.5 -8.6 4 -9 C10 -10 14 0 0 9 Z";
const STAR = "M0 -10 L2.9 -4 L9.5 -3.1 L4.7 1.5 L5.9 8.1 L0 5 L-5.9 8.1 L-4.7 1.5 L-9.5 -3.1 L-2.9 -4 Z";

const heart = (color) => `<path d="${HEART}" fill="${color}"/>`;
const star = (color) =>
  `<path d="${STAR}" fill="${color}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`;

const WING = `<path d="M0 0 C-8 -16 -24 -18 -27 -8 C-29 -1 -25 3 -22 4 C-23 9 -17 12 -13 10 C-10 13 -3 9 0 4 Z" fill="#fff" stroke="#f1d9ea" stroke-width="1"/><path d="M-6 -3 C-12 -8 -18 -9 -22 -6 M-6 2 C-11 0 -15 1 -18 4" fill="none" stroke="#f1d9ea" stroke-width="1.2" stroke-linecap="round"/>`;

// What the wheel's friends wear, drawn in their own 100 x 100 box.
const SCARF = (color, stripe) =>
  `<path d="M22 82 Q50 97 78 82 L79 91 Q50 106 21 91 Z" fill="${color}" stroke="#fff" stroke-width="2"/><path d="M36 88 l-1 9 M50 91 v9 M64 88 l1 9" stroke="${stripe}" stroke-width="4"/>`;
const NECKLACE = (piece, colors) =>
  [[22, 82], [36, 90], [50, 93], [64, 90], [78, 82]].map(([x, y], i) => at(x, y, 0.95, piece(colors[i % colors.length]))).join(""); // prettier-ignore
const TRIMS = {
  love: [
    `${at(20, 60, 1, move("flap-left", WING))}${at(80, 60, 1, move("flap-right", flip(WING)))}`,
    at(50, 89, 0.9, heart("#ff4d79")),
  ],
  christmas: ["", SCARF("#d8343f", "#3f9d5f")],
  easter: ["", NECKLACE((c) => `${[0, 72, 144, 216, 288].map((t) => `<circle cy="-4" r="3.8" transform="rotate(${t})" fill="${c}"/>`).join("")}<circle r="2.8" fill="#ffd75a"/>`, ["#fff", "#ffb3cf"])], // prettier-ignore
  freedom: ["", `${SCARF("#3f6fd0", "#3f6fd0")}${at(50, 95, 0.75, star("#fff"))}${at(33, 91, 0.5, star("#fff"))}${at(67, 91, 0.5, star("#fff"))}`], // prettier-ignore
  thanksgiving: ["", SCARF("#e07b2c", "#ffd27a")],
};
export const crewTrim = (id) => TRIMS[id] || ["", ""];
