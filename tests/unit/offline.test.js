// The offline list in sw.js has to name every module the app opens with.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const sw = readFileSync("sw.js", "utf8");
const list = new Function(`${sw.slice(0, sw.indexOf("self.addEventListener"))}; return SHELL;`)();

test("every file in the offline list exists, once", () => {
  assert.deepEqual(
    list.filter((f) => f !== "./" && !existsSync(f)),
    [],
  );
  assert.equal(new Set(list).size, list.length);
});

test("every module the app opens with is in the offline list", () => {
  const folders = ["core", "screens", "art", "buddy", "games", "content", "chapters", "verses"];
  const modules = folders.flatMap((d) => readdirSync(`js/${d}`).map((f) => `js/${d}/${f}`));
  assert.deepEqual(
    modules.filter((f) => f.endsWith(".js") && !list.includes(f)),
    [],
  );
});
