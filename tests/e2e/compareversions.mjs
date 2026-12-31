// Two versions in the split screen: the same chapter in two versions, scrolling as one.
// Run: node tests/e2e/compareversions.mjs     SHOTS=folder saves pictures. KJV=file.json (a list of verses) uses real words.
import { readFileSync } from "node:fs";
import { chromium, serve, check, finish } from "./harness.mjs";

const { SHOTS, KJV, LOOK } = process.env;
// The two versions run to different lengths, so scrolling both by the same amount would drift apart.
const kjv = KJV
  ? JSON.parse(readFileSync(KJV, "utf8"))
  : Array.from({ length: 36 }, (_, i) => `King James words ${"thee and thou ".repeat(5 + (i % 7) * 4)}`);
const nasb = Array.from({ length: 36 }, (_, i) => `New American words ${"you ".repeat(12 + (i % 5) * 9)}`);
const html = (words) =>
  words.map((t, i) => `<p><span class="v" data-number="${i + 1}">${i + 1}</span>${t}</p>`).join("");

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  await Promise.all(
    [
      ["small phone", { width: 320, height: 640 }, false],
      ["phone", { width: 390, height: 844 }, false],
      ["phone sideways", { width: 844, height: 390 }, true],
      ["iPad upright", { width: 820, height: 1180 }, false],
      ["iPad sideways", { width: 1180, height: 820 }, true],
      ["computer", { width: 1600, height: 900 }, true],
    ].map(async ([label, viewport, side]) => {
      const ctx = await browser.newContext({
        viewport,
        hasTouch: label !== "computer",
        deviceScaleFactor: SHOTS ? 2 : 1,
      });
      await ctx.route(/js\/config\.js/, (r) =>
        r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
      );
      await ctx.route(/api\.bible/, (r) => {
        const isKjv = /bibles\/kjvid\//.test(r.request().url());
        r.fulfill({
          json: {
            data: {
              content: html(isKjv ? kjv : nasb),
              copyright: isKjv ? "King James credit" : "NASB credit, Lockman",
            },
          },
        });
      });
      await ctx.addInitScript(
        ([style, version]) => {
          if (!localStorage.getItem("bible-study:v1"))
            localStorage.setItem(
              "bible-study:v1",
              JSON.stringify({
                apiBibleKey: "k",
                nasbBibleId: "x",
                nasbLabel: "NASB 2020",
                version,
                extraBibles: [
                  { id: "nivid", label: "NIV" },
                  { id: "kjvid", label: "KJV" },
                ],
                setup: { done: true },
                wordTipSeen: true,
                style,
                lookPicked: true,
                last: { book: "JHN", chapter: 3 },
              }),
            );
        },
        [LOOK || "classic", KJV ? "BSB" : "NASB"],
      );
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const tap = (s) => page.evaluate((x) => document.querySelector(x).click(), s);
      const pick = (s, v) => page.selectOption(s, v).then(() => page.waitForTimeout(500));
      const options = (s) => page.$$eval(`${s} option`, (l) => l.map((o) => o.textContent));
      const chosen = (s) => page.$eval(s, (e) => e.selectedOptions[0].textContent);
      // The verse nearest the top of each side.
      const verses = () =>
        page.evaluate(() => {
          const first = (root, line) =>
            Number(
              [...document.querySelectorAll(`${root} [data-number]`)].findLast(
                (m) => m.getBoundingClientRect().top <= line,
              )?.dataset.number || 1,
            );
          const bar = Math.max(0, document.querySelector(".topbar").getBoundingClientRect().bottom),
            body = document.querySelector(".sp-body").getBoundingClientRect().top;
          return [first("#reader", bar + 50), first(".sp-words", body + 50)];
        });
      const together = ([a, b]) => Math.abs(a - b) <= 1;
      const scrollTo = async (root, v) => {
        for (let i = 0; i < 2; i++) {
          await page.evaluate(
            ([r, n]) => {
              const m = document.querySelector(`${r} [data-number="${n}"]`),
                box = m.closest(".sp-body");
              if (box) box.scrollTop += m.getBoundingClientRect().top - box.getBoundingClientRect().top - 12;
              else
                window.scrollBy(
                  0,
                  m.getBoundingClientRect().top -
                    Math.max(0, document.querySelector(".topbar").getBoundingClientRect().bottom) -
                    40,
                );
            },
            [root, v],
          );
          await page.waitForTimeout(500);
        }
      };

      await page.goto(site.url);
      await page.waitForTimeout(800);
      await tap(".tabbar [data-view=read]");
      await page.waitForTimeout(700);
      await tap('[data-readmode="split"]');
      await page.waitForTimeout(400);
      check(
        `${label}: no version list shows until it's asked for`,
        !(await page.isVisible(".sp-version")) && (await page.isVisible(".sp-add")),
      );
      await pick(".sp-title", "versions");
      check(`${label}: it starts on the NIV`, (await chosen(".sp-version")) === "NIV");
      await pick(".sp-version", "B:kjvid");
      check(
        `${label}: the King James can be picked instead`,
        (await chosen(".sp-version")) === "KJV" &&
          (await page.$$(".sp-words [data-number]")).length === 36 &&
          (await page.textContent(".sp-words")).includes(kjv[0]),
      );
      check(
        `${label}: the version being read isn't offered twice`,
        !(await options(".sp-version")).includes(KJV ? "Berean" : "NASB") &&
          (await options(".sp-version")).length === 3,
        String(await options(".sp-version")),
      );
      check(
        `${label}: the second version has its own credit`,
        /King James credit.*API\.Bible/.test(await page.textContent(".sp-words .copyright")),
      );
      check(
        `${label}: the buttons fit without touching`,
        await page.evaluate(() => {
          const r = [...document.querySelectorAll(".sp-head > *")]
              .filter((e) => e.checkVisibility())
              .map((e) => e.getBoundingClientRect()),
            p = document.querySelector("#splitPane").getBoundingClientRect();
          return (
            r.every((a) => a.height >= 44 && a.left >= p.left && a.right <= p.right + 0.5) &&
            r.every((a, i) =>
              r.every(
                (b, j) =>
                  i === j ||
                  a.right <= b.left + 0.5 ||
                  b.right <= a.left + 0.5 ||
                  a.bottom <= b.top + 0.5 ||
                  b.bottom <= a.top + 0.5,
              ),
            )
          );
        }),
      );
      for (const v of [16, 28, 5]) {
        await scrollTo("#reader", v);
        const now = await verses();
        check(
          `${label}: scrolling the page to verse ${v} brings the other along`,
          together(now) && Math.abs(now[0] - v) <= 1,
          String(now),
        );
        if (v === 16 && SHOTS) await page.screenshot({ path: `${SHOTS}/${label.replaceAll(" ", "-")}.png` });
      }
      const at = await page.$eval(".sp-body", (e) => {
        const r = e.getBoundingClientRect();
        return [r.x + r.width / 2, r.y + r.height / 2];
      });
      await page.mouse.move(...at);
      await page.mouse.wheel(0, 40);
      await page.waitForTimeout(400);
      await scrollTo(".sp-words", 20);
      const led = await verses();
      check(
        `${label}: scrolling the second version brings the page along`,
        together(led) && Math.abs(led[1] - 20) <= 1,
        String(led),
      );
      const settled = await page.evaluate(async () => {
        const spot = () => [scrollY, document.querySelector(".sp-body").scrollTop].join();
        const a = spot();
        await new Promise((r) => setTimeout(r, 700));
        return a === spot();
      });
      check(`${label}: and then both hold still`, settled);

      // Reading the King James itself puts the other version beside it.
      if (!KJV) {
        await page.evaluate(async () => {
          const { store } = await import("/js/core/store.js"),
            { openChapter } = await import("/js/screens/reader.js");
          store.set("version", "B:kjvid");
          await openChapter("JHN", 3);
        });
        await page.waitForTimeout(500);
        check(
          `${label}: reading the King James puts another version beside it`,
          (await chosen(".sp-version")) === "NIV" && /New American/.test(await page.textContent(".sp-words")),
        );
      }
      if (!KJV) {
        await pick(".sp-version", "NASB");
        check(
          `${label}: the NASB's credit links to its publisher`,
          /Lockman\.org/.test(await page.textContent(".sp-words .copyright")),
        );
      }
      await pick(".sp-version", "B:nivid");
      const mine = await chosen(".sp-version");
      await tap("#topNext");
      await page.waitForTimeout(900);
      check(
        `${label}: the next chapter opens in both, in the version picked`,
        (await chosen(".sp-title")) === "Two versions" && (await chosen(".sp-version")) === mine,
      );
      await pick(".sp-title", "");
      check(
        `${label}: back on Verse by verse, the version list is gone`,
        !(await page.isVisible(".sp-version")) &&
          (await page.isVisible(".sp-add")) &&
          (await page.$$(".sp-note")).length > 0,
      );
      check(
        `${label}: no sideways scrolling`,
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      );
      check(
        `${label}: it opened ${side ? "beside" : "below"} the text`,
        (await page.evaluate(() => document.body.classList.contains("split-side"))) === side,
      );
      check(`${label}: no page errors`, !errors.length, errors.join("; "));
      await ctx.close();
    }),
  );
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
