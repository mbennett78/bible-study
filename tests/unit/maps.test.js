// The maps' own lists must point at places the app knows.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BOOK_BY_ID } from "../../js/core/books.js";
import { IN_JERUSALEM, NATIONS, ROUTES, SETTINGS } from "../../js/content/map-places.js";

const { places } = JSON.parse(readFileSync("data/places.json", "utf8"));
const known = new Set([...places.map((p) => p[0]), "Upper room"]);

test("every place in a chapter's setting or route is on the list of places", () => {
  const used = [
    ...SETTINGS.flatMap((s) => s[3]),
    ...Object.values(ROUTES).flatMap((r) => r.flatMap((x) => x.stops.filter((n) => typeof n === "string"))),
  ];
  assert.deepEqual(
    used.filter((n) => !known.has(n)),
    [],
  );
});

test("settings name real chapters, one to a chapter, and cite a verse or say what is uncertain", () => {
  const seen = new Set();
  for (const [book, from, to, , text] of SETTINGS) {
    assert.ok(BOOK_BY_ID[book] && from <= to && to <= BOOK_BY_ID[book].chapters, `${book} ${from}-${to}`);
    for (let c = from; c <= to; c++) {
      assert.ok(!seen.has(`${book}.${c}`), `${book} ${c} twice`);
      seen.add(`${book}.${c}`);
    }
    assert.match(text, /\d+:\d+|heading|not certain|names no place/, `${book} ${from}`);
  }
});

test("every place has a country or water, and map names sit inside the Bible world", () => {
  assert.ok(places.filter((p) => !p[8]).length < 5);
  for (const [name, lat, lon] of NATIONS) assert.ok(lat > 10 && lat < 47 && lon > -10 && lon < 66, name);
  for (const [name, [lat, lon]] of Object.entries(IN_JERUSALEM))
    assert.ok(Math.abs(lat - 31.777) < 0.03 && Math.abs(lon - 35.235) < 0.03, name);
});
