// The devotional: the card under Quick check, answers that save by themselves, Delete with Undo, copies
// in the Journal and Notes, the passcode, and writing all of it in the split screen.
// Run: node tests/e2e/devotional.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const VERSES = Array.from(
  { length: 23 },
  (_, i) =>
    `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Verse words ${"here and there ".repeat(9)}</p>`,
).join("");
const SAVED = {
  apiBibleKey: "k",
  nasbBibleId: "x",
  setup: { done: true },
  merryChristmas: true,
  wordTipSeen: true,
  buddyMet: true,
  last: { book: "RUT", chapter: 2 },
};

const site = await serve();
const browser = await chromium.launch();
let stopped = null;

async function run([label, viewport]) {
  const ctx = await browser.newContext({ viewport, hasTouch: true });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: VERSES } } }));
  await ctx.addInitScript((s) => {
    if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", JSON.stringify(s));
  }, SAVED);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const says = (what, ok, detail) => check(`${label}: ${what}`, ok, detail);
  const saved = async () =>
    Object.values(
      await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).entries || {}),
    ).filter((e) => !e.deleted);
  const answers = async () => (await saved()).filter((e) => e.kind === "devotion").map((e) => e.text);
  const view = async (v) => {
    await page.evaluate((x) => document.querySelector(`.tabbar [data-view=${x}]`).click(), v);
    await page.waitForTimeout(400);
  };
  const go = async (dir) => {
    await page.evaluate((d) => document.querySelector(d).click(), dir);
    await page.waitForTimeout(700);
  };

  await page.goto(site.url);
  await page.waitForTimeout(700);
  await view("read");
  await page.waitForTimeout(500);

  // 1. The card, right below Quick check
  says(
    "the Devotional card is right below Quick check",
    await page.evaluate(() => document.querySelector("#triviaBtn").nextElementSibling.id === "devotionBox"),
  );
  await page.click("#devotionBox summary");
  says("it opens with questions", (await page.$$("#devotionInner .dv-q textarea")).length === 5);

  // 2. Answers save by themselves
  await page.fill("#devotionInner .dv-q >> nth=0 >> textarea", "Extra tomatoes, and an hour on Saturday.");
  await page.fill("#devotionInner .dv-q >> nth=3 >> textarea", "The day I met my best friend.");
  await page.waitForTimeout(600);
  says("two answers save", (await answers()).length === 2, JSON.stringify(await answers()));
  says("the card counts them", /2 answers/.test(await page.textContent("#devotionHint")));
  says("they aren't counted as notes on the chapter", !(await page.isVisible("#myNotesHere")));

  // 3. Delete, and Undo
  const second = page.locator("#devotionInner .dv-q").nth(3);
  await second.locator(".dv-trash").click();
  says("🗑 asks with a red Delete first", (await answers()).length === 2);
  await second.locator(".wr-gone").click();
  says("Delete takes it away", (await answers()).length === 1);
  await second.locator("[data-undo]").click();
  says(
    "Undo brings it back",
    (await answers()).length === 2 && (await second.locator("textarea").inputValue()).startsWith("The day"),
  );

  // 4. Copies in the Journal and Notes, once each
  await page.click('#devotionInner [data-dv-copy="day"]');
  await page.click('#devotionInner [data-dv-copy="day"]');
  await page.click('#devotionInner [data-dv-copy="note"]');
  const copies = (await saved()).filter((e) => e.title === "Ruth 2 devotional");
  says(
    "one copy each in Journal and Notes",
    copies
      .map((e) => e.kind)
      .sort()
      .join() === "day,note",
  );
  says("with the questions and the answers", /\*\*.+\?\*\*\nExtra tomatoes/.test(copies[0].text));
  await page.fill("#devotionInner .dv-q >> nth=1 >> textarea", "Good morning goes a long way.");
  await page.click('#devotionInner [data-dv-copy="day"]');
  const day = (await saved()).filter((e) => e.kind === "day");
  says("adding again updates the same copy", day.length === 1 && /Good morning/.test(day[0].text));

  // 5. Quick check is one tap away, and ✕ closes the card
  await page.click('#devotionInner [data-dv="check"]');
  await page.waitForTimeout(400);
  says("Quick check opens from there", await page.isVisible("#trivia[open]"));
  await page.click("#triviaClose");
  await page.evaluate(() => document.querySelector("#devotionInner .dv-q:last-of-type").scrollIntoView());
  await page.click('#devotionInner [data-dv="close"]');
  says("✕ closes it", !(await page.$eval("#devotionBox", (d) => d.open)));

  // 6. A chapter without one has no card; coming back, the answers are there. A half-typed one is kept.
  await page.click("#devotionBox summary");
  await page.locator("#devotionInner .dv-q textarea").nth(2).pressSequentially("Kind");
  await go("#nextCh");
  says("Ruth 3 has no card yet", !(await page.isVisible("#devotionBox")));
  await go("#prevCh");
  await page.click("#devotionBox summary");
  says(
    "back on Ruth 2 the answers are there, the half-typed one too",
    (await page.$$eval(
      "#devotionInner textarea",
      (all) => all.map((t) => t.value).filter(Boolean).length,
    )) === 4,
  );

  // 7. The split screen: devotional
  await page.click("#splitBtn");
  await page.waitForTimeout(400);
  await page.selectOption(".sp-pick", "devotional");
  await page.waitForTimeout(300);
  says("split screen shows the devotional", (await page.$$(".split-pane .dv-q")).length === 5);
  await page.locator(".split-pane .dv-q textarea").nth(4).fill("Call my sister.");
  await page.waitForTimeout(600);
  says("and saves answers", (await answers()).includes("Call my sister."));
  says("the Bible text is still beside it", await page.isVisible("#reader"));

  // 8. The split screen: notes and journal
  await page.selectOption(".sp-pick", "notes");
  await page.fill("#spText", "Boaz notices people.");
  await page.click(".split-pane .wr-save");
  await page.waitForTimeout(200);
  says(
    "a note typed in the split screen saves on the chapter",
    (await saved()).some((e) => e.kind === "note" && e.text === "Boaz notices people." && e.ref === "RUT.2"),
  );
  says("and joins the list", /Boaz notices/.test(await page.textContent(".sp-written")));
  await page.click(".sp-written .wr-row:has-text('Boaz')");
  await page.waitForTimeout(500);
  says("tapping it opens it to change", await page.isVisible(".split-pane .entry-editor"));
  await page.evaluate(() => document.querySelector(".split-pane #entryCancel").click());
  await page.click(".sp-written .wr-line:has-text('Boaz') .wr-trash");
  await page.click(".sp-written .wr-line:has-text('Boaz') .wr-gone");
  says("🗑 deletes it", !(await saved()).some((e) => e.text === "Boaz notices people."));
  await page.click(".sp-written [data-undo]");
  says(
    "Undo brings it back",
    (await saved()).some((e) => e.text === "Boaz notices people."),
  );
  await page.selectOption(".sp-pick", "journal");
  await page.fill("#spText", "A quiet morning.");
  await page.click(".sp-x");
  await page.waitForTimeout(300);
  says(
    "a journal entry is kept when the split screen closes",
    (await saved()).some((e) => e.kind === "day" && e.text === "A quiet morning."),
  );

  // 9. Everything I've written has the answers; the Journal page has only the copy
  await view("journal");
  says(
    "the Journal page lists the copy, not each answer",
    !/💭/.test(await page.textContent("#journalList")) &&
      /Ruth 2 devotional/.test(await page.textContent("#journalList")),
  );
  await page.click("#diaryToday [data-written]");
  says("Everything I've written has the answers", /Devotional/.test(await page.textContent("#wrList")));
  await page.click(".written-sheet .ws-close");

  // 10. With the journal locked, the questions show but not the answers, here or in the split screen
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("bible-study:v1"));
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({ ...s, journalLock: "x", lockJournal: true, savedAt: "2999" }),
    );
  });
  await page.reload();
  await page.waitForTimeout(700);
  await view("read");
  await page.waitForTimeout(500);
  await page.evaluate(() => (document.querySelector("#devotionBox").open = true));
  const text = await page.textContent("#devotionBox");
  says(
    "locked: questions without answers",
    /Boaz greets/.test(text) &&
      !/tomatoes/.test(await page.innerHTML("#devotionBox")) &&
      !(await page.$("#devotionInner textarea")) &&
      /locked/.test(text),
  );
  await page.click("#splitBtn");
  await page.selectOption(".sp-pick", "journal");
  says("locked: no journal in the split screen", !(await page.$("#spText")));

  says(
    "nothing slides sideways",
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  says("no errors", !errors.length, errors.join("; "));
  await ctx.close();
}

try {
  await Promise.all(
    [
      ["small phone", { width: 320, height: 640 }],
      ["phone", { width: 390, height: 844 }],
      ["iPad", { width: 744, height: 1133 }],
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
