// Kids' storybook: tapping someone in a story picture makes them hop with a twinkle, only with
// Lively pictures; with motion turned down the picture stays still.
// Run: node tests/e2e/storytap.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  // The last number is how far across the picture to tap, where someone stands. Daniel 6 is a picture book (js/art/picture-book.js); Genesis 22 is a single storybook picture.
  for (const [graphics, lively, book, chapter, picture, across] of [
    ["lively", true, "DAN", 6, ".picture-book", 0.5],
    ["simple", false, "DAN", 6, ".picture-book", 0.5],
    ["lively", true, "GEN", 22, "svg.storybook", 0.65],
    ["simple", false, "GEN", 22, "svg.storybook", 0.65],
  ]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) =>
      r.fulfill({ json: { data: { content: '<p><span class="v" data-number="1">1</span>Text</p>' } } }),
    );
    await ctx.addInitScript(
      ([graphics, book, chapter]) =>
        localStorage.setItem(
          "bible-study:v1",
          JSON.stringify({
            apiBibleKey: "k",
            nasbBibleId: "x",
            setup: { done: true },
            wordTipSeen: true,
            newsOff: true,
            style: "animated",
            graphics,
            last: { book, chapter },
          }),
        ),
      [graphics, book, chapter],
    );
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(site.url);
    await page.waitForTimeout(900);
    await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
    await page.waitForTimeout(800);
    const has = await page.$(picture);
    if (lively) check(`${book} ${chapter} shows its story picture`, Boolean(has));
    if (has) {
      const hit = await page.evaluate(
        ([picture, across]) => {
          const svg = document.querySelector(picture);
          svg.scrollIntoView({ block: "center" });
          const r = svg.getBoundingClientRect();
          const [x, y] = [r.left + r.width * across, r.top + r.height * 0.7];
          const el = document.elementFromPoint(x, y);
          el.dispatchEvent(
            new MouseEvent("click", {
              bubbles: true,
              clientX: x,
              clientY: y,
            }),
          );
          return [
            Boolean(svg.querySelector(".sb-hop")),
            Boolean(svg.querySelector(".sb-tapstar, .pb-tapstar")),
          ];
        },
        [picture, across],
      );
      if (lively)
        check("tapping the picture makes someone hop with a twinkle", hit[0] && hit[1], JSON.stringify(hit));
      else check("with still pictures, tapping does nothing", !hit[0] && !hit[1]);
    } else if (!lively) check("with still pictures, tapping does nothing", true);
    check(`no page errors (${book}, ${graphics})`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
