// The Kids' Bible for a while: a menu beside the book's name switches a grown-up look to the Kids' Bible and back.
// Their look, place and way of reading are kept, and a passcode locks again on the way in.
// Run: node tests/e2e/kidsvisit.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;

const words = Array.from(
  { length: 30 },
  (_, i) =>
    `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Words of verse ${i + 1}. ${"More words here. ".repeat(6)}</p>`,
).join("");
const saved = {
  apiBibleKey: "k",
  nasbBibleId: "x",
  nasbLabel: "NASB 2020",
  extraBibles: [{ id: "kjv", label: "KJV" }],
  version: "B:kjv",
  setup: { done: true },
  tourSeen: true,
  wordTipSeen: true,
  welcomedBack: true,
  buddyMet: true,
  lookPicked: true,
  lookPickedAt: "2026-11-01T00:00:00.000Z",
  style: "chapel",
  graphics: "simple",
  readMode: "split",
  last: { book: "ROM", chapter: 8 },
  place: { book: "ROM", chapter: 8, v: 1, at: "2026-11-02T00:00:00.000Z" },
  journalLock: "x",
  lockNotes: true,
  entries: { a: { kind: "note", text: "Private words", created: "2026-11-02", updated: "2026-11-02" } },
};
const KEPT = ["style", "lookPickedAt", "graphics", "readMode", "version", "last", "passTabs"];

async function openApp(viewport, changes = {}) {
  const ctx = await browser.newContext({ viewport, serviceWorkers: "block" });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: words } } }));
  await ctx.addInitScript(
    (s) => localStorage.getItem("bible-study:v1") || localStorage.setItem("bible-study:v1", s),
    JSON.stringify({ ...saved, ...changes }),
  );
  const page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(800);
  return { ctx, page, errors };
}

const menu = ".type-switch select",
  versions = ".version-switch select";
const look = (page) => page.evaluate(() => document.documentElement.dataset.style);
const own = (page) =>
  page.evaluate((keys) => {
    const s = JSON.parse(localStorage.getItem("bible-study:v1"));
    const tabs = s.passTabs?.list.map(({ book, chapter, v }) => [book, chapter, v]);
    return JSON.stringify([keys.map((k) => (k === "passTabs" ? tabs : s[k])), Object.keys(s.visits)]);
  }, KEPT);
const topVerse = (page) =>
  page.evaluate(async () => {
    const { verseInView } = await import("./js/screens/passage-picker.js");
    return verseInView();
  });
const read = async (page) => {
  await page.click(".tabbar [data-view=read]");
  await page.waitForTimeout(900);
};

async function switching(size, viewport) {
  const { ctx, page, errors } = await openApp(viewport);
  const say = (what, ok, detail) => check(`${size}: ${what}`, ok, detail);
  const seen = (sel) => page.locator(`${sel} >> visible=true`).count();
  await read(page);
  const topBar = () =>
    page.$$eval("#refButton, .type-switch, .version-switch", (all) =>
      all
        .map((x) => x.getBoundingClientRect())
        .map(({ left, right, top, bottom }) => [left, right, (top + bottom) / 2]),
    );
  const inOrder = ([book, type, version]) =>
    book[1] <= type[0] && type[1] <= version[0] && [type, version].every((x) => Math.abs(x[2] - book[2]) < 4);
  say("the book, Adult or Kids, and the version are side by side", inOrder(await topBar()));
  say("the version menu has only versions", !/Kids/.test(await page.locator(versions).textContent()));
  await page.evaluate(async () => (await import("./js/screens/passage-picker.js")).goToVerse(12));
  await page.waitForTimeout(1500);
  const before = await own(page),
    verse = await topVerse(page);
  await page.selectOption(menu, "kids");
  await page.waitForTimeout(900);
  say("one tap shows the Kids' Bible", (await look(page)) === "animated");
  say("at the same chapter", /Romans 8/.test(await page.innerText("#refLabel")));
  say(
    "as the Animated Bible, with its pictures moving",
    (await page.getAttribute('[data-readmode="study"]', "aria-pressed")) === "true" &&
      (await page.evaluate(() => document.documentElement.dataset.graphics)) === "full",
  );
  say("the same three are at the top", inOrder(await topBar()));
  say("the menu has just the two Bibles", (await page.innerText(menu)).trim() === "Adult Bible\nKids' Bible");
  say(
    "its name fits, and nothing in the top bar overlaps",
    await page.evaluate(() => {
      const pill = document.querySelector(".pick-now");
      const boxes = [...document.querySelectorAll(".top-actions > *")]
        .filter((x) => x.offsetWidth)
        .map((x) => x.getBoundingClientRect());
      return (
        pill.scrollWidth <= pill.clientWidth + 1 &&
        boxes.every((b, i) => b.right <= innerWidth && (!i || b.left >= boxes[i - 1].right - 1))
      );
    }),
  );
  say(
    "Journal and Notes step aside",
    !(await seen(".tabbar [data-view=journal], .tabbar [data-view=notes], .tabbar [data-view=teaching]")) &&
      (await seen(".tabbar [data-view=home]")),
  );

  // The child reads on somewhere else; the app is closed and opened again
  await page.evaluate(async () => (await import("./js/screens/open-passages.js")).goPassage("JON", 1));
  await page.waitForTimeout(700);
  say("nothing of theirs changed", (await own(page)) === before, `${await own(page)} was ${before}`);
  await page.reload();
  await page.waitForTimeout(900);
  say("opening the app again is still the Kids' Bible", (await look(page)) === "animated");
  await read(page);
  say("where the child was", /Jonah 1/.test(await page.innerText("#refLabel")));

  await page.selectOption(menu, "adult");
  await page.waitForTimeout(1500);
  say("Adult Bible brings back their look", (await look(page)) === "chapel");
  say("and their chapter", /Romans 8/.test(await page.innerText("#refLabel")));
  say(
    "at their verse",
    Math.abs((await topVerse(page)) - verse) <= 1,
    `${await topVerse(page)}, was ${verse}`,
  );
  say("everything else is as it was", (await own(page)) === before, `${await own(page)} was ${before}`);
  say(
    "their version, split screen and still pictures are back",
    (await page.inputValue(versions)) === "B:kjv" &&
      (await seen("#splitPane")) &&
      (await page.evaluate(() => document.documentElement.dataset.graphics)) === "simple",
  );
  say(
    "Journal and Notes are back",
    (await seen(".tabbar [data-view=journal], .tabbar [data-view=notes]")) === 2,
  );
  say("no errors", !errors.length, errors.join());
  await ctx.close();
}

