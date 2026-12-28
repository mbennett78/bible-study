// The kids' story stays at the top while the Bible text scrolls under it, and never covers the
// verse someone comes back to. Run: node tests/e2e/storytop.mjs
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

// A long verse can have more than one page, and the open one stays when the text moves a little.
async function twoPages(page) {
  const at = async (turn) => {
    await page.click(`[data-turn="${turn}"]`);
    await page.waitForTimeout(3200);
    await page.mouse.wheel(0, 2);
    await page.waitForTimeout(400);
    return page.textContent(".story-page");
  };
  for (let i = 0; i < 3; i++) await page.click('[data-turn="1"]');
  const seen = [await at(1), await at(1), await at(-1)].map((words) => words.split(" ")[0]);
  check("Two pages for one verse: each stays open", seen.join() === "5,6,5", seen.join());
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
      page: document.querySelector(".story-page")?.textContent,
      top: box("#passageArt").top,
      bar: box(".topbar").bottom,
      next: box('[data-turn="1"]')?.bottom,
      one: box('#reader [data-number="1"]').bottom,
      floor: menu.top > innerHeight / 2 ? menu.top : innerHeight, // the menu is at the side on wide screens
    };
  });
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}.png` });
  // This page's verses are plain and all the others soft, also after key words are marked.
  const softness = () =>
    page.evaluate(() => {
      const soft = new Set(
        [...(CSS.highlights.get("story-rest") || [])]
          .filter((r) => !r.collapsed)
          .map((r) => r.startContainer),
      );
      const { from = 0, to = 0 } = document.querySelector(".pb-page.now")?.dataset || {};
      const verses = [...document.querySelectorAll("#reader p")].map((p) => {
        const parts = [];
        const walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
        for (let n = walk.nextNode(); n; n = walk.nextNode())
          if (n.textContent.trim() && !n.parentElement.closest(".v")) parts.push(soft.has(n));
        return parts;
      });
      return {
        marked: document.querySelectorAll("#reader .sw").length,
        soft: soft.size,
        wrong: verses.filter((v, i) => v.some((isSoft) => isSoft === (i + 1 >= from && i + 1 <= to))).length,
      };
    });
  const atOpen = await softness();
  // Next leaves the whole story on the screen, with its buttons.
  await page.evaluate(() => document.querySelector('[data-turn="1"]')?.click());
  await page.waitForTimeout(1600);
  const turned = await page.evaluate(() => {
    const [art, next] = ["#passageArt .turning", '[data-turn="1"]'].map((q) =>
      document.querySelector(q)?.getBoundingClientRect(),
    );
    const bar = document.querySelector(".topbar").getBoundingClientRect().bottom;
    return (
      art && { bar, top: art.top, shape: art.width / art.height, low: Math.max(art.bottom, next.bottom) }
    );
  });
  check(
    `${name}: after Next the whole story shows`,
    !turned ||
      saved.graphics === "none" ||
      (turned.top >= turned.bar - 2 && turned.low <= size.height && Math.abs(turned.shape - 1.8) < 0.03),
    JSON.stringify(turned),
  );
  const after = await softness();
  check(
    `${name}: only this page's verses stand out`,
    !turned || [atOpen, after].every((m) => m.marked > 0 && m.soft > 0 && m.wrong === 0),
    JSON.stringify({ atOpen, after }),
  );
  await page.mouse.move(size.width / 2, size.height / 2);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(700);
  const later = await where();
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
        opened.page.startsWith("1 of") && Math.abs(opened.top - opened.bar) <= 3,
        facts,
      );
      check(
        `${name}: Next and the first verse show`,
        opened.next <= opened.floor && opened.one < opened.floor,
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
      twoPages,
    ),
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
