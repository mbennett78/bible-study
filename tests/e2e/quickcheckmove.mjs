// Quick check moves: a finger slides the window up the screen and it stays there from question to
// question, the page behind never moves, a missed question gets a kind box with its verse, and the finish says it's completed and offers more or Close.
// On phones, the iPhone Duo open and closed, a tablet and a computer. Real touches, sent to Chromium.
// Run: node tests/e2e/quickcheckmove.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const SHOTS = process.env.SHOTS; // a folder: also save pictures
let stopped = null;
const SCREENS = [
  ["phone", 390, 844],
  ["small phone", 320, 568],
  ["phone sideways", 844, 390],
  ["Duo open", 669, 951],
  ["Duo sideways", 867, 669],
  ["tablet", 820, 1180],
  ["computer", 1280, 800],
];
const VERSES = Array.from(
  { length: 25 },
  (_, i) => `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Verse words</p>`,
).join("");

async function tryScreen([label, width, height]) {
  const mouse = label === "computer";
  const ctx = await browser.newContext({
    viewport: { width, height },
    hasTouch: !mouse,
    isMobile: !mouse,
    deviceScaleFactor: SHOTS ? 2 : 1,
  });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({
      json: { data: { content: VERSES } },
    }),
  );
  await ctx.addInitScript(() => {
    if (!localStorage.getItem("bible-study:v1"))
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({
          apiBibleKey: "k",
          nasbBibleId: "x",
          setup: { done: true },
          wordTipSeen: true,
          style: "woodland",
          lookPicked: true,
          last: { book: "GEN", chapter: 2 },
        }),
      );
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const cdp = await ctx.newCDPSession(page);
  const wait = (ms) => page.waitForTimeout(ms);
  const shot = async (n) => {
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${label.replace(/ /g, "-")}-${n}.png` });
  };
  const top = () => page.$eval("#trivia", (d) => Math.round(d.getBoundingClientRect().top));
  const closeSeen = () =>
    page.$eval("#triviaClose", (b) => {
      const r = b.getBoundingClientRect();
      return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === b;
    });
  // Drags from a place by some pixels: slowly, stopping before letting go, or as a quick flick.
  const drag = async (selector, by, { flick = false } = {}) => {
    const box = await page.locator(selector).first().boundingBox();
    const x = box.x + Math.min(60, box.width / 2),
      y = Math.min(box.y + box.height / 2, height - 6);
    const steps = flick ? 4 : 12;
    const touch = (type, at) =>
      cdp.send("Input.dispatchTouchEvent", { type, touchPoints: at === null ? [] : [{ x, y: at }] });
    if (mouse) {
      await page.mouse.move(x, y);
      await page.mouse.down();
    } else await touch("touchStart", y);
    for (let i = 1; i <= steps; i++) {
      const at = y + (by * i) / steps;
      await (mouse ? page.mouse.move(x, at) : touch("touchMove", at));
      if (!flick) await wait(16);
    }
    if (!flick) {
      // Hold still for a moment, so it isn't a flick.
      await wait(130);
      await (mouse ? page.mouse.move(x, y + by) : touch("touchMove", y + by + 0.5));
    }
    await (mouse ? page.mouse.up() : touch("touchEnd", null));
    await wait(350);
  };

  await page.goto(site.url);
  await wait(800);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await wait(500);
  await page.evaluate(() => {
    document.querySelector("#triviaBox").open = true;
    document.querySelector("#triviaBtn").scrollIntoView({ block: "center" });
  });
  await wait(200);
  const open = async () => {
    await page.evaluate(() => document.querySelector("#triviaBtn").click());
    await page.waitForSelector("#triviaBody .trivia-q");
  };
  await open();
  const home = await top();
  await shot("1-opens");
  // The page behind, partway down, so it could move either way.
  const behind = () => page.evaluate(() => Math.round(scrollY));
  const pageAt = await behind();

  // 1. Drag it partway up, starting on an answer (the title with a mouse): it moves, and nothing is picked.
  const from = mouse ? "#triviaTitle" : ".trivia-choices button";
  const part = -Math.round(Math.max(20, home / 2));
  await drag(from, part);
  const put = await top();
  check(`${label}: a drag moves it up`, Math.abs(put - (home + part)) < 6, `${home} to ${put}`);
  check(`${label}: the drag didn't pick an answer`, !(await page.$(".trivia-choices .right")));

  // 2. It stays there while answering, and Close stays in view.
  await drag(from, 0 - part + 60); // and back down past where it opened
  await drag(from, part);
  if (!mouse) {
    // Swipes on the dimmed page, beside or above the window.
    const swipe = async (x, y, by) => {
      const send = (type, points) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points });
      await send("touchStart", [{ x, y }]);
      for (let i = 1; i <= 10; i++) await send("touchMove", [{ x, y: y + (by * i) / 10 }]);
      await wait(150);
      await send("touchEnd", []);
      await wait(300);
    };
    await swipe(4, height / 2, 120);
    await swipe(4, height / 2, -120);
  } else {
    await page.mouse.move(5, 400);
    await page.mouse.wheel(0, 300);
    await page.mouse.move(width / 2, 400);
    await page.mouse.wheel(0, 900);
    await wait(300);
  }
  check(
    `${label}: the page behind it stays still`,
    (await behind()) === pageAt && pageAt > 0,
    `${pageAt}, ${await behind()}`,
  );
  await page.click("#triviaClose");
  await open();
  await drag(from, part);
  const tap = (s) => (mouse ? page.click(s) : page.tap(s));
  const put2 = await top();
  // Miss one on purpose: a kind box with the answer and its verse, and an easy way back.
  let missed = false;
  for (let n = 0; n < 3 && !missed; n++) {
    const wrong = await page.evaluate(async () => {
      const { CHECKS } = await import("/js/games/checks.js");
      const words = document.querySelector(".trivia-q").textContent;
      const q = Object.values(CHECKS)
        .flat()
        .find((x) => x.q === words);
      return [...document.querySelectorAll("#triviaBody [data-k]")].find(
        (b) => b.textContent !== q.choices[q.a],
      ).dataset.k;
    });
    const asked = await page.textContent(".trivia-q");
    await tap(`#triviaBody [data-k="${wrong}"]`);
    await wait(400);
    missed = await page.isVisible(".oops-words");
    if (missed) {
      const box = await page.textContent(".oops");
      check(
        `${label}: a miss says so kindly, with the answer and its Berean verse`,
        /Oops, you missed that one/.test(box) &&
          /The answer is/.test(box) &&
          /Genesis 2:\d+.*Berean/.test(box),
        box,
      );
      await shot("4-oops");
      await tap(".oops .ref-link");
      await page.waitForSelector(".peek-sheet[open] .peek-words");
      await tap(".peek-sheet [data-peek-close]");
      await wait(200);
      check(
        `${label}: reading the verse comes back to the same question`,
        (await page.textContent(".trivia-q")) === asked && (await page.isVisible(".oops")),
      );
    }
    await tap("#triviaBody > .trivia-next");
    await wait(300);
  }
  check(`${label}: a missed question showed its verse`, missed);
  const ok = await page.evaluate(() => {
    const q = document.querySelector(".trivia-q").getBoundingClientRect();
    return q.top >= document.querySelector("#trivia .picker-head").getBoundingClientRect().bottom - 1;
  });
  check(`${label}: it stays put on the next question`, Math.abs((await top()) - put2) < 2, `${await top()}`);
  check(`${label}: the question and Close are in view`, ok && (await closeSeen()));

  // 3. A flick goes to the top; the handle brings it back down and up again.
  await drag(mouse ? "#triviaTitle" : ".trivia-q", -Math.min(150, part * -1 - 10), { flick: true });
  check(`${label}: a flick takes it to the top`, (await top()) === 8, `${await top()}`);
  await shot("2-at-the-top");
  await tap("#triviaLift");
  await wait(400);
  const down = await top();
  await tap("#triviaLift");
  await wait(400);
  check(`${label}: the handle works both ways`, down > 8 && (await top()) === 8, `${down}, ${await top()}`);

  // 4. The words still scroll once it's at the top.
  if (!mouse) {
    const room = await page.$eval("#trivia", (d) => d.scrollHeight - d.clientHeight);
    if (room > 40) {
      await drag(".trivia-q", -80);
      check(`${label}: the words scroll at the top`, (await page.$eval("#trivia", (d) => d.scrollTop)) > 20);
      check(`${label}: Close stays in view when scrolled`, await closeSeen());
    }
  }

  // 5. The finish.
  for (;;) {
    await tap("#triviaBody [data-k]");
    const last = /Finish/.test(await page.textContent("#triviaBody > .trivia-next"));
    await tap("#triviaBody > .trivia-next");
    if (last) break;
  }
  await wait(500);
  await shot("3-finish");
  check(
    `${label}: it says it's completed`,
    /Quick check completed/.test(await page.textContent(".trivia-done")),
  );
  check(`${label}: it is still at the top`, (await top()) === 8);
  check(
    `${label}: more questions, or close`,
    (await page.isVisible('[data-round="new"]')) && (await page.isVisible(".trivia-close")),
  );
  if (height > 600)
    check(
      `${label}: both choices show without scrolling`,
      await page.$eval(".trivia-close", (b) => b.getBoundingClientRect().bottom <= innerHeight),
    );
  await tap('[data-round="new"]');
  await page.waitForSelector(".trivia-q");
  check(`${label}: more questions open in the same place`, (await top()) === 8);

  // 6. Turning the device keeps it on the screen, with Close in reach.
  await page.setViewportSize({ width: height, height: width });
  await wait(300);
  const box = await page.locator("#trivia").boundingBox();
  check(
    `${label}: turned, it still fits`,
    box.y >= 0 && box.y + box.height <= width + 1 && (await closeSeen()),
    JSON.stringify(box),
  );
  await page.setViewportSize({ width, height });
  await wait(300);

  // 7. Closed and opened again, it starts in its usual place.
  await tap("#triviaClose");
  await open();
  check(
    `${label}: it opens in its usual place again`,
    !(await page.$("#trivia.is-moved")) && (await top()) > 8,
  );
  check(`${label}: no errors`, !errors.length, errors.join("; "));
  await ctx.close();
}
try {
  // Two screens at a time.
  const waiting = [...SCREENS];
  const next = async () => {
    while (waiting.length) await tryScreen(waiting.shift());
  };
  await Promise.all([next(), next()]);
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
