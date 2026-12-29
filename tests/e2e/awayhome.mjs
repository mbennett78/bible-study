// After an hour with nobody using it, the app goes back to Home, whether it was left open or
// put away. Read then opens the same verse, and nothing typed or half played is lost.
// Run: node tests/e2e/awayhome.mjs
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
    await ctx.addInitScript(() => {
      if (!localStorage.getItem("bible-study:v1"))
        localStorage.setItem(
          "bible-study:v1",
          JSON.stringify({
            apiBibleKey: "k",
            nasbBibleId: "x",
            setup: { done: true },
            bereanOffered: true,
            wordTipSeen: true,
            last: { book: "ROM", chapter: 8 },
          }),
        );
      // Speech that keeps going until stopped, like a long chapter being read aloud.
      Object.defineProperty(window, "speechSynthesis", {
        configurable: true,
        value: {
          speak: (u) => setTimeout(() => u.onstart?.({}), 5),
          cancel() {},
          getVoices: () => [],
          addEventListener() {},
        },
      });
      window.SpeechSynthesisUtterance = function (t) {
        this.text = t;
      };
      window.__hidden = false;
      Object.defineProperty(document, "visibilityState", {
        configurable: true,
        get: () => (window.__hidden ? "hidden" : "visible"),
      });
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const asked = [];
    page.on("dialog", (d) => {
      asked.push(d.message());
      d.dismiss();
    });
    await page.clock.install();
    await page.goto(site.url);
    await page.waitForTimeout(900);
    const go = async (v) => {
      await page.evaluate((v) => document.querySelector(`.tabbar [data-view=${v}]`).click(), v);
      await page.waitForTimeout(500);
    };
    const view = () => page.evaluate(() => document.body.dataset.view);
    const touch = () => page.evaluate(() => window.dispatchEvent(new Event("pointerdown")));
    const leave = async (mins) => {
      await page.clock.fastForward(mins * 60e3);
      await page.waitForTimeout(300);
    };
    // Put away: a phone's timers stop, so only the clock moves on.
    const putAway = async (mins) => {
      await page.evaluate(() => {
        window.__hidden = true;
        document.dispatchEvent(new Event("visibilitychange"));
      });
      await leave(mins);
      await page.evaluate(() => {
        window.__hidden = false;
        document.dispatchEvent(new Event("visibilitychange"));
      });
      await page.waitForTimeout(300);
    };
    const top = () =>
      page.evaluate(() => {
        const t = Math.max(0, document.querySelector(".topbar").getBoundingClientRect().bottom);
        return {
          ref: document.querySelector("#refLabel").textContent,
          v: Number(
            [...document.querySelectorAll("#reader [data-number]")].find(
              (m) => m.getBoundingClientRect().top >= t,
            ).dataset.number,
          ),
        };
      });
    const tabs = () => page.evaluate(() => document.querySelector("#passBar").innerText);

    // Left open on a chapter.
    await go("read");
    await page.evaluate(() => {
      const m = document.querySelector('#reader [data-number="20"]');
      scrollTo(0, scrollY + m.getBoundingClientRect().top - 150);
    });
    await page.waitForTimeout(1100);
    const before = await top(),
      open = await tabs();
    await touch();
    await leave(45);
    check(`${label}: 45 minutes without a touch stays on the chapter`, (await view()) === "read");
    await touch();
    await leave(45);
    check(`${label}: a touch starts the hour again`, (await view()) === "read");
    await leave(20);
    check(
      `${label}: an hour without a touch goes to Home`,
      (await view()) === "home" &&
        (await page.isVisible("#view-home")) &&
        (await page.evaluate(() => scrollY === 0)),
    );
    await go("read");
    let now = await top();
    check(
      `${label}: Read opens the same verse`,
      now.ref === before.ref && Math.abs(now.v - before.v) <= 1,
      JSON.stringify({ before, now }),
    );
    check(`${label}: with the same open passages`, (await tabs()) === open);

    // Put away and opened again.
    await touch();
    await putAway(50);
    check(`${label}: opened again after 50 minutes, still on the chapter`, (await view()) === "read");
    await putAway(61);
    check(`${label}: opened again after an hour, it's on Home`, (await view()) === "home");
    await go("read");
    now = await top();
    check(
      `${label}: and Read opens the same verse`,
      now.ref === before.ref && Math.abs(now.v - before.v) <= 1,
      JSON.stringify({ before, now }),
    );

    // Read aloud is use, even with nobody touching it.
    await page.click("#playBtn");
    await page.waitForTimeout(200);
    for (let i = 0; i < 3; i++) await leave(40);
    check(
      `${label}: two hours of Read aloud keeps going`,
      (await view()) === "read" &&
        (await page.evaluate(
          () => document.querySelector("#playBtn").getAttribute("aria-pressed") !== "false",
        )),
    );
    await page.click("#playBtn");
    await leave(30);
    check(`${label}: the hour starts when it stops`, (await view()) === "read");
    await leave(35);
    check(`${label}: then it goes to Home`, (await view()) === "home");

    // A note left half written, with the cursor still in it.
    await go("read");
    await page.evaluate(() => {
      document.querySelector("#journalBox").open = true;
      document.querySelector('#journalBox [data-add="note"]').click();
    });
    await page.click("#entryRich");
    await page.keyboard.type("Nothing can separate us");
    await leave(45);
    await page.keyboard.type(" from the love of God.");
    await leave(45);
    check(`${label}: typing is use`, (await view()) === "read");
    await leave(20);
    check(`${label}: a note untouched for an hour doesn't hold it`, (await view()) === "home");
    check(
      `${label}: the note is saved`,
      await page.evaluate(() =>
        localStorage.getItem("bible-study:v1").includes("Nothing can separate us from the love of God."),
      ),
    );
    await go("read");
    check(
      `${label}: and still open where it was`,
      /from the love of God/.test(await page.textContent("#entryRich")),
    );

    // A question for the study buddy, typed but not sent.
    await page.evaluate(() => document.querySelector(".buddy:not(.buddy-inline)").click());
    await page.waitForTimeout(700);
    if (await page.$eval("#chatSheet", (d) => d.open)) {
      await page.fill("#partnerQ", "Who wrote Romans?");
      await page.evaluate(() => navigator.serviceWorker.dispatchEvent(new Event("controllerchange")));
      await leave(61);
      check(
        `${label}: the chat closes and the app goes to Home`,
        (await view()) === "home" && !(await page.$("dialog[open]")),
      );
      await leave(30);
      check(
        `${label}: the question is still there`,
        (await page.inputValue("#partnerQ")) === "Who wrote Romans?",
      );
      await page.evaluate(() => {
        document.querySelector("#partnerQ").value = "";
      });
    } else check(`${label}: the chat opens`, false);

    // An unfinished game waits; its opening screen doesn't.
    await page.evaluate(() => document.querySelector(".tabbar .games-entry").click());
    await page.waitForTimeout(300);
    await page.$eval('dialog.quest [data-mode="solo"]', (b) => b.click());
    await page.waitForTimeout(300);
    await touch();
    await leave(61);
    check(
      `${label}: an unfinished game stays on screen`,
      (await page.$eval("dialog.quest", (d) => d.open)) && !asked.length,
    );
    await page.$eval("dialog.quest", (d) => d.close());
    await page.evaluate(() => document.querySelector("#menuBtn")?.click());
    await page.waitForTimeout(200);
    await touch();
    await leave(61);
    check(
      `${label}: an open menu closes and Home shows`,
      (await view()) === "home" && !(await page.$("dialog[open]")),
    );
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
