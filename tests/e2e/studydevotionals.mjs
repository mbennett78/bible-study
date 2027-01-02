// Devotionals on the Bible study page: one in every part, answered right there; the answers stay with the
// part, gather in "My answers in this study", and match the ones under a chapter.
// Run: node tests/e2e/studydevotionals.mjs
import { WELCOMED, chromium, serve, check, finish } from "./harness.mjs";

const SAVED = {
  apiBibleKey: "k",
  nasbBibleId: "x",
  setup: { done: true },
  buddyMet: true,
  wordTipSeen: true,
  style: "chapel",
  lookPicked: true,
  studyWelcomed: WELCOMED,
  activePath: "chronological",
  pathStarted: { chronological: "2026-11-20T00:00:00Z" },
  pathRead: { chronological: { "GEN.1": "2026-11-20T00:00:00Z", "GEN.2": "2026-11-20T00:00:00Z" } },
  last: { book: "GEN", chapter: 1 },
};
const site = await serve();
const browser = await chromium.launch();
let stopped = null;

async function run([label, viewport, uiScale]) {
  const ctx = await browser.newContext({ viewport, hasTouch: true });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({ json: { data: { content: '<p><span class="v" data-number="1">1</span>Words.</p>' } } }),
  );
  await ctx.addInitScript(
    (s) => {
      if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", JSON.stringify(s));
    },
    { ...SAVED, uiScale },
  );
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const says = (what, ok, detail) => check(`${label}: ${what}`, ok, detail);
  const view = async (v) => {
    await page.evaluate((x) => document.querySelector(`.tabbar [data-view=${x}]`).click(), v);
    await page.waitForTimeout(500);
  };
  const saved = () =>
    page.evaluate(() =>
      Object.values(JSON.parse(localStorage.getItem("bible-study:v1")).entries || {}).filter((e) => e.text),
    );
  const stage = (n) => page.locator("#stageList > .stage").nth(n);
  const answer = async (row, n, text) => {
    const q = row.locator(".dv-q").nth(n);
    await q.locator("[data-dv-write]").click();
    await q.locator("textarea").fill(text);
    await page.waitForTimeout(600);
  };

  await page.goto(site.url);
  await page.waitForTimeout(700);
  const openPath = async () => {
    await view("path");
    await page.click("#myPath > summary");
  };
  await openPath();
  const one = stage(0);
  await one.locator("summary").first().click();
  await page.waitForTimeout(300);
  says("no answers yet, so no list of them", !(await page.isVisible("#myAnswers")));
  says(
    "in a part: books, then Quick check, then the devotionals",
    await one.evaluate((s) => {
      const top = (x) => s.querySelector(x).getBoundingClientRect().top;
      return (
        top(".reading:last-of-type") < top(".part-check") &&
        top(".part-check") < top(".sd-row") &&
        top(".sd-row") < top(".sd-more")
      );
    }),
  );
  await one.locator(".part-check").click();
  await page.waitForTimeout(400);
  says(
    "Quick check opens on the last chapter read, without leaving the page",
    (await page.isVisible("#trivia[open]")) &&
      (await page.isVisible("#view-path")) &&
      /Genesis 2/.test(await page.textContent("#triviaBody")),
  );
  await page.click("#triviaClose");

  // 1. Answering the part's devotional
  const part = one.locator(".sd-row").first();
  await part.locator("summary").first().click();
  await part.locator(".dv-q").first().waitFor();
  says("a part's study has five questions", (await part.locator(".dv-focus > .dv-q").count()) === 5);
  const steps = part.locator(".dv-focus");
  says(
    "the rest of the part is folded",
    !(await part
      .locator(".dv-extra")
      .first()
      .evaluate((s) => s.open)),
  );
  await answer(part, 0, "Our first house on Elm Street.");
  says(
    "the answer saves with the part",
    (await saved()).some((e) => e.part === "part:beginnings" && e.ref === "GEN.28"),
    JSON.stringify(await saved()),
  );
  says(
    "and the line says Started",
    (await part.locator("summary .count").first().textContent()) === "Started",
  );
  // A step of the fuller study: an answer saves, and its passage opens and leads back here
  await steps.first().locator("[data-dv-write]").nth(1).click();
  await steps.first().locator("textarea").nth(1).fill("The storm in May.");
  await steps.first().locator("[data-passage]").first().click();
  says("a passage opens right there", await steps.first().locator(".dv-passage").first().isVisible());
  await steps.first().locator(".dv-passage [data-go]").first().click();
  await page.waitForTimeout(700);
  const at = await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).last);
  says("and from there in the Bible", at.book === "GEN" && at.chapter === 12, JSON.stringify(at));
  says(
    "what was typed just before is saved",
    (await saved()).some((e) => e.part === "part:beginnings" && e.text === "The storm in May."),
  );
  await view("path");
  if (!(await part.locator(".sd-close").isVisible())) {
    await page.evaluate(() => (document.querySelector("#myPath").open = true));
    await one.evaluate((s) => (s.open = true));
    await part.evaluate((r) => (r.open = true));
  }
  await steps.first().waitFor();
  await part.locator(".sd-close").click();
  says("Close folds it", !(await part.evaluate((r) => r.open)));

  // A part finished with the short questions it had before its new study stays finished
  const two = stage(1);
  await two.evaluate((d) => (d.open = true));
  const older = two.locator(".sd-row").first();
  await older.locator("summary").first().click();
  await older.locator(".dv-focus").waitFor();
  await older.locator(".dv-extra > summary").first().click();
  const short = older.locator(".dv-extra").first().locator(":scope > .dv-q [data-dv-skip]");
  const word = () => older.locator("summary .count").first().textContent();
  await short.first().click();
  await short.first().click();
  says("two of the three short questions: started", (await word()) === "Started", await word());
  await short.first().click();
  says("all three short questions: finished", (await word()).startsWith("Finished"), await word());
  await two.evaluate((d) => (d.open = false));

  // 2. A chapter's devotional, answered in the path, is the same one that's under the chapter
  await one.locator(".sd-more > summary").click();
  const gen1 = one.locator('[data-devotion="GEN.1"]');
  await gen1.locator("summary").first().click();
  await answer(gen1, 1, "The garden, before anyone is up.");
  says("My answers counts all three", /3/.test(await page.textContent("#myAnswers summary .count")));
  await gen1.locator(".sd-read").click();
  await page.waitForTimeout(700);
  await page.evaluate(() => (document.querySelector("#devotionBox").open = true));
  says(
    "the answer is under the chapter too",
    await page.$$eval("#devotionInner textarea", (all) => all.some((t) => t.value.startsWith("The garden"))),
  );
  says(
    "but the part's answer isn't",
    !(await page.$$eval("#devotionInner textarea", (all) => all.some((t) => t.value.includes("Elm")))),
  );

  // 3. Coming back later: after a restart, the answers are in the path
  await page.reload();
  await page.waitForTimeout(700);
  await openPath();
  await page.click("#myAnswers > summary");
  const list = await page.textContent("#myAnswers");
  says("My answers has them after a restart", /Elm Street/.test(list) && /The garden/.test(list), list);
  await stage(0).evaluate((s) => (s.open = false));
  await page.click('[data-answer-go="part:beginnings"]');
  await page.waitForTimeout(500);
  says(
    "Open or change goes to that answer",
    (await part.locator("textarea").first().inputValue()) === "Our first house on Elm Street." &&
      (await part.locator("textarea").first().isVisible()),
  );
  await part.locator("textarea").first().fill("Our first apartment.");
  await page.waitForTimeout(600);
  says("a change shows in My answers", /first apartment/.test(await page.textContent("#myAnswers")));

  // 4. Saving the study and starting over: blank questions, and the old answers kept with the saved study.
  // An answer written while on another study stays where it is.
  await page.evaluate(async () => {
    const { store } = await import("/js/core/store.js");
    const about = { kind: "devotion", ref: "GEN.3", study: "general" };
    store.saveEntry("dv-GEN.3-other", { ...about, title: "Other", text: "From Traditional." });
  });
  await page.click("#walkAgain");
  await page.click("#walkYes");
  await page.waitForTimeout(500);
  await page.click("#myPath > summary");
  await page.click("#myAnswers > summary");
  const fresh = await page.textContent("#myAnswers");
  says("starting over leaves only the other study's answer", !/apartment|garden/.test(fresh), fresh);
  says("and it's still there", /From Traditional/.test(fresh), fresh);
  await stage(0).locator("summary").first().click();
  await part.locator("summary").first().click();
  await part.locator(".dv-q").first().waitFor();
  says(
    "its questions are blank again",
    await part.locator("textarea").evaluateAll((all) => all.every((t) => !t.value)),
  );
  await answer(part, 0, "Second time through.");
  await page.click("[data-archive]");
  await page.waitForTimeout(300);
  await page.click("#savedAnswers > summary");
  const kept = await page.textContent("#savedAnswers");
  says(
    "the saved study has the answers from then, not the new one",
    /first apartment/.test(kept) && /The garden/.test(kept) && !/Second time|Traditional/.test(kept),
    kept,
  );
  await page.click("#archiveBack");
  says("back to the list of saved studies", await page.isVisible("[data-archive]"));
  says(
    "with the new answer safe",
    (await saved()).some((e) => e.text === "Second time through."),
  );
  await page.click("#myPath > summary");

  // 5. Every part has one, in every study
  for (const id of ["general", "audience", "themes", "chronological"]) {
    await page.click(`[data-switch=${id}]`);
    await page.waitForTimeout(150);
    await page.click("#myPath > summary");
    await page.$$eval("#stageList .stage", (all) => all.forEach((s) => (s.open = true)));
    // Their titles come from every book's devotionals, which a busy computer takes a while to load
    const named = await page
      .waitForFunction(
        () => {
          const all = [...document.querySelectorAll("#stageList .stage")];
          return (
            all.length > 0 &&
            all.every((s) => s.querySelector(".part-devotions > .sd-row small")?.textContent)
          );
        },
        null,
        { timeout: 10000 },
      )
      .then(() => true)
      .catch(() => false);
    says(`${id}: every part has a devotional`, named);
  }
  const cut = await page.evaluate(() => [
    ...(document.documentElement.scrollWidth > innerWidth ? ["the page"] : []),
    ...[...document.querySelectorAll("#pathView :is(.ps-row, summary, .part-check)")]
      .filter((b) =>
        [...b.children].some((c) => c.getBoundingClientRect().right > b.getBoundingClientRect().right + 1),
      )
      .map((b) => b.textContent),
  ]);
  says("nothing slides sideways or is cut off", !cut.length, cut.slice(0, 4).join(" | "));

  // 6. Locked with the journal
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("bible-study:v1"));
    // They've moved on since, because the part someone is on now stays open (studylock.mjs)
    for (const [id, e] of Object.entries(s.entries)) if (id.startsWith("dv-now-")) e.at = "REV.22";
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({ ...s, journalLock: "x", lockJournal: true, savedAt: "2999" }),
    );
  });
  await page.reload();
  await page.waitForTimeout(700);
  await openPath();
  await one.locator("summary").first().click();
  await part.locator("summary").first().click();
  await part.locator(".dv-q").first().waitFor();
  says(
    "locked: the questions show, the answers don't",
    (await part.locator(".dv-q").count()) >= 3 &&
      !(await page.isVisible("#myAnswers")) &&
      !/first apartment/.test(await page.innerHTML("#pathView")),
  );
  await page.evaluate(() => (document.querySelector("#myPath").open = true));
  await page.click("[data-archive]");
  await page.waitForTimeout(300);
  says(
    "locked: a saved study keeps its answers locked too",
    /locked/.test(await page.textContent("#archiveAnswers")) &&
      !/first apartment/.test(await page.innerHTML("#pathView")),
  );
  says("no errors", !errors.length, errors.join("; "));
  await ctx.close();
}

try {
  await Promise.all(
    [
      ["small phone, largest text", { width: 320, height: 640 }, 150],
      ["phone", { width: 390, height: 844 }, 100],
      ["iPad", { width: 820, height: 1180 }, 100],
    ].map(run),
  );
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
