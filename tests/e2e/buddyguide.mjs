// Buddy grows, part 1: he welcomes them back once a day on Home and offers to pick up where
// they left off (never over the Bible), knows the date and season, answers "where is..." app
// questions without the internet and shows them the spot, and suggests a stretch after 30 minutes.
// Run: node tests/e2e/buddyguide.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({
      json: {
        data: {
          content:
            '<p><span class="v" data-number="1">1</span>In the beginning God created the heavens and the earth.</p>',
        },
      },
    }),
  );
  await ctx.addInitScript(() => {
    if (!sessionStorage.getItem("seeded")) {
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({
          apiBibleKey: "k",
          nasbBibleId: "x",
          setup: { done: true },
          show: { buddyvisits: true },
          name: "Mary",
          buddyName: "Buddy",
          last: { book: "GEN", chapter: 12 },
          visits: { "GEN.12": { count: 1, last: "2026-11-20T15:00:00", dates: [] } },
          studyWelcomed: { general: "2099", chronological: "2099", themes: "2099", audience: "2099" },
          activePath: "chronological",
          lastOpenAt: new Date("2026-11-21T15:00:00").getTime(),
        }),
      );
      sessionStorage.setItem("seeded", "1");
    }
    Math.random = () => 0.6;
  });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date("2026-11-24T14:00:00") });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(900);
  const bubble = () => page.$eval(".buddy-say", (el) => (el.hidden ? "" : el.textContent));

  // Coming back after days away: no "Welcome back" window, and Buddy doesn't say it either.
  let said = "";
  for (let i = 0; i < 6; i++) {
    await page.clock.runFor(10000);
    said += ` ${await bubble()}`;
  }
  check(
    "no welcome back message when they return",
    !/welcome back/i.test(said) && !(await page.$("dialog[open]")),
    said,
  );
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await page.waitForTimeout(500);
  const at = await page.evaluate(() => ({
    view: document.body.dataset.view,
    last: JSON.parse(localStorage.getItem("bible-study:v1")).last,
  }));
  check(
    "Read takes them right back to Genesis 12",
    at.view === "read" && at.last.book === "GEN" && at.last.chapter === 12,
    JSON.stringify(at),
  );
  await page.evaluate(() => document.querySelector(".tabbar [data-view=home]").click());
  await page.waitForTimeout(300);

  // App questions: answered right away, with a button to the spot.
  await page.tap(".buddy");
  await page.waitForTimeout(500);
  await page.fill("#partnerQ", "Where do I change the text size?");
  await page.click("#partnerGo");
  await page.waitForTimeout(300);
  const ans = await page.$$eval("#chatLog .chat-row.them", (r) => r.at(-1)?.textContent || "");
  check(
    "he answers an app question without looking it up",
    /Text size is in Settings/.test(ans) && !(await page.$("#chatLog .typing")),
    ans,
  );
  await page.click("#chatLog .chat-show");
  await page.waitForTimeout(700);
  check(
    "Show me opens Settings and points at the text size",
    (await page.evaluate(() => document.body.dataset.view === "settings")) &&
      Boolean(await page.$(".buddy-point")) &&
      !(await page.$eval("#chatSheet", (d) => d.open)),
  );
  const inView = await page.$eval(".buddy-point", (el) => {
    const r = el.getBoundingClientRect();
    return r.top >= 0 && r.bottom <= innerHeight;
  });
  check("the spot he points at is on screen", inView);

  await page.tap(".buddy");
  await page.waitForTimeout(500);
  await page.fill("#partnerQ", "what day is it?");
  await page.click("#partnerGo");
  await page.waitForTimeout(300);
  const day = await page.$$eval("#chatLog .chat-row.them", (r) => r.at(-1)?.textContent || "");
  check("he knows the date", /Tuesday, November 24, 2026/.test(day), day);
  await page.fill("#partnerQ", "how do I play the game?");
  await page.click("#partnerGo");
  await page.waitForTimeout(300);
  await page.click("#chatLog .chat-row.them:last-child .chat-show");
  await page.waitForTimeout(500);
  check(
    "Let's play opens Bible Spin",
    await page.evaluate(() =>
      [...document.querySelectorAll("dialog[open]")].some((d) => /spin|jewel|player/i.test(d.textContent)),
    ),
  );
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));

  // Everyday questions: each answer has a tap that goes to the place.
  const askFor = async (q) => {
    await page.evaluate(() => {
      document.querySelectorAll("dialog[open]").forEach((d) => d.close());
      document.querySelector(".tabbar [data-view=home]").click();
    });
    await page.waitForTimeout(200);
    await page.tap(".buddy:not(.buddy-inline)");
    await page.waitForTimeout(400);
    const before = await page.$$eval("#chatLog .chat-row.them", (rows) => rows.length);
    await page.fill("#partnerQ", q);
    await page.click("#partnerGo");
    // Wait for his new answer, so a slow machine doesn't tap the one before it.
    await page.waitForFunction(
      (n) =>
        document.querySelectorAll("#chatLog .chat-row.them").length > n &&
        document.querySelector("#chatLog .chat-row.them:last-child .chat-show"),
      before,
    );
    await page.waitForTimeout(250);
    const seen = await page.$eval("#chatLog .chat-row.them:last-child .chat-show", (b) => {
      const r = b.getBoundingClientRect();
      return b.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
    });
    check(`${q} shows its button without scrolling`, seen);
    await page.click("#chatLog .chat-row.them:last-child .chat-show");
    await page.waitForTimeout(700);
    return page.evaluate(() => ({
      view: document.body.dataset.view,
      chat: document.querySelector("#chatSheet").open,
      open: [...document.querySelectorAll("dialog[open]")].map((d) => d.textContent).join(" "),
      ref: document.querySelector("#view-read .ref-panel, #refPanel, #notes")?.textContent || "",
    }));
  };
  let went = await askFor("where are my notes?");
  check("where are my notes? opens Notes", went.view === "notes" && !went.chat, JSON.stringify(went));
  went = await askFor("I'm lost");
  check("I'm lost goes back to the chapter", went.view === "read" && !went.chat, went.view);
  went = await askFor("how do I print?");
  check("how do I print? opens Notes, where Print is", went.view === "notes", went.view);
  went = await askFor("where are the maps");
  check("where are the maps opens them beside the chapter", went.view === "read", went.view);
  went = await askFor("how do I find a verse");
  check("how do I find a verse opens the search", /What is it about|lost sheep/.test(went.open), went.open);
  await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));

  // After half an hour on screen: a gentle stretch suggestion (not over the Bible).
  await page.evaluate(() => {
    document.querySelector(".tabbar [data-view=home]").click();
    window.__lines = [];
    new MutationObserver(() => {
      const t = document.querySelector(".buddy-say .bs-words, .buddy-say")?.textContent;
      if (t) window.__lines.push(t);
    }).observe(document.querySelector(".buddy-say"), { subtree: true, childList: true, characterData: true });
  });
  let nudge = "";
  for (let i = 0; i < 120 && !nudge; i++) {
    await page.mouse.move(5 + (i % 3), 300);
    await page.evaluate(() => window.dispatchEvent(new Event("wheel")));
    await page.clock.runFor(20000);
    nudge = (await page.evaluate(() => window.__lines)).find((t) => /studying for/.test(t)) || "";
  }
  check(
    "after about 30 minutes he suggests a stretch",
    /studying for 3\d minutes/.test(nudge) && /stretch/.test(nudge),
    nudge ||
      JSON.stringify(
        await page.evaluate(() => [
          window.__lines.slice(-4),
          document.body.dataset.view,
          [...document.querySelectorAll("dialog[open]")].map((d) => d.id || d.className),
        ]),
      ),
  );
  check("no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
} catch (e) {
  stopped = e;
  console.log(e.stack?.split("\n").slice(0, 8).join("\n"));
}
await browser.close();
site.close();
finish(stopped);
