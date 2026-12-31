// The study buddy can be put anywhere, toolbars included. On the top bar, a phone's bottom buttons
// and the iPad's side menu he sits small where he's dropped, stays there, can be picked up again,
// and the buttons he sits on still work.
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();

// Opens the app on one screen size, with the handful of things each check needs.
async function open(width, height, more = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: true });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({ json: { data: { content: "<p>Text of the chapter. </p>".repeat(80) } } }),
  );
  await ctx.addInitScript((extra) => {
    if (localStorage.getItem("bible-study:v1")) return;
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({
        apiBibleKey: "k",
        nasbBibleId: "x",
        setup: { done: true },
        buddyMet: true,
        newsOff: true,
        ...extra,
      }),
    );
  }, more);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(900);
  const box = (q = ".buddy") =>
    page.$eval(q, (el) => {
      const r = el.getBoundingClientRect();
      return {
        l: r.left,
        r: r.right,
        t: r.top,
        b: r.bottom,
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
      };
    });
  // Drags him by the chest to a spot on the screen.
  const drag = async (x, y) => {
    const b = await box();
    await page.mouse.move(b.x, b.t + (b.b - b.t) * 0.55);
    await page.mouse.down();
    await page.mouse.move(x, y, { steps: 8 });
    await page.mouse.up();
    await page.waitForTimeout(300);
    return box();
  };
  const button = (view) => box(`.tabbar [data-view=${view}]`);
  const inside = (b, bar) =>
    b.l >= bar.l - 1 && b.r <= bar.r + 1 && b.t >= bar.t - 2 && b.b <= bar.b + 2 && b.l >= 0 && b.t >= 0;
  return { ctx, page, errors, box, drag, button, inside };
}

// Taps his feet, over the button named `view`, and says which page is showing after.
async function tapFeet(page, box) {
  const b = await box();
  await page.touchscreen.tap(b.x, b.b - 6);
  await page.waitForTimeout(400);
  return page.evaluate(() => document.body.dataset.view);
}

const phone = async () => {
  const { ctx, page, errors, box, drag, button, inside } = await open(390, 844);
  const notes = await button("notes");
  let b = await drag(notes.x, notes.y);
  check("phone: he sits on the bottom buttons", inside(b, await box(".tabbar")), JSON.stringify(b));
  check("phone: right where he's dropped", Math.abs(b.x - notes.x) < 4, `${b.x} vs ${notes.x}`);
  check("phone: dropping him opens nothing", !(await page.$("dialog[open]")));
  await page.reload();
  await page.waitForTimeout(900);
  const again = await box();
  check("phone: he's still there next time", Math.abs(again.x - b.x) < 3 && Math.abs(again.y - b.y) < 3);
  check("phone: the button under him still works", (await tapFeet(page, box)) === "notes");
  const face = await box(".buddy .buddy-head");
  await page.touchscreen.tap(face.x, face.y);
  await page.waitForTimeout(500);
  check("phone: a tap on his face opens the chat", Boolean(await page.$("dialog[open]")));
  await page.evaluate(() => document.querySelector("dialog[open]")?.close());
  // Turned sideways he's still whole, and still on the buttons.
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(500);
  b = await box();
  check("phone sideways: still on the bottom buttons", inside(b, await box(".tabbar")), JSON.stringify(b));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(500);
  b = await drag(30, 28);
  check("phone: he sits on the top bar", inside(b, await box(".topbar")), JSON.stringify(b));
  b = await drag(200, 420);
  check("phone: picked up again, he goes back on the page at his own size", b.r - b.l > 60 && b.t > 200);
  check("phone: no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
};

const reading = async () => {
  const { ctx, page, errors, box, drag } = await open(390, 844);
  await page.click(".tabbar [data-view=read]");
  await page.waitForTimeout(900);
  await drag(200, 815);
  const seen = () => page.$eval(".buddy", (el) => getComputedStyle(el).opacity);
  check("reading: he's on the bottom buttons", (await seen()) === "1", await seen());
  await page.evaluate(() => document.body.classList.add("bars-away"));
  await page.waitForTimeout(500);
  check("reading: he goes away with the buttons, off the words", (await seen()) === "0", await seen());
  await page.evaluate(() => document.body.classList.remove("bars-away"));
  await page.waitForTimeout(500);
  const b = await box();
  check("reading: and comes back with them", (await seen()) === "1" && b.b <= 844 && b.t >= 770);
  check("reading: no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
};

const tablet = async () => {
  for (const [tag, extra] of [
    ["iPad", {}],
    ["iPad, bigger Buddy", { buddySize: "big" }],
  ]) {
    const { ctx, page, errors, box, drag, button, inside } = await open(820, 1180, extra);
    const notes = await button("notes");
    let b = await drag(notes.x, notes.y);
    check(`${tag}: he sits on the side menu's buttons`, inside(b, await box(".tabbar")), JSON.stringify(b));
    check(`${tag}: right where he's dropped`, Math.abs(b.y - notes.y) < 4, `${b.y} vs ${notes.y}`);
    check(`${tag}: the button under him still works`, (await tapFeet(page, box)) === "notes");
    b = await drag(500, 28);
    check(`${tag}: he sits on the top bar`, inside(b, await box(".topbar")), JSON.stringify(b));
    // Folded or narrowed to a phone, the side menu is gone: he's still whole on the screen.
    await drag(46, 500);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);
    b = await box();
    check(`${tag}: on a narrow screen he's still in reach`, b.l >= 0 && b.r <= 390 && b.t >= 0 && b.b <= 844);
    check(`${tag}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
};

const computer = async () => {
  const { ctx, page, errors, box, drag } = await open(1280, 820);
  await page.click(".tabbar [data-view=read]");
  await page.waitForTimeout(900);
  await drag(1180, 400);
  const b = await box();
  const onTop = await page.evaluate(
    ([x, y]) => Boolean(document.elementFromPoint(x, y)?.closest(".buddy")),
    [b.x, b.y],
  );
  check("computer: put on the book list, he's in front of it and can be picked up", onTop, JSON.stringify(b));
  check("computer: no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
};

await Promise.all([phone(), reading(), tablet(), computer()]);
await browser.close();
site.close();
finish(null);
