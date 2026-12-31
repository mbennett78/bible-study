// Read aloud in a version other than the Berean: one short question, then the natural voice reads chapter
// after chapter, with their own version or the Berean on the page, until they tap Stop. The device's own
// voice never reads a chapter.
// Run: node tests/e2e/naturalvoice.mjs
import { chromium, serve, check, fakeRecordings, finish } from "./harness.mjs";

const SHOTS = process.env.SHOTS; // a folder to save pictures in
const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  for (const [name, viewport] of [
    ["small phone", { width: 320, height: 640 }],
    ["phone", { width: 390, height: 844 }],
    ["iPad", { width: 820, height: 1180 }],
    ["computer", { width: 1280, height: 800 }],
  ]) {
    const ctx = await browser.newContext({ viewport, serviceWorkers: "block", deviceScaleFactor: 2 });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    // Their own version has verses 1 and 2 in one paragraph, then a heading, then verse 3.
    const v = (n, words) => `<span class="v" data-number="${n}">${n}</span>${words}`;
    const mine = `<p>${v(1, "My words. ")}${v(2, "More of my words.")}</p><h3>A heading</h3><p>${v(3, "My last words.")}</p>`;
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: mine } } }));
    const voices = await fakeRecordings(ctx);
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
      window.__said = 0;
      if (window.speechSynthesis)
        window.speechSynthesis.speak = () => {
          window.__said++;
        };
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const readPage = async () => {
      await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
      await page.waitForTimeout(500);
    };
    await page.goto(site.url);
    await page.waitForTimeout(800);
    await readPage();
    const shot = (what) => SHOTS && page.screenshot({ path: `${SHOTS}/${name}-${what}.png` });
    const label = async () => (await page.textContent("#playBtn span")).trim();
    const reading = () =>
      page.$$eval("#reader .speaking", (all) => all.map((el) => el.textContent).join("|"));
    const saved = (key) => page.evaluate((k) => JSON.parse(localStorage.getItem("bible-study:v1"))[k], key);
    const asking = () => page.isVisible("#listenAsk[open]");
    const words = () => page.textContent("#reader");
    const next = async () => {
      await page.evaluate(() => document.querySelector("#nextCh").click());
      await page.waitForTimeout(700);
    };

    // The question, and a no.
    check(`${name}: no Stop button before it's on`, !(await page.isVisible("#readOff")));
    await page.click("#playBtn");
    check(`${name}: the first tap asks`, await asking());
    check(`${name}: it says it's the Berean`, /Berean/.test(await page.textContent("#listenAsk h2")));
    await shot("ask");
    await page.click("#listenAsk [data-no]");
    await page.waitForTimeout(300);
    check(`${name}: No, thanks plays nothing`, !voices.asked.length && (await label()) === "Read aloud");
    await page.click("#playBtn");
    check(`${name}: a no isn't remembered`, await asking());
    await page.keyboard.press("Escape");
    check(`${name}: Escape is a no too`, !(await asking()) && !voices.asked.length);

    // Keep my version.
    await page.click("#playBtn");
    await page.click("#listenAsk [data-page=mine]");
    await page.waitForTimeout(700);
    check(
      `${name}: the male voice reads`,
      voices.asked.includes("am_michael/JHN.3.m4a"),
      voices.asked.join(),
    );
    check(`${name}: their version stays on the page`, /My words/.test(await words()));
    check(`${name}: it says the voice is the Berean`, await page.isVisible("#hearing"));
    check(
      `${name}: the button says Pause, beside Stop`,
      (await label()) === "Pause" && (await page.isVisible("#readOff")),
    );
    const bar = await page.$eval("#listenBar", (el) => [el.scrollWidth, el.clientWidth]);
    check(`${name}: the buttons fit`, bar[0] <= bar[1], bar.join());
    await shot("mine");
    await page.waitForTimeout(800);
    check(
      `${name}: verse 2 marks the paragraph it's in`,
      /More of my words/.test(await reading()),
      await reading(),
    );
    // The sound can start a moment late on a busy machine, so wait for verse 3 instead of a fixed time.
    for (let i = 0; i < 25 && !/My last words/.test(await reading()); i++) await page.waitForTimeout(100);
    check(`${name}: then verse 3's`, /My last words/.test(await reading()), await reading());

    // The next chapter reads by itself, with no question.
    await next();
    check(
      `${name}: Next keeps reading`,
      voices.asked.includes("am_michael/JHN.4.m4a") && (await label()) === "Pause",
      voices.asked.join(),
    );
    check(`${name}: without asking`, !(await asking()));
    await page.waitForTimeout(4200);
    check(`${name}: at the end it stays on the chapter`, (await saved("last")).chapter === 4);
    check(
      `${name}: and offers the next one`,
      (await label()) === "Next chapter" && (await page.isVisible("#readOn")),
    );
    await shot("end");
    await next();
    check(
      `${name}: Next after the end reads too`,
      voices.asked.includes("am_michael/JHN.5.m4a") && (await label()) === "Pause",
    );

    // Pausing isn't turning it off, but it stays quiet.
    await page.click("#playBtn");
    check(
      `${name}: it pauses, and nothing stays marked`,
      (await label()) === "Read aloud" && (await reading()) === "",
    );
    await next();
    check(`${name}: paused, the next chapter isn't read`, !voices.asked.some((a) => /JHN\.6/.test(a)));
    await page.click("#playBtn");
    await page.waitForTimeout(500);
    check(`${name}: going on doesn't ask again`, !(await asking()) && (await label()) === "Pause");
    await page.evaluate(() => window.__player.pause()); // as a phone call or a song does
    await page.waitForTimeout(200);
    check(
      `${name}: paused by the device, the button says so`,
      (await label()) === "Read aloud",
      await label(),
    );
    await page.click("#playBtn");

    // Voice and page, in More, which closes from the top right like a window.
    await page.waitForTimeout(1300);
    await page.click("#listenMore");
    const corner = await page.evaluate(() => {
      const [box, close] = ["#listenChoices", "#listenClose"].map((s) =>
        document.querySelector(s).getBoundingClientRect(),
      );
      return [close.top - box.top, box.right - close.right, close.height].map(Math.round);
    });
    check(
      `${name}: the settings have a Close button at the top right`,
      corner[0] < 24 && corner[1] < 32 && corner[2] >= 44,
      corner.join(),
    );
    await shot("more");
    await page.click("#listenClose");
    check(`${name}: Close closes them`, !(await page.isVisible("#listenChoices")));
    await page.click("#listenMore");
    await page.keyboard.press("Escape");
    check(`${name}: Escape does too`, !(await page.isVisible("#listenChoices")));
    await page.click("#listenMore");
    await page.click("#voicePick [data-voice=female]");
    await page.waitForTimeout(500);
    check(
      `${name}: Female takes over`,
      voices.asked.includes("af_heart/JHN.6.m4a") && (await label()) === "Pause",
    );
    check(`${name}: Female is marked`, await page.isVisible('[data-voice=female][aria-pressed="true"]'));
    await page.click("#pagePick [data-page=berean]");
    await page.waitForTimeout(700);
    check(
      `${name}: Berean shows its words and goes on reading`,
      /crossed to the other side/.test(await words()) && (await label()) === "Pause",
      await label(),
    );
    const at = await page.evaluate(() => window.__player.currentTime);
    check(`${name}: from the same place`, at > 1.2, String(at));
    await next();
    check(
      `${name}: the next chapter is in the Berean too`,
      /Jesus/.test(await words()) && voices.asked.includes("af_heart/JHN.7.m4a"),
    );

    // Stop.
    await page.click("#readOff");
    await page.waitForTimeout(600);
    check(
      `${name}: Stop brings their version back`,
      /My words/.test(await words()) && (await saved("version")) === "NASB",
    );
    check(
      `${name}: and it's quiet`,
      (await label()) === "Read aloud" &&
        !(await page.isVisible("#readOff")) &&
        (await page.evaluate(() => window.__player.paused)),
    );
    await next();
    check(`${name}: it stays off`, !voices.asked.some((a) => /JHN\.8/.test(a)));
    await page.click("#playBtn");
    check(
      `${name}: turned on again, it asks, with the last choice first`,
      (await page.textContent("#listenAsk [data-page]")) === "Listen, show the Berean",
    );
    await page.click("#listenAsk [data-page=berean]");
    await page.waitForTimeout(800);
    check(
      `${name}: it reads the Berean on the page`,
      !/My words/.test(await words()) &&
        (await label()) === "Pause" &&
        voices.asked.includes("af_heart/JHN.8.m4a"),
    );
    await shot("berean");

    // Closed while the page shows the Berean, the app opens on their own version, quietly.
    await page.reload();
    await page.waitForTimeout(800);
    await readPage();
    check(
      `${name}: opened again, their own version is back`,
      /My words/.test(await words()) && (await saved("version")) === "NASB",
    );
    check(`${name}: and nothing is read`, (await label()) === "Read aloud");

    // Without the recording it says so. The device's voice never reads.
    voices.broken = true;
    await page.click("#playBtn");
    await page.waitForTimeout(900);
    check(
      `${name}: without the recording it says so`,
      (await label()) === "Read aloud" &&
        /Check your internet/.test(await page.textContent("#soundHint")) &&
        (await page.isVisible("#soundHint")),
    );
    await shot("no-signal");
    voices.broken = false;
    await page.click("#playBtn");
    await page.waitForTimeout(900);
    check(
      `${name}: and trying again works`,
      (await label()) === "Pause" && !(await page.isVisible("#soundHint")),
    );
    check(`${name}: the device's voice said nothing`, (await page.evaluate(() => window.__said)) === 0);

    // Someone who reads the Berean is never asked.
    await page.click("#readOff");
    await page.waitForTimeout(400);
    await page.evaluate(() => {
      const pick = document.querySelector(".version-switch select");
      pick.value = "BSB";
      pick.dispatchEvent(new Event("change"));
    });
    await page.waitForTimeout(500);
    await page.click("#playBtn");
    await page.waitForTimeout(500);
    check(`${name}: reading the Berean, it isn't asked`, !(await asking()) && (await label()) === "Pause");
    check(
      `${name}: and there's no page to choose`,
      !(await page.isVisible("#pagePick")) && !/Berean/.test(await page.textContent("#hearing")),
    );
    await page.click("#readOff");
    await page.waitForTimeout(400);
    check(`${name}: Stop leaves the Berean there`, (await saved("version")) === "BSB");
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
