// The split screen: verse-by-verse notes below the Bible text (upright screens) or beside it
// (sideways ones). They keep up with the verse being read, let go when someone reads ahead, and
// leave nothing behind on the page when closed.
// Run: node tests/e2e/split.mjs            SHOTS=folder saves pictures. TEXT=file.json uses real words.
import { readFileSync } from "node:fs";
import { chromium, serve, check, finish } from "./harness.mjs";

const { SHOTS, TEXT, LOOK } = process.env;
const words = TEXT
  ? JSON.parse(readFileSync(TEXT, "utf8"))
  : Array.from({ length: 39 }, () => `Verse words ${"here and there ".repeat(9)}`);
const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  await Promise.all(
    [
      ["phone", { width: 390, height: 844 }, false, true],
      ["phone sideways", { width: 844, height: 390 }, true, true],
      ["iPad upright", { width: 820, height: 1180 }, false, true],
      ["iPad sideways", { width: 1180, height: 820 }, true, true],
      ["computer", { width: 1600, height: 900 }, true, false],
    ].map(async ([label, viewport, side, touch]) => {
      const ctx = await browser.newContext({ viewport, hasTouch: touch, deviceScaleFactor: SHOTS ? 2 : 1 });
      await ctx.route(/js\/config\.js/, (r) =>
        r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
      );
      await ctx.route(/api\.bible/, (r) =>
        r.fulfill({
          json: {
            data: {
              content: words
                .map((t, i) => `<p><span class="v" data-number="${i + 1}">${i + 1}</span>${t}</p>`)
                .join(""),
            },
          },
        }),
      );
      await ctx.addInitScript((style) => {
        if (!localStorage.getItem("bible-study:v1"))
          localStorage.setItem(
            "bible-study:v1",
            JSON.stringify({
              apiBibleKey: "k",
              nasbBibleId: "x",
              setup: { done: true },
              wordTipSeen: true,
              style,
              lookPicked: true,
              last: { book: "ROM", chapter: 8 },
            }),
          );
      }, LOOK || "classic");
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const shot = async (n) => {
        if (SHOTS) {
          await page.waitForTimeout(500);
          await page.screenshot({ path: `${SHOTS}/${label.replace(" ", "-")}-${n}.png` });
        }
      };
      const tap = (s) => page.evaluate((x) => document.querySelector(x).click(), s);
      const now = () => page.evaluate(() => document.querySelector(".sp-note.is-now .sp-ref")?.textContent);
      const box = (s) =>
        page.$eval(s, (e) => {
          const r = e.getBoundingClientRect();
          return { x: r.x, y: r.y, w: r.width, h: r.height, r: r.right, b: r.bottom };
        });
      const read = async (v) => {
        for (let i = 0; i < 2; i++) {
          // twice: a phone's menus slide away after the first
          await page.evaluate((n) => {
            const m = document.querySelector(`#reader [data-number="${n}"]`);
            scrollTo(
              0,
              scrollY +
                m.getBoundingClientRect().top -
                Math.max(0, document.querySelector(".topbar").getBoundingClientRect().bottom) -
                20,
            );
          }, v);
          await page.waitForTimeout(600);
        }
      };
      const seen = () =>
        page.evaluate(() => {
          const n = document.querySelector(".sp-note.is-now").getBoundingClientRect(),
            b = document.querySelector(".sp-body").getBoundingClientRect();
          return n.top >= b.top - 2 && n.top < b.bottom - 40;
        });

      await page.goto(site.url);
      await page.waitForTimeout(800);
      await tap(".tabbar [data-view=read]");
      await page.waitForTimeout(700);
      const seenNow = () =>
        page.evaluate(() =>
          [...document.querySelectorAll("#view-read > *, .pull-tabs *, #margin, #splitPane, #follow")]
            .filter((e) => e.checkVisibility() && e.getClientRects())
            .map((e) => e.id || e.className)
            .join(),
        );
      await page.evaluate(() => scrollTo(0, 60));
      await page.waitForTimeout(300);
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(300);
      const plainCount = await seenNow();
      check(
        `${label}: closed to start, with one button to open it`,
        !(await page.isVisible("#splitPane")) && (await page.isVisible('[data-readmode="split"]')),
      );
      const fits = await page.$$eval(".read-mode button", (a) =>
        a.every((b) => b.scrollWidth <= b.clientWidth + 1),
      );
      check(`${label}: the button words fit`, fits);
      await shot("closed");

      await tap('[data-readmode="split"]');
      await page.waitForTimeout(400);
      const pane = await box("#splitPane"),
        text = await box("#reader");
      check(
        `${label}: the notes open ${side ? "beside" : "below"} the text`,
        side
          ? pane.x >= text.r - 1 && pane.r === viewport.width
          : pane.y > viewport.height * 0.3 &&
              pane.r === viewport.width &&
              pane.x >= ((await box(".tabbar")).r % viewport.width) - 1,
        JSON.stringify({ pane, text }),
      );
      check(
        `${label}: only the notes are added, nothing floats over them`,
        !(await page.isVisible(".pull-tabs #refEdge")) &&
          !(await page.isVisible("#follow")) &&
          !(await page.isVisible("#studyNotes")) &&
          ((viewport.width >= 700 && viewport.height >= 500) || !(await page.isVisible(".buddy"))),
      );
      check(
        `${label}: no sideways scrolling`,
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      );
      await read(15);
      check(
        `${label}: the notes follow to verse 15`,
        /^8:15$/.test(await now()) && (await seen()),
        await now(),
      );
      await shot("open");
      await read(28);
      check(`${label}: and on to verse 28`, /^8:28$/.test(await now()) && (await seen()), await now());
      await read(39);
      check(`${label}: the last note is reached`, /^8:38-39$/.test(await now()), await now());

      // Reading ahead in the notes lets go; the button joins them again.
      await read(6);
      const b = await box(".sp-body");
      await page.mouse.move(b.x + b.w / 2, b.y + b.h / 2);
      await page.mouse.wheel(0, 900);
      await page.waitForTimeout(400);
      const y1 = await page.$eval(".sp-body", (e) => e.scrollTop);
      await read(12);
      check(
        `${label}: scrolling the notes lets them stay put`,
        (await page.isVisible(".sp-follow")) &&
          Math.abs((await page.$eval(".sp-body", (e) => e.scrollTop)) - y1) < 2,
        JSON.stringify([
          y1,
          await page.$eval(".sp-body", (e) => e.scrollTop),
          await page.isVisible(".sp-follow"),
        ]),
      );
      await tap(".sp-follow");
      await page.waitForTimeout(300);
      check(
        `${label}: Follow my place brings them back`,
        !(await page.isVisible(".sp-follow")) && /^8:12-13$/.test(await now()) && (await seen()),
        await now(),
      );

      // Tapping a verse in the notes shows it in the text, clear of the notes.
      await tap('.sp-ref[data-go="31"]');
      await page.waitForTimeout(500);
      const m = await box('#reader [data-number="31"]'),
        p2 = await box("#splitPane"),
        t2 = await box(".topbar");
      check(
        `${label}: tapping 8:31 in the notes finds it in the text`,
        /^8:31/.test(await now()) && m.y >= t2.b - 1 && (side || m.y < p2.y - 20),
        JSON.stringify([await now(), m.y, t2.b, p2.y]),
      );

      // The bar: drag for more room, drag nearly shut to close.
      const bar = await box(".sp-bar"),
        cx = bar.x + bar.w / 2,
        cy = bar.y + bar.h / 2,
        was = await box("#splitPane");
      await page.mouse.move(cx, cy);
      await page.mouse.down();
      await page.mouse.move(side ? cx - 90 : cx, side ? cy : cy - 90, { steps: 4 });
      await page.mouse.up();
      await page.waitForTimeout(200);
      const big = await box("#splitPane");
      check(
        `${label}: dragging the bar makes the notes bigger`,
        side ? big.w > was.w + 60 : big.h > was.h + 60,
        `${was.w}x${was.h} ${big.w}x${big.h}`,
      );
      await page.reload();
      await page.waitForTimeout(900);
      await tap(".tabbar [data-view=read]");
      await page.waitForTimeout(600);
      const kept = await box("#splitPane");
      check(
        `${label}: it stays how it was left`,
        side ? Math.abs(kept.w - big.w) < 3 : Math.abs(kept.h - big.h) < 3,
      );
      const bar2 = await box(".sp-bar");
      await page.mouse.move(bar2.x + bar2.w / 2, bar2.y + bar2.h / 2);
      await page.mouse.down();
      await page.mouse.move(
        side ? viewport.width - 10 : 200,
        side ? bar2.y + bar2.h / 2 : viewport.height - 74,
        { steps: 6 },
      );
      await page.mouse.up();
      await page.waitForTimeout(300);
      check(`${label}: dragged shut, it closes`, !(await page.isVisible("#splitPane")));
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(400);
      check(
        `${label}: closed, the page is as it was before`,
        (await seenNow()) === plainCount,
        `${plainCount} ${await seenNow()}`,
      );
      await tap('[data-readmode="split"]');
      await page.waitForTimeout(200);
      const x = await box(".sp-x");
      check(`${label}: ✕ is easy to hit`, x.w >= 44 && x.h >= 44 && x.r <= viewport.width);
      await tap(".sp-x");
      await page.waitForTimeout(200);
      check(
        `${label}: ✕ closes it`,
        !(await page.isVisible("#splitPane")) &&
          (await page.getAttribute('[data-readmode="study"]', "aria-pressed")) === "true",
      );
      // Another chapter: its usual study notes.
      await tap('[data-readmode="split"]');
      await tap("#topNext");
      await page.waitForTimeout(900);
      check(
        `${label}: other chapters show the notes they have`,
        /^9:/.test(await page.textContent(".sp-ref")) && (await page.$$(".sp-note")).length >= 5,
      );
      // Another open passage in place of the notes, so both can be read together.
      const pick = (v) => page.selectOption(".sp-pick", v).then(() => page.waitForTimeout(500)),
        last = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).last),
        showing = () => page.$eval(".sp-pick", (s) => s.selectedOptions[0].textContent);
      check(
        `${label}: it opens on Verse by verse, with one choice that fits`,
        (await showing()) === "Verse by verse" &&
          (await page.evaluate(() => {
            const a = document.querySelector(".sp-pick").getBoundingClientRect(),
              x = document.querySelector(".sp-x").getBoundingClientRect();
            return a.height >= 44 && a.right <= x.left;
          })),
      );
      await pick("views");
      check(
        `${label}: Scholars and views can be read beside the text`,
        (await showing()) === "Scholars and views" && (await page.$$(".sp-note")).length > 0,
      );
      check(
        `${label}: each kind of view has its own heading there, in the order of the verses`,
        await page.evaluate(() => {
          const notes = [];
          let part = "";
          for (const el of document.querySelectorAll(".sp-body .sp-part, .sp-body .sp-note[data-i]"))
            if (el.matches(".sp-part")) part = el.textContent;
            else
              notes.push({
                part,
                sides: Boolean(el.querySelector(".sp-sides")),
                verse: Number(el.querySelector(".sp-ref").dataset.go),
              });
          return (
            new Set(notes.map((n) => n.part)).size === 2 &&
            notes.every(
              (n, i) =>
                n.part === (n.sides ? "Where Christians differ" : "Where most Christians agree") &&
                (!i || n.verse >= notes[i - 1].verse),
            )
          );
        }),
      );
      check(
        `${label}: the first heading is in sight`,
        await page.evaluate(
          () =>
            document.querySelector(".sp-part").getBoundingClientRect().top >=
            document.querySelector(".sp-body").getBoundingClientRect().top,
        ),
      );
      const from = await page.$eval(".sp-note[data-i] .sp-ref", (b) => Number(b.dataset.go));
      await read(from);
      check(
        `${label}: they keep up with the verse being read`,
        (await page.$$(".sp-note.is-now")).length === 1,
        String(from),
      );
      await shot("views");
      await read(1);
      await pick("+");
      check(`${label}: another passage can be picked from there`, await page.isVisible("#pickerSearch"));
      await page.fill("#pickerSearch", "Genesis 2:7");
      await page.press("#pickerSearch", "Enter");
      await page.waitForTimeout(700);
      check(
        `${label}: it shows beside the one being read`,
        (await showing()) === "Genesis 2" &&
          (await last()).book === "ROM" &&
          (await page.$$(".sp-words [data-number]")).length > 20 &&
          (await page.$$("#passTabs .pt")).length === 2,
        `${await showing()} ${JSON.stringify(await last())}`,
      );
      const first = () =>
        page.evaluate(() => {
          const y = document.querySelector(".sp-body").getBoundingClientRect().top;
          return Number(
            [...document.querySelectorAll(".sp-words [data-number]")].find(
              (m) => m.getBoundingClientRect().top >= y - 4,
            ).dataset.number,
          );
        });
      check(`${label}: at the verse asked for`, (await first()) === 7, String(await first()));
      await read(12);
      check(
        `${label}: each side scrolls by itself`,
        (await first()) === 7 && !(await page.isVisible(".sp-follow")),
      );
      await page.$eval(".sp-body", (e) => {
        const m = e.querySelector('[data-number="15"]');
        e.scrollTop += m.getBoundingClientRect().top - e.getBoundingClientRect().top;
      });
      await page.waitForTimeout(500);
      await page.locator("#passTabs .pt-go", { hasText: "Genesis 2" }).click();
      await page.waitForTimeout(900);
      check(
        `${label}: tapping it at the top trades places, each at its own verse`,
        (await last()).book === "GEN" &&
          (await showing()) === "Romans 9" &&
          Math.abs((await first()) - 12) <= 1 &&
          Math.abs(
            (await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).place.v)) - 15,
          ) <= 1,
        JSON.stringify([
          await last(),
          await showing(),
          await first(),
          await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).place),
        ]),
      );
      await shot("passage");
      await page.locator("#passTabs [data-ptx]").last().click();
      await page.waitForTimeout(400); // closes Romans 9 or Genesis 2, whichever is last
      check(
        `${label}: closing a passage puts the notes back`,
        (await showing()) === "Verse by verse" && (await page.$$("#passTabs .pt")).length === 1,
        await showing(),
      );
      await tap(".sp-x");
      await tap("#refButton");
      await page.fill("#pickerSearch", "Romans 9");
      await page.press("#pickerSearch", "Enter");
      await page.waitForTimeout(700);
      await tap('[data-readmode="split"]');
      await page.waitForTimeout(300);
      check(`${label}: opened again, it's back on Verse by verse`, (await showing()) === "Verse by verse");
      // The same notes fill Verse by verse and Scholars and views in Reference & Resources.
      await tap("#topPrev");
      await page.waitForTimeout(900);
      await tap(".sp-x");
      await page.waitForTimeout(200);
      await tap('[data-tab="verses"]');
      await page.waitForTimeout(200);
      check(
        `${label}: Verse by verse covers the whole chapter`,
        (await page.$$("#studyNotes .verse-note")).length === 25 &&
          /Spurgeon/.test(await page.textContent("#refPanel")),
      );
      await tap(".ref-all");
      await tap('[data-tab="views"]');
      await page.waitForTimeout(200);
      check(
        `${label}: Scholars and views gives each view, then where they agree and differ`,
        (await page.$$("#refPanel .sp-sides")).length === 3 &&
          /^Where they agree$/.test(await page.textContent("#refPanel .sp-sides h4")) &&
          (
            await page.textContent(
              "#refPanel .sp-sides > :first-child summary, #refPanel .sp-sides > summary",
            )
          ).length > 0,
      );
      check(
        `${label}: each part has a heading and one line saying what it holds, and nothing above them`,
        (await page.$$eval("#refPanel .views-part", (l) => l.map((x) => x.textContent).join())) ===
          "Where most Christians agree,Where Christians differ" &&
          (await page.$$eval("#refPanel .views-line", (l) => l.map((x) => x.textContent).join())) ===
            "Most Christians understand this passage the same way:,Christians understand this passage in different ways:" &&
          !(await page.$("#refPanel .notes-about, #refPanel .views-count")),
      );
      check(
        `${label}: the highlight on the verse being read never covers a letter`,
        await page.evaluate(() => {
          const note = document.querySelector("#refPanel .verse-note");
          note.classList.add("is-now");
          return parseFloat(getComputedStyle(note).paddingLeft) >= 10;
        }),
      );
      check(
        `${label}: other websites open only on a tap, in their own tab`,
        await page.$$eval("#refPanel a", (l) => l.length > 0 && l.every((x) => x.target === "_blank")),
      );
      // A view from another faith is added below the Christian voices; it never takes their place.
      const kinds = await page.evaluate(async () => {
        const { loadBookNotes } = await import("/js/content/notes.js"),
          { notesFor } = await import("/js/screens/reader.js");
        await Promise.all(["RUT", "JON"].map((b) => loadBookNotes(b)));
        return [
          ["RUT", 1],
          ["JON", 3],
        ].map(([b, c]) =>
          notesFor(b, c)
            .sections.find((x) => x.id === "views")
            .items.map((i) => Boolean(i.other)),
        );
      });
      check(
        `${label}: Ruth 1 and Jonah 3 show Christian voices and another faith's view`,
        kinds.every((k) => k.includes(true) && k.includes(false)),
      );
      await tap('.tabbar [data-view="path"]');
      await page.waitForTimeout(300);
      check(`${label}: it never shows on other pages`, !(await page.isVisible("#splitPane")));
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
