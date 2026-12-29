// After setup, new people are offered the main video, then the kids' video, once. After those, they're asked
// whether they'd like a tour. Later asks one more time, the next time the app opens. Yes, No, or a second
// Later, and it never asks again.
// Run: node tests/e2e/touroffer.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;

const asking = (p) => p.locator("#tourOffer[open] [data-tour-yes]").isVisible();
const offering = (p) => p.locator("#tourOffer[open] [data-video-watch]").isVisible();
const watching = (p) => p.locator(".film-sheet[open] video").isVisible();
const TODAY = "2026-12-29"; // the day Welcome back begins
const SIZES = [
  ["small phone", { width: 320, height: 568 }],
  ["phone", { width: 390, height: 844 }],
  ["phone sideways", { width: 844, height: 390 }],
  ["iPad", { width: 774, height: 1032 }],
  ["computer", { width: 1280, height: 800 }],
];
// Every answer is on the screen and big enough to tap.
const inReach = (p, count) =>
  p.$$eval(
    "#tourOffer button:not(.dlg-x)",
    (all, n) =>
      all.length === n &&
      all.every((b) => {
        const r = b.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= innerHeight && r.height >= 44;
      }),
    count,
  );
// Which video is on offer.
const film = (p) =>
  p.$eval("#tourOffer[open] .offer-film", (i) => /(main|kids)-small/.exec(i.src)[1]).catch(() => null);
// Where the tour is: its title, and whether the spot it points at is in the clear.
const stop = async (p) => {
  await p.waitForTimeout(450);
  return p.evaluate(() => {
    const [ring, card] = [".tour-ring", ".tour-card"].map((s) =>
      document.querySelector(s).getBoundingClientRect(),
    );
    return {
      title: document.querySelector("#tourTitle").textContent,
      points: !document.querySelector(".tour").classList.contains("no-spot"),
      fits: card.top >= 0 && card.bottom <= innerHeight,
      clear: ring.top >= 0 && (ring.bottom <= card.top + 1 || ring.top >= card.bottom - 1),
    };
  });
};
const tap = (p, sel) => p.click(sel, { timeout: 5000 });
const settle = (p) => p.waitForTimeout(500);

