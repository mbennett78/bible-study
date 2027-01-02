// Turning or folding the phone while reading: the tabs on the right edge always fit between the header and
// the bottom of the screen, some Bible words and the open passage's name always show, and a story book fills the screen exactly.
// Run: node tests/e2e/turning.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;

const words = Array.from(
  { length: 31 },
  (_, i) =>
    `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Words long enough to fill the page and scroll.</p>`,
).join("");

// Each device's shapes, in the order it's turned: width, height, and the edges the device keeps for itself
const DEVICES = {
  "Duo, open": [
    [669, 951, { top: 84, bottom: 34 }],
    [867, 669, { bottom: 20 }],
  ],
  "Duo, closed with the clock at the side, then opened": [
    [382, 678, { bottom: 25 }],
    [867, 669, { bottom: 20 }],
  ],
  "Duo, closed then opened": [
    [466, 669, { top: 50, bottom: 20 }],
    [669, 466, { right: 50, bottom: 20 }],
    [867, 669, { bottom: 20 }],
  ],
  iPhone: [
    [390, 844, { top: 47, bottom: 34 }],
    [844, 390, { left: 47, right: 47, bottom: 21 }],
  ],
  Chromebook: [
    [1366, 633, {}],
    [683, 633, {}],
    [1280, 560, {}],
  ],
};

// What's wrong on the reading page right now
const trouble = () => {
  const seen = (e) => e?.checkVisibility() && getComputedStyle(e).visibility !== "hidden";
  const bar = document.querySelector(".tabbar").getBoundingClientRect();
  const floor = bar.width > bar.height ? Math.min(bar.top, innerHeight) : innerHeight;
  const roof = document.querySelector(".topbar").getBoundingClientRect().bottom;
  const wrong = [...document.querySelectorAll("#pullTabs > *, #refTab")]
    .filter(seen)
    .filter((e) => e.getBoundingClientRect().bottom > floor + 1 || e.getBoundingClientRect().top < roof - 1)
    .map((e) => e.id);
  // The passage being read shows its whole name in the row of open passages, even with the way back there
  const row = document.querySelector("#passTabs").getBoundingClientRect();
  const name = document.querySelector("#passTabs .is-on .pt-go").getBoundingClientRect();
  if (name.left < row.left - 1 || name.right > row.right + 1) wrong.push("the open passage is cut off");
  const pane = document.querySelector(".split-pane");
  const below = seen(pane) && !document.body.classList.contains("split-side");
  if ((below ? pane.getBoundingClientRect().top : floor) - roof < 90) wrong.push("no room for the Bible");
  if (document.documentElement.scrollWidth > innerWidth + 1) wrong.push("slides sideways");
  return wrong.join(", ");
};

async function turn(device, shapes, style, uiScale) {
  const ctx = await browser.newContext({ hasTouch: true, reducedMotion: "reduce", serviceWorkers: "block" });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: words } } }));
  await ctx.addInitScript(
    (s) => localStorage.setItem("bible-study:v1", s),
    JSON.stringify({
      apiBibleKey: "k",
      nasbBibleId: "x",
      setup: { done: true, look: true },
      tourSeen: true,
      wordTipSeen: true,
      buddyMet: true,
      lookPicked: true,
      welcomedBack: true,
      style,
      uiScale,
      last: { book: "ACT", chapter: 2 },
      passTabs: {
        list: [
          { book: "GEN", chapter: 1, v: 1 },
          { book: "ACT", chapter: 2, v: 1 },
          { book: "PSA", chapter: 119, v: 5 },
        ],
        at: 1,
      },
    }),
  );
  const page = await ctx.newPage();
  page.setDefaultTimeout(15000);
  const cdp = await ctx.newCDPSession(page);
  const shape = async ([width, height, edges]) => {
    const insets = { top: 0, right: 0, bottom: 0, left: 0, ...edges };
    await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets });
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(250);
  };
  const name = `${device}, ${style}${uiScale > 100 ? ", largest text" : ""}`;
  await shape(shapes[0]);
  await page.goto(site.url);
  await page.click(".tabbar [data-view=read]");
  await page.waitForSelector(".reader .v");
  await page.evaluate(() => {
    const back = document.querySelector("#wayBack");
    back.hidden = false;
    back.querySelector("strong").textContent = "‹ Bible study";
  });
  for (const mode of style === "animated" ? ["study"] : ["study", "split"]) {
    await page.click(`[data-readmode=${mode}]`);
    for (const s of [...shapes, shapes[0]]) {
      await shape(s);
      const wrong = await page.evaluate(trouble);
      check(`${name}, ${mode}, ${s[0]}x${s[1]}: the tabs and the Bible fit`, !wrong, wrong);
    }
  }
  if (style === "animated") {
    await page.click(".story-expand");
    await page.waitForSelector(".story-book[open]");
    for (const s of shapes) {
      await shape(s);
      const box = await page.evaluate(() => {
        const r = document.querySelector(".story-book").getBoundingClientRect();
        return `${r.left},${r.top} ${r.width}x${r.height}`;
      });
      check(`${name}, story book, ${s[0]}x${s[1]}: fills the screen`, box === `0,0 ${s[0]}x${s[1]}`, box);
    }
  }
  await ctx.close();
}

