// The family code: someone new joins with it, reads through the family's Bible key without the
// key ever reaching their device, and the organizer sees and changes the code.
// Run: node tests/e2e/join.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const people = [
  {
    id: "mary",
    email: "mary@example.com",
    password: "olive-tree-7",
    app: { role: "organizer" },
    meta: { own_password: true },
  },
];
const family = { code: "LAMP4827DOVE", ready: true };
const fake = fakeSupabase(people, family);
const visible = (page, sel) => page.$eval(sel, (el) => el.getClientRects().length > 0).catch(() => false);
const text = (page, sel) =>
  page.$eval(sel, (el) => el.textContent.replace(/\s+/g, " ").trim()).catch(() => "");
async function join(page, code, name, email, password) {
  await page.fill("#joinCode", code);
  await page.fill("#joinName", name);
  await page.fill("#joinEmail", email);
  await page.fill("#joinPassword", password);
  await page.click("#gateJoinForm button[type=submit]");
  await page.waitForTimeout(1200);
}

let stopped = null;
try {
  {
    // A shared tablet that still has a real key on it from before.
    const { ctx, page } = await signInPage(browser, site.url, fake, {
      seed: { apiBibleKey: "REAL-KEY-123", owner: "someone-else" },
    });
    const direct = [];
    page.on("request", (r) => {
      if (/api\.bible|esv\.org/.test(r.url())) direct.push(r.url());
    });
    await page.goto(site.url);
    await page.waitForTimeout(800);
    check("the sign-in screen offers the family code", await visible(page, "#gateJoin"));
    await page.click("#gateJoin");
    check(
      "tapping it shows the join form in place of signing in",
      (await visible(page, "#gateJoinForm")) &&
        !(await visible(page, "#gateForm")) &&
        !(await visible(page, "#gateJoin")),
    );
    await page.click("#joinBack");
    check(
      "and there's a way back",
      (await visible(page, "#gateForm")) && !(await visible(page, "#gateJoinForm")),
    );
    await page.click("#gateJoin");
    await join(page, "WRONG-1234", "Ann", "ann@example.com", "grace-2026");
    check(
      "a wrong code gives a plain message",
      /code isn't right/.test(await text(page, "#gateErr")),
      await text(page, "#gateErr"),
    );
    await join(page, "LAMP-4827-DOVE", "Ann", "ann@example.com", "abc");
    check("a short password is caught", /at least 6/.test(await text(page, "#gateErr")));
    await join(page, "LAMP-4827-DOVE", "Mary", "mary@example.com", "grace-2026");
    check(
      "an email that has an account is sent to sign in",
      /already has an account/.test(await text(page, "#gateErr")),
    );
    check("and that account's password is untouched", people[0].password === "olive-tree-7");
    await join(page, "lamp 4827 dove", "Ann", "Ann@Example.com", "grace-2026");
    check(
      "the right code, typed any way, joins and signs in",
      !(await visible(page, "#gate")),
      await text(page, "#gateErr"),
    );
    check(
      "setup doesn't ask for a password again",
      !(await page.evaluate(() => localStorage.getItem("bible-study:pw-starter"))),
    );
    check(
      "the first sign-in opens setup, with their name already there",
      (await page.$eval("#setup", (d) => d.open)) &&
        (await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).name === "Ann")),
    );
    for (let i = 0; i < 8 && (await page.$eval("#setup", (d) => d.open)); i++) {
      check(
        `setup step ${i + 1} doesn't ask for a key or password`,
        !(await page.$("#setupKey")) && !(await page.$("#setupPw")),
      );
      await page.click("#setupNext");
      await page.waitForTimeout(150);
    }
    await page.click("[data-video-skip]"); // the video and the tour, each offered once
    await page.click("[data-tour-no]");
    direct.length = 0; // start the count once they're in
    await page.evaluate(() => {
      document.querySelector(".tour-skip")?.click();
      document.querySelector(".tabbar [data-view=read]").click();
    });
    await page.waitForTimeout(900);
    check(
      "the Bible text comes through the family",
      /from the family/.test(await text(page, "#reader")),
      await text(page, "#reader"),
    );
    check(
      "the family's versions are on the switch",
      /NASB 2020.*KJV/.test(await text(page, ".version-switch")),
      await text(page, ".version-switch"),
    );
    check("their device never asks API.Bible directly", !direct.length, direct.join(" "));
    check(
      "no real key is left anywhere on the device",
      await page.evaluate(() => !JSON.stringify({ ...localStorage }).includes("REAL-KEY-123")),
    );
    check(
      "no key box or organizer tools in Settings",
      await page.evaluate(
        () =>
          document.querySelector("#organizerBox").hidden &&
          document.querySelector("#bibleTextCard").hidden &&
          document.querySelector("#apiBibleKey").value === "",
      ),
    );
    check("no page errors", !page.errors.length, page.errors.join("; "));
    await page.reload();
    await page.waitForTimeout(900);
    check("still signed in after closing and opening", !(await visible(page, "#gate")));
    // Setup and Buddy's hello happen once: not after signing out and in, and not on another device.
    const quiet = async (p) => {
      let said = "";
      for (let i = 0; i < 12; i++) {
        await p.waitForTimeout(500);
        said += await p.$eval(".buddy-say", (s) => (s.hidden ? "" : s.textContent)).catch(() => "");
      }
      return !said && !(await p.$("dialog[open]")) && !(await p.$("#homeSetup"));
    };
    await page
      .waitForFunction(() => JSON.parse(localStorage.getItem("bible-study:v1")).buddyMet === true, null, {
        timeout: 20000,
      })
      .catch(() => {});
    check(
      "Buddy has said hello once",
      await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).buddyMet === true),
    );
    await page.waitForTimeout(9000); // the backup goes out a few seconds after the last change
    check(
      "the backup knows setup is done and Buddy has been met",
      (() => {
        const d = Object.values(fake.backups)[0]?.data;
        return d?.setup?.done === true && d?.buddyMet === true;
      })(),
      JSON.stringify(Object.values(fake.backups).map((b) => [b.data?.setup, b.data?.buddyMet])),
    );
    await page.click("#acctBtn");
    await page.waitForTimeout(200);
    await page.click("#acctOut");
    await page.waitForTimeout(1200);
    const back = async (p) => {
      await p.fill("#gateEmail", "ann@example.com");
      await p.fill("#gatePassword", "grace-2026");
      await p.click("#gateForm button[type=submit]");
      await p.waitForTimeout(1200);
    };
    await back(page);
    check(
      "signing out and in: no setup and no hello again",
      !(await visible(page, "#gate")) && (await quiet(page)),
    );
    await ctx.close();
    const two = await signInPage(browser, site.url, fake);
    await two.page.goto(site.url);
    await two.page.waitForTimeout(800);
    await back(two.page);
    check(
      "a second device: no setup and no hello again",
      !(await visible(two.page, "#gate")) && (await quiet(two.page)),
    );
    await two.ctx.close();
  }
  {
    const { ctx, page } = await signInPage(browser, site.url, fake, {
      seed: { setup: { done: true } },
    });
    await page.goto(site.url);
    await page.waitForTimeout(800);
    await page.fill("#gateEmail", "mary@example.com");
    await page.fill("#gatePassword", "olive-tree-7");
    await page.click("#gateForm button[type=submit]");
    await page.waitForTimeout(1200);
    await page.evaluate(() => {
      document.querySelector(".tabbar [data-view=settings]").click();
      for (let d = document.querySelector("#organizerBox"); d; d = d.parentElement?.closest("details"))
        d.open = true;
    });
    await page.waitForTimeout(900);
    check(
      "the organizer sees the family code, easy to read",
      (await text(page, "#famCodeNow")) === "LAMP-4827-DOVE",
      await text(page, "#famCodeNow"),
    );
    await page.click("#familyCode > summary");
    await page.fill("#codeNew", "Psalm 119 family");
    await page.click("#codeSave");
    await page.waitForTimeout(500);
    check(
      "and can change it",
      family.code === "PSALM119FAMILY" && /PSALM-119-FAMILY/.test(await text(page, "#famCodeNow")),
      await text(page, "#familyCodeBody"),
    );
    await page.click("#codeOff");
    await page.waitForTimeout(500);
    check("and can turn it off", family.code === "" && /code is off/.test(await text(page, "#codeMsg")));
    check("no page errors for the organizer", !page.errors.length, page.errors.join("; "));
    await ctx.close();
  }
  {
    const { ctx, page } = await signInPage(browser, site.url, fakeSupabase(people, { old: true }));
    await page.goto(site.url);
    await page.waitForTimeout(800);
    await page.click("#gateJoin");
    await join(page, "LAMP4827DOVE", "Bo", "bo@example.com", "grace-2026");
    check(
      "before Supabase is updated, joining says so plainly",
      /isn't ready yet/.test(await text(page, "#gateErr")),
      await text(page, "#gateErr"),
    );
    await ctx.close();
  }
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
