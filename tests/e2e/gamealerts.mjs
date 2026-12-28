// Alerts about family games: the switch in each state (with a pretend alert service), what the app
// tells the server, and tapping an alert.
// Run: node tests/e2e/gamealerts.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const person = {
  id: "grace",
  email: "grace@example.com",
  password: "olive-tree-7",
  meta: { own_password: true },
};
const shot = (page, name) =>
  process.env.SHOTS ? page.screenshot({ path: `${process.env.SHOTS}/${name}.png` }) : null; // pictures for the family

// Opens the family game's page as Grace, on a device whose alerts are in the given state.
async function open({ permission = "default", answer = "granted", iphone = false } = {}) {
  const fake = fakeSupabase([person]);
  const seed = { setup: { done: true }, newsOff: true, name: "Grace" };
  const { ctx, page } = await signInPage(browser, site.url, fake, {
    seed,
    viewport: { width: 320, height: 760 },
    scale: process.env.SHOTS ? 2 : 1,
  });
  await ctx.addInitScript(
    (o) => {
      let device = null;
      const push = {
        getSubscription: async () => device,
        subscribe: async () =>
          (device = {
            endpoint: "https://web.push.apple.com/grace",
            toJSON: () => ({
              endpoint: "https://web.push.apple.com/grace",
              keys: { p256dh: "p", auth: "a" },
            }),
            unsubscribe: async () => ((device = null), true),
          }),
      };
      const worker = new EventTarget();
      worker.ready = Promise.resolve({ pushManager: push });
      worker.register = async () => ({ addEventListener() {}, update: async () => {} });
      worker.getRegistration = async () => null;
      Object.defineProperty(navigator, "serviceWorker", { value: worker });
      window.PushManager = class {};
      window.Notification = class {
        static permission = o.permission;
        static requestPermission = async () => (window.Notification.permission = o.answer);
      };
      if (o.iphone)
        Object.defineProperty(navigator, "userAgent", { value: "Mozilla/5.0 (iPhone; CPU iPhone OS 26_0)" });
    },
    { permission, answer, iphone },
  );
  await page.goto(site.url);
  await page.waitForTimeout(700);
  await page.fill("#gateEmail", person.email);
  await page.fill("#gatePassword", person.password);
  await page.click("#gateForm button[type=submit]");
  await page.waitForTimeout(1000);
  await page.click(".tabbar [data-open-games]");
  await page.click("dialog.quest [data-group]");
  await page.waitForSelector(".q-alerts");
  return { page, fake };
}
const words = (page) => page.$eval(".q-alerts small", (e) => e.textContent);
const calls = (fake, name) => fake.calls.filter((c) => JSON.stringify(c).includes(name));

let stopped = null;
try {
  const [grace, no, blocked, iphone] = await Promise.all([
    open(),
    open({ answer: "denied" }),
    open({ permission: "denied" }),
    open({ iphone: true }),
  ]);

  const { page, fake } = grace;
  check(
    "alerts are off at first",
    !(await page.isChecked(".q-alerts input")) && !calls(fake, "alerts_on").length,
  );
  await page.click(".q-alerts input");
  await page.waitForFunction(
    () =>
      document.querySelector(".q-alerts input")?.checked &&
      !document.querySelector(".q-alerts input").disabled,
  );
  check("one tap turns them on", (await words(page)) === "This device will tell you.");
  check("the device's address is saved", calls(fake, "alerts_on").length === 1);
  const fits = await page.evaluate(() => {
    const d = document.querySelector("dialog.quest");
    const small = [...d.querySelectorAll("button, .q-alerts label, .q-code")].filter((e) => {
      const b = e.getBoundingClientRect();
      return b.width && (b.height < 43.5 || b.right > innerWidth + 1);
    });
    return { wide: d.scrollWidth > d.clientWidth, small: small.map((e) => e.outerHTML.slice(0, 90)) };
  });
  check(
    "everything fits a small phone and is big enough to tap",
    !fits.wide && !fits.small.length,
    JSON.stringify(fits),
  );
  await shot(page, "alerts-on");
  await page.click(".q-alerts input");
  await page.waitForFunction(() => document.querySelector(".q-alerts small")?.textContent.startsWith("Off"));
  check("and one tap turns them off", calls(fake, "alerts_off").length === 1);

  await no.page.click(".q-alerts input");
  await no.page.waitForFunction(() => !document.querySelector(".q-alerts input"));
  check("saying no to the phone's question is respected", /own settings/.test(await words(no.page)));
  check("alerts blocked on the device: it says where", /own settings/.test(await words(blocked.page)));
  check(
    "iPhone in Safari: it says to use the Home Screen icon",
    /Home Screen/.test(await words(iphone.page)),
  );
  check("and has no switch that wouldn't work", !(await iphone.page.$(".q-alerts input")));
  await shot(iphone.page, "alerts-iphone");

  // Tapping an alert (sw.js): with the app open, then with it closed.
  await page.click("dialog.quest [data-close]");
  await page.evaluate(() =>
    navigator.serviceWorker.dispatchEvent(new MessageEvent("message", { data: { open: "games" } })),
  );
  check("tapping an alert opens the games", await page.isVisible("dialog.quest [data-group]"));
  await page.goto(`${site.url}#games`);
  await page.reload();
  await page.waitForSelector("dialog.quest [data-group]", { timeout: 9000 });
  check("also when the app was closed", !page.url().includes("#"));

  const all = [grace, no, blocked, iphone].flatMap((x) => x.page.errors);
  check("no page errors", !all.length, all.join(" | "));
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