// Opens the app on a new device, or as someone who already has things saved.
async function open(viewport, saved, today = "2026-11-30") {
  const ctx = await browser.newContext({ viewport });
  await ctx.addInitScript((day) => (window.__today = `${day}T12:00:00`), today);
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
  for (const [size, viewport] of SIZES) {
    const says = (name, ok) => check(`${size}: ${name}`, ok);

    // Later, twice
    let p = await open(viewport, null);
    says("nothing asks during setup", !(await asking(p)) && !(await offering(p)));
    await finishSetup(p);
    says("finishing setup offers the main video first", (await offering(p)) && !(await asking(p)));
    says("Watch, Skip and Skip all are on the screen", (await film(p)) === "main" && (await inReach(p, 3)));
    await tap(p, "[data-video-skip]");
    says("Skip goes on to the kids' video", (await film(p)) === "kids" && !(await asking(p)));
    says("Watch and Skip are on the screen again", await inReach(p, 2));
    await tap(p, "[data-video-skip]");
    says("a second Skip goes on to the tour question", (await asking(p)) && !(await watching(p)));
    says("all three answers are on the screen", await inReach(p, 3));
    await tap(p, "[data-tour-later]");
    says("Later puts it away", !(await asking(p)));
    await reopen(p);
    says("it asks once more the next time, without the video", (await asking(p)) && !(await offering(p)));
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
    await tap(p, "[data-video-watch]");
    says("Watch plays the video", await watching(p));
    says("the main video comes first", /main\.mp4/.test(await p.getAttribute(".film-sheet video", "src")));
    says("nothing else is in the way of it", !(await p.locator("#tourOffer[open]").count()));
    await tap(p, ".film-sheet .ws-close");
    await settle(p);
    says("✕ on it goes on to the kids' video", (await film(p)) === "kids" && !(await watching(p)));
    await tap(p, "[data-video-watch]");
    says("which plays too", /kids\.mp4/.test(await p.getAttribute(".film-sheet video", "src")));
    says("with no second button for the other one", !(await p.locator("[data-film-other]").count()));
    await tap(p, "[data-film-done]");
    await settle(p);
    says("Done goes on to the tour question", (await asking(p)) && !(await watching(p)));
    await tap(p, "[data-tour-yes]");
    says("Yes starts the tour", await p.locator(".tour-card").isVisible());
    says(
      "the first stop says where the buttons are",
      (await p.textContent("#tourText")).includes(
        viewport.width >= 700 && viewport.height >= 500 ? "down the side" : "at the bottom",
      ),
    );
    const stops = [];
    for (let i = 0; i < 6; i += 1) {
      stops.push(await stop(p));
      await tap(p, "#tourNext");
    }
    says(
      "every stop points at something and its card is on the screen",
      stops.every((s) => s.points && s.fits),
    );
    says(
      "just reading, then a study path, come right after the start",
      /read your Bible/.test(stops[1].title) && /study path/.test(stops[2].title),
    );
    says(
      "Read the Bible and the Create lessons switch aren't hidden by the card",
      [1, 4].every((i) => stops[i].clear),
    );
    says(
      "the tour doesn't change the buttons",
      !(await p.locator('.tabbar [data-view="teaching"]').isVisible()),
    );
    says("the tour ends on Home", (await p.getAttribute("body", "data-view")) === "home");
    await reopen(p);
    says("after Yes it never asks again", !(await asking(p)));
    await p.context().close();

    // No, on the first question
    p = await open(viewport, null);
    await finishSetup(p);
    await tap(p, "[data-video-skip]");
    await tap(p, "[data-video-skip]");
    await tap(p, "[data-tour-no]");
    await reopen(p);
    says("after No it never asks again", !(await asking(p)));
    await p.context().close();

    // Straight in
    p = await open(viewport, null);
    await finishSetup(p);
    await tap(p, "[data-skip-all]");
    await settle(p);
    says("Skip all and start leaves nothing in the way", !(await p.locator("dialog[open]").count()));
    await reopen(p);
    says("and nothing is asked again", !(await asking(p)) && !(await offering(p)));
    await p.context().close();

    // Closed with ✕ instead of an answer: the same as Later
    p = await open(viewport, null);
    await finishSetup(p);
    await tap(p, "#tourOffer .dlg-x");
    await settle(p);
    says("closing the first offer with ✕ goes on to the kids' video", (await film(p)) === "kids");
    await tap(p, "#tourOffer .dlg-x");
    await settle(p);
    says("closing that one goes on to the tour question", await asking(p));
    await tap(p, "#tourOffer .dlg-x");
    await reopen(p);
    says("closing it with ✕ asks once more", await asking(p));
    await tap(p, "[data-tour-no]");
    await reopen(p);
    says("and No then ends it", !(await asking(p)));
    await p.context().close();
  }

  // The For kids look is offered both too, and Escape works like ✕
  let p = await open({ width: 390, height: 844 }, { name: "Mary", style: "animated", lookPicked: true });
  if (!(await p.locator("#setup[open]").count())) await p.click("#homeSetupGo");
  await finishSetup(p);
  check("For kids look: the main video first", (await film(p)) === "main");
  await tap(p, "[data-video-watch]");
  await p.keyboard.press("Escape");
  await settle(p);
  check("For kids look: Escape goes on to the kids' video", (await film(p)) === "kids");
  await p.keyboard.press("Escape");
  await settle(p);
  check("For kids look: and then to the tour question", await asking(p));
  await p.context().close();

  // The video won't load: closing it still goes on
  p = await open({ width: 390, height: 844 }, null);
  await p.context().route("**/*.mp4", (r) => r.abort());
  await finishSetup(p);
  await tap(p, "[data-video-watch]");
  await settle(p);
  check("no video: it says so", await p.isVisible("#filmTrouble"));
  await tap(p, "[data-film-done]");
  await settle(p);
  check("no video: and goes on to the next one", (await film(p)) === "kids");
  await p.context().close();

  // No internet at all: straight to the tour question
  p = await open({ width: 390, height: 844 }, null);
  await p.context().setOffline(true);
  await finishSetup(p);
  check("no internet: only the tour question", (await asking(p)) && !(await offering(p)));
  await p.context().close();

  // The app was put away while a video was on offer
  p = await open({ width: 390, height: 844 }, null);
  await finishSetup(p);
  await reopen(p);
  check(
    "closed in the middle: the tour question comes next, not the video",
    (await asking(p)) && !(await offering(p)),
  );
  await tap(p, "[data-tour-later]");
  await reopen(p);
  check("closed in the middle: and Later still asks once more", await asking(p));
  await p.context().close();

  // Someone who set the app up before this question existed
  p = await open({ width: 390, height: 844 }, { name: "Mary", setup: { done: true } });
  check("people already set up are never asked", !(await asking(p)) && !(await offering(p)));
  await tap(p, "#gearBtn, .tabbar [data-view=settings]").catch(() => {});
  await p.evaluate(() => document.querySelector("[data-s-open]").click());
  await finishSetup(p);
  check("not even after going through setup again", !(await asking(p)) && !(await offering(p)));
  await p.context().close();

  // Welcome back, once, for people who were here before
  const before = { name: "Mary", setup: { done: true, shown: true } };
  const greeting = (p) => p.locator("#tourOffer[open] [data-back-watch]").isVisible();
  for (const [size, viewport] of SIZES) {
    const says = (name, ok) => check(`${size}, welcome back: ${name}`, ok);
    p = await open(viewport, before, TODAY);
    says("shows on opening", (await greeting(p)) && /Welcome back/.test(await p.textContent("#tourOffer")));
    says("all three answers are on the screen", await inReach(p, 3));
    await tap(p, "[data-back-no]");
    says("No puts it away", !(await p.locator("dialog[open]").count()));
    await reopen(p);
    says("and it never comes back", !(await greeting(p)) && !(await asking(p)));
    await p.context().close();

    p = await open(viewport, before, TODAY);
    await tap(p, "[data-back-watch]");
    says("the demo plays, with the kids' one a tap away", await watching(p));
    await tap(p, "[data-film-other]");
    await tap(p, ".film-sheet .ws-close");
    await settle(p);
    says(
      "closing it leaves them on Home, with nothing else asked",
      !(await p.locator("dialog[open]").count()),
    );
    await reopen(p);
    says("watching ends it too", !(await greeting(p)) && !(await asking(p)));
    await p.context().close();

    p = await open(viewport, before, TODAY);
    await tap(p, "[data-back-tour]");
    says("the tour starts", await p.locator(".tour-card").isVisible());
    await tap(p, "#tourSkip");
    says("and ends back on Home", (await p.getAttribute("body", "data-view")) === "home");
    await reopen(p);
    says("the tour ends it too", !(await greeting(p)) && !(await asking(p)));
    await p.context().close();

    p = await open(viewport, before, TODAY);
    await tap(p, "#tourOffer .dlg-x");
    await reopen(p);
    says("so does ✕", !(await greeting(p)));
    says("no page errors", !p.errors.length);
    await p.context().close();
  }

  // Nobody gets both
  p = await open({ width: 390, height: 844 }, null, TODAY);
  await finishSetup(p);
  await tap(p, "[data-skip-all]");
  await reopen(p);
  check("someone new never gets Welcome back", !(await greeting(p)));
  await p.context().close();
  p = await open({ width: 390, height: 844 }, null, TODAY);
  await tap(p, "#setupLater");
  await reopen(p);
  check("nor someone new who left setup for later", !(await greeting(p)));
  await p.context().close();
  p = await open({ width: 390, height: 844 }, { name: "Mary", setup: { done: true, tour: "later" } }, TODAY);
  check(
    "someone who chose Later is asked about the tour, and only that",
    (await asking(p)) && !(await greeting(p)),
  );
  await p.context().close();

  // Signed in on two devices: an answer on one is enough
  {
    const people = [
      { id: "ann", email: "ann@example.com", password: "grace-2026", meta: { own_password: true } },
    ];
    const fake = fakeSupabase(people, { ready: true });
    fake.backups.ann = { data: { ...before, read: { "JHN.1": "2026-12-01T00:00:00Z" } } };
    const device = async () => {
      const { ctx, page } = await signInPage(browser, site.url, fake, {
        viewport: { width: 390, height: 844 },
      });
      await ctx.addInitScript((day) => (window.__today = `${day}T12:00:00`), TODAY);
      await page.goto(site.url);
      await settle(page);
      await page.fill("#gateEmail", "ann@example.com");
      await page.fill("#gatePassword", "grace-2026");
      await page.click("#gateForm button[type=submit]");
      await page.waitForTimeout(1500);
      return page;
    };
    const phone = await device();
    check("signing in: Welcome back shows once their things are here", await greeting(phone));
    const tablet = await device();
    check("signing in: on the other device too, until it's answered", await greeting(tablet));
    await tap(phone, "[data-back-no]");
    await phone.waitForTimeout(9000); // saved to the account a few seconds after
    await tablet.reload();
    await tablet.waitForTimeout(1500);
    check("signing in: answered on the phone, it's gone from the tablet", !(await greeting(tablet)));
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
