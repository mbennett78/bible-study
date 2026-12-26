// Runs every browser test, two at a time, and lists the ones that failed.
// Run: npm run test:e2e            (all of them)
//      npm run test:e2e -- journal split   (only these)
import { spawn } from "node:child_process";
import { readdirSync } from "node:fs";

const folder = new URL(".", import.meta.url).pathname;
const picked = process.argv.slice(2);
const names = readdirSync(folder)
  .filter((f) => f.endsWith(".mjs") && !["harness.mjs", "run.mjs"].includes(f))
  .map((f) => f.slice(0, -4))
  .filter((name) => !picked.length || picked.includes(name));

const run = (name) =>
  new Promise((done) => {
    let output = "";
    const test = spawn(process.execPath, [`${folder}${name}.mjs`]);
    test.stdout.on("data", (d) => (output += d));
    test.stderr.on("data", (d) => (output += d));
    test.on("close", (code) => {
      console.log(`${code ? "FAILED" : "passed"}  ${name}`);
      if (code) console.log(output.replace(/^ok .*\n/gm, ""));
      done(code ? name : null);
    });
  });

const queue = [...names];
const failed = [];
const worker = async () => {
  while (queue.length) {
    const name = await run(queue.shift());
    if (name) failed.push(name);
  }
};
await Promise.all([worker(), worker()]);
console.log(
  failed.length ? `\n${failed.length} failed: ${failed.join(", ")}` : `\nAll ${names.length} passed`,
);
process.exitCode = failed.length || !names.length ? 1 : 0;
