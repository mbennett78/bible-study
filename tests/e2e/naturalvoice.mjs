// The natural voices: Read aloud offers the Berean once, reads it from a recording, follows the verses,
// changes between Male and Female, and then the same button reads the next chapter.
// Run: node tests/e2e/naturalvoice.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

// Four seconds of quiet, as a sound file.
const quiet = () => {
  const size = 32000;
  const wav = Buffer.alloc(44 + size, 128);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + size, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(8000, 24);
  wav.writeUInt32LE(8000, 28);
  wav.writeUInt16LE(1, 32);
  wav.writeUInt16LE(8, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(size, 40);
  return wav;
};
const SHOTS = process.env.SHOTS; // a folder to save pictures in
const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  for (const [name, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["iPad", { width: 820, height: 1180 }],
  ]) {
    const ctx = await browser.newContext({ viewport, serviceWorkers: "block" });
    const asked = [];
    let broken = false;
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) =>
      r.fulfill({ json: { data: { content: `<p><span class="v" data-number="1">1</span>My words.</p>` } } }),
    );
    await ctx.route(/\/audio\/a[mf]_\w+\//, (r) => {
      const url = r.request().url();
      asked.push(url.split("/audio/")[1]);
      if (broken) return r.fulfill({ status: 404 });
      const headers = { "access-control-allow-origin": "*" };
      if (url.endsWith("json")) return r.fulfill({ headers, json: { 1: 0.4, 2: 1.2, 3: 2.4 } });
      // In parts, the way the real website sends it, so the player can jump ahead.
      const sound = quiet();
      const from = Number(/bytes=(\d+)/.exec(r.request().headers().range || "")?.[1] || 0);
      return r.fulfill({
        status: 206,
        headers: {
          ...headers,
          "accept-ranges": "bytes",
          "content-range": `bytes ${from}-${sound.length - 1}/${sound.length}`,
        },
        contentType: "audio/wav",
        body: sound.subarray(from),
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
            welcomedBack: true,
            wordTipSeen: true,
            last: { book: "JHN", chapter: 3 },
          }),
        );
      const { play } = HTMLMediaElement.prototype;
      HTMLMediaElement.prototype.play = function () {
        window.__player = this; // the last sound played, so a test can interrupt it
        return play.call(this);
      };
      window.__said = [];
      Object.defineProperty(window, "speechSynthesis", {
        configurable: true,
        value: {
          speak: (u) => {
            window.__said.push(u.text);
            setTimeout(() => u.onend?.({}), 30);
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
    await page.waitForTimeout(500);
    const shot = (what) => SHOTS && page.screenshot({ path: `${SHOTS}/${name}-${what}.png` });
    const label = async () => (await page.textContent("#playBtn span")).trim();
    const reading = () =>
      page.evaluate(() => document.querySelector("#reader .speaking [data-number]")?.dataset.number);
    const saved = (key) => page.evaluate((k) => JSON.parse(localStorage.getItem("bible-study:v1"))[k], key);

    // Not now: their own version, in the device's voice, and it doesn't ask again.
    await page.click("#playBtn");
    check(`${name}: Read aloud offers a natural voice`, await page.isVisible("#bereanOffer[open]"));
    check(`${name}: it names the chapter`, /John 3/.test(await page.textContent("#bereanOffer")));
    await shot("offer");
    await page.click("#bereanOffer [data-no]");
    await page.waitForTimeout(400);
    check(
      `${name}: Not now reads their version in the device's voice`,
      /My words/.test(await page.evaluate(() => window.__said.join())) && !asked.length,
    );
    await page.click("#playBtn");
    check(`${name}: it asks only once`, !(await page.isVisible("#bereanOffer[open]")));
    await page.waitForTimeout(500);

    // More: Female, and Yes.
    await page.click("#listenMore");
    await shot("more");
    await page.click("#voicePick [data-voice=female]");
    check(`${name}: choosing a voice offers the Berean`, await page.isVisible("#bereanOffer[open]"));
    await page.click("#bereanOffer [data-yes]");
    await page.waitForTimeout(900);
    check(`${name}: Yes switches to the Berean`, (await saved("version")) === "BSB");
    check(
      `${name}: and shows its words`,
      /For God so loved the world/.test(await page.textContent("#reader")),
    );
    check(`${name}: read by the female voice`, asked.includes("af_heart/JHN.3.m4a"), asked.join());
    check(`${name}: Female is marked`, await page.isVisible('[data-voice=female][aria-pressed="true"]'));
    check(`${name}: the button says Pause`, (await label()) === "Pause", await label());
    await shot("berean");
    await page.waitForTimeout(900);
    check(`${name}: the highlight follows the verses`, (await reading()) === "2", await reading());

    // Male, from the same place.
    await page.click("#voicePick [data-voice=male]");
    await page.waitForTimeout(500);
    check(`${name}: Male takes over`, asked.includes("am_michael/JHN.3.m4a"), asked.join());
    check(`${name}: from the same verse`, (await reading()) === "2", await reading());
    await page.click("#playBtn");
    check(`${name}: it pauses`, (await label()) === "Read aloud", await label());
    check(`${name}: and nothing stays marked`, (await reading()) === undefined, await reading());
    await page.click("#playBtn");
    await page.waitForTimeout(300);
    check(`${name}: going on marks the same verse`, (await reading()) === "2", await reading());
    await page.evaluate(() => window.__player.pause()); // as a phone call or a song does
    await page.waitForTimeout(200);
    check(
      `${name}: paused by the device, the mark goes and the button says so`,
      (await reading()) === undefined && (await label()) === "Read aloud",
      `${await reading()} ${await label()}`,
    );
    await page.click("#playBtn");
    await page.waitForTimeout(3400);
    check(`${name}: at the end, the button offers the next chapter`, (await label()) === "Read John 4");
    await shot("next");
    await page.click("#readOn");
    await page.waitForTimeout(900);
    check(
      `${name}: one tap opens it and reads it`,
      asked.includes("am_michael/JHN.4.m4a") && (await saved("last")).chapter === 4,
      asked.join(),
    );
    check(`${name}: and it says Pause again`, (await label()) === "Pause", await label());

    // With no signal the device's voice reads the Berean.
    await page.click("#playBtn");
    broken = true;
    await page.evaluate(() => {
      window.__said = [];
      document.querySelector("#nextCh").click();
    });
    await page.waitForTimeout(700);
    await page.click("#playBtn");
    await page.waitForTimeout(900);
    check(
      `${name}: without the recording, the device's voice reads`,
      /John, chapter 5/.test(await page.evaluate(() => window.__said.join())),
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
