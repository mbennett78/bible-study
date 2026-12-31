// Checking a chapter off: the button under the last verse, the sign at the top, Undo in each place, and
// the Bible study page. Then confetti for a perfect Quick check, and where the split screen starts out.
// Run: node tests/e2e/completed.mjs            SHOTS=folder saves pictures. LOOK=name picks the look.
import { WELCOMED, chromium, serve, check, finish } from "./harness.mjs";

const { SHOTS, LOOK } = process.env;
const site = await serve();
const browser = await chromium.launch();
let stopped = null;

// Opens the app on Genesis 1 with these saved settings.
async function open(viewport, saved = {}, more = {}) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: SHOTS ? 2 : 1, ...more });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({
      json: {
        data: {
          content: Array.from(
            { length: 31 },
            (_, i) =>
              `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Verse words ${"here and there ".repeat(6)}</p>`,
          ).join(""),
        },
      },
    }),
  );
  await ctx.addInitScript(
    (s) => localStorage.getItem("bible-study:v1") || localStorage.setItem("bible-study:v1", s),
    JSON.stringify({
      apiBibleKey: "k",
      nasbBibleId: "x",
      setup: { done: true },
      wordTipSeen: true,
      buddyMet: true,
      style: LOOK || "classic",
      lookPicked: true,
      last: { book: "GEN", chapter: 1 },
      ...saved,
    }),
  );
  const page = await ctx.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await go(page, "read");
  return page;
}
const go = async (page, view) => {
  await page.evaluate((v) => document.querySelector(`.tabbar [data-view=${v}]`).click(), view);
  await page.waitForTimeout(600);
};
const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")));
const shot = async (page, name) => {
  if (!SHOTS) return;
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${SHOTS}/${name}.png` });
};
const old = "2026-11-01T12:00:00.000Z";

try {
  // 1. Check off, see the sign, undo
  const signs = [
    ["small phone", { width: 320, height: 640 }],
    ["phone", { width: 390, height: 844 }],
    ["iPad", { width: 820, height: 1180 }],
  ].map(async ([label, viewport]) => {
    const page = await open(viewport, {
      studyWelcomed: WELCOMED,
      activePath: "general",
      pathStarted: { general: old },
    });
    const id = await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).activePath);
    const path = async () => Object.keys((await saved(page)).pathRead?.[id] || {});
    const read = async () => Object.keys((await saved(page)).read || {});
    check(
      `${label}: nothing at the top before it's checked off`,
      !(await page.isVisible("#doneTop")) && !(await page.isVisible("#doneEnd")),
    );
    await page.$eval("#markRead", (b) => b.scrollIntoView({ block: "center" }));
    await shot(page, `${label}-1-button`);
    const b = await page.$eval("#markRead", (e) => {
      const r = e.getBoundingClientRect(),
        t = document.querySelector("#reader").getBoundingClientRect();
      return { h: r.height, wide: r.width / t.width, fits: e.scrollWidth <= e.clientWidth };
    });
    check(
      `${label}: the button is big, full width, and names the chapter`,
      b.h >= 56 &&
        b.wide > 0.95 &&
        b.fits &&
        /Mark Genesis 1 completed/.test(await page.textContent("#markRead")),
      JSON.stringify(b),
    );
    await page.click("#markRead");
    check(
      `${label}: one tap checks it off, in the study and in My history`,
      (await path()).join() === "GEN.1" && (await read()).join() === "GEN.1",
    );
    check(
      `${label}: the button turns into a sign with Undo`,
      !(await page.isVisible("#markRead")) &&
        /Genesis 1 completed.*Undo/.test(await page.textContent("#doneEnd")),
    );
    await shot(page, `${label}-2-checked`);
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(400);
    const top = await page.$eval("#doneTop", (e) => ({
      above:
        e.getBoundingClientRect().bottom <= document.querySelector("#reader").getBoundingClientRect().top,
      fits: e.scrollWidth <= e.clientWidth,
      words: e.textContent,
    }));
    check(
      `${label}: the top of the chapter says it's completed`,
      top.above && top.fits && /Genesis 1 completed/.test(top.words),
      JSON.stringify(top),
    );
    await shot(page, `${label}-3-top`);
    await page.click("#doneTop [data-undo-done]");
    check(
      `${label}: Undo at the top takes the check away everywhere`,
      !(await path()).length &&
        !(await read()).length &&
        !(await page.isVisible("#doneTop")) &&
        (await page.isVisible("#markRead")),
    );

    // On the Bible study page
    await go(page, "path");
    await page.click("#pathDone");
    check(
      `${label}: the Bible study page can check it off too, and moves to the next chapter`,
      /Continue: Genesis 2/.test(await page.textContent("#continuePath")) &&
        /Genesis 1 completed/.test(await page.textContent("#pathView .done-line")) &&
        (await path()).join() === "GEN.1",
    );
    await page.$eval("#continuePath", (b) => b.scrollIntoView({ block: "center" }));
    await shot(page, `${label}-4-study`);
    await page.$eval("#myPath", (d) => (d.open = true));
    await page.$eval("#stageList .stage", (d) => (d.open = true));
    await page.$eval("#stageList .reading", (d) => (d.open = true));
    await page.$eval("#stageList .chapter-grid", (b) => b.scrollIntoView({ block: "center" }));
    await shot(page, `${label}-5-tiles`);
    await page.click("#pathView [data-undo-done]");
    check(
      `${label}: with its own Undo`,
      /Start reading: Genesis 1/.test(await page.textContent("#continuePath")) && !(await path()).length,
    );
    check(
      `${label}: nothing runs off the side`,
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    );
    check(`${label}: no page errors`, !page.errors.length, page.errors.join("; "));
    await page.context().close();
  });

  // 2. Read before this study: Undo leaves the earlier check alone
  const again = await open(
    { width: 390, height: 844 },
    {
      studyWelcomed: WELCOMED,
      activePath: "general",
      pathStarted: { general: old },
      read: { "GEN.1": old },
    },
  );
  check(
    "read before the study: the top says so, and it can still be checked off",
    /isn't checked off in this Bible study, The Great Commandments, yet/.test(
      await again.textContent("#doneTop"),
    ) && (await again.isVisible("#markRead")),
  );
  await again.evaluate(() => scrollTo(0, 0));
  await shot(again, "read-before");
  await again.click("#markRead");
  await again.click("#doneEnd [data-undo-done]");
  const kept = await saved(again);
  check(
    "Undo takes it out of the study but keeps the earlier reading",
    !kept.pathRead.general["GEN.1"] && kept.read["GEN.1"] === old,
    JSON.stringify([kept.pathRead, kept.read]),
  );
  await again.context().close();

  // 3. Without a study
  const free = await open({ width: 390, height: 844 });
  await free.click("#markRead");
  await free.reload();
  await free.waitForTimeout(800);
  await go(free, "read");
  check("without a study, the sign is still there after closing the app", await free.isVisible("#doneTop"));
  await free.click("#doneTop [data-undo-done]");
  check("and Undo works", !Object.keys((await saved(free)).read).length);

  // 4. Quick check: confetti only for a perfect score
  const round = async (page, miss) => {
    await page.evaluate(() => document.querySelector("#triviaBtn").click());
    await page.waitForSelector("#triviaBody .trivia-q");
    for (let n = 0; ; n++) {
      const right = await page.evaluate(async () => {
        const { loadChecks } = await import("/js/games/checks.js"),
          { planRound } = await import("/js/games/trivia.js");
        await loadChecks("GEN");
        const words = document.querySelector(".trivia-q").textContent,
          shown = [...document.querySelectorAll("#triviaBody [data-k]")].map((b) => b.textContent);
        // The same question, dealt again: its right answer, wherever it now sits.
        for (let i = 0; i < 400; i++) {
          const q = planRound({
            isRead: () => false,
            current: { book: "GEN", chapter: 1 },
            asked: [],
            mode: "new",
          }).qs.find((x) => x.q === words);
          if (q) return shown.indexOf(q.choices[q.a]);
        }
        return -1;
      });
      await page.click(`#triviaBody [data-k="${miss && n === 0 ? (right + 1) % 3 : right}"]`);
      const last = /score/.test(await page.textContent("#triviaBody > .trivia-next"));
      await page.click("#triviaBody > .trivia-next");
      if (last) return page.waitForTimeout(450);
    }
  };
  await round(free, false);
  const [score, all] = (await free.textContent(".trivia-score .big")).split("/");
  check("Quick check: every answer right", score === all, `${score}/${all}`);
  check(
    "a perfect score drops confetti over the score",
    Boolean(await free.$("#trivia .g-confetti")) && /Perfect/.test(await free.textContent(".trivia-score")),
  );
  await shot(free, "perfect");
  await free.waitForTimeout(3500);
  check("the confetti clears by itself", !(await free.$(".g-confetti")));
  await free.click("#triviaClose");
  await round(free, true);
  check("one miss: no confetti", !(await free.$(".g-confetti")) && !(await free.$(".quiet-check")));
  check("no page errors", !free.errors.length, free.errors.join("; "));
  await free.context().close();
  const calm = await open({ width: 390, height: 844 }, { graphics: "simple" });
  await round(calm, false);
  check(
    "with Still pictures, a perfect score gets a quiet check instead",
    Boolean(await calm.$("#trivia .quiet-check")) && !(await calm.$(".g-confetti")),
  );
  await calm.context().close();
  const starts = await open({ width: 390, height: 844 }, { graphics: "" });
  await round(starts, false);
  check(
    "when Still is only how the look starts out, the confetti still falls",
    Boolean(await starts.$("#trivia .g-confetti")),
  );
  await starts.context().close();
  const less = await open({ width: 390, height: 844 }, {}, { reducedMotion: "reduce" });
  await round(less, false);
  check(
    "a device set to less motion gets the quiet check",
    Boolean(await less.$("#trivia .quiet-check")) && !(await less.$(".g-confetti")),
  );
  await less.context().close();

  // 5. Where the split screen starts out, and moving it
  const splits = [
    ["phone", 390, 844, false],
    ["phone sideways", 844, 390, true],
    ["iPhone Duo closed", 382, 580, false],
    ["iPhone Duo open", 951, 585, true],
    ["iPhone Duo open upright", 669, 867, true],
    ["iPad upright", 820, 1180, false],
    ["iPad mini upright in a browser", 744, 1030, false],
    ["iPad sideways", 1180, 820, true],
    ["computer", 1600, 900, true],
  ].map(async ([label, width, height, side]) => {
    const page = await open({ width, height });
    const beside = () => page.evaluate(() => document.body.classList.contains("split-side"));
    await page.evaluate(() => document.querySelector('[data-readmode="split"]').click());
    await page.waitForTimeout(500);
    check(
      `${label}: the split screen starts out ${side ? "to the right" : "below"}`,
      (await beside()) === side,
    );
    await shot(page, `split-${label}-start`);
    const heads = () =>
      page.$$eval(".sp-head > *", (l) => {
        const p = document.querySelector("#splitPane").getBoundingClientRect(),
          r = l.filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect());
        return r.every(
          (a, i) =>
            a.left >= p.left &&
            a.right <= p.right + 1 &&
            a.height >= 44 &&
            r.every(
              (b, k) =>
                k <= i ||
                a.right <= b.left + 1 ||
                b.right <= a.left + 1 ||
                a.bottom <= b.top + 1 ||
                b.bottom <= a.top + 1,
            ),
        );
      });
    check(`${label}: its buttons fit`, await heads());
    await page.click(".sp-move");
    await page.waitForTimeout(400);
    check(`${label}: one tap moves it to the other place`, (await beside()) === !side);
    check(`${label}: the buttons fit there too`, await heads());
    check(
      `${label}: nothing runs off the side`,
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    );
    await shot(page, `split-${label}-moved`);
    await page.reload();
    await page.waitForTimeout(800);
    await go(page, "read");
    check(`${label}: it stays where it was moved`, (await beside()) === !side);
    check(`${label}: no page errors`, !page.errors.length, page.errors.join("; "));
    await page.context().close();
  });
  await Promise.all([...signs, ...splits]);
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
