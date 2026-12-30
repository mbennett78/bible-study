// js/preload.js asks for the app's files early. A file missing from it only costs a moment, so new files
// may wait for the next `npm run preloads`; but every file named must be one the app really opens with.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { startupFiles } from "../../tools/list-preloads.mjs";

test("the early list names only files the app opens with, and nearly all of them", () => {
  const listed = [...readFileSync("js/preload.js", "utf8").matchAll(/^ {2}"([^"]+)",$/gm)].map((m) => m[1]);
  const needed = startupFiles();
  assert.deepEqual(
    listed.filter((f) => !needed.includes(f)),
    [],
    "run: npm run preloads",
  );
  assert.ok(listed.length > needed.length * 0.85, "run: npm run preloads");
});
