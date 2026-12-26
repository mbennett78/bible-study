// Buddy waves hello when someone comes back after a few minutes away (not after a minute).
import { chromium, serve, check, finish } from "./harness.mjs";
const site = await serve();
const browser = await chromium.launch();
for (const mins of [5, 1]) {
  const ctx = await browser.newContext({ viewport: { width: 820, height: 1180 } });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>T</p>" } } }));
  await ctx.addInitScript((m) => {
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({
        apiBibleKey: "k",
        nasbBibleId: "x",
        setup: { done: true },
        tourSeen: true,
        buddyMet: true,
        show: { buddyvisits: true },
        name: "Mary",
        newsOff: true,
      }),
    );
    localStorage.setItem("bible-study:buddy-seen", String(Date.now() - m * 60000));
  }, mins);
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  await page.goto(site.url);
  let waved = false;
  for (let i = 0; i < 40; i++) {
    await page.waitForTimeout(100);
    if (await page.$eval(".buddy", (b) => b.classList.contains("waving")).catch(() => false)) {
      waved = true;
      break;
    }
  }
  check(
    mins > 2 ? "Buddy waves when someone comes back after a few minutes" : "no wave after a minute away",
    waved === mins > 2,
  );
  check("no page errors", !errs.length, errs.join("; "));
  await ctx.close();
}
// Unless someone turns "says hi" on, he keeps quiet until he's tapped, even on Christmas Day.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>T</p>" } } }));
  await ctx.addInitScript(() => {
    Math.random = () => 0.1;
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({
        apiBibleKey: "k",
        nasbBibleId: "x",
        setup: { done: true },
        tourSeen: true,
        buddyMet: true,
        name: "Mary",
      }),
    );
    localStorage.setItem("bible-study:buddy-seen", String(Date.now() - 864e5));
  });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date("2026-12-25T15:00:00") });
  await page.goto(site.url);
  let said = "",
    tricks = 0;
  for (let i = 0; i < 150; i++) {
    await page.clock.runFor(4000);
    const b = await page.evaluate(() => {
      const s = document.querySelector(".buddy-say");
      return {
        say: s.hidden ? "" : s.textContent,
        trick: /waving|cartwheel|dancing|jumping|stroll|yay/.test(document.querySelector(".buddy").className),
      };
    });
    said += b.say;
    tricks += b.trick;
  }
  check(
    "quiet by default: ten minutes on Christmas Day without a word or a trick",
    !said && !tricks,
    `${said} ${tricks}`,
  );
  await page.evaluate(() => document.querySelector(".buddy").click());
  await page.clock.runFor(500);
  check("and he's there as soon as he's tapped", await page.$eval("#chatSheet", (d) => d.open));
  check("his settings show it's off", !(await page.$eval("[data-buddy-feat=buddyvisits]", (i) => i.checked)));
  await ctx.close();
}
await browser.close();
site.close();
finish(null);
