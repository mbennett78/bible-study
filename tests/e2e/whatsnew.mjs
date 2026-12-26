// "What's new" never shows on Home or over anything; recent updates are only listed in Settings.
// Run: node tests/e2e/whatsnew.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const base = { apiBibleKey: "k", nasbBibleId: "x", tourSeen: true, name: "Mary", show: { buddy: false } };
  for (const [who, state] of [
    ["a set-up person", { setup: { done: true } }],
    [
      "someone who had the notes on before",
      { setup: { done: true }, newsOff: false, newsSeen: "2026-11-24" },
    ],
    ["a new person", { setup: {}, tourSeen: false }],
  ]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Text</p>" } } }));
    await ctx.addInitScript((s) => localStorage.setItem("bible-study:v1", JSON.stringify(s)), {
      ...base,
      ...state,
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(site.url);
    await page.waitForTimeout(800);
    check(
      `${who}: no What's new on Home`,
      !/what's new|got it/i.test(await page.textContent("#homeView")) && Boolean(await page.$("#homeBooks")),
    );
    if (state.setup.done) check(`${who}: nothing opens over Home`, !(await page.$("dialog[open]")));
    check(
      `${who}: Settings still lists recent updates`,
      (await page.$$("#newsList details")).length >= 1 ||
        /No updates in the last 30 days/.test(await page.textContent("#newsList")),
    );
    check(`${who}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
