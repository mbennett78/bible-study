// A look someone picks always wins. Nativity is only where a brand-new
// person starts during Christmas week, until they pick.
// Run: node tests/e2e/looks.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const NOW = "2026-12-25T13:00:00",
  AFTER = "2027-01-02T09:00:00";
const look = (page) => page.evaluate(() => document.documentElement.dataset.style);
// The colors, and the pictures at the top of every page, must be the same look.
const headers = (page) =>
  page.evaluate(async () => {
    const { headerScene } = await import("./js/art/art.js");
    const kind = (html) => {
      const d = document.createElement("div");
      d.innerHTML = html;
      const s = d.querySelector(".scene");
      s.classList.remove("resting"); // off the screen for now; not part of which look it is
      return `${s.getAttribute("class")} ${s.getAttribute("aria-label")}`;
    };
    const want = kind(headerScene(document.documentElement.dataset.style)),
      wrong = [];
    for (const [tab, view] of [
      ["home", "home"],
      ["path", "path"],
      ["settings", "settings"],
      ["home", "home"],
    ]) {
      document.querySelector(`.tabbar [data-view=${tab}]`).click();
      await new Promise((r) => setTimeout(r, 60));
      const el = document.querySelector(`#view-${view} .scene:not(.look-preview .scene)`);
      if (el && kind(el.outerHTML) !== want) wrong.push(`${view}: ${kind(el.outerHTML)}, not ${want}`);
    }
    return wrong;
  });
const people = () => [
  { id: "ann", email: "ann@example.com", password: "grace-2026", meta: { name: "Ann", own_password: true } },
];
const old = {
  setup: { done: true, shown: true },
  buddyMet: true,
  name: "Ann",
  owner: "ann",
  read: { "JHN.3": "2026-12-01T12:00:00.000Z" },
  visits: { "JHN.3": { count: 1, last: "2026-12-01T12:00:00.000Z", dates: [] } },
};
const signIn = async (page) => {
  await page.fill("#gateEmail", "ann@example.com");
  await page.fill("#gatePassword", "grace-2026");
  await page.click("#gateForm button[type=submit]");
  await page.waitForTimeout(1200);
};
async function device(fake, seed, today = NOW) {
  const { ctx, page } = await signInPage(browser, site.url, fake, { seed });
  await ctx.addInitScript((t) => {
    window.__today = localStorage.getItem("test-today") || t;
  }, today);
  await page.goto(site.url);
  await page.waitForTimeout(700);
  await signIn(page);
  return { ctx, page };
}
const reopen = async (page, today) => {
  if (today) await page.evaluate((t) => localStorage.setItem("test-today", t), today);
  await page.reload();
  await page.waitForTimeout(1000);
};
const settings = (page) =>
  page.evaluate(() => {
    document.querySelector("[data-view=settings], #settingsBtn").click();
    for (let d = document.querySelector("#lookSelect"); d; d = d.parentElement?.closest("details"))
      d.open = true;
  });
const pick = async (page, v) => {
  await settings(page);
  await page.selectOption("#lookSelect", v);
  await page.waitForTimeout(200);
};
const backUp = (page) =>
  page.evaluate(async () => {
    Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));
    delete document.visibilityState;
    await new Promise((r) => setTimeout(r, 700));
  });
const comeBack = (page) =>
  page.evaluate(async () => {
    document.dispatchEvent(new Event("visibilitychange"));
    await new Promise((r) => setTimeout(r, 900));
  });

