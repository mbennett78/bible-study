// The games through the year: Bible Spin's season round, the practice quiz's season questions,
// and the plain games once a season is over.
// Run: node tests/e2e/gameseasons.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;

// Opens the games on a given day, on a given screen.
async function openGames(day, viewport, reducedMotion = "no-preference") {
  const ctx = await browser.newContext({ viewport, reducedMotion });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.addInitScript((today) => {
    window.__today = `${today}T12:00:00`;
    const quest = { coins: 100, sound: false };
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({ setup: { done: true }, welcomedBack: true, name: "Mary", quest }),
    );
  }, day);
  const page = await ctx.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  await page.goto(site.url);
  await page.click(".tabbar [data-open-games]");
  await page.waitForSelector("dialog.quest .q-home");
  return page;
}
// Answers the season question on the screen, right or wrong.
const answer = (page, right) =>
  page.evaluate(async (want) => {
    const { seasonQuestions } = await import("/js/games/season-questions.js");
    const text = document.querySelector(".q-card p").textContent;
    const { a } = seasonQuestions().find(({ q }) => q === text);
    [...document.querySelectorAll(".q-choice")].find((b) => (Number(b.dataset.k) === a) === want).click();
  }, right);
const count = (page, selector) => page.$$eval(selector, (all) => all.length);
// Nothing may stick out past the sides of the screen.
const fits = (page) =>
  page.$$eval("dialog[open] *:not(svg *)", (all) =>
    all.every((el) => {
      const { left, right, width } = el.getBoundingClientRect();
      return !width || (left >= -1 && right <= innerWidth + 1);
    }),
  );

try {
  // 1. Each season, on a small phone: its card, its colors, and one whole round.
  const seasons = [
    ["love", "2027-02-01"],
    ["easter", "2027-03-28"],
    ["freedom", "2027-07-01"],
    ["thanksgiving", "2027-11-10"],
    ["christmas", "2026-12-20"],
  ];
  await Promise.all(
    seasons.map(async ([id, day]) => {
      const page = await openGames(day, { width: 320, height: 568 }, "reduce");
      check(
        `${id}: the game is dressed for it`,
        (await page.getAttribute("dialog.quest", "data-season")) === id,
      );
      const painted = await page.$eval(".season-scene", async (scene) => {
        await Promise.all([...scene.querySelectorAll("img")].map((img) => img.decode()));
        return scene.clientHeight > 100 && scene.childElementCount > 5;
      });
      check(`${id}: its picture shows, and all fits a small phone`, painted && (await fits(page)));
      const still = await page.$eval("dialog.quest", (d) => {
        const styles = [
          getComputedStyle(d, "::before"),
          ...[...d.querySelectorAll("*")].map((el) => getComputedStyle(el)),
        ];
        return styles.every(({ animationName }) => animationName === "none");
      });
      check(`${id}: nothing moves with reduced motion`, still);
      await page.click("[data-season-round]");
      for (let n = 1; n <= 10; n++) {
        await page.waitForFunction(
          (k) => document.querySelector(".q-cat")?.textContent.includes(`${k} of 10`),
          n,
        );
        await answer(page, n > 1);
        if (n === 2) check(`${id}: questions and answers fit`, await fits(page));
        await page.click("dialog.quest [data-next]");
      }
      const end = await page.textContent(".q-bonus-intro");
      check(`${id}: nine right of ten earns 180 coins`, /9 of 10 right/.test(end) && /\+180/.test(end));
      const scrolled = await page.$eval("dialog.quest", (d) => d.scrollTop);
      check(`${id}: the top bar stays in view`, scrolled === 0);
      await page.click("dialog.quest [data-next]");
      check(`${id}: back on the first screen`, (await count(page, ".season-card")) === 1);
      check(`${id}: no errors`, page.errors.length === 0);
      await page.context().close();
    }),
  );

  // 2. The practice quiz offers the season as a kind of question.
  const page = await openGames("2027-02-01", { width: 390, height: 844 });
  await page.$eval("dialog.quest [data-practice]", (b) => b.click());
  await page.waitForSelector('dialog.game [data-topic="love"]');
  const card = await page.$eval("dialog.game .season-card", (el) => el.clientHeight);
  check("the practice quiz shows the season's painting", card > 120);
  await page.click('dialog.game [data-topic="love"]');
  check("its questions can be chosen", (await fits(page)) && page.errors.length === 0);
  await page.context().close();

  // 3. In a solo game, the bonus round after the sixth question is about the season.
  const solo = await openGames("2027-02-01", { width: 390, height: 844 }, "reduce");
  await solo.$eval('dialog.quest [data-mode="solo"]', (b) => b.click());
  for (let n = 1; n <= 6; n++) {
    // After three right in a row, the full lamp lets the player pick a jewel in place of a spin.
    await solo.click("dialog.quest [data-spin], dialog.quest [data-pickjewel]");
    await solo.waitForSelector(".q-choice", { timeout: 9000 });
    await solo.evaluate(async () => {
      const { gameQuestions } = await import("/js/games/question-pool.js");
      const text = document.querySelector(".q-card p").textContent;
      const from = document.querySelector(".q-card .q-from")?.textContent;
      const { a } = gameQuestions().find((q) => q.q === text && q.from === from);
      document.querySelector(`.q-choice[data-k="${a}"]`).click();
    });
    await solo.click("dialog.quest [data-next]");
  }
  check("the bonus round is the season's", /Love bonus round/.test(await solo.textContent(".q-bonus-intro")));
  await solo.click("dialog.quest [data-next]");
  for (let n = 1; n <= 3; n++) {
    await solo.waitForFunction((k) => document.querySelector(".q-cat")?.textContent.includes(`${k} of 3`), n);
    await answer(solo, true);
    await solo.click("dialog.quest [data-next]");
  }
  check(
    "three right is a perfect round",
    /Perfect Love round/.test(await solo.textContent(".q-bonus-intro")),
  );
  await solo.click("dialog.quest [data-next]");
  check(
    "then the game goes on",
    (await count(solo, "[data-spin], [data-pickjewel]")) > 0 && !solo.errors.length,
  );
  await solo.context().close();

  // 4. The day after a season, the games are plain again.
  const after = await openGames("2027-02-15", { width: 390, height: 844 });
  const dressed = await after.getAttribute("dialog.quest", "data-season");
  check("after the season the games are as usual", dressed === null && !(await count(after, ".season-card")));
  await after.context().close();
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
