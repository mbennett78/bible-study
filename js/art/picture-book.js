// A picture book page by page, for the kids' look: painted characters (img/kids) in a scene, with
// small movements. A story is a list of pages that follow one another, so a child can watch while
// someone reads. Phones fetch only the pictures of the story on the screen, when it comes near.
// styles/picture-book.css does the moving; without it, the book rests open at one still page.

import { actTogether } from "./acting.js";
import { FACES } from "./faces.js";
import { comeNear, inGroups, lookCloser } from "./camera.js";
import { signsOfLife } from "./living-places.js";
import { tear } from "./scenery.js";

// Characters whose file holds three poses side by side: looking, talking, eyes closed. The poses are
// one drawing with only the face changed; two different drawings would make the whole body jump.
const POSES = new Set(["daniel_worried", "goliath", "lion_fierce", "lion_calm"]);
// These hold two: eyes open, eyes closed. So does every worried or sad face, "<name>_sad".
const TWO_POSES = new Set([
  "david_ready", "david_glad", "man_blue_jar", "youth_rust_scroll", "joshua_old", "caleb_old", "boy_king_joash", "man_green_patched", "youth_rust_patched", "aaron_priest",
  "paul_speaking", "peter_reaching", "peter_kneeling", "peter_kneeling_sorry",
  "david_with_bread", "job_sick_kneeling", "wise_man_green", "wise_man_red",
  "noah_calm", "noah_nervous", "noah_angry", "noahs_wife_calm", "noahs_wife_nervous", "noahs_wife_basket", "noah_daughter_rose_basket", "noah_son_gold_basket", "noah_son_blue_calm", "noah_son_blue_nervous", "noah_son_blue_frightened", "noah_daughter_teal_calm", "noah_daughter_teal_nervous", "noah_son_gold_calm", "noah_son_gold_nervous", "noah_son_gold_embarrassed", "noah_daughter_rose_calm", "noah_daughter_rose_nervous", "noah_son_green_calm", "noah_son_green_nervous", "noah_son_green_frightened", "noah_daughter_green_calm", "noah_daughter_green_nervous", "david_frightened", "david_nervous", "esther_frightened", "esther_nervous", "mary_nervous", "mary_frightened",
  "gideon_wrings", "naaman", "naaman_ill", "naaman_angry", "joseph_egypt_serious", "paul_angry", "paul_blind", "fox", "ox", "pig_adult", "piglet", "cow_thin", "man_green_angry", "isaiah", "nicodemus", "abraham", "adam", "adam_bare", "eve_bare", "eve_with_fruit", "adam_skins", "eve_skins", "eve_empty_hands", "angel", "camel", "camel_saddled", "cow", "daniel", "daniel_afraid", "daniel_joyful", "daniel_kneeling", "daniel_standing", "daniel_troubled", "david", "babylon_harp", "levite_harp", "deborah", "donkey", "donkey_saddled", "donkey_worried", "donkey_foal", "elder_red", "father_red", "rich_young_man", "elijah", "elisha", "gideon", "gideon_worried", "esther", "ethiopian_eunuch", "eve", "goat", "horse",
  "paul_riding", "samuel_old", "spy_blue", "isaac", "ezekiel", "jacob", "jesus", "jesus_boy", "jesus_manger", "job", "job_kneeling", "john_the_baptist", "jonah", "jonah_angry", "joseph", "joseph_old", "joseph_colorful_coat", "joseph_egypt", "joshua", "joshua_angry", "joshua_puzzled", "king_red", "king_red_angry", "lamb", "leah", "lion", "man_blue", "man_blue_angry", "man_green",
  "friend_red", "friend_gold", "friend_gold_worried",
  "shepherd_red",
  "shepherd_blue",
  "shepherd_old", "mary", "mary_magdalene", "mordecai_royal", "paul_calm", "ox_flowers", "jeremiah", "ebed_melech_rope", "aaron_priest_blooms", "king_arm_out", "king_holding_scepter", "moses", "moses_written_tablets", "noah", "paul", "peter", "peter_open", "queen_of_sheba", "rachel", "rebekah", "ruth", "samuel_boy", "sarah", "saul_angry", "solomon", "solomon_arm_out", "king_red_arm_out", "timothy", "whale", "youth_rust",
]);
// Drawn from the waist up, so they stand at the very front, cut off by the edge of the scene.
const HALF = new Set(["deborah", "hannah", "leah", "mary_magdalene", "miriam", "naomi", "rachel", "rebekah", "ruth", "sarah"]);

