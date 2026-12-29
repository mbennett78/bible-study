// The For kids look is a lighter app: a Stories tab, songs and cartoons, and no grown-up study tools.
// Every other look keeps them all, and nothing anyone wrote is lost. Run: node tests/e2e/kidslook.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;

const words = '<p><span class="v" data-number="1">1</span>The word of the LORD came to Jonah.</p>';
const saved = {
  apiBibleKey: "k",
  nasbBibleId: "x",
  setup: { done: true },
  tourSeen: true,
  wordTipSeen: true,
  buddyMet: true,
  lookPicked: true,
  style: "animated",
  graphics: "simple",
  readMode: "split",
  last: { book: "JON", chapter: 1 },
  journal: { "JON.1": { text: "My own words about Jonah" } },
};

// Changes the look the way Settings does.
const wear = async (page, look) => {
  await page.evaluate(async (style) => {
    const { store } = await import("./js/core/store.js");
    const { applyAppearance } = await import("./js/screens/appearance.js");
    store.set("style", style);
    applyAppearance();
  }, look);
  await page.waitForTimeout(400);
};
const saves = (page, name) =>
  page.evaluate((n) => JSON.parse(localStorage.getItem("bible-study:v1"))[n], name);

async function visit(size, viewport) {
  const ctx = await browser.newContext({ viewport, serviceWorkers: "block" });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: words } } }));
  await ctx.route("https://www.youtube-nocookie.com/**", (r) =>
    r.fulfill({ contentType: "text/html", body: "<!doctype html><p>playing" }),
  );
  await ctx.addInitScript((s) => {
    if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", s);
  }, JSON.stringify(saved));
  const page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const say = (what, ok, detail) => check(`${size}: ${what}`, ok, detail);
  const seen = (sel) => page.locator(`${sel} >> visible=true`).count();
  const openPanel = async () => {
    if (!(await seen("#studyNotes"))) await page.locator("#refTab:visible, #refEdge:visible").first().click();
    await page.waitForTimeout(400);
  };
  await page.goto(site.url);
  await page.waitForTimeout(800);

  // Home has the Stories tab, clear of everything on the page
  say("Home has the Stories tab", (await seen("#storiesTab")) === 1);
  say(
    "and it covers no button there",
    await page.evaluate(() => {
      const { left } = document.querySelector("#storiesTab").getBoundingClientRect();
      return [...document.querySelectorAll("#view-home :is(button, a)")].every(
        (b) => b.getBoundingClientRect().right <= left + 1,
      );
    }),
  );
  await page.click("#storiesTab");
  await page.click(".story-list .ws-close");
  say(
    "closing the stories is back on Home",
    (await page.evaluate(() => document.body.dataset.view)) === "home" && !(await seen(".story-list")),
  );
  await page.click(".tabbar [data-view=read]");
  await page.waitForTimeout(900);

  // Around the Bible text
  say(
    "the Stories tab takes the place of Note",
    (await seen("#storiesTab, .stories-btn")) === 1 && !(await seen("#noteTab, .note-btn")),
  );
  say("My Bible is still there", await seen("#booksTab"));
  say(
    "two ways of reading, and Animated Bible is on",
    (await page.locator("[data-readmode]:visible").allInnerTexts())
      .map((t) => t.replace(/^\W+/, "").trim())
      .join() === "Bible only,Animated Bible" &&
      (await page.getAttribute('[data-readmode="study"]', "aria-pressed")) === "true",
  );
  say("the split screen chosen in another look stays closed", !(await seen("#splitPane")));
  say(
    "no devotional, notes box or study buttons, but Quick check, videos and the helper stay",
    !(await seen("#devotionBox, #journalBox, #studyBtns, #myNotesHere")) &&
      (await seen("#triviaBtn")) &&
      (await seen("#watchBtn")) &&
      (await seen("#partnerBox")),
  );
  say(
    "the tabs stay on the screen and apart",
    await page.$$eval(".pull-tabs > *", (tabs) => {
      const boxes = tabs
        .filter((t) => t.offsetParent !== null && t.offsetHeight)
        .map((t) => t.getBoundingClientRect());
      const menu = document.querySelector(".tabbar").getBoundingClientRect();
      const floor = menu.width > menu.height ? menu.top : innerHeight;
      return boxes.every(
        (b, i) => b.bottom <= floor + 1 && b.right <= innerWidth + 1 && (!i || b.top >= boxes[i - 1].bottom),
      );
    }),
  );

  // Stories
  await page.locator("#storiesTab:visible, .stories-btn:visible").click();
  await page.waitForTimeout(300);
  say("Stories opens the list of stories", await seen("dialog.story-list[open]"));
  await page.keyboard.press("Escape");

  // Reference & Resources
  await openPanel();
  const tiles = await page.$$eval(".ref-tile", (a) => a.map((t) => t.dataset.tab).join());
  say("only the kids' resources", tiles === "songs,watch,verses,stage,history,where", tiles);
  await page.click('.ref-tile[data-tab="watch"]');
  say("the cartoons on this chapter come first", (await page.locator(".kids-on a").count()) === 3);
  say("every cartoon is in the list", (await page.locator(".lib-person a").count()) === 84);
  say(
    "every button is finger size, and nothing runs off the side",
    await page.$$eval("#refPanel :is(button, a, summary)", (a) =>
      a
        .filter((x) => x.offsetParent && x.checkVisibility({ contentVisibilityAuto: true }))
        .every((x) => x.offsetHeight >= 44 && x.getBoundingClientRect().right <= innerWidth),
    ),
  );
  await page.click(".kids-on a");
  await page.waitForTimeout(300);
  say(
    "a cartoon plays inside the app",
    /\/embed\/WOSadLyqshg/.test(await page.getAttribute("#sermonPlayer iframe", "src")),
  );
  await page.click("#sermonPlayer [data-do=close]");
  await openPanel();
  if (await seen(".ref-all")) await page.click(".ref-all");
  await page.click('.ref-tile[data-tab="songs"]');
  const songs = await page.$$eval("#refPanel .song > details > summary strong", (a) =>
    a.map((x) => x.textContent),
  );
  say("this chapter's song is first", songs[0] === "Who Did Swallow Jonah?", songs[0]);
  say(
    "Seek Ye First is there, and no radio",
    songs.includes("Seek Ye First") && !(await seen(".song-radio")),
  );
  await page.click(".ref-all");
  await page.click('.ref-tile[data-tab="verses"]');
  say(
    "verse by verse is plain, without the teachers' views",
    (await seen(".verse-note")) && !(await seen(".full-note details:not(.sp-sources)")),
  );

  await page.click("#refClose");
  await page.waitForTimeout(400);

  // Another look brings everything back
  await wear(page, "chapel");
  say("another look has the split screen again", await seen("#splitPane"));
  say("the way of reading was kept", (await saves(page, "readMode")) === "split");
  say(
    "what they wrote is still there",
    (await saves(page, "journal"))["JON.1"].text === "My own words about Jonah",
  );
  await page.click('[data-readmode="study"]');
  await page.waitForTimeout(400);
  say("Study Bible has its name back", /Study Bible/.test(await page.innerText('[data-readmode="study"]')));
  say(
    "Stories steps aside for Note",
    !(await seen("#storiesTab, .stories-btn")) && (await seen("#noteTab, .note-btn")),
  );
  await openPanel();
  if (await seen(".ref-all")) await page.click(".ref-all");
  say("every resource is back", (await page.locator(".ref-tile[data-tab]").count()) >= 12);
  await wear(page, "animated");
  say("and For kids is light again", (await page.locator(".ref-tile[data-tab]").count()) === 6);
  // Bible only: fish swim above the words, and the corner friend stays in the margin
  say("no fish strip on the Animated Bible page", !(await seen(".kids-fish svg")));
  await page.evaluate(async () => (await import("./js/core/store.js")).store.set("graphics", "full"));
  if (await seen("#refClose")) await page.click("#refClose");
  await page.waitForTimeout(400);
  await wear(page, "animated"); // the corner friend only comes out in Lively pictures
  await page.evaluate(async () => (await import("./js/screens/celebrations.js")).updateMascot());
  await page.click('[data-readmode="plain"]');
  await page.waitForTimeout(300);
  say(
    "fish swim above the words in Bible only",
    await page.evaluate(() => {
      const [fish, text] = [".kids-fish svg", "#reader"].map((s) =>
        document.querySelector(s).getBoundingClientRect(),
      );
      return fish.height > 25 && fish.height <= innerHeight * 0.21 && fish.bottom <= text.top;
    }),
  );
  say(
    "the corner friend stands clear of the words and the tabs, or stays away on a short screen",
    await page.evaluate(() => {
      const [friend, text] = ["#friendSlot svg", "#reader"].map((x) =>
        document.querySelector(x).getBoundingClientRect(),
      );
      if (innerHeight <= 770) return !friend.width;
      const tabs = [...document.querySelectorAll(".pull-tabs > *, #refTab")].map(
        (x) => x.getBoundingClientRect().bottom,
      );
      return (
        friend.width > 0 &&
        friend.top >= Math.max(...tabs) &&
        friend.left >= text.right - 1 &&
        friend.right <= innerWidth + 1
      ); // it sways a little
    }),
  );
  // Stories and Reference & Resources are in both ways of reading
  say("the Stories tab is there in Bible only", (await seen("#storiesTab, .stories-btn")) === 1);
  say("Reference & Resources is there in Bible only", await seen("#refTab, #refEdge"));
  await openPanel();
  say(
    "and it opens to the kids' resources",
    (await page.locator(".ref-tile[data-tab]:visible").count()) === 6,
  );
  await page.click("#refClose");
  await page.waitForTimeout(400);
  await page.click('[data-readmode="study"]');
  await page.waitForTimeout(400);
  say(
    "Animated Bible has both tabs",
    (await seen("#storiesTab, .stories-btn")) && (await seen("#refTab, #refEdge")),
  );
  say("and no fish", !(await seen(".kids-fish svg")));
  // The other looks keep Bible only as it was
  await page.click('[data-readmode="plain"]');
  await wear(page, "chapel");
  say(
    "in another look, Bible only has no resources tab and no fish",
    !(await seen("#refTab, #refEdge, .kids-fish svg")),
  );
  say("no errors", !errors.length, errors.join());
  await ctx.close();
}

try {
  await Promise.all([
    visit("phone", { width: 390, height: 844 }),
    visit("small phone", { width: 320, height: 568 }),
    visit("phone sideways", { width: 844, height: 390 }),
    visit("iPad", { width: 820, height: 1180 }),
    visit("computer", { width: 1366, height: 900 }),
  ]);
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
