// The moving pictures for the games' seasons: a small cartoon scene for each one, with friendly
// characters. They are drawn as SVG, so they are light and sharp on every screen.
//
// A piece moves when it has one of the "ss-" classes in styles/season-scenes.css, such as ss-float
// or ss-flap. The scene is drawn so it also looks right when everything is still.
//
//   seasonScene(id)   the picture for a season, 360 across and 160 down
//   seasonHero(id)    one of its characters alone, for the start and the end of a round
//   crewTrim(id)      what the wheel's friends wear: [behind them, in front of them]

import { hasArt, holidayHero, holidayScene } from "./season-art.js";

/* ---------- Small tools ---------- */
// Puts a drawing somewhere: how far across and down, and how big.
const at = (x, y, size, art) => `<g transform="translate(${x} ${y}) scale(${size})">${art}</g>`;
// The same drawing, facing the other way.
const flip = (art) => `<g transform="scale(-1 1)">${art}</g>`;
// Makes a drawing move. `wait` is in seconds, so neighbors don't move as one.
const move = (how, art, wait = 0) =>
  `<g class="ss-${how}"${wait ? ` style="animation-delay:-${wait}s"` : ""}>${art}</g>`;
const dots = (list, r, color) =>
  list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`).join("");

const INK = "#3a2340";
const HEART = "M0 9 C-14 0 -10 -10 -4 -9 C-1.5 -8.6 0 -6 0 -4.6 C0 -6 1.5 -8.6 4 -9 C10 -10 14 0 0 9 Z";
const STAR = "M0 -10 L2.9 -4 L9.5 -3.1 L4.7 1.5 L5.9 8.1 L0 5 L-5.9 8.1 L-4.7 1.5 L-9.5 -3.1 L-2.9 -4 Z";

const heart = (color) => `<path d="${HEART}" fill="${color}"/>`;
const star = (color) =>
  `<path d="${STAR}" fill="${color}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`;

// The face every character shares: big shiny eyes that blink, pink cheeks and a smile.
// `apart` is how far each eye sits from the middle.
function face(apart = 6, wait = 0, smile = "open") {
  const eye = (x) =>
    `<ellipse cx="${x}" cy="0" rx="2.7" ry="3.4" fill="${INK}"/><circle cx="${x + 0.9}" cy="-1.3" r="1.1" fill="#fff"/><circle cx="${x - 0.8}" cy="1.2" r=".5" fill="#fff"/>`;
  const mouth =
    smile === "open"
      ? `<path d="M-2.8 3.4 Q0 8 2.8 3.4 Z" fill="${INK}"/><path d="M-1.4 5.1 Q0 6.6 1.4 5.1 Z" fill="#ff8fab"/>`
      : `<path d="M-2.4 3.6 Q0 6 2.4 3.6" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>`;
  return `${move("blink", eye(-apart) + eye(apart), wait)}${mouth}<ellipse cx="${-apart - 3}" cy="4" rx="2.6" ry="1.6" fill="#ff7f9f" opacity=".6"/><ellipse cx="${apart + 3}" cy="4" rx="2.6" ry="1.6" fill="#ff7f9f" opacity=".6"/>`;
}
// Closed, sleeping eyes.
const asleep = `<path d="M-5 0 Q-3 2 -1 0 M1 0 Q3 2 5 0" fill="none" stroke="${INK}" stroke-width="1" stroke-linecap="round"/><path d="M-1 3 Q0 4 1 3" fill="none" stroke="${INK}" stroke-width=".8" stroke-linecap="round"/>`;

const cloud = (color = "#fff") =>
  `<g fill="${color}"><ellipse cx="0" cy="4" rx="26" ry="8"/><circle cx="-11" cy="-1" r="9"/><circle cx="3" cy="-5" r="12"/><circle cx="15" cy="0" r="8"/></g>`;

// A flower on a stem, its foot at 0, 0.
const flower = (color, middle = "#ffd75a") =>
  `<path d="M0 0 V-13 M0 -4 Q5 -6 6 -9" stroke="#5d9d58" stroke-width="1.8" fill="none" stroke-linecap="round"/><g transform="translate(0 -15)">${[0, 72, 144, 216, 288].map((turn) => `<circle cy="-3.6" r="3" transform="rotate(${turn})" fill="${color}"/>`).join("")}<circle r="2.2" fill="${middle}"/></g>`;
const flowers = (list) =>
  list.map(([x, y, size, color], i) => at(x, y, size, move("sway", flower(color), (i * 0.7) % 3))).join("");