// Small movements that these always have, so no page is quite still: animals shift their feet and nod,
// plants stir in the wind, hanging grapes swing. Any other movement a page asks for comes first.
const ANIMALS = new Set(["camel", "camel_saddled", "cow", "donkey", "donkey_saddled", "donkey_foal", "fox", "goat", "horse", "lamb", "ox", "pig_adult", "piglet"]);
// These also come in two parts, <name>_body and <name>_head, so they look around, sniff and look up. Where the
// head turns on the neck, in percent from the left and the top; -1: the animal looks to the left.
const NECKS = { lamb: [48, 52], cow: [62, 50], ox: [62, 48], donkey: [51, 55], donkey_saddled: [52, 66], goat: [59, 47], camel: [31, 39, -1], camel_saddled: [31, 44, -1], horse: [59, 52], donkey_foal: [59, 55] };
const PLANTS = new Set(["fig_tree", "fig_tree_leaves", "fruit_tree", "grapevine_growing", "grass", "olive_tree", "palm_tree", "papyrus_reeds", "wheat_and_barley", "wildflowers"]);
const movement = (name, loop) => {
  if (NECKS[name] && loop === "breathe") return "";
  if (ANIMALS.has(name) && loop === "breathe") return "nod";
  if (loop) return loop;
  if (PLANTS.has(name)) return "stir";
  return { grapevine: "swing", campfire: "flicker" }[name] || "";
};

const num = (n) => Number(n.toFixed(2));
// Where something is at one moment: [x, y, opacity, scale, turn], from where it was placed. A group may
// also give a waterline: what is below that height in the scene is under the water and isn't seen.
const pose = ([x = 0, y = 0, opacity = 1, scale = 1, turn = 0, waterline]) =>
  `transform: translate(calc(var(--u) * ${x}), calc(var(--u) * ${y})) scale(${scale}) rotate(${turn}deg); opacity: ${opacity};${waterline === undefined ? "" : ` clip-path: inset(-10% -10% ${num(100 - waterline / 2)}% -10%);`}`;

