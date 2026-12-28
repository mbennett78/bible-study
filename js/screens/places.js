// When and where: the time period, maps and the tribes.
import { TRIBES, eraFor, tribeName } from "../content/history.js";
import { INTROS } from "../content/intros.js";
import { IN_JERUSALEM, NATIONS, ROUTES, SETTINGS, TODAY } from "../content/map-places.js";
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { WORLD, loadMapShapes, mapSvg } from "./maps.js";
import { notesFor, refName } from "./reader.js";
import { shortNow } from "./resources.js";
import { linkRefs } from "./scripture-links.js";

let placesData = null;

// Loads the list of Bible places, once.
export function loadPlaces() {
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
const NATION_NAMES = new Set(NATIONS.map((n) => n[0]));
// Named on the map as water, not with a dot.
const ON_THE_WATER = {
  "Great Sea": 1,
  "Sea of Galilee": 1,
  "Salt Sea": 1,
  Jordan: 1,
  Nile: 1,
  Euphrates: 1,
  Tigris: 1,
  "Adriatic Sea": 1,
};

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

// The "When and where" page: the time, the world around it, and room for the map.
export function whereHtml(book, chapter) {
  const era = eraFor(book, chapter);
  const debated = `<span class="ev ev-debated" title="Careful scholars date this differently">Debated</span>`;
  return `<div class="where-era"><h3>🏛️ The time</h3><p class="where-title"><strong>${esc(era.title)}</strong></p>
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

// Which set of nations to show around a chapter's places.
const TIMES = {
  primeval: "P", patriarchs: "P", exodus: "P", conquest: "P", judges: "P", united: "K", divided: "K", judah: "K",
  monarchyPoems: "K", exile: "X", return: "X", jesus: "N", church: "N", letters: "N",
}; // prettier-ignore

// What a place is called today: its own name today if it has one, otherwise the country.
function todayName(p, byName, deep = 0) {
  const name = placeName(p.id);
  const known = TODAY[p.id] || (/ [2-9]$/.test(p.id) ? "" : TODAY[name]);
  if (known) return known;
  const also = p.modern.match(/^another name for (?:the )?(.+)$/i);
  if (also)
    return byName.has(also[1]) && deep < 3 ? todayName(byName.get(also[1]), byName, deep + 1) : p.country;
  if (
    !p.modern ||
    /^(in|near|about|within|around|between|along|region|intersection|somewhere)\b/i.test(p.modern)
  )
    return p.country;
  const today = shortNow(p.modern);
  return today === name && p.country ? p.country : today;
}

// Bounds that fit a set of spots, in a comfortable shape, neither a ribbon nor a tower.
function fit(spots, least = 1.7) {
  const grow = (r, want) => {
    const m = (r[0] + r[1]) / 2,
      h = Math.max(r[1] - r[0], want) / 2;
    return [m - h, m + h];
  };
  const reach = (list) => [Math.min(...list), Math.max(...list)];
  let la = reach(spots.map((p) => p[0])),
    lo = reach(spots.map((p) => p[1]));
  const cos = Math.cos((((la[0] + la[1]) / 2) * Math.PI) / 180);
  la = grow(la, Math.max((la[1] - la[0]) * 1.22, least * 0.9));
  lo = grow(lo, Math.max((lo[1] - lo[0]) * 1.3, least / cos));
  const tall = (la[1] - la[0]) / ((lo[1] - lo[0]) * cos);
  if (tall > 1.2) lo = grow(lo, (la[1] - la[0]) / (1.2 * cos));
  if (tall < 0.75) la = grow(la, (lo[1] - lo[0]) * cos * 0.75);
  const keep = (r, b) => {
    const span = Math.min(r[1] - r[0], b[1] - b[0]);
    const a = Math.min(Math.max(b[0], r[0]), b[1] - span);
    return [a, a + span];
  };
  return { lat: keep(la, WORLD.lat), lon: keep(lo, WORLD.lon) };
}
const width = (b) => Math.max(b.lon[1] - b.lon[0], b.lat[1] - b.lat[0]);

// Works out the maps for a chapter: a close-up, a wider view when places are far apart, and
// Jerusalem when the chapter names places inside the city.
export function chapterMaps(book, chapter, d, own) {
  const key = `${book}.${chapter}`;
  const era = TIMES[eraFor(book, chapter).id] || "N";
  const full = d.places.map(([id, lat, lon, conf, modern, type, ids, slug, country], i) => ({ i, id, name: placeName(id), lat, lon, conf, modern, type, ids, slug, country: country || "" })); // prettier-ignore
  const byName = new Map(full.map((p) => [p.id, p]));
  const uses = {};
  for (const list of Object.values(d.chapters)) for (const i of list) uses[i] = (uses[i] || 0) + 1;

  const setting = SETTINGS.find(([b, from, to]) => b === book && chapter >= from && chapter <= to);
  const routes = ROUTES[key] || [];
  const said = new Set(d.chapters[key] || []);
  const extra = [...(setting?.[3] || []), ...routes.flatMap((r) => r.stops)].filter(
    (n) => typeof n === "string",
  );
  const all = [...new Set([...said, ...extra.map((n) => byName.get(n)?.i).filter((i) => i !== undefined)])]
    .map((i) => ({
      ...full[i],
      said: said.has(i),
      setting: !!setting?.[3].includes(full[i].id),
      now: todayName(full[i], byName),
      weight:
        (setting?.[3].includes(full[i].id) ? 1000 : 0) +
        (extra.includes(full[i].id) ? 500 : 0) +
        full[i].conf * 20 +
        Math.min(uses[i], 60),
    }))
    .filter((p) => p.type !== "special");
  const caption = setting?.[4] || "";
  const nations = [
    ...new Set(
      all
        .filter((p) => NATION_NAMES.has(p.name) && (p.type === "region" || p.type === "island"))
        .map((p) => p.name),
    ),
  ];

  // One dot for each spot: Bethel and Luz share one. Spots inside Jerusalem share the city's dot.
  const spots = [];
  const city = new Map();
  for (const p of [...all].sort((a, b) => b.weight - a.weight)) {
    if (nations.includes(p.name) || ON_THE_WATER[p.name] || p.type === "people group") continue;
    const inCity = IN_JERUSALEM[p.name];
    if (inCity)
      city.set(inCity[2], { ...p, lat: inCity[0], lon: inCity[1], then: inCity[2], now: inCity[3] });
    let q = p;
    if (p.country === "Jerusalem" || (inCity && p.name !== "Nob")) {
      if (p.name !== "Jerusalem")
        q = {
          ...full[byName.get("Jerusalem").i],
          now: "Jerusalem",
          weight: p.weight,
          said: p.said,
          setting: p.setting,
        };
    }
    const twin = spots.find((s) => Math.abs(s.lat - q.lat) < 0.004 && Math.abs(s.lon - q.lon) < 0.004);
    if (!twin) spots.push({ ...q, then: q.name + (q.conf === 1 ? "?" : "") });
    else if (twin.name !== q.name && !twin.also) {
      twin.also = q.name;
      twin.then = `${twin.name} (${q.name})${twin.conf === 1 ? "?" : ""}`;
    }
  }
  if (setting?.[3].includes("Upper room")) {
    const [lat, lon, then, now] = IN_JERUSALEM["Upper room"];
    city.set(then, {
      lat,
      lon,
      then,
      now,
      conf: 1,
      name: then,
      modern: now,
      note: "The traditional site. The Gospels don't say which house it was.",
    });
  }

  const at = (n) => (typeof n === "string" ? [byName.get(n).lat, byName.get(n).lon] : n);
  const ways = routes.map((r) => r.stops.map(at));
  const nationAt = nations.map((n) => NATIONS.find((r) => r[0] === n)).map((r) => [r[1], r[2]]);
  const spotAt = spots.map((p) => [p.lat, p.lon]);
  const views = [];
  const base = {
    places: spots,
    nations,
    routes: ways,
    era,
    caption: `Places in ${refName({ book, chapter })}`,
  };
  const poem = book === "PRO" || book === "PSA" || book === "ECC";
  const enough = spots.length || nations.length > 1 || (nations.length && !poem) || (setting && all.length);
  const waterAt = all.filter((p) => ON_THE_WATER[p.name] && p.name !== "Great Sea").map((p) => (p.name === "Jordan" ? [32.1, 35.55] : [p.lat, p.lon])); // prettier-ignore
  if (enough || waterAt.length) {
    const every = [...spotAt, ...nationAt, ...ways.flat(), ...waterAt];
    const wide = fit(every);
    // The close-up: the tightest group that holds most of the places, or the setting.
    let near = null;
    const settled = new Set(setting?.[3]);
    const hub = [
      ...spots.filter((p) => p.setting).map((p) => [p.lat, p.lon]),
      ...nations.map((n, i) => settled.has(n) && nationAt[i]).filter(Boolean),
    ];
    if (ways.length) near = ways.flat();
    else if (spotAt.length) {
      const about = (c, r) => spotAt.filter((q) => Math.abs(q[0] - c[0]) < r && Math.abs(q[1] - c[1]) < r);
      const groups = spotAt.map((c) => about(c, 1.6)).sort((a, b) => b.length - a.length);
      if (hub.length && width(fit(hub)) < width(wide) / 2)
        near = hub.concat(
          spotAt.filter((q) => hub.some((h) => Math.abs(q[0] - h[0]) < 1.2 && Math.abs(q[1] - h[1]) < 1.2)),
        );
      else if (
        !hub.length &&
        (groups[0].length >= Math.max(3, spotAt.length * 0.4) || groups[0].length === spotAt.length)
      )
        near = groups[0];
    }
    const close = near && fit(near);
    if (close && width(wide) > width(close) * 1.8) {
      views.push({ ...base, id: "near", label: "Close up", bounds: close });
      views.push({ ...base, id: "wide", label: "Wider view", bounds: wide });
    } else views.push({ ...base, id: "near", label: "Map", bounds: wide });
  }
  const inside = [...city.values()];
  const telling = inside.filter(
    (p) => !["City of David", "Mount Zion", "The temple", "Mount Moriah"].includes(p.then),
  );
  if (era !== "P" && telling.length) {
    const temple = IN_JERUSALEM["Holy Place"];
    if (!inside.some((p) => /temple|Moriah/.test(p.then)))
      inside.push({
        lat: temple[0],
        lon: temple[1],
        then: temple[2],
        now: temple[3],
        name: temple[2],
        modern: temple[3],
        conf: 3,
        weight: 999,
      });
    const b = fit([...inside.map((p) => [p.lat, p.lon]), [31.7705, 35.2285], [31.7825, 35.2385]], 0.016);
    views.push({
      id: "city",
      label: "Jerusalem",
      city: true,
      places: inside,
      bounds: b,
      caption: `Jerusalem in ${refName({ book, chapter })}`,
    });
    if (views[0].id !== "city" && telling.length >= spots.length - 1) views.unshift(views.pop());
  }
  if (own) {
    const mine = {
      ...own,
      id: "own",
      label: own.eden || own.bounds.lon[1] - own.bounds.lon[0] > 1 ? "Map" : "Close up",
      era: own.era || era,
      written: true,
    };
    const wider =
      mine.label === "Close up" && views[0] ? [{ ...views.at(-1), id: "wide", label: "Wider view" }] : [];
    views.splice(0, views.length, mine, ...wider);
  }
  return { views, all: all.filter((p) => p.said), caption, routes };
}

// A map written for the chapter itself, or the one it shares (Genesis 3 and 4 look back to Eden).
const ownMap = (book, chapter) =>
  (notesFor(book, chapter) || {}).map ||
  (book === "GEN" && (chapter === 3 || chapter === 4) ? notesFor("GEN", 2).map : null);

// Adds the map and the places of a chapter. Step by step:
//   1. Show the tribes, if the chapter is about them.
//   2. Load the places it names and the coastlines.
//   3. Draw the map, with buttons when there is more than one view.
//   4. Tapping a place tells where it is today.
export async function fillWhere(el, book, chapter) {
  const box = el.querySelector("#wherePlaces");
  if (!box) return;
  const key = `${book}.${chapter}`;
  box.dataset.key = key;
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
  const [d, shapes] = await Promise.all([loadPlaces(), loadMapShapes()]);
  if (box.dataset.key !== key || !box.isConnected) return;
  if (!d || !shapes) {
    box.innerHTML = `<p class="muted small-print">The map couldn't load. Check the internet connection and try again.</p>`;
    return;
  }
  const { views, all, caption, routes } = chapterMaps(book, chapter, d, ownMap(book, chapter));
  if (!views.length) {
    box.innerHTML = `<h3>🧭 The places</h3><p class="muted small-print">${all.length ? `This chapter mentions ${all.map((p) => `${esc(p.name)} (today ${esc(p.now || p.name)})`).join(", ")} in passing.` : "This chapter doesn't name a place, so there is no map."}</p>${INTROS[book]?.setting ? `<p><strong>The setting of ${esc(BOOK_BY_ID[book].name)}:</strong> ${esc(INTROS[book].setting)}</p>` : ""}`;
    return;
  }
  const row = (p) =>
    `<li><a href="https://www.openbible.info/geo/ancient/${encodeURIComponent(p.slug)}" target="_blank" rel="noopener"><strong>${esc(p.name)}</strong></a> <span class="muted">today ${esc([p.now || p.name, p.country].filter((x, i, a) => x && a.indexOf(x) === i && !(i && a[0].includes(x))).join(", "))}${p.conf < 3 ? ` · ${esc(SURE[p.conf].toLowerCase())}` : ""}</span></li>`;
  const way = routes.length
    ? `<p class="map-way small-print">${routes.map((r, i) => `<span class="way-line${i ? " is-back" : ""}"></span>${esc(r.who)}`).join(" &nbsp; ")}<br><span class="muted">The line joins the stops in order. The exact way they went isn't known.</span></p>`
    : "";
  const hint = "Tap a place to see where it is today and how sure scholars are.";
  box.innerHTML = `<h3>🧭 The places</h3>
    ${caption ? `<p class="map-setting">${esc(caption)}</p>` : ""}
    <div class="map-tools"><div class="map-views" role="group" aria-label="Choose a map">${views.length > 1 ? views.map((v, i) => `<button type="button" data-view-map="${i}" aria-pressed="${!i}">${esc(v.label)}</button>`).join("") : ""}</div>
      <button type="button" class="map-bigger" id="mapBigger" aria-pressed="false">Bigger map</button></div>
    <div class="map-scroll" id="mapHere"></div>
    <div id="mapWay">${way}</div>
    <p class="map-note" id="whereNote" aria-live="polite">${hint}</p>
    <p class="muted small-print" id="mapCaption"></p>
    ${all.length ? `<details class="where-all"><summary>Names then and now (${all.length})</summary><ul class="where-list">${all.map(row).join("")}</ul></details>` : ""}
    <details class="where-all"><summary>Where the maps come from</summary><p class="muted small-print">Places: <a href="https://www.openbible.info/geo/" target="_blank" rel="noopener">OpenBible.info</a> (CC BY), which weighs what scholars and archaeologists have suggested. A name with a question mark is uncertain. Coastlines and today's borders: <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a>; some borders are disputed. Land heights: <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Terrain Tiles</a>, from SRTM and GMTED2010 (U.S. Geological Survey) and ETOPO1 (NOAA).</p></details>`;

  const here = box.querySelector("#mapHere"),
    note = box.querySelector("#whereNote"),
    bigger = box.querySelector("#mapBigger");
  let now = 0,
    big = false;
  const draw = () => {
    const v = views[now];
    const room = Math.min(Math.max(here.clientWidth || 340, 280), 680);
    // The bigger map has more room between places, and larger words.
    const wide = big ? Math.max(room * 2, 900) : room;
    here.innerHTML = mapSvg(v, big ? wide / 1.35 : wide);
    here.classList.toggle("is-big", big);
    here.firstElementChild.style.width = `${wide}px`;
    here.scrollLeft = big ? (here.scrollWidth - here.clientWidth) / 2 : 0;
    note.textContent = hint;
    box.querySelector("#mapWay").hidden = !v.routes?.length;
    box.querySelector("#mapCaption").textContent = v.written
      ? v.caption
      : v.city
        ? "The solid shape is today's Temple Mount. The dotted line is the wall of the Old City, built in the 1500s. Gates from Bible times are placed about where most reconstructions put them."
        : "";
  };
  box.querySelectorAll("[data-view-map]").forEach((b) =>
    b.addEventListener("click", () => {
      now = Number(b.dataset.viewMap);
      box.querySelectorAll("[data-view-map]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      draw();
    }),
  );
  bigger.addEventListener("click", () => {
    big = !big;
    bigger.setAttribute("aria-pressed", String(big));
    bigger.textContent = big ? "Smaller map" : "Bigger map";
    draw();
  });
  const show = (g) => {
    const p = views[now].places[Number(g.dataset.place)];
    here.querySelectorAll(".map-place").forEach((x) => x.classList.toggle("is-on", x === g));
    const today = [p.now, p.country].filter((x, i, a) => x && !(i && a[0]?.includes(x))).join(", ");
    note.innerHTML = `<strong class="nm-then">${esc(p.then)}</strong>${today ? ` <span class="nm-now">· today: ${esc(today)}</span>` : ""}<br>${
      p.note
        ? esc(p.note)
        : `${esc(SURE[p.conf])}${p.ids > 1 ? `; scholars have suggested ${p.ids} sites` : ""}.${p.slug ? ` <a href="https://www.openbible.info/geo/ancient/${encodeURIComponent(p.slug)}" target="_blank" rel="noopener">More about ${esc(p.name)} ↗</a>` : ""}`
    }`;
  };
  here.addEventListener("click", (e) => {
    const g = e.target.closest(".map-place");
    if (g) show(g);
  });
  here.addEventListener("keydown", (e) => {
    const g = e.target.closest(".map-place");
    if (g && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      show(g);
    }
  });
  draw();
}
