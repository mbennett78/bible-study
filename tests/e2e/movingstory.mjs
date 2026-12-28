// Moving stories in the kids' look: they play only with Lively pictures and when the device
// welcomes motion; otherwise the same picture rests, whole and still.
// Run: node tests/e2e/movingstory.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const SHOTS = process.env.SHOTS; // a folder to save a picture of each case in
const site = await serve();
const browser = await chromium.launch();
let stopped = null;

async function open(graphics, reducedMotion, width, book = "GEN", chapter = 41) {
  const ctx = await browser.newContext({
    viewport: { width, height: 844 },
    reducedMotion,
    serviceWorkers: "block",
  });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({ json: { data: { content: '<p><span class="v" data-number="1">1</span>Text</p>' } } }),
  );
  const saved = {
    apiBibleKey: "k",
    nasbBibleId: "x",
    setup: { done: true },
    tourSeen: true,
    wordTipSeen: true,
    newsOff: true,
    style: "animated",
    lookPicked: true,
    graphics,
    last: { book, chapter },
  };
  await ctx.addInitScript((s) => localStorage.setItem("bible-study:v1", s), JSON.stringify(saved));
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await page.waitForTimeout(1000);
  await page.evaluate(() =>
    document
      .querySelector(".moving-story, .picture-book")
      ?.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await page.waitForTimeout(600);
  return { ctx, page, errors };
}

// What the story is doing: its size, how many movements are running, and what shows at rest.
const look = () => {
  const el = document.querySelector(".moving-story, .picture-book");
  if (!el) return null;
  const box = el.getBoundingClientRect();
  return {
    width: box.width,
    ratio: box.width / box.height,
    wide: document.documentElement.scrollWidth > innerWidth,
    running: el.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length,
  };
};

