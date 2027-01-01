// Open passages and "Jump to another passage" work inside all four Bible studies: someone can
// jump away to cross-reference and come back, and the study keeps its place and progress.
// Run: node tests/e2e/studytabs.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  for (const [id, name] of [
    ["general", "The Great Commandments"],
    ["chronological", "Walking Through Time"],
    ["themes", "Body, Heart, Mind and Soul"],
    ["audience", "Through Different Eyes"],
  ]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) =>
      r.fulfill({
        json: {
          data: {
            content: Array.from(
              { length: 20 },
              (_, i) => `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Verse words here.</p>`,
            ).join(""),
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
            studyWelcomed: { general: "2099", chronological: "2099", themes: "2099", audience: "2099" },
            buddyMet: true,
          }),
        );
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const tab = async (v) => {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(400);
      /* the bar folds away while reading down */ await page.click(`.tabbar [data-view=${v}]`);
      await page.waitForTimeout(400);
    };
    const ref = () => page.textContent("#refLabel");
    const progress = () =>
      page.evaluate((id) => {
        const s = JSON.parse(localStorage.getItem("bible-study:v1"));
        return JSON.stringify([s.activePath, Object.keys(s.pathRead?.[id] || {})]);
      }, id);
    const next = () => page.$eval("#continuePath", (b) => b.firstChild.textContent.trim());
    await page.goto(site.url);
    await page.waitForTimeout(800);
    await tab("path");
    const listed = await page.$$eval("#pathView .path-card h2, #pathView .ps-name", (h) =>
      h.map((x) => x.textContent),
    );
    await page.click(`#pathView [data-switch=${id}], #pathView [data-start=${id}]`);
    await page.waitForTimeout(700);
    await tab("path");
    await page.click("#continuePath");
    await page.waitForTimeout(700);
    await page.click("#markRead");
    await page.waitForTimeout(300); // one chapter done, so there's progress to keep
    await tab("path");
    const nextUp = await next(),
      had = await progress();
    await page.click("#continuePath");
    await page.waitForTimeout(700);
    const here = await ref();
    check(
      `${name}: its chapter opens with Open passages and Jump above the text`,
      listed.includes(name) && (await page.isVisible("#passTabs")) && (await page.isVisible("#jumpBtn")),
    );
    await page.click("#jumpBtn");
    await page.waitForTimeout(200);
    check(`${name}: Jump opens the book tiles`, (await page.$$("#picker .book-tiles button")).length === 66);
    await page.fill("#pickerSearch", "Hebrews 11");
    await page.press("#pickerSearch", "Enter");
    await page.waitForTimeout(700);
    check(
      `${name}: the other passage opens beside the study's chapter`,
      (await ref()) === "Hebrews 11" && (await page.$$("#passTabs .pt")).length === 2,
    );
    await page.locator("#passTabs .pt-go", { hasText: here }).click();
    await page.waitForTimeout(700);
    check(
      `${name}: one tap goes back to the study's chapter`,
      (await ref()) === here,
      `${await ref()} / ${here}`,
    );
    await tab("path");
    check(
      `${name}: the study keeps its place and progress`,
      (await next()) === nextUp && (await progress()) === had,
      `${await next()} / ${nextUp}`,
    );
    check(`${name}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
