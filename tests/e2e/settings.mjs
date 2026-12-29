// Settings: grouped sections with quick jumps, and the user guide at the top.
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
      json: { data: { content: '<p><span data-number="1" class="v">1</span>Words.</p>', copyright: "c" } },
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
          name: "Mary",
          show: { buddy: false },
          last: { book: "JHN", chapter: 3 },
        }),
      );
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=settings]").click());
  await page.waitForTimeout(300);
  const groups = await page.$$eval("#view-settings .settings-group", (h) => h.map((x) => x.textContent));
  check(
    "settings are in groups with short names, the most used first",
    groups.join() ===
      "Appearance,Reading,Lessons and toolbar,Account,Privacy,Family tools,Buddy,Help,This device,About",
    groups.join(" | "),
  );
  check(
    "the quick guide comes first, then the full guide",
    await page.evaluate(() => {
      const cards = [...document.querySelectorAll('[data-group="sg-help"] .card')].filter((c) => !c.hidden);
      return cards[0]?.id === "quickGuideCard" && cards[1]?.id === "guideCard";
    }),
  );
  check(
    "every button starts closed, in color, and big enough to tap",
    await page.$$eval(
      "#view-settings details.set-group > summary",
      (l) =>
        l.every(
          (x) =>
            x.closest("details").open === false &&
            (x.offsetHeight >= 56 || x.closest("details").dataset.group === "sg-family") &&
            getComputedStyle(x).color === "rgb(255, 255, 255)",
        ) && l.length === 10,
    ),
  );
  check(
    "looks, text size and light or dark are together under Appearance",
    await page.evaluate(() =>
      ["#lookGrid", "#textSize", "#theme", "#uiScale", "#contrastHigh"].every(
        (x) => document.querySelector(x).closest("details.set-group").dataset.group === "sg-look",
      ),
    ),
  );
  await page.click('details[data-group="sg-help"] > summary');
  await page.waitForTimeout(400);
  check(
    "the guide lists its topics, closed until tapped",
    (await page.$$("#guideList details.guide-topic")).length >= 8 &&
      !(await page.$("#guideList details[open]")),
  );
  await page.click("#guideCard > summary");
  await page.click('#guideList [data-guide="offline"] summary');
  check(
    "a topic opens to show its tips",
    /next two ahead/.test(await page.textContent('#guideList [data-guide="offline"]')),
  );
  await page.screenshot({ path: process.env.SHOT || "/dev/null" }).catch(() => {});
  const setGroups = await page.$$eval("#view-settings details.set-group", (ds) =>
    ds.map((d) => ({ open: d.open, hint: d.querySelector("summary small")?.textContent || "" })),
  );
  check(
    "each group says what's inside, and only the one tapped is open",
    setGroups.length === 10 &&
      setGroups.every((g) => g.hint.length > 5) &&
      setGroups.filter((g) => g.open).length === 1 &&
      setGroups[7].open,
    JSON.stringify(setGroups),
  );
  check(
    "an open group has the page to itself, with one ✕",
    !(await page.isVisible('details[data-group="sg-look"]')) &&
      !(await page.isVisible("#pageClose")) &&
      (await page.isVisible('details[data-group="sg-help"] .set-x')),
  );
  await page.click('details[data-group="sg-help"] .set-x');
  await page.waitForTimeout(200);
  check(
    "✕ goes back to the list, sorted under four headings",
    (await page.isVisible('details[data-group="sg-look"] > summary')) &&
      (await page.$$eval("#view-settings .set-kind", (h) => h.filter((x) => x.offsetHeight).length)) === 4 &&
      !(await page.isVisible('details[data-group="sg-family"]')),
  );
  await page.click('details[data-group="sg-look"] > summary');
  await page.waitForTimeout(500);
  check(
    "opening a group shows its settings and folds the others away",
    (await page.isVisible("#lookSelect")) && !(await page.isVisible("#guideCard")),
  );
  await page.click('details[data-group="sg-look"] > .set-part:has(#textSize) > summary');
  check("tapping a part opens it", await page.isVisible("#textSize"));
  const parts = await page.$$eval('details[data-group="sg-look"] > .set-part', (ds) =>
    ds.map((d) => [d.querySelector("summary h2").textContent, d.querySelector("summary small").textContent]),
  );
  check(
    "each part has a title and shows its current choice",
    parts.length === 5 && parts.every(([t, now]) => t && now) && /^Size \d+/.test(parts[1][1]),
    JSON.stringify(parts),
  );
  // Done and ✕ on Appearance.
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")));
  const bigger = () =>
    page.$eval("#textSize", (i) => {
      i.value = String(Number(i.value) + 1);
      i.dispatchEvent(new Event("input", { bubbles: true }));
      i.dispatchEvent(new Event("change", { bubbles: true }));
    });
  const openLook = async () => {
    await page.click('details[data-group="sg-look"] > summary');
    await page.waitForTimeout(300);
  };
  const isShut = () => page.$eval('details[data-group="sg-look"]', (d) => !d.open);
  const x = 'details[data-group="sg-look"] .set-x';
  await page.click(x);
  check(
    "✕ with nothing changed closes without asking",
    (await isShut()) && !(await page.isVisible("#saveLook")),
  );
  await openLook();
  const before = await page.inputValue("#textSize");
  const style = await page.inputValue("#lookSelect");
  await bigger();
  await page.selectOption("#lookSelect", "chapel");
  await page.click(x);
  check("✕ after a change asks whether to save", await page.isVisible("#saveLook"));
  await page.click("#saveLook .dlg-x");
  check(
    "closing the question stays on Appearance",
    !(await isShut()) && (await page.isVisible("#lookSelect")),
  );
  await page.click(x);
  await page.click("#saveLook [data-put-back]");
  check(
    "Don't save puts everything back",
    (await isShut()) &&
      (await page.inputValue("#textSize")) === before &&
      (await page.inputValue("#lookSelect")) === style &&
      (await page.evaluate(() => document.documentElement.dataset.style || "sage")) === style &&
      !(await saved()).lookPicked,
  );
  await openLook();
  await bigger();
  await page.click(x);
  await page.click("#saveLook [data-keep]");
  check("Save changes keeps them", (await isShut()) && (await saved()).textSize === Number(before) + 1);
  await openLook();
  await bigger();
  await page.click('details[data-group="sg-look"] .set-done-btn');
  await page.waitForTimeout(200);
  check(
    "Done keeps the change, closes, and says Saved ✓ without asking",
    (await isShut()) &&
      !(await page.isVisible("#saveLook")) &&
      (await saved()).textSize === Number(before) + 2 &&
      /Saved ✓/.test(await page.textContent(".saved-note")),
  );
  await openLook();
  check(
    "the title bar follows the change",
    (await page.textContent('[data-now="words"]')).startsWith(`Size ${Number(before) + 2}`),
  );
  await page.click(x);
  // Finding a setting by name.
  await page.fill("#setFind", "passcode");
  check("Find a setting lists it", /Passcode/.test(await page.textContent("#setFound button")));
  await page.fill("#setFind", "family tools");
  check("it never lists the organizer's part for others", !(await page.$("#setFound button")));
  await page.fill("#setFind", "Where are my notes?");
  check("a whole question works too", /My notes/.test(await page.textContent("#setFound button")));
  await page.fill("#setFind", "how do I print");
  check("so does how do I print", /^Print/.test(await page.textContent("#setFound button")));
  await page.fill("#setFind", "dark");
  await page.click("#setFound button");
  await page.waitForTimeout(400);
  check("tapping one opens it", await page.isVisible("#theme"));
  await page.evaluate(() => document.querySelector(".tabbar [data-view=home]").click());
  await page.evaluate(() => document.querySelector(".tabbar [data-view=settings]").click());
  await page.waitForTimeout(200);
  check("coming back to Settings starts at the list", await isShut());
  const h = await page.evaluate(() => document.querySelector("#view-settings").scrollHeight);
  check("Settings stays short", h < 4500, String(h));
  await page.click('details[data-group="sg-help"] > summary');
  await page.waitForTimeout(500);
  await page.click("#printGuide");
  await page.waitForTimeout(200);
  check(
    "Print the guide offers a look first, paper or sending a copy",
    /User Guide/.test(await page.textContent(".send-sheet")) &&
      (await page.$$(".send-sheet .send-opt")).length === 3,
  );
  // Someone who has finished setup and never taken the tour isn't asked to.
  const quiet = await browser.newContext();
  await quiet.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await quiet.addInitScript(() =>
    localStorage.setItem("bible-study:v1", JSON.stringify({ apiBibleKey: "k", setup: { done: true } })),
  );
  const page2 = await quiet.newPage();
  await page2.goto(site.url);
  await page2.waitForTimeout(2000);
  check("the tour never opens by itself", !(await page2.isVisible(".tour")));
  check("no page errors", !errors.length, errors.join("; "));
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
