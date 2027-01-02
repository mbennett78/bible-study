// The devotional: the card under Quick check, answers that save by themselves, Delete with Undo, copies
// in the Journal and Notes, the passcode, and writing all of it in the split screen.
// Run: node tests/e2e/devotional.mjs
import { chromium, clickClear, serve, check, finish } from "./harness.mjs";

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
  welcomedBack: true, // on a slow machine that window can open over the card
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
  const answers = async () =>
    (await saved()).filter((e) => e.kind === "devotion" && e.text).map((e) => e.text);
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
    "the Devotional has its own box right below Quick check",
    await page.evaluate(() => document.querySelector("#triviaBox ~ :not([hidden])").id === "devotionBox"),
  );
  await page.click("#devotionBox summary");
  const q = (n, where = "#devotionInner") => page.locator(`${where} .dv-q`).nth(n);
  const write = async (n, text, where) => {
    const open = q(n, where).locator("[data-dv-write]:visible, [data-dv-show]:visible");
    if (await open.count()) await clickClear(open);
    await q(n, where).locator("textarea").fill(text);
  };
  const status = () => page.getAttribute("#devotionBox", "data-status");
  says(
    "it opens light: three questions, no boxes to fill in, no color",
    (await page.locator("#devotionInner .dv-q:visible").count()) === 3 &&
      (await page.locator("#devotionInner textarea:visible").count()) === 0 &&
      !(await status()),
  );
  says(
    "and doesn't say Finished yet",
    !(await page.isVisible("#devotionInner .dv-through")) &&
      !(await page.isVisible("#devotionInner .dv-keep")),
  );

  // The fuller study: folded lines, each with a reading and questions, that finishing never waits for
  const part = page.locator("#devotionInner .dv-part");
  says("the chapter part by part, each folded to a line", (await part.count()) === 5);
  await clickClear(part.nth(0).locator("summary"));
  says(
    "a part opens to a reading and two questions",
    (await part.nth(0).locator(".dv-q:visible").count()) === 2,
  );
  await clickClear(part.nth(0).locator("[data-dv-skip]").first());
  says("it stays open after a skip", await part.nth(0).evaluate((x) => x.open));
  await clickClear(part.nth(0).locator("[data-dv-back]"));
  await clickClear(part.nth(0).locator("summary"));
  says(
    "and folds away again",
    !(await status()) && (await page.locator("#devotionInner .dv-q:visible").count()) === 3,
  );

  // 2. Skipping, answering, and the color
  await clickClear(q(0).locator("[data-dv-skip]"));
  says("a skipped question turns the card yellow", (await status()) === "started");
  says("and shrinks to one line", (await q(0).boundingBox()).height < 60);
  await clickClear(q(0).locator("[data-dv-back]"));
  says("Bring back undoes it", !(await status()) && (await q(0).locator("[data-dv-write]").isVisible()));
  await write(0, "Extra tomatoes, and an hour on Saturday.");
  await write(1, "The day I met my best friend.");
  await page.waitForTimeout(600);
  says("two answers save", (await answers()).length === 2, JSON.stringify(await answers()));
  says(
    "started: the card says so and counts them",
    (await status()) === "started" && /Started · 2 answers/.test(await page.textContent("#devotionHint")),
  );
  const colored = await page.evaluate(() => {
    const root = document.documentElement,
      was = { style: root.dataset.style, theme: root.dataset.theme },
      paper = (x) => getComputedStyle(document.querySelector(x)).backgroundColor;
    Object.assign(root.dataset, { style: "masculine", theme: "dark" });
    const differs = paper("#devotionBox") !== paper("#triviaBox");
    for (const [k, v] of Object.entries(was))
      v === undefined ? delete root.dataset[k] : (root.dataset[k] = v);
    return differs;
  });
  says("the color shows in a dark look too", colored);
  await clickClear(q(2).locator("[data-dv-skip]"));
  says(
    "the last one skipped: finished, in green, with a box left to check off",
    (await status()) === "done" &&
      (await page.isVisible("#devotionInner .dv-through")) &&
      (await page.getAttribute("#devotionInner .dv-finish", "aria-checked")) === "false",
  );
  await clickClear(q(2).locator("[data-dv-back]"));
  says("brought back: started again", (await status()) === "started");
  const glows = () =>
    page.$eval("#devotionBox", (d) => {
      const was = d.open;
      d.open = false;
      const on = getComputedStyle(d).boxShadow !== "none";
      d.open = was;
      return on;
    });
  says("what isn't done yet has a glow", await glows());
  await clickClear(page.locator("#devotionInner .dv-finish"));
  says(
    "checking it off finishes it and says so",
    (await status()) === "done" && /Completed ✓/.test(await page.textContent("#devotionHint")),
  );
  says("and the glow is gone", !(await glows()));
  await clickClear(page.locator("#devotionInner .dv-finish"));
  says("tapping again takes the check away", (await status()) === "started");

  // An answer folds down to a small mark, by itself when they come back
  const mark = q(0).locator("[data-dv-show]");
  await write(0, "Extra tomatoes, and an hour on Saturday.");
  await clickClear(q(0).locator("[data-dv-hide]"));
  says(
    "a hidden answer leaves only a mark",
    (await mark.isVisible()) && !(await q(0).locator("textarea").isVisible()),
  );
  await clickClear(mark);
  says(
    "which brings it back to read and change",
    /tomatoes/.test(await q(0).locator("textarea").inputValue()),
  );
  await view("home");
  await view("read");
  says(
    "leaving the page folds it, and keeps it",
    (await mark.isVisible()) &&
      !(await q(0).locator("textarea").isVisible()) &&
      (await answers()).some((t) => /tomatoes/.test(t)),
  );

  // A passage opens inside the devotional, and a linked one in a small window
  await clickClear(part.nth(0).locator("summary"));
  await clickClear(part.nth(0).locator("[data-passage]"));
  await page.waitForTimeout(400);
  says(
    "a passage opens in place",
    /Verse words/.test(await part.nth(0).locator(".dv-passage").textContent()),
  );
  await clickClear(part.nth(0).locator("[data-shut]"));
  says("and closes again", !(await part.nth(0).locator(".dv-passage").count()));
  await clickClear(part.nth(0).locator("summary"));
  await clickClear(page.locator("#devotionInner .dv-read [data-peek]").first());
  await page.waitForSelector(".peek-sheet[open] .peek-words");
  says("a linked verse opens in a window", await page.isVisible(".peek-sheet[open]"));
  await page.click(".peek-sheet .ws-close");
  says("they aren't counted as notes on the chapter", !(await page.isVisible("#myNotesHere")));

  // 3. Delete, and Undo
  await clickClear(q(1).locator("[data-dv-show]"));
  await clickClear(q(1).locator(".dv-trash"));
  says("🗑 asks with a red Delete first", (await answers()).length === 2);
  await clickClear(q(1).locator(".wr-gone"));
  says("Delete takes it away", (await answers()).length === 1);
  await clickClear(q(1).locator("[data-undo]"));
  says(
    "Undo brings it back",
    (await answers()).length === 2 && (await q(1).locator("textarea").inputValue()).startsWith("The day"),
  );
  await clickClear(page.locator("#devotionInner .dv-keep summary"));
  await clickClear(page.locator("#devotionInner [data-dv-clear]"));
  await clickClear(page.locator("#devotionInner [data-dv-clear-yes]"));
  says("Delete them all clears the answers and the color", !(await answers()).length && !(await status()));
  await clickClear(page.locator("#devotionInner .dv-end [data-undo]"));
  says("and Undo brings them all back", (await answers()).length === 2 && (await status()) === "started");

  // 4. Copies in the Journal and Notes, once each
  await page.evaluate(() => (document.querySelector("#devotionInner .dv-keep").open = true));
  await clickClear(page.locator('#devotionInner [data-dv-copy="day"]'));
  await clickClear(page.locator('#devotionInner [data-dv-copy="day"]'));
  await clickClear(page.locator('#devotionInner [data-dv-copy="note"]'));
  const copies = (await saved()).filter((e) => e.title === "Ruth 2 devotional");
  says(
    "one copy each in Journal and Notes",
    copies
      .map((e) => e.kind)
      .sort()
      .join() === "day,note",
  );
  says("with the questions and the answers", /\*\*.+\?\*\*\nExtra tomatoes/.test(copies[0].text));
  await write(1, "Good morning goes a long way.");
  await clickClear(page.locator('#devotionInner [data-dv-copy="day"]'));
  const day = (await saved()).filter((e) => e.kind === "day");
  says(
    "adding again updates the same copy",
    day.length === 1 && /Good morning/.test(day[0].text),
    JSON.stringify(day),
  );

  // 5. Quick check opens from its own box, and the heading closes the Devotional from anywhere in it
  await page.evaluate(() => document.querySelector("#devotionInner .dv-end").scrollIntoView());
  await page.click("#devotionBox > summary");
  await page.waitForTimeout(300);
  says("its heading closes it", !(await page.$eval("#devotionBox", (d) => d.open)));
  says(
    "and it's still in view",
    await page.$eval("#devotionBox", (d) => {
      const { top, bottom } = d.getBoundingClientRect();
      return top >= 0 && bottom <= innerHeight;
    }),
  );
  await page.click("#triviaBox > summary");
  await page.click("#triviaBtn");
  await page.waitForTimeout(400);
  says("Quick check opens from its box", await page.isVisible("#trivia[open]"));
  await page.click("#triviaClose");

  // 6. The next chapter has its own card, without these answers. A chapter without one has no card.
  //    Coming back, the answers are there. A half-typed one is kept.
  await page.click("#devotionBox summary");
  await clickClear(q(2).locator("[data-dv-write]"));
  await q(2).locator("textarea").pressSequentially("Kind");
  await go("#nextCh");
  says(
    "Ruth 3 has its own card, with nothing written in it",
    (await page.isVisible("#devotionBox")) &&
      (await page.$$eval("#devotionInner textarea", (all) => all.every((t) => !t.value))),
  );
  const bare = await page.evaluate(async () => {
    const { DEVOTIONAL_CHAPTERS } = await import("/js/content/devotionals.js");
    const { BOOKS } = await import("/js/core/books.js");
    const { openChapter } = await import("/js/screens/reader.js");
    for (const { id, chapters } of BOOKS)
      for (let c = 1; c <= chapters; c++)
        if (!DEVOTIONAL_CHAPTERS[id]?.includes(c)) {
          await openChapter(id, c);
          return `${id} ${c}`;
        }
    return "";
  });
  await page.waitForTimeout(700);
  says(`a chapter without one (${bare}) has no card`, !bare || !(await page.isVisible("#devotionBox")));
  await page.evaluate(() => import("/js/screens/reader.js").then((m) => m.openChapter("RUT", 2)));
  await page.waitForTimeout(700);
  await page.click("#devotionBox summary");
  says(
    "back on Ruth 2 the answers are there, the half-typed one too",
    (await page.$$eval(
      "#devotionInner textarea",
      (all) => all.map((t) => t.value).filter(Boolean).length,
    )) === 3,
  );

  // The fuller study's way into the split screen, at the first verse
  await clickClear(page.locator('#devotionInner [data-dv="beside"]'));
  await page.waitForTimeout(500);
  says(
    "Keep it beside the Bible opens the split screen on it",
    (await page.locator(".split-pane .dv-part").count()) === 5 &&
      (await page.evaluate(() => {
        const v = document.querySelector('#reader [data-number="1"]').getBoundingClientRect();
        return v.top > 0 && v.top < innerHeight;
      })),
  );
  await page.click('[data-readmode="study"]');
  await page.waitForTimeout(400);

  // 7. The split screen: devotional
  await page.click('[data-readmode="split"]');
  await page.waitForTimeout(400);
  await page.selectOption(".sp-pick", "devotional");
  await page.waitForTimeout(300);
  says("split screen shows the devotional", (await page.locator(".split-pane .dv-q:visible").count()) === 3);
  await page.click(".split-pane .dv-extra summary");
  await write(1, "Call my sister.", ".split-pane .dv-extra");
  await page.waitForTimeout(600);
  says("and saves answers", (await answers()).includes("Call my sister."));
  says("the Bible text is still beside it", await page.isVisible("#reader"));
  await page.click(".sp-add");
  says("＋ Note opens over it", await page.isVisible(".written-sheet[open] #wrText"));
  await page.click(".written-sheet .ws-close");
  says(
    "and the devotional is still there after",
    await page.locator(".split-pane .dv-q").first().isVisible(),
  );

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
    // They've moved on since, because the part someone is on now stays open (studylock.mjs)
    for (const [id, e] of Object.entries(s.entries)) if (id.startsWith("dv-now-")) e.at = "REV.22";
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
    "locked: questions to answer, without the answers from before",
    /Boaz greets/.test(text) &&
      !/tomatoes/.test(await page.innerHTML("#devotionBox")) &&
      (await page.$$eval("#devotionInner textarea", (all) => all.every((t) => !t.value))) &&
      /locked/.test(text),
  );
  await page.click('[data-readmode="split"]');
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