const runs = {
  async "new person, picks in setup"() {
    const fake = fakeSupabase(people(), { ready: true });
    const { ctx, page } = await device(fake);
    check("a brand-new person starts on Nativity", (await look(page)) === "nativity");
    await page.click(".mx-go");
    for (let i = 0; i < 8 && !(await page.$("#setupLook")); i++) {
      await page.click("#setupNext");
      await page.waitForTimeout(150);
    }
    const AZ =
      "Animated: Crosses, Animated: Fish Basket, Animated: Fishing Boat, Animated: For kids, Classic: Chapel, Classic: Lighthouse, Classic: Rose Courtyard, Classic: Woodland Trail, Portrait: Country Farms, Portrait: Crosses, Portrait: Holy Land, Portrait: Mountain Lake, Portrait: Mountains, Portrait: Peacocks, Portrait: Purple Flowers, Seasonal Changes, Easter, Thanksgiving, Nativity, Christmas";
    const names = (sel) =>
      page.$$eval(sel, (o) =>
        o
          .filter((x) => x.dataset.look || x.value)
          .map((x) => x.textContent)
          .join(", "),
      );
    check(
      "setup shows every look as a button, A to Z, then the seasonal ones in the order they come",
      (await names("#setupLook [data-look]")) === AZ,
      await names("#setupLook [data-look]"),
    );
    const words = await page.$eval("#setup", (d) => d.innerText);
    check(
      "the setup words read right, with the new name for the January look",
      /changes to Animated: Crosses\./.test(words) && !/\$\{|undefined/.test(words),
    );
    for (const g of ["Seasonal", "Portrait", "Animated"]) {
      await page.click(`[data-look-jump=${g}]`);
      await page.waitForTimeout(700);
      check(
        `tapping ${g} shows that group`,
        await page.$eval(`[data-group=${g}] + .look-tiles [data-look]`, (b) => {
          const r = b.getBoundingClientRect(),
            n = document.querySelector("#setup .setup-nav").getBoundingClientRect();
          return r.top > 0 && r.bottom <= n.top;
        }),
      );
    }
    const tops = await page.$$eval("#setupLook [data-look]", (b) =>
      b.map((x) => x.getBoundingClientRect().top),
    );
    check(
      "in one column, so the order reads straight down",
      tops.every((t, i) => !i || t > tops[i - 1]),
    );
    check(
      "Settings and invites list them in the same order",
      (await names("#lookSelect option")) === AZ && (await names("#shareLook option")) === AZ,
    );
    for (const width of [320, 390, 820]) {
      await page.setViewportSize({ width, height: width === 320 ? 568 : 844 });
      const bad = await page.$$eval("#setupLook [data-look]", (b) =>
        b.filter((x) => x.scrollWidth > x.clientWidth || !x.offsetHeight).map((x) => x.textContent),
      );
      const next = await page.$eval("#setupNext", (n) => {
        const r = n.getBoundingClientRect();
        return r.top > 0 && r.bottom <= innerHeight;
      });
      check(
        `at ${width} wide, look names fit their buttons and Next is on the screen`,
        !bad.length && next,
        bad.join(),
      );
    }
    await page.click("#setupLook [data-look=chapel]");
    await page.waitForTimeout(150);
    for (let i = 0; i < 8 && (await page.$eval("#setup", (d) => d.open)); i++) {
      await page.click("#setupNext");
      await page.waitForTimeout(150);
    }
    check("a pick in setup shows right away", (await look(page)) === "chapel");
    await page.click("[data-video-skip]"); // the video and the tour, each offered once
    await page.click("[data-tour-no]");
    await reopen(page);
    check("and after closing and opening", (await look(page)) === "chapel");
    await pick(page, "classic");
    await reopen(page);
    check("so does picking Classic 1 in Settings", (await look(page)) === "classic");
    await pick(page, "easter");
    await backUp(page);
    await page.click("#acctBtn");
    await page.waitForTimeout(200);
    await page.click("#acctOut");
    await page.waitForTimeout(1200);
    await signIn(page);
    check("signing out and in keeps it", (await look(page)) === "easter");
    await reopen(page, AFTER);
    check("January keeps it", (await look(page)) === "easter");
    await ctx.close();
  },
  async "new person, never picks"() {
    const { ctx, page } = await device(fakeSupabase(people(), { ready: true }));
    await page.click(".mx-go");
    await page.click("#setupLater");
    await reopen(page);
    check("a new person who hasn't picked stays on Nativity this week", (await look(page)) === "nativity");
    await reopen(page, AFTER);
    check("then goes to Classic 1", (await look(page)) === "classic");
    await ctx.close();
  },
  async "two devices"() {
    const fake = fakeSupabase(people(), { ready: true });
    const phone = await device(fake);
    await phone.page.click(".mx-go");
    await phone.page.click("#setupLater");
    await phone.page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
    await phone.page.waitForTimeout(500);
    await backUp(phone.page);
    const ipad = await device(fake);
    await pick(ipad.page, "lighthouse");
    await backUp(ipad.page);
    await comeBack(phone.page);
    check(
      "a pick on one device reaches the other, which hadn't picked",
      (await look(phone.page)) === "lighthouse",
      await look(phone.page),
    );
    await backUp(phone.page);
    check(
      "a device without a pick doesn't erase it from the account",
      fake.backups.ann.data.style === "lighthouse" && fake.backups.ann.data.lookPicked === true,
      `${fake.backups.ann.data.style} ${fake.backups.ann.data.lookPicked}`,
    );
    const third = await device(fake);
    check(
      "a new device opens in the picked look",
      (await look(third.page)) === "lighthouse",
      await look(third.page),
    );
    // The last look chosen, on any device, wins everywhere, even over an earlier pick of Nativity.
    await pick(phone.page, "nativity");
    await backUp(phone.page);
    await pick(ipad.page, "chapel");
    await backUp(ipad.page);
    await reopen(phone.page);
    check(
      "the last look chosen replaces an earlier pick on the other device",
      (await look(phone.page)) === "chapel",
      await look(phone.page),
    );
    await phone.page.click("#acctBtn");
    await phone.page.waitForTimeout(200);
    await phone.page.click("#acctOut");
    await phone.page.waitForTimeout(1500);
    await signIn(phone.page);
    check(
      "it holds after signing out and in, and in the account",
      (await look(phone.page)) === "chapel" && fake.backups.ann.data.style === "chapel",
      `${await look(phone.page)} ${fake.backups.ann.data.style}`,
    );
    await reopen(phone.page, AFTER);
    check("and in January", (await look(phone.page)) === "chapel", await look(phone.page));
    for (const d of [phone, ipad, third]) await d.ctx.close();
  },
  async "accounts from before"() {
    const fake = fakeSupabase(people(), { ready: true });
    let { ctx, page } = await device(fake, { ...old, style: "classic" });
    check(
      "someone who was on Classic 1 before Christmas is on Classic 1",
      (await look(page)) === "classic",
      await look(page),
    );
    await backUp(page);
    await ctx.close();
    ({ ctx, page } = await device(fake));
    check("also on a new device", (await look(page)) === "classic", await look(page));
    await pick(page, "nativity");
    await reopen(page);
    check("they can pick Nativity", (await look(page)) === "nativity");
    await reopen(page, AFTER);
    check("and it stays in January", (await look(page)) === "nativity");
    await ctx.close();
    ({ ctx, page } = await device(fakeSupabase(people(), { ready: true }), { ...old, style: "golden" }));
    check("someone on another look keeps it", (await look(page)) === "golden");
    await reopen(page);
    check("after reopening too", (await look(page)) === "golden");
    await ctx.close();
  },
  async "every look's header"() {
    const { ctx, page } = await device(fakeSupabase(people(), { ready: true }));
    await page.click(".mx-go");
    await page.click("#setupLater");
    await settings(page);
    const wrong = [];
    for (const v of await page.$$eval("#lookSelect option", (o) => o.map((x) => x.value))) {
      await pick(page, v);
      wrong.push(...(await headers(page)).map((w) => `${v}, ${w}`));
    }
    check(
      "in every look, the picture at the top of every page is that look's own",
      wrong.length === 0,
      wrong.join("; "),
    );
    await ctx.close();
  },
  async "shared tablet"() {
    const fake = fakeSupabase([...people(), { id: "bo", email: "bo@example.com", password: "x", meta: {} }], {
      ready: true,
    });
    const { ctx, page } = await device(fake, { ...old, owner: "bo", style: "lighthouse", lookPicked: true });
    const top = await page.evaluate(() =>
      [...document.querySelectorAll("#homeView .scene")].map((x) => x.getAttribute("class")).join(),
    );
    check(
      "the picture on Home matches the colors as soon as they sign in",
      top.includes("nat-scene") === ((await look(page)) === "nativity"),
      `${await look(page)} with ${top}`,
    );
    check(
      "a new person on someone else's tablet starts on Nativity, not the other person's look",
      (await look(page)) === "nativity",
      await look(page),
    );
    // Signing out: the page wears the last look somebody chose here, not the starting one.
    await page.evaluate(() => {
      window.before = true;
      document.querySelector("#acctBtn").onclick();
      document.querySelector("#acctOut").click();
    });
    await page.waitForFunction(() => !window.before && document.querySelector("#gate")?.hidden === false);
    const gate = await page.$eval("#gateArt .scene", (x) => x.getAttribute("class"));
    check(
      "the sign-in page keeps the last look someone chose on this device",
      (await look(page)) === "lighthouse" && gate.includes("landscape-scene"),
      `${await look(page)} with ${gate}`,
    );
    await signIn(page);
    check(
      "signing in again brings back their own look",
      (await look(page)) === "nativity" && (await headers(page)).length === 0,
      await look(page),
    );
    await ctx.close();
  },
};
let stopped = null;
await Promise.all(
  Object.entries(runs).map(([name, run]) =>
    run().catch((e) => {
      stopped = new Error(`${name}: ${e.message}`);
    }),
  ),
);
await browser.close();
site.close();
finish(stopped);
