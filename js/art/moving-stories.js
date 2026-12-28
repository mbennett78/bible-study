// Moving stories for the kids' look: a Bible story told in one short, quiet loop.
// The picture is a stack of layers. Each layer is drawn once, and only slides or fades, so a phone
// has very little to redraw. styles/moving-stories.css does the moving; without it (reduced
// motion, or any picture choice but Lively) the layers rest as one still picture.
// Every scene is 360 x 200, like the storybook pictures, and follows what the passage says.
import { NEW_TESTAMENT } from "./moving-new-testament.js";
import { OLD_TESTAMENT } from "./moving-old-testament.js";
import { NEW_TESTAMENT_PAGES } from "./pages-new-testament.js";
import { OLD_TESTAMENT_PAGES } from "./pages-old-testament.js";
import { FULL_STORIES } from "./pages-full-stories.js";
import { moreScenes } from "./pages-more-scenes.js";
import { SHORT_STORIES } from "./pages-short-stories.js";
import { joinScenes } from "./picture-book.js";
import {
  L, L2, ark, basket, camel, defs, dove, elephant, flip, g, giraffe, goat, hills, jar, loaf, person, sheep, sky, stick,
  sunW,
} from "./storybook.js";

// A layer as big as the picture.
const layer = (cls, inner) => `<svg class="mv ${cls}" viewBox="0 0 360 200" aria-hidden="true">${inner}</svg>`;
// A small layer: just the part of the picture from (x, y), w by h.
const bit = (cls, [x, y, w, h], inner, style = "") => `<div class="mv ${cls}" style="left:${(x / 3.6).toFixed(2)}%;top:${y / 2}%;width:${(w / 3.6).toFixed(2)}%;height:${h / 2}%;${style}"><svg class="mv" viewBox="${x} ${y} ${w} ${h}" aria-hidden="true">${inner}</svg></div>`;
// A sticker, with its white edge. Every story's first layer holds the shared effects, named "mv".
const sticker = (inner) => stick("mv", inner);
// A soft cloud, with room around it so its edges fade out all the way.
const mist = (id) => `<defs><filter id="${id}" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="4"/></filter></defs>`;
const puff = (id, x, y, s, color) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#${id})" fill="${color}"><ellipse rx="34" ry="11"/><ellipse cx="-12" cy="-8" rx="16" ry="11"/><ellipse cx="10" cy="-11" rx="19" ry="14"/></g>`;
const waves = (x, y, n, color) => `<path d="M${x} ${y} ${"c 10 -10, 24 -10, 34 0 ".repeat(n)}L 440 290 L ${x} 290 Z" fill="${color}"/>`;

/* ---------- Noah's ark, Genesis 6 to 9 ---------- */
// The family gathers food (6:21) and loads the ark; the animals go in two by two, and all eight
// people (7:7-16); the door is shut; rain, and the ark lifted up (7:17-18); it rests on the
// mountains of Ararat (8:4); the dove brings an olive leaf (8:11); they all come out, and God
// sets His rainbow in the cloud (9:13).
const ARK = "translate(236 158) scale(.8)";
const NOAH = { robe: "#5b7fa6", mantle: "#b4613f", cloth: "#efe6d2", beard: "#f4f1ea", sash: "#e1b04a", mood: "joy" };
const FAMILY = [
  NOAH,
  { robe: "#c2708a", veil: "#f3ead6", sash: "#e1b04a", mood: "joy" }, // Noah's wife
  { robe: "#5b8f6a", hair: "#3a2a1f", beard: "#3a2a1f", sash: "#5a3a24", mood: "joy" }, // three sons and their wives
  { robe: "#d98a4a", veil: "#fbe3c8", sash: "#5b8fb9", mood: "joy" },
  { robe: "#8a6a48", cloth: "#e8d6b0", beard: "#5a3a24", sash: "#c9853c", mood: "joy" },
  { robe: "#7f6cc8", veil: "#e6dffa", sash: "#e1b04a", mood: "joy" },
  { robe: "#3f7f92", hair: "#5a3a24", sash: "#e8d6b0", mood: "joy" },
  { robe: "#b5524a", veil: "#f6dcd6", sash: "#f2c45a", mood: "joy" },
];
const food = {
  bread: basket(0, 0, 0.8, `${loaf(-7, -11, 0.9)}${loaf(7, -11, 0.9)}`),
  greens: basket(0, 0, 0.8, `<path d="M-14 -10 C -14 -22, -4 -24, 0 -16 C 4 -24, 14 -22, 14 -10 Z" fill="#7cb85a" ${L2}/>`),
  water: jar(0, 4, 0.75),
};

