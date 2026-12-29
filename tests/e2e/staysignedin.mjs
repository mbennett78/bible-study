// Staying signed in: once someone signs in, only signing out (or Supabase ending the sign-in)
// brings the sign-in page back. Not days away, no signal, a busy or paused server, a Wi-Fi
// page in the way, a connection that hangs, or two copies of the app open at once.
// Run: node tests/e2e/staysignedin.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const dad = { id: "dad", email: "dad@example.com", password: "olive-tree-7", meta: { own_password: true } };
const cors = { "access-control-allow-origin": "*" };
const AUTH = "bible-study:auth";
const seed = { setup: { done: true }, owner: "dad", apiBibleKey: "family" };
// A sign-in last renewed days ago.
const old = {
  access_token: "tok-dad",
  token_type: "bearer",
  expires_in: 3600,
  expires_at: Math.floor(Date.now() / 1000) - 5 * 86400,
  refresh_token: "r0",
  user: { id: "dad", email: dad.email, aud: "authenticated", user_metadata: { own_password: true } },
};
const gate = (page) => page.$eval("#gate", (g) => !g.hidden);
const saved = (page) =>
  page.evaluate((k) => JSON.parse(localStorage.getItem(k) || "null")?.refresh_token || null, AUTH);
const ready = (page, ms = 9000) =>
  page
    .waitForFunction(
      () =>
        !document.documentElement.classList.contains("auth-wait") &&
        !document.querySelector("#acctBtn").hidden,
      null,
      { timeout: ms },
    )
    .then(
      () => true,
      () => false,
    );
// Opens the app as someone who signed in days ago.
async function openOld(refresh, more = {}) {
  const fake = fakeSupabase([dad], { refresh });
  const s = await signInPage(browser, site.url, fake, { seed });
  await s.ctx.addInitScript(
    ([k, v]) => {
      if (!localStorage.getItem("test:put")) {
        localStorage.setItem("test:put", "1");
        localStorage.setItem(k, JSON.stringify(v));
      }
    },
    [AUTH, old],
  );
  if (more.before) await s.ctx.addInitScript(more.before);
  await s.page.goto(site.url);
  return { ...s, fake };
}

async function passing(name, refresh) {
  const { ctx, page } = await openOld(refresh);
  check(`${name}: the app opens within a few seconds`, await ready(page));
  await page.waitForTimeout(1500);
  check(
    `${name}: no sign-in page, and the sign-in is kept`,
    !(await gate(page)) && (await saved(page)) === "r0",
  );
  check(`${name}: no page errors`, !page.errors.length, page.errors.join(" | "));
  await ctx.close();
}
const renew =
  (n) =>
  (r, { json, session }) =>
    json(200, { ...session(dad), refresh_token: `r${n}` });

