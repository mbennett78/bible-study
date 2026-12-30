// The opening screen never hangs without a word: if the app can't start, it says so and offers
// "Try again". When the app opens as it should, nobody sees that message.
// Run: node tests/e2e/opening.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();

// Opens the app on a phone. `file` gets the answer in `answer`, if one is given.
async function open(file, answer) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
  if (file) await ctx.route(file, answer);
  const page = await ctx.newPage();
  await page.goto(site.url, { waitUntil: "commit" });
  return page;
}
const box = "#stuck";

try {
  // A file this phone can't read, as on an iPhone with old software
  let page = await open(/screens\/study-sheet\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "const broken = ;" }),
  );
  await page.waitForSelector(box, { timeout: 12000 });
  check("a file the phone can't read: the message comes up", await page.isVisible(`${box} button`));
  check("it says how to update an older phone", /Software Update/.test(await page.innerText(box)));
  await page.context().unroute(/screens\/study-sheet\.js/);
  await page.click(`${box} button`);
  await page.waitForSelector("#gate:not([hidden])");
  check("Try again opens the app", (await page.$(box)) === null);
  await page.waitForTimeout(5500);
  check("no message once the sign-in page is up", (await page.$(box)) === null);

  // A file that never arrives
  page = await open(/screens\/study-sheet\.js/, (r) => r.abort());
  await page.waitForSelector(box, { timeout: 12000 });
  check("a file that can't be fetched: the message comes up", await page.isVisible(`${box} button`));
} catch (e) {
  finish(e);
}
await browser.close();
site.close();
finish();
