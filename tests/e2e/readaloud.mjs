// Read to me: one switch. On, it reads this chapter and every chapter opened after it, going
// on to the next by itself. Off, it stops. It is remembered, but never starts talking by
// itself when the app is first opened.
// Run: node tests/e2e/readaloud.mjs
import { chromium, serve, check, fakeRecordings, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
const seed = () => {
  if (!localStorage.getItem("bible-study:v1"))
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({
        apiBibleKey: "k",
        nasbBibleId: "x",
        setup: { done: true },
        listenAs: "mine",
        listenOn: true,
        voiceVolume: 0.1,
        last: { book: "JHN", chapter: 1 },
      }),
    );
  const { play } = HTMLMediaElement.prototype;
  HTMLMediaElement.prototype.play = function () {
    window.__player = this; // the last sound played, and what it was allowed to do
    window.__session = navigator.audioSession?.type;
    return play.call(this);
  };
};
async function open(options) {
  const ctx = await browser.newContext({ ...options, serviceWorkers: "block" });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => {
    const ch = new URL(r.request().url()).pathname.split("/").pop();
    r.fulfill({
      json: { data: { content: `<p><span class="v" data-number="1">1</span>Words of ${ch}.</p>` } },
    });
  });
  const voices = await fakeRecordings(ctx);
  await ctx.addInitScript(seed);
  const page = await ctx.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  return { ctx, page, heard: () => voices.asked.filter((a) => a.endsWith("m4a")).join() };
}
const toRead = async (page) => {
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await page.waitForTimeout(400);
};
try {
  const { ctx, page, heard } = await open({ viewport: { width: 390, height: 844 } });
  await page.goto(site.url);
  await toRead(page);
  check("the switch is called Read to me", /Read to me/.test(await page.textContent("#listenBar")));
  check("nothing is read until asked", heard() === "", heard());
  check(
    "read aloud starts folded: one Play button and More",
    (await page.isVisible("#playBtn")) &&
      (await page.isVisible("#listenMore")) &&
      !(await page.isVisible("#driveQuick")),
  );
  await page.click("#listenMore");
  await page.waitForTimeout(150);
  check(
    "More opens speed, sleep timer and Read to me",
    (await page.isVisible("#driveQuick")) &&
      (await page.isVisible("#quickRate")) &&
      (await page.isVisible("#sleepSel")),
  );
  await page.click("#driveQuick");
  await page.waitForTimeout(1000);
  check("turning it on reads this chapter", /JHN\.1\.m4a/.test(heard()), heard());
  await page.waitForTimeout(4500);
  check("and goes on to the next chapter by itself", /JHN\.2\.m4a/.test(heard()), heard());
  await page.click("#driveQuick");
  await page.waitForTimeout(200);
  await page.click("#nextCh");
  await page.waitForTimeout(500);
  check("turned off: the next chapter isn't read", !/JHN\.3/.test(heard()), heard());

  check("a tap anywhere else closed the settings", !(await page.isVisible("#listenChoices")));

  // Off, then on again: the question comes first, and a no turns the switch off.
  await page.click("#listenMore");
  await page.click("#driveQuick");
  check("turned on again, it asks how to listen", await page.isVisible("#listenAsk[open]"));
  await page.click("#listenAsk [data-no]");
  await page.waitForTimeout(150);
  check("No, thanks turns the switch off", !(await page.$eval("#driveQuick", (i) => i.checked)));
  await page.click("#driveQuick");
  await page.click("#listenAsk [data-page=mine]");
  await page.waitForTimeout(500);
  check("a yes reads the chapter", /JHN\.3\.m4a/.test(heard()), heard());
  check(
    "the switch is remembered",
    await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).modes.drive === true),
  );
  const before = heard();
  await page.reload();
  await toRead(page);
  await page.waitForTimeout(500);
  check("reopening the app doesn't start talking by itself", heard() === before, heard());
  check("the switch still shows on", await page.$eval("#driveQuick", (i) => i.checked));

  // The sleep timer: at the end of the chapter it stops, whatever the switch says.
  await page.click("#listenMore");
  await page.selectOption("#sleepSel", "chapter");
  await page.click("#listenClose");
  await page.click("#playBtn");
  await page.waitForTimeout(5200);
  check("the sleep timer stops at the end of the chapter", !/JHN\.4/.test(heard()), heard());
  await page.click("#nextCh");
  await page.waitForTimeout(500);
  check("and the next chapter stays quiet", !/JHN\.4/.test(heard()), heard());
  check("no page errors", !page.errors.length, page.errors.join(" | "));
  await ctx.close();

  // On an iPad: heard in Silent Mode, and the speaker is handed back afterwards.
  const ipad = await open({
    viewport: { width: 820, height: 1180 },
    userAgent: "Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Safari/604.1",
  });
  const pad = ipad.page;
  await pad.addInitScript(() =>
    Object.defineProperty(navigator, "audioSession", { configurable: true, value: { type: "auto" } }),
  );
  await pad.goto(site.url);
  await toRead(pad);
  await pad.click("#playBtn");
  await pad.waitForTimeout(1000);
  check("iPad: one tap starts the voice", /JHN\.1\.m4a/.test(ipad.heard()), ipad.heard());
  check(
    "iPad: it asks to be heard in Silent Mode",
    (await pad.evaluate(() => window.__session)) === "playback",
  );
  check(
    "iPad: a quiet volume from another device isn't used",
    (await pad.evaluate(() => window.__player.volume)) === 1,
  );
  const marked = () => pad.$$eval("#reader .speaking", (all) => all.length);
  check("iPad: the part being read is marked", (await marked()) === 1);
  await pad.click("#playBtn"); // pause
  check("iPad: pausing takes the mark off the words", (await marked()) === 0);
  check(
    "iPad: pausing hands the speaker back",
    await pad.evaluate(() => navigator.audioSession.type === "auto"),
  );
  await pad.click("#playBtn"); // and straight on again
  await pad.waitForTimeout(300);
  check(
    "iPad: pause then play goes on from the same place",
    (await pad.evaluate(() => window.__player.currentTime)) > 0.8,
  );
  check("iPad: no page errors", !pad.errors.length, pad.errors.join(" | "));
  await ipad.ctx.close();
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
