// The kids' story books read out loud: "Read it to me" on the cover, each page as it's turned, and
// one big speaker button, with quieter and louder beside it. A page without a recording uses the device's own voice.
// Run: node tests/e2e/storyvoice.mjs
import { chromium, serve, check, finish } from "./harness.mjs";
import { wavFile } from "../../js/core/loudness.js";

const RATE = 44100;
const TONE = Buffer.from(
  wavFile(Float32Array.from({ length: RATE / 2 }, (_, i) => 0.3 * Math.sin((i * 440 * 2 * Math.PI) / RATE))),
);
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
    // Every recording is a plain tone, so the test can measure how loud it's played.
    await ctx.route(/voices\/stories/, (r) => r.fulfill({ contentType: "audio/wav", body: TONE }));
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
      window.__blobs = {}; // each quieter or louder copy, by its address
      const make = URL.createObjectURL.bind(URL);
      URL.createObjectURL = (blob) => {
        const url = make(blob);
        window.__blobs[url] = blob;
        return url;
      };
      window.__played = [];
      window.__said = [];
      window.__missing = false;
      window.Audio = class {
        play() {
          if (window.__missing) return Promise.reject(new Error("missing"));
          window.__audio = this;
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
      return [`${book.title}.`, ...book.pages.map((p) => p.words)].map((words) =>
        storyRecording(words, "female"),
      );
    });
    const played = () => page.evaluate(() => window.__played);
    const box = (q) => page.locator(q).boundingBox();
    await page.waitForTimeout(500);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}-cover.png` });
    const { height, width } = viewport;
    for (const voice of ["female", "male"]) {
      const listen = await box(`[data-listen=${voice}]`);
      check(
        `${name}: Read it to me, ${voice}, is on the cover, and fits`,
        listen &&
          listen.height >= 44 &&
          listen.y + listen.height <= height &&
          listen.x + listen.width <= width,
        JSON.stringify(listen),
      );
    }
    check(`${name}: nothing is read until asked`, !(await played()).length);
    await page.click("[data-listen=female]");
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
    const on = () => page.locator("#storySpeak").getAttribute("aria-pressed");
    check(`${name}: after a page is read, the sound still shows as on`, (await on()) === "true");
    await page.click("#storySpeak");
    const count = (await played()).length;
    await page.click('.sb-turn [data-turn="1"]');
    await page.waitForTimeout(300);
    check(
      `${name}: the speaker turns the sound off, and it stays off`,
      (await played()).length === count &&
        !(await page.evaluate(() => window.__playing)) &&
        (await on()) === "false",
    );
    await page.click("#storySpeak");
    await page.waitForTimeout(100);
    check(`${name}: tapped again, it reads this page`, (await played()).at(-1) === files[4]);
    await page.evaluate(() => window.__audio.onpause());
    check(`${name}: when a phone call stops the sound, the speaker is ready again`, (await on()) === "false");

    // The face in the corner: one tap changes who reads, from this page on.
    const male = (file) => file.replace("stories/", "stories-male/");
    const face = await box("#storyVoice");
    check(
      `${name}: the face is easy to tap`,
      face.width >= 44 && face.height >= 44 && face.x >= 0,
      JSON.stringify(face),
    );
    await page.click("#storyVoice");
    await page.waitForTimeout(100);
    check(
      `${name}: the face changes to the male voice, which reads this page`,
      (await played()).at(-1) === male(files[4]) && (await on()) === "true",
      (await played()).at(-1),
    );
    await page.click('.sb-turn [data-turn="1"]');
    await page.waitForTimeout(100);
    check(`${name}: the next page has the male voice too`, (await played()).at(-1) === male(files[5]));
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}-male.png` });
    await page.click("#storyVoice");
    await page.click('.sb-turn [data-turn="-1"]');
    await page.click("#storySpeak");

    // Quieter and louder: the sound itself changes, because iPhones ignore a page's volume setting.
    const step = (by) => page.locator(`[data-louder="${by}"]`);
    const bars = () => page.locator("#storyBars .lit").count();
    // How strong the sound being played is, next to the recording's own strength.
    const strength = () =>
      page.evaluate(async () => {
        const wav = new DataView(await window.__blobs[window.__audio.src].arrayBuffer());
        let sum = 0;
        for (let i = 44; i < wav.byteLength; i += 2) sum += (wav.getInt16(i, true) / 32768) ** 2;
        return Math.sqrt(sum / ((wav.byteLength - 44) / 2)) / (0.3 / Math.SQRT2);
      });
    for (const by of [-1, 1]) {
      const b = await step(by).boundingBox();
      check(
        `${name}: ${by < 0 ? "quieter" : "louder"} is big and on the screen`,
        b.width >= 48 && b.height >= 48 && b.x >= 0 && b.x + b.width <= width && b.y + b.height <= height,
        JSON.stringify(b),
      );
    }
    check(`${name}: it starts at 4 of 5`, (await bars()) === 4);
    await step(1).click();
    await page.waitForTimeout(350);
    check(
      `${name}: louder turns the sound on, and it is louder`,
      (await on()) === "true" && (await bars()) === 5 && (await strength()) > 1.5,
      String(await strength()),
    );
    for (let i = 0; i < 4; i++) await step(-1).click();
    await page.click("#storySpeak");
    await page.click("#storySpeak");
    await page.waitForTimeout(350);
    const soft = await strength();
    check(
      `${name}: quieter goes down to a whisper, never to nothing`,
      (await bars()) === 1 && soft > 0.08 && soft < 0.16 && (await step(-1).isDisabled()),
      String(soft),
    );
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name.replaceAll(" ", "-")}-quiet.png` });
    check(
      `${name}: the choice is remembered`,
      (await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).storyVolume)) === 0,
    );
    for (let i = 0; i < 3; i++) await step(1).click();
    await page.click("#storySpeak");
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