try {
  await Promise.all(
    [
      ["Lively", "lively", "no-preference", 390],
      ["Lively on a small phone", "lively", "no-preference", 320],
      ["Lively with reduced motion", "lively", "reduce", 390],
      ["Still pictures", "simple", "no-preference", 390],
      ["Text only", "none", "no-preference", 390],
    ].map(async ([name, graphics, motion, width]) => {
      const { ctx, page, errors } = await open(graphics, motion, width);
      const got = await page.evaluate(look);
      if (graphics === "none") check(`${name}: no picture`, !got?.width, JSON.stringify(got));
      else {
        check(
          `${name}: the picture fits`,
          got && Math.abs(got.ratio - 1.8) < 0.02 && !got.wide,
          JSON.stringify(got),
        );
        const plays = graphics === "lively" && motion !== "reduce";
        check(
          `${name}: ${plays ? "it plays" : "nothing moves"}`,
          plays ? got?.running > 10 : got?.running === 0,
        );
      }
      check(`${name}: no page errors`, !errors.length, errors.join(" | "));
      if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}.png` });
      await ctx.close();
    }),
  );
  // Every other moving story, in its chapter: it fits a small phone, plays, rests when asked, and
  // all its pictures are there.
  const stories = [
    ["GEN", 1, "trees"],
    ["GEN", 7, "olive leaf"],
    ["GEN", 3, "serpent"],
    ["GEN", 2, "garden"],
    ["GEN", 40, "Joseph"],
    ["GEN", 42, "brothers"],
    ["GEN", 43, "feast"],
    ["GEN", 44, "silver cup"],
    ["GEN", 46, "hugs"],
    ["GEN", 50, "good"],
    ["GEN", 27, "Isaac"],
    ["GEN", 29, "Rachel"],
    ["EXO", 40, "it"],
    ["NUM", 21, "it"],
    ["DEU", 34, "promised"],
    ["JOS", 2, "Rahab"],
    ["JDG", 4, "Deborah"],
    ["1SA", 18, "Jonathan"],
    ["1KI", 8, "watch"],
    ["1KI", 10, "Sheba"],
    ["2KI", 6, "fire"],
    ["2KI", 19, "Hezekiah"],
    ["NEH", 8, "Ezra"],
    ["ISA", 6, "wings"],
    ["DAN", 2, "dream"],
    ["MAL", 3, "him"],
    ["ACT", 7, "shines"],
    ["ACT", 10, "listen"],
    ["ACT", 17, "God"],
    ["ACT", 28, "watch"],
    ["REV", 5, "throne"],
    ["MRK", 3, "crowd"],
    ["JON", 3, "Nineveh"],
    ["JON", 4, "Jonah"],
    ["LEV", 1, "lamb"],
    ["JHN", 3, "loved the world"],
    ["MAT", 11, "prison"],
    ["LUK", 7, "forgives"],
    ["MAT", 22, "greatest"],
    ["ACT", 5, "Gamaliel"],
    ["ACT", 18, "Corinth"],
    ["PHP", 1, "chains"],
    ["1CO", 13, "patient"],
    ["EPH", 5, "wife"],
    ["COL", 3, "family"],
    ["EPH", 6, "armor"],
    ["REV", 13, "vision"],
    ["REV", 4, "throne"],
    ["GEN", 4, "Abel"],
    ["EXO", 17, "rock"],
    ["NUM", 13, "grapes"],
    ["NUM", 22, "donkey"],
    ["DAN", 5, "Belshazzar"],
    ["JER", 18, "potter"],
    ["1KI", 19, "whisper"],
    ["GEN", 9, "rainbow"],
    ["GEN", 11, "tower"],
    ["GEN", 12, "Abram"],
    ["GEN", 15, "stars"],
    ["GEN", 21, "Isaac"],
    ["JDG", 13, "Samson"],
    ["JDG", 16, "Samson"],
    ["2SA", 6, "David"],
    ["2SA", 12, "Nathan"],
    ["GEN", 18, "Sarah"],
    ["GEN", 22, "Isaac"],
    ["GEN", 25, "stew"],
    ["DAN", 1, "vegetables"],
    ["EXO", 32, "gold calf"],
    ["2SA", 11, "Bathsheba"],
    ["1KI", 17, "ravens"],
    ["EZK", 37, "dry bones"],
    ["MAT", 4, "fishermen"],
    ["MAT", 7, "Ask"],
    ["MAT", 13, "mustard"],
    ["MAT", 25, "bridesmaids"],
    ["MRK", 2, "roof"],
    ["MAT", 9, "cloak"],
    ["MRK", 9, "mountain"],
    ["JHN", 18, "rooster"],
    ["ACT", 20, "Eutychus"],
    ["JHN", 5, "pool"],
    ["JHN", 8, "Leaders"],
    ["REV", 1, "Patmos"],
    ["REV", 22, "river"],
    ["JHN", 9, "blind"],
    ["LUK", 24, "bread"],
    ["GEN", 24, "Rebekah"],
    ["GEN", 28, "stairway"],
    ["GEN", 33, "Esau"],
    ["GEN", 37, "coat"],
    ["GEN", 41, "Pharaoh"],
    ["GEN", 45, "brothers"],
    ["EXO", 2, "basket"],
    ["EXO", 3, "bush"],
    ["EXO", 5, "Pharaoh"],
    ["EXO", 12, "doorframes"],
    ["EXO", 14, "walls of water"],
    ["EXO", 15, "Miriam"],
    ["EXO", 16, "flakes"],
    ["EXO", 20, "Ten Commandments"],
    ["JOS", 3, "Priests"],
    ["JOS", 6, "Jericho"],
    ["JDG", 7, "Gideon"],
    ["RUT", 2, "Boaz"],
    ["1SA", 1, "Hannah"],
    ["1SA", 3, "Samuel"],
    ["1SA", 16, "David"],
    ["1KI", 3, "Solomon"],
    ["1KI", 18, "Elijah"],
    ["1SA", 17, "Goliath"],
    ["2KI", 2, "whirlwind"],
    ["2KI", 4, "jars"],
    ["2KI", 5, "Naaman"],
    ["2KI", 22, "Josiah"],
    ["NEH", 4, "Nehemiah"],
    ["EST", 5, "Esther"],
    ["JOB", 2, "friends"],
    ["JOB", 38, "storm"],
    ["JOB", 42, "more than"],
    ["DAN", 3, "furnace"],
    ["DAN", 6, "Daniel"],
    ["JON", 2, "Jonah"],
    ["MAT", 1, "Joseph"],
    ["MAT", 2, "Wise men"],
    ["MAT", 3, "John the Baptist"],
    ["MAT", 5, "mountain"],
    ["MAT", 14, "walks on the water"],
    ["MAT", 15, "seven loaves"],
    ["MRK", 4, "storm"],
    ["MRK", 10, "children"],
    ["MAT", 18, "shepherd"],
    ["MRK", 5, "Jairus"],
    ["MRK", 12, "widow"],
    ["LUK", 1, "angel"],
    ["LUK", 2, "Bethlehem"],
    ["LUK", 5, "nets"],
    ["LUK", 10, "Samaritan"],
    ["LUK", 15, "father"],
    ["LUK", 19, "Zacchaeus"],
    ["JHN", 2, "wedding"],
    ["JHN", 6, "lunch"],
    ["JHN", 10, "lamb"],
    ["JHN", 4, "well"],
    ["JHN", 11, "Lazarus"],
    ["JHN", 12, "donkey"],
    ["JHN", 13, "supper"],
    ["JHN", 19, "crosses"],
    ["JHN", 20, "alive"],
    ["JHN", 21, "breakfast"],
    ["ACT", 2, "wind"],
    ["ACT", 8, "Ethiopia"],
    ["ACT", 9, "Damascus"],
    ["LUK", 17, "Ten sick men"],
    ["ACT", 1, "cloud"],
    ["ACT", 3, "gate"],
    ["ACT", 12, "prison"],
    ["ACT", 16, "Silas"],
    ["ACT", 27, "storm"],
    ["EXO", 13, "way"],
    ["2SA", 9, "Mephibosheth"],
    ["PSA", 104, "cares"],
    ["PSA", 23, "shepherd"],
    ["MAT", 6, "Prayer"],
    ["ISA", 11, "wolf"],
    ["LUK", 13, "stands up"],
    ["REV", 3, "knocks"],
  ];
  const cases = stories.flatMap((story) => ["no-preference", "reduce"].map((motion) => [...story, motion]));
  const next = async () => {
    for (let one = cases.shift(); one; one = cases.shift()) {
      const [book, chapter, label, motion] = one;
      const { ctx, page, errors } = await open("lively", motion, 320, book, chapter);
      const name = `${book} ${chapter}${motion === "reduce" ? " with reduced motion" : ""}`;
      const got = await page.evaluate(async () => {
        const found = document.querySelectorAll("#passageArt :is(.moving-story, .picture-book)");
        const el = found[0];
        const box = el?.getBoundingClientRect();
        const art = [...new Set([...(el?.querySelectorAll("img") || [])].map((i) => i.getAttribute("src")))];
        const loaded = await Promise.all(
          art.map((src) => fetch(src, { method: "HEAD" }).then((r) => (r.ok ? "" : src))),
        );
        return {
          stories: found.length,
          turns: el?.classList.contains("turning"),
          pages: el?.querySelectorAll(".pb-page").length,
          label: el?.getAttribute("aria-label"),
          ratio: box?.width / box?.height,
          wide: document.documentElement.scrollWidth > innerWidth,
          running: el?.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length,
          missing: loaded.filter(Boolean),
        };
      });
      const fits =
        got.stories === 1 && got.label?.includes(label) && Math.abs(got.ratio - 1.8) < 0.02 && !got.wide;
      check(`${name}: the right story, and it fits`, fits, JSON.stringify(got));
      check(`${name}: every picture is there`, !got.missing.length, got.missing.join(" "));
      if (motion === "reduce") check(`${name}: nothing moves`, got.running === 0);
      else
        check(`${name}: it plays`, got.running > (got.turns || got.pages === 1 ? 0 : 5), String(got.running));
      if (got.turns) {
        // Next goes to the end, a page at a time, and only the open page moves.
        const walk = await page.evaluate(async (quick) => {
          const at = (what) => document.querySelector(`#passageArt ${what}`);
          const next = at('[data-turn="1"]');
          const seen = [];
          for (let i = 0; i < 30; i++) {
            const moving = document.getAnimations().map((a) => a.effect.target?.closest?.(".pb-page"));
            seen.push({
              words: at(".story-words").textContent,
              open: document.querySelectorAll("#passageArt .pb-page.now").length,
              others: moving.filter((p) => p && !p.matches(".now, .over")).length,
            });
            if (next.disabled || next.hidden) break;
            next.click();
            await new Promise((done) => setTimeout(done, quick ? 30 : 60));
          }
          return { seen, pages: document.querySelectorAll("#passageArt .pb-page").length };
        }, motion === "reduce");
        const good = walk.seen.every((p) => p.words && p.open === 1 && !p.others);
        check(
          `${name}: Next turns every page`,
          good && walk.seen.length === walk.pages,
          JSON.stringify(walk),
        );
      }
      check(`${name}: no page errors`, !errors.length, errors.join(" | "));
      if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}.png` });
      await ctx.close();
    }
  };
  await Promise.all(Array.from({ length: 6 }, next));

  // The last page leads to the next story, and it fits a small phone.
  {
    const { ctx, page, errors } = await open("lively", "reduce", 320, "DAN", 6);
    const more = page.locator(".story-on .story-story");
    check("Next story: not offered before the end", !(await more.isVisible()));
    for (let i = 1; i < 10; i++) await page.click('[data-turn="1"]');
    const box = await more.boundingBox();
    check(
      "Next story: offered on the last page",
      box && box.x >= 0 && box.x + box.width <= 320,
      JSON.stringify(box),
    );
    await more.click();
    await page.waitForTimeout(900);
    const label = await page.locator("#passageArt .picture-book").getAttribute("aria-label");
    check("Next story: Daniel 6 leads to Daniel 7", label?.includes("dream"), label);
    check("Next story: no page errors", !errors.length, errors.join(" | "));
    await ctx.close();
  }

  // Beside it, the next chapter of the Bible; and the list of all the stories, hidden until it's asked for.
  {
    const { ctx, page, errors } = await open("lively", "reduce", 320, "DAN", 6);
    const title = () => page.title();
    check("All stories: hidden until it is tapped", !(await page.$("dialog.story-list")));
    await page.click(".story-corner [data-stories]");
    const list = page.locator("dialog.story-list[open]");
    check("All stories: one tap opens it", await list.isVisible());
    const books = await list.locator(".sl-book").count();
    const rows = await list.locator(".sl-story").count();
    check("All stories: many books and stories", books > 50 && rows > 400, `${books} ${rows}`);
    const current = await list.locator("[aria-current]").textContent();
    check("All stories: marks the one that is open", /lions/.test(current), current);
    await list.locator(".ws-close").click();
    check("All stories: the ✕ closes it", !(await list.isVisible()));
    await page.click(".story-corner [data-stories]");
    await page.fill(".sl-find", "zzz");
    check("All stories: says when nothing matches", /No story/.test(await list.textContent()));
    await page.fill(".sl-find", "Goliath");
    await list.locator(".sl-story").first().click();
    await page.waitForTimeout(900);
    check("All stories: finds a story and opens it", /1 Samuel 17/.test(await title()), await title());
    check("All stories: closes when a story opens", !(await list.isVisible()));
    await ctx.close();
    const psalm = await open("lively", "reduce", 320, "DAN", 8);
    const chapter = psalm.page.locator(".story-on .story-chapter");
    check("Next chapter: offered without a story too", await chapter.isVisible());
    await chapter.click();
    await psalm.page.waitForTimeout(900);
    check("Next chapter: opens the next chapter", /Daniel 9/.test(await psalm.page.title()));
    check("Next chapter: no page errors", !errors.length && !psalm.errors.length);
    await psalm.ctx.close();
  }

  // A page with blood or death offers a gentler picture, and the choice is kept.
  {
    const { ctx, page } = await open("lively", "reduce", 320, "GEN", 4);
    const button = page.locator(".story-gentle");
    const shown = () =>
      page.evaluate(() =>
        [...document.querySelectorAll(".pb-page.now :is(.pb-told, .pb-gentle)")]
          .filter((e) => e.offsetParent)
          .map((e) => e.className)
          .join(),
      );
    check("Gentler picture: not offered on other pages", !(await button.isVisible()));
    await page.click('[data-turn="1"]');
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

  // A caption that quotes the Bible names the translation; one that doesn't stays bare.
  for (const [book, chapter, lines] of [
    ["JHN", 11, 1],
    ["GEN", 21, 0],
  ]) {
    const { ctx, page } = await open("lively", "reduce", 320, book, chapter);
    const got = await page.locator(".story-bible a[href='https://berean.bible']").count();
    check(`${book} ${chapter}: ${lines ? "names the Bible it quotes" : "no Bible line"}`, got === lines);
    if (SHOTS && got) {
      await page.locator(".story-bible").scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${SHOTS}/${book}-${chapter}-line.png` });
    }
    await ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
