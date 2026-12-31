// Closing anything brings people back to the same spot: the same page, the same verse, and the same
// place in the list they opened it from. Every window, video and resource, in a full look and in the
// For kids look, on a phone, an iPad and a computer.
// Run: node tests/e2e/returns.mjs            ONLY=name runs the ones with that in their name.
import { WELCOMED, chromium, serve, check, finish } from "./harness.mjs";

const ONLY = process.env.ONLY;
const site = await serve();
const browser = await chromium.launch();
const line = "The LORD is my shepherd, and the grace of God was with the people of the land. ";
const TEXT = Array.from(
  { length: 40 },
  (_, i) => `<p><span class="v" data-number="${i + 1}">${i + 1}</span>${line.repeat(3)}</p>`,
).join("");
const NOTES = Object.fromEntries(
  Array.from({ length: 30 }, (_, i) => [
    `n${i}`,
    {
      id: `n${i}`,
      kind: "note",
      created: new Date(1767000000000 + i * 1e7).toISOString(),
      at: 1767000000000 + i * 1e7,
      title: `Note ${i}`,
      text: `Words about John 3:16, number ${i}.`,
    },
  ]),
);
const base = {
  apiBibleKey: "k",
  nasbBibleId: "x",
  setup: { done: true },
  studyWelcomed: WELCOMED,
  buddyMet: true,
  tourSeen: true,
  wordTipSeen: true,
  merryChristmas: true,
  lookPicked: true,
  name: "Ann",
  last: { book: "JHN", chapter: 3, v: 1 },
  entries: NOTES,
  journal: {
    "ROM.8": {
      text: "Nothing can separate us.",
      created: "2026-12-01T12:00:00Z",
      updated: "2026-12-01T12:00:00Z",
    },
  },
};
const SIZES = [
  ["phone", { width: 390, height: 844 }],
  ["iPad", { width: 774, height: 1032 }],
  ["computer", { width: 1280, height: 800 }],
];

const tap = (p, sel) => p.$eval(sel, (b) => b.click());
const settle = (p, ms = 450) => p.waitForTimeout(ms);
const inWindow = (sel) => `dialog[open] ${sel}`;
// Resources: beside the words on a wide screen, or pulled out from its tab.
const openResources = async (p) => {
  if (!(await p.locator("#studyNotes >> visible=true").count()))
    await p.locator("#refTab:visible, #refEdge:visible").first().click();
  await settle(p);
};
const closeX = (p, sheet = "dialog[open]") =>
  p.locator(sheet).last().locator(".ws-close, .close-x, .dlg-x, .q-x, .g-x").first().click();

// On the Read page: name, how to open it, and how to close it if not with its ✕.
const FROM_READ = [
  ["book and chapter tiles", (p) => tap(p, "#refButton")],
  ["⋮ menu", (p) => tap(p, "#menuBtn")],
  ["help", (p) => tap(p, "#helpBtn")],
  ["find a verse", (p) => tap(p, "#findTop")],
  ["quick check", (p) => tap(p, "#triviaBtn")],
  ["Setting the stage", (p) => tap(p, "[data-sheet=stage]"), closeX, "full"],
  ["Background", (p) => tap(p, "[data-sheet=history]"), closeX, "full"],
  ["Cross-references", (p) => tap(p, "[data-sheet=xref]"), closeX, "full"],
  ["When and where", (p) => tap(p, "[data-sheet=where]"), closeX, "full"],
  [
    "a verse",
    (p) =>
      p
        .locator("#reader .v")
        .nth(17)
        .evaluate((v) => v.click()),
  ],
  ["games", (p) => tap(p, ".tabbar [data-open-games]")],
  [
    "Buddy's chat",
    async (p) => {
      await p.focus(".buddy:not(.buddy-inline)");
      await p.keyboard.press("Enter");
    },
    (p) => tap(p, "#chatSheetClose"),
  ],
  ["the tour", (p) => tap(p, "#helpBtn").then(() => tap(p, "#helpTour")), (p) => tap(p, "#tourSkip")],
  [
    "the tour, to its end",
    (p) => tap(p, "#helpBtn").then(() => tap(p, "#helpTour")),
    async (p) => {
      for (let i = 0; i < 6; i += 1) await tap(p, "#tourNext");
    },
  ],
  ["the picture, larger", (p) => tap(p, ".story-expand"), closeX, "kids"],
  ["the story library", (p) => p.locator("[data-stories] >> visible=true").first().click(), closeX, "kids"],
  ["Settings", (p) => tap(p, "#gearBtn"), (p) => tap(p, "#pageClose")],
  ["Notes", (p) => tap(p, ".tabbar [data-view=notes]"), (p) => tap(p, "#pageClose")],
  ["Journal", (p) => tap(p, ".tabbar [data-view=journal]"), (p) => tap(p, "#pageClose")],
  ["Bible study", (p) => tap(p, ".tabbar [data-view=path]"), (p) => tap(p, "#pageClose")],
  ["Sermons", (p) => tap(p, ".tabbar [data-view=sermons]"), (p) => tap(p, "#pageClose")],
];

