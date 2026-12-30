// The kids' story books: the library opens and closes, a book has a cover, pages with words, and an
// end that goes back to the library, and everything fits the screen. The picture on the Bible page
// opens larger too, and closing it leaves the reader at the same verse.
// Run: node tests/e2e/storyfull.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const SHOTS = process.env.SHOTS; // a folder to save pictures in
const site = await serve();
const browser = await chromium.launch();
let stopped = null;
const text = Array.from(
  { length: 28 },
  (_, i) => `<p><span class="v" data-number="${i + 1}">${i + 1}</span>${"Words to read. ".repeat(12)}</p>`,
).join("");

async function start(size, touch, saved = {}) {
  const ctx = await browser.newContext({
    viewport: size,
    serviceWorkers: "block",
    hasTouch: touch,
    isMobile: touch,
  });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: text } } }));
  await ctx.addInitScript(
    (s) => localStorage.setItem("bible-study:v1", s),
    JSON.stringify({
      apiBibleKey: "k",
      nasbBibleId: "x",
      setup: { done: true },
      tourSeen: true,
      wordTipSeen: true,
      lookPicked: true,
      style: "animated",
      graphics: "full",
      last: { book: "DAN", chapter: 6 },
      ...saved,
    }),
  );
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await page.waitForTimeout(1200);
  return { ctx, page, errors };
}

// The Stories tab or button that shows on this screen.
const openLibrary = (page) => page.locator("[data-stories]").locator("visible=true").first().click();
async function openBook(page, name) {
  await openLibrary(page);
  await page.fill(".sl-find", name);
  await page.locator(".sl-story").first().click();
  await page.waitForTimeout(700);
}

// Where everything is.
const now = (page) =>
  page.evaluate(() => {
    const box = (q) => {
      const el = [...document.querySelectorAll(q)].find((e) => e.offsetParent || e.closest("dialog[open]"));
      const r = el?.getBoundingClientRect();
      return r?.width
        ? { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width }
        : undefined;
    };
    const book = document.querySelector(".story-book[open]");
    return {
      at: book?.dataset.at,
      library: Boolean(document.querySelector(".story-list[open]")),
      picture: box(book ? "#storyArt" : "#passageArt .picture-book"),
      next: box('.sb-turn [data-turn="1"]'),
      back: box('.sb-turn [data-turn="-1"]'),
      words: box(".sb-words"),
      close: box(".story-book .ws-close"),
      main: box(".sb-main"),
      title: box(".sb-side h2"),
      said: document.querySelector(".sb-words")?.textContent,
      number: document.querySelector("#storyPage")?.textContent,
      shown: document.querySelector("#storyArt .pb-page.now")?.dataset.words,
      scrolled: scrollY,
      wide: innerWidth,
      tall: innerHeight,
    };
  });
const inside = ({ wide, tall }, ...boxes) =>
  boxes.every((r) => r && r.left >= -1 && r.top >= -1 && r.right <= wide + 1 && r.bottom <= tall + 1);
const apart = (a, b) =>
  a.bottom <= b.top + 1 || b.bottom <= a.top + 1 || a.right <= b.left + 1 || b.right <= a.left + 1;

async function zoomIn({ ctx, page }, { width, height }, touch) {
  if (!touch) {
    await page.mouse.move(width / 2, height / 2.5);
    for (let i = 0; i < 4; i++) await page.mouse.wheel(0, -90);
  } else {
    const touches = await ctx.newCDPSession(page);
    const [x, y] = [width * 0.4, height * 0.4];
    const send = (type, far) =>
      touches.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: far
          ? [
              { x: x - far, y, id: 1 },
              { x: x + far, y, id: 2 },
            ]
          : [],
      });
    await send("touchStart", 30);
    for (const far of [40, 50, 60]) await send("touchMove", far);
    await send("touchEnd");
  }
  await page.waitForTimeout(300);
}

