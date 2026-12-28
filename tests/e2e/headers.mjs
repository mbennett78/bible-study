// On iPads and computers every look's header shows its whole picture, in the middle, and the
// verse of the day holds only the verse, not the section title that follows it.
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
];
// These paintings are 3 wide by 2 tall; the rest are wide banners.
const WHOLE = ["peacocks", "farms", "sunrise", "woodland", "roses"];
try {
  for (const [label, width, height] of [
    ["computer", 1904, 870],
    ["iPad sideways", 1180, 820],
    ["iPad upright", 820, 1180],
    ["phone", 390, 844],
  ]) {
    const cut = [],
      gaps = [],
      wide = [];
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
        const band = scene.closest(".scene-band").getBoundingClientRect(); // empty on phones
        const inside = (a, b) => a.top >= b.top - 1 && a.bottom <= b.bottom + 1;
        return {
          band: band.width > 0,
          centered: Math.abs(r.left - band.left - (band.right - r.right)) < 2,
          whole: inside(r, band),
          ratio: r.width / r.height,
          h: r.height,
          over: document.documentElement.scrollWidth > innerWidth,
        };
      });
      const shape = WHOLE.includes(style) ? 3 / 2 : style === "seasons" ? 16 / 9 : 360 / 170;
      if (Math.abs(box.ratio - shape) > 0.03 || box.h < 100) cut.push(`${style} ${box.ratio.toFixed(2)}`);
      if (box.band && !(box.whole && box.centered)) gaps.push(style);
      if (box.over) wide.push(style);
      verse = await page.locator("#dailyVerseText").textContent();
      await ctx.close();
    }
    check(`${label}: no header picture is stretched`, cut.length === 0, cut.join(", "));
    check(`${label}: every picture shows whole, in the middle`, gaps.length === 0, gaps.join(", "));
    check(`${label}: nothing slides sideways`, wide.length === 0, wide.join(", "));
    check(`${label}: the verse of the day is only the verse`, verse === "First line, second line.", verse);
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