/* ---------- The characters ---------- */
const WING = `<path d="M0 0 C-8 -16 -24 -18 -27 -8 C-29 -1 -25 3 -22 4 C-23 9 -17 12 -13 10 C-10 13 -3 9 0 4 Z" fill="#fff" stroke="#f1d9ea" stroke-width="1"/><path d="M-6 -3 C-12 -8 -18 -9 -22 -6 M-6 2 C-11 0 -15 1 -18 4" fill="none" stroke="#f1d9ea" stroke-width="1.2" stroke-linecap="round"/>`;

// A little angel: big head, curls, a halo and flapping wings. The arm on the right reaches out.
function angel({ skin, hair, robe = "#fff", sash = "#ffb3c7", wait = 0 }) {
  const curls = dots(
    [[-12, -21], [-8, -28], [0, -31], [8, -28], [12, -21], [-14, -14], [14, -14]], // prettier-ignore
    6,
    hair,
  );
  return `<g transform="translate(-5 2)">${move("flap-left", WING, wait)}</g><g transform="translate(5 2)">${move("flap-right", flip(WING), wait)}</g>
    <path d="M-5 22 v5 M5 22 v5" stroke="${skin}" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M-7 -4 C-11 6 -13 16 -13 22 Q0 27 13 22 C13 16 11 6 7 -4 Z" fill="${robe}"/><path d="M-10 9 Q0 13 10 9 l.8 4 Q0 17 -10.8 13 Z" fill="${sash}"/>
    <path d="M-7 2 Q-13 7 -9 11" stroke="${skin}" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M7 1 Q15 1 19 -4" stroke="${skin}" stroke-width="4.4" fill="none" stroke-linecap="round"/>
    ${curls}<circle cy="-15" r="13.5" fill="${skin}"/>${dots(
      [
        [-8, -25],
        [-1, -27.5],
        [7, -25.5],
      ],
      4.6,
      hair,
    )}
    <g transform="translate(0 -13)">${face(5.4, wait)}</g>
    <ellipse cy="-39" rx="9" ry="2.8" fill="none" stroke="#ffd75a" stroke-width="2.2"/>`;
}

// A woolly lamb, standing with its feet at 0, 0. `wear` is drawn on its head.
const lamb = (wait = 0, wear = "") =>
  `<path d="M-9 -8 V-1 M-3 -7 V0 M6 -7 V0 M12 -8 V-1" stroke="#6d5562" stroke-width="3.4" stroke-linecap="round"/>
  ${dots(
    [
      [-14, -16],
      [-8, -24],
      [2, -26],
      [12, -23],
      [17, -15],
      [10, -9],
      [0, -8],
      [-9, -9],
    ],
    8,
    "#fff",
  )}<ellipse cx="1" cy="-16" rx="15" ry="10" fill="#fff"/>
  <g class="ss-nod"${wait ? ` style="animation-delay:-${wait}s"` : ""}><path d="M-25 -31 q-9 -1 -9 5 q5 3 10 -1 Z M-5 -31 q9 -1 9 5 q-5 3 -10 -1 Z" fill="#f3cdb9"/><ellipse cx="-15" cy="-26" rx="11.5" ry="11" fill="#ffe9dc"/>${dots(
    [
      [-22, -35],
      [-15, -38],
      [-8, -35],
    ],
    5,
    "#fff",
  )}<g transform="translate(-15 -26)">${face(4.8, wait)}</g>${wear}</g>`;

const dove = (wait = 0, branch = false) =>
  `<path d="M12 1 L25 -5 L23 1 L26 6 Z" fill="#fff"/><ellipse rx="14" ry="9" fill="#fff"/><circle cx="-11" cy="-7" r="7.4" fill="#fff"/><path d="M-18 -7 l-5 2 l5 1.6 Z" fill="#ffb347"/>${
    branch
      ? `<path d="M-23 -5 q-5 5 -11 5" stroke="#5d9d58" stroke-width="1.4" fill="none"/>${[
          [-27, -1],
          [-31, 1],
          [-34, -1],
        ]
          .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.4" fill="#7dbb6c"/>`)
          .join("")}`
      : ""
  }
  ${move("blink", `<circle cx="-13" cy="-8.4" r="1.7" fill="${INK}"/>`, wait)}<circle cx="-10" cy="-5" r="1.9" fill="#ff9db5" opacity=".7"/><g transform="translate(2 -3)">${move("flap-up", `<path d="M-6 0 C-4 -16 8 -22 15 -18 C15 -10 11 -2 6 3 Z" fill="#f4f1ff" stroke="#d9d4ee" stroke-width="1"/>`, wait)}</g>`;

