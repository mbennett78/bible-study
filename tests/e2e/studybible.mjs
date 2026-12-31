// The study Bible parts: the Reference section with square tiles, the map's two name colors
// and key, verse highlights and bookmarks, notes on a verse, and Find a verse.
// Run: node tests/e2e/studybible.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const ctx = await browser.newContext({ viewport: { width: 820, height: 1180 } });
  const V = [
    "The heavens and the earth were completed.",
    "By the seventh day God completed His work.",
    "Then God blessed the seventh day.",
  ];
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible.*search/, (r) =>
    r.fulfill({
      json: {
        data: {
          total: 1,
          verses: [
            {
              id: "LUK.15.4",
              reference: "Luke 15:4",
              text: "What man among you, if he has a hundred sheep...",
              chapterId: "LUK.15",
            },
          ],
        },
      },
    }),
  );
  await ctx.route(/api\.bible\/v1\/bibles\/[^/]+\/chapters/, (r) =>
    r.fulfill({
      json: {
        data: {
          content: V.map((t, i) => `<p><span data-number="${i + 1}" class="v">${i + 1}</span>${t}</p>`).join(
            "",
          ),
          copyright: "c",
        },
      },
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
          name: "Mary",
          buddyName: "Pip",
          last: { book: "GEN", chapter: 2 },
        }),
      );
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await page.waitForTimeout(1200);

  // Reference section
  await page.click("#refEdge");
  await page.waitForTimeout(300);
  check(
    "a clearly marked Reference & Resources panel, in its pull-out tab",
    /Reference & Resources/.test(await page.textContent("#studyNotes")) &&
      (await page.isVisible("#refDrawer #studyNotes")),
  );
  const tiles = await page.$$eval(".ref-tile", (a) =>
    a.map((t) => {
      const b = t.getBoundingClientRect();
      return [t.dataset.tab || "print", b.width, b.height, b.bottom];
    }),
  );
  check(
    "Background, the maps and Setting the stage come first, wide",
    tiles
      .slice(0, 3)
      .map((t) => t[0])
      .join() === "history,where,stage" && tiles.slice(0, 3).every((t) => t[1] > 350 && t[2] >= 64),
    JSON.stringify(tiles.slice(0, 4)),
  );
  check(
    "everything else is under them, Print too",
    ["verses", "views", "watch", "xref", "words", "strongs", "mine", "search", "sources", "print"].every(
      (x) => tiles.some((t) => t[0] === x),
    ),
    tiles.map((t) => t[0]).join(),
  );
  const boxes = await page.$$eval(".ref-box", (a) =>
    a.map((b) =>
      [
        b.querySelector("h3").firstChild.textContent.trim(),
        getComputedStyle(b).borderTopColor,
        b.querySelectorAll(".ref-tile").length,
      ].join("|"),
    ),
  );
  check(
    "each kind of tool has its own labeled box, in its own color",
    boxes.length === 3 &&
      /^Learn from others/.test(boxes[0]) &&
      /^Study the verses/.test(boxes[1]) &&
      /^Notes and tools/.test(boxes[2]) &&
      new Set(boxes.map((b) => b.split("|")[1])).size === 3,
    boxes.join(" ; "),
  );
  check(
    "every button is finger size and on the screen without scrolling",
    tiles.every((t) => t[2] >= 48 && t[3] <= 1180),
  );
  // Each one opens in place of the list, starting at its top, with the way back always in view
  for (const [id, words] of [
    ["history", /The setting of Genesis/],
    ["where", /The places/],
    ["stage", /Written by/],
    ["xref", /Key passages/],
    ["strongs", /Names of God/],
    ["search", /the lost sheep/],
    ["sources", /Look it up/],
    ["words", /Strong's/],
  ]) {
    await page.click(`#refDrawer .ref-tile[data-tab="${id}"]`);
    await page.waitForTimeout(400);
    await page.$eval("#refDrawer", (d) => d.scrollTo(0, 600));
    check(
      `${id} opens from the list, and goes back`,
      words.test(await page.textContent("#refPanel")) &&
        !(await page.$(".ref-tiles")) &&
        (await page.locator("#refDrawer .ref-all").boundingBox()).y < 40 &&
        (await page.locator("#refClose").boundingBox()).y < 40,
    );
    await page.click("#refDrawer .ref-all");
    await page.waitForTimeout(100);
  }
  // The video library: only teachers with a video on this chapter, all listed alike and A to Z
  check(
    "the video library's button names teachers on this chapter",
    /and \d+ more$|^[A-Z]/.test(await page.textContent('.ref-tile[data-tab="watch"] .rt-sub')),
  );
  await page.click('.ref-tile[data-tab="watch"]');
  await page.waitForSelector(".lib-shelf");
  const shelves = await page.$$eval(".ref-box:not(.lib-apologetics) .lib-shelf", (a) =>
    a.map((u) =>
      [...u.children].map((x) => ({
        name: x.querySelector("strong").textContent,
        height: x.querySelector("summary, a").offsetHeight,
        links: [...x.querySelectorAll("a")].map((l) => [l.textContent, l.href, l.target, l.dataset.video]),
      })),
    ),
  );
  const names = shelves.map((s) => s.map((x) => x.name));
  check(
    "the video library shows only teachers with a video on the chapter, A to Z",
    names.flat().includes("BibleProject") &&
      names.flat().includes("Red Pen Logic") &&
      !names.flat().includes("Wretched") &&
      names.every((s) => s.length && s.join() === [...s].sort().join()) &&
      shelves.flat().every((x) => x.height >= 48 && x.links.length),
    JSON.stringify(names),
  );
  check(
    "each link names its verses or topic, and has that video's own page on YouTube",
    shelves
      .flatMap((s) => s.flatMap((x) => x.links))
      .every(
        ([label, href, target, code]) =>
          /^(Genesis \d|All of Genesis)|▶ ./.test(label) &&
          /^[\w-]{11}$/.test(code) &&
          href === `https://www.youtube.com/watch?v=${code}` &&
          target === "_blank",
      ),
    JSON.stringify(shelves[0]),
  );
  await page.click(".lib-person summary");
  check(
    "a teacher's row opens to finger-size links",
    (await page.locator(".lib-person[open] .lib-videos a").first().boundingBox()).height >= 48,
  );
  // The whole book shows more teachers, and "All their videos" lists every one of them
  const people = () =>
    page.$$eval(".ref-box:not(.lib-apologetics) .lib-shelf strong", (a) => a.map((x) => x.textContent));
  await page.click('[data-reach="book"]');
  const wide = await people();
  await page.click('[data-reach="all"]');
  const every = await people();
  check(
    "it can look through the whole book, or open a teacher's own page",
    wide.includes("Wretched") &&
      every.length === 16 &&
      new Set(every).size === 16 &&
      (await page.$$eval(".ref-box:not(.lib-apologetics) .lib-shelf a", (a) =>
        a.every((x) => !/watch|search/.test(x.href)),
      )),
    `${wide} / ${every}`,
  );
  check(
    "apologetics has its own shelf, last, whatever the choice above",
    await page.$$eval(
      "#studyNotes .ref-box",
      (a) =>
        a.at(-1).matches(".lib-apologetics") &&
        [...a.at(-1).querySelectorAll(".lib-person > summary strong")].map((x) => x.textContent).join() ===
          "Cliffe Knechtle,Curt Covington,Red Pen Logic",
    ),
  );
  await page.click('[data-reach="chapter"]');
  await page.click("#refDrawer .ref-all");
  await page.click('.ref-tile[data-tab="words"]');
  await page.waitForTimeout(200);
  const back = await page
    .locator("#refDrawer .ref-all")
    .evaluate((b) => [
      b.offsetHeight,
      getComputedStyle(b).backgroundColor,
      getComputedStyle(b.parentElement).backgroundColor,
    ]);
  check(
    "the way back is a filled, finger-size button",
    back[0] >= 48 && back[1] !== back[2] && back[1] !== "rgba(0, 0, 0, 0)",
    back.join(" "),
  );
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets: { top: 48, topMax: 48 } });
  check(
    "on an iPad's Home Screen it sits below the blurred status bar",
    (await page.locator("#refDrawer .ref-all").boundingBox()).y >= 82,
  );
  await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets: {} });
  await page.click("#refDrawer .ref-back");
  await page.waitForTimeout(100);
  check(
    "the list comes back, on the button that was tapped",
    (await page.evaluate(() => document.activeElement.dataset.tab)) === "words" &&
      (await page.$$(".ref-tile")).length === tiles.length,
  );
  await page.click('.ref-tile[data-tab="where"]');
  await page.waitForTimeout(400);
  await page.locator("#refDrawer .map-place.is-eden").first().dispatchEvent("click");
  check(
    "a place on the panel's map explains itself",
    /Eden/.test(await page.textContent("#refDrawer #whereNote")),
  );
  await page.click("#refDrawer .ref-all");
  await page.click('.ref-tile[data-tab="xref"]');
  await page.waitForSelector("#refDrawer .xr-fold");
  const xr = await page.$eval("#refPanel", (d) => ({
    open: d.querySelectorAll(".xr-fold[open]").length,
    folds: d.querySelectorAll(".xr-fold").length,
    heads: [...new Set([...d.querySelectorAll(".xr-part h4")].map((h) => h.textContent))].join(),
    small: [...d.querySelectorAll(".xr-fold[open] .ref-link")].filter((b) => b.offsetHeight < 44).length,
  }));
  check(
    "cross-references are sorted by testament, with verses folded in tens",
    xr.open === 1 &&
      xr.folds > 1 &&
      /Old Testament/.test(xr.heads) &&
      /New Testament/.test(xr.heads) &&
      !xr.small,
    JSON.stringify(xr),
  );
  await page.click("#refDrawer .xref");
  await page.waitForTimeout(300);
  check(
    "a cross-reference from the panel opens in a window",
    await page.isVisible(".study-sheet .ss-passage"),
  );
  await page.click(".study-sheet [data-ss-back]");
  await page.waitForTimeout(200);
  check(
    "and Back returns to the panel",
    !(await page.isVisible(".study-sheet")) && (await page.isVisible("#refDrawer .xref")),
  );
  await page.click("#refDrawer .ref-all");
  await page.click("#refEdge");
  await page.waitForTimeout(300);
  // Map: two colors and a key, with Eden marked
  check(
    "the four study buttons are still above the passage",
    (await page.$$("#studyBtns [data-sheet]")).length === 4,
  );
  await page.click('#studyBtns [data-sheet="where"]');
  await page.waitForTimeout(500);
  check(
    "map names in two colors",
    (await page.$$(".notes-map .nm-then")).length > 3 && (await page.$$(".notes-map .nm-now")).length > 3,
  );
  check(
    "the map has a key",
    /Bible times/.test(await page.textContent(".notes-map .map-key")) &&
      /today/.test(await page.textContent(".notes-map .map-key")),
  );
  check("likely sites of Eden are marked", (await page.$$(".map-place.is-eden")).length >= 2);
  await page.$eval(".map-place.is-eden", (g) => g.dispatchEvent(new MouseEvent("click", { bubbles: true })));
  await page.waitForTimeout(100);
  check("tapping a place explains it", /Eden/.test(await page.textContent("#whereNote")));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);
  // Setting the stage is the overview; it leads to Background (more detail) and the maps.
  await page.click('#studyBtns [data-sheet="stage"]');
  await page.waitForTimeout(400);
  check(
    "Setting the stage links to Background and to the maps",
    Boolean(await page.$('.study-sheet [data-sheet-go="history"]')) &&
      Boolean(await page.$('.study-sheet [data-sheet-go="where"]')),
  );
  await page.click('.study-sheet [data-sheet-go="history"]');
  await page.waitForTimeout(300);
  check(
    "Background has the maps and the deep-dive notes one tap away",
    /Background/.test(await page.textContent(".study-sheet")) &&
      Boolean(await page.$('.study-sheet [data-sheet-go="where"]')) &&
      Boolean(await page.$('.study-sheet [data-deeper="strongs"]')),
  );
  await page.click('.study-sheet [data-sheet-go="where"]');
  await page.waitForTimeout(400);
  check("and the maps open from there", (await page.$$(".study-sheet .notes-map .nm-then")).length > 3);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);
  // Views: no church names, with links to read more
  await page.$eval('.ref-tile[data-tab="views"]', (b) => b.click());
  await page.waitForTimeout(300);
  check("views link straight to their sources", (await page.$$("#refPanel .read-more a")).length >= 4);
  check(
    "views don't name churches",
    !/Baptist|Church of Christ|Churches of Christ/.test(
      (await page.textContent("#refPanel")).replace(/John the Baptist/g, ""),
    ),
  );

  // Highlight and bookmark a verse
  await page.$eval('#reader [data-number="2"]', (b) => b.click());
  await page.waitForTimeout(300);
  check(
    "tapping a verse number opens the verse menu",
    /Genesis 2:2/.test(await page.textContent(".verse-sheet")),
  );
  await page.$eval('.verse-sheet [data-color="yellow"]', (b) => b.click());
  await page.waitForTimeout(200);
  check(
    "the verse is highlighted",
    /seventh day God completed/.test(
      await page.$$eval('#reader mark.hl-yellow[data-v="2"]', (a) => a.map((m) => m.textContent).join("")),
    ),
  );
  await page.$eval('#reader [data-number="3"]', (b) => b.click());
  await page.waitForTimeout(200);
  await page.$eval('.verse-sheet [data-act="bookmark"]', (b) => b.click());
  await page.waitForTimeout(200);
  check("the verse is bookmarked", (await page.$$("#reader .is-bookmarked")).length === 1);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).highlights);
  check(
    "both are saved (and so back up and sync)",
    saved["GEN.2.2"]?.color === "yellow" && saved["GEN.2.3"]?.bookmark === true,
  );
  await page.reload();
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await page.waitForTimeout(1200);
  check(
    "highlights come back when the chapter opens again",
    (await page.$$('#reader mark.hl-yellow[data-v="2"]')).length > 0,
  );
  // A note on a verse goes in this chapter's journal, inside the Reference section
  await page.$eval('#reader [data-number="1"]', (b) => b.click());
  await page.waitForTimeout(200);
  await page.$eval('.verse-sheet [data-act="note"]', (b) => b.click());
  await page.waitForTimeout(500);
  check(
    "the verse is quoted in the note",
    /heavens and the earth were completed/.test(await page.textContent("#refPanel .ee-quote")) &&
      /Genesis 2:1/.test(await page.textContent("#refPanel .ee-quote")),
  );
  await page.$eval('#refPanel [data-qtag="question"]', (b) => b.click());
  check(
    "a quote can be a comment, thought or question",
    (await page.$eval('#refPanel [data-qtag="question"]', (b) => b.getAttribute("aria-pressed"))) === "true",
  );
  await page.fill("#refPanel .q-note", "Why rest?");
  await page.$eval('#refPanel [data-tool="sticker"]', (b) => b.click());
  await page.$eval('#refPanel [data-sg="animals"]', (b) => b.click());
  await page.$eval('#refPanel [data-sid="lamb"]', (b) => b.click());
  check("a sticker can be added", (await page.$$("#refPanel .ee-pic.is-sticker")).length === 1);
  await page.$eval('#refPanel [data-tool="chart"]', (b) => b.click());
  await page.fill("#cA", "Day 6");
  await page.fill("#cB", "Day 7");
  await page.fill("#cBoth", "God saw it");
  await page.$eval("#cDone", (b) => b.click());
  check("a chart can be added", (await page.$$("#refPanel .ee-pic.is-chart svg.chart-venn")).length === 1);
  await page.focus("#refPanel #entryRich");
  await page.keyboard.press("Control+End");
  await page.keyboard.insertText("God finished His work.");
  await page.$eval("#entrySave", (b) => b.click());
  await page.waitForTimeout(400);
  const ent = await page.evaluate(() =>
    Object.values(JSON.parse(localStorage.getItem("bible-study:v1")).entries || {}),
  );
  check(
    "the quote, its question, sticker and chart are saved",
    ent.some(
      (e) => e.quotes?.[0]?.tag === "question" && e.quotes[0].note === "Why rest?" && e.pics?.length === 2,
    ),
  );
  check(
    "it's listed with this passage's notes",
    /God finished His work/.test(await page.textContent("#refPanel")),
  );
  await page.$eval("#studyNotes .ref-all", (b) => b.click());
  check("My notes tile counts it", /1 note/.test(await page.textContent('.ref-tile[data-tab="mine"]')));

  // Find a verse
  await page.evaluate(() => {
    document.querySelector(".tabbar [data-view=path]").click();
    document.querySelector("#toMyBible").click();
  });
  await page.waitForTimeout(300);
  await page.$eval('[data-seg="favorites"]', (b) => b.click());
  await page.waitForTimeout(200);
  check(
    "saved verses are listed in My history",
    /Genesis 2:2/.test(await page.textContent("#verseMarksList")) &&
      /Genesis 2:3/.test(await page.textContent("#verseMarksList")),
  );
  await page.$eval("#findGo", (b) => b.click());
  await page.waitForTimeout(200);
  await page.fill(".find-sheet #wsInput", "the one about the lost sheep");
  await page.$eval(".find-sheet #wsForm button", (b) => b.click());
  await page.waitForTimeout(600);
  const out = await page.textContent(".find-sheet #wsOut");
  check("find by what it's about", /The lost sheep/.test(out) && /Luke 15:3-7/.test(out));
  check("and by its words", /Luke 15:4/.test(out));
  check("and the helper can look for the rest", (await page.$$(".find-sheet [data-ask]")).length === 1);
  await page.fill(".find-sheet #wsInput", "baptism");
  await page.$eval(".find-sheet #wsForm button", (b) => b.click());
  await page.waitForTimeout(400);
  check(
    "a topic gives a list of passages",
    (await page.$$(".find-sheet .find-topic .ws-verse")).length >= 10,
  );
  const placeBefore = await page.evaluate(() =>
    JSON.stringify(JSON.parse(localStorage.getItem("bible-study:v1")).last),
  );
  await page.$eval(".find-sheet .find-topic .ws-verse", (b) => b.click());
  await page.waitForTimeout(600);
  check(
    "tapping a result shows the verse in a quick pop-up",
    (await page.$eval(".study-sheet", (d) => d.open)) &&
      !(await page.$eval(".find-sheet", (d) => d.open)) &&
      Boolean(await page.$(".study-sheet .ss-passage")),
    await page.textContent(".study-sheet").catch(() => "none"),
  );
  check(
    "with Back, ✕ and an optional Read the whole chapter",
    Boolean(await page.$(".study-sheet [data-ss-back]")) &&
      Boolean(await page.$(".study-sheet .ws-close")) &&
      /Read the whole chapter/.test(await page.textContent(".study-sheet [data-ss-tab]")),
  );
  await page.click(".study-sheet [data-ss-back]");
  await page.waitForTimeout(300);
  check(
    "Back returns to the results",
    (await page.$eval(".find-sheet", (d) => d.open)) &&
      (await page.$$(".find-sheet .find-topic .ws-verse")).length >= 10,
  );
  await page.click(".find-sheet .ws-close");
  await page.waitForTimeout(200);
  check(
    "and ✕ closes it with your place unchanged",
    !(await page.$eval(".find-sheet", (d) => d.open)) &&
      (await page.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem("bible-study:v1")).last))) ===
        placeBefore,
  );
  // The card under a chapter that says who has a video on it.
  const cardOn = async (book, chapter) => {
    await page.evaluate(
      ([b, c]) => import("/js/screens/reader.js").then((m) => m.openChapter(b, c)),
      [book, chapter],
    );
    await page.waitForTimeout(400);
    return page.evaluate(() => {
      const card = document.querySelector("#watchBtn");
      return card.hidden
        ? ""
        : [...card.querySelectorAll("strong, small")].map((x) => x.textContent).join(": ");
    });
  };
  const onJohn = await cardOn("JHN", 3),
    onSamuel = await cardOn("2SA", 24);
  check(
    "a card under the chapter names teachers with a video on it",
    /^Videos on John 3: .+ and \d+ more$/.test(onJohn) && /^Videos on 2 Samuel/.test(onSamuel),
    `${onJohn} / ${onSamuel}`,
  );
  // The box around it: labeled parts, and small buttons that each open their own page.
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  await cardOn("GEN", 1);
  const parts = await page.$$eval(".tool-group:not([hidden]) > h3", (a) =>
    a.map((x) => x.firstChild.textContent.trim()).join(),
  );
  check(
    "study helps are sorted into labeled parts",
    parts === "Check your understanding,Resources,Write and ask",
    parts,
  );
  const picks = await page.$$eval("#resourcePicks [data-pick]", (a) =>
    a.map((b) => [b.dataset.pick, b.getBoundingClientRect().height]),
  );
  check(
    "its resources are finger size, with a way to all of them",
    picks.length > 2 && picks.at(-1)[0] === "" && picks.every(([, height]) => height >= 48),
    JSON.stringify(picks),
  );
  for (const [id] of picks) {
    await page.click(`#resourcePicks [data-pick="${id}"]`);
    await page.waitForTimeout(400);
    check(
      `${id || "all resources"} opens from the box`,
      (await page.$eval("#studyNotes", (n) => n.dataset.at)) === id &&
        (await page.isVisible("#refDrawer #studyNotes")),
    );
    await page.click("#refClose");
    await page.waitForTimeout(300);
  }
  await cardOn("JHN", 3);
  await page.click("#watchBtn");
  await page.waitForTimeout(400);
  check(
    "tapping it opens the video library, at the top",
    /Video library/.test(await page.textContent("#refDrawer .ref-panel-title")) &&
      (await page.$eval("#refDrawer", (d) => !d.hidden && d.scrollTop === 0)),
  );
  check(
    "nothing is loaded from YouTube until a video is opened",
    !(await page.evaluate(() =>
      performance.getEntriesByType("resource").some((r) => /youtube|ytimg/.test(r.name)),
    )) && !(await page.$("#sermonPlayer iframe")),
  );
  // Playing one inside the app, over the Bible.
  await ctx.route(/youtube-nocookie\.com/, (r) =>
    r.fulfill({ contentType: "text/html", body: "<!doctype html><p>video</p>" }),
  );
  const apart = page.locator(".lib-apologetics .lib-person", { hasText: "Red Pen Logic" });
  await apart.locator("summary").click();
  await apart.locator("a").first().click();
  await page.waitForTimeout(400);
  const film = await page.evaluate(() => ({
    title: document.querySelector("#sermonPlayer .sm-title").textContent,
    src: document.querySelector("#sermonPlayer iframe")?.src || "",
    reading: !document.querySelector("#view-read").hidden,
    panelAway: document.querySelector("#refDrawer").hidden,
    lists: [...document.querySelectorAll("#sermonPlayer [data-list]")].some((b) => b.offsetWidth),
  }));
  check(
    "a teacher's video plays inside the app, with the Bible showing",
    film.title === "Red Pen Logic: Did Jesus really exist?" &&
      film.src.startsWith("https://www.youtube-nocookie.com/embed/h5rm4Zt2Jtk?") &&
      film.reading &&
      film.panelAway &&
      !film.lists,
    JSON.stringify(film),
  );
  await page.click("#sermonPlayer [data-do=close]");
  check(
    "closing it takes the video away and leaves the page",
    !(await page.$("#sermonPlayer iframe")) &&
      (await page.isHidden("#sermonPlayer")) &&
      (await page.isVisible("#reader")),
  );
  check("no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
