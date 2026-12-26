// Coordinators ("admin" in the code): the organizer can make someone a coordinator, who then sees a smaller set of Family tools.
// (What Supabase itself allows is checked in tests/unit/familyadmin.test.js.)
// Run: node tests/e2e/admins.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const person = (id, name, app) => ({
  id,
  email: `${name.toLowerCase()}@example.com`,
  password: "olive-tree-7",
  meta: { name, own_password: true },
  app,
});
const people = [person("1", "Ruth", { role: "organizer" }), person("2", "Boaz"), person("3", "Naomi")];
const fake = fakeSupabase(people);
const seed = { setup: { done: true }, tour: true };
const site = await serve();
const browser = await chromium.launch();
let stopped = null;

// Signs someone in and opens Family tools, if they have it.
async function open(email) {
  const { ctx, page } = await signInPage(browser, site.url, fake, { seed, scale: process.env.SHOTS ? 2 : 1 });
  await page.goto(site.url);
  await page.fill("#gateEmail", email);
  await page.fill("#gatePassword", "olive-tree-7");
  await page.click("#gateForm button[type=submit]");
  await page.waitForFunction(() => document.querySelector("#gate").hidden);
  await page.waitForTimeout(1000);
  await page.evaluate(() => {
    document.querySelector(".tour-skip")?.click();
    document.querySelector(".tabbar [data-view=settings]").click();
  });
  await page.waitForTimeout(500);
  await page.getByText("Password, email, passcode").first().click();
  const tools = await page.$eval("#organizerBox", (d) => !d.hidden);
  if (tools) {
    await page.evaluate(() => (document.querySelector("#organizerBox").open = true));
    await page.waitForSelector(".fam-list li");
  }
  return { ctx, page, tools };
}
const row = (page, name) => page.locator(".fam-list li", { hasText: name });
const picture = async (page, name, at) => {
  if (!process.env.SHOTS) return;
  await page.evaluate(() => document.querySelector("#buddy")?.remove());
  await at.scrollIntoViewIfNeeded();
  await at.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${process.env.SHOTS}/${name}.png` });
};

try {
  // The organizer makes Boaz an admin.
  {
    const { ctx, page } = await open("ruth@example.com");
    check(
      "the organizer has no admin button on their own row",
      !(await row(page, "Ruth").locator("[data-fam-admin]").count()),
    );
    await row(page, "Boaz").locator("[data-fam-admin]").click();
    const says = await row(page, "Boaz").locator(".fam-form").textContent();
    check(
      "it says what an admin can and can't do first",
      /They can:.*They can't:.*Bible keys/s.test(says),
      says,
    );
    await picture(page, "admin-make", row(page, "Boaz"));
    check("nothing changes before the second tap", !people[1].app?.role);
    await row(page, "Boaz").locator("[data-go]").click();
    await row(page, "Boaz").locator(".pc-badge").waitFor();
    check(
      "Boaz is a coordinator now",
      (await row(page, "Boaz").locator(".pc-badge").textContent()) === "Coordinator",
    );
    check("no page errors", !page.errors.length, page.errors.join(" | "));
    await ctx.close();
  }

  // What an admin sees.
  {
    const { ctx, page, tools } = await open("boaz@example.com");
    check("an admin sees Family tools", tools);
    const buttons = (name) => row(page, name).locator(".fam-acts button").allTextContents();
    check(
      "they can help an ordinary member, but not remove them or make them an admin",
      (await buttons("Naomi")).join() === "New password,New email",
    );
    check(
      "the organizer's row and their own have no buttons",
      !(await buttons("Ruth")).length && !(await buttons("Boaz")).length,
    );
    await page.evaluate(() => (document.querySelector("#familyCode").open = true));
    await page.waitForTimeout(300);
    check("they can't change the family code", !(await page.$("#codeSave")) && !(await page.$("#codeOff")));
    check(
      "no Bible keys, looks count or cost",
      (await page.$eval("#bibleTextCard", (c) => c.hidden)) &&
        !(await page.$("#familyLooks")) &&
        !(await page.$(".fam-helper")),
    );
    await picture(page, "admin-sees", page.locator("#familyPanel"));
    check("no page errors for an admin", !page.errors.length, page.errors.join(" | "));
    await ctx.close();
  }

  // Everyone else has none of it, and an admin can be stopped.
  {
    const naomi = await open("naomi@example.com");
    check("an ordinary member never sees Family tools", !naomi.tools);
    await naomi.ctx.close();
    const { ctx, page } = await open("ruth@example.com");
    await row(page, "Boaz").locator("[data-fam-admin]").click();
    await row(page, "Boaz").locator("[data-go]").click();
    await page.waitForFunction(() => document.querySelectorAll(".fam-list .pc-badge").length === 1);
    check("the organizer can stop an admin", !people[1].app?.role);
    await ctx.close();
    const boaz = await open("boaz@example.com");
    check("and Family tools is gone for them", !boaz.tools);
    await boaz.ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
