// Gentle motion laid over the painted looks: Holy Land, Mountain Lake, Mountains, Purple Flowers,
// Chapel, Lighthouse, Peacocks, Country Farms, Crosses (the painted one), Woodland Trail, Rose
// Courtyard and Seasonal changes. The paintings themselves never move. Small lights,
// birds, mist and petals are drawn on top, and only when Pictures is set to Lively and the device
// allows motion; otherwise the whole layer is hidden (styles/pictures.css, "Motion over the paintings").

// Each drawing gets its own gradient names, because a gradient inside a hidden page would
// otherwise blank out the copies on the page that shows.
let uid = 0;

// What moves in each painting. Every place is measured on the painting's own pixels.
//   lights, flames, stars  [x, y, size]         lamplight that breathes, flickers or twinkles
//   glints                 [left, right, top, bottom, how many]   sunlight on water
//   birds, clouds, shade   [x, y, size, seconds to cross, head start]
//   mist                   [x, y, size]         a low bank that slides a little and thins out
//   petals, leaves         [x, y]               where each one starts to fall
//   snow, rain, motes      [left, right, top, bottom, how many]
//   smoke                  [x, y]               the top of the chimney or fire
//   beam                   [x, y]               the lighthouse lamp
const MOTION = {
  // Holy Land: David Roberts' paintings
  "jerusalem-south": {
    frame: [1600, 1058],
    clouds: [[300, 240, 1.3, 150, 50], [1150, 300, 1, 190, 130]],
    shade: [[500, 560, 1, 90, 30]],
    birds: [[700, 330, 1, 60, 25], [650, 355, .8, 60, 26], [1100, 280, .8, 75, 8]],
  },
  jerusalem: {
    frame: [1600, 1055],
    clouds: [[400, 220, 1.3, 160, 60], [1200, 270, 1, 200, 140]],
    shade: [[700, 660, 1, 95, 40]],
    birds: [[600, 330, 1, 62, 20], [555, 352, .8, 62, 21]],
    smoke: [[972, 640]],
  },
  tiberias: {
    frame: [1600, 1059],
    clouds: [[500, 250, 1.2, 160, 70]],
    glints: [[900, 1560, 505, 650, 14]],
    birds: [[900, 440, 1, 58, 22], [860, 462, .8, 58, 23], [1250, 340, .8, 70, 50]],
  },
  tabor: {
    frame: [1600, 1132],
    mist: [[820, 500, .9], [700, 560, .7]],
    shade: [[600, 720, 1, 90, 20]],
    birds: [[500, 380, 1, 60, 18], [455, 402, .8, 60, 19], [1100, 330, .8, 72, 48]],
  },
  // Mountain Lake
  classic4: {
    frame: [1600, 1000],
    stars: [[330, 190, 13], [520, 150, 9], [700, 230, 10], [880, 165, 14], [1050, 250, 9], [1190, 160, 11], [420, 290, 8], [1420, 210, 12]],
    mist: [[800, 590, .72], [900, 610, .55]],
    glints: [[470, 1190, 670, 940, 16]],
  },
  // Mountains
  summit: {
    frame: [1600, 900],
    stars: [[160, 130, 12], [380, 100, 9], [560, 170, 10], [790, 110, 13], [980, 160, 9], [1180, 105, 11], [1390, 150, 10], [1500, 95, 8]],
    mist: [[620, 480, .8], [1010, 525, .7], [800, 600, .75]],
    birds: [[600, 285, 1, 64, 24], [552, 306, .8, 64, 25]],
  },
  // Purple Flowers
  golden: {
    frame: [1536, 1024],
    lights: [[401, 288, 210]],
    motes: [[330, 1180, 430, 860, 14]],
    petals: [[250, 330], [420, 250], [1180, 330], [1290, 420]],
    birds: [[700, 250, .9, 66, 24], [660, 268, .7, 66, 25]],
  },
  chapel: {
    frame: [1600, 900],
    lights: [[1149, 485, 62], [1147, 560, 46], [1255, 544, 40], [1303, 544, 40], [1353, 544, 40], [1156, 263, 40], [583, 370, 230]],
    glints: [[545, 690, 500, 800, 16], [350, 520, 700, 820, 6]],
    birds: [[380, 230, 1, 58, 20], [335, 250, .8, 58, 21], [820, 180, .8, 74, 52]],
    leaves: [[770, 470], [1010, 490], [800, 430]],
  },
  lighthouse: {
    frame: [1600, 900],
    beam: [[1000, 211]],
    lights: [[1000, 211, 110], [999, 341, 28], [999, 440, 28], [1166, 501, 40], [1140, 590, 44], [1317, 586, 44], [1252, 690, 60]],
    stars: [[531, 142, 12], [757, 148, 11], [300, 180, 10], [180, 120, 11]],
    glints: [[20, 520, 600, 860, 18]],
    birds: [[480, 300, 1, 60, 14], [440, 322, .8, 60, 15]],
  },
  peacocks: {
    frame: [1536, 1024],
    lights: [[780, 400, 230]],
    motes: [[640, 1180, 470, 860, 12]],
    petals: [[250, 180], [560, 170], [1330, 330]],
  },
  farms: {
    frame: [1536, 1024],
    lights: [[428, 420, 210]],
    clouds: [[900, 190, 1, 170, 60]],
    birds: [[760, 300, .8, 70, 26], [724, 316, .6, 70, 27]],
    motes: [[260, 1400, 640, 960, 12]],
    leaves: [[330, 270], [620, 190]],
  },
  // Portrait: Crosses. Only the light moves; nothing passes in front of the crosses.
  sunrise: {
    frame: [1938, 811],
    lights: [[570, 362, 230], [570, 362, 110]],
    motes: [[300, 720, 600, 780, 6], [1340, 1700, 610, 780, 6]],
  },
  woodland: {
    frame: [1536, 1024],
    lights: [[960, 180, 240]],
    glints: [[120, 600, 800, 950, 12], [600, 780, 560, 690, 6]],
    motes: [[860, 1160, 420, 800, 7]],
    leaves: [[150, 420], [900, 230], [1080, 170]],
  },
  roses: {
    frame: [1536, 1024],
    lights: [[800, 420, 210]],
    motes: [[620, 1000, 420, 820, 8]],
    petals: [[480, 330], [640, 170], [900, 140], [1220, 330], [1290, 470]],
  },
  // Seasonal changes, one painting for each time of year
  "new-year": {
    stars: [[316, 200, 60], [820, 96, 48], [1284, 166, 64], [90, 422, 42], [1518, 396, 42], [560, 90, 12], [1040, 60, 12], [150, 60, 12]],
    lights: [[820, 626, 260], [1022, 650, 40], [1058, 680, 40], [1148, 670, 32], [1252, 650, 40], [1288, 680, 40], [1386, 672, 32]],
  },
  winter: {
    lights: [[492, 586, 70], [570, 650, 80], [1082, 520, 230]],
    snow: [[20, 1580, 0, 0, 22]],
  },
  angels: {
    stars: [[90, 170, 12], [330, 90, 12], [560, 60, 10], [1130, 70, 12], [1330, 150, 12], [1500, 80, 11]],
    lights: [[798, 250, 330], [442, 332, 170], [1162, 332, 170], [1088, 696, 34], [1272, 696, 34]],
    petals: [[180, 620], [300, 660], [1430, 620], [1520, 640]],
  },
  march: {
    rain: [[20, 880, 250, 250, 18]],
    lights: [[1130, 300, 260]],
    petals: [[1400, 600], [1490, 620], [1440, 570]],
  },
  easter: {
    lights: [[1078, 560, 300], [1078, 600, 90]],
    birds: [[600, 250, 1.1, 60, 24], [552, 274, .85, 60, 25], [1200, 180, .8, 76, 56]],
  },
  april: {
    clouds: [[500, 230, 1.1, 150, 60]],
    lights: [[1066, 372, 190]],
    birds: [[700, 290, 1, 60, 20], [655, 312, .8, 60, 21]],
  },
  may: {
    lights: [[826, 352, 240]],
    petals: [[120, 90], [260, 460], [330, 430], [1420, 90], [1520, 70]],
    birds: [[600, 260, 1, 62, 18], [555, 280, .8, 62, 19]],
  },
  june: {
    flames: [[404, 604, 46], [1236, 556, 46]],
    lights: [[104, 380, 50], [184, 462, 55], [428, 446, 45], [1352, 386, 50], [1442, 462, 55]],
    birds: [[600, 170, 1, 62, 22], [555, 190, .8, 62, 23]],
  },
  summer: {
    glints: [[900, 1570, 410, 640, 20]],
    birds: [[900, 330, 1, 56, 16], [855, 352, .8, 56, 17], [500, 210, .8, 72, 48]],
  },
  learning: {
    flames: [[1190, 566, 90]],
    stars: [[1306, 180, 30]],
    lights: [[836, 560, 270]],
    motes: [[500, 1150, 330, 560, 9]],
  },
  psalm23: {
    stars: [[220, 60, 12], [470, 110, 10], [760, 70, 12], [1010, 40, 11], [1240, 80, 12], [1480, 50, 10]],
    lights: [[802, 536, 230]],
    glints: [[785, 825, 680, 890, 7]],
    motes: [[250, 1350, 560, 800, 10]],
  },
  harvest: {
    lights: [[1176, 476, 200]],
    flames: [[1042, 822, 40]],
    leaves: [[160, 440], [280, 470], [1086, 480], [1400, 440], [1500, 470]],
  },
  advent: {
    stars: [[800, 129, 70]],
    flames: [[491, 796, 34], [635, 769, 36], [965, 769, 36], [1109, 796, 34], [800, 734, 42]],
    lights: [[827, 626, 90]],
  },
};

