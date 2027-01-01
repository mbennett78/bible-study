// Never lost: reading something off the path offers one tap back to your place, the book
// introduction stays folded so the Bible text comes first, the buddy tucks aside while you
// read, and a path brought in without a start date (from another device) doesn't break Home.
// Run: node tests/e2e/navigation.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({
      json: {
        data: {
          content: Array.from(
            { length: 30 },
            (_, i) =>
              `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Verse words ${"here ".repeat(20)}</p>`,
          ).join(""),
        },
      },
    }),
  );
  // No pathStarted on purpose: as if the path came from another device's backup.
  await ctx.addInitScript(() => {
    if (!localStorage.getItem("bible-study:v1"))
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({
          apiBibleKey: "k",
          nasbBibleId: "x",
          setup: { done: true },
          studyWelcomed: { general: "2099", chronological: "2099", themes: "2099", audience: "2099" },
          activePath: "general",
          pathRead: { general: { "GEN.1": "2026-11-20T00:00:00Z", "GEN.2": "2026-11-21T00:00:00Z" } },
          last: { book: "PSA", chapter: 23 },
        }),
      );
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(900);
  check(
    "Home is short: Read the Bible, then the verse of the day, and nothing else",
    await page.evaluate(() => {
      const top = (s) => document.querySelector(s)?.getBoundingClientRect().top;
      return (
        top("#homeBooks") < top(".daily-card") &&
        !document.querySelector(
          "#homeView .path-card, #homeView .resume-card, #homeView .jump-card, #homeView .dy-row, #homeView .dy-dev",
        )
      );
    }),
  );
  check(
    "the bottom menu has the seven places, and Settings is at the top",
    (await page.evaluate(() =>
      [...document.querySelectorAll(".tabbar button")]
        .filter((b) => b.offsetWidth)
        .map((b) => b.textContent.trim())
        .join(),
    )) === "Home,Read,Journal,Bible study,Notes,Sermons,Games" && (await page.isVisible("#gearBtn")),
  );
  await page.click("#gearBtn");
  await page.waitForTimeout(200);
  check("the gear opens Settings", await page.isVisible("#view-settings"));
  await page.click(".tabbar [data-view=path]");
  await page.waitForTimeout(200);
  check(
    "the four studies are under Bible study, in order",
    (await page.$$eval("#pathView .path-switch .ps-name", (h) => h.map((x) => x.textContent).join("|"))) ===
      "The Great Commandments|Walking Through Time|Body, Heart, Mind and Soul|Through Different Eyes",
  );
  check("and it shows even when a path has no start date", await page.isVisible("#continuePath"));
  await page.click(".tabbar [data-view=home]");
  await page.waitForTimeout(200);
  await page.click("#homeBooks");
  await page.waitForTimeout(200);
  check(
    "the big Read the Bible button on Home opens the book tiles",
    (await page.$eval("#picker", (d) => d.open)) &&
      (await page.$$("#picker .book-tiles button")).length === 66,
  );
  await page.click("#pickerClose");
  check(
    "no shopping links anywhere",
    !(await page.$("#view-shop")) && !(await page.$("#homeShop")) && !/amazon/i.test(await page.content()),
  );
  check(
    "the bottom menu sits on the very bottom",
    await page.evaluate(() => {
      const r = document.querySelector(".tabbar").getBoundingClientRect();
      return Math.abs(r.bottom - innerHeight) < 2;
    }),
  );
  await page.click("#dailyCustom");
  await page.waitForTimeout(150);
  await page.click('[data-dpart="question"]');
  await page.waitForTimeout(300);
  check(
    "the question can be turned on without the prayer",
    !/Pray/.test(await page.textContent(".daily-card .dy-dev")) &&
      /Think about/.test(await page.textContent(".daily-card .dy-dev")),
  );
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await page.waitForTimeout(500);
  check(
    "the open passages bar is always there above the text",
    (await page.isVisible("#jumpBtn")) && (await page.$$("#passTabs .pt")).length === 1,
  );
  check(
    "Jump has a bookmark and a solid border",
    Boolean(await page.$("#jumpBtn svg.jump-mark")) &&
      (await page.$eval("#jumpBtn", (b) => getComputedStyle(b).borderTopStyle === "solid")),
  );
  check(
    "open passages and the three ways to read stay slim in the header",
    await page.evaluate(() => document.querySelector(".topbar #passBar").offsetHeight <= 104),
  );
  check(
    "the study buttons are in color, between two lines",
    await page.evaluate(() => {
      const c = getComputedStyle(document.querySelector(".study-btns")),
        page = getComputedStyle(document.querySelector("#reader")).backgroundColor,
        bs = [...document.querySelectorAll(".study-btns button")].map((b) => getComputedStyle(b));
      return (
        c.borderTopWidth === "2px" &&
        c.borderBottomWidth === "2px" &&
        bs.every((b) => b.backgroundColor !== page && b.color === "rgb(255, 255, 255)") &&
        new Set(bs.map((b) => b.backgroundColor)).size === 4
      );
    }),
  );
  check(
    "the study buttons take little room on a phone",
    await page.evaluate(() => document.querySelector(".study-btns").offsetHeight <= 120),
    String(await page.evaluate(() => document.querySelector(".study-btns").offsetHeight)),
  );
  check(
    "reading off the path offers a way back",
    /Back to my place: Genesis 3/.test(await page.textContent("#backToPlace")),
  );
  await page.click("#backToPlace");
  await page.waitForTimeout(500);
  check("one tap goes back to your place", (await page.textContent("#refLabel")) === "Genesis 3");
  check("at your place, the back button hides", await page.$eval("#backToPlace", (b) => b.hidden));
  check(
    "book introduction is folded so the text comes first",
    !(await page.$eval("#bookIntro", (d) => d.open)),
  );
  check(
    "its title says what's inside",
    /Setting the stage: Genesis/.test(await page.textContent("#bookIntro summary")),
  );
  await page.waitForTimeout(3100); // the buddy's hello
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(500);
  check(
    "the buddy fades a little while you read",
    await page.$eval(".buddy", (b) => b.classList.contains("tucked")),
  );
  // Genesis 3 gives him a fright (the serpent): he gets over it, then sits again.
  check(
    "and he sits, once his fright has passed",
    await page
      .waitForSelector(".buddy.tucked.sitting:not(.scared)", { timeout: 12000 })
      .then(() => true)
      .catch(() => false),
  );
  await page.click(".buddy", { position: { x: 12, y: 30 } });
  await page.waitForTimeout(400);
  check(
    "tapping him brings him back and opens the chat",
    !(await page.$eval(".buddy", (b) => b.classList.contains("tucked"))) &&
      (await page.$eval("#chatSheet", (d) => d.open)),
  );
  await page.click("#chatSheetClose");
  await page.waitForTimeout(200);
  // Looks: a drop-down with a picture of the chosen look right under it.
  await page.evaluate(() => document.querySelector(".tabbar [data-view=settings]").click());
  await page.waitForTimeout(400);
  check("Settings picks a look from a drop-down", (await page.$$("#lookSelect option")).length === 20);
  await page.evaluate((s) => {
    for (let d = document.querySelector(s); d; d = d.parentElement?.closest("details"))
      if (d.matches("details")) d.open = true;
  }, "#lookSelect");
  await page.waitForTimeout(100);
  await page.selectOption("#lookSelect", "christmas");
  await page.waitForTimeout(300);
  check(
    "choosing a look applies it",
    await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).style === "christmas"),
  );
  check(
    "and shows its picture and description under the list",
    /red, green and gold/.test(await page.textContent("#lookGrid .look-preview")) &&
      Boolean(await page.$("#lookGrid .look-preview svg")),
  );
  await page.evaluate(() =>
    [...document.querySelectorAll("#setupCard [data-s-open]")]
      .find((b) => /Look|Appearance/.test(b.textContent))
      .click(),
  );
  await page.waitForTimeout(400);
  check(
    "setup's look step can be opened again from Settings",
    (await page.$eval("#setup", (d) => d.open)) && Boolean(await page.$("#setupLook")),
  );
  check(
    "the page behind setup is hidden, so nothing shows through",
    await page.$eval("main, #app, body > :not(dialog)", (el) => getComputedStyle(el).visibility === "hidden"),
  );
  await page.click("#setupLook [data-look=easter]");
  await page.waitForTimeout(300);
  check(
    "setup shows the chosen look's picture too",
    /empty tomb/.test(await page.textContent("#setup .look-preview")),
  );
  // The bottom menu on small phones, at the normal and the largest button size: no two names touch.
  await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));
  for (const [width, size] of [
    [320, "100%"],
    [320, "125%"],
    [375, "125%"],
  ]) {
    await page.setViewportSize({ width, height: 740 });
    const gap = await page.evaluate((size) => {
      document.documentElement.style.fontSize = size;
      const names = [...document.querySelectorAll(".tabbar button")]
        .filter((b) => b.getClientRects().length)
        .map((b) => {
          const words = document.createRange();
          words.selectNodeContents(b.querySelector("span"));
          return words.getBoundingClientRect();
        });
      return Math.min(...names.slice(1).map((r, i) => r.left - names[i].right));
    }, size);
    check(`${width} wide, ${size} buttons: names on the bottom menu don't touch`, gap >= 4, `${gap}px`);
  }
  check("no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
