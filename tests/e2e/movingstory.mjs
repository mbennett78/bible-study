// Moving stories in the kids' look: they play only with Lively pictures and when the device
// welcomes motion; otherwise the same picture rests, whole and still.
// Run: node tests/e2e/movingstory.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const SHOTS = process.env.SHOTS; // a folder to save a picture of each case in
const site = await serve();
const browser = await chromium.launch();
let stopped = null;

async function open(graphics, reducedMotion, width, book = "GEN", chapter = 7) {
  const ctx = await browser.newContext({
    viewport: { width, height: 844 },
    reducedMotion,
    serviceWorkers: "block",
  });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({ json: { data: { content: '<p><span class="v" data-number="1">1</span>Text</p>' } } }),
  );
  const saved = {
    apiBibleKey: "k",
    nasbBibleId: "x",
    setup: { done: true },
    tourSeen: true,
    wordTipSeen: true,
    newsOff: true,
    style: "animated",
    lookPicked: true,
    graphics,
    last: { book, chapter },
  };
  await ctx.addInitScript((s) => localStorage.setItem("bible-study:v1", s), JSON.stringify(saved));
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await page.waitForTimeout(1000);
  await page.evaluate(() =>
    document.querySelector(".moving-story")?.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await page.waitForTimeout(600);
  return { ctx, page, errors };
}

// What the story is doing: its size, how many movements are running, and what shows at rest.
const look = () => {
  const el = document.querySelector(".moving-story");
  if (!el) return null;
  const box = el.getBoundingClientRect();
  const shade = (s) => Number(getComputedStyle(el.querySelector(s)).opacity);
  return {
    width: box.width,
    ratio: box.width / box.height,
    wide: document.documentElement.scrollWidth > innerWidth,
    running: el.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length,
    dark: shade(".mv-storm") + shade(".mv-clouds") + shade(".mv-rain") + shade(".mv-veil"),
  };
};

try {
  await Promise.all(
    [
      ["Lively", "lively", "no-preference", 390],
      ["Lively on a small phone", "lively", "no-preference", 320],
      ["Lively with reduced motion", "lively", "reduce", 390],
      ["Still pictures", "simple", "no-preference", 390],
      ["Text only", "none", "no-preference", 390],
    ].map(async ([name, graphics, motion, width]) => {
      const { ctx, page, errors } = await open(graphics, motion, width);
      const got = await page.evaluate(look);
      if (graphics === "none") check(`${name}: no picture`, !got?.width, JSON.stringify(got));
      else {
        check(
          `${name}: the picture fits`,
          got && Math.abs(got.ratio - 1.8) < 0.02 && !got.wide,
          JSON.stringify(got),
        );
        const plays = graphics === "lively" && motion !== "reduce";
        check(
          `${name}: ${plays ? "it plays" : "nothing moves"}`,
          plays ? got?.running > 10 : got?.running === 0,
        );
        if (!plays) check(`${name}: it rests in fair weather`, got?.dark === 0);
      }
      check(`${name}: no page errors`, !errors.length, errors.join(" | "));
      if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}.png` });
      await ctx.close();
    }),
  );
  // Every other moving story, in its chapter: it fits a small phone, plays, and rests when asked.
  for (const [book, chapter, label] of [
    ["GEN", 21, "Isaac"],
    ["GEN", 24, "Rebekah"],
    ["GEN", 33, "Esau"],
    ["GEN", 41, "Pharaoh"],
    ["EXO", 15, "Miriam"],
    ["JOS", 3, "Priests"],
    ["LUK", 2, "Bethlehem"],
    ["MAT", 1, "Bethlehem"],
    ["DAN", 6, "Daniel"],
  ]) {
    for (const motion of ["no-preference", "reduce"]) {
      const { ctx, page, errors } = await open("lively", motion, 320, book, chapter);
      const name = `${book} ${chapter}${motion === "reduce" ? " with reduced motion" : ""}`;
      const got = await page.evaluate(() => {
        const el = document.querySelector(".moving-story, .picture-book");
        const box = el?.getBoundingClientRect();
        return {
          label: el?.getAttribute("aria-label"),
          ratio: box?.width / box?.height,
          wide: document.documentElement.scrollWidth > innerWidth,
          running: el?.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length,
          still: document.querySelectorAll("svg.storybook").length,
        };
      });
      const fits = got.label?.includes(label) && Math.abs(got.ratio - 1.8) < 0.02 && !got.wide;
      check(`${name}: the right story, and it fits`, fits, JSON.stringify(got));
      if (motion === "reduce") check(`${name}: nothing moves`, got.running === 0);
      else check(`${name}: it plays`, got.running > 5, String(got.running));
      if (book === "LUK") check(`${name}: the shepherds show too`, got.still === 1);
      check(`${name}: no page errors`, !errors.length, errors.join(" | "));
      if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}.png` });
      await ctx.close();
    }
  }

  // A caption that quotes the Bible names the translation; one that doesn't stays bare.
  for (const [book, chapter, lines] of [
    ["JHN", 11, 1],
    ["GEN", 21, 0],
  ]) {
    const { ctx, page } = await open("lively", "reduce", 320, book, chapter);
    const got = await page.locator(".story-bible a[href='https://berean.bible']").count();
    check(`${book} ${chapter}: ${lines ? "names the Bible it quotes" : "no Bible line"}`, got === lines);
    if (SHOTS && got) {
      await page.locator(".story-bible").scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${SHOTS}/${book}-${chapter}-line.png` });
    }
    await ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
