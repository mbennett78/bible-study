// What someone new sees the first time they read: Bible only, with Study Bible one tap away.
// Nobody who already uses the app is changed, and the For kids look still opens with its pictures.
// Run: node tests/e2e/firstread.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  // Opens the app with what's saved on the device (null: nothing), and the pretend Bible text.
  const open = async (viewport, saved) => {
    const ctx = await browser.newContext({ viewport });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) =>
      r.fulfill({ json: { data: { content: '<p><span class="v" data-number="1">1</span>Words.</p>' } } }),
    );
    await ctx.addInitScript(
      (s) => {
        window.__today = "2027-01-04T09:00:00";
        if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", s);
      },
      JSON.stringify({ apiBibleKey: "k", nasbBibleId: "x", buddyMet: true, ...saved }),
    );
    const page = await ctx.newPage();
    page.errors = [];
    page.on("pageerror", (e) => page.errors.push(e.message));
    await page.goto(site.url);
    await page.waitForTimeout(700);
    return page;
  };
  const tap = async (p, target) => {
    await p.click(target);
    await p.waitForTimeout(350);
  };
  const finishSetup = async (p) => {
    if (!(await p.$eval("#setup", (d) => d.open)))
      await p.evaluate(() => document.querySelector("[data-s-open], #setupCard button")?.click());
    for (let i = 0; i < 8 && (await p.$eval("#setup", (d) => d.open)); i += 1) await tap(p, "#setupNext");
  };
  // Puts away whatever is offered after setup.
  const closeOffers = async (p) => {
    for (let i = 0; i < 5 && (await p.$("dialog[open]")); i += 1) {
      await p.evaluate(() => document.querySelector("dialog[open]").close());
      await p.waitForTimeout(300);
    }
  };
  const lit = (p) =>
    p.$eval('[data-readmode][aria-pressed="true"]', (b) => b.dataset.readmode).catch(() => "none");
  const tools = (p) => p.isVisible(".study-tools");

  for (const [device, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["iPad", { width: 820, height: 1180 }],
  ]) {
    const says = (what, ok, more) => check(`${device}: ${what}`, ok, more);
    const p = await open(viewport, {});
    await finishSetup(p);
    await closeOffers(p);
    await tap(p, ".tabbar [data-view=read]");
    says("someone new starts on Bible only", (await lit(p)) === "plain" && !(await tools(p)), await lit(p));

    // The tour shows Study Bible, then puts Bible only back.
    await p.evaluate(() => document.querySelector("[data-tour]").click());
    await p.waitForTimeout(400);
    for (let i = 0; i < 3; i += 1) await tap(p, "#tourNext");
    says(
      "the tour points at Reference & Resources",
      /Reference/.test(await p.textContent(".tour-card")) &&
        !(await p.$eval(".tour-ring", (r) => r.parentElement.classList.contains("no-spot"))),
    );
    await tap(p, "#tourSkip");
    await tap(p, ".tabbar [data-view=read]");
    says("after the tour it's Bible only again", (await lit(p)) === "plain" && !(await tools(p)));

    await tap(p, '[data-readmode="study"]');
    says("Study Bible is one tap away", (await tools(p)) && (await lit(p)) === "study");
    await p.reload();
    await p.waitForTimeout(700);
    await closeOffers(p);
    await tap(p, ".tabbar [data-view=read]");
    says("and it stays the way they chose", (await lit(p)) === "study");
    says("no page errors", !p.errors.length, p.errors.join(" | "));
    await p.context().close();
  }

  // On a computer, a shortcut to the study helps slides them over the words, and ✕ puts them away.
  {
    const p = await open(
      { width: 1366, height: 900 },
      { setup: { done: true }, welcomedBack: true, readMode: "plain", style: "chapel", lookPicked: true },
    );
    await p.evaluate(async () => {
      const { openPlace } = await import("./js/screens/app-places.js");
      openPlace({ go: "ref:where" });
    });
    await p.waitForTimeout(700);
    check("in Bible only, Find still opens the maps", await p.isVisible("#refPanel"));
    await tap(p, "#refClose");
    check("and they close again", !(await p.isVisible("#refPanel")) && (await lit(p)) === "plain");
    await p.context().close();
  }

  // A new person who picks For kids gets the pictures, and Bible only there is still theirs to choose.
  let p = await open({ width: 390, height: 844 }, {});
  await finishSetup(p);
  await closeOffers(p);
  await p.evaluate(async () => {
    const { store } = await import("./js/core/store.js");
    const { applyAppearance } = await import("./js/screens/appearance.js");
    store.set("style", "animated");
    store.set("lookPicked", true);
    applyAppearance();
    document.dispatchEvent(new Event("look-changed"));
  });
  await tap(p, ".tabbar [data-view=read]");
  check("For kids opens on the Animated Bible", (await lit(p)) === "study", await lit(p));
  await tap(p, '[data-readmode="plain"]');
  check("and Bible only can be chosen there", (await lit(p)) === "plain", await lit(p));
  await p.context().close();

  // People already using it: nothing changes, even if they skipped setup before and finish it now.
  p = await open(
    { width: 390, height: 844 },
    { setup: { skipped: true }, visits: { "JHN.3": { count: 1, last: "2026-12-20T10:00:00Z", dates: [] } } },
  );
  await finishSetup(p);
  await closeOffers(p);
  await tap(p, ".tabbar [data-view=read]");
  check("someone who has read before keeps Study Bible", (await lit(p)) === "study", await lit(p));
  await p.context().close();
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
