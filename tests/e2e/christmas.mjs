// Christmas week (Dec 25 to 31, 2026): Nativity for anyone who hasn't picked a look, and one big
// Merry Christmas at someone's very first sign-in, with setup right behind it.
// Run: node tests/e2e/christmas.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const CHRISTMAS = "2026-12-25T07:00:00",
  LAST = "2026-12-31T23:30:00",
  AFTER = "2027-01-01T00:30:00";
const look = (page) => page.evaluate(() => document.documentElement.dataset.style);
const greeted = async (page) => Boolean(await page.$("#merryChristmas[open]"));
const setupOpen = (page) => page.$eval("#setup", (d) => d.open);
const fits = (page) =>
  page.evaluate(
    () =>
      document.querySelector(".mx").scrollHeight <= innerHeight + 1 &&
      [".mx-words", ".mx-go"].every((s) => {
        const r = document.querySelector(s).getBoundingClientRect();
        return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight;
      }),
  );
const done = { setup: { done: true }, welcomedBack: true, buddyMet: true, name: "Ann" };
async function open(fake, today, opts = {}) {
  const { ctx, page } = await signInPage(browser, site.url, fake, opts);
  await ctx.addInitScript((t) => {
    window.__today = localStorage.getItem("test-today") || t;
  }, today);
  await page.goto(site.url);
  await page.waitForTimeout(700);
  return { ctx, page };
}
const signIn = async (page) => {
  await page.fill("#gateEmail", "ann@example.com");
  await page.fill("#gatePassword", "grace-2026");
  await page.click("#gateForm button[type=submit]");
  await page.waitForTimeout(1200);
};
const ann = () => [
  { id: "ann", email: "ann@example.com", password: "grace-2026", meta: { name: "Ann", own_password: true } },
];

let stopped = null;
try {
  {
    // Someone new, joining with the family code on a phone.
    const fake = fakeSupabase([], { code: "LAMP4827DOVE", ready: true });
    const { ctx, page } = await open(fake, CHRISTMAS);
    check("the sign-in screen is in the Nativity look", (await look(page)) === "nativity");
    await page.click("#gateJoin");
    await page.fill("#joinCode", "LAMP-4827-DOVE");
    await page.fill("#joinName", "Ann");
    await page.fill("#joinEmail", "ann@example.com");
    await page.fill("#joinPassword", "grace-2026");
    await page.click("#gateJoinForm button[type=submit]");
    await page.waitForTimeout(1200);
    check("making an account shows Merry Christmas", await greeted(page));
    check("the words and button fit on the phone", await fits(page));
    await page.click(".mx-go");
    await page.waitForTimeout(200);
    check("the button closes it, with setup right there", !(await greeted(page)) && (await setupOpen(page)));
    for (let i = 0; i < 8 && (await setupOpen(page)); i++) {
      if (await page.$("#setupLook"))
        check(
          "setup says Nativity is just for the week",
          /Nativity is on for Christmas week/.test(await page.textContent("#setupBody")),
        );
      await page.click("#setupNext");
      await page.waitForTimeout(200);
    }
    check(
      "setup finishes in the Nativity look",
      !(await setupOpen(page)) && (await look(page)) === "nativity",
    );
    await page.reload();
    await page.waitForTimeout(900);
    check("opening again: no greeting, no setup", !(await greeted(page)) && !(await setupOpen(page)));
    await page.evaluate((t) => localStorage.setItem("test-today", t), LAST);
    await page.reload();
    await page.waitForTimeout(700);
    check("still Nativity on the last night of the year", (await look(page)) === "nativity");
    await page.evaluate((t) => localStorage.setItem("test-today", t), AFTER);
    await page.reload();
    await page.waitForTimeout(700);
    check("January 1 brings back Classic 1", (await look(page)) === "classic");
    check("no page errors", !page.errors.length, page.errors.join("; "));
    await ctx.close();
  }
  {
    // Greeted on one device before finishing setup, then signing in on another.
    const fake = fakeSupabase(ann(), { ready: true });
    const one = await open(fake, CHRISTMAS);
    await signIn(one.page);
    check("a first sign-in is greeted", await greeted(one.page));
    await one.page.keyboard.press("Escape");
    await one.page.waitForTimeout(200);
    check("Escape closes only the greeting", !(await greeted(one.page)) && (await setupOpen(one.page)));
    await one.page.waitForTimeout(9000);
    await one.ctx.close(); // the backup goes out a few seconds later
    const two = await open(fake, CHRISTMAS);
    await signIn(two.page);
    check("a second device doesn't greet them again", !(await greeted(two.page)));
    await two.ctx.close();
  }
  {
    // People who already use the app.
    const fake = fakeSupabase(ann(), { ready: true });
    let { ctx, page } = await open(fake, CHRISTMAS, { seed: { ...done, style: "chapel" } });
    await signIn(page);
    check("someone with an account isn't greeted", !(await greeted(page)) && !(await setupOpen(page)));
    check("and a look they picked stays", (await look(page)) === "chapel");
    await ctx.close();
    ({ ctx, page } = await open(fakeSupabase(ann(), { ready: true }), CHRISTMAS, {
      seed: { ...done, style: "classic" },
    }));
    await signIn(page);
    check("someone who was on Classic 1 already stays there", (await look(page)) === "classic");
    await page.evaluate(() => {
      document.querySelector(".tabbar [data-view=settings]").click();
      for (let d = document.querySelector("#lookSelect"); d; d = d.parentElement?.closest("details"))
        d.open = true;
    });
    await page.selectOption("#lookSelect", "classic");
    await page.waitForTimeout(200);
    check("they can pick Classic 1", (await look(page)) === "classic");
    await page.reload();
    await page.waitForTimeout(700);
    check("and it stays", (await look(page)) === "classic");
    await ctx.close();
  }
  {
    // After the week: the usual first sign-in.
    const { ctx, page } = await open(fakeSupabase(ann(), { ready: true }), AFTER);
    await signIn(page);
    check(
      "after the week, setup opens with no greeting",
      !(await greeted(page)) && (await setupOpen(page)) && (await look(page)) === "classic",
    );
    await ctx.close();
  }
  for (const [name, width, height] of [
    ["small phone", 320, 568],
    ["sideways phone", 844, 390],
    ["iPad", 820, 1180],
    ["computer", 1440, 900],
  ]) {
    const { ctx, page } = await open(fakeSupabase(ann(), { ready: true }), CHRISTMAS, {
      viewport: { width, height },
    });
    await signIn(page);
    check(`the greeting fits: ${name}`, (await greeted(page)) && (await fits(page)));
    await ctx.close();
  }
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