async function tryOn(name, size, touch) {
  const one = await start(size, touch);
  const { ctx, page, errors } = one;
  const shot = (what) =>
    SHOTS && page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}-${what}.png` });

  // The picture on the Bible page, larger.
  await page.evaluate(() => window.scrollBy({ top: 700, behavior: "instant" }));
  await page.waitForTimeout(900);
  const before = await now(page);
  const said = await page.evaluate(() => document.querySelector("#passageArt .pb-page.now").dataset.words);
  await page.evaluate(() => document.querySelector(".story-expand").click());
  await page.waitForTimeout(400);
  const look = await now(page);
  await shot("picture");
  check(
    `${name}: the picture opens larger, by itself`,
    look.at === "look" &&
      look.shown === said &&
      !look.words &&
      !look.next &&
      inside(look, look.picture, look.close),
    JSON.stringify(look),
  );
  check(
    `${name}: and it is bigger`,
    look.picture.width >= before.picture.width,
    JSON.stringify(before.picture),
  );
  await zoomIn(one, size, touch);
  const near = await now(page);
  check(`${name}: it zooms`, near.picture.width > look.picture.width * 1.6, String(near.picture.width));
  await page.click(".story-book .ws-close");
  await page.waitForTimeout(400);
  const back = await now(page);
  check(
    `${name}: closing it goes back to the same verse`,
    !back.at && Math.abs(back.scrolled - before.scrolled) < 3,
    `${before.scrolled} ${back.scrolled}`,
  );

  // A whole book: the longest words, and a story that goes on through four chapters.
  await openBook(page, "Jonah");
  const cover = await now(page);
  await shot("cover");
  check(
    `${name}: a book opens on its cover`,
    cover.at === "cover" &&
      !cover.words &&
      !cover.next &&
      inside(cover, cover.picture, cover.title, cover.main),
    JSON.stringify(cover),
  );
  await page.click(".sb-main");
  const seen = [];
  for (let i = 0; i < 30; i++) {
    await page.waitForTimeout(800);
    const p = await now(page);
    if (p.at !== "page") break;
    seen.push(p);
    if (i === 1) await shot("page");
    await page.click('.sb-turn [data-turn="1"]');
  }
  const badly = seen.find(
    (p, i) =>
      p.number !== `Page ${i + 1} of ${seen.length}` ||
      p.said !== p.shown ||
      !inside(p, p.picture, p.words, p.next, p.back, p.close) ||
      !apart(p.words, p.next) ||
      !apart(p.picture, p.words),
  );
  check(`${name}: every page has its words, and fits`, seen.length >= 10 && !badly, JSON.stringify(badly));
  const end = await now(page);
  await shot("end");
  check(
    `${name}: then The End`,
    end.at === "end" && inside(end, end.picture, end.title, end.main) && !end.next,
    JSON.stringify(end),
  );
  await page.click(".sb-main");
  await page.waitForTimeout(500);
  const list = await now(page);
  check(`${name}: All stories opens the library`, list.library && !list.at, JSON.stringify(list));
  await shot("library");
  await page.click(".story-list .ws-close");
  check(`${name}: and the ✕ closes that`, !(await now(page)).library);
  check(`${name}: no page errors`, !errors.length, errors.join(" | "));
  await ctx.close();
}

// Turning pages back and forward, the keyboard, zoom, reading again, and Escape.
async function inABook() {
  const one = await start({ width: 1100, height: 800 }, false);
  const { ctx, page, errors } = one;
  await openBook(page, "Jonah");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(800);
  const two = await now(page);
  check("Keyboard: the arrow turns the page", two.number.startsWith("Page 2 "), two.number);
  await zoomIn(one, { width: 1100, height: 800 }, false);
  const near = await now(page);
  check("Zoom: the page gets bigger", near.picture.width > two.picture.width * 1.6);
  await page.click('.sb-turn [data-turn="1"]');
  await page.waitForTimeout(800);
  const three = await now(page);
  check("Zoom: the next page shows whole", Math.abs(three.picture.width - two.picture.width) < 2);
  await page.click('.sb-turn [data-turn="-1"]');
  await page.waitForTimeout(800);
  check("Back: turns back a page", (await now(page)).said === two.said);
  for (let i = 0; i < 30 && (await now(page)).at === "page"; i++) await page.keyboard.press("ArrowRight");
  await page.click("[data-again]");
  await page.waitForTimeout(300);
  check("Read it again: starts at page 1", (await now(page)).number.startsWith("Page 1 "));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  const shut = await now(page);
  check("Escape closes the book, back to the library it came from", !shut.at && shut.library);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  check("Escape again closes the library", !(await now(page)).library);
  const title = await page.title();
  check("The Bible is still where it was", title.startsWith("Daniel 6"), title);
  check("Book: no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
}

async function theLibrary() {
  const { ctx, page, errors } = await start({ width: 390, height: 844 }, true);
  await openLibrary(page);
  const list = page.locator("dialog.story-list[open]");
  const covers = await list.locator(".sl-cover").count();
  const rows = await list.locator(".sl-story").count();
  check("Library: favorites with covers, and many books", covers >= 10 && rows > 150, `${covers} ${rows}`);
  const current = await list.locator("[aria-current]").textContent();
  check("Library: marks the story of the open chapter", /lions/.test(current), current);
  await page.fill(".sl-find", "zzz");
  check("Library: says when nothing matches", /No story/.test(await list.textContent()));
  await page.fill(".sl-find", "goliath");
  check(
    "Library: finds a story by name",
    /Goliath/.test(await list.locator(".sl-story").first().textContent()),
  );
  check("Library: no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
}

// A page with blood or death offers a gentler picture, and the choice is kept.
async function gentler() {
  const { ctx, page } = await start({ width: 390, height: 844 }, true);
  await openBook(page, "Cain and Abel");
  const button = page.locator("#storyGentle");
  const shown = () =>
    page.evaluate(() =>
      [...document.querySelectorAll("#storyArt .pb-page.now :is(.pb-told, .pb-gentle)")]
        .filter((e) => getComputedStyle(e).display !== "none")
        .map((e) => e.className)
        .join(),
    );
  await page.click(".sb-main");
  check("Gentler picture: not offered on other pages", !(await button.isVisible()));
  for (let i = 0; i < 20 && !(await button.isVisible()); i++) {
    await page.click('.sb-turn [data-turn="1"]');
    await page.waitForTimeout(300);
  }
  check(
    "Gentler picture: offered where someone dies",
    (await button.isVisible()) && (await shown()) === "pb-told",
  );
  await button.click();
  check("Gentler picture: one tap shows it", (await shown()) === "pb-gentle");
  const kept = await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).gentleStories);
  check("Gentler picture: the choice is kept", kept === true, String(kept));
  await button.click();
  check("Gentler picture: and back again", (await shown()) === "pb-told");
  await ctx.close();
}

// A page that quotes the Bible names the translation; one that doesn't stays bare.
async function quotes() {
  const { ctx, page } = await start({ width: 390, height: 844 }, true);
  const line = page.locator("#storyQuote a[href='https://berean.bible']");
  await openBook(page, "shepherd");
  await page.click(".sb-main");
  check("A page with a Bible quote names the Bible", await line.isVisible());
  await page.click(".story-book .ws-close");
  await page.click(".story-list .ws-close");
  await openBook(page, "Jonah");
  await page.click(".sb-main");
  check("A page without one doesn't", !(await line.isVisible()));
  await ctx.close();
}

// A phone has only so much memory for pictures. While a book is open, nothing behind it is kept moving,
// and closing the book brings everything back.
async function nothingBehind() {
  const { ctx, page, errors } = await start({ width: 626, height: 890 }, true);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=home]").click());
  await page.waitForTimeout(800);
  const behind = () =>
    page.evaluate(
      () => document.getAnimations().filter((a) => !a.effect.target.closest(".story-book")).length,
    );
  const before = await behind();
  await openBook(page, "creation");
  check("Behind an open book, nothing is kept moving", before > 0 && !(await behind()), `${before} before`);
  await page.click(".story-book .ws-close");
  await page.waitForTimeout(300);
  const back = await page.evaluate(() => ({
    library: getComputedStyle(document.querySelector(".story-list")).visibility,
    onIt: Boolean(document.activeElement?.closest(".story-list")),
  }));
  check(
    "Closing the book brings the library back, on the same story",
    back.library === "visible" && back.onIt,
    JSON.stringify(back),
  );
  await page.click(".story-list .ws-close");
  await page.waitForTimeout(400);
  check("And the pictures on the page move again", (await behind()) > before / 2, `${before} before`);
  check("Nothing behind a book: no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
}

// A busy page can hold back or drop the "click" that follows a finger. The buttons must work without it.
async function withoutClicks() {
  const { ctx, page, errors } = await start({ width: 626, height: 890 }, true);
  await openBook(page, "creation");
  const number = () => page.textContent("#storyPage");
  const tap = (q) => page.locator(q).tap();
  await tap(".sb-main");
  await tap('.sb-turn [data-turn="1"]');
  check("One tap on Next turns one page", (await number()).startsWith("Page 2 "), await number());

  await page.evaluate(() =>
    addEventListener("click", (e) => e.target.closest(".story-book") && e.stopImmediatePropagation(), true),
  );
  for (let i = 0; i < 9; i++) await tap('.sb-turn [data-turn="1"]');
  check(
    "Next answers the finger itself, to page 11",
    (await number()).startsWith("Page 11 "),
    await number(),
  );
  await tap('.sb-turn [data-turn="-1"]');
  check("So does Back", (await number()).startsWith("Page 10 "), await number());

  const { x, y } = await page.locator('.sb-turn [data-turn="1"]').boundingBox();
  const cdp = await ctx.newCDPSession(page);
  const finger = (type, ...touchPoints) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
  await finger("touchStart", { x: x + 20, y: y + 20 });
  await finger("touchMove", { x: x + 20, y: y - 90 });
  await finger("touchEnd");
  check("A finger that slides off a button doesn't press it", (await number()).startsWith("Page 10 "));

  await tap(".story-book .ws-close");
  await page.waitForTimeout(500);
  const { at, library } = await now(page);
  check("Close answers too, and presses nothing in the library behind it", !at && library, `${at}`);
  check("Fingers on the buttons: no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
}

// Some first pages share the cover's picture, and some of those pictures move by themselves.
async function firstPages() {
  const { ctx, page, errors } = await start({ width: 820, height: 1180 }, true);
  const { books, wrong } = await page.evaluate(async () => {
    const { storyBooks } = await import("./js/art/story-books.js");
    const { openBook } = await import("./js/screens/story-book.js");
    const wrong = [];
    for (const { id, title, pages } of storyBooks()) {
      openBook(id);
      document.querySelector(".sb-main").click();
      if (document.querySelector("#storyWords").textContent !== pages[0].words) wrong.push(title);
      const closed = new Promise((then) =>
        document.querySelector(".story-book").addEventListener("close", then, { once: true }),
      );
      document.querySelector(".story-book .ws-close").click();
      await closed;
    }
    return { books: storyBooks().length, wrong };
  });
  check("Every book: page 1 has its words", books > 200 && !wrong.length, `${books} ${wrong.join(", ")}`);
  check("Every book: no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
}

try {
  await Promise.all([
    tryOn("Computer", { width: 1440, height: 900 }, false),
    tryOn("iPad", { width: 820, height: 1180 }, true),
    tryOn("iPad on its side", { width: 1180, height: 820 }, true),
    tryOn("Phone", { width: 390, height: 844 }, true),
  ]);
  await Promise.all([
    tryOn("Phone on its side", { width: 844, height: 390 }, true),
    tryOn("Small phone", { width: 320, height: 568 }, true),
    inABook(),
    theLibrary(),
    gentler(),
    quotes(),
    firstPages(),
    nothingBehind(),
    withoutClicks(),
  ]);
} catch (e) {
  stopped = e;
  console.log(e.message);
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
