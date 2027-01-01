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
// Unless someone turns "says hi" on, he never says a word until he's tapped, even on Christmas Day.
// He quietly lives his own life in the corner: fishing, reading, playing. That can be turned off too,
// and he holds still for anyone who chose Still pictures.
const LIFE =
  /fishing|carrying|reading|writing|pondering|juggling|tossing|dribbling|hiking|eating|strolling|swing|lean|whistle|glancing|praying|bowling|throwing|roping|exercising|dancing|cartwheel|stargazing|thinking/g;
// Things he does with his hands or lying down: never two of these at once.
const ONE_AT_A_TIME =
  /\b(fishing|carrying|reading|writing|sleeping|stargazing|juggling|tossing|eating|praying|hiking|tidying)\b/g;
const watch = async (extra, view, minutes) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>T</p>" } } }));
  await ctx.addInitScript((more) => {
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({
        apiBibleKey: "k",
        nasbBibleId: "x",
        setup: { done: true },
        buddyMet: true,
        name: "Mary",
        last: { book: "JHN", chapter: 3 },
        ...more,
      }),
    );
    localStorage.setItem("bible-study:buddy-seen", String(Date.now() - 864e5));
  }, extra);
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date("2026-12-25T15:00:00") });
  await page.goto(site.url);
  if (view !== "home") await page.click(`.tabbar [data-view=${view}]`);
  await page.clock.runFor(100);
  await page.waitForTimeout(600); // he has settled into his place there
  let said = "";
  const did = new Set(),
    sizes = new Set(),
    both = new Set();
  for (let i = 0; i < minutes * 30; i++) {
    if (i % 60 === 59) await page.keyboard.press("Shift"); // they're still here, so he doesn't nap
    await page.clock.runFor(2000);
    const b = await page.evaluate(() => {
      const s = document.querySelector(".buddy-say"),
        el = document.querySelector(".buddy");
      return {
        say: s.hidden ? "" : s.textContent,
        cls: el.className,
        size: getComputedStyle(el).paddingLeft + el.querySelector("svg").clientWidth,
      };
    });
    said += b.say;
    sizes.add(b.size);
    for (const c of b.cls.match(LIFE) || []) did.add(c);
    const now = b.cls.match(ONE_AT_A_TIME) || [];
    if (now.length > 1) both.add(now.join("+"));
  }
  return { ctx, page, said, did: [...did], sizes: [...sizes], both: [...both] };
};
await Promise.all([
  watch({}, "home", 8).then(async ({ ctx, page, said, did, both }) => {
    check("quiet by default: eight minutes on Christmas Day without a word", !said, said);
    check("but he lives his own life in the corner", did.length >= 4, did.join(" "));
    await page.evaluate(() => document.querySelector(".buddy").click());
    await page.clock.runFor(500);
    check("one thing at a time: no book while he fishes or sleeps", !both.length, both.join(" "));
    check("and he's there as soon as he's tapped", await page.$eval("#chatSheet", (d) => d.open));
    check(
      "his settings show: busy on, talking first off",
      (await page.$eval("[data-buddy-feat=buddylife]", (i) => i.checked)) &&
        !(await page.$eval("[data-buddy-feat=buddyvisits]", (i) => i.checked)),
    );
    await ctx.close();
  }),
  watch({}, "read", 8).then(async ({ ctx, said, did, sizes, both }) => {
    check("beside the Bible: not a word", !said, said);
    check(
      "beside the Bible: only calm things",
      did.length >= 1 && !/juggling|cartwheel|strolling|roping|dancing|hiking/.test(did.join(" ")),
      did.join(" "),
    );
    check("beside the Bible: one thing at a time", !both.length, both.join(" "));
    check("beside the Bible: he stays the same size", sizes.length === 1, sizes.join(" "));
    await ctx.close();
  }),
  watch({ show: { buddylife: false } }, "home", 4).then(async ({ ctx, did }) => {
    check("turned off in Settings, he just sits", !did.length, did.join(" "));
    await ctx.close();
  }),
  watch({ graphics: "simple" }, "home", 4).then(async ({ ctx, did }) => {
    check("with Still pictures he holds still", !did.length, did.join(" "));
    await ctx.close();
  }),
]);
await browser.close();
site.close();
finish(null);