// Spreads `n` things evenly but not in rows over a box, the same way every time.
const scatter = ([left, right, top, bottom, n], draw) =>
  Array.from({ length: n }, (_, i) =>
    draw(left + (((i * 0.618) % 1) * (right - left)), top + (((i * 0.37 + .1) % 1) * (bottom - top)), i)).join("");

// A round spot of light that breathes, flickers or twinkles, depending on its class.
const spot = (cls, fill) => ([x, y, r], i) =>
  `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="url(#${fill})" style="--pd:${(-i * 1.37).toFixed(1)}s"/>`;

// Something that crosses the whole painting and comes round again.
const crossing = (width, margin, draw) => ([x, y, size, seconds, lead]) =>
  `<g class="pm-across" style="--from:${-margin - x}px;--to:${width + margin - x}px;--dur:${seconds}s;--pd:${-lead}s"><g transform="translate(${x} ${y}) scale(${size})">${draw(lead)}</g></g>`;

// Something that falls, drifts or rises from one place.
const falling = (cls, shape) => ([x, y], i) =>
  `<g class="${cls}" style="--dur:${9 + (i % 4) * 2}s;--pd:${(-i * 3.3).toFixed(1)}s"><ellipse cx="${x}" cy="${y}" ${shape}/></g>`;

const bird = (lead) => `<g class="pm-glide" style="--pd:${-lead}s"><path class="pm-wings" d="M-26 0 Q -13 -17 0 0 Q 13 -17 26 0"/></g>`;

