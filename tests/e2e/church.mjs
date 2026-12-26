// Sunday sermons: the family's private list, each person's own pick, and the organizer's form.
// Run: node tests/e2e/church.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const people = [
    {
      id: "ann",
      email: "ann@example.com",
      password: "river-stone",
      meta: { name: "Ann", own_password: true },
    },
    {
      id: "org",
      email: "org@example.com",
      password: "river-stone",
      meta: { name: "Org", own_password: true },
      app: { role: "organizer" },
    },
  ];
  const seed = { setup: { done: true }, buddyMet: true, lookPicked: true, style: "chapel" };
  const family = {
    churches: [
      {
        id: "z",
        name: "Zion Chapel",
        link: "https://www.youtube.com/@zion-example",
        when: "Sundays at 9 AM",
      },
      { id: "a", name: "Abbey <b>Road</b>", link: "javascript:alert(1)", when: "" },
    ],
  };
  // Signs someone in and opens Sunday sermons from the main bar.
  const visit = async (email, fam) => {
    const fake = fakeSupabase(people, fam);
    const { ctx, page } = await signInPage(browser, site.url, fake, {
      seed,
      viewport: { width: 360, height: 740 },
    });
    await page.goto(site.url);
    await page.waitForSelector("#gateEmail");
    await page.fill("#gateEmail", email);
    await page.fill("#gatePassword", "river-stone");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(900);
    await page.click(".tabbar [data-view=sermons]");
    await page.waitForTimeout(500);
    return { ctx, page };
  };
  const names = (page) => page.$$eval(".ch-list strong", (a) => a.map((x) => x.textContent));
  {
    const { ctx, page } = await visit("ann@example.com", family);
    check(
      "the family's churches show, A to Z",
      (await names(page)).join() === "Abbey <b>Road</b>,Zion Chapel",
    );
    check(
      "a church's link opens outside the app, and an unsafe link goes nowhere",
      (await page.$$eval(".ch-watch", (a) =>
        a.map((x) => `${x.getAttribute("href")}|${x.target}`).join(),
      )) === "|_blank,https://www.youtube.com/@zion-example|_blank",
    );
    check(
      "seven buttons fit the bar on a small phone, finger size, with no words cut off",
      await page.$$eval(
        ".tabbar button:not(.rail-only)",
        (a) =>
          a.length === 7 &&
          a.every(
            (x) =>
              x.offsetWidth >= 44 &&
              x.offsetHeight >= 44 &&
              x.scrollWidth <= x.clientWidth &&
              x.querySelector("span").scrollWidth <= x.clientWidth,
          ),
      ),
    );
    check("a family member can't change the list", !(await page.$(".ch-edit")));
    await page.click('[data-pick="z"]');
    check("the church they pick moves to the top", (await names(page))[0] === "Zion Chapel");
    check(
      "every button is finger size",
      await page.$$eval("#sundayPage :is(button, a)", (a) => a.every((x) => x.offsetHeight >= 48)),
    );
    await ctx.close();
  }
  {
    const { ctx, page } = await visit("org@example.com", family);
    await page.click(".ch-edit summary");
    await page.fill("#chName", "Hill Church");
    await page.fill("#chLink", "not a link");
    await page.click("#chAdd");
    check("a wrong web address is explained", /doesn't look right/.test(await page.textContent("#chMsg")));
    await page.fill("#chLink", "www.youtube.com/@hill-example");
    await page.click("#chAdd");
    await page.waitForTimeout(300);
    check(
      "the organizer can add a church for everyone",
      (await names(page)).includes("Hill Church") &&
        family.churches.at(-1).link === "https://www.youtube.com/@hill-example",
    );
    await page.click('[data-remove="a"]');
    await page.waitForTimeout(300);
    check("and take one off", !family.churches.some((c) => c.id === "a") && family.churches.length === 2);
    await ctx.close();
  }
  {
    const { ctx, page } = await visit("org@example.com", { noChurches: true });
    check(
      "before the table exists, the organizer is told what to do",
      /family-churches\.sql/.test(await page.textContent("#sundayPage")),
    );
    await ctx.close();
  }
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
