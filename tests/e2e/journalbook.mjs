// See my journal: the journal opens as a book, handwritten or typed, with a page for each day and
// notes by book and chapter; the same pages print; and nothing locked is ever shown.
// Run: node tests/e2e/journalbook.mjs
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
    const entry = (kind, day, text, more) => ({
      kind,
      text,
      created: `2026-11-${day}T18:00:00Z`,
      ...more,
    });
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({
        setup: { done: true },
        newsOff: true,
        wordTipSeen: true,
        name: "Mary",
        entries: {
          a: entry("day", "24", "We baked bread.", { prayer: "For Grandma." }),
          b: entry("day", "20", "A walk by the creek."),
          c: entry("note", "02", "Faith first.", { ref: "ROM.4", title: "On Romans" }),
          d: entry("note", "03", "He goes.", { ref: "GEN.12", title: "On Genesis" }),
        },
        diary: { "2026-11-24": { text: "An older page.", created: "2026-11-24T19:00:00Z" } },
      }),
    );
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(900);
  await page.click(".tabbar [data-view=journal]");
  await page.waitForTimeout(300);

  const see = () => page.click("[data-see-journal]");
  const inBook = (sel) => page.textContent(`.journal-viewer ${sel}`);
  const pageNames = () => page.$$eval("#jvGo option", (all) => all.map((o) => o.textContent).join("|"));
  const lettering = () => page.$eval(".jv-stage .jb-page", (el) => getComputedStyle(el).fontFamily);

  await see();
  await page.waitForSelector(".jb-cover");
  check("it opens at the cover, with the name", /My Journey.*by Mary/s.test(await inBook(".jb-cover")));
  check("it starts handwritten", /Kalam/.test(await lettering()), await lettering());
  check(
    "a page for each day, oldest first, and no notes",
    (await pageNames()) === "Cover|Friday, November 20, 2026|Tuesday, November 24, 2026",
    await pageNames(),
  );
  await page.click('[data-page="1"]');
  check("Next turns the page", /A walk by the creek/.test(await inBook(".jv-stage")));
  await page.keyboard.press("ArrowRight");
  const day = await inBook(".jv-stage");
  check(
    "everything from one day is on its page",
    ["We baked bread", "For Grandma", "An older page"].every((t) => day.includes(t)),
  );
  check("Next stops at the last page", await page.isDisabled('[data-page="1"]'));
  await page.selectOption("[data-set=letters]", "typed");
  check(
    "Typed changes the lettering and keeps the page",
    /Schoolbook/.test(await lettering()) && /We baked bread/.test(await inBook(".jv-stage")),
  );
  await page.selectOption("[data-set=letters]", "hand");
  check("Olive Grove has the olive branch", Boolean(await page.$(".jv-stage .paper-sprig")));
  await page.selectOption("[data-set=design]", "trad");
  check(
    "Traditional has its border, and no trees or crosses",
    /border\.svg/.test(
      await page.$eval(".jv-stage .jb-page", (el) => getComputedStyle(el).borderImageSource),
    ) && !(await page.$(".jv-stage .paper-sprig, .jv-stage [src*=grove], .jv-stage [src*=cover]")),
  );
  await page.click("[data-what=both]");
  check(
    "Both: the journal by date, then notes by book and chapter",
    (await pageNames()).endsWith("November 24, 2026|Genesis 12|Romans 4"),
    await pageNames(),
  );

  // On paper
  await page.evaluate(() => {
    window.print = () => (window.__printed = document.querySelector("#printBook").innerHTML);
  });
  const printed = async () => {
    await page.evaluate(() => (window.__printed = ""));
    await page.click(".print-chooser [data-go]");
    await page.click(".send-sheet [data-how=print]");
    await page.waitForFunction(() => window.__printed);
    return page.evaluate(() => {
      const doc = new DOMParser().parseFromString(window.__printed, "text/html");
      const words = (sel) => [...doc.querySelectorAll(sel)].map((n) => n.textContent).join("|");
      return {
        pages: words(".jb-head h2"),
        book: doc.querySelector(".jb")?.className,
        typed: words(".pn-note h2"),
        books: words(".pn-book-name"),
      };
    });
  };
  await page.click(".jv-print");
  let paper = await printed();
  check(
    "Print makes the same pages in the same order",
    paper.book === "jb jb-trad jb-hand" && paper.pages.endsWith("November 24, 2026|Genesis 12|Romans 4"),
    paper.pages,
  );
  await page.click(".jv-print");
  await page.click(".print-chooser [data-value=olive]");
  await page.click(".print-chooser [data-value=date]");
  paper = await printed();
  check(
    "the design and the order can be changed before printing",
    paper.book === "jb jb-olive jb-hand" &&
      paper.pages.startsWith("Monday, November 2, 2026|Tuesday, November 3, 2026"),
    paper.pages,
  );
  await page.click(".jv-print");
  await page.click(".print-chooser [data-value=plain]");
  paper = await printed();
  check(
    "plain: the journal first, then notes by book",
    paper.books === "My journal|Genesis|Romans" && paper.typed.endsWith("On Genesis|On Romans"),
    `${paper.books} / ${paper.typed}`,
  );
  await page.click(".journal-viewer .ws-close");
  await page.waitForTimeout(100);
  check("closing leaves nothing behind", (await page.innerHTML(".journal-viewer")) === "");

  // Locked notes ask for the passcode, inside the book too.
  await page.evaluate(async () => {
    const { store } = await import("/js/core/store.js");
    const { saveJournalCode, lockNow } = await import("/js/screens/journal-lock.js");
    await saveJournalCode("1234");
    store.set("lockJournal", false);
    store.set("lockNotes", true);
    lockNow();
  });
  await see();
  await page.waitForSelector(".jb-cover");
  check("the journal still opens when only notes are locked", (await pageNames()).startsWith("Cover|"));
  await page.click("[data-what=notes]");
  check(
    "locked notes show the number pad and no notes",
    (await page.isVisible(".journal-viewer .keypad")) &&
      !/Romans|Genesis/.test(await inBook(".jv-stage")) &&
      !(await page.$(".jv-print")),
  );
  for (const n of "1234") await page.click(`.journal-viewer [data-kp="${n}"]`);
  await page.waitForTimeout(300);
  check("the passcode opens them there", (await pageNames()) === "Cover|Genesis 12|Romans 4");
  check("no page errors", errors.length === 0, errors.join(" | "));
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