// One picture on a page, standing at (x, y) in the 360 x 200 scene, `size` tall.
// Options: flip (face the other way), loop (a small movement of its own, see picture-book.css),
// small (less than its size, in a strip: see inTurn),
// wait (seconds before it, so a crowd doesn't move as one), still (hold the first pose), shade
// asleep (hold the closed eyes), shade (false for things in the air), wide (for the 480 x 400 places), and at: a timeline through the
// page, { "percent" or "from-to": [x, y, opacity, scale, turn] }. With it: around ([x, y], the point it turns
// about; the feet unless given), pace ("linear" for one steady move drawn in many small steps) and held (how it
// looks when pictures are kept still, if not the way it ends).
// mood: "cry" (a small tear), "blush" (angry or embarrassed), "pale" (sick) or "mending" (pale at first,
// then well). Always faint; js/art/faces.js says where the cheeks are.
export const put = (name, x, y, size, options = {}) => ({ name, x, y, size, ...options });
// Someone standing at x, breathing, each in their own time.
export const someone = (name, x, options = {}) => {
  const [y, size] = HALF.has(name.replace("_sad", "")) ? [204, 112] : [187, 108];
  return put(name, x, options.y || y, options.size || size, { loop: "breathe", wait: (x * 0.037) % 6, ...options });
};
// Someone whose face changes on the page, from one drawing to another of the same body, so only the
// eyebrows and mouth move. at: when, in percent of the page.
export const changes = (name, later, x, at = 40, { mood, ...options } = {}) => [
  someone(name, x, options),
  someone(later, x, { ...options, mood, shade: false, at: { [`0-${at}`]: [0, 0, 0], [`${at + 9}-100`]: [0, 0, 1] } }),
];
// Something drawn in code, the size of the whole scene: a hill, a wall, a beam of light.
export const paint = (svg, options = {}) => ({ svg, ...options });
// Parts that move as one, such as a whole scene that shakes. within: shows them only inside this shape,
// [[x, y], ...], so people can go behind a hill.
export const together = (parts, options = {}) => ({ group: parts, ...options });
// Drawings that take turns in one place, such as the legs of a walking animal or a door as it swings.
// They lie side by side in one strip, so a phone has one moving piece and not one for each.
// looks: pictures made with put(), all in one place, or drawings. turns: [[second, which look], ...];
// every: seconds a look shows, when they go round and round. held: the look when nothing moves.
export const inTurn = (seconds, looks, { turns, every, held = 0, ...options }) => ({ looks, turns, every, seconds, heldLook: held, ...options });
// A painted place that fills the scene behind everyone (img/kids/place_<name>.webp).
// hush: a sad scene, held completely still. at: a second look of the place, fading in over the first.
export const backdrop = (place, { hush = false, ...options } = {}) => ({ place, hush, ...options });

function cheeks(name, mood) {
  const face = FACES[name.replace("_sad", "")];
  if (!mood || !face) return "";
  const [x1, y1, x2, y2] = face;
  const mark = (kind, x, y, w, h) => `<i class="pb-${kind}" style="left:${num(x - w / 2)}%;top:${num(y)}%;width:${num(w)}%;height:${num(h)}%"></i>`;
  const apart = x2 - x1;
  if (mood === "cry") return `<svg class="pb-tear" viewBox="-2 0 4 4.4" style="left:${num(x1 - apart * 0.1 - 1.3)}%;top:${num(y1)}%;width:2.6%;height:2.9%">${tear(0, 0)}</svg>`;
  if (mood === "blush") return mark("blush", x1 - apart * 0.1, y1 - 1, apart * 0.75, 8) + mark("blush", x2 + apart * 0.05, y2 - 1, apart * 0.6, 8);
  return mark(mood, (x1 + x2) / 2, (y1 + y2) / 2 - apart, apart * 2.4, apart * 1.9);
}

function picture({ name, x, y, size, small, flip, still, asleep, shade = true, wide, loop, mood, wait = (x * 0.053) % 5 }) {
  const width = wide ? size * 1.2 : size;
  const box = `left:${num((x - width / 2) / 3.6)}%;top:${num((y - size) / 2)}%;width:${num(width / 3.6)}%;height:${num(size / 2)}%;`;
  const moves = movement(name, loop);
  const two = TWO_POSES.has(name) || name.endsWith("_sad");
  const poses = two || POSES.has(name) ? ` poses${two ? " two" : ""}${asleep ? " asleep" : still ? " held" : ""}` : "";
  const drawn = (file) => `<img src="img/kids/${file}.webp" alt="" loading="lazy" decoding="async" style="--wait:${-wait}s">`;
  const [across, down, way = 1] = (loop === "breathe" && NECKS[name]) || [];
  const art = across
    ? `<span class="pb-look whole${flip ? " flip" : ""}">${drawn(`${name}_body`)}<span class="pb-head poses two${asleep ? " asleep" : still ? " held" : ""}" style="transform-origin:${across}% ${down}%;--way:${way};animation-delay:${-wait * 2}s">${drawn(`${name}_head`)}</span></span>`
    : `<span class="pb-look${flip ? " flip" : ""}${poses}">${drawn(name)}${cheeks(name, mood)}</span>`;
  return { box, art: `<span class="pb-move${moves ? ` do-${moves}` : ""}" style="animation-delay:${-wait}s${small ? `;transform:scale(${num(small)});transform-origin:50% 100%` : ""}">${art}</span>`, shade };
}

