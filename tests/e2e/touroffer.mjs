// After setup, new people are asked once whether they'd like a tour. Later asks one more time, the next
// time the app opens. Yes, No, or a second Later, and it never asks again.
// Run: node tests/e2e/touroffer.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;

const asking = (p) => p.locator("#tourOffer[open]").isVisible();
const tap = (p, sel) => p.click(sel, { timeout: 5000 });
const settle = (p) => p.waitForTimeout(500);

// Opens the app on a new device, or as someone who already has things saved.
async function open(viewport, saved) {
  const ctx = await browser.newContext({ viewport });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Text</p>" } } }));
  if (saved)
    await ctx.addInitScript((d) => {
      if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", JSON.stringify(d));
    }, saved);
  const page = await ctx.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  await page.goto(site.url, { timeout: 30000 });
  await settle(page);
  return page;
}

// Goes through every step of setup to the end.
async function finishSetup(p) {
  for (let i = 0; i < 8 && (await p.textContent("#setupNext")) !== "Finish"; i += 1)
    await tap(p, "#setupNext");
  await tap(p, "#setupNext");
  await settle(p);
}

// Opens the app again, like the next day.
async function reopen(p) {
  await p.reload({ timeout: 30000 });
  await settle(p);
}

try {
  for (const [size, viewport] of [
    ["small phone", { width: 320, height: 568 }],
    ["phone", { width: 390, height: 844 }],
    ["iPad", { width: 774, height: 1032 }],
    ["computer", { width: 1280, height: 800 }],
  ]) {
    const says = (name, ok) => check(`${size}: ${name}`, ok);

    // Later, twice
    let p = await open(viewport, null);
    says("nothing asks during setup", !(await asking(p)));
    await finishSetup(p);
    says("finishing setup asks about a tour", await asking(p));
    says(
      "all three answers are on the screen",
      await p.$$eval(
        "#tourOffer button:not(.dlg-x)",
        (all) =>
          all.length === 3 &&
          all.every((b) => {
            const r = b.getBoundingClientRect();
            return r.top >= 0 && r.bottom <= innerHeight && r.height >= 44;
          }),
      ),
    );
    await tap(p, "[data-tour-later]");
    says("Later puts it away", !(await asking(p)));
    await reopen(p);
    says("it asks once more the next time", await asking(p));
    await tap(p, "[data-tour-later]");
    says(
      "a second Later says where the tour is",
      /Settings, under Help/.test(await p.textContent("#tourOffer")),
    );
    await tap(p, "[data-tour-ok]");
    says("and OK puts it away", !(await asking(p)));
    await reopen(p);
    says("it never asks a third time", !(await asking(p)));
    says("no page errors", !p.errors.length);
    await p.context().close();

    // Yes
    p = await open(viewport, null);
    await finishSetup(p);
    await tap(p, "[data-tour-yes]");
    says("Yes starts the tour", await p.locator(".tour-card").isVisible());
    says(
      "the first stop says where the buttons are",
      (await p.textContent("#tourText")).includes(viewport.width >= 700 ? "down the side" : "at the bottom"),
    );
    for (let i = 0; i < 6; i += 1) await tap(p, "#tourNext");
    says("the tour ends on Home", (await p.getAttribute("body", "data-view")) === "home");
    await reopen(p);
    says("after Yes it never asks again", !(await asking(p)));
    await p.context().close();

    // No, on the first question
    p = await open(viewport, null);
    await finishSetup(p);
    await tap(p, "[data-tour-no]");
    await reopen(p);
    says("after No it never asks again", !(await asking(p)));
    await p.context().close();

    // Closed with ✕ instead of an answer: the same as Later
    p = await open(viewport, null);
    await finishSetup(p);
    await tap(p, "#tourOffer .dlg-x");
    await reopen(p);
    says("closing it with ✕ asks once more", await asking(p));
    await tap(p, "[data-tour-no]");
    await reopen(p);
    says("and No then ends it", !(await asking(p)));
    await p.context().close();
  }

  // Someone who set the app up before this question existed
  const p = await open({ width: 390, height: 844 }, { name: "Mary", setup: { done: true } });
  check("people already set up are never asked", !(await asking(p)));
  await tap(p, "#gearBtn, .tabbar [data-view=settings]").catch(() => {});
  await p.evaluate(() => document.querySelector("[data-s-open]").click());
  await finishSetup(p);
  check("not even after going through setup again", !(await asking(p)));
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
