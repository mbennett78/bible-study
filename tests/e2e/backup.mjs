// The account backup is never written over by a device that couldn't read it, choices come back when
// it arrives late, two open tabs keep each other's writing, and an update keeps what was opened.
// Run: node tests/e2e/backup.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage, SUPA } from "./harness.mjs";

const at = "2026-01-01T00:00:00Z";
const saved = () => ({
  dataVersion: 2,
  name: "Ann",
  setup: { done: true },
  tourSeen: true,
  buddyMet: true,
  read: { "GEN.1": at },
  entries: { e1: { kind: "day", text: "dear diary", created: at, updated: at } },
});
const isBackup = (u) => u.href.startsWith(`${SUPA}/rest/v1/user_backups`);
const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*" };

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const fake = fakeSupabase([
    { id: "ann", email: "ann@x.com", password: "secret99", meta: { own_password: true } },
  ]);
  fake.backups.ann = { user_id: "ann", data: saved() };
  const { ctx, page } = await signInPage(browser, site.url, fake);
  let broken = true;
  await ctx.route(isBackup, (r) =>
    broken && r.request().method() === "GET"
      ? r.fulfill({ status: 500, headers: cors, json: { message: "down" } })
      : r.fallback(),
  );
  await page.goto(site.url);
  await page.waitForSelector("#gateEmail", { state: "visible" });
  await page.fill("#gateEmail", "ann@x.com");
  await page.fill("#gatePassword", "secret99");
  await page.click("#gateForm button[type=submit]");
  await page.waitForFunction(
    () => !document.querySelector("#view-home").hidden && document.querySelector("#gate").hidden,
  );
  await page.waitForTimeout(3000);
  check(
    "a backup that can't be read is left alone",
    fake.backups.ann.data.name === "Ann" && Boolean(fake.backups.ann.data.entries.e1),
    JSON.stringify(fake.backups.ann.data).slice(0, 160),
  );
  broken = false;
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await page.waitForTimeout(2500);
  const here = await page.evaluate(() => JSON.parse(localStorage["bible-study:v1"]));
  check(
    "once it can be read, everything is here",
    here.name === "Ann" && Boolean(here.entries.e1),
    here.name,
  );
  check(
    "and the account still has it",
    fake.backups.ann.data.name === "Ann" && Boolean(fake.backups.ann.data.entries.e1),
  );
  await ctx.close();

  const plain = await browser.newContext();
  await plain.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await plain.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Words.</p>" } } }));
  const one = await plain.newPage(),
    two = await plain.newPage();
  await one.goto(site.url);
  await two.goto(site.url);
  await two.waitForTimeout(1500);
  const useStore = (p, fn) => p.evaluate(`import("/js/core/store.js").then(({ store }) => (${fn})(store))`);
  await useStore(one, `(s) => s.saveEntry("e9", { kind: "day", text: "hello" })`);
  await two.waitForTimeout(300);
  await useStore(two, `(s) => s.set("textSize", 22)`);
  const both = await one.evaluate(() => JSON.parse(localStorage["bible-study:v1"]));
  check("two open tabs keep each other's writing", Boolean(both.entries.e9) && both.textSize === 22);

  // An update: the older release's cache goes, but study data opened before stays for offline use.
  const fresh = await browser.newContext();
  const visit = await fresh.newPage();
  await visit.goto(`${site.url}icons/icon-180.png`); // a page of the site that doesn't start the app
  const kept = await visit.evaluate(async () => {
    const old = await caches.open("bible-study-shell-v1");
    await old.put("/data/xref/GEN.1.json", new Response("{}"));
    await old.put("/js/old.js", new Response("old"));
    await navigator.serviceWorker.register("/sw.js");
    for (let i = 0; i < 100 && (await caches.has("bible-study-shell-v1")); i++)
      await new Promise((r) => setTimeout(r, 100));
    return {
      old: await caches.has("bible-study-shell-v1"),
      data: Boolean(await caches.match("/data/xref/GEN.1.json")),
      code: Boolean(await caches.match("/js/old.js")),
    };
  });
  check(
    "an update keeps study data opened before, and drops old code",
    !kept.old && kept.data && !kept.code,
    JSON.stringify(kept),
  );
  // A bad moment at the website: the copy saved on the device is used, so the page keeps its look.
  site.down.add("/styles/base.css");
  await visit.goto(site.url);
  await visit.waitForTimeout(800);
  const styled = await visit.evaluate(
    async () =>
      (await fetch("/styles/base.css")).status === 200 && document.styleSheets[0].cssRules.length > 0,
  );
  check("a file the website fails to send comes from the saved copy", styled);
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
