// With a journal passcode, the part of a Bible study someone is on now stays open. After finishing it they're asked
// once whether to lock it, and an earlier part opens with the passcode, typed once.
// Run: node tests/e2e/studylock.mjs
import { createHash } from "node:crypto";
import { WELCOMED, chromium, clickClear, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
const DAY = "2026-12-20T00:00:00Z";
const answer = (more) => ({ kind: "devotion", created: DAY, updated: DAY, study: "themes", ...more });
const PASSCODE = createHash("sha256").update("bible-study:1234").digest("hex");
const BASE = {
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
  last: { book: "GEN", chapter: 9 },
};
// An account from before parts could stay open, while they were on Genesis 5–9.
const OLD = {
  ...BASE,
  journalLock: PASSCODE,
  entries: {
    first: answer({ ref: "GEN.2", title: "First part?", text: "garden words" }),
    now: answer({ ref: "GEN.6", title: "This part?", text: "flood words" }),
    unnamed: answer({ ref: "GEN.7", title: "Which study?", text: "loose words", study: undefined }),
    saved: answer({ ref: "GEN.6", title: "Last time?", text: "saved words", walk: "themes-1797000000000" }),
    day: { kind: "day", text: "diary words", created: DAY, updated: DAY },
  },
};

async function open(saved, viewport) {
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
    saved,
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
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")));
  // Closes the app and opens it again at a chapter, so the journal is locked again.
  const reopenAt = async (book, chapter) => {
    await page.evaluate(
      ([b, c]) => {
        const s = JSON.parse(localStorage.getItem("bible-study:v1"));
        localStorage.setItem("bible-study:v1", JSON.stringify({ ...s, last: { book: b, chapter: c } }));
      },
      [book, chapter],
    );
    await page.reload();
    await page.waitForTimeout(700);
    await view("read");
    await page.evaluate(() => (document.querySelector("#devotionBox").open = true));
    await page.waitForTimeout(400);
  };
  // Everything on the page anyone could read, with what's typed in the boxes.
  const words = (sel) =>
    page.evaluate((s) => {
      const el = document.querySelector(s);
      return `${el.innerText} ${[...el.querySelectorAll("textarea")].map((t) => t.value).join(" ")}`;
    }, sel);
  const journal = async () => {
    await view("journal");
    await page.click("#studyJournals [data-study-journal=themes]");
    await page.waitForTimeout(400);
    return words(".study-journal");
  };
  const q = (n) => page.locator("#devotionInner .dv-q").nth(n);
  const type = async (n, text) => {
    const open = q(n).locator("[data-dv-write]:visible, [data-dv-show]:visible");
    if (await open.count()) await clickClear(open);
    await q(n).locator("textarea").fill(text);
    await page.waitForTimeout(600);
  };
  const line = page.locator("#devotionInner .lock-part:visible");
  return { ctx, page, errors, view, state, reopenAt, words, journal, q, type, line };
}

const PRIVATE = /garden words|loose words|saved words|diary words/;

// 1. An older account: only the part they were on opens
async function older([label, viewport]) {
  const says = (what, ok, detail) => check(`${label}: ${what}`, ok, detail);
  const a = await open(OLD, viewport);
  const { page } = a;
  let seen = await a.journal();
  says("the part they were on opens without the passcode", /flood words/.test(seen), seen.slice(0, 300));
  says(
    "nothing else opens by surprise",
    !PRIVATE.test(seen) && /other answers in this study are locked/.test(seen),
  );
  await page.click(".study-journal [data-sj-print]");
  await page.click('[data-how="preview"]');
  seen = await page.textContent(".print-preview");
  says("printing leaves the locked ones out", /flood words/.test(seen) && !PRIVATE.test(seen));
  await page.click(".print-preview-sheet .ws-close");
  says(
    "the Journal page is still locked",
    (await page.isVisible("#journalList .keypad")) &&
      !PRIVATE.test(await page.innerHTML("#view-journal, #view-books")),
  );

  // Going back to an earlier part, or closing the app there, never opens it
  await a.reopenAt("GEN", 4);
  says(
    "an earlier part stays locked when someone goes back to it",
    !PRIVATE.test(await a.words("#devotionInner")) &&
      (await a.state()).entries["dv-now-themes"].at === "GEN.9",
  );
  await a.type(0, "added while locked");
  says("writing there doesn't open it", (await a.state()).entries["dv-now-themes"].at === "GEN.9");
  seen = await a.journal();
  says("and the journal still hides it", !/garden words|added while locked/.test(seen));

  // The passcode, once, opens everything
  await page.click(".study-journal .wr-locked");
  for (const n of "1234") await page.click(`.study-journal [data-kp="${n}"]`);
  await page.waitForTimeout(400);
  seen = await a.words(".study-journal");
  says("the passcode opens every part at once", /garden words/.test(seen) && /saved words/.test(seen));
  says(
    "the window fits",
    await page.evaluate(() => {
      const el = document.querySelector(".study-journal");
      return el.scrollWidth <= el.clientWidth + 1;
    }),
  );
  await page
    .locator(".study-journal .sj-page", { hasText: "garden words" })
    .locator("[data-lock-part=open]")
    .click();
  await page.click(".study-journal .ws-close");
  await a.view("read");
  await a.view("journal");
  says(
    "it isn't asked for again",
    !(await page.$("#view-journal .keypad:visible, #view-books .keypad:visible")),
  );
  await page.click(".lock-now");
  await a.view("read");
  says(
    "locking again hides what's locked",
    !/loose words|saved words|diary words/.test(await a.words("body")),
  );
  await a.reopenAt("GEN", 9);
  seen = await a.journal();
  says("a part they left open stays open", /garden words/.test(seen) && /flood words/.test(seen));
  const kept = (await a.state()).entries;
  says(
    "every older answer is untouched",
    Object.entries(OLD.entries).every(
      ([id, e]) => JSON.stringify(kept[id]) === JSON.stringify(JSON.parse(JSON.stringify(e))),
    ),
  );
  says("no page errors", !a.errors.length, a.errors.join(" | "));
  await a.ctx.close();
}

// 2. Someone with a passcode who starts fresh, finishes a part and moves on
async function fresh() {
  const says = (what, ok, detail) => check(`starting out: ${what}`, ok, detail);
  const a = await open(
    { ...BASE, journalLock: PASSCODE, last: { book: "GEN", chapter: 4 } },
    { width: 390, height: 844 },
  );
  const { page, line } = a;
  await a.reopenAt("GEN", 4);
  await a.type(0, "my first answer");
  says("nothing is asked before it's finished", !(await line.count()));
  await a.reopenAt("GEN", 4);
  says(
    "the answer is there the next time, with no passcode",
    (await a.q(0).locator("textarea").inputValue()) === "my first answer",
  );
  await a.type(0, "my changed answer");
  const texts = async () => Object.values((await a.state()).entries).map((e) => e.text);
  says(
    "and it can be changed",
    (await texts()).includes("my changed answer") && !(await texts()).includes("my first answer"),
  );
  await clickClear(page.locator("#devotionInner .dv-finish"));
  await page.waitForTimeout(300);
  says(
    "finishing asks whether to lock it",
    /Lock this part of your journal\?/.test(await line.textContent()),
  );
  await line.locator("[data-lock-part=open]").click();
  await page.waitForTimeout(300);
  says("leaving it open is remembered, and not asked again", /stays open/.test(await line.textContent()));
  await line.locator("[data-lock-part=locked]").click();
  await page.waitForTimeout(300);
  says(
    "locking it hides the answers right away",
    !/my changed answer/.test(await a.words("#devotionInner")) &&
      /opens with your passcode/.test(await line.textContent()),
  );
  says("only the passcode can open it again", !(await line.locator("button").count()));
  await clickClear(page.locator("#devotionInner .dv-finish"));
  await page.waitForTimeout(300);
  says("undoing the check doesn't open it", !/my changed answer/.test(await a.words("#devotionInner")));

  // The next part becomes the one they're on. The one after it leaves that one locked, without being asked.
  await a.reopenAt("GEN", 9);
  await a.type(0, "second part");
  await a.reopenAt("GEN", 9);
  says("the next part opens as they go", /second part/.test(await a.words("#devotionInner")));
  await a.reopenAt("GEN", 14);
  await a.type(0, "third part");
  await a.reopenAt("GEN", 9);
  says(
    "a part they've moved on from needs the passcode",
    !/second part/.test(await a.words("#devotionInner")),
  );
  says("no page errors", !a.errors.length, a.errors.join(" | "));
  await a.ctx.close();
}

// 3. Without a passcode everything is open, and nothing is asked
async function noPasscode() {
  const says = (what, ok, detail) => check(`no passcode: ${what}`, ok, detail);
  const a = await open({ ...OLD, journalLock: "" }, { width: 390, height: 844 });
  const seen = await a.journal();
  says(
    "every part is open",
    /garden words/.test(seen) && /flood words/.test(seen) && /saved words/.test(seen),
  );
  says("nothing is said about locks", !/lock|passcode/i.test(seen), seen.match(/.*lock.*/i)?.[0]);
  says("no page errors", !a.errors.length, a.errors.join(" | "));
  await a.ctx.close();
}

try {
  await Promise.all([
    older(["small phone", { width: 320, height: 640 }]),
    older(["iPad sideways", { width: 1133, height: 744 }]),
    fresh(),
    noPasscode(),
  ]);
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
if (stopped) console.log(stopped.message);
finish(stopped);
