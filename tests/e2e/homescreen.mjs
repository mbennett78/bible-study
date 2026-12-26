// Putting the app on the Home Screen: the last step of first-time setup, on a phone or tablet that
// has the app open in a browser. Computers, and the app opened from its icon, never see it.
// Run: node tests/e2e/homescreen.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1";
const ANDROID =
  "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Mobile Safari/537.36";
const phone = { width: 390, height: 844 };

const site = await serve();
const browser = await chromium.launch();
let stopped = null;

// Opens the app as a kind of device, with first-time setup showing.
async function device({ userAgent, viewport, fromIcon = false }) {
  const ctx = await browser.newContext({ userAgent, viewport, deviceScaleFactor: process.env.SHOTS ? 2 : 1 });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Text</p>" } } }));
  if (fromIcon)
    await ctx.addInitScript(() => Object.defineProperty(navigator, "standalone", { value: true }));
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForSelector("#setup[open]");
  return { ctx, page, errors };
}

// Taps Next until the button says Finish, and answers with the last step's words.
async function lastStep(page) {
  for (let i = 0; i < 8 && (await page.textContent("#setupNext")) !== "Finish"; i++) {
    await page.click("#setupNext");
    await page.waitForTimeout(100);
  }
  return page.textContent("#setupBody");
}

const picture = (page, name) =>
  process.env.SHOTS && page.screenshot({ path: `${process.env.SHOTS}/${name}.png` });

try {
  for (const [name, userAgent, viewport, says] of [
    ["iPhone", IPHONE, phone, /Tap Share.*Safari.*Add to Home Screen/s],
    ["small iPhone", IPHONE, { width: 320, height: 568 }, /Tap Share/],
    ["iPad", IPHONE.replace("iPhone;", "iPad;"), { width: 820, height: 1180 }, /Tap Share/],
    ["Android", ANDROID, phone, /Chrome.*Install app/s],
  ]) {
    const { ctx, page, errors } = await device({ userAgent, viewport });
    const words = await lastStep(page);
    check(`${name}: the last step is the Home Screen, with its own steps`, says.test(words));
    check(
      `${name}: nothing runs off the side`,
      await page.$eval("#setup", (d) => d.scrollWidth <= d.clientWidth),
    );
    await picture(page, `setup-${name.replace(" ", "-")}`);
    await page.click("#setupNext");
    await page.waitForTimeout(300);
    check(`${name}: Finish closes setup`, !(await page.$eval("#setup", (d) => d.open)));
    await page.reload();
    await page.waitForTimeout(700);
    check(`${name}: it doesn't come back`, !(await page.$eval("#setup", (d) => d.open)));
    check(
      `${name}: Settings has the same steps`,
      says.test(await page.textContent("#installSteps")) &&
        !(await page.$eval("#installCard", (c) => c.hidden)),
    );
    check(`${name}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }

  for (const [name, options] of [
    ["computer", { viewport: { width: 1280, height: 800 } }],
    ["opened from the icon", { userAgent: IPHONE, viewport: phone, fromIcon: true }],
  ]) {
    const { ctx, page, errors } = await device(options);
    check(`${name}: setup has no Home Screen step`, !/Home Screen/.test(await lastStep(page)));
    check(`${name}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }

  // Help says what to do with a new device.
  const { ctx, page } = await device({ userAgent: IPHONE, viewport: phone });
  await page.click("#setupLater");
  check(
    "the quick guide and the full guide cover a new phone",
    /A new phone or iPad/.test(await page.textContent("#quickGuideList")) &&
      /A new phone, iPad or computer/.test(await page.textContent("#guideList")),
  );
  await ctx.close();
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
