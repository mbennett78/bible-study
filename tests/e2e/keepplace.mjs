// Going to another passage from any menu keeps the place you left, at the same verse, and
// Reference & resources folds away and comes back, on phones, iPads and computers.
// Run: node tests/e2e/keepplace.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const SHOTS = process.env.SHOTS; // a folder: also save pictures
let stopped = null;
try {
  for (const [label, viewport, side] of [["phone", { width: 390, height: 844 }, false], ["iPad upright", { width: 820, height: 1180 }, false], ["iPad sideways", { width: 1180, height: 820 }, true], ["computer", { width: 1880, height: 900 }, true]]) {
    const ctx = await browser.newContext({ viewport });
    await ctx.route(/js\/config\.js/, (r) => r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }));
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: Array.from({ length: 30 }, (_, i) => `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Verse words ${"here and there ".repeat(14)}</p>`).join("") } } }));
    await ctx.addInitScript(([style, margin]) => { if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", JSON.stringify({ apiBibleKey: "k", nasbBibleId: "x", setup: { done: true }, tourSeen: true, wordTipSeen: true, style, lookPicked: true, margin, last: { book: "GEN", chapter: 2 } })); }, [process.env.LOOK || "purpleflowers", label === "computer"]);
    const page = await ctx.newPage();
    const errors = []; page.on("pageerror", (e) => errors.push(e.message));
    const shot = async (n) => { if (SHOTS) await page.screenshot({ path: `${SHOTS}/${label.replace(" ", "-")}-${n}.png` }); };
    const tap = (s) => page.evaluate((x) => document.querySelector(x).click(), s);
    const tabs = () => page.$$eval("#passTabs .pt-go", (a) => a.map((b) => b.textContent.replace("📖", "").trim()));
    const ref = () => page.textContent("#refLabel");
    const top = () => page.evaluate(() => { const y = Math.max(0, document.querySelector(".topbar").getBoundingClientRect().bottom); return Number([...document.querySelectorAll("#reader [data-number]")].find((m) => m.getBoundingClientRect().top >= y)?.dataset.number); });
    const toVerse = async (v) => { await page.evaluate((n) => { const m = document.querySelector(`#reader [data-number="${n}"]`); scrollTo(0, scrollY + m.getBoundingClientRect().top - 120); }, v); await page.waitForTimeout(150); };
    const pick = async (words) => { await tap("#refButton"); await page.fill("#pickerSearch", words); await page.press("#pickerSearch", "Enter"); await page.waitForTimeout(600); };

    await page.goto(site.url); await page.waitForTimeout(800);
    await tap(".tabbar [data-view=read]"); await page.waitForTimeout(400);
    await toVerse(14);
    const left = await top();
    // Straight to the book name at the top, without waiting for anything to save.
    await pick("Exodus 1");
    check(`${label}: the book name at the top opens Exodus and keeps Genesis`, (await ref()) === "Exodus 1" && (await tabs()).join() === `Genesis 2:${left},Exodus 1`, `${await tabs()} left ${left}`);
    await shot("1-kept");
    await tap("#passTabs .pt-go"); await page.waitForTimeout(600);
    check(`${label}: tapping Genesis goes back to the same verse`, (await ref()) === "Genesis 2" && Math.abs(await top() - left) <= 1, `${await ref()}:${await top()}`);
    await pick("Exodus 1");
    check(`${label}: picking an open passage goes to its tab, not a second one`, (await tabs()).length === 2, String(await tabs()));
    await tap("#topNext"); await page.waitForTimeout(500);
    check(`${label}: the arrows turn the page without filling the list`, (await tabs()).length === 2 && (await ref()) === "Exodus 2", String(await tabs()));
    await tap(".tabbar [data-view=home]"); await page.waitForTimeout(200);
    await tap("#homeBooks"); await page.fill("#pickerSearch", "Ruth 1"); await page.press("#pickerSearch", "Enter"); await page.waitForTimeout(600);
    check(`${label}: the big button on Home keeps your place too`, (await tabs()).some((x) => x.startsWith("Exodus 2")) && (await ref()) === "Ruth 1", String(await tabs()));
    if (label === "computer") {
      await tap('.margin-book[data-b="LEV"]'); await page.waitForTimeout(500);
      check(`${label}: so does the book list on the left`, (await ref()) === "Leviticus 1" && (await tabs()).some((x) => x.startsWith("Ruth 1")), String(await tabs()));
    }
    // Seven passages: Genesis was looked at again, so the one unopened the longest goes.
    for (const p of ["Psalms 23", "Mark 4", "Luke 2", "John 3"].slice(label === "computer" ? 1 : 0)) await pick(p);
    check(`${label}: a seventh closes only the one not opened for the longest`, (await tabs()).length === 6 && !(await tabs()).some((x) => x.startsWith("Genesis")), String(await tabs()));
    await page.reload(); await page.waitForTimeout(800); await tap(".tabbar [data-view=read]"); await page.waitForTimeout(400);
    check(`${label}: they are all still there after closing the app`, (await tabs()).length === 6, String(await tabs()));

    // Reference & resources
    const box = (s) => page.$eval(s, (e) => { const r = e.getBoundingClientRect(); return { w: r.width, h: r.height, r: r.right, l: r.left }; });
    const handle = side ? "#refTab" : "#refFold";
    check(`${label}: one way to put the panel away`, await page.isVisible(handle) && !(await page.isVisible(side ? "#refFold" : "#refTab")));
    await toVerse(9); await shot("2-open");
    const wide = (await box("#reader")).w, v = await top();
    if (side) await page.click(handle); else await tap(handle);
    await page.waitForTimeout(400);
    check(`${label}: it folds away`, !(await page.isVisible(".ref-tiles")) && await page.isVisible(handle));
    if (side) {
      check(`${label}: the Bible text gets the room`, (await box("#reader")).w > wide + 100, `${wide} to ${(await box("#reader")).w}`);
      const t = await box("#refTab"); check(`${label}: the tab stays on the screen at finger size`, t.r <= viewport.width && t.w >= 44, JSON.stringify(t));
    }
    check(`${label}: the same verse stays at the top`, Math.abs(await top() - v) <= 1, `${v} to ${await top()}`);
    check(`${label}: nothing hangs off the side`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await shot("3-folded");
    if (!side) { await page.$eval("#studyNotes", (e) => e.scrollIntoView({ block: "center" })); await page.waitForTimeout(400); await shot("4-folded-heading"); }
    await page.reload(); await page.waitForTimeout(800); await tap(".tabbar [data-view=read]"); await page.waitForTimeout(400);
    check(`${label}: it stays away next time`, !(await page.isVisible(".ref-tiles")));
    if (side) { // drag it out like a real tab
      const b = await page.locator("#refTab").boundingBox();
      await page.mouse.move(b.x + 10, b.y + 40); await page.mouse.down(); await page.mouse.move(b.x - 80, b.y + 40, { steps: 4 }); await page.mouse.up();
    } else await tap(handle);
    await page.waitForTimeout(400);
    check(`${label}: and pulls back out`, await page.isVisible(".ref-tiles"));
    await tap(handle); await tap('[data-sheet="history"]'); await page.waitForTimeout(300);
    await tap("[data-deeper]"); await page.waitForTimeout(400);
    check(`${label}: a link into it opens it`, await page.isVisible(".ref-tiles"));
    check(`${label}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
  // Someone brand new: the app starts at John 1, which isn't a place they chose.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/js\/config\.js/, (r) => r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }));
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p><span class=\"v\" data-number=\"1\">1</span>Words</p>" } } }));
  await ctx.addInitScript(() => { if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", JSON.stringify({ apiBibleKey: "k", nasbBibleId: "x", setup: { done: true }, tourSeen: true })); });
  const page = await ctx.newPage(); await page.goto(site.url); await page.waitForTimeout(700);
  await page.click("#homeBooks"); await page.fill("#pickerSearch", "Genesis 1"); await page.press("#pickerSearch", "Enter"); await page.waitForTimeout(500);
  check("someone new sees only the passage they picked", (await page.$$eval("#passTabs .pt-go", (a) => a.map((b) => b.textContent).join())) === "📖 Genesis 1");
} catch (e) { stopped = e; } finally {
  await browser.close();
  site.close();
  finish(stopped);
}