// Shapes drawn in code, the size of the whole scene.
// The colors in a drawing have names (scenery.js). Each time it is drawn they get new ones: a drawing
// that takes its colors from a copy on a hidden page would be empty.
let drawn = 0;
const ownColors = (svg) => (drawn++, svg.replace(/\bpbf\d+/g, `$&-${drawn}`));
const scene = (svg, loop, [x, y, w, h] = SCENE) => `<svg class="pb-move${loop ? ` do-${loop}` : ""}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${ownColors(svg)}</svg>`;

// The space a small drawing needs, [x, y, wide, high], or the whole scene when that can't be read from it.
// A phone keeps a picture in memory for every part that moves, so a drop of water gets one its own size.
const SCENE = [0, 0, 360, 200];
// A drawing that was moved, sized or turned as a whole: "translate(x y) scale(s) rotate(turn)".
const MOVED = /^(<defs>(?:(?!<\/defs>).)*<\/defs>)?<g transform="translate\((-?[\d.]+) (-?[\d.]+)\)(?: scale\(([\d.]+)\))?(?: rotate\((-?[\d.]+)\))?"[^>]*>(.*)<\/g>$/s;
const oneGroup = (inside) => {
  let deep = 0;
  for (const [, ends, closed] of inside.matchAll(/<(\/?)g\b[^>]*?(\/?)>/g)) {
    if (!closed) deep += ends ? -1 : 1;
    if (deep < 0) return false;
  }
  return deep === 0;
};
const PLAIN = /^(<\/?(path|circle|ellipse|rect|image|g|defs|radialGradient|linearGradient|stop)\b[^<>]*>)+$/;
export function space(svg) {
  const moved = svg.match(MOVED);
  if (moved && oneGroup(moved[6])) {
    const [mx, my, size, turn] = [Number(moved[2]), Number(moved[3]), Number(moved[4] || 1), (Number(moved[5] || 0) * Math.PI) / 180];
    const box = space(moved[6]);
    if (box === SCENE) return SCENE;
    const [left, top, wide, high] = box;
    const corners = [[left, top], [left + wide, top], [left, top + high], [left + wide, top + high]].map(([x, y]) => [mx + size * (x * Math.cos(turn) - y * Math.sin(turn)), my + size * (x * Math.sin(turn) + y * Math.cos(turn))]);
    const [xs, ys] = [corners.map(([x]) => x), corners.map(([, y]) => y)];
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
  }
  // An ellipse turned about its own middle needs no more than a circle round it.
  svg = svg.replace(/(<ellipse cx="([^"]+)" cy="([^"]+)" rx="([^"]+)" ry=")([^"]+)" transform="rotate\(-?[\d.]+ \2 \3\)"/g, (_, start, x, y, wide, high) => `${start}${Math.max(wide, high)}"`);
  if (!PLAIN.test(svg) || /filter|class=|style=/.test(svg) || /transform="(?!rotate\(-?[\d.]+\)")/.test(svg)) return SCENE;
  const [xs, ys] = [[], []];
  const add = (x, y, rx = 0, ry = rx) => {
    xs.push(x - rx, x + rx);
    ys.push(y - ry, y + ry);
  };
  for (const [tag, kind] of svg.matchAll(/<(path|circle|ellipse|rect|image)\b[^>]*>/g)) {
    const read = (name) => Number(tag.match(new RegExp(` ${name}="([^"]*)"`))?.[1]);
    if (kind === "circle") add(read("cx"), read("cy"), read("r"));
    if (kind === "ellipse") add(read("cx"), read("cy"), read("rx"), read("ry"));
    if (kind === "rect" || kind === "image") {
      const [x, y] = [read("x") || 0, read("y") || 0];
      add(x, y);
      add(x + read("width"), y + read("height"));
    }
    if (kind !== "path") continue;
    const line = tag.match(/ d="([^"]*)"/)?.[1] || "";
    let [px, py] = [0, 0];
    for (const [, letter, places] of line.matchAll(/([a-z])([^a-z]*)/gi)) {
      const turn = letter.toUpperCase();
      const by = { M: 2, L: 2, T: 2, H: 1, V: 1, Q: 4, S: 4, C: 6, A: 7, Z: 1 }[turn];
      if (!by) return SCENE;
      const n = (places.match(/-?\d*\.?\d+/g) || []).map(Number);
      const [ox, oy] = letter === turn ? [() => 0, () => 0] : [() => px, () => py]; // small letters go on from the last place
      for (let i = 0; i + by <= n.length; i += by) {
        const step = n.slice(i, i + by);
        if (turn === "H" || turn === "V") [px, py] = turn === "H" ? [ox() + step[0], py] : [px, oy() + step[0]];
        else {
          const around = turn === "A" ? step.slice(5) : step;
          const points = around.flatMap((_, k) => (k % 2 ? [] : [[ox() + around[k], oy() + around[k + 1]]]));
          points.forEach(([x, y]) => add(x, y, turn === "A" ? step[0] * 2 : turn === "T" ? 12 : 0));
          [px, py] = points.at(-1);
        }
        add(px, py);
      }
    }
  }
  if (/transform=/.test(svg)) { // turned about 0, 0
    const far = Math.max(...xs.map(Math.abs)) + Math.max(...ys.map(Math.abs));
    xs.push(-far, far);
    ys.push(-far, far);
  }
  const edge = 1 + Math.max(0, ...[...svg.matchAll(/stroke-width="([\d.]+)"/g)].map(([, wide]) => wide / 2));
  const [left, top] = [Math.min(...xs) - edge, Math.min(...ys) - edge];
  const [wide, high] = [Math.max(...xs) + edge - left, Math.max(...ys) + edge - top];
  return wide * high < 36000 ? [left, top, wide, high].map((n) => Number(num(n))) : SCENE;
}

