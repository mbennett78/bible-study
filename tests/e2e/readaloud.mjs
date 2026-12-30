// Read to me: one switch. On, it reads this chapter and every chapter opened after it, going
// on to the next by itself. Off, it stops. It is remembered, but never starts talking by
// itself when the app is first opened.
// Run: node tests/e2e/readaloud.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => {
    const ch = new URL(r.request().url()).pathname.split("/").pop();
    r.fulfill({
      json: { data: { content: `<p><span class="v" data-number="1">1</span>Words of ${ch}.</p>` } },
    });
  });
  await ctx.addInitScript(() => {
    if (!localStorage.getItem("bible-study:v1"))
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({
          apiBibleKey: "k",
          nasbBibleId: "x",
          setup: { done: true },
          bereanOffered: true,
          last: { book: "JHN", chapter: 1 },
        }),
      );
    // Pretend speech: each piece "finishes" quickly, so a chapter ends and the next can begin.
    window.__said = [];
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: {
        speak: (u) => {
          window.__said.push(u.text);
          setTimeout(() => u.onend && u.onend(), 30);
        },
        cancel() {},
        getVoices: () => [],
        addEventListener() {},
      },
    });
    window.SpeechSynthesisUtterance = function (t) {
      this.text = t;
    };
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await page.waitForTimeout(400);
  const said = () => page.evaluate(() => window.__said.join(" | "));
  check("the switch is called Read to me", /Read to me/.test(await page.textContent("#listenBar")));
  check("nothing is read until asked", (await said()) === "");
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
  await page.waitForTimeout(1200);
  const heard = await said();
  check(
    "turning it on reads this chapter",
    /John, chapter 1/.test(heard) && /Words of JHN\.1/.test(heard),
    heard,
  );
  check(
    "and goes on to the next chapter by itself",
    /John, chapter 2/.test(heard) && /Words of JHN\.2/.test(heard),
    heard,
  );
  await page.click("#driveQuick");
  await page.waitForTimeout(200);
  await page.evaluate(() => {
    window.__said = [];
  });
  await page.click("#nextCh");
  await page.waitForTimeout(500);
  check("turned off: the next chapter isn't read", (await said()) === "", await said());
  await page.click("#driveQuick");
  await page.waitForTimeout(150);
  check(
    "the switch is remembered",
    await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).modes.drive === true),
  );
  await page.reload();
  await page.waitForTimeout(800);
  await page.evaluate(() => {
    window.__said = [];
    document.querySelector(".tabbar [data-view=read]").click();
  });
  await page.waitForTimeout(500);
  check("reopening the app doesn't start talking by itself", (await said()) === "");
  check("the switch still shows on", await page.$eval("#driveQuick", (i) => i.checked));
  check("no page errors", !errors.length, errors.join(" | "));
  await ctx.close();

  // On an iPad: a pretend voice with Safari's habits. It drops words spoken in the same moment as
  // a cancel, sends nothing when it does, and is muted in Silent Mode unless asked to play anyway.
  const ipad = await browser.newContext({
    viewport: { width: 820, height: 1180 },
    userAgent: "Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Safari/604.1",
  });
  await ipad.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ipad.route(/api\.bible/, (r) => {
    const verses = "<p>First words.</p><p>Second words.</p><p>Third words.</p>";
    r.fulfill({ json: { data: { content: verses } } });
  });
  await ipad.addInitScript(() => {
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({
        apiBibleKey: "k",
        nasbBibleId: "x",
        setup: { done: true },
        bereanOffered: true,
        voiceVolume: 0.1, // set on another device
        last: { book: "JHN", chapter: 1 },
      }),
    );
    const session = { type: "auto" };
    Object.defineProperty(navigator, "audioSession", { configurable: true, value: session });
    window.__heard = [];
    window.__dead = false; // true: the voice never starts
    let cancelled = -1e9;
    let now = null;
    const voice = {
      speaking: false,
      pending: false,
      paused: false,
      speak(u) {
        if (window.__dead || performance.now() - cancelled < 100) return;
        now = u;
        voice.speaking = true;
        window.__heard.push({ text: u.text, volume: u.volume, session: session.type });
        setTimeout(() => u.onstart?.({}), 5);
        setTimeout(() => {
          if (now !== u) return;
          voice.speaking = false;
          u.onend?.({});
        }, 400);
      },
      cancel() {
        cancelled = performance.now();
        now = null;
        voice.speaking = false;
      },
      resume() {},
      getVoices: () => [],
      addEventListener() {},
    };
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: voice });
    window.SpeechSynthesisUtterance = function (t) {
      this.text = t;
    };
  });
  const pad = await ipad.newPage();
  pad.on("pageerror", (e) => errors.push(e.message));
  await pad.goto(site.url);
  await pad.waitForTimeout(800);
  await pad.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await pad.waitForTimeout(500);
  const heardOn = () => pad.evaluate(() => window.__heard);
  const label = async () => (await pad.textContent("#playBtn span")).trim();
  check("iPad: no sound hint until it's needed", await pad.$eval("#soundHint", (el) => el.hidden));
  await pad.click("#playBtn");
  await pad.waitForTimeout(150);
  let list = await heardOn();
  check("iPad: one tap starts the voice", list.length === 1, JSON.stringify(list));
  check("iPad: it asks to be heard in Silent Mode", list[0]?.session === "playback");
  check("iPad: a quiet volume from another device isn't used", list[0]?.volume === 1);
  check(
    "iPad: it says what to do if nothing is heard",
    /Silent Mode/.test(await pad.textContent("#soundHint")),
  );
  await pad.waitForTimeout(400);
  const marked = () => pad.$$eval("#reader .speaking", (all) => all.map((el) => el.textContent).join("|"));
  check("iPad: the part being read is marked", (await marked()) === "First words.", await marked());
  await pad.click("#playBtn"); // pause
  check("iPad: pausing takes the mark off the words", (await marked()) === "", await marked());
  check(
    "iPad: pausing hands the speaker back and hides the hint",
    await pad.evaluate(
      () => navigator.audioSession.type === "auto" && document.querySelector("#soundHint").hidden,
    ),
  );
  await pad.click("#playBtn"); // and straight on again
  await pad.waitForTimeout(500);
  list = await heardOn();
  check(
    "iPad: pause then play straight away is still heard, from the same place",
    list.length === 3 && list[2].text === list[1].text,
    JSON.stringify(list),
  );
  await pad.waitForTimeout(1900);
  list = await heardOn();
  check("iPad: it reads through to the end", /Third/.test(list.at(-1).text), JSON.stringify(list));
  check("iPad: nothing stays marked at the end", (await marked()) === "", await marked());
  check("iPad: the tip above the chapter isn't read", !/Tap any word/.test(JSON.stringify(list)));
  check("iPad: the button says Read aloud at the end", (await label()) === "Read aloud", await label());
  await pad.evaluate(() => {
    window.__dead = true;
  });
  await pad.evaluate(() => document.querySelector("#nextCh").click());
  await pad.waitForTimeout(700);
  await pad.click("#playBtn");
  await pad.waitForTimeout(6000);
  check(
    "iPad: a voice that won't start says so, and the button goes back",
    (await label()) === "Read aloud" && /didn't start/.test(await pad.textContent("#soundHint")),
    await label(),
  );
  check("iPad: no page errors", !errors.length, errors.join(" | "));
  await ipad.close();
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
