// A place to write under each question, typed or by hand, also while the journal is locked, and a journal for
// each Bible study that gathers the answers. Nothing written before is ever lost or shown while it's locked.
// Run: node tests/e2e/studyjournal.mjs
import { createHash } from "node:crypto";
import { WELCOMED, chromium, clickClear, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
const DAY = "2026-12-20T00:00:00Z";
const answer = (more) => ({ kind: "devotion", created: DAY, updated: DAY, ...more });
// The id an answer is saved under, as in js/screens/devotional.js.
const idOf = (ref, ask) =>
  `dv-${ref}-${[...ask].reduce((h, c) => ((h * 33) ^ c.charCodeAt(0)) >>> 0, 5381).toString(36)}`;
// An account from before there were study journals.
const SAVED = {
  apiBibleKey: "k",
  nasbBibleId: "x",
  setup: { done: true },
  welcomedBack: true,
  studyWelcomed: WELCOMED,
  buddyMet: true,
  wordTipSeen: true,
  style: "masculine",
  lookPicked: true,
  activePath: "themes",
  pathStarted: { themes: DAY },
  pathRead: { themes: { "GEN.6": DAY }, audience: { "MAT.5": DAY } },
  last: { book: "GEN", chapter: 4 },
  journalLock: createHash("sha256").update("bible-study:1234").digest("hex"),
  entries: {
    // They've moved on from Genesis 1–4, so it's locked (tests/e2e/studylock.mjs has the part they're on now)
    "dv-now-themes": { kind: "devotion", text: "", at: "GEN.9", created: DAY, updated: DAY },
    [idOf("part:new-creation", "An older question?")]: answer({
      ref: "GEN.3",
      part: "part:new-creation",
      study: "themes",
      title: "An older question?",
      text: "older words",
    }),
    old2: answer({ ref: "GEN.6", title: "Before studies were named?", text: "flood words" }),
    old3: answer({ ref: "MAT.5", title: "A blessing?", text: "audience words" }),
    old4: answer({ ref: "ROM.8", title: "On no study?", text: "loose words" }),
    old5: answer({
      ref: "PSA.1",
      part: "study:mindset.1",
      study: "themes",
      title: "Short one?",
      text: "short words",
    }),
    old6: answer({
      ref: "GEN.1",
      study: "themes",
      walk: "themes-1797000000000",
      title: "Last time?",
      text: "saved words",
    }),
  },
};

async function run([label, viewport]) {
  const says = (what, ok, detail) => check(`${label}: ${what}`, ok, detail);
  const ctx = await browser.newContext({ viewport, hasTouch: true });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({ json: { data: { content: '<p><span class="v" data-number="1">1</span>Words.</p>' } } }),
  );
  await ctx.addInitScript(
    (s) =>
      localStorage.getItem("bible-study:v1") || localStorage.setItem("bible-study:v1", JSON.stringify(s)),
    SAVED,
  );
  const page = await ctx.newPage(),
    errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(700);
  const view = async (v) => {
    await page.evaluate((x) => document.querySelector(`.tabbar [data-view=${x}]`).click(), v);
    await page.waitForTimeout(500);
  };
  const entries = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).entries);
  const q = (n) => page.locator("#devotionInner .dv-q").nth(n);
  const saved = async (n) => (await entries())[await q(n).getAttribute("data-answer")];
  const type = async (n, words) => {
    await clickClear(q(n).locator("[data-dv-write]"));
    await q(n).locator("textarea").fill(words);
    await page.waitForTimeout(600);
  };
  const drawIn = async (button) => {
    await button.click();
    const b = await page.locator(".ink-stage canvas").boundingBox();
    await page.mouse.move(b.x + 60, b.y + 60);
    await page.mouse.down();
    await page.mouse.move(b.x + 120, b.y + 90, { steps: 5 });
    await page.mouse.up();
    await page.click(".ink-done");
    await page.waitForTimeout(300);
  };
  const fits = async (sel) =>
    page.evaluate((s) => {
      const el = document.querySelector(s);
      return el.scrollWidth <= el.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth;
    }, sel);
  const openDevotional = async () => {
    await view("read");
    await page.evaluate(() => (document.querySelector("#devotionBox").open = true));
    await page.waitForTimeout(400);
  };

  // 1. Locked: they can write, and nothing from before shows
  await openDevotional();
  says(
    "locked: every question has a place to write, and older answers stay hidden",
    (await page.locator("#devotionInner .dv-focus [data-dv-write]:visible").count()) >= 3 &&
      !/older words/.test(await page.innerHTML("#devotionInner")) &&
      /locked/.test(await page.textContent("#devotionInner .wr-locked")),
  );
  await type(0, "first thought");
  says(
    "locked: a new answer saves with its question and its study",
    (await saved(0)).text === "first thought" &&
      (await saved(0)).study === "themes" &&
      (await saved(0)).title === (await q(0).locator(".dv-ask").textContent()),
  );
  await view("home");
  await view("read");
  says(
    "locked: leaving the page puts it out of sight",
    !(await page.evaluate(() =>
      [...document.querySelectorAll("textarea")].some((t) => t.value.includes("first thought")),
    )) && (await q(0).locator(".dv-kept").isVisible()),
  );
  await type(0, "second thought");
  says(
    "locked: writing again adds to it and never replaces it",
    (await saved(0)).text === "first thought\n\nsecond thought",
    (await saved(0)).text,
  );
  await clickClear(q(0).locator(".dv-trash"));
  await clickClear(q(0).locator(".wr-gone"));
  says("locked: Delete takes out only what was just written", (await saved(0)).text === "first thought");
  await drawIn(q(1).locator(".dv-acts [data-dv-hand]"));
  says("by hand: a drawing alone is an answer", (await saved(1)).pics.length === 1 && !(await saved(1)).text);
  await view("journal");
  says(
    "locked: the Journal page asks for the passcode and shows no study journals",
    !(await page.$("[data-study-journal]:visible")) &&
      !/older words|first thought/.test(await page.innerHTML("#view-books")),
  );

  // 2. Unlocked: the four journals, and the older answers each in the right one
  for (const n of "1234") await page.click(`#journalList [data-kp="${n}"]`);
  await page.waitForTimeout(600);
  const counts = await page.evaluate(() =>
    Object.fromEntries(
      [...document.querySelectorAll("#studyJournals button")].map((b) => [
        b.dataset.studyJournal,
        b.querySelector("small").textContent,
      ]),
    ),
  );
  says(
    "a journal for each study, and every older answer in the right one",
    JSON.stringify(counts) ===
      JSON.stringify({
        general: "Nothing yet",
        chronological: "Nothing yet",
        themes: "5 answers",
        audience: "1 answer",
        short: "1 answer",
        other: "1 answer",
      }),
    JSON.stringify(counts),
  );
  says("the Journal page fits", await fits("#studyJournals"));
  for (const [id, words] of [
    ["audience", /Matthew 5–7.*audience words/s],
    ["short", /short words/],
    ["other", /Romans 8.*loose words/s],
    ["general", /Nothing here yet/],
  ]) {
    await page.click(`#studyJournals [data-study-journal=${id}]`);
    await page.waitForTimeout(200);
    says(`the ${id} journal opens`, words.test(await page.textContent(".study-journal")));
    await page.click(".study-journal .ws-close");
  }
  await page.click("#studyJournals [data-study-journal=themes]");
  await page.waitForTimeout(300);
  const book = await page.textContent(".study-journal");
  says(
    "it reads like a workbook: the chapters, what they were about, the question, the answer",
    /Genesis 1–4\s+Coming out of hiding\s*The first four chapters.*An older question\?\s*older words.*first thought.*Genesis 5–9.*flood words.*Saved .*saved words/s.test(
      book,
    ) && (await page.locator(".study-journal .ink-svg").count()) === 1,
    book.slice(0, 600),
  );
  says("the window fits", await fits(".study-journal"));
  const line = page.locator(".study-journal li", { hasText: "first thought" });
  const key = await line.getAttribute("data-sj");
  await line.locator("[data-sj-change]").click();
  await page.fill(".study-journal textarea", "changed in the journal");
  await page.click(".study-journal .ws-close");
  await page.waitForTimeout(300);
  says("an answer can be changed right there", (await entries())[key].text === "changed in the journal");
  await page.click("#studyJournals [data-study-journal=themes]");
  await page.click("[data-sj-print]");
  await page.click('[data-how="preview"]');
  says(
    "it prints by itself, without the buttons",
    /changed in the journal/.test(await page.textContent(".print-preview")) &&
      !(await page.$(".print-preview button")),
  );
  await page.click(".print-preview-sheet .ws-close");

  // 3. Under the question again: the same words, a copy for the notes, delete and Undo
  await openDevotional();
  says(
    "the answer is under its question",
    (await q(0).locator("textarea").inputValue()) === "changed in the journal" &&
      /older words/.test(
        await page.evaluate(() =>
          [...document.querySelectorAll("#devotionInner textarea")].map((t) => t.value).join(),
        ),
      ),
  );
  await clickClear(q(1).locator("[data-dv-show]"));
  await clickClear(q(1).locator("[data-dv-add]"));
  await clickClear(q(1).locator('[data-dv-one="note"]'));
  says(
    "one answer can be added to the notes, drawing and all",
    Object.values(await entries()).some((e) => e.kind === "note" && e.pics?.length === 1) &&
      /Added to your Notes/.test(await q(1).locator(".dv-status").textContent()),
  );
  await clickClear(q(1).locator(".dv-trash"));
  await clickClear(q(1).locator(".wr-gone"));
  await clickClear(q(1).locator("[data-undo]"));
  says("deleting a drawing can be undone", (await saved(1)).pics.length === 1);
  await clickClear(q(0).locator("[data-dv-show]"));
  await clickClear(q(0).locator("[data-study-journal]"));
  await page.waitForTimeout(300);
  says("Saved leads to the study's journal", await page.isVisible(".study-journal"));
  await page.click(".study-journal .ws-close");
  says("the page still fits", await fits("#devotionInner"));
  const now = await entries();
  says(
    "every older answer is untouched",
    Object.entries(SAVED.entries).every(([id, e]) => JSON.stringify(now[id]) === JSON.stringify(e)),
  );
  says("no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
}

try {
  await Promise.all(
    [
      ["small phone", { width: 320, height: 640 }],
      ["Duo", { width: 669, height: 951 }],
      ["iPad sideways", { width: 1133, height: 744 }],
    ].map(run),
  );
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
if (stopped) console.log(stopped.message);
finish(stopped);