const butterfly = (color) =>
  `${move("flutter", `<path d="M0 0 C-4 -10 -13 -10 -12 -3 C-12 1 -5 2 0 0 C-7 2 -9 9 -4 9 C-1 9 0 4 0 0 Z M0 0 C4 -10 13 -10 12 -3 C12 1 5 2 0 0 C7 2 9 9 4 9 C1 9 0 4 0 0 Z" fill="${color}"/><g fill="#fff" opacity=".7"><circle cx="-8" cy="-4" r="1.6"/><circle cx="8" cy="-4" r="1.6"/></g>`)}<path d="M0 -4 V7 M0 -4 q-2 -4 -4 -4 M0 -4 q2 -4 4 -4" stroke="${INK}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;

// A smiling star with a soft glow.
const starFriend = `<circle r="19" fill="#ffe28a" opacity=".22"/><g transform="scale(1.75)">${star("#ffd75a")}</g><g transform="translate(0 1) scale(.85)">${face(4.4, 1)}</g>`;

// A donkey peeking over something, cut off below its neck.
const donkey = `<path d="M-9 -20 C-15 -36 -7 -40 -4 -22 Z M9 -20 C15 -36 7 -40 4 -22 Z" fill="#8d7b88"/><path d="M-7 -23 C-11 -33 -7 -36 -5 -24 Z M7 -23 C11 -33 7 -36 5 -24 Z" fill="#e9bfc0"/><path d="M-8 0 V22 H8 V0 Z" fill="#8d7b88"/><ellipse cy="-9" rx="12" ry="14" fill="#9b8996"/><path d="M-4 -24 Q0 -30 4 -24 L2 -17 H-2 Z" fill="#5f4f5c"/><ellipse cy="0" rx="9.5" ry="7" fill="#e6d8dc"/><circle cx="-3" cy="-1" r="1" fill="${INK}"/><circle cx="3" cy="-1" r="1" fill="${INK}"/><path d="M-3 2.6 Q0 5 3 2.6" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>${move("blink", `<ellipse cx="-5.6" cy="-11" rx="2.4" ry="3" fill="${INK}"/><ellipse cx="5.6" cy="-11" rx="2.4" ry="3" fill="${INK}"/><circle cx="-4.8" cy="-12.2" r=".9" fill="#fff"/><circle cx="6.4" cy="-12.2" r=".9" fill="#fff"/>`, 2)}`;

// Mary and Joseph, small and simple: a robe, a head covering and a gentle face.
const person = (robe, veil, skin, beard = "") =>
  `<path d="M-9 -4 C-14 10 -15 20 -15 26 H15 C15 20 14 10 9 -4 Z" fill="${robe}"/><path d="M-13 -14 C-13 -30 13 -30 13 -14 C14 -4 13 4 11 8 H-11 C-13 4 -14 -4 -13 -14 Z" fill="${veil}"/><circle cy="-13" r="10" fill="${skin}"/>${beard ? `<path d="M-9.5 -11 C-9 2 9 2 9.5 -11 C5 -6 -5 -6 -9.5 -11 Z" fill="${beard}"/>` : ""}<g transform="translate(0 -14) scale(.8)">${face(4.6, beard ? 1.4 : 0.4, "soft")}</g>`;

const manger = `<path d="M-15 0 L15 0 L10 11 H-10 Z" fill="#a86f3f"/><path d="M-10 11 L-14 18 M10 11 L14 18" stroke="#8a5830" stroke-width="3" stroke-linecap="round"/><path d="M-17 0 q3 -5 6 -1 q3 -6 7 -1 q4 -5 8 0 q4 -5 7 0 q4 -3 6 2 Z" fill="#f3cf6b"/><ellipse cx="3" cy="-4" rx="11" ry="5.5" fill="#fff"/><circle cx="-8" cy="-6" r="6" fill="#e7b48d"/><g transform="translate(-8 -6) scale(.8)">${asleep}</g>`;

// A young eagle holding a small flag.
const eaglet = `<path d="M-8 18 v4 M8 18 v4" stroke="#f5a83a" stroke-width="3.4" stroke-linecap="round"/><ellipse cy="5" rx="16" ry="16" fill="#7a4f35"/><ellipse cy="9" rx="10" ry="10.5" fill="#a87650"/>
  <path d="M-14 -2 C-24 4 -24 14 -18 17 C-13 13 -11 6 -12 0 Z" fill="#65402a"/>
  <g transform="translate(13 0)">${move("wave", `<path d="M14 -31 V4" stroke="#e9d3a3" stroke-width="2"/><path d="M14 -31 q7 -4 13 0 t13 0 V-14 q-7 4 -13 0 t-13 0 Z" fill="#fff"/><path d="M14 -26.8 q7 -4 13 0 t13 0 v3.6 q-7 4 -13 0 t-13 0 Z M14 -18.4 q7 -4 13 0 t13 0 v4.4 q-7 4 -13 0 t-13 0 Z" fill="#e0404a"/><path d="M14 -31 q5.5 -3 11 -1 V-22 q-5.5 -2 -11 0 Z" fill="#3f6fd0"/><path d="M-2 -2 C6 -10 16 -8 17 -3 C14 4 5 8 -2 6 Z" fill="#65402a"/>`)}</g>
  <path d="M-15 -14 C-17 -34 17 -34 15 -14 C15 -8 12 -3 12 -3 L7 -6 L3 -1 L-2 -6 L-7 -1 L-12 -4 C-12 -4 -15 -8 -15 -14 Z" fill="#fff"/><path d="M-3 -31 q1 -6 5 -5 q-1 3 1 5 Z" fill="#fff"/>
  ${move("blink", `<ellipse cx="-7" cy="-16" rx="3" ry="3.8" fill="${INK}"/><ellipse cx="7" cy="-16" rx="3" ry="3.8" fill="${INK}"/><circle cx="-6" cy="-17.5" r="1.2" fill="#fff"/><circle cx="8" cy="-17.5" r="1.2" fill="#fff"/>`, 1.5)}<path d="M-4.5 -12 Q0 -16 4.5 -12 Q3 -5 0 -4 Q-3 -5 -4.5 -12 Z" fill="#f5a83a"/><circle cx="-11" cy="-10" r="2.4" fill="#ff9db5" opacity=".7"/><circle cx="11" cy="-10" r="2.4" fill="#ff9db5" opacity=".7"/>`;

// The bell with a face, hanging from 0, 0.
const bell = `<path d="M-4 0 h8 v5 h-8 Z" fill="#9a6a2c"/><circle cy="42" r="4.6" fill="#b57b24"/><path d="M0 4 C-15 5 -15 20 -17 30 C-18 35 -23 36 -23 39 H23 C23 36 18 35 17 30 C15 20 15 5 0 4 Z" fill="#f4bd45"/><path d="M-10 9 C-13 15 -13 24 -14 32" stroke="#ffe39a" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-19 35 H19" stroke="#d6952c" stroke-width="2.4"/><g transform="translate(0 20)">${face(5.6, 0.8)}</g>`;

