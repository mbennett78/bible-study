// While a chapter is being read, a tap on a verse reads from there, forward or back, inside a paragraph too.
// Paused or off, a tap opens the usual windows, and scrolling never counts. Pause, Start over and Stop stay in
// view the whole time.
// Run: node tests/e2e/tapverse.mjs
import { chromium, serve, check, fakeRecordings, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  for (const [name, viewport, hasTouch] of [
    ["phone", { width: 390, height: 844 }, true],
    ["Duo open", { width: 626, height: 890 }, true],
    ["computer", { width: 1280, height: 800 }, false],
  ]) {
    const ctx = await browser.newContext({ viewport, hasTouch, serviceWorkers: "block" });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    // Verses 1 to 3 share one paragraph. The recording has no verse 4, as when a version leaves one out.
    const v = (n, words) => `<span class="v" data-number="${n}">${n}</span>${words} `;
    const chapter = `<p>${v(1, "First alpha here.")}${v(2, "Second bravo here.")}${v(3, "Third charlie here.")}</p><p>${v(4, "Fourth delta here.")}</p>${"<p>More to scroll.</p>".repeat(60)}`;
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: chapter } } }));
    await fakeRecordings(ctx);
    await ctx.addInitScript(() => {
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({
          apiBibleKey: "k",
          nasbBibleId: "x",
          setup: { done: true },
          welcomedBack: true,
          wordTipSeen: true,
          listenAs: "mine",
          listenOn: true,
          last: { book: "JHN", chapter: 3 },
        }),
      );
      // Every place the recording is told to jump to.
      window.__jumps = [];
      const time = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "currentTime");
      const { play } = HTMLMediaElement.prototype;
      HTMLMediaElement.prototype.play = function () {
        window.__player = this;
        return play.call(this);
      };
      Object.defineProperty(HTMLMediaElement.prototype, "currentTime", {
        ...time,
        set(at) {
          window.__jumps.push(at);
          time.set.call(this, at);
        },
      });
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(site.url);
    await page.waitForTimeout(800);
    await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
    await page.waitForTimeout(500);

    const label = async () => (await page.textContent("#playBtn span")).trim();
    const windows = () => page.$$eval(".word-sheet[open]", (all) => all.length);
    // Where something is on the screen: a verse number, or a word in the text.
    const spot = (what) =>
      page.evaluate((w) => {
        const range = document.createRange();
        if (w.startsWith("#")) range.selectNode(document.querySelector(w));
        else {
          const words = document.createTreeWalker(document.querySelector("#reader"), NodeFilter.SHOW_TEXT);
          while (words.nextNode() && !words.currentNode.data.includes(w));
          const at = words.currentNode.data.indexOf(w);
          range.setStart(words.currentNode, at);
          range.setEnd(words.currentNode, at + w.length);
        }
        const { x, y } = range.getBoundingClientRect();
        return { x, y };
      }, what);
    // Taps something, and says where the recording jumped to.
    const tap = async (what) => {
      await page.evaluate(() => (window.__jumps.length = 0));
      const { x, y } = await spot(what);
      await (hasTouch ? page.touchscreen.tap(x + 4, y + 6) : page.mouse.click(x + 4, y + 6));
      await page.waitForTimeout(250);
      return page.evaluate(() => window.__jumps.join());
    };

    await page.click("#playBtn");
    await page.waitForTimeout(600);
    check(`${name}: it says a verse can be tapped`, /tap any verse/.test(await page.textContent("#hearing")));
    const num = (n) => `#reader [data-number="${n}"]`;
    const jumps = [
      ["a word in verse 3 jumps ahead inside the paragraph", "charlie", "2.4"],
      ["a word in verse 2 goes back", "bravo", "1.2"],
      ["the number 1 goes back to verse 1", num(1), "0.4"],
      ["a verse the recording leaves out reads from the one before", "delta", "2.4"],
    ];
    for (const [what, where, at] of jumps) {
      const went = await tap(where);
      check(`${name}: ${what}`, went === at, went);
      check(
        `${name}: it goes on reading, and no window opens`,
        (await label()) === "Pause" && !(await windows()),
      );
    }

    // Paused, a tap does what it always did.
    await page.click("#playBtn");
    check(`${name}: paused`, (await label()) === "Read aloud");
    for (const [what, where] of [
      ["number opens the verse's window", num(2)],
      ["word opens the word's window", "bravo"],
    ]) {
      check(
        `${name}: paused, a ${what}`,
        (await tap(where)) === "" && (await windows()) === 1 && (await label()) === "Read aloud",
      );
      await page.keyboard.press("Escape");
    }

    // Start over, while it's reading and after the end.
    await page.click("#playBtn");
    await page.waitForTimeout(200);
    await tap("charlie");
    const now = () => page.evaluate(() => window.__player.currentTime);
    await page.click("#readAgain");
    await page.waitForTimeout(300);
    check(
      `${name}: Start over begins the chapter again`,
      (await now()) < 1 && (await label()) === "Pause",
      String(await now()),
    );
    await page.waitForTimeout(4300);
    check(`${name}: the chapter ends`, (await label()) === "Next chapter", await label());
    await page.click("#readAgain");
    await page.waitForTimeout(300);
    check(`${name}: finished, Start over reads it again`, (await now()) < 1 && (await label()) === "Pause");

    // The buttons stay in view far down the page, under the header, with room for the words.
    await page.evaluate(() => window.scrollTo(0, 900));
    await page.waitForTimeout(700);
    const inReach = () =>
      page.evaluate(() =>
        ["#playBtn", "#readAgain", "#readOff", "#listenMore"].every((s) => {
          const r = document.querySelector(s).getBoundingClientRect();
          return document
            .querySelector(s)
            .contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
        }),
      );
    check(`${name}: far down, Pause, Start over, Stop and More can be tapped`, await inReach());
    const tall = await page.$eval("#listenBar", (el) => el.offsetHeight);
    check(`${name}: the bar is slim`, tall <= 62, String(tall));
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    await tap(num(1));

    // Scrolling with the finger or the mouse on the words, and selecting them.
    await page.evaluate(() => (window.__jumps.length = 0));
    const box = await spot("bravo");
    if (hasTouch) {
      const finger = await ctx.newCDPSession(page);
      const send = (type, y) =>
        finger.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: type === "touchEnd" ? [] : [{ x: box.x + 5, y }],
        });
      await send("touchStart", box.y + 5);
      for (let d = 20; d <= 160; d += 20) await send("touchMove", box.y + 5 - d);
      await send("touchEnd");
    } else {
      await page.mouse.move(box.x + 5, box.y + 5);
      await page.mouse.wheel(0, 150);
    }
    await page.waitForTimeout(400);
    check(
      `${name}: scrolling over a verse does nothing`,
      (await label()) === "Pause" && !(await page.evaluate(() => window.__jumps.length)),
    );

    // Tapped while the chapter is still loading: it starts at that verse.
    await page.evaluate(() => {
      document.querySelector("#readOff").click();
      window.__jumps.length = 0;
      document.querySelector("#playBtn").click();
      document.querySelector("#listenAsk [data-page=mine]")?.click();
      document.querySelector('#reader [data-number="3"]').click();
    });
    await page.waitForTimeout(700);
    const last = await page.evaluate(() => window.__jumps.at(-1));
    check(`${name}: tapped while loading, it starts at that verse`, last === 2.4, String(last));

    // Buddy never covers the settings.
    await page.click("#listenMore");
    const buddyShows = () =>
      page.$$eval(".buddy, .buddy-say", (all) =>
        all.some((el) => el.offsetWidth && getComputedStyle(el).visibility === "visible"),
      );
    check(`${name}: Buddy steps aside for the settings`, !(await buddyShows()));
    await page.click("#listenClose");
    check(`${name}: and comes back`, await buddyShows());

    // Beside the notes in a split screen, also with the divider dragged: every button fits.
    if (name !== "phone") {
      const fits = async (tallest = 62) =>
        (await inReach()) &&
        (await page.$eval(
          "#listenBar",
          (el, h) => el.scrollWidth <= el.clientWidth && el.offsetHeight <= h,
          tallest,
        ));
      await page.click("[data-readmode=split]");
      await page.waitForTimeout(600);
      const side = page.locator(".split-pane button", { hasText: "Right" });
      if (await side.isVisible()) await side.click();
      await page.waitForTimeout(600);
      check(
        `${name}: split screen is side by side`,
        await page.evaluate(() => document.body.matches(".split-side")),
      );
      check(`${name}: beside the notes, all four buttons fit`, await fits());
      const grip = await page.locator(".sp-bar").boundingBox();
      await page.mouse.move(grip.x + 14, grip.y + 300);
      await page.mouse.down();
      await page.mouse.move(grip.x - 80, grip.y + 300, { steps: 6 });
      await page.mouse.up();
      await page.waitForTimeout(400);
      const width = await page.$eval("#listenBar", (el) => el.offsetWidth);
      check(`${name}: with the divider dragged, they still fit`, await fits(120), `${width} wide`);
      await page.click("#readOff");
      await page.waitForTimeout(300);
      check(
        `${name}: and off, Read aloud, the word sizes and More fit`,
        await page.$eval("#listenBar", (el) => el.scrollWidth <= el.clientWidth),
        `${width} wide`,
      );
      await page.click("#playBtn");
      if (await page.isVisible("#listenAsk[open]")) await page.click("#listenAsk [data-page=mine]");
      await page.click("[data-readmode=study]");
      await page.waitForTimeout(600);
    }

    await page.click("#readOff");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    check(
      `${name}: off, a tap on a number opens the verse's window`,
      (await tap('#reader [data-number="2"]')) === "" && (await windows()) === 1,
    );
    check(`${name}: and nothing is read`, (await label()) === "Read aloud");
    await page.keyboard.press("Escape");
    check(
      `${name}: off, the bar doesn't follow, and has the size of the words again`,
      (await page.$eval("#listenBar", (el) => getComputedStyle(el).position)) === "relative" &&
        (await page.isVisible("#textMore")) &&
        !(await page.isVisible("#readAgain")),
    );
    check(`${name}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
