// Quick notes: the ＋ Note tab beside the Bible text, the 📝 on a chapter with notes, sorting and
// printing by date or by book and chapter, 🗑 or a swipe to delete with Undo, and ✕ Close on every
// page going back to the same verse.
// Run: node tests/e2e/quicknotes.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const at = (d) => ({ created: `${d}T16:00:00.000Z`, updated: `${d}T16:00:00.000Z` });
const VERSES = Array.from(
  { length: 40 },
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
  last: { book: "1SA", chapter: 13 },
  passTabs: {
    list: [
      { book: "JOB", chapter: 2, v: 1, used: 1 },
      { book: "1SA", chapter: 13, v: 1, used: 2 },
    ],
    at: 1,
  },
  entries: {
    saul: { kind: "note", ref: "1SA.13", text: "Saul waited seven days.", ...at("2026-11-20") },
    kings: { kind: "class", title: "Kings of Israel", passage: "1 Samuel 8", ...at("2026-11-22") },
    sheep: { kind: "church", title: "The Good Shepherd", passage: "John 10:1-18", ...at("2026-11-24") },
    day: { kind: "day", text: "We baked bread.", ...at("2026-11-25") },
    list: { kind: "note", text: "Things to bring on Sunday.", ...at("2026-11-26") },
  },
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
    window.print = () => (window.__printed = document.querySelector("#printBook").innerHTML);
    if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", JSON.stringify(s));
  }, SAVED);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const says = (what, ok, detail) => check(`${label}: ${what}`, ok, detail);
  const view = async (v) => {
    await page.evaluate(
      (x) => document.querySelector(`.tabbar [data-view=${x}], #gearBtn[data-view=${x}]`).click(),
      v,
    );
    await page.waitForTimeout(300);
  };
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).entries);
  const titles = () => page.$$eval("#wrList .wr-what b", (all) => all.map((b) => b.textContent).join("|"));
  const heads = () => page.$$eval("#wrList .wr-month", (all) => all.map((b) => b.textContent).join("|"));
  const open = () => page.isVisible(".written-sheet[open]");
  const count = () => page.textContent("#myNotesHere").then((t) => Number(t.replace(/\D/g, "")));
  // Can it be tapped: on the screen, with nothing over it?
  const inReach = (sel) =>
    page.evaluate((s) => {
      const el = document.querySelector(s),
        r = el.getBoundingClientRect();
      return (
        r.height >= 40 &&
        r.bottom <= innerHeight &&
        el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2))
      );
    }, sel);
  // A finger sliding left across something.
  const swipe = async (sel) => {
    const box = await (await page.$(sel)).boundingBox();
    const y = box.y + Math.min(30, box.height / 2),
      x = box.x + box.width * 0.6;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 40, y, { steps: 3 });
    await page.mouse.move(x - 90, y, { steps: 3 });
    await page.mouse.up();
    await page.waitForTimeout(150);
  };

  await page.goto(site.url);
  await page.waitForTimeout(700);
  says("Home has nothing to close", !(await page.isVisible("#pageClose")));
  await view("read");
  await page.waitForTimeout(400);
  says("📝 1 is at the top of a chapter with a note", (await count()) === 1);
  await page.click('[data-readmode="plain"]');
  says("and in Bible only", (await page.isVisible("#myNotesHere")) && (await count()) === 1);
  await page.click('[data-readmode="study"]');

  // Deep in the chapter, ＋ Note is one tap away and closing it leaves the page exactly there.
  await page.evaluate(() => scrollTo(0, 900));
  await page.waitForTimeout(900);
  const spot = await page.evaluate(() => scrollY);
  const add = viewport.height < 430 ? ".note-btn" : "#noteTab";
  says("＋ Note is in reach while reading", await inReach(add));
  await page.click(add);
  says(
    "it opens ready to type",
    (await open()) && (await page.evaluate(() => document.activeElement.id)) === "wrText",
  );
  says(
    "with the other notes listed, newest first",
    (await titles()) ===
      "Things to bring on Sunday.|The Good Shepherd|Kings of Israel|Saul waited seven days.",
    await titles(),
  );
  await page.fill("#wrText", "Samuel came\nas soon as Saul had offered it.");
  await page.click(".wr-save");
  await page.waitForTimeout(200);
  const mine = Object.values(await saved()).find((e) => e.text?.startsWith("Samuel came"));
  says("Save keeps it, filed under the chapter", mine?.ref === "1SA.13" && mine.kind === "note");
  says("and puts it at the top of the list", (await titles()).startsWith("Samuel came|"), await titles());
  says("with an empty box for another", (await page.inputValue("#wrText")) === "");

  await page.selectOption("#wrOrder", "book");
  says(
    "by book and chapter: in the Bible's order, then the ones about no passage",
    (await heads()) === "1 Samuel|John|No passage named" &&
      (await titles()) ===
        "Kings of Israel|Saul waited seven days.|Samuel came|The Good Shepherd|Things to bring on Sunday.",
    `${await heads()} / ${await titles()}`,
  );
  await page.selectOption("#wrPick [data-pick-book]", "1SA");
  says(
    "one book",
    (await titles()) === "Kings of Israel|Saul waited seven days.|Samuel came",
    await titles(),
  );
  await page.selectOption("#wrPick [data-pick-chapter]", "13");
  says("one chapter", (await titles()) === "Saul waited seven days.|Samuel came", await titles());
  says("Print counts what's on the list", /these 2/.test(await page.textContent("#wrPrint")));
  await page.selectOption("#wrPick [data-pick-book]", "");

  // 🗑, the red Delete and Undo; then the same with a swipe.
  const row = '.wr-row[data-key="sheep"]';
  await page.click(`.wr-line:has(${row}) .wr-trash`);
  says("🗑 asks with a red Delete first", !(await saved()).sheep.deleted);
  await page.click(`.wr-line:has(${row}) .wr-gone`);
  says("Delete takes it off the list", !/Shepherd/.test(await titles()) && (await saved()).sheep.deleted);
  await page.click(".written-sheet [data-undo]");
  says("Undo brings it back", /Shepherd/.test(await titles()) && !(await saved()).sheep.deleted);
  await swipe(row);
  says(
    "a swipe to the left shows Delete, and doesn't open the note",
    (await page.isVisible(`.wr-line:has(${row}) .wr-gone`)) && !(await page.$(".wr-read")),
  );

  // Changing a note happens in the same window.
  await page.click('.wr-row[data-key="saul"]');
  await page.click('[data-wr="change"]');
  await page.fill("#eeTitle", "Impatient Saul");
  await page.click(".written-sheet #entrySave");
  await page.waitForTimeout(200);
  says("Change saves and goes back to the list", (await open()) && /Impatient Saul/.test(await titles()));

  // Typed but never saved: closing keeps it.
  await page.fill("#wrText", "Half a thought");
  await page.click(".written-sheet .ws-close");
  await page.waitForTimeout(300);
  says(
    "✕ keeps what was typed",
    Object.values(await saved()).some((e) => e.text === "Half a thought"),
  );
  says("and the page hasn't moved", (await page.evaluate(() => scrollY)) === spot);
  says("the chapter now says 3 notes", (await count()) === 3, String(await count()));
  await page.$eval("#myNotesHere", (b) => b.click());
  says(
    "tapping 📝 lists just this chapter's notes",
    (await titles()).split("|").length === 3 && !/Shepherd|Kings/.test(await titles()),
  );

  // On paper by book, with each book's name.
  await page.selectOption("#wrPick [data-pick-book]", "");
  await page.selectOption("#wrShow", "notes");
  await page.selectOption("#wrOrder", "book");
  await page.click("#wrPrint");
  await page.click(".send-sheet [data-how=print]");
  await page.waitForTimeout(400);
  const names = await page.evaluate(() =>
    [
      ...new DOMParser()
        .parseFromString(window.__printed || "", "text/html")
        .querySelectorAll(".pn-book-name"),
    ]
      .map((h) => h.textContent)
      .join("|"),
  );
  says("printed by book and chapter", names === "1 Samuel|John|Other notes", names);

  // ✕ Close on the pages: back through each one, to the same verse.
  await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));
  for (const v of ["notes", "journal", "path", "sermons", "settings"]) {
    await page.evaluate((y) => scrollTo(0, y), spot);
    await page.waitForTimeout(100);
    await view(v);
    await page.waitForTimeout(400); // the menus slide back in first
    says(`${v}: ✕ Close is in reach`, await inReach("#pageClose"));
    await page.click("#pageClose");
    await page.waitForTimeout(400);
    const y = await page.evaluate(() => (document.body.dataset.view === "read" ? scrollY : -1));
    says(`${v}: ✕ goes back to the same place in the chapter`, Math.abs(y - spot) < 3, `${spot} then ${y}`);
  }
  await view("notes");
  await view("journal");
  await page.click("#pageClose");
  await page.waitForTimeout(200);
  says("from page to page, ✕ goes back one at a time", (await page.textContent("#topTitle")) === "My Notes");

  // The Notes page: one book, and a 🗑 on each note.
  await page.selectOption("#notesPick [data-pick-book]", "JHN");
  says("Notes page: only one book's notes", (await page.$$("#notesList .np-entry")).length === 1);
  await page.selectOption("#notesPick [data-pick-book]", "");
  await page.click('[data-bin="sheep"]');
  await page.click('[data-del="sheep"]');
  await page.waitForTimeout(150);
  says("Notes page: 🗑 then Delete", (await saved()).sheep.deleted === true);
  await page.click("#notesList [data-undo]");
  says("Notes page: Undo", !(await saved()).sheep.deleted);

  // The Journal page has the same 🗑.
  await view("journal");
  await page.click('#journalList .wr-line:has([data-entry="day"]) .wr-trash');
  await page.click('#journalList .wr-line:has([data-entry="day"]) .wr-gone');
  says("Journal page: 🗑 then Delete", (await saved()).day.deleted === true);
  await page.click("#journalList [data-undo]");
  says("Journal page: Undo", (await saved()).day.text === "We baked bread.");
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
      ["phone sideways", { width: 844, height: 390 }],
      ["iPad", { width: 744, height: 1133 }],
    ].map(run),
  );
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
if (stopped) console.log(stopped.message);
finish(stopped);
