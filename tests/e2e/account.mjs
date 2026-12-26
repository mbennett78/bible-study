// Changing the password or email someone signs in with, and deleting their own account: each asks
// for their password first, nothing changes until it's right, and nobody else's things are touched.
// Set SHOTS=folder to save pictures.
// Run: node tests/e2e/account.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const people = [
  { id: "mary", email: "mary@example.com", password: "grace-2026", meta: { own_password: true } },
  { id: "dad", email: "dad@example.com", password: "olive-tree-7", meta: { own_password: true } },
  {
    id: "org",
    email: "org@example.com",
    password: "lamp-stand-9",
    meta: { own_password: true },
    app: { role: "organizer" },
  },
];
const family = {
  refresh: (route, { json, body, session }) => {
    const p = people.find((x) => `ref-${x.id}` === body.refresh_token);
    return p ? json(200, session(p)) : json(400, { error_code: "refresh_token_not_found", msg: "gone" });
  },
};
const fake = fakeSupabase(people, family);
const mary = () => people.find((x) => x.id === "mary");
const at = "2026-11-20T15:00:00.000Z";
const seed = {
  ...(process.env.SHOTS ? { style: "nativity", lookPicked: true } : {}),
  setup: { done: true, password: true },
  merryChristmas: true,
  name: "Mary",
  owner: "mary",
  last: { book: "JHN", chapter: 3 },
  entries: { e1: { kind: "day", text: "The day we planted the oak.", created: at, updated: at } },
};

const text = (page, sel) =>
  page.$eval(sel, (el) => el.textContent.replace(/\s+/g, " ").trim()).catch(() => "");
