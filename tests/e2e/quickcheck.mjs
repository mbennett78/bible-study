// Quick check: every round of new questions is really new, closing partway doesn't bring an
// answered question back, and a chapter with no more new ones says so. On a phone and an iPad.
// Run: node tests/e2e/quickcheck.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const SHOTS = process.env.SHOTS; // a folder: also save pictures
let stopped = null;
try {
  for (const [label, viewport, style] of [
    ["phone", { width: 390, height: 844 }, "animated"],
    ["iPad", { width: 820, height: 1180 }, "nativity"],
  ]) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: SHOTS ? 2 : 1 });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) =>
      r.fulfill({
        json: { data: { content: `<p><span class="v" data-number="1">1</span>Verse words</p>` } },
      }),
    );
    await ctx.addInitScript((look) => {
      if (!localStorage.getItem("bible-study:v1"))
        localStorage.setItem(
          "bible-study:v1",
          JSON.stringify({
            apiBibleKey: "k",
            nasbBibleId: "x",
            setup: { done: true },
            wordTipSeen: true,
            style: look,
            lookPicked: true,
            last: { book: "JOB", chapter: 2 },
          }),
        );
    }, style);
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const shot = async (n) => {
      if (SHOTS) {
        await page.waitForTimeout(1800);
        await page.screenshot({ path: `${SHOTS}/${label}-${n}.png` });
      }
    };
    const words = () => page.textContent(".trivia-q");
    const answer = async () => {
      await page.click("#triviaBody [data-k]");
    };
    const start = async () => {
      await page.evaluate(() => document.querySelector("#triviaBtn").click());
      await page.waitForSelector("#triviaBody .trivia-q, #triviaBody [data-round]");
    };
    await page.goto(site.url);
    await page.waitForTimeout(800);
    await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
    await page.waitForTimeout(500);

    // Answer one, close, and come back.
    await start();
    const asked = [await words()];
    await answer();
    await page.click("#triviaClose");
    await start();
    const sizes = [];
    for (let round = 1; round < 12; round++) {
      let n = 0;
      for (;;) {
        asked.push(await words());
        n += 1;
        if (round === 1 && n === 1) await shot("1-question");
        await answer();
        const last = /score/.test(await page.textContent("#triviaBody > .trivia-next"));
        await page.click("#triviaBody > .trivia-next");
        if (last) break;
      }
      sizes.push(n);
      if (round === 1) await shot("2-new-questions");
      if (!(await page.$('[data-round="new"]'))) break;
      await page.click('[data-round="new"]');
      await page.waitForSelector(".trivia-q");
    }
    check(
      `${label}: no question came twice`,
      new Set(asked).size === asked.length,
      `${asked.length} asked, ${new Set(asked).size} different`,
    );
    check(
      `${label}: at least two rounds, of 5 questions at most`,
      sizes.length >= 2 && sizes.every((n) => n <= 5),
      sizes.join(),
    );
    check(
      `${label}: it says when every question has been answered`,
      /every question on Job 2/.test(await page.textContent("#triviaBody")),
    );
    await page.$eval('[data-round="again"]', (b) => b.scrollIntoView({ block: "end" }));
    await shot("3-all-answered");
    await page.click('[data-round="others"]');
    await page.waitForSelector(".trivia-q");
    check(
      `${label}: other chapters bring different questions`,
      !asked.includes(await words()) && /Job 1$/.test((await page.textContent(".trivia-kind")).trim()),
    );
    check(
      `${label}: a question from another chapter says so`,
      /^Looking back at Job 1: /.test(await words()),
      await words(),
    );
    await page.click("#triviaClose");
    await start();
    check(
      `${label}: opening it again says there are no more, kindly`,
      /no more new questions on Job 2/.test(await page.textContent("#triviaBody")),
    );
    await shot("4-no-more");
    await page.click('[data-round="again"]');
    await page.waitForSelector(".trivia-q");
    check(
      `${label}: going over it again works when asked for`,
      asked.includes(await words()) && /Review/.test(await page.textContent(".trivia-kind")),
    );
    // The card is left out where a chapter has nothing to ask.
    const card = async (b, c) => {
      await page.evaluate(
        ([x, y]) => {
          const s = JSON.parse(localStorage.getItem("bible-study:v1"));
          s.last = { book: x, chapter: y };
          localStorage.setItem("bible-study:v1", JSON.stringify(s));
        },
        [b, c],
      );
    };
    const { TRIVIA } = await import("../../js/games/trivia-bank.js"),
      { CHECK_BOOKS } = await import("../../js/games/checks.js"),
      { BOOKS } = await import("../../js/core/books.js");
    const bare = BOOKS.filter((b) => !CHECK_BOOKS.has(b.id))
      .flatMap((b) => Array.from({ length: b.chapters }, (_, i) => [b.id, i + 1]))
      .find(([b, c]) => !TRIVIA.some((q) => q.refs.includes(`${b}.${c}`)));
    check(
      `${label}: the card shows on Job 2`,
      await page.$eval("#triviaBtn", (b) => getComputedStyle(b).display !== "none"),
    );
    if (bare) {
      await card(...bare);
      await page.reload();
      await page.waitForTimeout(800);
      check(
        `${label}: the card is left out on ${bare.join(" ")}, which has no questions`,
        await page.$eval("#triviaBtn", (b) => getComputedStyle(b).display === "none"),
      );
    }
    check(`${label}: no errors`, !errors.length, errors.join("; "));
    await ctx.close();
  }
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