let stopped = null;
try {
  await Promise.all([
    passing("no signal", (r) => r.abort("internetdisconnected")),
    passing("too many requests", (r, { json }) =>
      json(429, { error_code: "over_request_rate_limit", msg: "Request rate limit reached" }),
    ),
    passing("paused project", (r) => r.fulfill({ status: 540, headers: cors, body: "<html>paused</html>" })),
    passing("a Wi-Fi page in the way", (r) =>
      r.fulfill({ status: 403, headers: cors, body: "<html>Welcome to the hotel</html>" }),
    ),
    passing("a connection that hangs", () => {}),
  ]);

  // Signing in while Supabase is down or paused: the page says it isn't their password.
  for (const [name, answer] of [
    ["paused", (r) => r.fulfill({ status: 540, headers: cors, body: "<html>paused</html>" })],
    ["busy", (r) => r.fulfill({ status: 503, headers: cors, json: { msg: "busy" } })],
    ["out of reach", (r) => r.abort("failed")],
  ]) {
    const { ctx, page } = await signInPage(browser, site.url, fakeSupabase([dad]), { seed });
    await page.goto(site.url);
    await page.waitForSelector("#gate:not([hidden])");
    await page.route(/auth\/v1\/token/, answer);
    await page.fill("#gateEmail", dad.email);
    await page.fill("#gatePassword", dad.password);
    await page.click("#gateForm button[type=submit]");
    await page.waitForFunction(() => document.querySelector("#gateErr").textContent).catch(() => {});
    const said = await page.textContent("#gateErr");
    check(
      `signing in while Supabase is ${name}: it says it's not their password`,
      /not your password/.test(said),
      said,
    );
    await page.unroute(/auth\/v1\/token/, answer);
    await page.click("#gateForm button[type=submit]");
    await page.waitForFunction(() => document.querySelector("#gate").hidden).catch(() => {});
    check(`${name}, then back: the same password works`, !(await gate(page)));
    await ctx.close();
  }

  // Days away with a good connection: renewed quietly, and the new sign-in is saved.
  {
    const { ctx, page } = await openOld(renew(1));
    check(
      "days away: opens signed in",
      (await ready(page)) && !(await gate(page)) && (await saved(page)) === "r1",
    );
    // Closing the app and opening it again (a new page has no memory of the last one).
    await page.close();
    const again = await ctx.newPage();
    await again.goto(site.url);
    check("closed and opened again: still signed in", (await ready(again)) && !(await gate(again)));
    await ctx.close();
  }

  // The old "Keep me signed in" switch, left off, no longer signs anyone out.
  {
    const { ctx, page } = await openOld(renew(1), {
      before: () => localStorage.setItem("bible-study:sign-out-on-close", "1"),
    });
    check(
      "the old switch left off: still signed in",
      (await ready(page)) && !(await gate(page)) && (await saved(page)) === "r1",
    );
    await ctx.close();
  }

  // Two copies open at the same moment. The server renews each old sign-in once; the second
  // asker gets the same new one, as Supabase does.
  {
    const { ctx, page } = await openOld((r, { json, session, body }) =>
      setTimeout(
        () =>
          json(
            ...(body.refresh_token === "r0"
              ? [200, { ...session(dad), refresh_token: "r1" }]
              : [
                  400,
                  { error_code: "refresh_token_already_used", msg: "Invalid Refresh Token: Already Used" },
                ]),
          ),
        400,
      ),
    );
    const two = await ctx.newPage();
    await two.goto(site.url);
    check(
      "two copies at once: both stay signed in",
      (await ready(page)) &&
        (await ready(two)) &&
        !(await gate(page)) &&
        !(await gate(two)) &&
        (await saved(page)) === "r1",
    );
    await ctx.close();
  }

  // Supabase says the sign-in is over (the person was removed): the sign-in page does come back,
  // whether the answer is quick or arrives after the app has opened.
  for (const wait of [0, 4000]) {
    const { ctx, page } = await openOld((r, { json }) =>
      setTimeout(
        () =>
          json(400, {
            error_code: "refresh_token_not_found",
            msg: "Invalid Refresh Token: Refresh Token Not Found",
          }),
        wait,
      ),
    );
    await page
      .waitForFunction(() => !document.querySelector("#gate").hidden, null, { timeout: 12000 })
      .catch(() => {});
    check(
      `sign-in ended by Supabase (${wait ? "slow" : "quick"} answer): asks to sign in`,
      (await gate(page)) && (await saved(page)) === null,
    );
    await ctx.close();
  }

  // Signing out still fully signs out, even while a renewal is stuck; and it stays that way.
  {
    const { ctx, page } = await openOld(() => {});
    await ready(page);
    await page.click("#acctBtn");
    await page.click("#acctOut");
    await page
      .waitForFunction(() => !document.querySelector("#gate").hidden, null, { timeout: 15000 })
      .catch(() => {});
    check(
      "signing out with a stuck connection: signed out",
      (await gate(page)) && (await saved(page)) === null,
    );
    await page.reload();
    await page.waitForTimeout(800);
    check("signed out stays signed out", await gate(page));
    await ctx.close();
  }

  // The tip about Safari and the Home Screen icon shows only on Apple's phones and tablets.
  for (const [name, ua, shows] of [
    [
      "iPhone",
      "Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 Version/26.0 Mobile/15E148 Safari/604.1",
      true,
    ],
    ["Windows", "Mozilla/5.0 (Windows NT 10.0) Chrome/140", false],
  ]) {
    const { ctx, page } = await signInPage(browser, site.url, fakeSupabase([dad]));
    await page.addInitScript((v) => Object.defineProperty(navigator, "userAgent", { get: () => v }), ua);
    await page.goto(site.url);
    await page.waitForTimeout(700);
    check(
      `${name}: the Home Screen icon tip ${shows ? "shows" : "stays away"}`,
      (await page.isVisible("#gateIconTip")) === shows,
    );
    check(`${name}: no "keep me signed in" box to untick`, !(await page.$("#gateKeep")));
    if (shows && process.env.SHOT) await page.screenshot({ path: process.env.SHOT });
    await ctx.close();
  }

  // A slow start says it's opening, and the message is gone once the sign-in page shows.
  const slow = await browser.newContext({ serviceWorkers: "block" });
  await slow.route(/js\/app\.js/, async (r) => {
    await new Promise((done) => setTimeout(done, 2500));
    await r.continue();
  });
  const opening = await slow.newPage();
  await opening.goto(site.url, { waitUntil: "commit" });
  await opening.waitForTimeout(1900);
  const message = () => opening.evaluate(() => getComputedStyle(document.body, "::after").opacity);
  check("a slow start says the Bible is opening", (await message()) === "1");
  await opening.waitForSelector("#gate:not([hidden])");
  check("then the sign-in page covers the whole screen", await opening.isVisible("#gate"));
  await slow.close();
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