const open = (page) => page.$eval(".account-sheet", (d) => d.open);
const shot = async (page, name) => {
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${name}.png` });
};
const store = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")));

async function signIn(page, email, password) {
  await page.fill("#gateEmail", email);
  await page.fill("#gatePassword", password);
  await page.click("#gateForm button[type=submit]");
  await page.waitForTimeout(1000);
}
async function openAccount(page) {
  await page.evaluate(() => {
    document.querySelector(".tabbar [data-view=settings]").click();
    const card = document.querySelector("#accountCard");
    const group = card.closest("details.set-group");
    if (group) group.open = true;
    card.open = true;
    card.scrollIntoView();
  });
  await page.waitForTimeout(400);
}

let stopped = null;
try {
  const { ctx, page } = await signInPage(browser, site.url, fake, {
    seed,
    viewport: { width: 390, height: 844 },
    ...(process.env.SHOTS ? { scale: 2 } : {}),
  });
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await signIn(page, "mary@example.com", "grace-2026");
  await openAccount(page);
  await page.waitForTimeout(process.env.SHOTS ? 4000 : 0);
  if (process.env.SHOTS) {
    await page.addStyleTag({
      content: ".buddy, [class*=buddy], [id*=uddy] { visibility: hidden !important }",
    });
    await page.$eval("#mergeBackup", (b) => b.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(500);
  }
  await shot(page, "1-account");

  // 1. A new password needs the one they use now.
  await page.click("#accountBody .share-key > summary");
  await shot(page, "2-password");
  await page.fill("#newPassword", "mercy-2027");
  await page.click("#savePassword");
  check("a new password asks for the current one", /use now first/.test(await text(page, "#pwMsg")));
  await page.fill("#oldPassword", "a-guess");
  await page.click("#savePassword");
  await page.waitForTimeout(500);
  check(
    "a wrong current password changes nothing",
    /isn't the password/.test(await text(page, "#pwMsg")) && mary().password === "grace-2026",
    await text(page, "#pwMsg"),
  );
  await page.fill("#oldPassword", "grace-2026");
  await page.click("#savePassword");
  await page.waitForTimeout(600);
  check(
    "the right one saves the new password",
    /Saved ✓/.test(await text(page, "#pwMsg")) && mary().password === "mercy-2027",
    await text(page, "#pwMsg"),
  );

  check("it offers to sign out the other devices", await page.isVisible("#outOthers"));
  await page.click("#outOthers");
  await page.waitForTimeout(400);
  check(
    "and signs out only the others",
    /scope=others/.test(fake.calls.findLast((c) => c.path === "/auth/v1/logout")?.query || "") &&
      /Done ✓/.test(await text(page, "#pwMsg")),
  );
  fake.calls.length = 0;

  // 2. A new email: password, a look at the spelling, then the link.
  await page.click("#changeEmail");
  await page.fill("#newEmail", "not-an-email");
  await page.fill("#emailPw", "mercy-2027");
  await page.click("#emailNext");
  check("a mistyped email is caught", /doesn't look like an email/.test(await text(page, "#emailMsg")));
  await page.fill("#newEmail", "Mary.New@example.com");
  await page.fill("#emailPw", "a-guess");
  await page.click("#emailNext");
  await page.waitForTimeout(500);
  check(
    "a wrong password stops an email change",
    /isn't the password/.test(await text(page, "#emailMsg")) && !mary().newEmail,
  );
  await page.fill("#emailPw", "mercy-2027");
  await shot(page, "3-new-email");
  await page.click("#emailNext");
  await page.waitForTimeout(500);
  check(
    "the new address is shown large before anything is sent",
    (await text(page, ".email-big")) === "mary.new@example.com" && !mary().newEmail,
  );
  await shot(page, "4-spelling");
  await page.click("#emailFix");
  check("Fix it goes back with the address filled in", (await page.inputValue("#newEmail")) !== "");
  await page.fill("#emailPw", "mercy-2027");
  await page.click("#emailNext");
  await page.waitForTimeout(500);
  await page.click("#emailSend");
  await page.waitForTimeout(500);
  check("the link is sent to the new address", mary().newEmail === "mary.new@example.com");
  await shot(page, "5-link-sent");
  await page.click("#emailDone");
  await page.waitForTimeout(500);
  check(
    "saying it's done too early changes nothing",
    /Not confirmed yet/.test(await text(page, "#emailMsg")) &&
      !fake.calls.some((c) => c.path === "/auth/v1/logout" && /others/.test(c.query)),
    await text(page, "#emailMsg"),
  );
  await page.click(".account-sheet [data-cancel]");
  check(
    "Settings says it's waiting for the link",
    /Waiting for you[^]*mary\.new@example\.com/.test(await text(page, "#accountBody")),
  );
  mary().email = "mary.new@example.com"; // they tap the link, in another browser
  await page.reload();
  await page.waitForTimeout(1500);
  check(
    "the app notices when it opens again, and says so",
    /Your email is changed ✓/.test(await page.evaluate(() => document.body.textContent)),
  );
  check(
    "every other device is signed out",
    fake.calls.some((c) => c.path === "/auth/v1/logout" && /scope=others/.test(c.query)),
  );
  await openAccount(page);
  check(
    "Settings shows the new email, and nothing is waiting",
    /Signed in as mary\.new@example\.com/.test(await text(page, "#accountBody")) &&
      !/Waiting for you/.test(await text(page, "#accountBody")),
  );
  check("everything they wrote is still there", Boolean((await store(page)).entries.e1));
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:auth")).user.email);
  check("so does the saved writing", (await store(page)).ownerEmail === "mary.new@example.com");
  check("this device remembers the new email", saved === "mary.new@example.com", saved);

  // 3. Opening the link here isn't mistaken for "Forgot your password?".
  {
    const other = await signInPage(browser, site.url, fake, { seed });
    const token = `${btoa('{"alg":"HS256"}')}.${btoa(JSON.stringify({ sub: "mary", exp: 4e9 }))}.x`;
    await other.page.route(/auth\/v1\/user/, (r) =>
      r.fulfill({
        headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" },
        json: { id: "mary", email: "mary.new@example.com", user_metadata: { own_password: true } },
      }),
    );
    await other.page.goto(
      `${site.url}#access_token=${token}&refresh_token=ref-mary&expires_in=3600&token_type=bearer&type=email_change`,
    );
    await other.page.waitForTimeout(1500);
    check(
      "the link says the new email works, and doesn't ask for a new password",
      /Your new email works ✓/.test(await other.page.evaluate(() => document.body.textContent)) &&
        !(await other.page.$(".pw-sheet[open]")),
    );
    await other.ctx.close();
  }

  // 4. Deleting: a wrong password, or no signal, deletes nothing.
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("bible-study:v1"));
    const dads = {
      ...s,
      owner: "dad",
      ownerEmail: "dad@example.com",
      name: "Dad",
      entries: { d1: { kind: "day", text: "Dad's own." } },
    };
    localStorage.setItem("bible-study:v1:person:dad", JSON.stringify(dads));
  });
  await page.click("#deleteAccount");
  await page.waitForTimeout(200);
  await shot(page, "6-delete");
  await page.click("#deleteGo");
  check("deleting asks for the password", /Type your password/.test(await text(page, "#deleteMsg")));
  await page.fill("#deletePw", "a-guess");
  await page.click("#deleteGo");
  await page.waitForTimeout(500);
  check(
    "a wrong password deletes nothing",
    /Nothing was deleted/.test(await text(page, "#deleteMsg")) && Boolean(mary()),
    await text(page, "#deleteMsg"),
  );
  family.old = true;
  await page.fill("#deletePw", "mercy-2027");
  await page.click("#deleteGo");
  await page.waitForTimeout(500);
  check(
    "before Supabase has the newer function, it says it isn't ready",
    /isn't ready yet/.test(await text(page, "#deleteMsg")) && Boolean((await store(page)).entries.e1),
    await text(page, "#deleteMsg"),
  );
  family.old = false;
  const download = page.waitForEvent("download", { timeout: 3000 }).catch(() => null);
  await page.click("#deleteCopy");
  check("a copy can be saved first", Boolean(await download));

  // 5. The right password deletes the account and clears this person off the device.
  await page.click("#deleteGo");
  await page.waitForTimeout(700);
  check("the right password deletes the account", !mary() && !fake.backups.mary);
  check(
    "it says the account is deleted",
    (await open(page)) && /deleted/.test(await text(page, ".account-sheet")),
  );
  await shot(page, "7-deleted");
  await page.click(".account-sheet [data-cancel]");
  await page.waitForTimeout(1200);
  check("then the sign-in page opens", await page.$eval("#gate", (g) => !g.hidden));
  const left = await page.evaluate(() => JSON.stringify(localStorage));
  check("nothing they wrote is left on the device", !left.includes("planted the oak"));
  check("someone else on the device keeps theirs", left.includes("Dad's own."));
  await signIn(page, "dad@example.com", "olive-tree-7");
  check("and finds it when they sign in", Boolean((await store(page)).entries.d1));
  check(
    "no leftover person is kept",
    await page.evaluate(() => !Object.keys(localStorage).some((k) => k.includes(":person:"))),
  );
  check("no page errors", !page.errors.length, page.errors.join(" | "));
  await ctx.close();

  // 6. Mary's other devices. One is still signed in, one was signed out, and one is a shared
  // tablet where Dad is signed in now.
  const session = (id) => ({
    access_token: `tok-${id}`,
    token_type: "bearer",
    expires_in: 3600,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
    refresh_token: `ref-${id}`,
    user: { id, email: `${id}@example.com`, aud: "authenticated", user_metadata: { own_password: true } },
  });
  const device = async (who, saved, extra = {}) => {
    const d = await signInPage(browser, site.url, fake, { seed: saved });
    await d.ctx.addInitScript(
      ([auth, more]) => {
        if (localStorage.getItem("test-ready")) return;
        localStorage.setItem("test-ready", "1");
        if (auth) localStorage.setItem("bible-study:auth", JSON.stringify(auth));
        for (const [k, v] of Object.entries(more)) localStorage.setItem(k, JSON.stringify(v));
      },
      [who && session(who), extra],
    );
    await d.page.goto(site.url);
    await d.page.waitForTimeout(3000);
    const all = await d.page.evaluate(() => JSON.stringify(localStorage));
    const gate = await d.page.$eval("#gate", (g) => !g.hidden);
    await d.ctx.close();
    return {
      gate,
      hers: all.includes("planted the oak"),
      dads: all.includes("Dad's own."),
      fresh: all.includes("A fresh start."),
    };
  };
  const dadSeed = {
    ...seed,
    owner: "dad",
    name: "Dad",
    entries: { d1: { kind: "day", text: "Dad's own." } },
  };
  const still = await device("mary", seed);
  check(
    "a device still signed in clears itself and signs out",
    !still.hers && still.gate,
    JSON.stringify(still),
  );
  const out = await device(null, seed);
  check("a device already signed out clears itself", !out.hers && out.gate, JSON.stringify(out));
  const shared = await device("dad", dadSeed, { "bible-study:v1:person:mary": seed });
  check(
    "a shared tablet clears only the deleted person",
    !shared.hers && shared.dads && !shared.gate,
    JSON.stringify(shared),
  );
  // Copies from an account they had before go too; a fresh start made after deleting stays.
  const copy = (words, savedAt) => ({
    ...seed,
    ownerEmail: "mary@example.com",
    savedAt,
    entries: { e: { kind: "day", text: words } },
  });
  const again = await device("dad", dadSeed, {
    "bible-study:v1:person:mary": copy("planted the oak", "2026-12-02T00:00:00.000Z"),
    "bible-study:v1:person:maryold": copy("planted the oak", "2026-12-01T00:00:00.000Z"),
    "bible-study:v1:person:marynew": copy("A fresh start.", "2026-12-03T00:00:00.000Z"),
  });
  check("an older account with the same email is cleared too", !again.hers, JSON.stringify(again));
  check("but a new account made afterwards is kept", again.fresh, JSON.stringify(again));
  // Never by mistake: signed out, removed by the organizer, or no answer.
  const signedOut = await device(null, dadSeed);
  check("someone who only signed out keeps everything", signedOut.dads, JSON.stringify(signedOut));
  const removed = await device("ruth", { ...seed, owner: "ruth" });
  check("someone the organizer removed keeps their writing on the device", removed.hers);
  family.old = true;
  const noAnswer = await device(null, seed);
  family.old = false;
  check("without a clear answer, nothing is cleared", noAnswer.hers);

  // 7. Sign out on all devices.
  {
    const d = await signInPage(browser, site.url, fake, {
      seed: { ...dadSeed, ...(process.env.SHOTS ? { style: "nativity", lookPicked: true } : {}) },
      viewport: { width: 390, height: 844 },
      ...(process.env.SHOTS ? { scale: 2 } : {}),
    });
    await d.page.goto(site.url);
    await d.page.waitForTimeout(800);
    await signIn(d.page, "dad@example.com", "olive-tree-7");
    await openAccount(d.page);
    if (process.env.SHOTS) {
      await d.page.addStyleTag({ content: "[class*=buddy], [id*=uddy] { visibility: hidden !important }" });
      await d.page.$eval("#mergeBackup", (b) => b.scrollIntoView({ block: "center" }));
      await d.page.waitForTimeout(4000);
    }
    await shot(d.page, "8-account");
    await d.page.click("#signOutAll");
    await d.page.waitForTimeout(200);
    await shot(d.page, "9-sign-out-all");
    family.logoutDown = true;
    await d.page.click("#allOut");
    await d.page.waitForTimeout(1500);
    check(
      "with no connection it says the other devices are still signed in",
      /still signed in/.test(await text(d.page, "#allOutMsg")) &&
        (await d.page.$eval("#gate", (g) => g.hidden)),
      await text(d.page, "#allOutMsg"),
    );
    family.logoutDown = false;
    fake.calls.length = 0;
    await d.page.click("#allOut");
    await d.page.waitForTimeout(2000);
    check(
      "it signs out everywhere, and back to the sign-in page here",
      ["others", "local"].every((scope) =>
        fake.calls.some((c) => c.path === "/auth/v1/logout" && c.query.includes(`scope=${scope}`)),
      ) && (await d.page.$eval("#gate", (g) => !g.hidden)),
    );
    check("their writing is kept for next time", Boolean((await store(d.page)).entries.d1));
    await d.ctx.close();
    family.ended = ["dad"];
    const ended = await device("dad", dadSeed);
    family.ended = [];
    check(
      "another device signs out when the app opens, and keeps the writing",
      ended.gate && ended.dads,
      JSON.stringify(ended),
    );
  }

  // 8. The organizer's account runs the family's app, so it has no delete button.
  {
    const org = await signInPage(browser, site.url, fake, { seed: { ...seed, owner: "org" } });
    await org.page.goto(site.url);
    await org.page.waitForTimeout(800);
    await signIn(org.page, "org@example.com", "lamp-stand-9");
    await openAccount(org.page);
    check(
      "the organizer can change their email but not delete the account",
      Boolean(await org.page.$("#changeEmail")) && !(await org.page.$("#deleteAccount")),
    );
    await org.ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
