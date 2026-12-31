// Short Bible studies: opening one, answering, reading its passage and coming back, finishing a session, and
// saving the study to start over. Also My Bible, which opens on everywhere they've read, with This study a tap away.
// Run: node tests/e2e/shortstudies.mjs
import { WELCOMED, chromium, serve, check, finish } from "./harness.mjs";

const WHEN = "2026-11-20T00:00:00Z";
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
  pathStarted: { chronological: WHEN },
  pathRead: { chronological: { "GEN.1": WHEN } },
  read: { "GEN.1": WHEN, "RUT.1": WHEN },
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
  const press = async (s) => {
    await page.locator(s).first().click();
    await page.waitForTimeout(400);
  };
  const fits = () =>
    page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
  const title = () => page.textContent("#pathView h1");

  // The study: open it, answer, read, come back.
  await page.goto(site.url);
  await page.waitForTimeout(700);
  await view("path");
  await press("#toShortStudies");
  says(
    "one tap lists the studies",
    (await title()) === "Short Bible studies" &&
      (await page.locator(".bs-card").count()) > 1 &&
      (await fits()),
  );
  await press('[data-study-open="mindset"]');
  says("and one more opens a study", (await title()) === "A renewed mind" && (await fits()));
  says("nothing written yet, so nothing to save", !(await page.locator("[data-bs-again]").count()));
  await press(".continue-btn");
  says("Start opens session 1", /Session 1 of 6/.test(await page.textContent(".bs-count")) && (await fits()));
  await press("[data-bs-ask] [data-dv-write]");
  await page.fill("[data-bs-ask] textarea", "My first answer");
  await page.waitForTimeout(600);
  await press("[data-bs-read]");
  says("its passage opens on Read", (await page.getAttribute("body", "data-view")) === "read");
  await view("path");
  says(
    "and Bible study comes back to the session, answer and all",
    /Session 1 of 6/.test(await page.textContent(".bs-count")) &&
      (await page.locator("[data-bs-ask]").innerHTML()).includes("My first answer"),
  );
  await press("[data-bs-done]");
  says("finishing it leads to session 2", /Session 2/.test(await page.textContent(".continue-btn")));

  // Save it and start over.
  await press("[data-bs-again]");
  says("saving asks first", await page.isVisible("[data-bs-yes]"));
  await press("[data-bs-yes]");
  says("the new round starts at session 1", /Start: Session 1/.test(await page.textContent(".continue-btn")));
  const kept = page.locator(".my-answers");
  says(
    "and the saved answers stay on the page",
    (await kept.count()) === 1 &&
      /Saved/.test(await kept.locator("summary").textContent()) &&
      (await kept.textContent()).includes("My first answer"),
  );
  await press(".continue-btn");
  says(
    "with its question blank",
    !(await page.locator("[data-bs-ask]").innerHTML()).includes("My first answer"),
  );
  await press(".bs-back");
  await press(".bs-back");
  says("a step back is the study, and another the list", (await title()) === "Short Bible studies");
  for (const id of await page.$$eval(".bs-card", (all) => all.map((b) => b.dataset.studyOpen))) {
    await press(`[data-study-open="${id}"]`);
    const sessions = await page.locator(".bs-list [data-session]").count();
    let good = sessions >= 4;
    for (let n = 1; n <= sessions; n++) {
      await press(`.bs-list [data-session="${n}"]`);
      await page.click(".bs-deeper > summary");
      good &&= (await page.locator("#pathView [data-dv-write]").count()) === 4 && (await fits());
      await press(".bs-back");
    }
    says(`every session of ${id} opens with its four questions, and fits`, good);
    await press(".bs-back");
  }
  await press(".bs-back");
  says("and then the Bible study page", await page.isVisible("#myPath"));

  // My Bible.
  await view("read");
  await page.evaluate(() => {
    if (document.querySelector("#margin").hidden) document.querySelector("#booksTab").click();
  });
  await page.waitForTimeout(400);
  const ruth = '#marginBody .margin-book[data-b="RUT"]';
  says(
    "My Bible opens on every book they've read in, other studies' too",
    (await page.isVisible(ruth)) && !(await page.isVisible('#marginBody .margin-book[data-b="LEV"]')),
  );
  says(
    "and My Bible says it's everywhere, not one study",
    /in any study or on your own/.test(await page.textContent("#marginBody .margin-says")) &&
      !(await page.getAttribute("#margin", "data-study")),
  );
  await press("#marginBody .margin-rest summary");
  says("the other books are one tap away", await page.isVisible('#marginBody .margin-book[data-b="LEV"]'));
  await press('#marginBody [data-which="study"]');
  says(
    "This study shows the study's own parts",
    !(await page.locator("#marginBody .margin-rest").count()) &&
      /only what/i.test(await page.textContent("#marginBody .margin-says")) &&
      Boolean(await page.getAttribute("#margin", "data-study")) &&
      (await page.locator("#marginBody .margin-stage").count()) > 5,
  );
  says("no errors", !errors.length, errors.join("; "));
  await ctx.close();
}

try {
  for (const size of [
    ["phone", { width: 390, height: 844 }, 100],
    ["iPad", { width: 774, height: 1080 }, 100],
    ["small phone, largest text", { width: 320, height: 640 }, 125],
  ])
    await run(size);
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
if (stopped) check("the test ran to the end", false, stopped.message);
finish();
