// Every picture the app names by its full path is really in the img folder.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const root = new URL("../../", import.meta.url);
const filesIn = (folder, ending) =>
  readdirSync(new URL(folder, root), { recursive: true })
    .filter((name) => name.endsWith(ending))
    .map((name) => `${folder}/${name}`);

test("every picture named in the code and styles exists", () => {
  const named = new Set();
  for (const file of [...filesIn("js", ".js"), ...filesIn("styles", ".css"), "index.html"])
    for (const [path] of readFileSync(new URL(file, root), "utf8").matchAll(
      /img\/[\w/-]+\.(?:webp|jpg|png|svg)/g,
    ))
      named.add(path);
  assert.ok(named.size > 15, "found the pictures the looks use");
  const missing = [...named].filter((path) => !existsSync(new URL(path, root)));
  assert.deepEqual(missing, []);
});