// A turkey with a wide, bright tail.
const turkey = `${move("sway", [-75, -50, -25, 0, 25, 50, 75].map((turn, i) => `<g transform="rotate(${turn} 0 6)"><ellipse cy="-20" rx="8" ry="19" fill="${["#c8452f", "#ef8a2f", "#f6c445", "#d9552b", "#f6c445", "#ef8a2f", "#c8452f"][i]}"/><circle cy="-30" r="4" fill="#fff3c9" opacity=".8"/></g>`).join(""))}
  <path d="M-6 24 v5 M6 24 v5" stroke="#f0982f" stroke-width="3.4" stroke-linecap="round"/><ellipse cy="10" rx="17" ry="16.5" fill="#8a5231"/><ellipse cy="14" rx="10.5" ry="11" fill="#b67a4c"/><path d="M-15 6 q-8 6 -4 14 q6 -1 7 -8 Z M15 6 q8 6 4 14 q-6 -1 -7 -8 Z" fill="#6f3f24"/>
  <circle cy="-10" r="12.5" fill="#a4683f"/><g transform="translate(0 -11)">${move("blink", `<ellipse cx="-5" rx="2.8" ry="3.6" fill="${INK}"/><ellipse cx="5" rx="2.8" ry="3.6" fill="${INK}"/><circle cx="-4" cy="-1.4" r="1.1" fill="#fff"/><circle cx="6" cy="-1.4" r="1.1" fill="#fff"/>`, 1.1)}</g><path d="M-3.5 -7 H3.5 L0 -1.5 Z" fill="#ffb93d"/><path d="M2 -4 q4 3 1.5 8 q-4 -2 -1.5 -8 Z" fill="#e0404a"/><circle cx="-9" cy="-6" r="2.2" fill="#ff9d8a" opacity=".7"/><circle cx="9" cy="-6" r="2.2" fill="#ff9d8a" opacity=".7"/>`;

const pumpkin = `<path d="M-1 -27 q-1 -6 5 -8" stroke="#6b8f3c" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#ee8a2c"><ellipse cx="-11" cy="-13" rx="10" ry="13"/><ellipse cx="11" cy="-13" rx="10" ry="13"/></g><ellipse cy="-13" rx="11" ry="14.5" fill="#f79f42"/><path d="M4 -28 q9 -6 13 1 q-8 4 -13 -1 Z" fill="#7dab4a"/><g transform="translate(0 -14)">${face(5.4, 2.2)}</g>`;

