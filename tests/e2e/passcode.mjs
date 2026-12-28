// The journal passcode with a family sign-in: a forgotten one is replaced with the app
// password, Settings keeps it out of sight until they show it's them, and wrong passwords or
// no signal never sign anyone out or lose an entry. Set SHOTS=folder to save pictures.
// Run: node tests/e2e/passcode.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const fake = fakeSupabase([
  { id: "dad", email: "dad@example.com", password: "olive-tree-7", meta: { own_password: true } },
]);
const at = "2026-11-20T15:00:00.000Z";
const seed = {
  ...(process.env.SHOTS ? { style: "nativity", lookPicked: true } : {}),
  setup: { done: true, password: true },
  merryChristmas: true,
  name: "Dad",
  owner: "dad",
  last: { book: "JHN", chapter: 3 },
  entries: { e1: { kind: "day", text: "The day we planted the oak.", created: at, updated: at } },
};
let stopped = null;
try {
  const { ctx, page } = await signInPage(browser, site.url, fake, {
    seed,
    viewport: { width: 390, height: 844 },
    ...(process.env.SHOTS ? { scale: 2 } : {}),
  });
  const text = (sel) => page.$eval(sel, (el) => el.textContent.replace(/\s+/g, " ").trim()).catch(() => "");
  const shot = async (name) => {
    if (process.env.SHOTS) {
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${process.env.SHOTS}/${name}.png` });
    }
  };
  const go = async (view) => {
    await page.evaluate((v) => document.querySelector(`[data-view=${v}]`).click(), view);
    await page.waitForTimeout(400);
  };
  const lockCard = async () => {
    await go("settings");
    await page.evaluate(() => {
      for (let d = document.querySelector("#lockCard"); d; d = d.parentElement?.closest("details"))
        if (d.matches("details")) d.open = true;
      document.querySelector("#lockCard").scrollIntoView({ block: "center" });
    });
    await page.waitForTimeout(200);
  };
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")));
  const session = () => page.evaluate(() => localStorage.getItem("bible-study:auth"));
  const pad = async (code) => {
    for (const d of code) await page.click(`#journalList [data-kp="${d}"]`);
    await page.click('#journalList [data-kp="✓"]').catch(() => {});
    await page.waitForTimeout(200);
  };

  await page.goto(site.url);
  await page.waitForTimeout(800);
  await page.fill("#gateEmail", "dad@example.com");
  await page.fill("#gatePassword", "olive-tree-7");
  await page.click("#gateForm button[type=submit]");
  await page.waitForTimeout(1200);
  await go("journal");
  check(
    "the journal starts unlocked, with nothing to set up",
    /planted the oak/.test(await text("#journalList")) && !(await page.$("#journalList .keypad")),
  );

  await lockCard();
  check(
    "no passcode yet: Settings goes straight to picking one",
    (await page.isVisible("#lockCode")) && !(await page.isVisible("#lockChange")),
  );
  await page.fill("#lockCode", "2580");
  await page.click("#lockSet");
  await page.waitForTimeout(300);
  check(
    "once saved, the passcode is out of sight",
    /Saved ✓/.test(await text("#lockStatus")) &&
      !(await page.isVisible("#lockCode")) &&
      !(await page.isVisible("#lockClear")) &&
      (await page.inputValue("#lockCode")) === "" &&
      (await page.isVisible("#lockChange")),
  );
  await shot("settings-passcode");

  // Forgot it, from the lock screen.
  await go("journal");
  check("locked: Forgot passcode? is under the number pad", await page.isVisible("#journalList .kp-forgot"));
  await page.$eval("#journalList .kp-forgot", (b) => b.scrollIntoView({ block: "end" }));
  await page.evaluate(() => window.scrollBy(0, 160));
  check(
    "locked: search and print are put away too",
    !(await page.isVisible("#journalSearch")) && !(await page.isVisible(".keepsake-row")),
  );
  await shot("lock-screen");
  await page.click("#journalList .kp-forgot");
  await page.waitForTimeout(200);
  await shot("forgot-passcode");
  const before = await session();
  await page.fill("#proofPw", "2580");
  await page.click("#proofGo");
  await page.waitForTimeout(500);
  check(
    "only the app password works there",
    /isn't the password you sign in with/.test(await text("#proofMsg")),
    await text("#proofMsg"),
  );
  await page.fill("#proofPw", "wrong-one");
  await page.click("#proofGo");
  await page.waitForTimeout(500);
  check(
    "a wrong password changes nothing: still signed in, still locked, entry kept",
    (await session()) === before &&
      !(await page.isVisible("#gate")) &&
      Boolean((await saved()).journalLock) &&
      /planted the oak/.test(JSON.stringify((await saved()).entries)),
  );
  const offline = (r) =>
    r.request().url().includes("/auth/v1/") ? r.abort("internetdisconnected") : r.fallback();
  await page.route(/family-test\.supabase\.co/, offline);
  await page.fill("#proofPw", "olive-tree-7");
  await page.click("#proofGo");
  await page.waitForTimeout(1500);
  check(
    "no signal: says so, and nothing changes",
    /needs the internet/.test(await text("#proofMsg")) &&
      (await session()) === before &&
      Boolean((await saved()).journalLock),
    await text("#proofMsg"),
  );
  await page.unroute(/family-test\.supabase\.co/, offline);
  const busy = (r) =>
    r.request().url().includes("grant_type=password")
      ? r.fulfill({
          status: 429,
          headers: { "access-control-allow-origin": "*" },
          json: { msg: "Request rate limit reached" },
        })
      : r.fallback();
  await page.route(/family-test\.supabase\.co/, busy);
  await page.click("#proofGo");
  await page.waitForTimeout(500);
  check(
    "too many tries: asks them to wait",
    /wait a minute/.test(await text("#proofMsg")),
    await text("#proofMsg"),
  );
  await page.unroute(/family-test\.supabase\.co/, busy);
  await page.click("#proofGo");
  await page.waitForTimeout(700);
  check(
    "the app password opens Pick a new passcode",
    /Pick a new passcode/.test(await text(".proof-sheet")),
    await text(".proof-sheet"),
  );
  await shot("new-passcode");
  const lockWas = (await saved()).journalLock;
  await page.click(".proof-sheet .dlg-x");
  await page.waitForTimeout(200);
  check(
    "✕ closes it there too, and the old passcode stays",
    !(await page.$(".proof-sheet[open]")) &&
      (await saved()).journalLock === lockWas &&
      Boolean(await page.$("#journalList .keypad")),
  );
  await page.click("#journalList .kp-forgot");
  await page.waitForTimeout(200);
  check("the first step has an ✕ as well", await page.isVisible(".proof-sheet .dlg-x"));
  await page.fill("#proofPw", "olive-tree-7");
  await page.click("#proofGo");
  await page.waitForTimeout(700);
  await page.fill("#newCode", "12");
  await page.click("#newCodeForm button[type=submit]");
  check("a short passcode is caught", /4 to 8 numbers/.test(await text("#newCodeMsg")));
  await page.fill("#newCode", "7777");
  await page.click("#newCodeForm button[type=submit]");
  await page.waitForTimeout(400);
  check(
    "the journal opens with every entry there",
    /planted the oak/.test(await text("#journalList")) && !(await page.$(".proof-sheet[open]")),
  );
  check("the sign-in on this device is the same one", (await session()) === before);
  check(
    "the throwaway sign-in is closed, this device only",
    /scope=local/.test(fake.calls.findLast((c) => c.path === "/auth/v1/logout")?.query || ""),
  );
  await page.click(".lock-now");
  await page.waitForTimeout(200);
  await pad("2580");
  check("the old passcode no longer works", /doesn't match/.test(await text("#journalList")));
  await pad("7777");
  check("the new one does", /planted the oak/.test(await text("#journalList")));

  // Settings: the passcode or the app password, then see, change or remove.
  await lockCard();
  await page.click("#lockChange");
  await page.waitForTimeout(200);
  await shot("settings-ask");
  await page.fill("#proofPw", "1234");
  await page.click("#proofGo");
  await page.waitForTimeout(500);
  check(
    "Settings: a wrong guess is refused",
    /isn't your passcode or your app password/.test(await text("#proofMsg")) &&
      !(await page.isVisible("#lockCode")),
  );
  await page.context().setOffline(true);
  await page.fill("#proofPw", "7777");
  await page.click("#proofGo");
  await page.waitForTimeout(300);
  check(
    "Settings: the passcode itself works with no signal",
    (await page.isVisible("#lockCode")) && (await page.inputValue("#lockCode")) === "7777",
  );
  await page.context().setOffline(false);
  await go("notes");
  await lockCard();
  check(
    "leaving Settings puts it away again",
    !(await page.isVisible("#lockCode")) && (await page.inputValue("#lockCode")) === "",
  );
  await page.click("#lockChange");
  await page.fill("#proofPw", "olive-tree-7");
  await page.click("#proofGo");
  await page.waitForTimeout(700);
  check("Settings: the app password works too", await page.isVisible("#lockClear"));
  await page.click("#lockClear");
  await page.waitForTimeout(300);
  check(
    "the passcode can be removed",
    (await saved()).journalLock === "" &&
      /Passcode removed/.test(await text("#lockStatus")) &&
      (await page.isVisible("#lockCode")),
  );
  await go("journal");
  check("and the journal is open, nothing lost", /planted the oak/.test(await text("#journalList")));
  check("no page errors", !page.errors.length, page.errors.join(" | "));
  await ctx.close();
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
