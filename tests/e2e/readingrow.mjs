// The row under the header: Jump, the open passages and Split screen stay in reach while reading
// and on the Bible study pages, on every screen size.
// Run: node tests/e2e/readingrow.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const SCREENS = [
  ["small phone", { width: 320, height: 640 }],
  ["phone", { width: 390, height: 844 }],
  ["phone sideways", { width: 844, height: 390 }],
  ["iPhone Duo", { width: 382, height: 580 }],
  ["iPad upright", { width: 820, height: 1180 }],
  ["iPad sideways", { width: 1180, height: 820 }],
  ["computer", { width: 1600, height: 900 }],
];
const VERSES = Array.from(
  { length: 39 },
  (_, i) =>
    `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Verse words ${"here and there ".repeat(9)}</p>`,
).join("");
const SAVED = {
  apiBibleKey: "k",
  nasbBibleId: "x",
  setup: { done: true },
  wordTipSeen: true,
  style: "classic",
  lookPicked: true,
  last: { book: "ROM", chapter: 8 },
  passTabs: {
    list: [
      { book: "GEN", chapter: 2, v: 7, used: 1 },
      { book: "ROM", chapter: 8, v: 1, used: 2 },
    ],
    at: 1,
  },
};

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  await Promise.all(
    SCREENS.map(async ([label, viewport]) => {
      const ctx = await browser.newContext({ viewport });
      await ctx.route(/js\/config\.js/, (r) =>
        r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
      );
      await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: VERSES } } }));
      await ctx.addInitScript(
        (saved) => localStorage.setItem("bible-study:v1", JSON.stringify(saved)),
        SAVED,
      );
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(site.url);
      await page.waitForTimeout(800);

      // Can this be tapped right now: on the screen, big enough, and with nothing over it?
      const inReach = (sel) =>
        page.evaluate(async (s) => {
          // On a phone the header slides back in: let it finish first.
          await Promise.allSettled(
            document
              .querySelector(".topbar")
              .getAnimations()
              .map((a) => a.finished),
          );
          const el = document.querySelector(s),
            r = el.getBoundingClientRect();
          const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.height >= 40 && el.contains(hit);
        }, sel);
      const isSplit = () =>
        page.evaluate(() => {
          const pane = document.querySelector(".split-pane");
          return Boolean(pane && !pane.hidden && pane.getBoundingClientRect().height > 80);
        });
      const pressed = () => page.getAttribute("#splitBtn", "aria-pressed");
      const view = (name) =>
        page.evaluate((v) => document.querySelector(`.tabbar [data-view=${v}]`).click(), name);
      const verseTop = () =>
        page.evaluate(() => {
          const line = document.querySelector(".topbar").getBoundingClientRect().bottom;
          return Number(
            [...document.querySelectorAll("#reader [data-number]")].find(
              (v) => v.getBoundingClientRect().top >= line - 4,
            )?.dataset.number,
          );
        });
      // Scrolls down in two steps, as a finger does, so a phone's menus slide away first.
      const readTo = async (verse) => {
        for (let i = 0; i < 2; i++) {
          await page.evaluate((n) => {
            const v = document.querySelector(`#reader [data-number="${n}"]`).getBoundingClientRect().top;
            const line = document.querySelector(".topbar").getBoundingClientRect().bottom;
            scrollBy(0, v - line - 10);
          }, verse);
          await page.waitForTimeout(500);
        }
      };

      await view("read");
      await page.waitForTimeout(500);
      await readTo(20);
      check(`${label}: deep in a chapter, Jump is in reach`, await inReach("#jumpBtn"));
      check(`${label}: and so is Split screen`, await inReach("#splitBtn"));

      const before = await verseTop();
      await page.click("#splitBtn");
      await page.waitForTimeout(600);
      check(`${label}: one tap opens the split screen`, (await isSplit()) && (await pressed()) === "true");
      const during = await verseTop();
      check(`${label}: at the same verse`, Math.abs(during - before) <= 1, `${before} then ${during}`);
      check(`${label}: the notes don't cover the button`, await inReach("#splitBtn"));
      await page.click("#splitBtn");
      await page.waitForTimeout(600);
      check(`${label}: another tap closes it`, !(await isSplit()) && (await pressed()) === "false");
      const after = await verseTop();
      check(`${label}: still at the same verse`, Math.abs(after - before) <= 1, `${before} then ${after}`);

      await view("path");
      await page.waitForTimeout(400);
      check(
        `${label}: Bible study has the row too`,
        (await inReach("#jumpBtn")) && (await inReach("#splitBtn")),
      );
      await page.evaluate(() => scrollTo(0, 400));
      await page.waitForTimeout(500);
      check(
        `${label}: and it stays while scrolling there`,
        (await inReach("#jumpBtn")) && (await inReach("#splitBtn")),
      );
      await page.click("#splitBtn");
      await page.waitForTimeout(900);
      const back = await verseTop();
      check(`${label}: from Bible study, Split screen goes back to the reading`, await isSplit());
      check(`${label}: at the verse they left`, Math.abs(back - before) <= 1, `${before} then ${back}`);

      await view("path");
      await page.waitForTimeout(400);
      check(`${label}: on Bible study it isn't marked as open`, (await pressed()) === "false");
      await page.click("#passTabs .is-on .pt-go");
      await page.waitForTimeout(600);
      check(
        `${label}: tapping the open passage goes back to it`,
        (await page.getAttribute("body", "data-view")) === "read",
      );
      await view("journal");
      await page.waitForTimeout(300);
      check(`${label}: the journal keeps its page clear of the row`, !(await page.isVisible("#passBar")));
      check(`${label}: no errors`, !errors.length, errors.join("; "));
      await ctx.close();
    }),
  );
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