// The moving layer for one painting, sized to the same frame so everything stays in its place.
// 1. Look up what moves there.  2. Draw the soft lights' colors.  3. Draw each kind, back to front.
export function paintingMotion(key) {
  const m = MOTION[key];
  if (!m) return "";
  const [W, H] = m.frame || [1600, 900];
  const id = ++uid;
  const warm = `pmw${id}`, white = `pmc${id}`, dark = `pms${id}`, ray = `pmr${id}`;
  const each = (kind, draw) => (m[kind] || []).map(draw).join("");
  const fade = (name, color, strong, middle) => `<radialGradient id="${name}"><stop offset="0" stop-color="${color}" stop-opacity="${strong}"/><stop offset=".4" stop-color="${color}" stop-opacity="${middle}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  const puff = (rx, ry, fill) => () => `<ellipse rx="${rx}" ry="${ry}" fill="url(#${fill})"/>`;
  return `<svg class="pm pm-${key}" width="100%" height="100%" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>${fade(warm, "#ffe3a0", .95, .42)}${fade(white, "#ffffff", .6, .3)}${fade(dark, "#2a2018", .34, .2)}
      <linearGradient id="${ray}"><stop offset="0" stop-color="#fff3c4" stop-opacity=".75"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient></defs>
    ${each("stars", spot("pm-star", warm))}
    ${each("clouds", crossing(W, 340, puff(320, 60, white)))}
    ${each("shade", crossing(W, 480, puff(460, 110, dark)))}
    ${each("mist", ([x, y, size], i) => `<ellipse class="pm-mist" cx="${x}" cy="${y}" rx="${500 * size}" ry="${50 * size}" fill="url(#${white})" style="--pd:${-i * 7}s"/>`)}
    ${each("lights", spot("pm-light", warm))}
    ${each("beam", ([x, y]) => `<g transform="translate(${x} ${y})"><path class="pm-beam" d="M0 -8 L 900 -110 L 900 110 L 0 8 Z" fill="url(#${ray})" transform="scale(-1 1)"/><path class="pm-beam late" d="M0 -8 L 900 -110 L 900 110 L 0 8 Z" fill="url(#${ray})"/></g>`)}
    ${each("flames", spot("pm-flame", warm))}
    ${each("glints", (box) => scatter(box, (x, y, i) => `<ellipse class="pm-glint" cx="${x.toFixed()}" cy="${y.toFixed()}" rx="${16 + (i % 3) * 8}" ry="2.4" style="--dur:${4 + (i % 4)}s;--pd:${(-i * 1.7).toFixed(1)}s"/>`))}
    ${each("smoke", ([x, y]) => [0, 1, 2].map((i) => `<ellipse class="pm-smoke" cx="${x}" cy="${y}" rx="26" ry="34" fill="url(#${white})" style="--pd:${-i * 3}s"/>`).join(""))}
    ${each("birds", crossing(W, 60, bird))}
    ${each("motes", (box) => scatter(box, (x, y, i) => `<circle class="pm-mote" cx="${x.toFixed()}" cy="${y.toFixed()}" r="${9 + (i % 3) * 3}" fill="url(#${warm})" style="--dur:${8 + (i % 4) * 2}s;--pd:${(-i * 2.3).toFixed(1)}s"/>`))}
    ${each("petals", falling("pm-fall pm-petal", 'rx="10" ry="6"'))}
    ${each("leaves", falling("pm-fall pm-leaf", 'rx="10" ry="6"'))}
    ${each("snow", (box) => scatter(box, (x, y, i) => `<circle class="pm-snow" cx="${x.toFixed()}" cy="-10" r="${4 + (i % 3) * 2}" style="--dur:${14 + (i % 5) * 2}s;--pd:${(-i * 2.9).toFixed(1)}s"/>`))}
    ${each("rain", (box) => scatter(box, (x, y, i) => `<path class="pm-rain" d="M${x.toFixed()} ${y.toFixed()} l -7 34" style="--dur:${1.8 + (i % 4) * .2}s;--pd:${(-i * .47).toFixed(2)}s"/>`))}
  </svg>`;
}
