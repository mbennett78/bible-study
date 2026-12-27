// Every painted look, and every season's painting, has its own gentle motion for Lively pictures.
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { paintingMotion } from "../../js/art/painting-motion.js";

const seasons = readdirSync(new URL("../../img/season", import.meta.url)).map((f) => f.replace(".jpg", ""));
const holyLand = ["jerusalem-south", "jerusalem", "tiberias", "tabor"];
const looks = [
  "classic4",
  "summit",
  "golden",
  "chapel",
  "lighthouse",
  "peacocks",
  "farms",
  "sunrise",
  "woodland",
  "roses",
];

test("each painting has something that moves", () => {
  for (const key of [...seasons, ...holyLand, ...looks]) {
    const svg = paintingMotion(key);
    assert.match(svg, /class="pm-/, `${key} has no motion`);
    assert.doesNotMatch(svg, /undefined|NaN/, `${key} has a bad number`);
  }
});

test("a phone never has too much moving at once", () => {
  for (const key of [...seasons, ...holyLand, ...looks]) {
    const pieces = paintingMotion(key).match(/class="pm-/g).length;
    assert.ok(pieces <= 60, `${key} has ${pieces} moving pieces`);
  }
});
