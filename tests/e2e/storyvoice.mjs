// The kids' story books read out loud: "Read it to me" on the cover, each page as it's turned, and
// one big speaker button. A page without a recording uses the device's own voice.
// Run: node tests/e2e/storyvoice.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const SHOTS = process.env.SHOTS; // a folder to save pictures in
const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  for (const [name, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["small phone", { width: 320, height: 568 }],
    ["phone on its side", { width: 844, height: 390 }],
    ["iPad", { width: 820, height: 1180 }],
  ]) {
    const ctx = await browser.newContext({ viewport, hasTouch: true, serviceWorkers: "block" });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Words.</p>" } } }));
    // Pretend sound: a recording "ends" after half a second, unless the test says it's missing.
    await ctx.addInitScript(() => {
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({
          apiBibleKey: "k",
          nasbBibleId: "x",
          setup: { done: true },
          welcomedBack: true,
          wordTipSeen: true,
          style: "animated",
          last: { book: "JON", chapter: 1 },
        }),
      );
      window.__played = [];
      window.__said = [];
      window.__missing = false;
      window.Audio = class {
        play() {
          if (window.__missing) return Promise.reject(new Error("missing"));
          window.__played.push(this.src);
          window.__playing = true;
          this.timer = setTimeout(() => {
            window.__playing = false;
            this.onended?.();
          }, 500);
          return Promise.resolve();
        }
        pause() {
          clearTimeout(this.timer);
          window.__playing = false;
        }
      };
      Object.defineProperty(window, "speechSynthesis", {
        configurable: true,
        value: {
          speak: (u) => {
            window.__said.push(u.text);
            setTimeout(() => u.onend?.({}), 200);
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
    // The files the recordings of these words would have.
    const files = await page.evaluate(async () => {
      const { storyRecording } = await import("./js/core/recordings.js");
      const { storyBooks } = await import("./js/art/story-books.js");
      const { openBook } = await import("./js/screens/story-book.js");
      openBook("JON.1");
      const book = storyBooks().find((b) => b.id === "JON.1");
      return [`${book.title}.`, ...book.pages.map((p) => p.words)].map(storyRecording);
    });
    const played = () => page.evaluate(() => window.__played);
    const box = (q) => page.locator(q).boundingBox();
    await page.waitForTimeout(500);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}-cover.png` });
    const listen = await box("[data-listen]");
    const { height, width } = viewport;
    check(
      `${name}: Read it to me is on the cover, and fits`,
      listen && listen.height >= 44 && listen.y + listen.height <= height && listen.x + listen.width <= width,
      JSON.stringify(listen),
    );
    check(`${name}: nothing is read until asked`, !(await played()).length);
    await page.click("[data-listen]");
    await page.waitForTimeout(800);
    const first = await played();
    check(`${name}: it says the name, then page 1`, first.join() === files.slice(0, 2).join(), first.join());
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}-page.png` });
    const speaker = await box("#storySpeak");
    const [next, words] = [await box('.sb-turn [data-turn="1"]'), await box(".sb-words")];
    check(
      `${name}: the speaker is big, and clear of Next and the words`,
      speaker.width >= 56 &&
        speaker.height >= 56 &&
        (speaker.x + speaker.width <= next.x || speaker.y + speaker.height <= next.y) &&
        speaker.y >= words.y + words.height - 1 &&
        speaker.y + speaker.height <= height,
      JSON.stringify([speaker, next, words]),
    );
    await page.click('.sb-turn [data-turn="1"]');
    await page.waitForTimeout(200);
    check(`${name}: turning the page reads it`, (await played()).at(-1) === files[2]);
    await page.click('.sb-turn [data-turn="1"]');
    await page.waitForTimeout(900);
    check(
      `${name}: turning early goes straight to the new page`,
      (await played()).slice(2).join() === files.slice(2, 4).join(),
    );
    await page.click("#storySpeak");
    await page.waitForTimeout(100);
    check(`${name}: the speaker reads the page again`, (await played()).at(-1) === files[3]);
    await page.click("#storySpeak");
    const count = (await played()).length;
    await page.click('.sb-turn [data-turn="1"]');
    await page.waitForTimeout(300);
    check(
      `${name}: tapped while reading, it goes quiet and stays quiet`,
      (await played()).length === count && !(await page.evaluate(() => window.__playing)),
    );
    await page.evaluate(() => (window.__missing = true));
    await page.click("#storySpeak");
    await page.waitForTimeout(700);
    const said = await page.evaluate(() => [
      window.__said,
      document.querySelector("#storyWords").textContent,
    ]);
    check(`${name}: without a recording the device reads it`, said[0].join() === said[1], said[0].join());
    await page.evaluate(() => (window.__missing = false));
    await page.click("#storySpeak");
    await page.click(".story-book .ws-close");
    await page.waitForTimeout(100);
    check(`${name}: closing the book goes quiet`, !(await page.evaluate(() => window.__playing)));
    await page.evaluate(async () => (await import("./js/screens/story-book.js")).openBook("LUK.15"));
    await page.click(".story-book .sb-main");
    await page.waitForTimeout(500);
    check(
      `${name}: a book that isn't recorded has no speaker`,
      !(await page.locator("#storySpeak, [data-listen]").filter({ visible: true }).count()) &&
        (await page.locator("#storyWords").isVisible()),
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
