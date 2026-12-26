// Draws the maps: real land and coastlines, Bible-times names in brown, today's names in blue.
import { DRY_RIVER, EDEN_WATERS, NATIONS, OLD_CITY, TEMPLE_MOUNT, WATERS } from "../content/map-places.js";
import { esc } from "../core/dom.js";

// The painted land, from the whole Bible world down to Jerusalem: [west, east, south, north].
const RELIEF = [
  { file: "city", at: [35.195, 35.275, 31.75, 31.81] },
  { file: "land", at: [32, 37.6, 28, 34.7] },
  { file: "near", at: [9, 50, 27.5, 43] },
  { file: "world", at: [-10, 66, 10, 47] },
];
export const WORLD = { lon: [-10, 66], lat: [10, 47] };

let shapes = null;
let loading = null;
let mapUid = 0;
const waiting = new Map(); // maps asked for before the coastlines arrived

// Loads the coastlines, rivers and borders, once.
export function loadMapShapes() {
  if (!loading)
    loading = fetch("data/map.json")
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((d) => {
        if (d) shapes = unpack(d);
        else loading = null;
        return shapes;
      });
  return loading;
}

// The file keeps each point as the step from the one before, in thousandths of a degree.
function unpack(d) {
  const line = (a) => {
    const pts = [];
    let [la, lo] = [0, 0];
    const box = [Infinity, -Infinity, Infinity, -Infinity];
    for (let i = 0; i < a.length; i += 2) {
      la += a[i];
      lo += a[i + 1];
      pts.push([la / 1000, lo / 1000]);
      box[0] = Math.min(box[0], la / 1000);
      box[1] = Math.max(box[1], la / 1000);
      box[2] = Math.min(box[2], lo / 1000);
      box[3] = Math.max(box[3], lo / 1000);
    }
    return { pts, box };
  };
  return {
    land: d.land.map(line),
    lakes: d.lakes.map(line),
    borders: d.borders.map(line),
    rivers: d.rivers.map(([big, ...r]) => ({ ...line(r), big })),
    countries: Object.entries(d.countries).map(([name, rings]) => ({ name, rings: rings.map(line) })),
  };
}

// Is a spot inside a shape? Counts how often a line to the west crosses its edge.
function isInside(la, lo, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [a, b] = pts[i],
      [c, d] = pts[j];
    if (a > la !== c > la && lo < ((d - b) * (la - a)) / (c - a) + b) inside = !inside;
  }
  return inside;
}

let pen = null;
// How wide a name will be on the map, in pixels.
function textWidth(text, font) {
  pen ??= document.createElement("canvas").getContext("2d");
  pen.font = font;
  return pen.measureText(text).width;
}
const THEN_FONT = "700 12px Georgia, serif";
const NOW_FONT = "italic 600 10.5px system-ui, sans-serif";

// Keeps track of the room already used, so names never print over each other.
function makeRoom(W, H) {
  const used = [];
  const free = (b, pad = 1) =>
    b[0] >= 3 &&
    b[1] >= 3 &&
    b[2] <= W - 3 &&
    b[3] <= H - 3 &&
    !used.some((u) => b[0] < u[2] + pad && b[2] > u[0] - pad && b[1] < u[3] + pad && b[3] > u[1] - pad);
  return { free, take: (b) => used.push(b) };
}

// A name in Bible times over its name today.
function twoNames(then, now, x, y, anchor, cls, angle = 0) {
  const turn = angle ? ` transform="rotate(${angle} ${x.toFixed(1)} ${y.toFixed(1)})"` : "";
  const both = then && now && then !== now;
  const top = then ? `<tspan class="${both ? "nm-then" : "nm-both"}">${esc(then)}</tspan>` : "";
  const low =
    both || !then
      ? `<tspan class="nm-now" x="${x.toFixed(1)}" dy="${then ? "1.05em" : 0}">${esc(now)}</tspan>`
      : "";
  return `<text class="${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}"${turn}>${top}${low}</text>`;
}

