// Rehearses losing things: a phone, the backup in Supabase, and then the account itself. Each time,
// everything the person saved has to come back.
// Run: node tests/e2e/lostdata.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const people = [
  { id: "ruth", email: "ruth@example.com", password: "gleaning-2", meta: { own_password: true } },
  { id: "boaz", email: "boaz@example.com", password: "barley-22", meta: { own_password: true } },
];
const fake = fakeSupabase(people);

// Everything on this device, as saved.
const savedHere = (page) => page.evaluate(() => JSON.parse(localStorage["bible-study:v1"]));

// Signs in, and waits for the app to open.
async function signIn(page, email, password) {
  await page.waitForSelector("#gateEmail", { state: "visible" });
  await page.fill("#gateEmail", email);
  await page.fill("#gatePassword", password);
  await page.click("#gateForm button[type=submit]");
  await page.waitForFunction(() => document.querySelector("#gate").hidden);
  await page.waitForTimeout(1500);
}

// What a person cares about, to compare one device with another.
const KEEPS = ["name", "textSize", "style", "read", "favorites", "highlights", "entries", "journal", "diary"];
const cares = (data) => JSON.stringify(KEEPS.map((k) => data[k]));

let stopped = null;
try {
  // Writes a little of everything on the first phone.
  const first = await signInPage(browser, site.url, fake, { seed: { setup: { done: true } } });
  await first.page.goto(site.url);
  await signIn(first.page, "ruth@example.com", "gleaning-2");
  await first.page.evaluate(async () => {
    const { store } = await import("/js/core/store.js");
    store.set("name", "Ruth");
    store.set("textSize", 26);
    store.set("style", "chapel");
    store.setRead("RUT", 1, true);
    store.toggleFavorite("PSA", 23);
    store.setVerseMark("RUT", 1, 16, { color: "yellow", bookmark: true });
    store.saveEntry("e1", { kind: "day", text: "Gleaned until evening" });
    store.setJournalField("RUT", 2, "prayer", "Thank You");
    window.dispatchEvent(new Event("online")); // back up now
  });
  await first.page.waitForTimeout(1500);
  const before = await savedHere(first.page);
  check("the account has a copy", cares(fake.backups.ruth.data) === cares(before));

  // 1. A new phone.
  const second = await signInPage(browser, site.url, fake);
  await second.page.goto(site.url);
  await signIn(second.page, "ruth@example.com", "gleaning-2");
  check("a new phone brings everything back", cares(await savedHere(second.page)) === cares(before));
  await second.ctx.close();

  // 2. The backup in Supabase is gone: the phone sends it again.
  delete fake.backups.ruth;
  await first.page.reload();
  await first.page.waitForTimeout(2000);
  check("nothing is lost on the phone", cares(await savedHere(first.page)) === cares(before));
  check(
    "and a lost backup is sent again when the app opens",
    Boolean(fake.backups.ruth) && cares(fake.backups.ruth.data) === cares(before),
  );

  // 3. The account is gone too, and she joins again with the same email.
  delete fake.backups.ruth;
  people[0].id = "ruth-again";
  await first.page.evaluate(() => localStorage.removeItem("bible-study:auth"));
  await first.page.reload();

  // Someone else on the same device first: they are never given her writing.
  await signIn(first.page, "boaz@example.com", "barley-22");
  await first.page.evaluate(() => document.querySelector("#mergeBackup").click());
  await first.page.waitForTimeout(1500);
  check(
    "another person on the device doesn't get her writing",
    !JSON.stringify(await savedHere(first.page)).includes("Gleaned"),
  );
  await first.page.evaluate(() => localStorage.removeItem("bible-study:auth"));
  await first.page.reload();

  await signIn(first.page, "ruth@example.com", "gleaning-2");
  await first.page.evaluate(() => document.querySelector("#mergeBackup").click());
  await first.page.waitForTimeout(2000);
  check(
    "a new account with her email brings it all back",
    cares(await savedHere(first.page)) === cares(before),
  );
  check(
    "and it is backed up to the new account",
    cares(fake.backups["ruth-again"]?.data || {}) === cares(before),
  );
  check("no page errors", !first.page.errors.length, first.page.errors.join(" | "));
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
