// A New Year's resolution on the Journal page: offered quietly from December 26 through January,
// kept for the year once it's added, covered by the passcode, and gone when it's deleted.
// Run: node tests/e2e/resolution.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.addInitScript(() => {
    window.__today = localStorage.getItem("test-today") || "2026-12-25T12:00:00";
    if (!localStorage.getItem("bible-study:v1"))
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({
          setup: { done: true },
          welcomedBack: true,
          merryChristmas: true,
          show: { buddy: false },
        }),
      );
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  // Opens the app on a given day, at the Journal page.
  const openOn = async (day) => {
    await page.goto(site.url);
    await page.evaluate((d) => localStorage.setItem("test-today", `${d}T12:00:00`), day);
    await page.reload();
    await page.waitForTimeout(700);
    await page.evaluate(() => {
      document.querySelector(".tabbar [data-view=path]").click();
      document.querySelector("#toMyBible").click();
      document.querySelector('[data-seg="journal"]').click();
    });
    await page.waitForTimeout(300);
  };
  const spot = () => page.textContent("#resolutionSpot");
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")));

  // The season
  const offered = {};
  for (const day of ["2026-12-25", "2026-12-26", "2027-01-31", "2027-02-01"]) {
    await openOn(day);
    offered[day] = await spot();
  }
  check("not offered on December 25", offered["2026-12-25"] === "");
  check("offered from December 26, for the year ahead", /Add a 2027 res/.test(offered["2026-12-26"]));
  check("still offered on January 31, for the same year", /Add a 2027 res/.test(offered["2027-01-31"]));
  check("gone on February 1 if none was added", offered["2027-02-01"] === "");

  // Adding one
  await openOn("2026-12-26");
  await page.click(".rs-offer");
  await page.waitForTimeout(300);
  check("the writing box says what it's for", /My 2027 resolution/.test(await page.textContent(".ee-head")));
  await page.click("#entryCancel");
  check("closing it empty saves nothing, and the line is back", /Add a 2027/.test(await spot()));
  check("nothing was saved", !(await saved()).entries?.["resolution-2027"]);
  await page.click(".rs-offer");
  await page.fill("#entryRich", "Read a psalm every morning.");
  await page.click("#entrySave");
  await page.waitForTimeout(300);
  check(
    "it shows as one folded row, and the offer is gone",
    /My 2027 resolution/.test(await spot()) &&
      /Read a psalm/.test(await spot()) &&
      !(await page.$(".rs-offer")) &&
      !(await page.$(".resolution[open]")),
  );
  check("it's listed with the other entries", /Read a psalm/.test(await page.textContent("#journalList")));

  // How it's going, and writing about it
  await page.click(".resolution summary");
  await page.click('[data-going="well"]');
  check(
    "how it's going is kept, and the row stays open",
    (await saved()).entries["resolution-2027"].going === "well" &&
      (await page.getAttribute('.resolution[open] [data-going="well"]', "aria-pressed")) === "true",
  );
  await page.click('[data-rs="write"]');
  await page.fill("#entryRich", "Psalm 1 today, with coffee.");
  await page.click("#entrySave");
  await page.waitForTimeout(300);
  check(
    "a journal entry about it is listed with it",
    /Psalm 1 today/.test(await page.textContent(".rs-about")),
  );
  await page.click('[data-rs="change"]');
  await page.fill("#entryRich", "Read a psalm every evening.");
  await page.click("#entrySave");
  await page.waitForTimeout(300);
  check(
    "changing the words keeps how it's going",
    /every evening/.test(await spot()) && (await saved()).entries["resolution-2027"].going === "well",
  );
  await page.click('[data-going="well"]');
  check("tapping the choice again clears it", (await saved()).entries["resolution-2027"].going === "");
  await page.click("[data-written]");
  check("it's in Everything I've written", /every evening/.test(await page.textContent("#wrList")));
  await page.click(".written-sheet .ws-close");
  await page.click(".keepsake-row [data-print-choose]");
  check("it can be printed by itself", await page.isVisible(".print-chooser [data-value=resolution]"));
  await page.click(".print-chooser .ws-close");

  // Through the year, and into the next season
  await openOn("2027-08-10");
  check("it's still there in August", /every evening/.test(await spot()));
  await openOn("2027-12-28");
  check(
    "after next Christmas this year's stays, and a new one can be added",
    /every evening/.test(await spot()) && /Add a 2028 res/.test(await spot()),
  );
  await openOn("2028-02-01");
  check(
    "in February 2028 the old one is only in the entries",
    (await spot()) === "" && /every evening/.test(await page.textContent("#journalList")),
  );

  // The passcode
  await openOn("2027-01-05");
  await page.evaluate(async () => {
    const { store } = await import("/js/core/store.js");
    const { saveJournalCode, lockNow } = await import("/js/screens/journal-lock.js");
    await saveJournalCode("1234");
    store.set("lockJournal", true);
    lockNow();
  });
  check(
    "locking the journal hides it completely",
    !(await page.$("#resolutionSpot")) && !/every evening/.test(await page.textContent("#view-books")),
  );
  for (const k of ["1", "2", "3", "4"]) await page.click(`#journalList [data-kp="${k}"]`);
  await page.waitForTimeout(300);
  check("the passcode brings it back", /every evening/.test(await spot()));

  // Deleting it
  await page.click(".resolution summary");
  await page.click('[data-rs="change"]');
  await page.click("#entryDelete");
  await page.click("#entryDelete");
  check(
    "deleting takes it away, and entries about it stay",
    !(await page.$(".resolution")) && /Psalm 1 today/.test(await page.textContent("#journalList")),
  );
  await page.evaluate(async () => {
    const { saveJournalCode } = await import("/js/screens/journal-lock.js");
    await saveJournalCode("");
  });
  await openOn("2027-03-01");
  check("and nothing asks for another", (await spot()) === "");

  await page.setViewportSize({ width: 320, height: 640 });
  await openOn("2027-01-05");
  check(
    "nothing runs off a small phone",
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  check("no errors", !errors.length, errors.join("; "));
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
}
finish(stopped);
