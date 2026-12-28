// The confetti, and how it changes through the year: hearts near Valentine's Day, shamrocks near
// St. Patrick's Day, leaves in the fall, snowflakes in winter, lights at Christmas. The rest of the
// year it falls in the colors of the look someone chose.
import { SHAPES, gameSeason } from "./seasons.js";

// One arm of a snowflake pointing up, with its two little branches, turned six ways.
const ARM = [[-0.8, 0], [-0.8, -4.6], [-3.6, -7.2], [-2.6, -8.3], [-0.8, -6.6], [-0.8, -10], [0.8, -10], [0.8, -6.6], [2.6, -8.3], [3.6, -7.2], [0.8, -4.6], [0.8, 0]]; // prettier-ignore
const turned = ([x, y], degrees) => {
  const t = (degrees * Math.PI) / 180;
  return `${(x * Math.cos(t) - y * Math.sin(t)).toFixed(2)} ${(x * Math.sin(t) + y * Math.cos(t)).toFixed(2)}`;
};
const SNOWFLAKE = [0, 60, 120, 180, 240, 300]
  .map((turn) => `M${ARM.map((point) => turned(point, turn)).join(" L")} Z`)
  .join(" ");

// A Christmas light: a round bulb with its cap on top.
const LIGHT = "M-3 -10 H3 V-6.4 C9 -3 7.6 5 0 10 C-7.6 5 -9 -3 -3 -6.4 Z";

// A shamrock: three heart-shaped leaves and a stem.
const SHAMROCK =
  "M0 0 C-7 -3 -6 -10 -2.6 -9.6 C-1 -9.4 0 -8.2 0 -7.2 C0 -8.2 1 -9.4 2.6 -9.6 C6 -10 7 -3 0 0 Z " +
  "M0 0 C-3 -5 -10 -4 -9.8 -0.6 C-9.7 1 -8.6 2 -7.6 2.2 C-8.4 2.9 -8.8 4.4 -7.8 5.6 C-5.6 8 -1 5 0 0 Z " +
  "M0 0 C3 -5 10 -4 9.8 -0.6 C9.7 1 8.6 2 7.6 2.2 C8.4 2.9 8.8 4.4 7.8 5.6 C5.6 8 1 5 0 0 Z " +
  "M-0.7 0 C-0.4 4 0.4 7 2 10 L3.6 9.4 C1.8 6.6 0.9 3.6 0.7 0 Z";

const CHRISTMAS = {
  shapes: [LIGHT, LIGHT, SHAPES.star, SNOWFLAKE],
  colors: ["#e0404a", "#f4c542", "#3f9d5f", "#5b9be8", "#ffe28a"],
};
const SHAMROCKS = { shapes: [SHAMROCK], colors: ["#2f8f4e", "#57b36a", "#1f6f3c", "#8fd19b", "#f4c542"] };
const LEAVES = { shapes: [SHAPES.leaf], colors: ["#f2a03a", "#d9552b", "#e8b83a", "#a8324a", "#b08d3a"] };
const SNOW = { shapes: [SNOWFLAKE], colors: ["#ffffff", "#bfe0f7", "#8cc4ee", "#5fa3dc", "#dcebf7"] };

// The confetti for a day: { shapes, colors }, or null for plain confetti in the look's own colors.
//   1. St. Patrick's Day week, March 11 to 17.
//   2. The games' own seasons: hearts, petals, stars and leaves; Christmas has its lights.
//   3. Fall leaves from September 22 to November 30, and snowflakes from December to March 10.
export function confettiFor(date, season = gameSeason()) {
  const day = (date.getMonth() + 1) * 100 + date.getDate(); // March 17 is 317
  if (day >= 311 && day <= 317) return SHAMROCKS;
  if (season?.id === "christmas") return CHRISTMAS;
  if (season) return { shapes: [SHAPES[season.shape]], colors: season.colors };
  if (day >= 922 && day <= 1130) return LEAVES;
  if (day >= 1201 || day <= 310) return SNOW;
  return null;
}

// Throws confetti up from the upper middle of a canvas and lets it fall, then calls `done`.
export function dropConfetti(canvas, colors, count, done = () => {}) {
  const today = confettiFor(new Date(globalThis.__today || Date.now()));
  const shapes = today?.shapes.map((d) => new Path2D(d));
  if (today) colors = today.colors;
  const ctx = canvas.getContext("2d"),
    W = innerWidth,
    H = innerHeight;
  canvas.width = W * devicePixelRatio;
  canvas.height = H * devicePixelRatio;
  ctx.scale(devicePixelRatio, devicePixelRatio);
  const one = (list) => list[Math.floor(Math.random() * list.length)];
  const bits = Array.from({ length: count }, () => ({
    x: W / 2 + (Math.random() - 0.5) * 80,
    y: H / 3,
    vx: (Math.random() - 0.5) * 13,
    vy: Math.random() * -13 - 4,
    r: Math.random() * 7 + 4,
    a: Math.random() * 6,
    c: one(colors),
    shape: shapes && one(shapes),
  }));
  let frames = 0;
  (function tick() {
    ctx.clearRect(0, 0, W, H);
    for (const b of bits) {
      b.vy += 0.32;
      b.vx *= 0.99;
      b.x += b.vx;
      b.y += b.vy;
      b.a += b.shape ? 0.07 : 0.2; // shapes turn slowly enough to see what they are
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.a);
      ctx.fillStyle = b.c;
      if (b.shape) {
        ctx.scale(b.r / 8, b.r / 8);
        ctx.fill(b.shape);
      } else ctx.fillRect(-b.r / 2, -b.r / 4, b.r, b.r / 2);
      ctx.restore();
    }
    if (++frames < 170 && canvas.isConnected) requestAnimationFrame(tick);
    else {
      ctx.clearRect(0, 0, W, H);
      done();
    }
  })();
}

// Drops confetti inside a window that's open, which sits above the rest of the app. Skipped when the
// device asks for less motion.
export function confetti(host, colors, count = 140) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = Object.assign(document.createElement("canvas"), { className: "g-confetti" });
  host.append(canvas);
  dropConfetti(canvas, colors, count, () => canvas.remove());
}
