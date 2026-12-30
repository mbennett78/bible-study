// One pattern an older iPhone can't read stops the whole app on its opening screen. Lookbehinds,
// (?<=...) and (?<!...), only work from iOS 16.4, so the app does without them.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

test("no file uses a pattern older iPhones can't read", () => {
  const files = readdirSync("js", { recursive: true }).filter((f) => f.endsWith(".js"));
  assert.deepEqual(
    files.filter((f) => /\(\?<[=!]/.test(readFileSync(`js/${f}`, "utf8"))),
    [],
  );
});
