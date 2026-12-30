// Songs and radio in Reference & Resources: by chapter, by topic, favorites and children's songs.
// Run: node tests/e2e/songs.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;

// Opens the app on a chapter, with the Songs and radio page showing.
async function visit(last, viewport, more = {}) {
  const ctx = await browser.newContext({ viewport });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({
      json: { data: { content: '<p><span class="v" data-number="1">1</span>Verse words here.</p>' } },
    }),
  );
  await ctx.route("https://www.youtube-nocookie.com/**", (r) =>
    r.fulfill({ contentType: "text/html", body: "<!doctype html><p>playing" }),
  );
  await ctx.addInitScript(
    (seed) => {
      if (!localStorage.getItem("bible-study:v1"))
        localStorage.setItem("bible-study:v1", JSON.stringify(seed));
    },
    {
      apiBibleKey: "k",
      nasbBibleId: "x",
      setup: { done: true },
      buddyMet: true,
      lookPicked: true,
      style: "chapel",
      last,
      ...more,
    },
  );
  const page = await ctx.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(700);
  await page.click(".tabbar [data-view=read]");
  await page.waitForTimeout(700);
  if (!(await page.isVisible(".ref-tiles"))) await page.click("#refEdge");
  await page.waitForTimeout(300);
  return { ctx, page };
}
const titles = (page) =>
  page.$$eval("#refPanel .song > details > summary strong", (a) => a.map((x) => x.textContent));
const phone = { width: 390, height: 844 };

try {
  {
    const { ctx, page } = await visit({ book: "LAM", chapter: 3 }, phone);
    const tile = '.ref-tile[data-tab="songs"]';
    check(
      "the button names the chapter's song",
      /Great Is Thy Faithfulness/.test(await page.textContent(tile)),
    );
    await page.click(tile);
    check(
      "the chapter's song is there, already open",
      (await titles(page)).join() === "Great Is Thy Faithfulness" && (await page.isVisible(".song-listen a")),
    );
    await page.click(".song-words summary");
    await page.waitForTimeout(400);
    check(
      "an old hymn's words open in the app",
      /Morning by morning/.test(await page.textContent(".song-words")),
    );
    check("nothing plays by itself", !(await page.$("#sermonPlayer iframe")));
    check(
      "every button is finger size, and nothing runs off the side",
      await page.$$eval("#refPanel :is(button, a, summary)", (a) =>
        a
          .filter((x) => x.offsetParent)
          .every((x) => x.offsetHeight >= 44 && x.getBoundingClientRect().right <= innerWidth),
      ),
    );
    await page.click(".song-heart");
    await page.click('[data-song-shelf="topic"]');
    await page.locator(".song-topic > summary", { hasText: "Baptism" }).click();
    check(
      "songs can be found by topic",
      (await page.isVisible("text=Something in the Water")) &&
        (await page.isVisible("text=Take Me to the Water")),
    );
    await page.click('[data-song-shelf="mine"]');
    check("a song with a heart is in Favorites", (await titles(page)).join() === "Great Is Thy Faithfulness");
    await page.click(".song-radio > summary");
    check(
      "radio stations open outside the app",
      await page.$$eval(
        ".song-radio a",
        (a) => a.length >= 4 && a.every((x) => x.target === "_blank" && /^https:/.test(x.href)),
      ),
    );
    await page.click(".song-listen a");
    await page.waitForTimeout(400);
    check(
      "a recording plays in the small window, with the Bible behind it",
      (await page.isVisible("#sermonPlayer iframe")) && !(await page.isVisible(".ref-tiles")),
    );
    await page.click("#sermonPlayer [data-do=close]");
    await page.evaluate(() => import("/js/screens/my-reading.js").then((m) => m.setSegment("favorites")));
    await page.evaluate(() => import("/js/screens/navigation.js").then((m) => m.showView("books")));
    await page.waitForTimeout(400);
    check(
      "and in My history, under Saved",
      /Great Is Thy Faithfulness/.test(await page.textContent("#savedSongs")),
    );
    await page.click("#savedSongs .song-heart");
    check(
      "tapping the heart again takes it off",
      await page.evaluate(() => {
        const s = JSON.parse(localStorage.getItem("bible-study:v1"));
        return !s.songs.faithfulness && Boolean(s.removed["song:faithfulness"]);
      }),
    );
    check("no page errors", !page.errors.length, page.errors.join(" | "));
    await ctx.close();
  }
  {
    const { ctx, page } = await visit({ book: "JOB", chapter: 5 }, { width: 1180, height: 820 });
    await page.click('.ref-tile[data-tab="songs"]');
    check(
      "a chapter with no song of its own offers some on its theme, and the book's others",
      /No song here comes from Job 5/.test(await page.textContent("#refPanel")) &&
        /Comfort in hard times/.test(await page.textContent("#refPanel")) &&
        (await titles(page)).length === 6 &&
        (await titles(page)).includes("Blessed Be Your Name"),
    );
    await page.click('[data-song-shelf="kids"]');
    check(
      "children's songs have no radio, and their links out are for grown-ups",
      !(await page.$(".song-radio")) &&
        (await page.$$eval(".song-out a", (a) => a.every((x) => x.closest(".song-grownups")))),
    );
    await ctx.close();
  }
  {
    const { ctx, page } = await visit({ book: "1KI", chapter: 20 }, phone);
    await page.click('.ref-tile[data-tab="songs"]');
    check(
      "a children's song or one about another story isn't offered on 1 Kings 20",
      (await titles(page)).length >= 3 && !/Jonah|Arky|Won't Worry/.test((await titles(page)).join()),
    );
    await ctx.close();
  }
  {
    const { ctx, page } = await visit({ book: "MAT", chapter: 7 }, phone, { style: "animated" });
    await page.click('.ref-tile[data-tab="songs"]');
    check(
      "the kids' look puts the children's song first",
      (await titles(page))[0] === "The Wise Man and the Foolish Man",
    );
    await ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