// The passcode, the hour, and someone whose own look is For kids.
async function around() {
  const viewport = { width: 390, height: 844 };
  const passcode = await openApp(viewport);
  let { page } = passcode;
  const locked = () =>
    page.evaluate(async () => (await import("./js/screens/journal-lock.js")).openEntries().length === 0);
  await page.evaluate(async () => {
    const lock = await import("./js/screens/journal-lock.js");
    await lock.saveJournalCode("1234");
    const pad = lock.unlockForm("notes");
    document.body.append(pad);
    for (const k of ["1", "2", "3", "4", "✓"]) pad.querySelector(`[data-kp="${k}"]`).click();
    await new Promise((done) => setTimeout(done, 300));
    pad.remove();
  });
  check("the passcode was typed, so notes are open", !(await locked()));
  await read(page);
  await page.selectOption(menu, "kids");
  await page.waitForTimeout(700);
  check("going to the Kids' Bible locks them again", await locked());
  await page.selectOption(menu, "adult");
  await page.waitForTimeout(700);
  check("and they're still locked back in the Adult Bible", await locked());

  await page.selectOption(menu, "kids");
  await page.waitForTimeout(500);
  await page.click("#gearBtn");
  await page.fill("#setFind", "notes");
  check("Find in Settings offers no notes", !/My notes/.test(await page.innerText("#setFound")));
  await page.fill("#setFind", "adult bible");
  await page.click("#setFound button");
  await page.waitForTimeout(700);
  check("but finds the way back", (await look(page)) === "chapel");

  await read(page);
  await page.selectOption(menu, "kids");
  await page.waitForTimeout(500);
  await page.goto(`${site.url}404.html`); // closed, and opened again more than an hour later
  await page.evaluate(() => {
    const v = JSON.parse(localStorage.getItem("bible-study:v1:kids-visit"));
    v.at = new Date(Date.now() - 61 * 60e3).toISOString();
    localStorage.setItem("bible-study:v1:kids-visit", JSON.stringify(v));
  });
  await page.goto(site.url);
  await page.waitForTimeout(800);
  check("after an hour it opens on their own Bible", (await look(page)) === "chapel");
  check("no errors with a passcode", !passcode.errors.length, passcode.errors.join());
  await passcode.ctx.close();

  const kids = await openApp(viewport, { style: "animated" });
  page = kids.page;
  await read(page);
  check(
    "someone whose own look is For kids sees no Adult or Kids menu",
    !(await page.isVisible(".type-switch")) && (await page.isVisible(".version-switch")),
  );
  await page.click("#gearBtn");
  await page.fill("#setFind", "adult bible");
  check("and Find offers them no Adult Bible", !/Adult Bible/.test(await page.innerText("#setFound")));
  await kids.ctx.close();
}

try {
  await Promise.all([
    switching("phone", { width: 390, height: 844 }),
    switching("small phone", { width: 320, height: 568 }),
    switching("iPad", { width: 820, height: 1180 }),
    switching("computer", { width: 1366, height: 900 }),
    around(),
  ]);
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
