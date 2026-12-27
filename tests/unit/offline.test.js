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

test("every style file is linked in the page and in the offline list, layout.css last", () => {
  const linked = [...readFileSync("index.html", "utf8").matchAll(/rel="stylesheet" href="([^"]+)"/g)].map(
    (m) => m[1],
  );
  const files = readdirSync("styles")
    .filter((f) => f.endsWith(".css"))
    .map((f) => `styles/${f}`);
  assert.deepEqual([...linked].sort(), files.sort());
  assert.deepEqual(
    linked.filter((f) => !list.includes(f)),
    [],
  );
  assert.equal(linked.at(-1), "styles/layout.css");
});
