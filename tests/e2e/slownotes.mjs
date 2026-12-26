// Study notes on a poor connection: the panel says they're on the way, tries again by itself,
// and offers "Try again" if they can't be had. It never says a chapter has no notes.
// Run: node tests/e2e/slownotes.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();

// Opens Jeremiah 18 with Reference & Resources showing. `answer` decides what happens to `file`.
async function open(file, answer) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Words</p>" } } }));
  await ctx.route(file, answer);
  await ctx.addInitScript(() => {
    if (localStorage.getItem("bible-study:v1")) return;
    const saved = { apiBibleKey: "k", nasbBibleId: "x", setup: { done: true }, tourSeen: true, wordTipSeen: true };
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({ ...saved, style: "classic", last: { book: "JER", chapter: 18 } }),
    );
  });
  const page = await ctx.newPage();
  await page.goto(site.url);
  await page.click(".tabbar [data-view=read]");
  await page.evaluate(() => document.querySelector("#refTab,#refEdge").click());
  return page;
}
const versesButton = '.ref-tile[data-tab="verses"]';

try {
  let release;
  const held = new Promise((ok) => (release = ok));
  let page = await open(/js\/chapters\/jer\.js/, async (r) => {
    await held;
    r.continue();
  });
  await page.waitForSelector(".notes-wait");
  check(
    "while the notes load, the panel says so",
    /Getting the study notes for Jeremiah/.test(await page.textContent(".notes-wait")),
  );
  release();
  await page.waitForSelector(versesButton);
  check("the buttons fill in when the notes arrive", (await page.locator(".notes-wait").count()) === 0);

  let broken = true;
  page = await open(/js\/chapters\/jer\.js/, (r) => (broken ? r.abort() : r.continue()));
  await page.waitForSelector("[data-notes-again]", { timeout: 15000 });
  check("if they can't be had, there's a Try again button", true);
  broken = false;
  await page.click("[data-notes-again]");
  await page.waitForSelector(versesButton, { timeout: 15000 });
  check("Try again brings the notes in", true);

  let asked = 0;
  page = await open(/js\/verses\/jer\.js/, (r) => (++asked < 2 ? r.abort() : r.continue()));
  await page.waitForSelector(versesButton, { timeout: 15000 });
  await page.click(versesButton);
  check("a missed file of verse notes is asked for again", (await page.locator(".full-note .sp-sources").count()) === 1);
} catch (e) {
  check("no crash", false, e.message);
}
await browser.close();
site.close();
finish();