try {
  for (const [device, shapes] of Object.entries(DEVICES))
    await Promise.all([
      turn(device, shapes, "animated", 100),
      turn(device, shapes, "classic", 100),
      turn(device, shapes, "classic", 125),
    ]);
  // Home on a folding phone: nothing on the page may hang past the screen, or the phone widens the page and the
  // toolbars slide out of place. It has to hold at once, before anything is measured again.
  const phone = await browser.newContext({
    viewport: { width: 669, height: 951 },
    isMobile: true,
    hasTouch: true,
    serviceWorkers: "block",
  });
  await phone.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await phone.addInitScript(
    (s) => localStorage.setItem("bible-study:v1", s),
    JSON.stringify({
      setup: { done: true, look: true },
      tourSeen: true,
      buddyMet: true,
      lookPicked: true,
      welcomedBack: true,
      style: "woodland",
    }),
  );
  const home = await phone.newPage();
  await home.goto(site.url);
  await home.waitForSelector(".buddy.on-card");
  for (const [width, height] of [
    [466, 669],
    [867, 669],
    [466, 669],
  ]) {
    await home.setViewportSize({ width, height });
    const now = await home.evaluate(() => ({
      wide: innerWidth,
      bar: Math.round(document.querySelector(".tabbar").getBoundingClientRect().bottom),
    }));
    check(
      `Home folded to ${width} x ${height}: the page and its toolbar fit the screen`,
      now.wide === width && now.bar === height,
      JSON.stringify(now),
    );
    await home.waitForTimeout(700);
  }
  await phone.close();

  // A closed Duo can think part of its screen is covered, and then scrolling slides everything pinned up off
  // the top. Opened from its icon, the app moves it all back down by the same amount, and only for as long.
  for (const [width, height] of [
    [382, 678],
    [867, 669],
  ]) {
    const ctx = await browser.newContext({
      viewport: { width: 669, height: 951 },
      hasTouch: true,
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.addInitScript(() => {
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({
          setup: { done: true, look: true },
          tourSeen: true,
          buddyMet: true,
          lookPicked: true,
          welcomedBack: true,
        }),
      );
      window.covered = 0;
      const seen = Object.getOwnPropertyDescriptor(VisualViewport.prototype, "height").get;
      Object.defineProperties(VisualViewport.prototype, {
        height: {
          get() {
            return seen.call(this) - window.covered;
          },
        },
        offsetTop: { get: () => window.covered },
      });
      Object.defineProperty(navigator, "standalone", { get: () => true });
    });
    const page = await ctx.newPage();
    await page.goto(site.url);
    await page.waitForSelector(".daily-card");
    await page.evaluate(() => scrollTo(0, 300));
    await page.setViewportSize({ width, height });
    const settle = (by) =>
      page.evaluate((n) => {
        window.covered = n;
        visualViewport.dispatchEvent(new Event("scroll"));
        return new Promise((done) => setTimeout(done, 400));
      }, by);
    const places = () =>
      page.evaluate(() => {
        const at = (q, side) => Math.round(document.querySelector(q).getBoundingClientRect()[side]);
        return { top: at(".topbar", "top"), menu: at(".tabbar", "bottom") };
      });
    await settle(0);
    const before = await places();
    await settle(132);
    const during = await places();
    await settle(0);
    const after = await places();
    const size = `${width} x ${height}`;
    check(
      `${size}, in place: the header is at the top and the menu at the bottom`,
      before.top === 0 && before.menu === height,
      JSON.stringify(before),
    );
    check(
      `${size}, slid up by 132: both are moved down by 132`,
      during.top === 132 && during.menu === height + 132,
      JSON.stringify(during),
    );
    check(
      `${size}, settled: both are back where they were`,
      JSON.stringify(after) === JSON.stringify(before),
      JSON.stringify(after),
    );
    await ctx.close();
  }
} catch (e) {
  stopped = e;
}
await browser.close();
site.close?.();
finish(stopped);
