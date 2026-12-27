// Going to another passage from any menu keeps the place you left, at the same verse, and
// the two pull-out tabs on the right edge (Reference & Resources, with My Bible under it) come
// out and go away, on phones, iPads and computers.
// Run: node tests/e2e/keepplace.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const SHOTS = process.env.SHOTS; // a folder: also save pictures
let stopped = null;
try {
  for (const [label, viewport, side] of [
    ["phone", { width: 390, height: 844 }, false],
    ["iPad upright", { width: 820, height: 1180 }, false],
    ["iPad sideways", { width: 1180, height: 820 }, true],
    ["computer", { width: 1880, height: 900 }, true],
  ]) {
    const ctx = await browser.newContext({ viewport });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) =>
      r.fulfill({
        json: {
          data: {
            content: Array.from(
              { length: 30 },
              (_, i) =>
                `<p><span class="v" data-number="${i + 1}">${i + 1}</span>Verse words ${"here and there ".repeat(14)}</p>`,
            ).join(""),
          },
        },
      }),
    );
    await ctx.addInitScript(
      ([style, margin]) => {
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
              margin,
              last: { book: "GEN", chapter: 2 },
            }),
          );
      },
      [process.env.LOOK || "purpleflowers", label === "computer"],
    );
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const shot = async (n) => {
      if (SHOTS) await page.screenshot({ path: `${SHOTS}/${label.replace(" ", "-")}-${n}.png` });
    };
    const tap = (s) => page.evaluate((x) => document.querySelector(x).click(), s);
    const tabs = () =>
      page.$$eval("#passTabs .pt-go", (a) => a.map((b) => b.textContent.replace("📖", "").trim()));
    const ref = () => page.textContent("#refLabel");
    const top = () =>
      page.evaluate(() => {
        const y = Math.max(0, document.querySelector(".topbar").getBoundingClientRect().bottom);
        return Number(
          [...document.querySelectorAll("#reader [data-number]")].find(
            (m) => m.getBoundingClientRect().top >= y,
          )?.dataset.number,
        );
      });
    const toVerse = async (v) => {
      await page.evaluate((n) => {
        const m = document.querySelector(`#reader [data-number="${n}"]`);
        const line = document.querySelector(".topbar").getBoundingClientRect().bottom;
        scrollTo(0, scrollY + m.getBoundingClientRect().top - line - 20); // just below the header
      }, v);
      await page.waitForTimeout(150);
    };
    const pick = async (words) => {
      await tap("#refButton");
      await page.fill("#pickerSearch", words);
      await page.press("#pickerSearch", "Enter");
      await page.waitForTimeout(600);
    };

    await page.goto(site.url);
    await page.waitForTimeout(800);
    await tap(".tabbar [data-view=read]");
    await page.waitForTimeout(400);
    await toVerse(14);
    const left = await top();
    // Straight to the book name at the top, without waiting for anything to save.
    await pick("Exodus 1");
    check(
      `${label}: the book name at the top opens Exodus and keeps Genesis`,
      (await ref()) === "Exodus 1" && (await tabs()).join() === `Genesis 2:${left},Exodus 1`,
      `${await tabs()} left ${left}`,
    );
    await shot("1-kept");
    await tap("#passTabs .pt-go");
    await page.waitForTimeout(600);
    check(
      `${label}: tapping Genesis goes back to the same verse`,
      (await ref()) === "Genesis 2" && Math.abs((await top()) - left) <= 1,
      `${await ref()}:${await top()}`,
    );
    await pick("Exodus 1");
    check(
      `${label}: picking an open passage goes to its tab, not a second one`,
      (await tabs()).length === 2,
      String(await tabs()),
    );
    await tap("#topNext");
    await page.waitForTimeout(500);
    check(
      `${label}: the arrows turn the page without filling the list`,
      (await tabs()).length === 2 && (await ref()) === "Exodus 2",
      String(await tabs()),
    );
    await tap(".tabbar [data-view=home]");
    await page.waitForTimeout(200);
    await tap("#homeBooks");
    await page.fill("#pickerSearch", "Ruth 1");
    await page.press("#pickerSearch", "Enter");
    await page.waitForTimeout(600);
    check(
      `${label}: the big button on Home keeps your place too`,
      (await tabs()).some((x) => x.startsWith("Exodus 2")) && (await ref()) === "Ruth 1",
      String(await tabs()),
    );
    if (label === "computer") {
      await tap('.margin-book[data-b="LEV"]');
      await page.waitForTimeout(500);
      check(
        `${label}: so does the My Bible book list`,
        (await ref()) === "Leviticus 1" && (await tabs()).some((x) => x.startsWith("Ruth 1")),
        String(await tabs()),
      );
    }
    // Seven passages: Genesis was looked at again, so the one unopened the longest goes.
    for (const p of ["Psalms 23", "Mark 4", "Luke 2", "John 3"].slice(label === "computer" ? 1 : 0))
      await pick(p);
    check(
      `${label}: a seventh closes only the one not opened for the longest`,
      (await tabs()).length === 6 && !(await tabs()).some((x) => x.startsWith("Genesis")),
      String(await tabs()),
    );
    await page.reload();
    await page.waitForTimeout(800);
    await tap(".tabbar [data-view=read]");
    await page.waitForTimeout(400);
    check(
      `${label}: they are all still there after closing the app`,
      (await tabs()).length === 6,
      String(await tabs()),
    );

    // Open passages stays in view while reading, like frozen rows.
    await toVerse(12);
    await toVerse(20);
    await page.waitForTimeout(400);
    const row = await page.evaluate(() => {
      const r = document.querySelector("#passBar").getBoundingClientRect(),
        on = document.querySelector("#passTabs .is-on").getBoundingClientRect(),
        j = document.querySelector("#jumpBtn").getBoundingClientRect(),
        h = document.elementFromPoint(j.left + 20, j.top + 20);
      return {
        top: r.top,
        bottom: r.bottom,
        h: r.height,
        on: on.left >= 0 && on.right <= innerWidth + 1,
        hit: Boolean(h?.closest("#jumpBtn")),
        y: scrollY,
      };
    });
    check(
      `${label}: scrolled down, Jump and the open passages are still at the top`,
      row.y > 300 && row.top >= -1 && row.bottom <= 170 && row.h <= 104 && row.on && row.hit,
      JSON.stringify(row),
    );
    if (label === "phone")
      check(
        "phone: only that row and the three ways to read stay, so the text has the room",
        row.bottom <= 104,
        String(row.bottom),
      );

    // Reference & Resources: beside the text where there's room, sliding over it where there isn't
    const box = (s) =>
      page.$eval(s, (e) => {
        const r = e.getBoundingClientRect();
        return { w: r.width, h: r.height, r: r.right, l: r.left };
      });
    const handle = side ? "#refTab" : "#refEdge";
    check(
      `${label}: one tab for it, with both words capitalized`,
      (await page.isVisible(handle)) &&
        !(await page.isVisible(side ? "#refEdge" : "#refTab")) &&
        (await page.textContent(`${handle} .po-words`)) === "Reference & Resources" &&
        (await page.textContent(".ref-head h2")) === "Reference & Resources",
    );
    check(
      `${label}: it isn't under the Bible text`,
      side || (await page.evaluate(() => !document.querySelector("#view-read #studyNotes"))),
    );
    if (!side) await tap(handle);
    check(
      `${label}: Print and the buttons are in the panel`,
      (await page.isVisible("[data-print-notes]")) && (await page.isVisible(".ref-tiles")),
    );
    if (!side) await tap(handle);
    await toVerse(9);
    await shot("2-open");
    const wide = (await box("#reader")).w,
      v = await top();
    if (side) await page.click(handle);
    await page.waitForTimeout(400);
    check(`${label}: it folds away`, !(await page.isVisible(".ref-tiles")) && (await page.isVisible(handle)));
    if (side) {
      check(
        `${label}: the Bible text gets the room`,
        (await box("#reader")).w > wide + 100,
        `${wide} to ${(await box("#reader")).w}`,
      );
      const t = await box("#refTab");
      check(
        `${label}: the tab stays on the screen at finger size`,
        t.r <= viewport.width && t.w >= 44,
        JSON.stringify(t),
      );
    }
    check(
      `${label}: the Bible text fills the page, side to side`,
      Math.abs((await box("#reader")).w - (await box(".listen-bar")).w) < 2,
      `${(await box("#reader")).w} / ${(await box(".listen-bar")).w}`,
    );
    const px = () => page.$eval("#reader", (r) => parseFloat(getComputedStyle(r).fontSize)),
      before = await px(),
      at0 = await top();
    await tap("#textMore");
    check(
      `${label}: A+ makes the words larger, on the same verse`,
      (await px()) > before && Math.abs((await top()) - at0) <= 1,
      `${before} to ${await px()}`,
    );
    await tap("#textLess");
    check(
      `${label}: the read-aloud bar fits`,
      await page.$eval(
        "#listenBar",
        (b) =>
          b.scrollWidth <= b.clientWidth + 1 &&
          new Set(
            [...b.children]
              .filter((c) => c.offsetWidth)
              .map((c) => Math.round((c.getBoundingClientRect().top + c.getBoundingClientRect().bottom) / 8)),
          ).size === 1,
      ),
    );
    check(
      `${label}: the same verse stays at the top`,
      Math.abs((await top()) - v) <= 1,
      `${v} to ${await top()}`,
    );
    check(
      `${label}: nothing hangs off the side`,
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    );
    await shot("3-folded");
    await page.reload();
    await page.waitForTimeout(800);
    await tap(".tabbar [data-view=read]");
    await page.waitForTimeout(400);
    check(`${label}: it stays away next time`, !(await page.isVisible(".ref-tiles")));
    {
      // drag it out like a real tab
      const b = await page.locator(handle).boundingBox();
      await page.mouse.move(b.x + 10, b.y + 40);
      await page.mouse.down();
      await page.mouse.move(b.x - 80, b.y + 40, { steps: 4 });
      await page.mouse.up();
    }
    await page.waitForTimeout(400);
    check(`${label}: and pulls back out`, await page.isVisible(".ref-tiles"));
    if (!side) await tap(handle);
    // My Bible under it, and on small screens the panel sliding over the page.
    {
      if (await page.isVisible("#margin")) await page.click("#booksTab");
      await page.waitForTimeout(400);
      if (side) {
        await page.click("#refTab");
        await page.waitForTimeout(300);
      }
      check(
        `${label}: with the book list away, its tab is named and finger size`,
        !(await page.isVisible("#margin")) &&
          /^My Bible$/m.test(await page.innerText("#booksTab")) &&
          (await box("#booksTab")).w >= (label === "phone" ? 24 : 44),
      );
      check(
        `${label}: it's on the right edge, not over the page`,
        (await box("#booksTab")).r === viewport.width &&
          (await box("#booksTab")).l >= (await box(".listen-bar")).r,
        `${(await box("#booksTab")).l} / ${(await box(".listen-bar")).r}`,
      );
      const at2 = await page.evaluate((h) => {
        const a = document.querySelector(h).getBoundingClientRect(),
          b = document.querySelector("#booksTab").getBoundingClientRect(),
          t = document.querySelector(".topbar").getBoundingClientRect(),
          n = document.querySelector(".tabbar").getBoundingClientRect();
        return {
          gap: b.top - a.bottom,
          top: a.top - t.bottom,
          end: (n.width > innerWidth / 2 ? n.top : innerHeight) - b.bottom,
        };
      }, handle);
      check(
        `${label}: just under Reference & Resources, both clear of the menus`,
        at2.gap >= 0 && at2.gap <= 20 && at2.top >= 0 && at2.end >= 0,
        JSON.stringify(at2),
      );
      if (!side) {
        check(
          `${label}: nor does the one above it`,
          (await box("#refEdge")).l >= (await box(".listen-bar")).r,
          `${(await box("#refEdge")).l} / ${(await box(".listen-bar")).r}`,
        );
        await toVerse(8);
        const y = await page.evaluate(() => scrollY);
        await shot("5-both-away");
        await page.click("#refEdge");
        await page.waitForTimeout(400);
        const d = await box("#refDrawer");
        check(
          `${label}: it slides out over the page with its buttons`,
          (await page.isVisible("#refDrawer .ref-tile")) && d.r === viewport.width && d.l > 0,
        );
        if (label === "phone")
          check(
            "phone: and leaves the bottom menu showing",
            await page.evaluate(
              () =>
                document.querySelector("#refDrawer").getBoundingClientRect().bottom <=
                document.querySelector(".tabbar").getBoundingClientRect().top + 1,
            ),
          );
        await tap('#refDrawer [data-tab="verses"]');
        await page.waitForTimeout(300);
        await shot("7-resources-out");
        await page.click("#booksTab");
        await page.waitForTimeout(300);
        check(
          `${label}: with it out, one tap swaps to My Bible`,
          (await page.isVisible("#margin")) && !(await page.isVisible("#refDrawer")),
        );
        await page.click("#refEdge");
        await page.waitForTimeout(300);
        check(
          `${label}: and one tap swaps back`,
          !(await page.isVisible("#margin")) && (await page.isVisible("#refDrawer")),
        );
        await page.click("#refEdge");
        await page.waitForTimeout(300);
        check(
          `${label}: and goes back with the page where it was`,
          !(await page.isVisible("#refDrawer")) && Math.abs((await page.evaluate(() => scrollY)) - y) < 3,
        );
        await tap("#refEdge");
        await tap("#refDrawer [data-verse]");
        await page.waitForTimeout(500);
        check(`${label}: tapping a verse in it goes to the verse`, !(await page.isVisible("#refDrawer")));
        await toVerse(3);
        await page.waitForTimeout(300);
        await tap('[data-fl="all"]');
        await page.waitForTimeout(300);
        check(
          `${label}: “All verse notes” pulls it out`,
          /Verse by verse/.test(await page.textContent("#refDrawer .ref-panel-title")) &&
            (await page.isVisible("#refDrawer .ref-panel-title")),
        );
        await page.click("#refEdge");
        await page.waitForTimeout(300);
      } else await shot("5-both-away");
      await toVerse(8);
      const at = await top();
      const b = await page.locator("#booksTab").boundingBox(); // drag it out
      await page.mouse.move(b.x + 10, b.y + 40);
      await page.mouse.down();
      await page.mouse.move(b.x - 80, b.y + 40, { steps: 4 });
      await page.mouse.up();
      await page.waitForTimeout(400);
      check(
        `${label}: it pulls out with what's done, started and not yet`,
        (await page.isVisible(".margin-key")) && (await page.isVisible('.margin-book[data-b="GEN"]')),
      );
      check(
        `${label}: and the verse stays put`,
        Math.abs((await top()) - at) <= 1,
        `${at} to ${await top()}`,
      );
      await shot("6-books-out");
      if (label === "iPad sideways") {
        // only room for one: the resources take the book list's place
        await page.click("#refEdge");
        await page.waitForTimeout(400);
        check(
          `${label}: pulling out the resources puts the book list away and shows them beside the text`,
          (await page.isVisible("#view-read .ref-tiles")) &&
            (await page.isVisible("#refTab")) &&
            !(await page.isVisible("#margin")),
        );
        await page.click("#refTab");
        await page.click("#booksTab");
        await page.waitForTimeout(300);
      }
      await page.click("#booksTab");
      await page.waitForTimeout(300);
      check(`${label}: its tab puts it away again`, !(await page.isVisible("#margin")));
      if (side) {
        await page.click("#refTab");
        await page.waitForTimeout(300);
      }
    }
    if (side) await tap(handle);
    await tap('[data-sheet="history"]');
    await page.waitForTimeout(300);
    await tap("[data-deeper]");
    await page.waitForTimeout(400);
    check(`${label}: a link into it opens it`, await page.isVisible("#refPanel .ref-panel-title"));
    check(`${label}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
  // Someone brand new: the app starts at John 1, which isn't a place they chose.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({ json: { data: { content: '<p><span class="v" data-number="1">1</span>Words</p>' } } }),
  );
  await ctx.addInitScript(() => {
    if (!localStorage.getItem("bible-study:v1"))
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({ apiBibleKey: "k", nasbBibleId: "x", setup: { done: true } }),
      );
  });
  const page = await ctx.newPage();
  await page.goto(site.url);
  await page.waitForTimeout(700);
  await page.click("#homeBooks");
  await page.fill("#pickerSearch", "Genesis 1");
  await page.press("#pickerSearch", "Enter");
  await page.waitForTimeout(500);
  check(
    "someone new sees only the passage they picked",
    (await page.$$eval("#passTabs .pt-go", (a) => a.map((b) => b.textContent).join())) === "Genesis 1",
  );
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
