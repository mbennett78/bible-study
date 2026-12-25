// Pictures of the main screens on a phone, for a look by eye: node tests/e2e/_phoneshots.mjs <folder>
import { chromium, serve } from "./harness.mjs";
const out = process.argv[2]; const site = await serve(); const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 375, height: 760 }, deviceScaleFactor: 2 });
await ctx.route(/js\/config\.js/, (r) => r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }));
await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: '<p><span data-number="1" class="v">1</span>In the beginning God created the heavens and the earth.</p>' } } }));
await ctx.addInitScript(() => localStorage.setItem("bible-study:v1", JSON.stringify({ apiBibleKey: "k", nasbBibleId: "x", setup: { done: true }, tourSeen: true, newsOff: true, wordTipSeen: true, name: "Melissa", style: "chapel", activePath: "general", last: { book: "GEN", chapter: 1 } })));
const page = await ctx.newPage();
await page.goto(site.url); await page.waitForTimeout(900);
await page.evaluate(() => { document.querySelector("#acctBtn").hidden = false; document.querySelector("#acctInitial").textContent = "M"; const v = document.querySelector(".version-switch"); v.hidden = false; v.innerHTML = "<select><option>NASB</option><option>New American Standard 1995</option></select>"; });
for (const v of ["home", "read", "path"]) { await page.evaluate((v) => document.querySelector(`.tabbar [data-view=${v}]`).click(), v); await page.waitForTimeout(700); await page.screenshot({ path: `${out}/phone-${v}.png` }); }
await page.evaluate(() => document.querySelector("#refButton").click()); await page.waitForTimeout(400); await page.screenshot({ path: `${out}/phone-books.png` });
await browser.close(); site.close();
