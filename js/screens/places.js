// When and where: the time period, maps and the tribes.
import { TRIBES, eraFor, regionOf, tribeName } from "../content/history.js";
import { INTROS } from "../content/intros.js";
import { MAP_OUTLINES } from "../content/notes.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { refName } from "./reader.js";
import { shortNow } from "./resources.js";
import { linkRefs } from "./scripture-links.js";

let mapUid = 0;

// Draws a map as a picture. Step by step:
//   1. Work out how latitude and longitude turn into places on the picture.
//   2. Shape the coasts, rivers, mountains and deserts.
//   3. Add the scale, then the names in Bible times and today.
//   4. Put it all together, from the land up.
export function mapSvg(map) {
  const u = ++mapUid;
  const { bounds, water, rivers, dryRivers = [], islands = [] } = map.outline;
  const riverLabels = map.outline.riverLabels.map((l) => (l.text ? { ...l, then: l.text, now: l.text } : l));
  const waterLabels = map.outline.waterLabels || [
    { ...map.outline.waterLabel, then: map.outline.waterLabel.text, now: map.outline.waterLabel.text },
  ];
  const W = 340;
  const mid = (((bounds.lat[0] + bounds.lat[1]) / 2) * Math.PI) / 180;
  const H = Math.round(
    (W * (bounds.lat[1] - bounds.lat[0])) / ((bounds.lon[1] - bounds.lon[0]) * Math.cos(mid)),
  );
  const X = (lon) => ((lon - bounds.lon[0]) / (bounds.lon[1] - bounds.lon[0])) * W;
  const Y = (lat) => ((bounds.lat[1] - lat) / (bounds.lat[1] - bounds.lat[0])) * H;
  // Smooth curves through the traced points, so coasts and rivers look drawn, not ruled.
  const f = (q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
  const curve = (pts, closed) => {
    const P = pts.map(([la, lo]) => [X(lo), Y(la)]),
      n = P.length;
    if (n < 3) return P.map((q, i) => `${i ? "L" : "M"}${f(q)}`).join(" ") + (closed ? " Z" : "");
    const at = (i) => (closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]);
    let d = `M${f(P[0])}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      d += ` C${f([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${f([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${f(c)}`;
    }
    return d + (closed ? " Z" : "");
  };
  // Lakes and islands close smoothly; seas that run off the map close along its edge.
  const shape = (pts) => {
    const [a, b] = [pts[0], pts[pts.length - 1]];
    return Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.6 ? curve(pts, true) : `${curve(pts, false)} Z`;
  };
  const line = (pts) => curve(pts, false);
  // Mountains: little peaks along each range, about 15 pixels apart, only where they fit.
  const peaks = (MAP_OUTLINES.RANGES || [])
    .map((r) => {
      const P = r.map(([la, lo]) => [X(lo), Y(la)]);
      const segs = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1]));
      const len = segs.reduce((a, b) => a + b, 0);
      if (len < 8 || len > 9000) return "";
      const out = [];
      for (let t = 6, k = 0; t < len; t += 15, k++) {
        let s2 = t,
          i = 0;
        while (i < segs.length - 1 && s2 > segs[i]) s2 -= segs[i++];
        const a = P[i],
          b = P[i + 1],
          fr = segs[i] ? s2 / segs[i] : 0,
          nx = -(b[1] - a[1]) / (segs[i] || 1),
          ny = (b[0] - a[0]) / (segs[i] || 1),
          j = k % 2 ? 3.5 : -3.5;
        const x = a[0] + (b[0] - a[0]) * fr + nx * j,
          y = a[1] + (b[1] - a[1]) * fr + ny * j;
        if (x > 4 && x < W - 4 && y > 6 && y < H - 4)
          out.push(
            `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path class="map-peak" d="M-6 3 L -1.5 -4 L 0.5 -1.6 L 2.4 -4.6 L 7 3 Z"/><path class="map-peak-shade" d="M2.4 -4.6 L 7 3 L 3.2 3 Z"/></g>`,
          );
      }
      return out.join("");
    })
    .join("");
  const deserts = (MAP_OUTLINES.DESERTS || []).map((d) => `<path d="${shape(d)}"/>`).join("");
  const mpp = ((bounds.lon[1] - bounds.lon[0]) * Math.cos(mid) * 69.17) / W;
  const miles = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500].reduce(
    (b, m) => (Math.abs(m / mpp - 64) < Math.abs(b / mpp - 64) ? m : b),
    1,
  );
  const barW = miles / mpp;
  const twoNames = (then, now, x, y, anchor, cls, angle = 0) => {
    const same = !then || !now || then === now;
    const rot = angle ? ` transform="rotate(${angle} ${x.toFixed(1)} ${y.toFixed(1)})"` : "";
    return `<text class="${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}"${rot}>${then ? `<tspan class="${same ? "nm-both" : "nm-then"}">${esc(then)}</tspan>` : ""}${!same || !then ? `<tspan class="nm-now" x="${x.toFixed(1)}" dy="${then ? "1.1em" : 0}">${esc(now)}</tspan>` : ""}</text>`;
  };
  const hasEden = map.places.some((p) => p.kind === "eden");
  const used = [];
  const places = map.places
    .map((p, i) => {
      const x = X(p.lon),
        y = Y(p.lat);
      let right = p.side ? p.side === "right" : x < W * 0.62;
      const wide = Math.max(String(p.then || "").length, shortNow(p.now).length) * 5.7;
      const fits = (r2) => (r2 ? x + 8 + wide < W - 2 : x - 8 - wide > 2);
      if (!fits(right) && fits(!right)) right = !right;
      if (map.auto) {
        // Close places: put the label on the other side, or move it down, so names don't overlap.
        const hit = (r2, yy) =>
          used.some((u) => u.right === r2 && Math.abs(u.y - yy) < 26 && Math.abs(u.x - x) < 90);
        let dy = 0;
        if (hit(right, y)) {
          if (!hit(!right, y) && fits(!right)) right = !right;
          else while (hit(right, y + dy) && dy < 66) dy += 11;
        }
        p = { ...p, dy };
        used.push({ x, y: y + dy, right });
      }
      const eden = p.kind === "eden";
      const dot = eden
        ? `<circle class="map-eden-ring" cx="${x}" cy="${y}" r="7"/><circle class="map-dot map-eden" cx="${x}" cy="${y}" r="4.2"/>`
        : `<circle class="map-dot" cx="${x}" cy="${y}" r="4"/>`;
      return `<g class="map-place${eden ? " is-eden" : ""}" data-place="${i}" tabindex="0" role="button" aria-label="${esc(p.then)}${p.now !== p.then ? `, today ${esc(p.now)}` : ""}">
      <circle class="map-dot-halo" cx="${x}" cy="${y}" r="10"/>${dot}
      ${twoNames(p.then, shortNow(p.now), right ? x + 8 : x - 8, y + 3 + (p.dy || 0), right ? "start" : "end", "map-label")}</g>`;
    })
    .join("");
  const KH = 22; // the key, in a band under the map
  const key = `<g class="map-key" transform="translate(0 ${H})"><rect class="map-key-band" width="${W}" height="${KH}"/>
    <text x="10" y="15"><tspan class="nm-then">Brown</tspan><tspan class="nm-key"> = Bible times</tspan><tspan class="nm-now" dx="10">Blue</tspan><tspan class="nm-key"> = today</tspan></text>
    ${hasEden ? `<circle class="map-dot map-eden" cx="${W - 134}" cy="11" r="4"/><text class="nm-key" x="${W - 126}" y="15">${esc(map.maybe || "Possible site of Eden")}</text>` : ""}
    <g class="map-compass" transform="translate(${W - 13} 11)"><path d="M0 -8 L 3 1 L 0 -1 L -3 1 Z"/><text y="9" text-anchor="middle">N</text></g></g>`;
  return `<svg class="notes-map" viewBox="0 0 ${W} ${H + KH}" role="img" aria-label="Map: ${esc(map.caption)}">
    <defs><clipPath id="mapClip${u}"><rect width="${W}" height="${H + KH}" rx="14"/></clipPath>
      <clipPath id="mapSea${u}">${water.map((w) => `<path d="${shape(w)}"/>`).join("")}</clipPath>
      <radialGradient id="mapLand${u}" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#f6efdd"/><stop offset=".7" stop-color="#ece0c4"/><stop offset="1" stop-color="#dfcda6"/></radialGradient>
      <linearGradient id="mapSeaFill${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc6d6"/><stop offset="1" stop-color="#86b3c6"/></linearGradient>
      <pattern id="mapSand${u}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".75"/><circle cx="5" cy="4.8" r=".6"/></pattern>
      <filter id="mapGrain${u}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .27  0 0 0 0 .16  0 0 0 .55 -.18"/></filter></defs>
    <g clip-path="url(#mapClip${u})"><rect class="map-land" width="${W}" height="${H}" style="fill:url(#mapLand${u})"/>
    <g class="map-desert" style="fill:url(#mapSand${u})">${deserts}</g>
    ${rivers.map((r) => `<path class="map-valley" d="${line(r)}"/>`).join("")}
    ${peaks}
    ${water.map((w) => `<path class="map-water" d="${shape(w)}" style="fill:url(#mapSeaFill${u})"/>`).join("")}
    <g clip-path="url(#mapSea${u})">${water.map((w) => `<path class="map-shallow" d="${shape(w)}"/>`).join("")}</g>
    ${water.map((w) => `<path class="map-coast" d="${shape(w)}"/>`).join("")}
    ${islands.map((w) => `<path class="map-island" d="${curve(w, true)}" style="fill:url(#mapLand${u})"/>`).join("")}
    ${rivers.map((r) => `<path class="map-river" d="${line(r)}"/>`).join("")}
    ${dryRivers.map((r) => `<path class="map-river dry" d="${line(r)}"/>`).join("")}
    ${waterLabels.map((l) => twoNames(l.then, l.now, X(l.lon), Y(l.lat), "middle", "map-water-label", l.angle)).join("")}
    ${riverLabels.map((l) => twoNames(l.then, l.now, X(l.lon), Y(l.lat), "middle", "map-river-label", l.angle)).join("")}
    <rect class="map-grain" width="${W}" height="${H}" filter="url(#mapGrain${u})"/>
    <g class="map-scale" transform="translate(10 ${H - 10})"><rect x="-4" y="-13" width="${(barW + 8).toFixed(1)}" height="17" rx="4"/><path d="M0 0 L ${barW.toFixed(1)} 0 M 0 -3 L 0 3 M ${barW.toFixed(1)} -3 L ${barW.toFixed(1)} 3 M ${(barW / 2).toFixed(1)} -2 L ${(barW / 2).toFixed(1)} 2"/><text x="${(barW / 2).toFixed(1)}" y="-4" text-anchor="middle">${miles} ${miles === 1 ? "mile" : "miles"}</text></g>
    ${places}${key}<rect class="map-frame" x="1.5" y="1.5" width="${W - 3}" height="${H + KH - 3}" rx="13"/></g></svg>`;
}

let placesData = null;

// Loads the list of Bible places, once.
function loadPlaces() {
  if (!placesData)
    placesData = fetch("data/places.json")
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((d) => {
        if (!d) placesData = null;
        return d;
      });
  return placesData;
}

// "Bethlehem 1" becomes "Bethlehem".
const placeName = (n) => n.replace(/\s\d+$/, "");
const SURE = { 3: "Location known", 2: "Location likely", 1: "Location uncertain" };
const NOT_ON_MAP = new Set(["region", "people group", "special"]);

// Chapters that are about the twelve tribes as a whole.
const TRIBE_CHAPTERS = new Set([
  "GEN.29",
  "GEN.30",
  "GEN.35",
  "GEN.48",
  "GEN.49",
  "EXO.1",
  "EXO.28",
  "NUM.1",
  "NUM.2",
  "NUM.7",
  "NUM.10",
  "NUM.13",
  "NUM.26",
  "NUM.32",
  "NUM.34",
  "DEU.27",
  "DEU.33",
  ...[13, 14, 15, 16, 17, 18, 19, 21, 22].map((c) => `JOS.${c}`),
  "JDG.1",
  "JDG.5",
  "1CH.2",
  "1CH.6",
  "1CH.12",
  "1CH.27",
  "EZK.47",
  "EZK.48",
  "REV.7",
]);

let whereMap = null;

// Picks the part of the world to show, so a chapter's places fit nicely on the map.
function whereOutline(spots) {
  const { NEAR_EAST: ne, GALILEE: gal, SINAI: sin } = MAP_OUTLINES;
  const inside = spots.filter(
    (p) =>
      p.lat >= ne.bounds.lat[0] &&
      p.lat <= ne.bounds.lat[1] &&
      p.lon >= ne.bounds.lon[0] &&
      p.lon <= ne.bounds.lon[1],
  );
  if (!inside.length) return { inside };
  let la = [Math.min(...inside.map((p) => p.lat)), Math.max(...inside.map((p) => p.lat))];
  let lo = [Math.min(...inside.map((p) => p.lon)), Math.max(...inside.map((p) => p.lon))];
  const grow = (r, want) => {
    const m = (r[0] + r[1]) / 2,
      h = Math.max(r[1] - r[0], want) / 2;
    return [m - h, m + h];
  };
  la = grow(la, (la[1] - la[0]) * 1.3 + 0.12);
  lo = grow(lo, (lo[1] - lo[0]) * 1.25 + 0.12);
  la = grow(la, 1.8);
  lo = grow(lo, 1.9);
  // Keep the map a comfortable shape, neither a ribbon nor a tower.
  const cos = Math.cos((((la[0] + la[1]) / 2) * Math.PI) / 180);
  const tall = (la[1] - la[0]) / ((lo[1] - lo[0]) * cos);
  if (tall > 1.35) lo = grow(lo, (la[1] - la[0]) / (1.35 * cos));
  if (tall < 0.62) la = grow(la, (lo[1] - lo[0]) * cos * 0.62);
  const clamp = (r, b) => {
    const span = Math.min(r[1] - r[0], b[1] - b[0]);
    let a = Math.max(b[0], r[0]);
    if (a + span > b[1]) a = b[1] - span;
    return [a, a + span];
  };
  const bounds = { lat: clamp(la, ne.bounds.lat), lon: clamp(lo, ne.bounds.lon) };
  const inB = (l) =>
    l.lat > bounds.lat[0] && l.lat < bounds.lat[1] && l.lon > bounds.lon[0] && l.lon < bounds.lon[1];
  const small = bounds.lat[1] - bounds.lat[0] < 3;
  const galLabel = { ...gal.waterLabel, then: gal.waterLabel.text, now: gal.waterLabel.text };
  return {
    inside,
    outline: {
      bounds,
      water: [...ne.water, ...gal.water, ...(small ? sin.water.slice(2, 4) : [])],
      rivers: [...ne.rivers, ...(small ? gal.rivers : [])],
      dryRivers: ne.dryRivers,
      islands: ne.islands,
      riverLabels: ne.riverLabels.filter(inB),
      waterLabels: [...ne.waterLabels, ...(small ? [galLabel] : [])].filter(inB),
    },
  };
}

// The "When and where" page: the time, the world around it, and room for the map.
export function whereHtml(book, chapter) {
  const era = eraFor(book, chapter);
  const debated = `<span class="ev ev-debated" title="Careful scholars date this differently">Debated</span>`;
  return `<div class="where-era"><h4>🏛️ The time</h4><p class="where-title"><strong>${esc(era.title)}</strong></p>
      ${era.dates ? `<p class="where-dates">${esc(era.dates)} ${era.debated ? debated : ""}</p>` : ""}
      ${era.written ? `<p class="where-written"><span class="muted">This book:</span> ${esc(era.written)} ${era.writtenDebated && !era.debated ? debated : ""}</p>` : ""}
      <p class="where-world"><strong>The world around it.</strong> ${esc(era.world)}</p></div>
    <div id="wherePlaces"><p class="muted small-print">Finding the places…</p></div>
    <div id="whereTribes" hidden></div>`;
}

// The twelve tribes. Those named in the chapter stand out.
function tribesHtml(named = []) {
  const rows = TRIBES.map(
    (
      t,
    ) => `<li class="tribe${named.includes(t) ? " is-named" : ""}"><p class="tribe-head"><strong>${esc(tribeName(t))}</strong>${t[0].startsWith("Joseph") ? ' <span class="muted">(Joseph\'s line)</span>' : ""} <span class="muted small-print">· mother ${esc(t[1])}</span></p>
    <p>${esc(t[2])}${t[4] ? `. <span class="muted">${esc(t[4])}.</span>` : ""}</p><p class="tribe-refs">${linkRefs(esc(t[3]))}</p></li>`,
  ).join("");
  return `<details class="where-tribes" id="whereTribes" open><summary>👑 The tribes of Israel in this chapter${named.length ? ` <span class="rt-sub">${named.length} named</span>` : ""}</summary>
    <p class="muted small-print">Jacob's twelve sons became the twelve tribes. Joseph's line counts as two tribes, Ephraim and Manasseh, and Levi received towns instead of land.</p>
    <ul class="tribes-list">${rows}</ul></details>`;
}

// Adds the map and the places of a chapter. Step by step:
//   1. Show the tribes, if the chapter is about them.
//   2. Load the places it names.
//   3. Choose up to twelve for the map, and list the rest.
//   4. Tapping a place tells where it is today.
export async function fillWhere(el, book, chapter) {
  const box = el.querySelector("#wherePlaces");
  if (!box) return;
  const key = `${book}.${chapter}`;
  box.dataset.key = key;
  // Tribes named in this chapter, when the chapter speaks of tribes.
  // Shown only when the chapter is about the tribes: it speaks of a tribe by name, or it's
  // one of the chapters that lists them (Jacob's blessing, the census, the land divided...).
  const text = $("#reader")?.textContent || "";
  const named = /\btribes?\b/i.test(text)
    ? TRIBES.filter((t) => new RegExp(`\\b${tribeName(t)}\\b`).test(text))
    : [];
  if (named.length || TRIBE_CHAPTERS.has(key))
    el.querySelector("#whereTribes")?.replaceWith(
      Object.assign(document.createElement("div"), { innerHTML: tribesHtml(named) }).firstElementChild,
    );
  const d = await loadPlaces();
  if (box.dataset.key !== key || !box.isConnected) return;
  if (!d) {
    box.innerHTML = `<p class="muted small-print">The places couldn't load. Check the internet connection and try again.</p>`;
    return;
  }
  const all = (d.chapters[key] || []).map((i) => {
    const [name, lat, lon, conf, modern, type, ids, slug] = d.places[i];
    return { name: placeName(name), lat, lon, conf, modern, type, ids, slug };
  });
  const regionsNamed = all.filter((p) => p.type === "region");
  const spots = all.filter((p) => !NOT_ON_MAP.has(p.type));
  const regions = [
    ...new Set([
      ...spots
        .map((p) => regionOf(p.lat, p.lon))
        .filter(Boolean)
        .map((r) => `${r.then}|${r.now}`),
    ]),
  ].map((s) => s.split("|"));
  const chosen = [...spots].sort((a, b) => b.conf - a.conf).slice(0, 12);
  const { inside, outline } = whereOutline(chosen);
  const far = spots.filter((p) => !inside.some((q) => q.slug === p.slug));
  whereMap = inside.map((p) => ({
    ...p,
    then: p.name,
    now: p.modern && !/^(another name|near|possibly|probably)/i.test(p.modern) ? p.modern : p.name,
  }));
  const credit = `<p class="muted small-print">Places: <a href="https://www.openbible.info/geo/" target="_blank" rel="noopener">OpenBible.info</a> (CC BY), from scholars' and archaeologists' identifications. Coastlines simplified from standard atlases.</p>`;
  if (!all.length) {
    box.innerHTML = `<h4>🧭 The places</h4><p class="muted small-print">This chapter doesn't name a place on the map.</p>${INTROS[book]?.setting ? `<p><strong>The setting of ${esc(BOOK_BY_ID[book].name)}:</strong> ${esc(INTROS[book].setting)}</p>` : ""}`;
    return;
  }
  const chip = (p) =>
    `<a class="where-chip" href="https://www.openbible.info/geo/ancient/${encodeURIComponent(p.slug)}" target="_blank" rel="noopener">${esc(p.name)}${p.modern ? ` <span class="muted">· ${esc(shortNow(p.modern))}</span>` : ""}</a>`;
  box.innerHTML = `<h4>🧭 The places</h4>
    ${regions.length || regionsNamed.length ? `<p class="where-regions"><span class="muted">Regions:</span> ${[...regions.map(([then, now]) => `<span class="where-region"><strong>${esc(then)}</strong> <span class="muted">· today ${esc(now)}</span></span>`), ...regionsNamed.filter((r) => !regions.some(([t]) => t.startsWith(r.name))).map((r) => `<span class="where-region"><strong>${esc(r.name)}</strong></span>`)].join("")}</p>` : ""}
    ${
      whereMap.length
        ? `<div class="map-scroll">${mapSvg({ auto: true, outline, places: whereMap, caption: `Places in ${refName({ book, chapter })}` })}</div><p class="map-swipe muted small-print">Swipe sideways to see the whole map.</p>
    <p class="map-note" id="whereNote">Tap a place on the map to see where it is today and how sure scholars are.</p>`
        : ""
    }
    ${spots.length > chosen.length ? `<p class="muted small-print">The map shows ${chosen.length} of the ${spots.length} places named here. All of them:</p><div class="where-chips">${spots.map(chip).join("")}</div>` : ""}
    ${far.length && spots.length <= chosen.length ? `<p class="muted small-print">Farther away, beyond this map:</p><div class="where-chips">${far.map(chip).join("")}</div>` : ""}
    ${credit}`;
  box.querySelectorAll("[data-place]").forEach((g) => {
    const show = () => {
      const p = whereMap[Number(g.dataset.place)];
      box.querySelectorAll(".map-place").forEach((x) => x.classList.toggle("is-on", x === g));
      box.querySelector("#whereNote").innerHTML =
        `<strong class="nm-then">${esc(p.name)}</strong>${p.modern ? ` <span class="nm-now">· today: ${esc(p.modern)}</span>` : ""}<br>${esc(SURE[p.conf])}${p.ids > 1 ? `; scholars have suggested ${p.ids} sites` : ""}. <a href="https://www.openbible.info/geo/ancient/${encodeURIComponent(p.slug)}" target="_blank" rel="noopener">More about ${esc(p.name)} ↗</a>`;
    };
    g.addEventListener("click", show);
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        show();
      }
    });
  });
}
