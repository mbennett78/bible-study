// The welcome to each Bible study, the line on the Read page that says where they are, finding and checking off
// chapters in My study path, and the one-time note on a devotional outside a study.
// Run: node tests/e2e/studywelcome.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
const DAY = "2026-11-20T00:00:00.000Z";
const SAVED = {
  setup: { done: true },
  welcomedBack: true,
  buddyMet: true,
  wordTipSeen: true,
  style: "golden",
  lookPicked: true,
};

async function open(viewport, more) {
  const ctx = await browser.newContext({ viewport, hasTouch: true });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.addInitScript(
    (s) =>
      localStorage.getItem("bible-study:v1") || localStorage.setItem("bible-study:v1", JSON.stringify(s)),
    { ...SAVED, ...more },
  );
  const page = await ctx.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(700);
  page.view = async (v) => {
    await page.evaluate((x) => document.querySelector(`.tabbar [data-view=${x}]`).click(), v);
    await page.waitForTimeout(500);
  };
  page.saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")));
  page.welcomed = () => page.isVisible("#studyWelcome");
  return page;
}

try {
  for (const [label, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["small phone", { width: 320, height: 568 }],
    ["iPad", { width: 774, height: 1000 }],
  ]) {
    const says = (what, ok, detail) => check(`${label}: ${what}`, ok, detail);
    // Someone back after a long break: no pile of reading, and no word about being behind.
    let page = await open(viewport, {
      activePath: "general",
      studyWelcomed: { general: "2099" },
      pathStarted: { general: new Date(Date.now() - 300 * 86400000).toISOString() },
      pathRead: { general: { "GEN.1": DAY } },
      read: { "GEN.1": DAY },
    });
    await page.view("path");
    const back = await page.textContent("#view-path");
    says(
      "after a long break they pick up where they were, at the same gentle pace",
      /Today's reading: Genesis 2–5/.test(back) &&
        /About 4 chapters a day finishes/.test(back) &&
        !/behind|year is up/i.test(back),
      back.slice(0, 900),
    );
    await page.context().close();
    // Someone already on a study.
    page = await open(viewport, {
      activePath: "general",
      pathStarted: { general: DAY },
      pathRead: { general: { "GEN.1": DAY } },
      read: { "GEN.1": DAY },
      last: { book: "GEN", chapter: 2 },
    });
    says("nothing pops up on Home", !(await page.welcomed()));
    await page.view("path");
    const words = await page.textContent("#studyWelcome");
    says(
      "someone already on a study is welcomed once, with what to expect",
      (await page.welcomed()) &&
        /The Great Commandments/.test(words) &&
        /Serving the Lord/.test(words) &&
        /Quick Check: after every chapter/.test(words) &&
        /Devotional: every 2 to 4 chapters/.test(words) &&
        /Your next one is after Genesis 4\.Each one takes about 10 to 30 minutes/.test(words) &&
        /all four studies, you'll go through the whole Bible four times/.test(words) &&
        /takes about 10 to 14 months, reading 3 or 4 chapters most days/.test(words) &&
        /kept in this study's own journal/.test(words) &&
        /updated regularly/.test(words),
      words,
    );
    says(
      "Continue and ✕ are in view without scrolling",
      await page.evaluate(() =>
        ["[data-go]", ".dlg-x"].every((s) => {
          const r = document.querySelector(`#studyWelcome ${s}`).getBoundingClientRect();
          return r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth;
        }),
      ),
    );
    await page.click("#studyWelcome .dlg-x");
    await page.view("home");
    await page.view("path");
    says("then it stays away", !(await page.welcomed()));
    await page.click("#aboutStudy");
    says(
      "About opens it again",
      (await page.welcomed()) && /love your neighbor/.test(await page.textContent("#studyWelcome")),
    );
    await page.click("#studyWelcome .dlg-x");
    says(
      "how much is completed shows at once",
      /1 of 1,189 chapters completed/.test(await page.textContent("#seePath")),
    );

    // Reading: where they are, and one tap to the path.
    await page.click("#continuePath");
    await page.waitForTimeout(500);
    says(
      "one Next button, not two that go to the same chapter",
      (await page.isVisible("#nextCh2")) && !(await page.isVisible("#nextInPath")),
    );
    await page.waitForTimeout(700);
    const line = await page.textContent("#pathBanner");
    says(
      "the Read page says which section and chapter they're in",
      /The Great Commandments · Part 1: The Law/.test(line) && /Genesis 1–4: chapter 2 of 4/.test(line),
      line,
    );
    // The Bible study box at the end of the chapter.
    const boxSays = () => page.textContent("#checkBox");
    says(
      "the box at the end says what it covers and how far they've come",
      /Bible study: The Great CommandmentsCovers Genesis 1–4/.test(await boxSays()) &&
        /Progress: 1 of 4 completed/.test(await boxSays()),
      await boxSays(),
    );
    await page.click('#chapterChecks [data-chapter="2"]');
    const checked = (await page.saved()).pathRead.general["GEN.2"];
    says(
      "a chapter is checked off in the box",
      checked && /2 of 4 completed/.test(await boxSays()) && (await page.isVisible("#doneEnd")),
    );
    await page.click('#chapterChecks [data-chapter="2"]');
    says(
      "and unchecked again",
      !(await page.saved()).pathRead.general["GEN.2"] && /1 of 4 completed/.test(await boxSays()),
    );
    await page.evaluate(() => document.querySelector("#seePathEnd").scrollIntoView({ block: "center" }));
    await page.waitForTimeout(500);
    const spot = () => page.evaluate(() => document.querySelector("#seePathEnd").getBoundingClientRect().top);
    const y = await spot();
    await page.click("#seePathEnd");
    await page.waitForTimeout(500);
    const seen = (sel) =>
      page.evaluate((s) => {
        const r = document.querySelector(s).getBoundingClientRect();
        return r.top > 0 && r.bottom < innerHeight;
      }, sel);
    const two = '#stageList [data-b="GEN"][data-c="2"]',
      three = '#stageList [data-b="GEN"][data-c="3"]';
    says("one tap opens the path at that chapter", await seen(two));
    says("the way back names the chapter", (await page.textContent("#wayBack")).trim() === "‹ Genesis 2");

    // Checking off in the path.
    await page.locator('[data-tap-to="check"]:visible').first().click();
    const was = await page.evaluate((s) => document.querySelector(s).getBoundingClientRect().top, three);
    await page.click(three);
    await page.waitForTimeout(300);
    const now = await page.evaluate((s) => document.querySelector(s).getBoundingClientRect().top, three);
    let saved = await page.saved();
    says(
      "a chapter is checked off right there, and stays where it was",
      saved.pathRead.general["GEN.3"] &&
        saved.read["GEN.3"] &&
        (await page.isVisible(`${three}.is-read`)) &&
        Math.abs(now - was) < 3,
      { was, now },
    );
    says("the count follows", /2 of 1,189/.test(await page.textContent("#seePath")));
    await page.click(three);
    await page.waitForTimeout(300);
    saved = await page.saved();
    says(
      "and unchecked again, with nothing else changed",
      !saved.pathRead.general["GEN.3"] && !saved.read["GEN.3"] && saved.pathRead.general["GEN.1"] === DAY,
    );
    await page.click("#wayBack");
    await page.waitForTimeout(700);
    says(
      "the way back returns to the same part of the chapter",
      (await page.isVisible("#view-read")) && Math.abs((await spot()) - y) < 80,
      JSON.stringify({ y, now: await spot() }),
    );

    // Another study, and starting over.
    await page.view("path");
    says("at the top of the page there's no way back to offer", !(await page.isVisible("#wayBack")));
    await page.click("[data-switch=themes]");
    await page.waitForTimeout(300);
    says(
      "another study has its own welcome",
      (await page.welcomed()) && /Body, Heart, Mind and Soul/.test(await page.textContent("#studyWelcome")),
    );
    await page.click("#studyWelcome .dlg-x");
    await page.click("[data-switch=general]");
    await page.waitForTimeout(300);
    says("going back to the first one doesn't", !(await page.welcomed()));
    await page.evaluate(() => {
      document.querySelector("#myPath").open = true;
      document.querySelector("#walkAgain").click();
    });
    await page.click("#walkYes");
    await page.waitForTimeout(600);
    says(
      "starting a study over welcomes them again",
      (await page.welcomed()) && /Start: Genesis 1/.test(await page.textContent("#studyWelcome")),
    );
    await page.click("#studyWelcome [data-go]");
    await page.waitForTimeout(700);
    says("Start opens the first chapter", /chapter 1 of 4/.test(await page.textContent("#pathBanner")));
    says("no errors", !page.errors.length, page.errors.join());
    await page.context().close();

    // Someone who isn't on a study.
    page = await open(viewport, { last: { book: "RUT", chapter: 2 } });
    await page.view("read");
    await page.waitForTimeout(600);
    says("no study line without a study", !(await page.isVisible("#pathBanner")));
    await page.click("#devotionBox > summary");
    await page.waitForTimeout(200);
    says("a devotional outside a study says so", await page.isVisible("#outsideNote"));
    await page.click("#devotionBox > summary");
    await page.waitForTimeout(200);
    await page.click("#devotionBox > summary");
    await page.waitForTimeout(200);
    says(
      "a question that names another passage can open it",
      (
        await page.evaluate(async () => {
          const { linkRefs } = await import("/js/screens/scripture-links.js");
          return linkRefs("Read 1 Kings 8:41–43 and Acts 17:24–25.");
        })
      ).match(/data-peek/g).length === 2,
    );
    says("only once", !(await page.isVisible("#outsideNote")));
    says("no errors outside a study", !page.errors.length, page.errors.join());
    await page.context().close();
  }

  // Seen on one device, it's seen on the others.
  const page = await open(
    { width: 390, height: 844 },
    { activePath: "general", pathStarted: { general: DAY } },
  );
  await page.evaluate(async (at) => {
    const { store } = await import("/js/core/store.js");
    store.mergeFrom({ studyWelcomed: { general: at }, outsideNote: true });
  }, "2026-12-25T00:00:00.000Z");
  await page.view("path");
  check("a welcome seen on another device doesn't come back here", !(await page.welcomed()));
  check(
    "nor does the note",
    await page.evaluate(async () => (await import("/js/core/store.js")).store.get("outsideNote")),
  );
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
