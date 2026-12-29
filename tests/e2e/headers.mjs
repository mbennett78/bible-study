// Every look's header fills the width, is never stretched or trimmed more than it needs, and the
// verse of the day holds only the verse, not the section title that follows it. The picture melts into
// the page, and carries on down the sides and behind the other pages, so a look shows on every screen.
// Run: node tests/e2e/headers.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
const LOOKS = [
  "classic",
  "classic2",
  "classic3",
  "classic4",
  "summit",
  "chapel",
  "lighthouse",
  "peacocks",
  "farms",
  "sunrise",
  "woodland",
  "roses",
  "easter",
  "fall",
  "christmas",
  "masculine",
  "animated",
  "seasons",
  "golden",
  "nativity",
];
// Drawings go on past their frame, so nothing in them is cut off; paintings are trimmed to fit.
const DRAWN = ["classic", "classic2", "easter", "fall", "christmas", "masculine", "animated"];
// These paintings are 3 wide by 2 tall, and Crosses is extra wide; the rest are wide banners.
const WHOLE = ["peacocks", "farms", "woodland", "roses"];
try {
  for (const [label, width, height] of [
    ["computer", 1904, 870],
    ["laptop", 1366, 650],
    ["iPad sideways", 1180, 820],
    ["iPad upright", 820, 1180],
    ["phone", 390, 844],
    ["phone sideways", 844, 390],
  ]) {
    const cut = [],
      gaps = [],
      low = [],
      short = [],
      wide = [],
      hard = [],
      plain = [];
    let verse = "";
    for (const style of LOOKS) {
      const ctx = await browser.newContext({
        viewport: { width, height },
        serviceWorkers: "block",
        reducedMotion: "reduce",
      });
      await ctx.route(/js\/config\.js/, (r) =>
        r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
      );
      await ctx.route(/api\.bible/, (r) =>
        r.fulfill({
          json: {
            data: {
              content: Array.from(
                { length: 176 },
                (_, i) =>
                  `<p class="q1"><span class="v" data-number="${i + 1}">${i + 1}</span>First line,</p><p class="q2">second line.</p><p class="s1">Parable of the Ten Minas</p><p class="r">(Matthew 25:14)</p>`,
              ).join(""),
            },
          },
        }),
      );
      await ctx.addInitScript(
        (style) =>
          localStorage.setItem(
            "bible-study:v1",
            JSON.stringify({
              apiBibleKey: "k",
              nasbBibleId: "x",
              setup: { done: true },
              buddyMet: true,
              wordTipSeen: true,
              style,
            }),
          ),
        style,
      );
      const page = await ctx.newPage();
      await page.goto(site.url);
      await page.waitForTimeout(700);
      const box = await page.evaluate(() => {
        const scene = document.querySelector("#homeView .scene");
        const r = scene.getBoundingClientRect();
        const view = document.querySelector("#homeView").closest(".view").getBoundingClientRect();
        const band = scene.closest(".scene-band")?.getBoundingClientRect();
        const head = band?.width ? band : r; // on phones the picture is the header
        // A drawing's sky or wall runs on past the frame.
        const art = Math.max(
          ...[...scene.querySelectorAll("rect")].map((x) => +x.getAttribute("width") || 0),
        );
        const wide = (r.width * art) / 360;
        const button = document.querySelector("#homeView .open-bible").getBoundingClientRect();
        return {
          fills:
            innerWidth < 700
              ? head.left <= 0 && head.right >= innerWidth
              : head.left <= view.left + 1 && head.right >= view.right - 1,
          covered:
            r.top <= head.top + 1 && r.bottom >= head.bottom - 1 && Math.max(r.width, wide) >= head.width - 1,
          whole: r.top >= head.top - 1 && r.bottom <= head.bottom + 1,
          // On a phone held sideways, the whole picture shows above the bottom menu instead.
          button:
            innerHeight < 500
              ? head.bottom <= document.querySelector(".tabbar").getBoundingClientRect().top
              : button.bottom <= innerHeight,
          ratio: r.width / r.height,
          h: r.height,
          over: document.documentElement.scrollWidth > innerWidth,
        };
      });
      const shape = WHOLE.includes(style)
        ? 3 / 2
        : style === "sunrise"
          ? 360 / 151
          : style === "seasons"
            ? 16 / 9
            : 360 / 170;
      const own = style === "golden" || style === "nativity"; // these two set their own shape
      if ((!own && Math.abs(box.ratio - shape) > 0.03) || box.h < 100)
        cut.push(`${style} ${box.ratio.toFixed(2)}`);
      if (!box.fills || !box.covered || (DRAWN.includes(style) && !box.whole)) gaps.push(style);
      if (!box.button) low.push(style);
      if (box.over) wide.push(style);
      verse = await page.locator("#dailyVerseText").textContent();
      const joined = await page.evaluate(() => {
        const css = (el) => getComputedStyle(el);
        const header =
          document.querySelector("#homeView .scene-band") || document.querySelector("#homeView .scene");
        const faded = [header, header.querySelector(".scene") || header].some((el) =>
          (css(el).maskImage || css(el).webkitMaskImage).includes("gradient"),
        );
        const vine = css(document.querySelector(".vine-left"));
        return {
          faded,
          behind: css(document.querySelector("#homeView").closest(".view")).backgroundImage.includes("url("),
          side: vine.display === "none" || vine.backgroundImage.includes("url("),
        };
      });
      if (!joined.faded) hard.push(style);
      const study = await page.evaluate(() => {
        document.querySelector(".tabbar [data-view=path]").click();
        const view = document.querySelector("#view-path");
        const scene = view.querySelector(".scene");
        const band = scene.closest(".scene-band")?.getBoundingClientRect();
        const head = band?.width ? band : scene.getBoundingClientRect();
        const edge = innerWidth < 700 ? { left: 0, right: innerWidth } : view.getBoundingClientRect();
        return head.left <= edge.left + 1 && head.right >= edge.right - 1;
      });
      if (!study) gaps.push(`${style} on Bible study`);
      // Crosses and Fish Basket keep drawn olive branches, which are in their pictures.
      if (!joined.behind || !(joined.side || ["classic", "classic2"].includes(style))) plain.push(style);
      // Notes has nothing in it yet, but its page still reaches down to the bottom menu.
      await page.evaluate(() => document.querySelector(".tabbar [data-view=notes]").click());
      await page.waitForTimeout(200);
      const gap = await page.evaluate(() => {
        const bar = document.querySelector(".tabbar").getBoundingClientRect();
        const floor = bar.width > innerWidth / 2 ? bar.top : innerHeight;
        return floor - document.querySelector("#view-notes").getBoundingClientRect().bottom;
      });
      if (gap > 70) short.push(`${style} ${Math.round(gap)}`);
      await ctx.close();
    }
    check(`${label}: a page with little on it still fills the screen`, short.length === 0, short.join(", "));
    check(`${label}: no header picture is stretched`, cut.length === 0, cut.join(", "));
    check(
      `${label}: every header fills the width, and no drawing is cut off`,
      gaps.length === 0,
      gaps.join(", "),
    );
    check(
      `${label}: Read the Bible (or on a sideways phone, the whole picture) shows without scrolling`,
      low.length === 0,
      low.join(", "),
    );
    check(`${label}: every header melts into the page`, hard.length === 0, hard.join(", "));
    check(
      `${label}: every look's picture carries onto its pages and sides`,
      plain.length === 0,
      plain.join(", "),
    );
    check(`${label}: nothing slides sideways`, wide.length === 0, wide.join(", "));
    check(`${label}: the verse of the day is only the verse`, verse === "First line, second line.", verse);
  }
  // The bar that stays at the top: a slice of the picture once the page's own has scrolled away, without
  // taking any room from reading. Small phones go without.
  for (const [label, width, height, shows] of [
    ["iPad", 774, 1032, true],
    ["phone", 393, 852, true],
    ["small phone", 360, 640, false],
    ["phone sideways", 844, 390, false],
  ]) {
    const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: "block" });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.addInitScript(() =>
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({ setup: { done: true }, buddyMet: true, style: "farms", lookPicked: true }),
      ),
    );
    const page = await ctx.newPage();
    await page.goto(site.url);
    await page.waitForTimeout(500);
    const wrong = [],
      stuck = [];
    for (const view of ["path", "read"]) {
      await page.evaluate((v) => document.querySelector(`.tabbar [data-view=${v}]`).click(), view);
      const bar = () =>
        page.evaluate(() => {
          const row = innerWidth < 700 ? [".pass-bar", "::before"] : [".topbar", "::after"];
          const css = getComputedStyle(document.querySelector(row[0]), row[1]);
          return {
            on:
              css.opacity === "1" && css.display !== "none" && css.backgroundImage.includes("country-farms"),
            tall: document.querySelector(".topbar").offsetHeight,
          };
        });
      await page.waitForTimeout(500);
      const before = await bar();
      await page.evaluate(() => {
        document.querySelector("main").style.minHeight = "4000px";
        window.scrollTo(0, 900);
      });
      await page.waitForTimeout(600);
      const after = await bar();
      if (before.on || after.on !== shows || after.tall !== before.tall)
        wrong.push(`${view} ${JSON.stringify([before, after])}`);
      // The full screen button puts the picture and the painted sides away, even after opening the
      // app again, and a second tap brings them back.
      if (!shows) {
        if (await page.isVisible("#plainBar")) stuck.push(`${view}: a button with nothing to put away`);
        continue;
      }
      const sides = () =>
        page.evaluate(() => getComputedStyle(document.querySelector("main")).backgroundImage);
      await page.click("#plainBar");
      await page.waitForTimeout(400);
      const away = await bar();
      if (away.on || away.tall !== before.tall || (await sides()).includes("url("))
        stuck.push(`${view}: not put away`);
      if (!(await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).plainBar)))
        stuck.push(`${view}: not saved`);
      await page.click("#plainBar");
      await page.waitForTimeout(400);
      if (!(await bar()).on) stuck.push(`${view}: didn't come back`);
    }
    check(
      `${label}: full screen puts the picture away and brings it back`,
      stuck.length === 0,
      stuck.join(", "),
    );
    check(
      shows
        ? `${label}: scrolled down, the bar shows a little of the picture and is no taller`
        : `${label}: the bar stays plain`,
      wrong.length === 0,
      wrong.join(", "),
    );
    await ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