function drawing({ svg, loop, at, within }) {
  const dips = Object.values(at || {}).some((look) => look.length > 5); // a waterline is a height in the scene
  const area = !loop && !within && !dips ? space(svg) : SCENE;
  if (area === SCENE) return { art: scene(svg, loop) };
  return { area, box: areaBox(area), art: scene(svg, loop, area) };
}
const areaBox = ([x, y, w, h]) => `left:${num(x / 3.6)}%;top:${num(y / 2)}%;width:${num(w / 3.6)}%;height:${num(h / 2)}%;`;

// A sign of life in a painted place (living-places.js): light over the whole scene, or something small
// with its own area. piece: that part of the painting itself, which stirs about the point it hangs from.
// full: enough is moving on the page already.
const howMany = (parts) => parts.reduce((n, { group }) => n + (group ? howMany(group) : 1), 0);
function alive([svg, loop, area, pivot], { place, hush }, k, full) {
  if (!area) return scene(svg, loop);
  if ((hush && loop !== "lids") || (full && loop)) return "";
  const [x, y, w, h] = area;
  if (svg) return `<div class="pb-part" style="${areaBox(area)}${loop === "lids" ? `--wait:${-num((k * 3.7) % 5.6)}s` : ""}">${scene(svg, loop, area)}</div>`;
  const at = `url(img/kids/place_${place}.webp) ${num((x * 100) / (360 - w))}% ${num((y * 100) / (200 - h))}% / ${num(36000 / w)}% ${num(20000 / h)}% no-repeat`;
  const [ax, ay] = pivot || [x + w / 2, y];
  return `<div class="pb-part" style="${areaBox(area)}"><i class="pb-move pb-piece${loop === "hang" ? " cloth" : ""} do-${loop}" style="background:${at};transform-origin:${num(((ax - x) * 100) / w)}% ${num(((ay - y) * 100) / h)}%"></i></div>`;
}

