// Writes the list in js/preload.js: every file the app needs before it can open, found by following
// the imports from js/app.js. Run it after adding or removing files: npm run preloads
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, posix } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const IMPORT = /^(?:import|export)\s[^;]*?from\s*"([^"]+)"|^import\s*"([^"]+)"/gm;

// Every file reached from js/app.js, nearest first, as addresses such as "js/core/dom.js".
export function startupFiles() {
  const found = ["js/app.js"];
  for (const file of found) {
    const code = readFileSync(ROOT + file, "utf8");
    for (const [, from, alone] of code.matchAll(IMPORT)) {
      const next = posix.join(dirname(file), from || alone);
      if (!found.includes(next) && existsSync(ROOT + next)) found.push(next);
    }
  }
  return found;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const target = `${ROOT}js/preload.js`;
  const list = startupFiles()
    .sort()
    .map((file) => `  "${file}",\n`)
    .join("");
  const now = readFileSync(target, "utf8");
  writeFileSync(
    target,
    now.replace(/(const FILES = \[\n)[^\]]*(\];)/, (_, start, end) => start + list + end),
  );
  console.log(`${list.split("\n").length - 1} files listed in js/preload.js`);
}