// Draws a map as a picture. Step by step:
//   1. Work out how latitude and longitude turn into places on the picture.
//   2. Lay down the land, water, rivers, borders and the way people traveled.
//   3. Give each place a dot, and a name wherever there is room for one.
//   4. Fill the room left with nations and seas, then add the scale and the key.
// map: bounds, places [{lat, lon, then, now, kind, weight}], routes [[lat, lon]...], era, city, eden.
export function mapSvg(map, W = 340) {
  if (!shapes) {
    loadMapShapes().then(
      (ok) =>
        ok &&
        document.querySelectorAll(".map-wait").forEach((el) => {
          const m = waiting.get(el.dataset.map);
          if (m) el.outerHTML = mapSvg(m, W);
          waiting.delete(el.dataset.map);
        }),
    );
    const id = String(++mapUid);
    waiting.set(id, map);
    return `<div class="map-wait" data-map="${id}"></div>`;
  }
  const u = ++mapUid;
  const { bounds } = map;
  const [south, north] = bounds.lat,
    [west, east] = bounds.lon;
  const cos = Math.cos((((south + north) / 2) * Math.PI) / 180);
  const H = Math.round((W * (north - south)) / ((east - west) * cos));
  const X = (lon) => ((lon - west) / (east - west)) * W;
  const Y = (lat) => ((north - lat) / (north - south)) * H;
  const span = (east - west) * cos;

  const seen = (b) => b[1] >= south && b[0] <= north && b[3] >= west && b[2] <= east;
  // Points closer than half a pixel are skipped: nobody can see them.
  const path = (pts, close) => {
    let d = "",
      px = NaN,
      py = NaN;
    for (const [la, lo] of pts) {
      const x = X(lo),
        y = Y(la);
      if (Math.abs(x - px) < 0.5 && Math.abs(y - py) < 0.5) continue;
      d += `${d ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      px = x;
      py = y;
    }
    return d + (close ? "Z" : "");
  };
  const all = (list, close) =>
    list
      .filter((l) => seen(l.box))
      .map((l) => path(l.pts, close))
      .join("");

  const relief =
    (map.city && RELIEF[0]) ||
    RELIEF.slice(1).find(({ at }) => west >= at[0] && east <= at[1] && south >= at[2] && north <= at[3]) ||
    RELIEF.at(-1);
  const [rw, re, rs, rn] = relief.at;
  const land = `<image href="img/maps/${relief.file}.webp" x="${X(rw).toFixed(1)}" y="${Y(rn).toFixed(1)}" width="${(X(re) - X(rw)).toFixed(1)}" height="${(Y(rs) - Y(rn)).toFixed(1)}" preserveAspectRatio="none"/>`;

  const coast = map.city ? "" : all(shapes.land, true);
  const lakes = map.city ? "" : all(shapes.lakes, true);
  const water = map.city
    ? ""
    : `<path class="map-water" fill-rule="evenodd" d="M-20 -20H${W + 20}V${H + 20}H-20Z${coast}"/>
    <g clip-path="url(#mapSea${u})"><path class="map-shallow" d="${coast}"/></g>
    <path class="map-coast" d="${coast}"/><path class="map-lake" d="${lakes}"/>`;
  const rivers = map.city
    ? ""
    : `<path class="map-river" d="${all(shapes.rivers.filter((r) => r.big || span < 12))}"/>${map.eden ? `<path class="map-river dry" d="${path(DRY_RIVER)}"/>` : ""}`;
  const borders = map.city ? "" : `<path class="map-border" d="${all(shapes.borders)}"/>`;
  const walls = map.city
    ? `<path class="map-temple" d="${path(TEMPLE_MOUNT, true)}"/><path class="map-wall" d="${path(OLD_CITY, true)}"/>`
    : "";

  const room = makeRoom(W, H);
  const barMiles = [0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
  const mpp = (span * 69.17) / W;
  const miles = barMiles.reduce((b, m) => (Math.abs(m / mpp - 60) < Math.abs(b / mpp - 60) ? m : b));
  const barW = miles / mpp;
  room.take([0, H - 26, barW + 22, H]);

  // The way they went: a dashed line with an arrow in the middle of each longer stretch.
  const routes = (map.routes || [])
    .map((stops, k) => {
      const P = stops.map(([la, lo]) => [X(lo), Y(la)]);
      let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
      let arrows = "";
      for (let i = 1; i < P.length; i++) {
        const [a, b] = [P[i - 1], P[i]];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const bend = Math.min(12, len * 0.1) * (k % 2 ? -1 : 1);
        const cx = (a[0] + b[0]) / 2 - ((b[1] - a[1]) / len) * bend;
        const cy = (a[1] + b[1]) / 2 + ((b[0] - a[0]) / len) * bend;
        d += `Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
        const mx = (a[0] + 2 * cx + b[0]) / 4,
          my = (a[1] + 2 * cy + b[1]) / 4;
        if (len > 26)
          arrows += `<path class="map-arrow" transform="translate(${mx.toFixed(1)} ${my.toFixed(1)}) rotate(${((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI).toFixed(0)})" d="M-4 -4L4.5 0L-4 4Z"/>`;
      }
      return `<path class="map-route-under" d="${d}"/><path class="map-route${k % 2 ? " is-back" : ""}" d="${d}"/>${arrows}`;
    })
    .join("");

  // Places: the most important get a name first.
  const spots = map.places
    .map((p, i) => ({ ...p, i, x: X(p.lon), y: Y(p.lat) }))
    .filter((p) => p.x > 2 && p.x < W - 2 && p.y > 2 && p.y < H - 2);
  spots.forEach((p) => room.take([p.x - 4, p.y - 4, p.x + 4, p.y + 4]));
  const nameFor = (p) => {
    const then = p.then,
      now = p.now && p.now !== then ? p.now : "";
    const w1 = textWidth(then, THEN_FONT) + 2;
    const tries = now ? [now, ""] : [""];
    for (const low of tries) {
      const w = Math.max(w1, low ? textWidth(low, NOW_FONT) + 2 : 0),
        h = low ? 24 : 12;
      const { x, y } = p;
      const spotsAround = [
        [x + 7, y - 7, "start"],
        [x - 7, y - 7, "end"],
        [x, y - h - 6, "middle"],
        [x, y + 6, "middle"],
        [x + 6, y - h - 1, "start"],
        [x + 6, y + 2, "start"],
        [x - 6, y - h - 1, "end"],
        [x - 6, y + 2, "end"],
      ];
      for (const [lx, top, anchor] of spotsAround) {
        const left = anchor === "start" ? lx : anchor === "end" ? lx - w : lx - w / 2;
        const box = [left, top, left + w, top + h];
        if (!room.free(box, 0)) continue;
        room.take(box);
        return twoNames(then, low, lx, top + 10, anchor, "map-label");
      }
    }
    return "";
  };
  const names = new Map();
  [...spots].sort((a, b) => (b.weight || 0) - (a.weight || 0)).forEach((p) => names.set(p.i, nameFor(p)));
  const places = spots
    .map((p) => {
      const eden = p.kind === "eden";
      const label = names.get(p.i);
      const [x, y] = [p.x.toFixed(1), p.y.toFixed(1)];
      const dot = eden
        ? `<circle class="map-eden-ring" cx="${x}" cy="${y}" r="7"/><circle class="map-dot map-eden" cx="${x}" cy="${y}" r="4.2"/>`
        : `<circle class="map-dot${p.setting ? " is-setting" : ""}" cx="${x}" cy="${y}" r="${label ? 4 : 3}"/>`;
      return `<g class="map-place${eden ? " is-eden" : ""}" data-place="${p.i}" tabindex="0" role="button" aria-label="${esc(p.then)}${p.now && p.now !== p.then ? `, today ${esc(p.now)}` : ""}">
      <circle class="map-dot-halo" cx="${x}" cy="${y}" r="11"/>${dot}${label}</g>`;
    })
    .join("");

  // A name in the middle of a spot, if there is room.
  const putName = (then, now, lat, lon, cls, size, spacing = 0, angle = 0) => {
    const x = X(lon),
      y = Y(lat);
    if (x < 0 || x > W || y < 0 || y > H) return "";
    const wide =
      Math.max(
        then ? textWidth(then, `700 ${size}px Georgia, serif`) + then.length * spacing : 0,
        now ? textWidth(now, `italic 600 ${size - 1}px system-ui, sans-serif`) : 0,
      ) + 4;
    const tall = then && now && then !== now ? size * 2.1 : size * 1.1;
    const upright = Math.abs(angle) > 45;
    const [w, h] = upright ? [tall, wide] : [wide, tall + Math.abs(Math.sin((angle * Math.PI) / 180)) * wide];
    const box = [x - w / 2, y - h / 2, x + w / 2, y + h / 2];
    if (!room.free(box, 2)) return "";
    room.take(box);
    const rise = then && now && then !== now ? -size * 0.2 : size * 0.35;
    const text = twoNames(then, now, x, y + rise, "middle", cls);
    return angle ? `<g transform="rotate(${angle} ${x.toFixed(1)} ${y.toFixed(1)})">${text}</g>` : text;
  };

  // Nations named in the chapter come first, then the others of that time.
  const done = new Set();
  const named = new Set(map.nations || []);
  let nations = "";
  if (!map.city) {
    for (const [then, lat, lon, , now] of NATIONS.filter((n) => named.has(n[0])))
      nations += nearby(lat, lon, (la, lo) => putName(then, now, la, lo, "map-nation is-named", 12.5, 1.2));
    for (const [then, now, lat, lon, angle, most, kind] of map.eden ? [...EDEN_WATERS, ...WATERS] : WATERS)
      if (east - west <= most) nations += waterName(then, now, lat, lon, angle, kind);
    for (const [then, lat, lon, times] of NATIONS)
      if (!named.has(then) && times.includes(map.era || "N") && span < 34)
        nations += putName(then, "", lat, lon, "map-nation", 11, 1.2);
    nations += countryNames();
  }
  // Tries the spot itself, then a little around it.
  function nearby(lat, lon, put) {
    const step = (north - south) / 16;
    for (const [a, b] of [
      [0, 0],
      [1, 0],
      [-1, 0],
      [0, 1.5],
      [0, -1.5],
      [2, 0],
      [-2, 0],
      [1.5, 2],
      [-1.5, 2],
      [1.5, -2],
      [-1.5, -2],
      [3, 0],
      [-3, 0],
    ]) {
      const t = put(lat + a * step, lon + b * step);
      if (t) return t;
    }
    return "";
  }
  // Seas and rivers, each named once.
  function waterName(then, now, lat, lon, angle, kind) {
    const key = `${then}|${now}`;
    if (done.has(key)) return "";
    const t = putName(
      then,
      now,
      lat,
      lon,
      kind === "sea" ? "map-water-label" : "map-river-label",
      kind === "sea" ? 11 : 9.5,
      0,
      angle,
    );
    if (t) done.add(key);
    return t;
  }

  // Today's countries, each written where it has the most room.
  function countryNames() {
    let out = "";
    for (const c of shapes.countries) {
      const rings = c.rings.filter((r) => seen(r.box));
      if (!rings.length) continue;
      const cells = [];
      const cols = 14,
        rows = 14;
      for (let i = 1; i < cols; i++)
        for (let j = 1; j < rows; j++) {
          const lo = west + ((east - west) * i) / cols,
            la = south + ((north - south) * j) / rows;
          if (rings.some((r) => isInside(la, lo, r.pts))) cells.push([la, lo, i, j]);
        }
      if (cells.length < 4) continue;
      const has = new Set(cells.map((q) => `${q[2]},${q[3]}`));
      const depth = (q) => {
        let n = 0;
        while (n < 7 && has.has(`${q[2] - n - 1},${q[3]}`) && has.has(`${q[2] + n + 1},${q[3]}`)) n++;
        return n;
      };
      cells.sort((a, b) => depth(b) - depth(a));
      for (const [la, lo] of cells.slice(0, 40)) {
        const t = putName("", c.name.toUpperCase(), la, lo, "map-country", 9.5, 1);
        if (t) {
          out += t;
          break;
        }
      }
    }
    return out;
  }

  const hasEden = map.places.some((p) => p.kind === "eden");
  const KH = 24;
  const key = `<g class="map-key" transform="translate(0 ${H})"><rect class="map-key-band" width="${W}" height="${KH}"/>
    <text x="10" y="16"><tspan class="nm-then">Brown</tspan><tspan class="nm-key"> = Bible times</tspan><tspan class="nm-now" dx="9">Blue</tspan><tspan class="nm-key"> = today</tspan></text>
    ${hasEden ? `<circle class="map-dot map-eden" cx="${W - 128}" cy="12" r="4"/><text class="nm-key" x="${W - 120}" y="16">${esc(map.maybe || "Possible site of Eden")}</text>` : ""}</g>`;
  const compass = `<g class="map-compass" transform="translate(${W - 15} 18)"><circle r="11"/><path d="M0 -8L3 0L0 -1.5L-3 0Z"/><text y="8" text-anchor="middle">N</text></g>`;
  const unit = miles < 1 ? `${miles} mile` : `${miles} ${miles === 1 ? "mile" : "miles"}`;
  return `<svg class="notes-map" viewBox="0 0 ${W} ${H + KH}" role="group" aria-label="Map: ${esc(map.caption || "")}">
    <defs><clipPath id="mapClip${u}"><rect width="${W}" height="${H + KH}" rx="12"/></clipPath>
      <clipPath id="mapArea${u}"><rect width="${W}" height="${H}"/></clipPath>
      ${map.city ? "" : `<clipPath id="mapSea${u}"><path clip-rule="evenodd" d="M-20 -20H${W + 20}V${H + 20}H-20Z${coast}"/></clipPath>`}</defs>
    <g clip-path="url(#mapClip${u})"><g clip-path="url(#mapArea${u})"><rect class="map-land" width="${W}" height="${H}"/>${land}
    ${rivers}${water}${borders}${walls}${nations}${routes}</g>
    <g class="map-scale" transform="translate(10 ${H - 9})"><rect x="-4" y="-14" width="${(barW + 8).toFixed(1)}" height="18" rx="4"/><path d="M0 0H${barW.toFixed(1)}M0 -3V3M${barW.toFixed(1)} -3V3"/><text x="${(barW / 2).toFixed(1)}" y="-4" text-anchor="middle">${unit}</text></g>
    ${compass}${places}${key}<rect class="map-frame" x=".75" y=".75" width="${W - 1.5}" height="${H + KH - 1.5}" rx="12"/></g></svg>`;
}