// Drawings in turn (inTurn): a strip that is moved along behind a window.
function strip({ looks, turns, every, seconds, heldLook }, css, { start, share, runs }) {
  const wide = 100 / looks.length;
  const boxes = looks.map((look) => (look.svg ? space(look.svg) : null));
  const area = boxes[0] && [0, 1, 2, 3].map((k) => (k < 2 ? Math.min(...boxes.map((b) => b[k])) : Math.max(...boxes.map((b) => b[k - 2] + b[k])) - Math.min(...boxes.map((b) => b[k - 2]))));
  const shown = looks.map((look, i) => `<span class="pb-window" style="left:${num(i * wide)}%;width:${num(wide)}%">${area ? scene(look.svg, "", area) : picture(look).art}</span>`).join("");
  const slide = (i) => `transform: translateX(${num(-i * wide)}%);`;
  if (every) css.add(`@keyframes ${css.id}-turns { ${looks.map((_, i) => `${num(i * wide)}% { ${slide(i)} }`).join(" ")} }\n[data-graphics="full"] ${css.when}.${css.id}-turns { animation: ${css.id}-turns ${num(every * looks.length)}s step-end infinite; }\n`);
  else css.add(`@keyframes ${css.id}-turns { ${turns.map(([t, i]) => `${num(start + (share * t) / seconds)}% { ${slide(i)} }`).join(" ")} }\n[data-graphics="full"] ${css.when}.${css.id}-turns { animation: ${css.id}-turns ${runs.replace("ease-in-out", "step-end")}; }\n`);
  const first = area ? { area, box: areaBox(area) } : picture(looks[0]);
  return { ...first, shade: area ? false : looks[0].shade !== false, art: `<span class="pb-window"><span class="pb-strip ${css.id}-turns" style="width:${looks.length * 100}%;${slide(heldLook)}">${shown}</span></span>` };
}

// One drawing takes the place of another where it stands (a new pose, or a thing picked up): the new one
// comes up over the old one, and only then the old one goes, so it is never a sudden change and nobody
// turns see-through. looks: a part's timeline, all in one place. seconds: how long the page is.
const [COMES_UP, WAITS, GOES] = [0.22, 0.14, 0.2]; // seconds
function changesSoftly(looks, seconds) {
  const [[, [x0 = 0, y0 = 0, , size0 = 1, turn0 = 0]]] = looks;
  if (!looks.every(([range, [x = 0, y = 0, shows = 1, size = 1, turn = 0]]) => !range.includes("-") && (shows === 0 || shows === 1) && x === x0 && y === y0 && size === size0 && turn === turn0)) return looks;
  const percent = (s) => (s * 100) / seconds;
  const shows = (i) => looks[i][1][2] ?? 1;
  const time = (i) => parseFloat(looks[i][0]);
  return looks.flatMap(([range, look], i) => {
    const before = i > 0 && shows(i - 1) !== shows(i) && time(i) - time(i - 1) < percent(0.1);
    if (!before) return [[range, look]];
    const from = time(i - 1);
    const room = (i + 1 < looks.length ? time(i + 1) : 100) - from;
    const [stays, done] = shows(i) ? [0, COMES_UP] : [WAITS, WAITS + GOES];
    if (percent(done) >= room) return [[range, look]];
    return [...(stays ? [[`${num(from + percent(stays))}`, looks[i - 1][1]]] : []), [`${num(from + percent(done))}`, look]];
  });
}

