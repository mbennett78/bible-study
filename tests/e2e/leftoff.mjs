// Read opens right where you left off: same chapter, same verse, after going to another
// screen, after closing the app, and on another device (the newest place wins).
// Run: node tests/e2e/leftoff.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  for (const [label, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["iPad", { width: 820, height: 1180 }],
  ]) {
    const ctx = await browser.newContext({ viewport });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) =>
      r.fulfill({
        json: {
          data: {
            content: Array.from(
              { length: 38 },
              (_, i) =>
                `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Verse words ${"here ".repeat(30)}</p>`,
            ).join(""),
          },
        },
      }),
    );
    // The reading plan is at Genesis 1, but they were reading Leviticus 7.
    await ctx.addInitScript(() => {
      if (!localStorage.getItem("bible-study:v1"))
        localStorage.setItem(
          "bible-study:v1",
          JSON.stringify({
            apiBibleKey: "k",
            nasbBibleId: "x",
            setup: { done: true },
            newsOff: true,
            name: "Mary",
            wordTipSeen: true,
            studyWelcomed: { general: "2099", chronological: "2099", themes: "2099", audience: "2099" },
            activePath: "general",
            last: { book: "LEV", chapter: 7 },
          }),
        );
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(site.url);
    await page.waitForTimeout(900);
    const go = async (v) => {
      await page.evaluate((v) => document.querySelector(`.tabbar [data-view=${v}]`).click(), v);
      await page.waitForTimeout(500);
    };
    const place = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).place);
    // The first verse showing under the top bar.
    const top = () =>
      page.evaluate(() => {
        const y = document.querySelector(".topbar").getBoundingClientRect();
        const t = Math.max(0, y.bottom);
        return {
          ref: document.querySelector("#refLabel").textContent,
          v: Number(
            [...document.querySelectorAll("#reader [data-number]")].find(
              (m) => m.getBoundingClientRect().top >= t,
            ).dataset.number,
          ),
          bars: !document.body.classList.contains("bars-away"),
        };
      });
    await go("read");
    check(
      `${label}: Read opens the last chapter read, not the plan's`,
      (await top()).ref === "Leviticus 7",
      JSON.stringify(await top()),
    );
    await page.evaluate(() => {
      const m = document.querySelector('#reader [data-number="20"]');
      scrollTo(0, scrollY + m.getBoundingClientRect().top - 150);
    });
    await page.waitForTimeout(1100);
    const saved = (await place()).v;
    check(`${label}: the verse is remembered while reading`, saved >= 19 && saved <= 21, String(saved));
    await go("home");
    await go("read");
    let t = await top();
    check(
      `${label}: Read goes back to the same verse`,
      t.ref === "Leviticus 7" && Math.abs(t.v - saved) <= 1,
      JSON.stringify({ t, saved }),
    );
    check(`${label}: with the menus showing`, t.bars);
    await go("path");
    await page.click("#myPath > summary");
    await page.click("#toMyBible");
    await page.waitForTimeout(200);
    await page.click("#myBibleGo");
    await page.waitForTimeout(500);
    t = await top();
    check(
      `${label}: Keep reading on My history does the same`,
      t.ref === "Leviticus 7" && Math.abs(t.v - saved) <= 1,
      JSON.stringify(t),
    );
    await page.reload();
    await page.waitForTimeout(900);
    check(
      `${label}: the app opens on Home with no message in the way`,
      await page.evaluate(
        () => document.body.dataset.view === "home" && !document.querySelector("dialog[open]"),
      ),
    );
    await go("read");
    t = await top();
    check(
      `${label}: still there after closing the app`,
      t.ref === "Leviticus 7" && Math.abs(t.v - saved) <= 1,
      JSON.stringify(t),
    );
    // Opening and closing a folding phone (iPhone Duo sizes), or turning the device, keeps the verse.
    const before = (await top()).v,
      folds = [],
      buddy = [];
    for (const [width, height] of [
      [951, 585],
      [382, 580],
      [669, 867],
      [594, 368],
      [951, 585],
      [viewport.width, viewport.height],
    ]) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(700);
      folds.push((await top()).v);
      buddy.push(
        await page.$eval(".buddy:not(.buddy-inline)", (b) => {
          const r = b.getBoundingClientRect();
          return r.top >= 0 && r.bottom <= innerHeight + 1;
        }),
      );
    }
    check(
      `${label}: opening, closing and turning the device keeps the verse`,
      folds.every((v) => Math.abs(v - before) <= 1),
      JSON.stringify({ before, folds }),
    );
    check(`${label}: and Buddy stays on the screen`, buddy.every(Boolean), buddy.join());
    // Another device: the newest place wins, an older one doesn't.
    const merged = await page.evaluate(async () => {
      const { store } = await import(new URL("js/core/store.js", location.href));
      const other = (book, at) => {
        const d = store.snapshot();
        d.place = { book, chapter: 3, v: 12, at };
        return d;
      };
      store.mergeFrom(other("RUT", "2020-01-01T00:00:00.000Z"));
      const old = store.get("place").book;
      store.mergeFrom(other("MRK", new Date(Date.now() + 1000).toISOString()));
      return [old, store.get("place").book];
    });
    check(
      `${label}: a newer place from another device wins, an older one doesn't`,
      merged.join() === "LEV,MRK",
      merged.join(),
    );
    await go("home");
    await go("read");
    await page.waitForTimeout(400);
    t = await top();
    check(`${label}: and Read opens it`, t.ref === "Mark 3" && Math.abs(t.v - 12) <= 1, JSON.stringify(t));
    check(`${label}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
