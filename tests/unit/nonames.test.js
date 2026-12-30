// The app is a gift to a family: nothing in it names or credits whoever made it, and the
// private work diary stays out of the repository.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const files = (existsSync(".git") ? execFileSync("git", ["ls-files"], { encoding: "utf8" }) : "")
  .split("\n")
  .filter(
    (f) =>
      /\.(js|mjs|html|css|md|json|webmanifest|ts|sql|py|sh|yml)$/.test(f) && !/^(data|js\/vendor)\//.test(f),
  );

test("no page, note or comment names or credits a maker", () => {
  const credit = new RegExp(["mel" + "issa", "ben" + "nett", "app('s)? developer"].join("|"), "i");
  // The address the recorded voices play from is the one exception.
  const voices = "https://mben" + "nett78.github.io";
  const found = files.filter(
    (f) => f !== "tests/unit/nonames.test.js" && credit.test(readFileSync(f, "utf8").replaceAll(voices, "")),
  );
  assert.deepEqual(found, []);
});

test("the work diary isn't in the repository", () => {
  assert.ok(!files.includes("STATUS.md"));
});
