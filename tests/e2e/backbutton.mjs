// The browser's Back button: one step back inside the app each time, and out of it only from Home.
import { SUPA, check, chromium, finish, serve } from "./harness.mjs";

const site = await serve();
const BEFORE = `${site.url}icons/icon.svg`; // the page someone was on before the app
const browser = await chromium.launch();
const TEXT = Array.from({ length: 60 }, (_, i) => `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Words of the verse.</p>`).join(""); // prettier-ignore

async function start({ standalone = false, phone = false, style = "classic" } = {}) {
  const viewport = phone ? { width: 390, height: 844 } : { width: 1280, height: 800 };
  const ctx = await browser.newContext({ viewport, hasTouch: phone, serviceWorkers: "block" });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: TEXT } } }));
  await ctx.route(`${SUPA}/**`, (r) => r.fulfill({ json: {} }));
  await ctx.addInitScript(
    ([alone, style]) => {
      if (alone) Object.defineProperty(navigator, "standalone", { get: () => true });
      if (!localStorage.getItem("bible-study:v1"))
        localStorage.setItem(
          "bible-study:v1",
          JSON.stringify({ style, apiBibleKey: "k", nasbBibleId: "x", setup: { done: true }, buddyMet: true, tourSeen: true, welcomedBack: true, lookPicked: true, last: { book: "JHN", chapter: 3 } }), // prettier-ignore
        );
    },
    [standalone, style],
  );
  const page = await ctx.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  await page.goto(BEFORE);
  await page.goto(site.url);
  await page.waitForTimeout(900);
  page.view = () => page.evaluate(() => document.body.dataset.view);
  page.back = async () => {
    await page.evaluate(() => history.back()).catch(() => {});
    await page.waitForTimeout(400);
  };
  page.open = async (name) => {
    await page.click(`.tabbar [data-view=${name}]`);
    await page.waitForTimeout(700);
  };
  return page;
}

let stopped;
try {
  {
    const page = await start();
    await page.open("read");
    check("the browser tab names the chapter", (await page.title()) === "John 3 · Bible Study");
    await page.mouse.wheel(0, 700);
    await page.waitForTimeout(400);
    const y = await page.evaluate(() => window.scrollY);
    await page.open("notes");
    check("and the page", (await page.title()) === "My Notes · Bible Study");
    await page.back();
    check("Back goes from Notes to the chapter", (await page.view()) === "read");
    const now = await page.evaluate(() => window.scrollY);
    check("at the same spot", y > 300 && Math.abs(now - y) < 5, `${y} then ${now}`);

    await page.click("#refButton");
    await page.waitForTimeout(700);
    await page.back();
    check(
      "Back closes a window and leaves the page behind it alone",
      (await page.view()) === "read" && !(await page.$("dialog[open]")),
    );

    await page.open("settings");
    await page.click("#view-settings .set-group summary");
    await page.waitForTimeout(700);
    await page.back();
    check(
      "Back closes one page of Settings first",
      (await page.view()) === "settings" && !(await page.$("#view-settings .set-group[open]")),
    );
    await page.back();
    check("then Settings", (await page.view()) === "read");
    await page.back();
    check("then the chapter, to Home", (await page.view()) === "home");
    await page.back();
    check("and from Home it leaves the app", page.url() === BEFORE, page.url());
    check("no errors", !page.errors.length, page.errors.join());
    await page.context().close();
  }
  {
    const page = await start();
    const open = (sel) => page.$eval(sel, (d) => d.open).catch(() => false);
    await page.click(".tabbar [data-open-games]");
    await page.click("dialog.quest [data-mode=solo]");
    await page.waitForTimeout(400);
    await page.$eval("[data-lv]", (b) => b.click()).catch(() => {});
    await page.waitForTimeout(700);
    await page.back();
    check(
      "Back in the middle of a game asks first",
      (await open("dialog.quest")) && (await open(".ask-first")),
    );
    await page.back();
    check("Back again keeps playing", (await open("dialog.quest")) && !(await open(".ask-first")));
    await page.back();
    await page.click(".ask-first [data-yes]");
    await page.waitForTimeout(700);
    check("Leave leaves the game", !(await open("dialog.quest")) && (await page.view()) === "home");
    check("no errors", !page.errors.length, page.errors.join());
    await page.context().close();
  }
  {
    const page = await start();
    await page.open("notes");
    await page.click("#pageClose");
    await page.waitForTimeout(700);
    check("✕ Close still goes Home", (await page.view()) === "home");
    await page.back();
    await page.waitForTimeout(300);
    check("one Back then leaves the app, with no wasted step", page.url() === BEFORE, page.url());
    await page.context().close();
  }
  {
    const page = await start({ phone: true, style: "animated" });
    const open = (sel) => page.$eval(sel, (d) => d.open).catch(() => false);
    await page.locator("[data-stories] >> visible=true").first().tap();
    await page.waitForTimeout(700);
    await page.locator(".story-list :is(.sl-cover, .sl-story) >> visible=true").first().tap();
    await page.waitForTimeout(900);
    for (let i = 0; i < 2; i++) {
      await page.locator('.story-book [data-turn="1"] >> visible=true').last().tap();
      await page.waitForTimeout(700);
    }
    check(
      "a story book turns its pages by touch",
      /^Page 2/.test(await page.textContent("#storyPage")),
      await page.textContent("#storyPage"),
    );
    await page.back();
    check(
      "Back closes the book, to the library",
      !(await open(".story-book")) && (await open(".story-list")),
    );
    await page.back();
    check("Back again closes the library", !(await open(".story-list")) && (await page.view()) === "home");
    check("no errors", !page.errors.length, page.errors.join());
    await page.context().close();
  }
  {
    const page = await start({ standalone: true });
    const before = await page.evaluate(() => history.length);
    await page.open("notes");
    check(
      "on an iPhone's Home Screen nothing changes",
      (await page.evaluate(() => history.length)) === before,
    );
    await page.context().close();
  }
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
