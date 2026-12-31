// The Bible study page: it opens with only the four studies and the one you're on. Everything else is
// folded inside My study path, and one button goes back to You're on. Also the phone fixes that shipped with it: the version's name is
// never cut off, and the Read page's three choices don't run together at the largest text size.
// Run: node tests/e2e/studypage.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const read = Object.fromEntries(
    Array.from({ length: 11 }, (_, i) => [`GEN.${i + 1}`, "2026-11-20T00:00:00Z"]),
  );
  const seed = {
    apiBibleKey: "k",
    nasbBibleId: "x",
    nasbLabel: "NASB 2020",
    extraBibles: [{ id: "kjv", label: "KJV" }],
    setup: { done: true },
    welcomedBack: true,
    studyWelcomed: { general: "2099", chronological: "2099", themes: "2099", audience: "2099" },
    buddyMet: true,
    style: "chapel",
    lookPicked: true,
    uiScale: 125,
    last: { book: "ROM", chapter: 8 },
  };
  const open = async (more = {}, width = 375) => {
    const ctx = await browser.newContext({ viewport: { width, height: 800 } });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) =>
      r.fulfill({ json: { data: { content: '<p><span class="v" data-number="1">1</span>Words.</p>' } } }),
    );
    await ctx.addInitScript((s) => localStorage.setItem("bible-study:v1", JSON.stringify(s)), {
      ...seed,
      ...more,
    });
    const page = await ctx.newPage();
    page.errors = [];
    page.on("pageerror", (e) => page.errors.push(e.message));
    await page.goto(site.url);
    await page.waitForTimeout(600);
    return { ctx, page };
  };
  const tab = async (page, v) => {
    await page.click(`.tabbar [data-view=${v}]`);
    await page.waitForTimeout(400);
  };
  // Someone new starts a study, then comes back: the page shows that study, not the four to pick from.
  {
    const { ctx, page } = await open();
    await tab(page, "path");
    await page.click("[data-read-now]");
    await page.waitForTimeout(700);
    await page.click("#wayBack");
    await page.waitForTimeout(500);
    check(
      "the way back shows the study just started",
      await page.isVisible("#continuePath"),
      page.errors.join(),
    );
    await ctx.close();
  }
  // In each of the four studies, the resources open for the chapter they're on and keep their place.
  for (const activePath of ["general", "chronological", "themes", "audience"]) {
    const { ctx, page } = await open({ activePath, pathStarted: { [activePath]: "2026-11-20T00:00:00Z" } });
    await tab(page, "path");
    await page.click("#myPath > summary");
    const chapter = (await page.textContent("#pathHelps")).split(" for ")[1].trim();
    await page.click("#pathHelps");
    await page.waitForTimeout(500);
    await page.click('#studyNotes .ref-tile[data-tab="watch"]');
    const library = await page.textContent("#refPanel");
    await page.click("#refClose");
    await page.waitForTimeout(200);
    const after = await page.evaluate(() => ({
      label: document.querySelector("#refLabel").textContent,
      banner: !document.querySelector("#pathBanner").hidden,
      path: JSON.parse(localStorage.getItem("bible-study:v1")).activePath,
    }));
    await tab(page, "path");
    check(
      `${activePath}: the video library opens for ${chapter} and the study keeps its place`,
      library.includes(chapter) &&
        after.label.includes(chapter) &&
        after.banner &&
        after.path === activePath &&
        (await page.textContent("#continuePath")).includes(chapter) &&
        page.errors.length === 0,
      JSON.stringify(after) + page.errors.join(),
    );
    await ctx.close();
  }
  {
    const { ctx, page } = await open({
      activePath: "chronological",
      pathStarted: { chronological: "2026-11-20T00:00:00Z" },
      pathRead: { chronological: read },
    });
    await tab(page, "path");
    const top = (sel) => page.$eval(sel, (e) => e.getBoundingClientRect().top);
    check(
      "it opens with the four studies, the one you're on, and My study path folded",
      (await top(".four-studies")) < (await top(".study-now")) &&
        (await top(".study-now")) < (await top("#myPath")) &&
        !(await page.isVisible("#partsTitle")) &&
        !(await page.isVisible("#toMyBible")) &&
        !(await page.isVisible("#wayBack")),
    );
    const back = async () =>
      (await page.isVisible("#wayBack")) && (await page.textContent("#wayBack")).trim();
    const onYoureOn = () =>
      page.evaluate(() => {
        const name = document.querySelector(".study-now h1").getBoundingClientRect();
        return (
          !document.querySelector("#view-path").hidden &&
          !document.querySelector("#myPath").open &&
          Boolean(document.elementFromPoint(name.left + 20, name.top + 8)?.closest(".sn-top"))
        );
      });
    const goesBack = async (from) => {
      const words = await back();
      await page.click("#wayBack");
      await page.waitForTimeout(500);
      check(
        `${from}: one tap goes back to You're on, with the path folded away`,
        words === "‹ Bible study" && (await onYoureOn()) && !(await back()),
        String(words),
      );
    };
    // Reading on from You're on, and back
    await page.click("#continuePath");
    await page.waitForTimeout(600);
    check(
      "the chapter from Continue says ‹ Bible study",
      (await back()) === "‹ Bible study",
      String(await back()),
    );
    await page.click("#wayBack");
    await page.waitForTimeout(600);
    check("and goes there", await onYoureOn());
    // Down in the path, and back
    await page.click("#myPath > summary");
    await page.locator("#toMyBible").scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await goesBack("in the path");
    // One step further in: My history, and back
    await page.click("#myPath > summary");
    await page.click("#toMyBible");
    await page.waitForTimeout(400);
    await goesBack("in My history");
    await page.click("#myPath > summary");
    check(
      "the four studies sit between two lines",
      await page.$eval(".four-studies", (e) => {
        const s = getComputedStyle(e);
        return parseFloat(s.borderTopWidth) > 0 && parseFloat(s.borderBottomWidth) > 0;
      }),
    );
    check("it names the next chapter", /Continue: Job 1/.test(await page.textContent("#continuePath")));
    check(
      "every part and book starts folded, and the ones they're in say so",
      (await page.$$eval("#stageList details[open]", (d) => d.length)) === 0 &&
        (await page.$$eval("#stageList .reading small", (d) =>
          d.map((x) => x.closest("strong").firstChild.textContent).join(),
        )) === "Job",
    );
    check(
      "a finished book says so",
      /Genesis 1–11.*✓ Read/.test(await page.textContent("#stageList .reading")),
    );
    check(
      "every chapter is still there",
      (await page.$$eval("#stageList [data-b]", (b) => b.length)) === 1189,
    );
    check(
      "one piece in the bar per part, and the current part says so",
      await page.evaluate(() => {
        const parts = document.querySelectorAll("#stageList .stage"),
          pieces = [...document.querySelectorAll(".parts-bar span")];
        return (
          pieces.length === parts.length &&
          pieces.findIndex((x) => x.matches(".is-here")) === 0 &&
          /You're here/.test(parts[0].querySelector("summary").textContent)
        );
      }),
    );
    // Moving between parts: one is open at a time, and its name stays below the bars.
    const openNow = async () => {
      await page.waitForTimeout(500);
      return page.evaluate(() => {
        const all = [...document.querySelectorAll("#stageList .stage")],
          open = all.filter((x) => x.open),
          name = open[0]?.querySelector("summary").getBoundingClientRect();
        return {
          open: open.map((x) => all.indexOf(x)).join(),
          seen:
            !name ||
            document.elementFromPoint(name.left + 60, name.top + 12)?.closest("summary") ===
              open[0].querySelector("summary"),
        };
      });
    };
    const goes = async (what, tap, want) => {
      await tap();
      const now = await openNow();
      check(what, now.open === want && now.seen, JSON.stringify(now));
    };
    const foot = (words) => page.click(`#stageList .stage[open] .part-foot button:text("${words}")`);
    await goes(
      "tapping a part folds the one before",
      () => page.locator(".stage > summary").nth(3).click(),
      "3",
    );
    await goes("the next part is one tap away", () => foot("Part 5"), "4");
    await goes("so is the part before", () => foot("Part 4"), "3");
    await goes("All parts folds them up", () => foot("All parts"), "");
    await goes("a part opens again", () => page.locator(".stage > summary").first().click(), "0");
    check(
      "the sides are plain on this page",
      await page.$$eval(".vine", (all) => all.every((v) => getComputedStyle(v).visibility === "hidden")),
    );
    await page.click("#stageList .reading summary");
    await page.click("#stageList .reading [data-c='5']");
    await page.waitForTimeout(500);
    check("tapping a chapter opens it", /Genesis 5/.test(await page.textContent("#refLabel")));
    check(
      "the version's name isn't cut off",
      await page.$eval(".vs-short", (e) => e.textContent === "NASB" && e.scrollWidth <= e.clientWidth),
    );
    check(
      "Bible only, Study Bible and Split screen stay inside their buttons",
      await page.$$eval(
        ".read-mode button",
        (bs) =>
          bs.length === 3 &&
          bs.every((b) => {
            const r = document.createRange();
            r.selectNodeContents(b);
            return r.getBoundingClientRect().right <= b.getBoundingClientRect().right + 1;
          }),
      ),
    );
    await page.selectOption(".version-switch select", { label: "KJV" });
    await page.waitForTimeout(400);
    check("and the version can still be changed", (await page.textContent(".vs-short")) === "KJV");
    check("no page errors", !page.errors.length, page.errors.join("; "));
    await ctx.close();
  }
  {
    const { ctx, page } = await open({}, 390);
    await tab(page, "path");
    check(
      "before picking, the four studies show with a way to start each",
      (await page.$$eval(".path-cards [data-start]", (b) => b.length)) === 4,
    );
    await page.click("[data-start=themes]");
    await page.waitForTimeout(400);
    check(
      "starting one makes it the study you're on",
      /Body, Heart, Mind and Soul/.test(await page.textContent(".study-now h1")),
    );
    await ctx.close();
  }
  {
    const { ctx, page } = await signInPage(
      browser,
      site.url,
      fakeSupabase([], { code: "LAMP4827DOVE", ready: true }),
    );
    await ctx.addInitScript(() => {
      window.__today = "2026-12-26T09:00:00";
    });
    await page.goto(site.url);
    await page.waitForTimeout(700);
    await page.click("#gateJoin");
    for (const [id, v] of [
      ["Code", "LAMP4827DOVE"],
      ["Name", "Ann"],
      ["Email", "ann@example.com"],
      ["Password", "grace-2026"],
    ])
      await page.fill(`#join${id}`, v);
    await page.click("#gateJoinForm button[type=submit]");
    await page.waitForTimeout(1200);
    const art = () =>
      page.$eval("#setupBody", (b) => /nativity/i.test(b.querySelector(".setup-h").parentElement.innerHTML));
    const first = await art();
    await page.click("#merryChristmas .mx-go");
    await page.click("#setupNext");
    await page.waitForTimeout(300);
    check("setup's first picture is the look on the screen", first && (await art()));
    await ctx.close();
  }
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