async function visit(size, viewport, look) {
  const ctx = await browser.newContext({ viewport, serviceWorkers: "block" });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: TEXT } } }));
  await ctx.route("https://www.youtube-nocookie.com/**", (r) =>
    r.fulfill({ contentType: "text/html", body: "<!doctype html><p>playing" }),
  );
  await ctx.addInitScript(
    (s) => localStorage.getItem("bible-study:v1") || localStorage.setItem("bible-study:v1", s),
    JSON.stringify({
      ...base,
      ...(look === "kids" ? { style: "animated", last: { book: "DAN", chapter: 6 } } : { style: "chapel" }),
    }),
  );
  const p = await ctx.newPage();
  p.setDefaultTimeout(8000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("dialog", (d) => d.accept());
  const say = (what, ok, detail) => check(`${size}, ${look}: ${what}`, ok, detail);
  // One thing at a time: what goes wrong with one doesn't stop the rest.
  const part = async (name, run) => {
    if (ONLY && !name.includes(ONLY)) return;
    try {
      await run();
    } catch (e) {
      say(`${name}: ran`, false, e.message.split("\n")[0]);
      await p.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));
    }
  };
  // Verse 18 on the Read page, and where it is now.
  const toVerse = async () => {
    await p.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));
    if ((await p.evaluate(() => document.body.dataset.view)) !== "read")
      await tap(p, ".tabbar [data-view=read]");
    await settle(p, 300);
    await p.evaluate(() => {
      const v = document.querySelectorAll("#reader .v")[17];
      window.scrollBy(0, v.getBoundingClientRect().top - innerHeight * 0.45);
    });
    await settle(p, 300);
  };
  const place = () =>
    p.evaluate(() => {
      const v = document.querySelectorAll("#reader .v")[17];
      return {
        view: document.body.dataset.view,
        at: Math.round(v?.getBoundingClientRect().top ?? -1),
        open: document.querySelectorAll("dialog[open]").length,
      };
    });
  await p.goto(site.url, { timeout: 30000 });
  await p.waitForSelector(".tabbar [data-view=read]");
  await settle(p, 900);

  for (const [name, open, shut = closeX, only] of FROM_READ) {
    if (only && only !== look) continue;
    await part(name, async () => {
      await toVerse();
      const was = await place();
      await open(p);
      await settle(p);
      await shut(p);
      await settle(p);
      const is = await place();
      say(
        `${name}: closing goes back to the same verse`,
        is.view === "read" && !is.open && Math.abs(is.at - was.at) < 4,
        JSON.stringify([was, is]),
      );
    });
  }

  // A page of Reference & Resources, scrolled down: a video opens and closes, and the page is still there.
  const panel = () =>
    p.evaluate(() => {
      const el = document.querySelector("#studyNotes");
      const box = el.closest(".ref-drawer") || el;
      return { page: el.dataset.at, y: Math.round(box.scrollTop), shown: Boolean(el.offsetParent) };
    });
  for (const [page, name] of [
    ["watch", "a video"],
    ["songs", "a song"],
  ])
    await part(name, async () => {
      await toVerse();
      const was = await place();
      await openResources(p);
      if (await p.$("#studyNotes .ref-all")) await tap(p, "#studyNotes .ref-all");
      await tap(p, `#studyNotes .ref-tile[data-tab=${page}]`);
      await settle(p, 900);
      await p.evaluate(() =>
        document.querySelectorAll("#studyNotes details").forEach((d, i) => i < 6 && (d.open = true)),
      );
      const link = p.locator("#studyNotes [data-video] >> visible=true").last();
      await link.scrollIntoViewIfNeeded();
      const before = await panel();
      await link.click();
      await settle(p, 600);
      say(`${name}: plays inside the app`, await p.isVisible("#sermonPlayer iframe"));
      const x = await p.locator("#sermonPlayer [data-do=close]").boundingBox();
      say(
        `${name}: its ✕ is big enough and on the screen`,
        x && x.width >= 44 && x.height >= 44 && x.y > -1,
        JSON.stringify(x),
      );
      await tap(p, "#sermonPlayer [data-do=close]");
      await settle(p);
      const after = await panel();
      say(
        `${name}: closing it goes back to the list it came from`,
        after.shown && after.page === page && Math.abs(after.y - before.y) < 4,
        JSON.stringify([before, after]),
      );
      if (size === "computer") return; // there it stays beside the words
      if (await p.isVisible("#refClose")) await tap(p, "#refClose");
      await settle(p);
      const is = await place();
      say(`${name}: and then the same verse`, Math.abs(is.at - was.at) < 4, JSON.stringify([was, is]));
    });

  // Notes, and Settings: opening one from far down the list, and closing it.
  if (look === "full") {
    await part("a note", async () => {
      await tap(p, ".tabbar [data-view=notes]");
      await settle(p);
      await p.evaluate(() => window.scrollTo(0, 700));
      const y = await p.evaluate(() => scrollY);
      await tap(p, "#view-notes [data-written]");
      await settle(p);
      const row = p.locator(inWindow("[data-wr], .wr-row, .wr-item")).nth(20);
      await row.scrollIntoViewIfNeeded();
      const list = await p.$eval("dialog[open]", (d) => d.scrollTop);
      await row
        .locator("button")
        .first()
        .click()
        .catch(() => row.click());
      await settle(p);
      if (await p.locator(inWindow(".wr-back")).count()) {
        await tap(p, inWindow(".wr-back"));
        await settle(p);
        const back = await p.$eval("dialog[open]", (d) => d.scrollTop);
        say(
          "a note: Back goes to the same place in the list",
          Math.abs(back - list) < 4,
          `${list} then ${back}`,
        );
      } else say("a note: opens with a Back button", false);
      await closeX(p);
      await settle(p);
      const now = await p.evaluate(() => scrollY);
      say("everything I've written: closes to the same spot", Math.abs(now - y) < 4, `${y} then ${now}`);
    });
    await part("a passage from a list", async () => {
      await toVerse();
      const was = await place();
      await tap(p, "[data-sheet=xref]");
      await settle(p, 800);
      const down = () => p.$eval(".study-sheet .ss-body", (b) => Math.round(b.scrollTop));
      await p.evaluate(() =>
        document.querySelectorAll(".study-sheet details").forEach((d) => (d.open = true)),
      );
      const link = p.locator(".study-sheet .xref, .study-sheet [data-xs]").nth(14);
      await link.scrollIntoViewIfNeeded();
      const list = await down();
      await link.click();
      await settle(p);
      await tap(p, "[data-ss-back]");
      await settle(p);
      say(
        "a passage from a list: Back goes to the same place in the list",
        Math.abs((await down()) - list) < 4 && list > 0,
        `${list} then ${await down()}`,
      );
      await closeX(p);
      await settle(p);
      const is = await place();
      say(
        "a passage from a list: and then the same verse",
        Math.abs(is.at - was.at) < 4,
        JSON.stringify([was, is]),
      );
    });
    // A chapter picked on another page: one tap goes back to that page, just as it was.
    const page = () =>
      p.evaluate(() => {
        const view = document.querySelector(".view:not([hidden])");
        return {
          view: view.id,
          title: document.querySelector("#topTitle").textContent,
          y: Math.round(scrollY),
          tab: view.querySelector(".segments [aria-selected=true]")?.dataset.seg,
          open: [...view.querySelectorAll("details[open]")].map(
            (d) => d.querySelector("summary strong, summary span, summary h2")?.textContent,
          ),
        };
      });
    const picked = async (name, link, words) => {
      const list = p.locator(link).last();
      await list.scrollIntoViewIfNeeded();
      await settle(p, 200);
      const was = await page();
      await list.evaluate((b) => b.click());
      await settle(p, 900);
      const chapter = await p.textContent("#refLabel");
      const back = p.locator("#wayBack");
      say(
        `${name}: opens the Bible, with a way back`,
        (await page()).view === "view-read" && (await back.isVisible()),
      );
      say(
        `${name}: it says where it goes`,
        (await back.textContent()).trim() === `‹ ${words}`,
        await back.textContent(),
      );
      const at = await back.boundingBox();
      say(
        `${name}: it's big enough and on the screen`,
        at.height >= 40 && at.width >= 44 && at.x >= 0 && at.y >= 0 && at.x + at.width <= viewport.width,
        JSON.stringify(at),
      );
      await p.evaluate(() => window.scrollTo(0, 900));
      await settle(p);
      say(
        `${name}: it's still in reach further down`,
        await back.evaluate((b) => {
          const r = b.getBoundingClientRect();
          return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest("#wayBack") === b;
        }),
      );
      await back.click();
      await settle(p, 700);
      const is = await page();
      say(
        `${name}: goes back to the same spot`,
        JSON.stringify(is) === JSON.stringify(was),
        JSON.stringify([was, is]),
      );
      return { was, chapter };
    };
    await part("picked in My history", async () => {
      await toVerse();
      const started = await place();
      const chapter = await p.textContent("#refLabel");
      await tap(p, ".tabbar [data-view=path]");
      if (await p.locator("#myPath").count()) await tap(p, "#myPath > summary");
      await tap(p, "#toMyBible");
      await settle(p);
      await p.evaluate(() =>
        document
          .querySelectorAll("#view-books [data-book]")
          .forEach((d) => (d.open = ["PSA", "ACT"].includes(d.dataset.book))),
      );
      await settle(p);
      await picked("My history", '#view-books [data-book=ACT] [data-ch="2"]', "My history");
      await tap(p, "#view-books [data-seg=history]");
      await settle(p);
      await picked("My history's history", `#historyList [data-key="ACT.2"]`, "My history");
      // Marked as read on the way: the page is drawn again, and still at the same spot
      await tap(p, "#view-books [data-seg=progress]");
      await settle(p);
      const link = p.locator('#view-books [data-book=PSA] [data-ch="23"]');
      if (!(await p.$eval("#view-books [data-book=PSA]", (d) => d.open)))
        await p.$eval("#view-books [data-book=PSA]", (d) => (d.open = true));
      await settle(p);
      await link.scrollIntoViewIfNeeded();
      await settle(p, 200);
      const was = await page();
      await link.evaluate((b) => b.click());
      await settle(p, 700);
      await tap(p, "#markRead, #doneBtn, .mark-read:not(#pathDone)");
      await settle(p, 700);
      await tap(p, "#wayBack");
      await settle(p, 700);
      const is = await page();
      say(
        "My history, after finishing the chapter: goes back to the same spot",
        Math.abs(is.y - was.y) < 60 && is.open.join() === was.open.join(),
        JSON.stringify([was, is]),
      );
      // And on back, through Bible study, to the chapter they were reading first
      await tap(p, "#pageClose");
      await settle(p);
      say("My history: ✕ goes back to Bible study", (await page()).view === "view-path");
      await tap(p, "#pageClose");
      await settle(p, 900);
      const now = await place();
      say(
        "Bible study: ✕ goes back to the first chapter, at the same verse",
        (await p.textContent("#refLabel")) === chapter && Math.abs(now.at - started.at) < 90,
        JSON.stringify([started, now, chapter, await p.textContent("#refLabel")]),
      );
      say("and there's nothing left to go back to", !(await p.isVisible("#wayBack")));
    });
    await part("picked in Bible study", async () => {
      await p.evaluate(() => document.querySelector(".tabbar [data-view=path]").click());
      await settle(p);
      if (await p.locator("#pathView [data-start]").count()) await tap(p, "#pathView [data-start]");
      await settle(p);
      if ((await page()).view !== "view-path") await tap(p, ".tabbar [data-view=path]");
      await settle(p);
      await tap(p, "#myPath > summary");
      await tap(p, "#stageList .stage:nth-of-type(3) > summary");
      await settle(p, 600);
      await p.evaluate(
        () => (document.querySelectorAll("#stageList .stage")[2].querySelector(".reading").open = true),
      );
      await settle(p);
      await picked(
        "Bible study",
        "#stageList .stage:nth-of-type(3) .reading[open] [data-b]",
        "My study path",
      );
      await picked(
        "Bible study, a second time",
        "#stageList .stage:nth-of-type(3) .reading[open] [data-b]",
        "My study path",
      );
      const row = p.locator("#stageList .stage:nth-of-type(3) .sd-row").first();
      await row.waitFor({ state: "attached" });
      await row.evaluate((d) => {
        const more = d.closest(".sd-more");
        if (more) more.open = true;
        d.open = true;
      });
      await settle(p, 600);
      if (await p.locator(".sd-read").count()) await picked("a devotional", ".sd-read", "My study path");
      // The Read button goes to the Bible itself
      await tap(p, ".tabbar [data-view=read]");
      await settle(p);
      say("the Read button has nothing to go back to", !(await p.isVisible("#wayBack")));
    });
    await part("picked in My Notes", async () => {
      await tap(p, ".tabbar [data-view=notes]");
      await settle(p);
      await p.evaluate(() => window.scrollTo(0, 300));
      await settle(p);
      if (!(await p.locator("#view-notes [data-peek]").count())) {
        await tap(p, "#view-notes [data-written]");
        await settle(p);
        await p.locator(inWindow("[data-wr], .wr-row, .wr-item")).nth(3).locator("button").first().click();
        await settle(p);
      }
      await p.locator("[data-peek] >> visible=true").first().click();
      await settle(p, 700);
      const y = await p.evaluate(() => scrollY);
      await tap(p, "[data-peek-go]");
      await settle(p, 900);
      say(
        "a passage in a note: has a way back",
        (await p.textContent("#wayBack")).trim() === "‹ My Notes" && (await p.isVisible("#wayBack")),
      );
      await tap(p, "#wayBack");
      await settle(p, 700);
      const now = await p.evaluate(() => scrollY);
      say(
        "a passage in a note: goes back to the same spot",
        (await page()).view === "view-notes" && Math.abs(now - y) < 4,
        `${y} then ${now}`,
      );
    });
    await part("picked in the Journal", async () => {
      await tap(p, ".tabbar [data-view=journal]");
      await settle(p);
      const link = p
        .locator("#journalList [data-key], #view-books [data-seg-panel=journal] [data-key]")
        .first();
      await link.scrollIntoViewIfNeeded();
      await settle(p);
      const y = await p.evaluate(() => scrollY);
      await link.evaluate((b) => b.click());
      await settle(p, 900);
      say(
        "a chapter in the Journal: has a way back",
        (await p.textContent("#wayBack")).trim() === "‹ Journal" && (await p.isVisible("#wayBack")),
      );
      await tap(p, "#wayBack");
      await settle(p, 700);
      const now = await page();
      say(
        "a chapter in the Journal: goes back to the same spot",
        now.title === "Journal" && Math.abs(now.y - y) < 4,
        `${y} then ${JSON.stringify(now)}`,
      );
    });
    await part("picked while reading", async () => {
      await toVerse();
      const was = await place(),
        first = await p.textContent("#refLabel");
      await tap(p, "[data-sheet=xref]");
      await settle(p, 800);
      await p.evaluate(() =>
        document.querySelectorAll(".study-sheet details").forEach((d) => (d.open = true)),
      );
      await tap(p, ".study-sheet .xref, .study-sheet [data-xs]");
      await settle(p, 700);
      await tap(p, "[data-ss-tab]");
      await settle(p, 900);
      const before = p.locator("#passTabs .pt:not(.is-on) .pt-go", { hasText: first }).first();
      const r = await before.boundingBox();
      say(
        "a cross-reference: the chapter they left is one tap away, on the screen",
        r && r.x >= 0 && r.x + r.width / 2 < viewport.width,
        JSON.stringify(r),
      );
      await before.click();
      await settle(p, 900);
      const is = await place();
      say(
        "a cross-reference: and it opens at the same verse",
        (await p.textContent("#refLabel")) === first && Math.abs(is.at - was.at) < viewport.height / 3,
        JSON.stringify([was, is]),
      );
    });
    await part("picked in Settings", async () => {
      await tap(p, "#gearBtn");
      await settle(p);
      await p.fill("#setFind, .set-find input, #view-settings input[type=search]", "songs");
      await settle(p);
      await p
        .locator("#view-settings [data-place], #view-settings .sf-place, .set-found button")
        .first()
        .click();
      await settle(p, 900);
      if (await p.isVisible("#refClose")) await tap(p, "#refClose");
      await settle(p);
      say(
        "a place found in Settings: has a way back",
        (await p.textContent("#wayBack")).includes("Settings") && (await p.isVisible("#wayBack")),
      );
      await tap(p, "#wayBack");
      await settle(p);
      say("a place found in Settings: goes back there", (await page()).view === "view-settings");
      await tap(p, "#pageClose");
      await settle(p);
    });
    await part("the tour from Settings", async () => {
      await tap(p, "#gearBtn");
      await tap(p, '[data-group="sg-help"] > summary');
      await tap(p, "#view-settings [data-tour]");
      await settle(p);
      await tap(p, "#tourNext");
      await tap(p, "#tourSkip");
      await settle(p);
      say(
        "the tour from Settings: goes back to Help",
        await p.evaluate(
          () =>
            document.body.dataset.view === "settings" &&
            document.querySelector('[data-group="sg-help"]').open,
        ),
      );
      await tap(p, '[data-group="sg-help"] .set-x');
      await tap(p, "#pageClose");
      await settle(p);
      say("the tour from Settings: ✕ still leaves Settings", (await place()).view !== "settings");
    });
    await part("a video tour", async () => {
      await tap(p, "#gearBtn");
      await tap(p, '[data-group="sg-help"] > summary');
      await tap(p, ".tour-card-settings:not([open]) > summary").catch(() => {});
      await settle(p);
      const spot = () => p.$eval("[data-film=kids]", (b) => Math.round(b.getBoundingClientRect().y));
      await p.locator("[data-film=kids]").scrollIntoViewIfNeeded();
      const was = await spot();
      await p.locator("[data-film=kids]").click();
      await settle(p);
      say("a video tour: opens", await p.isVisible(".film-sheet video"));
      await p.click("[data-film-other]");
      const now = await p.$eval(".film-sheet video", (v) => v.getAttribute("src"));
      say("a video tour: the other one is one tap away", now === "videos/main.mp4");
      await closeX(p);
      await settle(p);
      say("a video tour: closing it stops the video", !(await p.$(".film-sheet video")));
      say("a video tour: and goes back to the same spot", Math.abs((await spot()) - was) < 4);
      await tap(p, '[data-group="sg-help"] .set-x');
      await settle(p);
    });
    await part("a page of Settings", async () => {
      await tap(p, "#gearBtn");
      await settle(p);
      await p.evaluate(() => window.scrollTo(0, 1e5));
      await settle(p, 150);
      const y = await p.evaluate(() => scrollY);
      await tap(p, '[data-group="sg-about"] > summary');
      await settle(p);
      await tap(p, '[data-group="sg-about"] .set-x');
      await settle(p);
      const now = await p.evaluate(() => scrollY);
      say("a page of Settings: ✕ goes back to the same spot", Math.abs(now - y) < 4, `${y} then ${now}`);
    });
    await part("Setting the stage from Resources", async () => {
      await toVerse();
      await openResources(p);
      if (await p.$("#studyNotes .ref-all")) await tap(p, "#studyNotes .ref-all");
      const down = await p.evaluate(() => {
        const el = document.querySelector("#studyNotes");
        const box = el.closest(".ref-drawer") || el;
        box.scrollTop = 220;
        return box.scrollTop;
      });
      await tap(p, "#studyNotes .ref-tile[data-tab=people], #studyNotes .ref-tile:last-of-type");
      await settle(p);
      await tap(p, "#studyNotes .ref-all");
      await settle(p);
      const now = await panel();
      say(
        "All resources goes back to the same place in the list",
        Math.abs(now.y - down) < 4,
        `${down} then ${now.y}`,
      );
    });
  } else
    await part("a story book", async () => {
      await toVerse();
      const was = await place();
      await p.locator("[data-stories] >> visible=true").first().click();
      await settle(p);
      await p.locator(".story-list .sl-book summary").nth(12).click();
      const row = p.locator(".story-list .sl-story >> visible=true").first();
      await row.scrollIntoViewIfNeeded();
      const list = await p.$eval(".story-list", (d) => d.scrollTop);
      await row.click();
      await settle(p, 700);
      say("a story book: opens", await p.isVisible(".story-book[open]"));
      await closeX(p, ".story-book[open]");
      await settle(p);
      const back = await p.evaluate(() => {
        const d = document.querySelector(".story-list[open]");
        return d ? d.scrollTop : -1;
      });
      say(
        "a story book: closing it goes back to the same place in the library",
        Math.abs(back - list) < 4,
        `${list} then ${back}`,
      );
      if (back >= 0) await closeX(p);
      await settle(p);
      const is = await place();
      say(
        "a story book: and then the same verse",
        !is.open && Math.abs(is.at - was.at) < 4,
        JSON.stringify([was, is]),
      );
    });
  await part("the Find box", async () => {
    const look4 = async (words, name) => {
      await tap(p, "#gearBtn");
      await p.fill("#setFind", words);
      await p.locator("#setFound button", { hasText: name }).first().click();
      await settle(p, 700);
    };
    await look4("songs", "Songs");
    say(
      "the Find box: songs opens the songs beside the Bible",
      (await panel()).page === "songs" && (await panel()).shown && (await place()).view === "read",
    );
    if (await p.isVisible(".ref-drawer #refClose")) await tap(p, "#refClose");
    await look4("trivia", "Games");
    say("the Find box: trivia opens the games", await p.isVisible("dialog.quest[open]"));
    await closeX(p);
    await settle(p);
    say("the Find box: and closing them comes back to Settings", (await place()).view === "settings");
    await p.fill("#setFind", "stories");
    say(
      "the Find box: story books are only in the For kids look",
      (await p.locator("#setFound button", { hasText: "Story books" }).count()) === (look === "kids" ? 1 : 0),
    );
    await p.fill("#setFind", "");
  });
  say("no page errors", !errors.length, errors.join("; "));
  await ctx.close();
}

let stopped = null;
try {
  // Three pages at once, so a busy machine keeps up.
  for (const look of ["full", "kids"]) await Promise.all(SIZES.map(([size, v]) => visit(size, v, look)));
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
