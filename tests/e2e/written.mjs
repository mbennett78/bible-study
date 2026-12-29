// "Everything I've written": one list of journal entries and notes by month, like a table of
// contents. Search, sort, read, change, delete with "Delete this?" and Undo, and a locked
// journal staying hidden. Set SHOTS=folder to save pictures.
// Run: node tests/e2e/written.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const at = (d) => ({ created: `${d}T16:00:00.000Z`, updated: `${d}T16:00:00.000Z` });
const seed = {
  apiBibleKey: "k",
  nasbBibleId: "x",
  setup: { done: true },
  merryChristmas: true,
  name: "Mary",
  last: { book: "JHN", chapter: 3 },
  ...(process.env.SHOTS ? { style: "nativity", lookPicked: true } : { show: { buddy: false } }),
  entries: {
    j1: {
      kind: "day",
      opener: "My Day",
      text: "We baked bread together and read by the tree.\n\nIt was **quiet** and good.",
      prayer: "For Grandma's surgery.",
      ...at("2026-12-24"),
    },
    n1: {
      kind: "church",
      title: "Joy to the world",
      speaker: "Mr. Lee",
      passage: "Luke 2:8-20",
      text: "The shepherds went with haste.",
      ...at("2026-12-20"),
    },
    p1: { kind: "prayer", text: "Peace for our family this week.", ...at("2026-12-06") },
    n2: {
      kind: "note",
      ref: "JHN.3",
      title: "Born from above",
      text: "Nicodemus came at night.",
      ...at("2026-11-22"),
    },
    c1: { kind: "class", title: "Ruth outline", text: "Loyal love in chapter 1.", ...at("2026-11-15") },
  },
  diary: {
    "2026-11-10": { text: "First frost this morning.", prayer: "", gratitude: "", ...at("2026-11-10") },
  },
  journal: { "PSA.23": { text: "He restores my soul.", prayer: "", gratitude: "", ...at("2026-11-08") } },
};
let stopped = null;
try {
  for (const [name, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["ipad", { width: 820, height: 1180 }],
  ]) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: process.env.SHOTS ? 2 : 1 });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) =>
      r.fulfill({
        json: {
          data: {
            content: Array.from(
              { length: 40 },
              (_, i) => `<p><span data-number="${i + 1}" class="v">${i + 1}</span>Verse words ${i + 1}.</p>`,
            ).join(""),
            copyright: "c",
          },
        },
      }),
    );
    await ctx.addInitScript((s) => {
      if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", JSON.stringify(s));
    }, seed);
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const shot = async (n) => {
      if (process.env.SHOTS) {
        await page.waitForTimeout(400);
        await page.screenshot({ path: `${process.env.SHOTS}/${name}-${n}.png` });
      }
    };
    const go = async (v) => {
      await page.evaluate((x) => document.querySelector(`[data-view=${x}]`).click(), v);
      await page.waitForTimeout(400);
    };
    const titles = () => page.$$eval("#wrList .wr-what b", (els) => els.map((e) => e.textContent));
    const text = (sel) => page.$eval(sel, (el) => el.textContent.replace(/\s+/g, " "));
    const raw = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")));
    await page.goto(site.url);
    await page.waitForTimeout(800);
    await go("journal");
    await shot("journal");
    await page.click("#diaryToday [data-written]");
    await page.waitForTimeout(200);
    check(
      `${name}: everything is listed, newest first`,
      (await titles()).join("|") ===
        "We baked bread together and read by the tree.|Joy to the world|Peace for our family this week.|Born from above|Ruth outline|First frost this morning.|He restores my soul.",
      (await titles()).join("|"),
    );
    check(
      `${name}: under a heading for each month`,
      (await page.$$eval(".wr-month", (e) => e.map((x) => x.textContent))).join() ===
        "December 2026,November 2026",
    );
    check(
      `${name}: nothing slides sideways`,
      await page.$eval(".written-sheet", (d) => d.scrollWidth <= d.clientWidth),
    );
    await shot("list");
    await page.selectOption("#wrOrder", "old");
    check(`${name}: oldest first`, (await titles())[0] === "He restores my soul.");
    await page.selectOption("#wrOrder", "new");
    await page.selectOption("#wrShow", "notes");
    check(
      `${name}: only notes`,
      (await titles()).join("|") === "Joy to the world|Born from above|Ruth outline",
    );
    await page.selectOption("#wrShow", "all");
    await page.fill("#wrFind", "grandma bread");
    check(`${name}: search finds every word, prayers too`, (await titles()).length === 1);
    await page.fill("#wrFind", "");

    await page.click('.wr-row[data-key="j1"]');
    check(
      `${name}: a tap opens it to read in full`,
      /quiet and good/.test(await text(".wr-read")) &&
        /Grandma's surgery/.test(await text(".wr-read")) &&
        !/\*\*/.test(await text(".wr-read")),
    );
    await shot("read");
    await page.click('[data-wr="delete"]');
    check(
      `${name}: Delete asks first`,
      /Delete this\?/.test(await text(".wr-sure")) && !(await raw()).entries.j1.deleted,
    );
    await shot("sure");
    await page.click('[data-wr="keep"]');
    check(
      `${name}: Keep it changes nothing`,
      !(await raw()).entries.j1.deleted && (await page.isVisible('[data-wr="delete"]')),
    );
    for (const [where, key, words] of [
      ["entries", "j1", "We baked"],
      ["entries", "n1", "Joy to the world"],
      ["diary", "2026-11-10", "First frost"],
      ["journal", "PSA.23", "He restores"],
    ]) {
      const was = (await raw())[where][key];
      if (await page.$(".wr-back")) await page.click(".wr-back");
      await page.click(`.wr-row[data-key="${key}"]`);
      await page.click('[data-wr="delete"]');
      await page.click('[data-wr="yes"]');
      await page.waitForTimeout(150);
      const gone = (await titles()).every((t) => !t.startsWith(words));
      if (key === "j1") await shot("undo");
      const mark = (await raw())[where][key];
      await page.click("[data-undo]");
      await page.waitForTimeout(150);
      const back = (await raw())[where][key];
      check(
        `${name}: ${words}: deleted, marked for other devices, and Undo brings all of it back`,
        gone &&
          mark.deleted &&
          !mark.text &&
          (await titles()).some((t) => t.startsWith(words)) &&
          JSON.stringify({ ...back, updated: 0 }) === JSON.stringify({ ...was, updated: 0 }) &&
          back.updated >= mark.updated,
      );
    }
    await page.click('.wr-row[data-key="n2"]');
    await page.click('[data-wr="change"]');
    await page.waitForTimeout(400);
    check(
      `${name}: Change opens a note ready to write in`,
      Boolean(await page.$(".written-sheet[open] #writtenEditor")) &&
        (await page.inputValue("#entryText")) === "Nicodemus came at night.",
    );
    await page.click("#entryCancel"); // back to the list
    await page.waitForTimeout(200);
    await page.click('.wr-row[data-key="p1"]');
    await page.click('[data-wr="change"]');
    await page.waitForTimeout(400);
    check(
      `${name}: Change opens a journal entry too`,
      (await page.inputValue("#entryText")) === "Peace for our family this week.",
    );
    await page.click("#entryCancel");
    await page.click(".written-sheet .ws-close");

    // A locked journal stays hidden here.
    await go("settings");
    await page.evaluate(() => {
      for (let d = document.querySelector("#lockCode"); d; d = d.parentElement?.closest("details"))
        if (d.matches("details")) d.open = true;
    });
    await page.fill("#lockCode", "2580");
    await page.click("#lockSet");
    await page.waitForTimeout(300);
    await go("notes");
    await page.click("#view-notes [data-written]");
    await page.waitForTimeout(200);
    const all = await text(".written-sheet");
    check(
      `${name}: locked: only notes show, and no journal words`,
      (await titles()).length === 3 &&
        !/baked|Peace for|frost|restores/.test(all) &&
        /journal is locked/.test(all),
    );
    await page.fill("#wrFind", "grandma");
    check(`${name}: locked: search can't find journal words`, (await titles()).length === 0);
    await page.fill("#wrFind", "");
    await shot("locked");
    await page.click("[data-unlock]");
    for (const d of "2580") await page.click(`.written-sheet [data-kp="${d}"]`);
    await page.waitForTimeout(300);
    check(`${name}: the passcode brings them back into the list`, (await titles()).length === 7);
    await page.click(".written-sheet .ws-close");
    check(`${name}: ✕ closes it`, !(await page.$(".written-sheet[open]")));
    check(`${name}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }

  // Before the first entry there's nothing to search or sort, and on a phone the writing box is wide.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.addInitScript((s) => localStorage.setItem("bible-study:v1", JSON.stringify(s)), {
    ...seed,
    entries: {},
    diary: {},
    journal: {},
  });
  const page = await ctx.newPage();
  await page.goto(site.url);
  await page.waitForTimeout(600);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=notes]").click());
  await page
    .getByRole("button", { name: /New note/ })
    .first()
    .click();
  check("with nothing written, only the new note shows", !(await page.isVisible(".written-sheet .wr-sort")));
  await page.keyboard.press("Escape");
  await page.evaluate(() => document.querySelector(".tabbar [data-view=journal]").click());
  await page
    .locator("#view-books")
    .getByRole("button", { name: /Journal$/ })
    .first()
    .click();
  const box = await page.locator(".ee-rich").first().boundingBox();
  check("on a phone the writing box takes most of the width", box.width >= 280, String(box.width));
  await ctx.close();
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  if (stopped) console.log(stopped.message);
  finish(stopped);
}
