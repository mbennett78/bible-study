// The four Bible studies each have their own color in every look, light and dark, with words
// that stand out, and the names fit on small phones.
// Run: node tests/e2e/studycolors.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
const LOOKS = [
  "classic",
  "classic2",
  "classic3",
  "classic4",
  "seasons",
  "summit",
  "golden",
  "chapel",
  "lighthouse",
  "peacocks",
  "farms",
  "sunrise",
  "woodland",
  "roses",
  "nativity",
  "easter",
  "fall",
  "christmas",
  "masculine",
  "animated",
];
try {
  for (const theme of ["light", "dark"]) {
    const same = [],
      faint = [],
      cut = [];
    for (const style of LOOKS) {
      const ctx = await browser.newContext({
        viewport: { width: 320, height: 640 },
        serviceWorkers: "block",
        reducedMotion: "reduce",
      });
      await ctx.route(/js\/config\.js/, (r) =>
        r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
      );
      await ctx.addInitScript(
        (o) =>
          localStorage.setItem(
            "bible-study:v1",
            JSON.stringify({
              apiBibleKey: "k",
              nasbBibleId: "x",
              setup: { done: true },
              buddyMet: true,
              studyWelcomed: { general: "2099", chronological: "2099", themes: "2099", audience: "2099" },
              activePath: "chronological",
              ...o,
            }),
          ),
        { style: style, theme },
      );
      const page = await ctx.newPage();
      await page.goto(site.url);
      await page.waitForTimeout(500);
      await page.evaluate(() => document.querySelector(".tabbar [data-view=path]").click());
      await page.waitForTimeout(300);
      const rows = await page.$$eval("#pathView .ps-row", (l) =>
        l.map((e) => {
          const rgb = (c) => {
            const x = document.createElement("canvas").getContext("2d");
            x.fillStyle = c;
            x.fillRect(0, 0, 1, 1);
            return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3);
          };
          const lum = (c) => {
            const [r, g, b] = c.map((v) => {
              v /= 255;
              return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
            });
            return 0.2126 * r + 0.7152 * g + 0.0722 * b;
          };
          const bg = rgb(getComputedStyle(e).backgroundColor),
            name = e.querySelector(".ps-name"),
            a = lum(bg),
            b = lum(rgb(getComputedStyle(name).color));
          return {
            bg: bg.join(),
            contrast: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
            cut: name.scrollWidth > name.clientWidth + 1,
          };
        }),
      );
      if (rows.length !== 4 || new Set(rows.map((r) => r.bg)).size !== 4) same.push(style);
      if (rows.some((r) => r.contrast < 4.5)) faint.push(style);
      if (rows.some((r) => r.cut)) cut.push(style);
      await ctx.close();
    }
    check(`${theme}: four different colors in every look`, same.length === 0, same.join(", "));
    check(`${theme}: the words are easy to read`, faint.length === 0, faint.join(", "));
    check(`${theme}: the names fit on a small phone`, cut.length === 0, cut.join(", "));
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