function noahsArk() {
  // The ark starts empty; the animals look out of its windows once they are aboard.
  const whole = ark();
  const aboard = whole.indexOf('<g transform="translate(-47');
  const second = whole.indexOf('<g transform="translate(47');
  const [empty, elephants, others] = [whole.slice(0, aboard), whole.slice(aboard, second), whole.slice(second)];
  const bird = dove(1.1);
  const wing = bird.match(/<g class="sb-flap"[\s\S]*?<\/g>/)[0];

  // Two of a kind, walking to the door. n is their place in line.
  const pair = (n, one, y = 0) => bit("mv-walk", [-60, 116, 76, 62], sticker(`<g class="mv-pair">${g(-8, 170 + y, 1, one)}${g(-38, 172 + y, 1, one)}</g>`), `--n:${n}`);
  // Someone in the family, standing at x until it's their turn to go in.
  const helper = (i, x, y, arms, turn) => bit("mv-helper", [x - 16, y - 50, 32, 54], sticker(g(x, y, 0.42, person({ ...FAMILY[i], arms }))), `--dx:${106 - x};--dy:${176 - y};--turn:${turn}`);
  // Food handed along the line, from the far end to the door.
  const handed = (n, what) => bit("mv-pass", [316, 160, 28, 26], sticker(g(330, 180, 0.62, what)), `--n:${n}`);

  const drops = (dy) => Array.from({ length: 90 }, (_, i) => `<path d="M${(i * 47) % 380} ${((i * 83) % 200) + dy} l -3 11"/>`).join("");
  const glint = (n, d) => layer(`mv-glint g${n}`, `<g transform="${ARK}" stroke="#fff6cf" stroke-linecap="round" fill="none">${d}</g>`);
  const sparkle = (n, x, y, s) => bit("mv-sparkle", [x - 8, y - 8, 16, 16], `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -7 C .8 -2, 2 -.8, 7 0 C 2 .8, .8 2, 0 7 C -.8 2, -2 .8, -7 0 C -2 -.8, -.8 -2, 0 -7 Z" fill="#fffbe6" stroke="#f0c85a" stroke-width=".6"/>`, `--n:${n}`);
  const bow = ["#d9534f", "#f0963c", "#f6d04a", "#6fb25a", "#4f9fcb", "#6f62b5"].map((c, i) => `<path d="M${22 + i * 6} 190 A ${158 - i * 6} ${158 - i * 6} 0 0 1 ${338 - i * 6} 190" stroke="${c}" stroke-width="6.4" fill="none"/>`).join("");

  return `<div class="moving-story passage-art" role="img" aria-label="Noah's family loads the ark, and the animals go in two by two. Clouds roll in and the rain comes, and the ark floats safely. It rests on a mountain, a dove brings an olive leaf, and God puts His rainbow in the cloud.">
  ${layer("", `${defs("mv")}${sky("mv", "#a9d8f0", "#f3f8ee")}${sunW("mv", 318, 36, 16)}`)}
  ${layer("mv-bow", `<g opacity=".62">${bow}</g>`)}
  ${layer("mv-fair", `${mist("mvm1")}${puff("mvm1", 70, 34, 1.1, "#fff")}${puff("mvm1", 222, 22, 0.8, "#fff")}`)}
  ${layer("mv-storm", sky("mvs", "#5c6b86", "#a9b8c6"))}
  ${layer("mv-land", `<g transform="translate(-6 0) scale(1.034 1)">${hills("mv", "#a9c98a", "#c5b47c")}</g><rect y="192" width="360" height="90" fill="#c5b47c"/>`)}
  ${layer("mv-peak", `<path d="M-20 300 L 40 214 L 78 190 L 112 176 L 150 164 L 330 164 L 352 178 L 400 210 L 400 300 Z" fill="#a89a80" ${L}/><path d="M112 176 L 150 164 L 330 164 L 352 178 C 300 186, 180 188, 112 176 Z" fill="#b9c98a" ${L2}/><path d="M78 190 L 96 222 M 200 190 L 186 220 M 300 188 L 318 214" stroke="#8a7c64" stroke-width="2" fill="none"/>`)}
  <div class="mv mv-rise"><div class="mv mv-bob">
    ${layer("", sticker(`<g transform="${ARK}">${empty}</g>`))}
    ${layer("mv-door", `<path d="M150 136 L 170 136 L 170 162 L 150 158 Z" fill="#3a2417" ${L2}/>`)}
    ${bit("mv-ramp", [88, 134, 86, 48], `<path d="M150 158 L 170 162 L 112 178 L 92 172 Z" fill="#c08a52" ${L}/><path d="M138 161 l 18 5 M 124 165 l 18 5 M 110 168 l 18 5" stroke="#7e4f27" stroke-width="1.6"/>`)}
    ${bit("mv-shut", [124, 112, 72, 72], `${mist("mvm2")}<ellipse cx="160" cy="148" rx="17" ry="19" fill="#ffe08a" filter="url(#mvm2)"/>`)}
    ${layer("mv-aboard", `<g transform="${ARK}">${others}</g>`)}
    ${bit("mv-aboard first", [166, 96, 62, 56], `<g transform="${ARK}">${elephants}</g>`)}
    ${bit("mv-window", [178, 100, 40, 36], `<defs><clipPath id="mvwin"><path d="M160 96 L 230 96 L 230 124.4 L 160 124.4 Z"/></clipPath></defs><rect x="188" y="106.8" width="20.8" height="17.6" rx="4.8" fill="#4a2f1d" ${L}/><g clip-path="url(#mvwin)">${g(198, 150, 0.44, person({ ...NOAH, arms: ["up", "down"] }))}</g>`)}
    <div class="mv mv-sunny">
      ${glint(1, `<path d="M-80 -73 L -4 -101" stroke-width="3" opacity=".8"/><path d="M-60 -76 L -14 -92" stroke-width="2" opacity=".5"/>`)}
      ${glint(2, `<path d="M6 -100 L 82 -73" stroke-width="3.4" opacity=".95"/><path d="M24 -88 L 62 -75" stroke-width="2" opacity=".6"/><path d="M66 -68 L 66 -36" stroke-width="3" opacity=".6"/>`)}
      ${glint(3, `<path d="M-30 -26 L 108 -26" stroke-width="2.8" opacity=".85"/><path d="M20 -17 Q 60 -15 98 -19" stroke-width="2.2" opacity=".6"/><path d="M30 -8 Q 60 -6 84 -9" stroke-width="1.8" opacity=".5"/>`)}
      ${[[236, 75, 1], [298, 99, 0.8], [326, 135, 1], [262, 139, 0.7], [180, 99, 0.7]].map(([x, y, s], n) => sparkle(n, x, y, s)).join("")}
    </div>
  </div></div>
  ${pair(0, g(0, 0, 0.5, giraffe()))}${pair(1, g(0, 0, 0.48, flip(elephant())))}${pair(2, g(0, -7, 0.44, flip(sheep())))}${pair(3, camel(0, 0, 0.72))}${pair(4, goat(0, 0, 0.7))}
  ${pair(5, dove(0.5, false), -34)}
  ${helper(1, 336, 192, ["down", "out"], 6)}${helper(7, 306, 194, ["out", "out"], 5)}${helper(6, 278, 192, ["out", "out"], 4)}${helper(5, 250, 194, ["out", "out"], 3)}${helper(4, 222, 192, ["out", "out"], 2)}
  ${helper(2, 26, 196, ["down", "out"], 0)}${helper(3, 54, 197, ["down", "up"], 1)}
  ${helper(0, 192, 195, ["out", "out"], 7)}
  ${handed(0, food.bread)}${handed(1, food.water)}${handed(2, food.greens)}
  ${layer("mv-home", sticker(FAMILY.map((who, i) => g(150 + i * 23, 183 + (i % 2) * 4, 0.4, person({ ...who, lookUp: true, arms: i % 3 === 1 ? ["pray", "pray"] : ["up", "up"] }))).join("") + g(116, 184, 0.42, giraffe()) + g(338, 178, 0.42, sheep())))}
  <div class="mv mv-flood">${layer("mv-wave", waves(-40, 150, 13, "#6fb6dc"))}
    ${layer("mv-wave two", `${waves(-60, 164, 14, "#4f9fcb")}${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 42 - 16} ${176 + (i % 2) * 9} c 6 -6, 14 -6, 18 -1 c -4 -2, -9 -1, -11 3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>`).join("")}`)}</div>
  ${layer("mv-clouds left", `${mist("mvm3")}${[[-14, 40, 1.7, "#66748f"], [60, 46, 1.6, "#56637e"], [140, 40, 1.5, "#66748f"], [20, 18, 2, "#46526b"], [104, 16, 2, "#4d5a74"]].map((c) => puff("mvm3", ...c)).join("")}`)}
  ${layer("mv-clouds right", `${mist("mvm4")}${[[214, 44, 1.6, "#56637e"], [292, 40, 1.7, "#66748f"], [366, 46, 1.6, "#56637e"], [188, 16, 2, "#46526b"], [268, 15, 2.1, "#4d5a74"], [344, 18, 2, "#46526b"]].map((c) => puff("mvm4", ...c)).join("")}`)}
  <div class="mv mv-rain"><svg class="mv mv-fall" viewBox="0 0 360 400" aria-hidden="true"><g stroke="#e3f1fb" stroke-width="1.6" stroke-linecap="round" opacity=".8">${drops(0)}${drops(200)}</g></svg></div>
  <div class="mv mv-dove"><div class="mv mv-glide">${bit("", [104, 60, 76, 56], sticker(g(134, 92, 0.8, bird.replace(wing, ""))))}${bit("mv-flap", [104, 60, 76, 56], g(134, 92, 0.88, wing))}</div></div>
  <div class="mv mv-veil"></div></div>`;
}

joinScenes(moreScenes);

// By the story's name in STORIES (js/art/art.js).
export const MOVING_STORIES = {
  ...SHORT_STORIES,
  ...FULL_STORIES,
  ark: { caption: "Noah's ark", draw: noahsArk },
  ...OLD_TESTAMENT,
  ...NEW_TESTAMENT,
  ...OLD_TESTAMENT_PAGES,
  ...NEW_TESTAMENT_PAGES,
};
