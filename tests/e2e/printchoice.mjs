// Choosing what to print: any mix of whole books and chapters, notes with or without the journal,
// by date or in the Bible's order, and one by one. Locked writing never reaches the paper.
// Run: node tests/e2e/printchoice.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.addInitScript(() => {
    if (localStorage.getItem("bible-study:v1")) return;
    const note = (title, ref, day, more) => ({
      kind: "note",
      title,
      ref,
      text: "Words.",
      created: `2026-11-${day}T15:00:00Z`,
      ...more,
    });
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({
        setup: { done: true },
        newsOff: true,
        wordTipSeen: true,
        last: { book: "GEN", chapter: 12 },
        entries: {
          a: note("On Romans 8", "ROM.8", "01"),
          b: note("On Genesis 12", "GEN.12", "02"),
          c: note("On Romans 4", "ROM.4", "03"),
          d: note("On John 3", "JHN.3", "04"),
          e: note("On nothing", "", "05"),
          f: note("Long one", "GEN.15", "06", { text: "A long thought. ".repeat(200) }),
          g: note("", "GEN.15", "07", { kind: "day", opener: "My Day", text: "Stars from the porch." }),
        },
        diary: { "2026-10-01": { text: "An older page.", created: "2026-10-01T15:00:00Z" } },
      }),
    );
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(900);
  await page.evaluate(() => {
    window.print = () => (window.__printed = document.querySelector("#printBook").innerHTML);
  });

  // Taps through the window: each step is a button's selector inside it.
  const tapAll = async (...steps) => {
    for (const step of steps) await page.click(`.print-chooser ${step}`);
  };
  const open = async (view, button) => {
    await page.evaluate((v) => document.querySelector(`.tabbar [data-view=${v}]`).click(), view);
    await page.waitForTimeout(300);
    await page.click(button);
  };
  // Prints, and gives back the headings on the paper in order.
  const print = async () => {
    await tapAll("[data-go]");
    await page.click(".send-sheet [data-how=print]");
    await page.waitForTimeout(250);
    const paper = await page.evaluate(() => {
      const doc = new DOMParser().parseFromString(window.__printed, "text/html");
      const words = (sel) => [...doc.querySelectorAll(sel)].map((n) => n.textContent.trim()).join("|");
      return {
        notes: words(".pn-note h2"),
        books: words(".pn-book-name"),
        on: words(".pn-on"),
        text: doc.body.textContent,
        sprigs: doc.querySelectorAll(".paper-sprig").length,
        long: words(".is-long h2"),
      };
    });
    await page.waitForTimeout(700);
    await page.mouse.click(5, 400);
    return paper;
  };

  await open("notes", "#chooseNotes");
  check("the window has an ✕", await page.isVisible(".print-chooser .ws-close"));
  await tapAll("[data-value=books]");
  check("nothing prints until a book is tapped", await page.isDisabled(".print-chooser [data-go]"));
  await tapAll("[data-book=ROM]", "[data-book=GEN]", '[data-in=ROM][data-chapter="4"]');
  let paper = await print();
  check(
    "a whole book and one chapter of another print together, in the Bible's order",
    paper.notes === "On Genesis 12|Long one|On Romans 4" && paper.books === "Genesis|Romans",
    JSON.stringify(paper.notes),
  );
  check("the title says what was picked", paper.on === "Genesis · Romans 4", paper.on);
  check("the crosses sit between two olive branches, on the first page only", paper.sprigs === 2);
  check("only a long note may run onto the next page", paper.long === "Long one", paper.long);

  await open("notes", "#chooseNotes");
  await tapAll("[data-value=books]", "[data-book=ROM]", "[data-value=date]");
  paper = await print();
  check("the same can print by date", paper.notes === "On Romans 8|On Romans 4" && !paper.books, paper.notes);

  await open("journal", ".keepsake-row [data-print-choose]");
  paper = await print();
  check(
    "the journal prints alone, older pages included",
    /An older page/.test(paper.text) &&
      /Stars from the porch/.test(paper.text) &&
      !/On Romans/.test(paper.text),
  );

  await open("notes", "#chooseNotes");
  await tapAll(
    "[data-value=both]",
    "[data-value=typed]",
    "[data-value=books]",
    "[data-book=GEN]",
    '[data-in=GEN][data-chapter="15"]',
  );
  paper = await print();
  check(
    "notes and journal entries on a chapter print together",
    /Long one/.test(paper.notes) &&
      /Stars from the porch/.test(paper.text) &&
      !/Genesis 12/.test(paper.notes),
    paper.notes,
  );
  // Before the first note, My Notes is only ＋ New note and one line.
  await page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem("bible-study:v1"));
    localStorage.setItem("bible-study:v1", JSON.stringify({ ...saved, entries: {} }));
  });
  const fresh = await ctx.newPage();
  await fresh.goto(site.url);
  await fresh.waitForTimeout(900);
  await fresh.click(".tabbar [data-view=notes]");
  await fresh.waitForTimeout(300);
  const buttons = await fresh.$$eval("#view-notes button, #view-notes input, #view-notes select", (all) =>
    all.filter((b) => b.checkVisibility()).map((b) => b.textContent.trim()),
  );
  check("with no notes yet, only ＋ New note shows", buttons.join("|") === "＋ New note", buttons.join("|"));
  await fresh.click("#view-notes [data-quick-note]");
  await fresh.fill("#wrText", "My first note");
  const lettering = () => fresh.$eval("#wrText", (box) => getComputedStyle(box).fontFamily);
  check("a note starts in Schoolbook", /^"?Schoolbook/.test(await lettering()), await lettering());
  await fresh.selectOption("#wrFont", "georgia");
  check("another font shows right away", /^"?Georgia/.test(await lettering()), await lettering());
  await fresh.click(".written-sheet .wr-save");
  await fresh.waitForTimeout(300);
  await fresh.click(".written-sheet .ws-close");
  await fresh.waitForTimeout(300);
  check(
    "the font is kept with the note, and for the next one",
    await fresh.evaluate(() => {
      const saved = JSON.parse(localStorage.getItem("bible-study:v1"));
      return saved.noteFont === "georgia" && Object.values(saved.entries).some((e) => e.font === "georgia");
    }),
  );
  check("the rest appears with the first note", await fresh.isVisible("#chooseNotes"));
  check("no page errors", errors.length === 0, errors.join(" | "));
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