// A woven basket of bread and fruit, its foot at 0, 0.
const basket = `<path d="M-15 -14 C-14 -36 14 -36 15 -14" fill="none" stroke="#a86f3f" stroke-width="3"/><circle cx="-9" cy="-17" r="6" fill="#d63f45"/><circle cx="1" cy="-19" r="6" fill="#8a4d9b"/><path d="M4 -14 C4 -24 18 -24 18 -14 Z" fill="#e0a458"/><path d="M8 -20 l2 3 M12 -21 l2 3" stroke="#fff0cc" stroke-width="1.4" stroke-linecap="round"/><path d="M-19 -15 H19 L15 0 H-15 Z" fill="#c68a50"/><path d="M-18 -10 H18 M-16.5 -5 H16.5 M-10 -15 L-8 0 M0 -15 V0 M10 -15 L8 0" stroke="#a86f3f" stroke-width="1.5"/>`;

const wheat = `<path d="M0 0 Q-1 -14 0 -26" stroke="#cf9a3a" stroke-width="1.6" fill="none"/>${[-26, -21, -16].map((y) => `<ellipse cx="-3" cy="${y}" rx="2" ry="4" transform="rotate(-24 -3 ${y})" fill="#f2c14e"/><ellipse cx="3" cy="${y}" rx="2" ry="4" transform="rotate(24 3 ${y})" fill="#f2c14e"/>`).join("")}<ellipse cy="-31" rx="2" ry="4" fill="#f2c14e"/>`;

