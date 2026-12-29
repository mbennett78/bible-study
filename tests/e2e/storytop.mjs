// While reading the Bible in the kids' look, the picture stays at the top and changes by itself with
// the verses. It has no words or page buttons, and never covers the verse someone comes back to. Run: node tests/e2e/storytop.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const SHOTS = process.env.SHOTS; // a folder to save pictures in
const site = await serve();
const browser = await chromium.launch();
let stopped = null;
const text = Array.from(
  { length: 28 },
  (_, i) =>
    `<p><span class="v" data-number="${i + 1}">${i + 1}</span>${"Words for the king to read. ".repeat(8)}</p>`,
).join("");

// Scrolls verse `n` to the reading line, and says which page of the story is open.
const read = async (page, n, part = 0) => {
  await page.evaluate(
    ([n, part]) => {
      const verse = document
        .querySelector(`#reader [data-number="${n}"]`)
        .closest("p")
        .getBoundingClientRect();
      const art = document.querySelector("#passageArt").getBoundingClientRect();
      const beside = getComputedStyle(document.querySelector(".story-row")).display === "grid";
      const line = beside ? document.querySelector(".topbar").getBoundingClientRect().bottom : art.bottom;
      window.scrollBy({ top: verse.top + verse.height * part - line - 20, behavior: "instant" });
    },
    [n, part],
  );
  await page.waitForTimeout(900);
  return page.evaluate(() =>
    [...document.querySelectorAll("#passageArt .pb-page")].findIndex((p) => p.classList.contains("now")),
  );
};

// A long verse can have more than one picture: they follow one another through the verse.
async function onePicturePerPart(page) {
  const pages = await page.evaluate(() =>
    [...document.querySelectorAll("#passageArt .pb-page")].map((p) => p.dataset.from),
  );
  const verse = pages.find((from, i) => pages[i + 1] === from);
  const first = pages.indexOf(verse);
  const seen = [await read(page, verse, 0.05), await read(page, verse, 0.9), await read(page, verse, 0.05)];
  check(
    "Two pictures for one verse: they follow the reader",
    seen[0] === first && seen[1] > first && seen[2] === first,
    `${seen} from ${first}`,
  );
}

// Opens Daniel 6 at verse 15, and says where things are on the screen; or does `during` with the page.
async function open(name, size, saved = {}, hiccup = false, during = null) {
  const ctx = await browser.newContext({ viewport: size, serviceWorkers: "block" });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: text } } }));
  // The first answer for every picture is "try later", as the website gives once in a while.
  const asked = new Set();
  if (hiccup)
    await ctx.route(/img\/kids\//, (r) => {
      const again = asked.has(r.request().url());
      asked.add(r.request().url());
      return again ? r.continue() : r.fulfill({ status: 503, body: "" });
    });
  const all = {
    apiBibleKey: "k",
    nasbBibleId: "x",
    setup: { done: true },
    tourSeen: true,
    wordTipSeen: true,
    newsOff: true,
    lookPicked: true,
    style: "animated",
    graphics: "lively",
    last: { book: "DAN", chapter: 6 },
    place: { book: "DAN", chapter: 6, v: 15, at: "2026-11-01T00:00:00Z" },
    ...saved,
  };
  await ctx.addInitScript((s) => localStorage.setItem("bible-study:v1", s), JSON.stringify(all));
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await page.waitForTimeout(1200);
  const where = () =>
    page.evaluate(() => {
      const box = (el) => el?.getBoundingClientRect();
      const art = box(document.querySelector("#passageArt:not([hidden])"));
      return {
        bar: Math.round(box(document.querySelector(".topbar")).bottom),
        top: art && Math.round(art.top),
        bottom: art && Math.round(art.bottom),
        picture: Math.round(box(document.querySelector("#passageArt:not([hidden]) > *"))?.width),
        verse: Math.round(box(document.querySelector('#reader [data-number="15"]'))?.top),
        stays: getComputedStyle(document.querySelector("#passageArt")).position === "sticky",
        beside: getComputedStyle(document.querySelector(".story-row")).display === "grid",
        wide: document.documentElement.scrollWidth > innerWidth,
        tall: innerHeight,
      };
    });
  if (during) {
    await during(page);
    return ctx.close();
  }
  const first = await where();
  const opened = await page.evaluate(() => {
    const box = (q) => document.querySelector(q)?.getBoundingClientRect();
    const menu = box(".tabbar");
    return {
      page: [...document.querySelectorAll("#passageArt .pb-page")].findIndex((p) => p.matches(".now")),
      top: box("#passageArt").top,
      bar: box(".topbar").bottom,
      picture: box("#passageArt .picture-book")?.bottom,
      one: box('#reader [data-number="1"]').bottom,
      floor: menu.top > innerHeight / 2 ? menu.top : innerHeight, // the menu is at the side on wide screens
    };
  });
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}.png` });
  // Only the Bible: nothing to turn or tap but the small button that makes the picture larger.
  const extras = await page.evaluate(
    () =>
      [...document.querySelectorAll("#passageArt :is(button, a, p)")].filter((e) => e.offsetParent).length,
  );
  const alone = saved.graphics === "none" || saved.style === "golden" ? 0 : 1;
  check(`${name}: just the picture above the Bible`, extras === alone, String(extras));
  await page.mouse.move(size.width / 2, size.height / 2);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(700);
  // The bar and the picture may still be gliding on a busy computer: look once both have stopped.
  let later = await where();
  for (let tries = 0, before; tries < 20 && JSON.stringify(before) !== JSON.stringify(later); tries++) {
    before = later;
    await page.waitForTimeout(150);
    later = await where();
  }
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}-scrolled.png` });
  check(`${name}: no page errors`, !errors.length, errors.join(" | "));
  if (hiccup) await page.waitForTimeout(2500);
  const missing = await page.evaluate(
    () => [...document.querySelectorAll(".pb-page.now img")].filter((i) => !i.naturalWidth).length,
  );
  await ctx.close();
  return { missing, first, later, opened };
}