// The parts of one page. Their moves become styles, given to `addCss`; start and share are the page's
// place in the whole loop, in percent, and runs says how the moves play.
function drawParts(id, parts, addCss, { start = 0, share = 100, runs, when = "" }) {
  return parts.map((item, i) => {
    const group = item.group && drawParts(`${id}-${i}`, item.group, addCss, { start, share, runs, when }).join("");
    const place = item.place && `<img class="pb-place${item.hush ? " hush" : ""}" src="img/kids/place_${item.place}.webp" alt="" loading="lazy" decoding="async">`;
    if (place && !item.at) {
      const signs = signsOfLife(item.place).map((sign, k) => alive(sign, item, k, howMany(parts) > 11)).join("");
      return signs ? `<div class="pb-part pb-scene${item.hush ? " hush" : ""}">${place}${signs}</div>` : place;
    }
      const { box = "", art, shade, area } = group ? { art: group } : place ? { art: place } : item.svg ? drawing(item) : item.looks ? strip(item, { id: `${id}-${i}`, when, add: addCss }, { start, share, runs }) : picture(item);
      const written = Object.entries(item.at || {}).sort(([a], [b]) => parseFloat(a) - parseFloat(b));
      const looks = item.name && when && written.length ? changesSoftly(written, parseFloat(runs)) : written;
      const times = looks.some(([, look]) => pose(look) !== pose(looks[0][1])) ? looks : []; // some only stand in another place
      if (times.length) {
        const during = (range) => range.split("-").map((n) => `${num(start + (share * n) / 100)}%`).join(", ");
        addCss(`@keyframes ${id}-${i} { ${times.map(([range, at]) => `${during(range)} { ${pose(at)} }`).join(" ")} }\n`);
        addCss(`[data-graphics="full"] ${when}.${id}-${i} { animation: ${id}-${i} ${item.pace ? runs.replace("ease-in-out", item.pace) : runs}; }\n`);
      }
      const end = looks.length ? pose((times.length && item.held) || looks.at(-1)[1]) : "";
      const [ax, ay] = item.around || (area ? [180, 192] : []);
      const [left, top, wide, high] = area || SCENE;
      const about = item.around || area ? ` transform-origin: ${num(((ax - left) * 100) / wide)}% ${num(((ay - top) * 100) / high)}%;` : "";
      const inside = item.within ? ` clip-path: polygon(${item.within.map(([x, y]) => `${num(x / 3.6)}% ${num(y / 2)}%`).join(", ")});` : "";
      return `<div class="pb-part ${id}-${i}${shade ? " shade" : ""}" style="${box}${end}${about}${inside}">${art}</div>`;
    });
}

// name: short and unique, for the style names. pages: { seconds, parts }. rest: the page shown when
// nothing moves (the last unless given).
export function pictureBook(name, label, pages, rest = pages.length - 1) {
  const total = pages.reduce((sum, page) => sum + page.seconds, 0);
  let css = "";
  let from = 0;
  const sheets = pages.map(({ seconds, parts }, p) => {
    const start = (from / total) * 100;
    const share = (seconds / total) * 100;
    from += seconds;
    const fade = 70 / total; // .7 seconds
    const id = `${name}-${p}`;
    // Each page fades in over the one before, and leaves once the next one covers it.
    const last = p === pages.length - 1;
    const steps = [
      ...(p ? [`0%, ${num(start)}% { opacity: 0; visibility: hidden; }`, `${num(start + fade)}%`] : ["0%"]),
      ...(last ? ["100% { opacity: 1; visibility: visible; }"] : [`${num(start + share + fade)}% { opacity: 1; visibility: visible; }`, `${num(start + share + fade + 0.01)}%, 100% { opacity: 0; visibility: hidden; }`]),
    ];
    css += `@keyframes ${id} { ${steps.join(", ").replaceAll("}, ", "} ")} }\n`;
    css += `[data-graphics="full"] .${id} { animation: ${id} ${total}s linear infinite; }\n`;
    const inside = drawParts(id, parts, (line) => (css += line), { start, share, runs: `${total}s ease-in-out infinite` });
    return `<div class="pb-page ${id}${p === rest ? " rest" : ""}">${inside.join("")}</div>`;
  });
  return `<div class="picture-book passage-art" role="img" aria-label="${label}"><style>@media (prefers-reduced-motion: no-preference) {\n${css}}</style>${sheets.join("\n")}</div>`;
}