/* ---------- The scenes ---------- */
// The sky, from the top color to the bottom one.
// Each picture's own sky has its own name, because two of them can be on the page at once.
let skies = 0;
const sky = (colors) => {
  const id = ++skies;
  return `<defs><linearGradient id="ss-sky-${id}" x1="0" y1="0" x2="0" y2="1">${colors.map((c, i) => `<stop offset="${(i / (colors.length - 1)) * 100}%" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect width="360" height="160" fill="url(#ss-sky-${id})"/>`;
};
const stars = (list) => list.map(([x, y, size], i) => at(x, y, size, move("twinkle", star("#fff6cf"), (i * 0.8) % 3))).join(""); // prettier-ignore

const SCENES = {
  love: () => `${sky(["#ff9fbe", "#ffd0dc", "#fff0e6"])}
    ${at(52, 34, 0.9, move("drift", cloud("#fff5f8")))}${at(312, 30, 0.8, move("drift", cloud("#fff5f8"), 3))}
    <path d="M0 132 Q70 104 150 130 T360 122 V160 H0 Z" fill="#f6a6bd"/><path d="M0 146 Q100 122 200 143 T360 138 V160 H0 Z" fill="#8fc98a"/>
    ${[
      [70, 118, 0.7, "#ff5d86"],
      [140, 128, 0.55, "#fff"],
      [222, 126, 0.6, "#ff8fab"],
      [292, 116, 0.7, "#e63956"],
      [180, 124, 0.5, "#ff5d86"],
    ]
      .map(([x, y, s, c], i) => at(x, y, s, move("rise", heart(c), i * 0.9)))
      .join("")}
    <path d="M124 62 Q180 118 236 62" stroke="#7dab6a" stroke-width="2.4" fill="none"/>
    ${[
      [134, 71, "#ff8fab"],
      [148, 81, "#fff"],
      [164, 88, "#e63956"],
      [196, 88, "#e63956"],
      [212, 81, "#fff"],
      [226, 71, "#ff8fab"],
    ]
      .map(
        ([x, y, c]) =>
          `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.2" fill="#ffd0dc"/>`,
      )
      .join("")}
    ${at(180, 56, 1, move("beat", `<circle r="34" fill="#fff" opacity=".35"/><g transform="scale(2.7)">${heart("#f0416c")}</g><path d="M-19 -13 q3 -8 10 -8" stroke="#ff9db5" stroke-width="4" fill="none" stroke-linecap="round"/><g transform="translate(0 -4) scale(1.25)">${face(6, 0.6)}</g>`))}
    ${at(98, 72, 1.12, move("float", angel({ skin: "#ffd9bd", hair: "#e8b04f" })))}${at(262, 72, 1.12, move("float", flip(angel({ skin: "#a56b45", hair: "#3f2a22", sash: "#ff8fab", wait: 0.5 })), 1.4))}
    ${flowers([
      [18, 152, 1, "#fff"],
      [40, 157, 1.1, "#ff8fab"],
      [64, 153, 0.9, "#ffd0dc"],
      [298, 153, 1, "#ff8fab"],
      [322, 157, 1.1, "#fff"],
      [345, 152, 1, "#ff5d86"],
    ])}
    ${at(163, 143, 0.75, flip(dove(0.5)))}${at(197, 143, 0.75, dove(1.5))}`,

  christmas: () => `${sky(["#14224f", "#2b4684", "#6d7fc0"])}
    ${stars([
      [24, 22, 0.35],
      [70, 14, 0.25],
      [118, 34, 0.3],
      [246, 18, 0.28],
      [290, 40, 0.34],
      [336, 20, 0.3],
      [330, 66, 0.22],
      [18, 66, 0.24],
    ])}
    <path d="M0 126 Q80 102 180 122 T360 118 V160 H0 Z" fill="#c9d8f5"/><path d="M0 140 Q90 126 180 138 T360 134 V160 H0 Z" fill="#fff"/>
    <path d="M180 34 L176 60 H184 Z" fill="#ffe28a" opacity=".5"/>
    <path d="M136 74 H224 V138 H136 Z" fill="#6b4227"/><path d="M144 80 H216 V138 H144 Z" fill="#ffcf70"/><ellipse cx="180" cy="118" rx="34" ry="24" fill="#fff1b8" opacity=".85"/><path d="M122 78 L180 48 L238 78 L232 85 L180 59 L128 85 Z" fill="#8d5a34"/><path d="M122 78 L180 48 L238 78 L235 80 Q180 46 125 80 Z" fill="#fff"/>
    ${at(156, 113, 0.85, person("#4a78c9", "#7aa7ea", "#d9a27a"))}${at(204, 111, 0.92, person("#8a5a3c", "#c9925a", "#c58c63", "#4a2f22"))}${at(181, 120, 0.8, manger)}
    ${at(248, 118, 0.9, move("nod", donkey, 1))}${at(118, 146, 0.86, move("hop", flip(lamb(0.7)), 0.4))}${at(86, 152, 0.62, move("hop", flip(lamb(1.9)), 1.3))}
    ${at(180, 26, 0.92, move("twinkle", starFriend))}
    ${at(56, 66, 0.95, move("float", angel({ skin: "#8d5a3a", hair: "#33221c", sash: "#ffd75a", wait: 0.3 })))}${at(308, 78, 0.95, move("float", flip(angel({ skin: "#ffd9bd", hair: "#a9673a", sash: "#d8343f", wait: 0.8 })), 1.6))}
    ${at(290, 153, 0.8, `<path d="M0 -44 L15 -20 H9 L19 -2 H-19 L-9 -20 H-15 Z" fill="#3c8a5c"/><path d="M0 -44 L6 -34 L0 -31 L-6 -34 Z M-15 -20 L-5 -23 L4 -20 L-9 -17 Z" fill="#fff"/>`)}${at(334, 150, 0.6, `<path d="M0 -44 L15 -20 H9 L19 -2 H-19 L-9 -20 H-15 Z" fill="#3c8a5c"/><path d="M0 -44 L6 -34 L0 -31 L-6 -34 Z" fill="#fff"/>`)}
    ${[
      [40, 20],
      [100, 60],
      [150, 20],
      [226, 40],
      [270, 70],
      [330, 95],
      [20, 100],
    ]
      .map(([x, y], i) => at(x, y, 1, move("snow", `<circle r="2" fill="#fff"/>`, i * 1.1)))
      .join("")}`,

  easter: () => `${sky(["#b79be6", "#ffc3cf", "#ffe9b0"])}
    <g transform="translate(236 104)">${move("spin", Array.from({ length: 12 }, (_, i) => `<path d="M-7 -150 L0 0 L7 -150 Z" transform="rotate(${i * 30})" fill="#fff6cf" opacity=".5"/>`).join(""))}</g>
    ${at(50, 30, 0.8, move("drift", cloud("#fff3f6")))}${at(316, 26, 0.7, move("drift", cloud("#fff3f6"), 3))}
    <path d="M0 122 Q60 74 122 104 T240 118 V160 H0 Z" fill="#a78bcf"/><g stroke="#6d4b3a" stroke-linecap="round"><path d="M66 90 V52 M55 64 H77" stroke-width="4"/><path d="M42 95 V68 M35 76 H49 M91 96 V68 M84 76 H98" stroke-width="3"/></g>
    <path d="M150 146 C156 88 196 68 236 68 C280 68 316 92 322 146 Z" fill="#b9b3c4"/><path d="M166 116 q16 -30 44 -38" stroke="#d6d1de" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M212 142 V112 C212 92 260 92 260 112 V142 Z" fill="#fff7d2"/><path d="M212 142 V112 C212 92 260 92 260 112 V142" fill="none" stroke="#8f889d" stroke-width="4"/><path d="M224 142 q12 -7 26 0" stroke="#fff" stroke-width="5" fill="none"/>
    <circle cx="284" cy="122" r="22" fill="#d3cddb"/><circle cx="279" cy="117" r="13" fill="#e4dfea"/><path d="M291 134 q7 -4 8 -11" stroke="#a9a2b6" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M0 142 Q90 126 180 140 T360 136 V160 H0 Z" fill="#8cc978"/>
    ${at(
      150,
      152,
      1.15,
      move(
        "hop",
        flip(
          lamb(
            0.6,
            `<g transform="translate(-15 -37)">${[
              [-8, 2, "#ff8fab"],
              [0, -1, "#fff"],
              [8, 2, "#c9a7eb"],
            ]
              .map(([x, y, c]) =>
                at(
                  x,
                  y,
                  0.62,
                  `${[0, 72, 144, 216, 288].map((t) => `<circle cy="-3.6" r="3.2" transform="rotate(${t})" fill="${c}"/>`).join("")}<circle r="2.4" fill="#ffd75a"/>`,
                ),
              )
              .join("")}</g>`,
          ),
        ),
      ),
    )}
    ${at(118, 60, 0.95, move("float", butterfly("#8f6fd8")))}${at(196, 48, 0.75, move("float", butterfly("#ff8f6b"), 1.2))}${at(338, 84, 0.85, move("float", butterfly("#5aa9e0"), 2))}
    ${[
      [22, 154, "#ff6f91"],
      [46, 157, "#ffd75a"],
      [72, 154, "#c17be0"],
      [304, 156, "#ff8f6b"],
      [326, 154, "#ff6f91"],
      [346, 157, "#c17be0"],
    ]
      .map(([x, y, c], i) =>
        at(
          x,
          y,
          1.15,
          move(
            "sway",
            `<path d="M0 0 V-14 M0 -2 Q-7 -5 -7 -12 M0 -2 Q7 -5 7 -11" stroke="#4f9a55" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-7 -26 L-3.5 -22 L0 -28 L3.5 -22 L7 -26 C8 -16 5 -12 0 -12 C-5 -12 -8 -16 -7 -26 Z" fill="${c}"/>`,
            i * 0.6,
          ),
        ),
      )
      .join("")}`,

  freedom: () => `${sky(["#23408c", "#5d7fd0", "#ffd9c4"])}
    ${[
      [70, 34, "#ff8a8f", 0.95],
      [292, 30, "#ffe28a", 1],
      [338, 74, "#ffffff", 0.6],
      [20, 72, "#ffffff", 0.55],
    ]
      .map(([x, y, c, s], i) =>
        at(
          x,
          y,
          s,
          move(
            "burst",
            Array.from(
              { length: 12 },
              (_, k) =>
                `<g transform="rotate(${k * 30})"><path d="M0 -8 V-17" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/><circle cy="-22" r="1.8" fill="${c}"/></g>`,
            ).join(""),
            i * 0.7,
          ),
        ),
      )
      .join("")}
    ${stars([
      [120, 20, 0.28],
      [238, 16, 0.26],
      [180, 12, 0.2],
    ])}
    <path d="M0 124 Q90 98 180 120 T360 114 V160 H0 Z" fill="#7fb98a"/>
    ${at(66, 126, 1, `<path d="M-20 0 V-26 L-2 -38 L16 -26 V0 Z" fill="#fff"/><path d="M-24 -24 L-2 -40 L20 -24" fill="none" stroke="#c94a52" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8 -36 V-52 L-2 -60 L4 -52 V-36" fill="#fff"/><path d="M-9 -51 L-2 -61 L5 -51 Z" fill="#c94a52"/><path d="M-2 -70 V-61 M-5 -67 H1" stroke="#7a5238" stroke-width="1.8"/><path d="M-6 0 V-10 C-6 -15 2 -15 2 -10 V0 Z" fill="#8a5a3c"/><path d="M-16 -9 v-6 q3 -4 6 0 v6 Z M6 -9 v-6 q3 -4 6 0 v6 Z" fill="#ffd75a"/>`)}
    <path d="M0 142 Q90 128 180 140 T360 136 V160 H0 Z" fill="#5fa36f"/>
    <path d="M136 146 V62 M226 146 V62" stroke="#8a5a3c" stroke-width="8" stroke-linecap="round"/><path d="M126 62 H236" stroke="#a56f49" stroke-width="9" stroke-linecap="round"/>
    ${at(181, 64, 1.45, move("swing", bell))}
    ${at(290, 124, 1.2, move("hop", eaglet, 0.5))}
    ${at(110, 46, 0.95, move("float", flip(dove(0.4, true)), 0.8))}
    ${flowers([
      [16, 154, 1, "#e0404a"],
      [38, 158, 1.1, "#fff"],
      [60, 155, 1, "#5b8def"],
      [92, 158, 1, "#e0404a"],
      [116, 156, 0.9, "#fff"],
      [244, 158, 0.95, "#5b8def"],
      [330, 156, 1, "#fff"],
      [350, 158, 1, "#e0404a"],
    ])}`,

  thanksgiving: () => `${sky(["#ffb55e", "#ffd58c", "#fff0c4"])}
    <g transform="translate(180 96)">${move("spin", Array.from({ length: 12 }, (_, i) => `<path d="M-8 -230 L0 0 L8 -230 Z" transform="rotate(${i * 30})" fill="#fff7d8" opacity=".38"/>`).join(""))}</g>
    <path d="M0 118 Q80 88 170 112 T360 104 V160 H0 Z" fill="#e39a45"/>
    ${[
      [34, 116, 1.05, "#d9552b"],
      [326, 110, 1.15, "#c8452f"],
      [288, 112, 0.75, "#efa13a"],
    ]
      .map(([x, y, s, c], i) =>
        at(
          x,
          y,
          s,
          `<path d="M0 0 V-24" stroke="#7c4c2c" stroke-width="6"/>${move(
            "sway",
            `${dots(
              [
                [-14, -34],
                [14, -34],
                [0, -46],
                [0, -30],
                [-9, -44],
                [10, -45],
              ],
              13,
              c,
            )}${dots(
              [
                [-8, -42],
                [8, -36],
                [-14, -30],
              ],
              4,
              "#ffd27a",
            )}`,
            i,
          )}`,
        ),
      )
      .join("")}
    <path d="M0 138 Q90 122 180 136 T360 132 V160 H0 Z" fill="#c9743a"/>
    ${[
      [86, 146],
      [98, 149],
      [110, 146],
      [252, 146],
      [264, 149],
      [276, 146],
    ]
      .map(([x, y], i) => at(x, y, 1.1, move("sway", wheat, i * 0.5)))
      .join("")}
    ${at(180, 113, 1.32, move("hop", turkey))}
    ${at(72, 154, 1.15, move("hop", pumpkin, 0.9))}${at(44, 157, 0.7, move("hop", pumpkin, 0.3))}
    ${at(304, 156, 1.25, basket)}
    ${[
      [30, 20, "#d9552b"],
      [96, 46, "#c8452f"],
      [150, 14, "#efa13a"],
      [236, 32, "#d9552b"],
      [284, 14, "#a8324a"],
      [340, 44, "#efa13a"],
    ]
      .map(([x, y, c], i) =>
        at(
          x,
          y,
          0.8,
          move(
            "leaf",
            `<path d="M0 -10 C7 -5 7 5 0 10 C-7 5 -7 -5 0 -10 Z M0 6 V14" fill="${c}" stroke="${c}" stroke-width="1.4"/><path d="M0 -6 V9" stroke="#fff" stroke-width=".9" opacity=".5"/>`,
            i * 1.2,
          ),
        ),
      )
      .join("")}`,
};

// A season with its own artwork (season-art.js) uses that instead.
export const seasonScene = (id) =>
  hasArt(id)
    ? holidayScene(id)
    : `<svg class="season-scene" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCENES[id]()}</svg>`;

// One character for each season: [its picture, the box it fits in].
const HEROES = {
  love: () => [move("float", angel({ skin: "#ffd9bd", hair: "#e8b04f" })), "-34 -48 68 84"],
  christmas: () => [move("twinkle", starFriend), "-24 -24 48 48"],
  easter: () => [move("hop", lamb(0.6)), "-40 -52 68 60"],
  freedom: () => [move("hop", eaglet), "-34 -46 94 76"],
  thanksgiving: () => [move("hop", turkey), "-44 -42 88 78"],
};
export function seasonHero(id) {
  if (hasArt(id)) return holidayHero(id);
  const [art, box] = HEROES[id]();
  return `<svg class="season-hero" viewBox="${box}" aria-hidden="true">${art}</svg>`;
}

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
