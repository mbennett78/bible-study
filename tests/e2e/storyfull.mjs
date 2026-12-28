// A kids' story in full screen: it opens, zooms with two fingers and the mouse wheel, turns its
// pages, goes on to the next story, and comes back to the right verses.
// Run: node tests/e2e/storyfull.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const SHOTS = process.env.SHOTS; // a folder to save pictures in
const site = await serve();
const browser = await chromium.launch();
let stopped = null;
const text = Array.from(
  { length: 28 },
  (_, i) => `<p><span class="v" data-number="${i + 1}">${i + 1}</span>${"Words to read. ".repeat(12)}</p>`,
).join("");

async function tryOn(name, size, touch) {
  const ctx = await browser.newContext({
    viewport: size,
    serviceWorkers: "block",
    hasTouch: touch,
    isMobile: touch,
  });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: text } } }));
  await ctx.addInitScript(
    (s) => localStorage.setItem("bible-study:v1", s),
    JSON.stringify({
      apiBibleKey: "k",
      nasbBibleId: "x",
      setup: { done: true },
      tourSeen: true,
      wordTipSeen: true,
      lookPicked: true,
      style: "animated",
      graphics: "full",
      last: { book: "DAN", chapter: 6 },
    }),
  );
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await page.waitForTimeout(1200);
  const now = () =>
    page.evaluate(() => {
      const box = (q) => {
        const r = document.querySelector(q)?.getBoundingClientRect();
        return r && { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width };
      };
      const from = document.querySelector(".pb-page.now")?.dataset.from;
      return {
        open: Boolean(document.querySelector(".story-full[open]")),
        picture: box("#passageArt .picture-book"),
        next: box('[data-turn="1"]:not([hidden]), .story-on:not([hidden])'),
        words: box(".story-words"),
        close: box("[data-full-close]"),
        page: document.querySelector(".story-page")?.textContent,
        title: document.title,
        verse: box(`#reader [data-number="${from}"]`)?.top,
        home: document.querySelector("#passageArt").parentElement.className,
        wide: innerWidth,
        tall: innerHeight,
      };
    });
  const small = await now();
  await page.click(".story-expand");
  await page.waitForTimeout(600);
  const full = await now();
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}.png` });
  const inside = (r) => r.left >= -1 && r.top >= -1 && r.right <= full.wide + 1 && r.bottom <= full.tall + 1;
  check(`${name}: opens with a bigger picture`, full.open && full.picture.width > small.picture.width * 1.2);
  check(
    `${name}: the picture, words, Next and Close all fit`,
    [full.picture, full.words, full.next, full.close].every(inside),
    JSON.stringify(full),
  );

  if (touch) {
    const touches = await ctx.newCDPSession(page);
    const [x, y] = [size.width * 0.4, size.height * 0.4];
    const send = (type, far) =>
      touches.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: far
          ? [
              { x: x - far, y, id: 1 },
              { x: x + far, y, id: 2 },
            ]
          : [],
      });
    await send("touchStart", 30);
    for (const far of [40, 50, 60]) await send("touchMove", far);
    await send("touchEnd");
  } else {
    await page.mouse.move(size.width / 2, size.height / 2);
    for (let i = 0; i < 4; i++) await page.mouse.wheel(0, -90);
  }
  await page.waitForTimeout(300);
  const near = await now();
  check(`${name}: zooms in`, near.picture.width > full.picture.width * 1.6, String(near.picture.width));
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}-zoomed.png` });
  await page.click('.story-full [data-turn="1"]');
  await page.waitForTimeout(900);
  const turned = await now();
  check(
    `${name}: the next page shows whole`,
    turned.page.startsWith("2 of") && Math.abs(turned.picture.width - full.picture.width) < 2,
    JSON.stringify(turned),
  );
  await page.click("[data-full-close]");
  await page.waitForTimeout(2200);
  const back = await now();
  check(
    `${name}: closing goes back to the same page and its verses`,
    !back.open &&
      back.home === "story-row" &&
      back.page === turned.page &&
      // On a phone's side there is only room for the story itself.
      (size.height < 560 ? back.next.bottom <= size.height : back.verse < size.height),
    JSON.stringify(back),
  );

  await page.click(".story-expand");
  await page.waitForSelector(".story-full[open]");
  while (await page.isVisible('.story-full [data-turn="1"]')) {
    await page.click('.story-full [data-turn="1"]');
    await page.waitForTimeout(150);
  }
  await page.click(".story-full .story-story");
  await page.waitForTimeout(1500);
  const after = await now();
  check(
    `${name}: Next story stays in full screen`,
    after.open && after.title.startsWith("Daniel 7"),
    after.title,
  );
  await page.keyboard.press("Escape");
  await page.waitForTimeout(700);
  const last = await now();
  check(`${name}: Escape closes it`, !last.open && last.home === "story-row");
  check(`${name}: no page errors`, !errors.length, errors.join(" | "));
  await ctx.close();
}

try {
  await Promise.all([
    tryOn("Computer", { width: 1440, height: 900 }, false),
    tryOn("iPad", { width: 820, height: 1180 }, true),
    tryOn("iPad on its side", { width: 1180, height: 820 }, true),
    tryOn("Phone", { width: 390, height: 844 }, true),
    tryOn("Phone on its side", { width: 844, height: 390 }, true),
    tryOn("Small phone", { width: 320, height: 568 }, true),
  ]);
} catch (e) {
  stopped = e;
  console.log(e.message);
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