// Gives a chapter's extra pages (js/art/pages-more-scenes.js), once they are loaded.
let moreScenes = () => ({ starts: {}, pages: [] });
export const joinScenes = (scenes) => (moreScenes = scenes);

// Which pages a storybook draws. The library needs only the words of each page (none), and one page for a
// cover, and there are hundreds of books: drawing them all would keep a phone waiting for seconds.
let wanted = () => true;
export const drawsNothing = () => wanted === none;
const none = () => false;
export function drawOnly(page, work) {
  const before = wanted;
  wanted = page === null ? none : (p) => p === page;
  try {
    return work();
  } finally {
    wanted = before;
  }
}

// A storybook a child turns page by page (js/screens/story-book.js). Each page also says which verse
// it starts from, and its words. A story told in more than one chapter gives a verse for each one,
// { "MAT.28": 1, "MRK.16": 1 }, and a chapter with only one page of it plays the whole story instead.
// Each page plays once when it opens, and then only breathes and blinks. A page with blood or death may
// give a gentler picture too (gentle: parts), which the "Gentler picture" button shows instead.
export function storybook(chapter, name, label, pages, rest) {
  const { starts, pages: more } = moreScenes(chapter);
  const startOf = ({ from, joins }) => {
    const verse = typeof from === "object" ? from[chapter] : from;
    return joins ? verse : starts[verse] || verse;
  };
  const here = pages.length ? [...more, ...pages].filter(startOf).sort((a, b) => startOf(a) - startOf(b)) : [];
  if (here.length < 2 && drawsNothing()) return here.length ? `<!--told:${here[0].words}-->` : "";
  if (here.length < 2) {
    // With a single page, its words go under the picture (kidsStory in js/art/art.js reads them).
    const told = here.length ? `<!--told:${here[0].words}-->` : "";
    const acted = pages.map((page) => ({ ...page, parts: actTogether(page.parts, page.seconds) }));
    return pictureBook(name, label, acted, rest) + told;
  }
  let css = "";
  const seen = {};
  let whole; // the place that the page before showed as a whole
  const sheets = here.map((page, p) => {
    const painting = page.parts[0]?.place;
    const parts = comeNear(lookCloser(inGroups(page.parts), seen[painting] || 0), whole === painting);
    whole = parts[0]?.place;
    seen[painting] = (seen[painting] || 0) + 1;
    const id = `${name}-${p}`;
    const runs = `${page.seconds || 8}s ease-in-out both`;
    const draw = (parts, name) => drawParts(name, actTogether(parts, page.seconds || 8), (line) => (css += line), { runs, when: ".now " }).join("");
    const inside = !wanted(p)
      ? ""
      : page.gentle
      ? `<div class="pb-told">${draw(parts, id)}</div><div class="pb-gentle">${draw(page.gentle, `${id}g`)}</div>`
      : draw(parts, id);
    // A long verse can have more than one page.
    const last = p + 1 < here.length ? Math.max(startOf(page), startOf(here[p + 1]) - 1) : 999;
    return `<div class="pb-page ${id}${p ? "" : " now"}" data-from="${p ? startOf(page) : 1}" data-to="${last}" data-words="${page.words}">${inside}</div>`;
  });
  return `<div class="picture-book turning passage-art" role="img" aria-label="${label}"><style>@media (prefers-reduced-motion: no-preference) {\n${css}}</style>${sheets.join("\n")}</div>`;
}

// A chapter with one picture: a letter, a teaching, or one moment.
export const onePicture = (label, words, place, options) => (chapter) =>
  storybook(chapter, place, label, [{ from: 1, words, seconds: 11, parts: [backdrop(place, options)] }]);
