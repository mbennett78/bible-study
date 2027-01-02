// Page width (Settings > Reading): Narrow, Medium or Wide Bible text on an iPad, saved for next time.
// Run: node tests/e2e/pagewidth.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({
      json: {
        data: {
          content:
            '<p><span data-number="1" class="v">1</span>For God so loved the world, that He gave His only begotten Son, that whoever believes in Him shall not perish, but have eternal life.</p>',
          copyright: "c",
        },
      },
    }),
  );
  await ctx.addInitScript(() => {
    if (!localStorage.getItem("bible-study:v1"))
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({
          apiBibleKey: "k",
          nasbBibleId: "x",
          setup: { done: true },
          name: "Mary",
          newsOff: true,
          show: { buddy: false },
          last: { book: "JHN", chapter: 3 },
        }),
      );
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(800);
  const width = async (w) => {
    await page.evaluate((v) => {
      const s = document.querySelector("#pageWidth");
      s.value = v;
      s.dispatchEvent(new Event("change", { bubbles: true }));
    }, w);
    await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
    await page.waitForTimeout(300);
    return page.$eval("#view-read .reader", (r) => r.getBoundingClientRect().width);
  };
  check(
    "Settings offers a Page width choice, Medium to start",
    (await page.$eval("#pageWidth", (s) => s.value)) === "medium" &&
      (await page.$$("#pageWidth option")).length === 3,
  );
  const m = await width("medium"),
    n = await width("narrow"),
    w = await width("wide");
  check("Narrow is narrower and Wide is wider than Medium", n < m && w > m, `${n} ${m} ${w}`);
  await page.reload();
  await page.waitForTimeout(800);
  check(
    "the choice is kept",
    (await page.evaluate(() => document.documentElement.dataset.pageWidth)) === "wide" &&
      (await page.$eval("#pageWidth", (s) => s.value)) === "wide",
  );
  // A big computer screen: with the study notes put away, no empty space is left where they were.
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.evaluate(() => document.querySelector("[data-readmode=plain]").click());
  for (const size of ["medium", "wide"]) {
    await width(size);
    const gaps = await page.evaluate(() => {
      const r = document.querySelector("#view-read .reader").getBoundingClientRect(),
        v = document.querySelector("#view-read").getBoundingClientRect();
      return [Math.round(r.left - v.left), Math.round(v.right - r.right)];
    });
    check(
      `Bible only on a big screen, ${size}: the text sits in the middle`,
      Math.abs(gaps[0] - gaps[1]) <= 24 && gaps[0] < 260,
      gaps.join(" "),
    );
  }
  await page.evaluate(() => document.querySelector(".tabbar [data-view=home]").click());
  // iPhone Duo: opened flat (wide but short), opened upright, and closed and turned sideways.
  await page.evaluate(() => {
    document.querySelector("#pageWidth").value = "medium";
  });
  await page.setViewportSize({ width: 951, height: 585 });
  await page.waitForTimeout(400);
  check(
    "opened flat, the side menu leaves room for Buddy below it",
    await page.evaluate(
      () =>
        innerHeight - [...document.querySelectorAll(".tabbar button")].pop().getBoundingClientRect().bottom >=
        116,
    ),
  );
  await page.setViewportSize({ width: 669, height: 867 });
  await page.evaluate(() => document.querySelector("#refButton").click());
  await page.waitForTimeout(400);
  const tile = await page.evaluate(() =>
    Math.min(
      ...[...document.querySelectorAll("#pickerBody .book-tile")].map((t) => t.getBoundingClientRect().width),
    ),
  );
  check("opened upright, the book tiles are wide enough for the long names", tile >= 96, String(tile));
  await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));
  await page.setViewportSize({ width: 594, height: 368 });
  await page.waitForTimeout(400);
  const barH = await page.$eval(".topbar", (b) => b.getBoundingClientRect().height);
  check("closed and sideways, the top bar is one line", barH < 70, String(barH));
  check("no page errors", !errors.length, errors.join("; "));
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
