// Runs every browser test, two at a time, and lists the ones that failed. One that fails is run once
// more by itself, because a few checks depend on timing and can miss when the computer is busy.
// Run: npm run test:e2e            (all of them)
//      npm run test:e2e -- journal split   (only these)
//      npm run test:e2e -- --part=1/4      (the first quarter, to share between machines)
import { spawn } from "node:child_process";
import { readdirSync } from "node:fs";

// The ones that take minutes. They go first, in this order, so each of the four machines gets one.
const LONGEST = ["storyfull", "returns", "movingstory", "touroffer"];
const turn = (name) => (LONGEST.includes(name) ? LONGEST.indexOf(name) : LONGEST.length);

const folder = new URL(".", import.meta.url).pathname;
const args = process.argv.slice(2);
const picked = args.filter((a) => !a.startsWith("--part="));
const [part, parts] = (args.find((a) => a.startsWith("--part=")) || "--part=1/1")
  .slice(7)
  .split("/")
  .map(Number);
const names = readdirSync(folder)
  .filter((f) => f.endsWith(".mjs") && !["harness.mjs", "run.mjs"].includes(f))
  .map((f) => f.slice(0, -4))
  .filter((name) => !picked.length || picked.includes(name))
  .sort((a, b) => turn(a) - turn(b))
  .filter((_, i) => i % parts === part - 1);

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
const missed = [];
const worker = async () => {
  while (queue.length) {
    const name = await run(queue.shift());
    if (name) missed.push(name);
  }
};
await Promise.all([worker(), worker()]);

const failed = [];
for (const name of missed) {
  console.log(`\nTrying ${name} again by itself`);
  if (await run(name)) failed.push(name);
}
console.log(
  failed.length ? `\n${failed.length} failed: ${failed.join(", ")}` : `\nAll ${names.length} passed`,
);
process.exitCode = failed.length || !names.length ? 1 : 0;