try {
  await Promise.all([
    ...[
      ["Small phone", { width: 320, height: 640 }],
      ["Phone", { width: 390, height: 844 }],
      ["iPad", { width: 820, height: 1180 }],
      ["iPad on its side", { width: 1180, height: 820 }],
    ].map(async ([name, size]) => {
      const { first, later } = await open(name, size);
      const facts = JSON.stringify({ first, later });
      // On a wide screen the Bible is beside the story; on an upright one it is below.
      check(
        `${name}: the Bible is ${size.width > size.height ? "beside" : "below"} the story`,
        first.beside === size.width > size.height,
        facts,
      );
      const line = first.beside ? first.bar : first.bottom;
      check(`${name}: the saved verse shows clear of the story`, first.verse >= line - 2, facts);
      check(`${name}: the picture is there`, first.picture > size.width / 4, facts);
      check(`${name}: and near the top`, first.verse < line + 120, facts);
      check(`${name}: the story stays under the bar`, Math.abs(later.top - later.bar) <= 3, facts);
      check(
        `${name}: it leaves room to read`,
        (later.beside || (later.bottom - later.top) / later.tall < 0.5) && !later.wide,
        facts,
      );
    }),
    ...[
      ["Phone, from the start", { width: 390, height: 844 }],
      ["Computer, from the start", { width: 1440, height: 900 }],
    ].map(async ([name, size]) => {
      const { opened } = await open(name, size, { place: { book: "DAN", chapter: 6, v: 1 }, margin: true });
      const facts = JSON.stringify(opened);
      check(
        `${name}: opens on the first page, picture at the top`,
        opened.page === 0 && Math.abs(opened.top - opened.bar) <= 3,
        facts,
      );
      check(
        `${name}: the picture and the first verse show`,
        opened.picture <= opened.floor && opened.one < opened.floor,
        facts,
      );
    }),
    open("Phone on its side", { width: 844, height: 390 }).then(({ first }) =>
      check("Phone on its side: it scrolls away", !first.stays),
    ),
    open("Website hiccup", { width: 390, height: 844 }, {}, true).then(({ missing }) =>
      check("Website hiccup: every picture on the page still comes", missing === 0, missing),
    ),
    open(
      "Psalm 23",
      { width: 390, height: 844 },
      { last: { book: "PSA", chapter: 23 }, place: { book: "PSA", chapter: 23, v: 1 } },
      false,
      onePicturePerPart,
    ),
    open("Reading along", { width: 390, height: 844 }, {}, false, async (page) => {
      const seen = [];
      for (const verse of [1, 10, 16, 22, 1]) seen.push(await read(page, verse));
      const follows = seen[0] === 0 && seen[1] > 0 && seen[2] > seen[1] && seen[3] > seen[2] && seen[4] === 0;
      check("Reading along: the pictures change with the verses", follows, seen.join());
    }),
    open("Text only", { width: 390, height: 844 }, { graphics: "none" }).then(({ first }) =>
      check("Text only: nothing stays", !first.stays && first.verse > 0),
    ),
    open("Another look", { width: 390, height: 844 }, { style: "golden" }).then(({ first }) =>
      check("Another look: no story", first.top === null || first.top === undefined),
    ),
  ]);
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
