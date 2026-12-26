// Tools for making a moving story (js/art/moving-stories.js). A story is a list of parts. Each part
// is drawn once, then follows its own timeline of places, so a phone only slides and fades it.
import { defs, g, person, stick } from "./storybook.js";

// A sticker, with its white edge. Every story's first part holds the shared effects, named "mv".
export const effects = () => defs("mv") + `<defs><filter id="mvmist" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="4"/></filter></defs>`;
export const sticker = (inner) => stick("mv", inner);
// A soft cloud or a soft light, with room around it so its edges fade out all the way.
export const puff = (x, y, s, color) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#mvmist)" fill="${color}"><ellipse rx="34" ry="11"/><ellipse cx="-12" cy="-8" rx="16" ry="11"/><ellipse cx="10" cy="-11" rx="19" ry="14"/></g>`;
export const light = (x, y, rx, ry, color, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" opacity="${o}" filter="url(#mvmist)"/>`;

// One part. box: [x, y, w, h], the piece of the 360 x 200 picture it covers (null for all of it).
// at: its timeline, { "percent" or "from-to": [x, y, opacity, scale, turn] }, from where it is drawn.
// Options: loop (a small movement of its own, from styles/moving-stories.css), pace (seconds for the
// loop), wait (seconds before it), pivot, ease, and rest (where it is in the still picture; the end
// of its timeline unless given).
export const part = (box, art, at = null, options = {}) => ({ box, art, at, ...options });

// A person as a part, with feet at (x, y).
export const who = (x, y, s, look, at, options = {}) => {
  const wide = (options.wide || 40) * s;
  return part([x - wide, y - 122 * s, wide * 2, 128 * s], sticker(g(x, y, s, person(look)) + (options.also || "")), at, { pivot: "50% 95%", ...options });
};

const place = ([x = 0, y = 0, , scale = 1, turn = 0]) => `translate(calc(var(--u) * ${x}), calc(var(--u) * ${y}))${scale === 1 ? "" : ` scale(${scale})`}${turn ? ` rotate(${turn}deg)` : ""}`;
const look = (p) => `transform: ${place(p)}; opacity: ${p[2] ?? 1};`;
const num = (n) => Number(n.toFixed(2));

export function story(name, seconds, label, parts) {
  let css = "";
  const body = parts.map(({ box, art, at, loop, pace, wait, pivot, ease = "ease-in-out", rest }, i) => {
    const [x, y, w, h] = box || [0, 0, 360, 200];
    const size = box ? `left:${num(x / 3.6)}%;top:${num(y / 2)}%;width:${num(w / 3.6)}%;height:${num(h / 2)}%;` : "";
    // In order of time (an object lists "20" before "0-10").
    const steps = Object.entries(at || {}).sort(([a], [b]) => parseFloat(a) - parseFloat(b));
    const end = rest || (steps.length ? steps.at(-1)[1] : []);
    if (steps.length) {
      css += `@keyframes ${name}${i} { ${steps.map(([when, p]) => `${when.split("-").map((n) => `${n}%`).join(", ")} { ${look(p)} }`).join(" ")} }\n`;
      css += `[data-graphics="full"] .${name}-${i} { animation: ${name}${i} ${seconds}s ${ease} infinite; }\n`;
    }
    const inner = `<svg class="mv${loop ? ` do-${loop}` : ""}" viewBox="${num(x)} ${num(y)} ${num(w)} ${num(h)}" aria-hidden="true"${pace || wait ? ` style="${pace ? `animation-duration:${pace}s;` : ""}${wait ? `animation-delay:${wait}s;` : ""}"` : ""}>${art}</svg>`;
    return `<div class="mv ${name}-${i}" style="${size}${pivot ? `transform-origin:${pivot};` : ""}${end.length ? look(end) : ""}">${inner}</div>`;
  });
  return `<div class="moving-story passage-art" role="img" aria-label="${label}"><style>@media (prefers-reduced-motion: no-preference) {\n${css}}</style>${body.join("\n")}<div class="mv mv-veil" style="--t:${seconds}s"></div></div>`;
}
