// The questions that come after a group of chapters on a study path: nothing but Quick check in between, the
// group's study at its end, and everything someone had already read, answered or finished still in its place.
// Run: node tests/e2e/groups.mjs
import { WELCOMED, chromium, clickClear, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
const DAY = "2026-12-20T00:00:00Z";
const SAVED = {
  apiBibleKey: "k",
  nasbBibleId: "x",
  setup: { done: true },
  welcomedBack: true,
  studyWelcomed: WELCOMED,
  buddyMet: true,
  wordTipSeen: true,
  style: "masculine",
  lookPicked: true,
};

async function open(viewport, more) {
  const ctx = await browser.newContext({ viewport, hasTouch: true });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({ json: { data: { content: '<p><span class="v" data-number="1">1</span>Words.</p>' } } }),
  );
  await ctx.addInitScript(
    (s) =>
      localStorage.getItem("bible-study:v1") || localStorage.setItem("bible-study:v1", JSON.stringify(s)),
    { ...SAVED, ...more },
  );
  const page = await ctx.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(700);
  page.go = async (book, chapter) => {
    await page.evaluate(
      async ([b, c]) => (await import("/js/screens/open-passages.js")).goPassage(b, c),
      [book, chapter],
    );
    await page.waitForTimeout(700);
  };
  page.view = async (v) => {
    await page.evaluate((x) => document.querySelector(`.tabbar [data-view=${x}]`).click(), v);
    await page.waitForTimeout(500);
  };
  page.entries = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).entries || {});
  page.write = async (n, words) => {
    const q = page.locator("#devotionInner .dv-q").nth(n);
    await clickClear(q.locator("[data-dv-write]"));
    await q.locator("textarea").fill(words);
    await page.waitForTimeout(700);
  };
  return page;
}
const on = (path, last, more = {}) => ({
  activePath: path,
  pathStarted: { [path]: DAY },
  last: { book: last[0], chapter: last[1] },
  ...more,
});

try {
  for (const [label, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["small phone", { width: 320, height: 640 }],
    ["iPad sideways", { width: 1133, height: 744 }],
  ]) {
    const says = (what, ok, detail) => check(`${label}: ${what}`, ok, detail);
    const page = await open(viewport, on("themes", ["GEN", 2]));
    await page.view("read");
    says(
      "in the middle of a group: Quick check, and a line saying when the questions come",
      (await page.isVisible("#triviaBox")) &&
        !(await page.isVisible("#devotionBox")) &&
        /Comes after chapter 4\./.test(await page.textContent("#groupLine")),
    );
    await page.go("GEN", 4);
    says(
      "after its last chapter the card has the group's questions",
      !(await page.isVisible("#groupLine")) &&
        /^6 questions\. It connects/.test(await page.textContent("#devotionHint")),
    );
    await page.click('[data-readmode="plain"]');
    await page.waitForTimeout(500);
    says(
      "Bible only keeps the study's questions, and puts the other study helps away",
      (await page.isVisible("#triviaBox")) &&
        (await page.isVisible("#devotionBox")) &&
        !(await page.isVisible("#journalBox")),
    );
    await page.click('[data-readmode="study"]');
    await page.waitForTimeout(500);
    await page.click("#devotionBox > summary");
    says(
      "its heading stays on top and doesn't cover the first line",
      await page.evaluate(() => {
        const head = document.querySelector("#devotionBox > summary"),
          first = document.querySelector("#devotionInner > *");
        return head.getBoundingClientRect().bottom <= first.getBoundingClientRect().top + 1;
      }),
    );
    says(
      "the written study is first, and four more are folded away",
      (await page.locator("#devotionInner .dv-focus .dv-voice").count()) === 1 &&
        (await page.locator(".dg-picked .dv-q").count()) === 4 &&
        !(await page.isVisible(".dg-picked .dv-q")),
    );
    await page.write(0, "an answer in the study");
    const [entry] = Object.values(await page.entries()).filter((e) => e.text);
    says(
      "an answer is kept with the study, as before",
      entry.part === "part:new-creation" &&
        (await page.getAttribute("#devotionBox", "data-status")) === "started",
    );
    await page.go("ISA", 5);
    says(
      "a group without a study asks about its chapters",
      /^\d questions/.test(await page.textContent("#devotionHint")) &&
        !(await page.evaluate(() => document.querySelector("#devotionBox").open)),
    );
    await page.click("#devotionBox > summary");
    await page.write(0, "an answer on chapter 1");
    says(
      "that answer is filed under its own chapter",
      Object.values(await page.entries()).some(
        (e) => e.text === "an answer on chapter 1" && e.ref === "ISA.1" && e.study === "themes",
      ),
    );
    await clickClear(page.locator("#devotionInner .dv-finish"));
    says(
      "checking it off turns it green",
      (await page.getAttribute("#devotionBox", "data-status")) === "done" &&
        /Completed ✓/.test(await page.textContent("#devotionHint")),
    );
    await clickClear(page.locator("#devotionInner .dv-finish"));
    says(
      "and tapping again takes that back",
      (await page.getAttribute("#devotionBox", "data-status")) === "started",
    );
    await clickClear(page.locator("#devotionInner .dv-finish"));
    await page.go("ISA", 1);
    says("a chapter with an answer keeps its own card", await page.isVisible("#devotionBox"));
    says(
      "nothing slides sideways",
      (await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0,
    );

    // Starting over: every answer goes with the saved study, and the groups are blank again.
    await page.view("path");
    await page.click("#myPath > summary");
    says(
      "My answers in this study has both",
      (await page.textContent("#myAnswers .count")) === "2",
      await page.textContent("#myAnswers .count"),
    );
    await page.evaluate(() => document.querySelector("#walkAgain").click());
    await page.click("#walkYes");
    await page.waitForTimeout(800);
    says(
      "starting over saves them all with the study",
      Object.values(await page.entries())
        .filter((e) => e.text || e.done)
        .every((e) => e.walk),
    );
    await page.go("ISA", 5);
    says("and the group starts blank", !(await page.getAttribute("#devotionBox", "data-status")));
    says("no page errors", !page.errors.length, page.errors.join(" | "));
    await page.context().close();
  }

  // Doing two studies at once: each keeps its own place, color, answers and finished groups.
  {
    const page = await open(
      { width: 390, height: 844 },
      on("themes", ["GEN", 9], { pathRead: { themes: { "GEN.1": DAY }, audience: {} } }),
    );
    await page.view("read");
    const firstAsk = () => page.locator("#devotionInner .dv-ask").first().textContent();
    const color = () =>
      page.evaluate(() => getComputedStyle(document.querySelector("#pathBanner")).backgroundColor);
    const asked = await firstAsk(),
      blue = await color();
    const card = await page.evaluate(() => ({
      study: document.querySelector("#devotionBox").dataset.study,
      box: document.querySelector("#checkTitle").textContent,
    }));
    check(
      "the devotional wears its study's color and name",
      card.study === "themes" && /^Bible study: Body, Heart, Mind and SoulCovers Genesis/.test(card.box),
      JSON.stringify(card),
    );
    await page.click("#devotionBox > summary");
    await page.write(0, "from the first study");
    await clickClear(page.locator("#devotionInner .dv-finish"));
    const jump = async (id) => {
      await page.view("path");
      await page.click(`#pathView [data-switch=${id}]`);
      await page.waitForTimeout(500);
    };
    await jump("audience");
    const start = await page.textContent("#continuePath");
    check("another study keeps its own place", /Genesis 1(?!\d)/.test(start), start);
    await page.go("GEN", 9);
    check(
      "it has its own questions, its own color, and isn't finished",
      (await firstAsk()) !== asked &&
        (await color()) !== blue &&
        (await page.getAttribute("#devotionBox", "data-status")) !== "done",
      `${await firstAsk()} / ${await color()}`,
    );
    await jump("themes");
    check("back in the first: the same place", /Genesis 2/.test(await page.textContent("#continuePath")));
    await page.go("GEN", 9);
    check(
      "the same answer, still finished",
      (await page.locator("#devotionInner textarea").first().inputValue()) === "from the first study" &&
        (await page.getAttribute("#devotionBox", "data-status")) === "done",
    );
    await page.context().close();
  }

  // Someone who finished a long group before it was cut in two.
  {
    const mark = { kind: "devotion", created: DAY, updated: DAY, title: "", text: "", study: "themes" };
    const page = await open(
      { width: 390, height: 844 },
      on("themes", ["EXO", 27], {
        entries: { "dv-group-themes-EXO.31-marks": { ...mark, ref: "EXO.31", done: true } },
      }),
    );
    await page.view("read");
    const status = () => page.getAttribute("#devotionBox", "data-status");
    const first = await status();
    await page.go("EXO", 31);
    check(
      "both halves of a group finished before the cut are finished",
      first === "done" && (await status()) === "done",
    );
    await page.go("EXO", 37);
    check("a half that nobody finished is not", (await status()) !== "done");
    await page.context().close();
  }

  // Someone who began before there were groups.
  {
    const mark = { kind: "devotion", created: DAY, updated: DAY, title: "", text: "" };
    const page = await open(
      { width: 390, height: 844 },
      on("themes", ["GEN", 2], {
        pathRead: { themes: { "GEN.1": DAY, "GEN.2": DAY } },
        entries: {
          "dv-GEN.2-marks": { ...mark, ref: "GEN.2", study: "themes", skipped: [], done: true },
          "dv-part:new-creation-marks": {
            ...mark,
            ref: "GEN.1",
            part: "part:new-creation",
            study: "themes",
            skipped: [],
            done: true,
          },
        },
      }),
    );
    await page.view("read");
    check(
      "a chapter finished before still shows as finished",
      (await page.isVisible("#devotionBox")) &&
        (await page.getAttribute("#devotionBox", "data-status")) === "done",
    );
    await page.go("GEN", 4);
    check(
      "and so does the study someone finished on the Bible study page",
      (await page.getAttribute("#devotionBox", "data-status")) === "done",
    );
    await page.view("path");
    check("their place is the same", /Genesis 3/.test(await page.textContent("#continuePath")));
    check(
      "the page says which chapters go together",
      /Genesis 1–4 go together/.test(await page.textContent(".sn-group")),
    );
    await page.context().close();
  }

  // A group without a study of its own ends with an outside voice. It's the first thing opened here, so the group has
  // to wait for the book's questions to load.
  {
    const page = await open({ width: 390, height: 844 }, on("chronological", ["1SA", 31]));
    await page.view("read");
    await page.waitForSelector("#devotionInner .dv-voice", { state: "attached" });
    await page.click("#devotionBox > summary");
    check(
      "a group ends with an outside voice, its link and one thing to try",
      (await page.getAttribute("#devotionInner .dv-voice a", "href")).startsWith("https://") &&
        (await page.isVisible("#devotionInner .dg-try")),
    );
    check(
      "it starts with where we are in the story",
      (await page.textContent("#devotionInner .dg-scene")).includes("Saul"),
    );
    const total = Number(/(\d+) questions/.exec(await page.textContent("#devotionHint"))?.[1]);
    check("the card counts every question", total === (await page.locator("#devotionInner .dv-q").count()));
    const q = page.locator(".dg-asks .dv-q").first();
    await clickClear(q.locator("[data-dv-write]"));
    await q.locator("textarea").fill("like a text left unanswered");
    await page.waitForTimeout(800);
    await page.go("1SA", 28);
    await page.go("1SA", 31);
    check(
      "an answer to an outside voice's question is still there",
      (await page.locator(".dg-asks textarea").first().inputValue()) === "like a text left unanswered",
    );
    check(
      "answering only a question on the article starts the group",
      (await page.getAttribute("#devotionBox", "data-status")) === "started",
    );
    await page.go("1KI", 22);
    await page.click("#devotionBox > summary");
    const story = page.locator("#devotionInner .dg-story");
    check("a story waits folded", (await story.count()) === 1 && !(await story.locator("aside").isVisible()));
    await story.locator("summary").click();
    check(
      "it opens, with its source and something to talk about",
      (await story.locator("a").first().isVisible()) && (await story.locator(".dg-try").isVisible()),
    );
    await page.view("path");
    await page.waitForSelector("#myAnswers:not([hidden])", { state: "attached" });
    check(
      "and it's in the study's answers",
      /like a text left unanswered/.test(await page.textContent("#myAnswers")),
    );
    check("outside voice: no page errors", !page.errors.length, page.errors.join(" | "));
    await page.context().close();
  }

  // No study chosen: every chapter keeps its own devotional.
  {
    const page = await open({ width: 390, height: 844 }, { last: { book: "GEN", chapter: 2 } });
    await page.view("read");
    check(
      "without a study, each chapter has its own devotional",
      (await page.isVisible("#devotionBox")) &&
        !(await page.isVisible("#groupLine")) &&
        !(await page.getAttribute("#devotionBox", "data-study")),
    );
    await page.context().close();
  }

  // The split screen shows the group's questions too, and writing there reaches the card.
  {
    const page = await open(
      { width: 1133, height: 744 },
      on("themes", ["GEN", 4], { readMode: "split", splitShows: "devotional" }),
    );
    await page.view("read");
    await page.evaluate(async () => (await import("/js/screens/read-modes.js")).showBeside("devotional"));
    await page.waitForSelector(".split-pane .dv-focus");
    const q = page.locator(".split-pane .dv-q").first();
    await clickClear(q.locator("[data-dv-write]"));
    await q.locator("textarea").fill("beside the Bible");
    await page.waitForTimeout(800);
    check(
      "split screen: the group's questions, with the words still in the box",
      (await q.locator("textarea").inputValue()) === "beside the Bible",
    );
    check(
      "and the card knows it was started",
      (await page.getAttribute("#devotionBox", "data-status")) === "started",
    );
    check("split screen: no page errors", !page.errors.length, page.errors.join(" | "));
    await page.context().close();
  }
  // Questions that were rewritten: an answer to the old words is still there, with those words above it, and
  // whoever had finished stays finished. The passage to compare opens beside the chapter, and ✕ leads back.
  {
    const idOf = (ref, ask) => {
      let h = 5381;
      for (const c of ask) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
      return `dv-${ref}-${h.toString(36)}`;
    };
    const { PARTS } = await import("../../js/content/part-devotionals.js");
    const was = PARTS["new-creation"].focus.was,
      marsh = "Which question did this chapter ask before it was rewritten?";
    const saved = (ref, ask, more) => [
      idOf(ref, ask),
      {
        kind: "devotion",
        ref: "GEN.4",
        title: ask,
        text: `My words on: ${ask}`,
        created: DAY,
        updated: DAY,
        ...more,
      },
    ];
    const entries = Object.fromEntries([
      ...was.map((ask) => saved("part:new-creation", ask, { part: "part:new-creation", study: "themes" })),
      saved("GEN.4", marsh, { study: "chronological" }),
    ]);
    const shown = (page) =>
      page.$$eval("#devotionInner .dv-q", (all) =>
        all.map((q) => [q.querySelector(".dv-ask").textContent, q.querySelector("textarea")?.value]),
      );
    const page = await open({ width: 390, height: 844 }, on("themes", ["GEN", 4], { entries }));
    await page.view("read");
    check(
      "rewritten: whoever finished the old questions is still finished",
      (await page.getAttribute("#devotionBox", "data-status")) === "done",
    );
    await page.click("#devotionBox > summary");
    const old = await shown(page);
    check(
      "rewritten: every old answer shows under its own question",
      was.every((ask) => old.some(([q, a]) => q === ask && a === `My words on: ${ask}`)),
    );
    await clickClear(page.locator("#devotionInner [data-passages]"));
    await page.waitForTimeout(500);
    check(
      "the two passages to compare show in one window",
      (await page.locator(".pair-sheet .pair section:visible").count()) === 2 &&
        /John 21/.test(await page.textContent(".pair-sheet")),
    );
    await page.click(".pair-sheet [data-split]");
    await page.waitForTimeout(900);
    check(
      "and from there the whole chapter opens in the split screen, beside the same chapter",
      /John 21/.test(await page.textContent(".split-pane")) &&
        (await page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")).last.book)) === "GEN",
    );
    await page.click(".split-pane .ws-close");
    await page.waitForTimeout(900);
    const top = await page.evaluate(
      () => document.querySelector("#devotionInner [data-passages]").getBoundingClientRect().top,
    );
    check("closing it leads back to the question", top > 100 && top < 800, String(top));
    await page.context().close();

    const other = await open({ width: 390, height: 844 }, on("chronological", ["GEN", 4], { entries }));
    await other.view("read");
    await other.click("#devotionBox > summary");
    check(
      "a group without a part keeps its old answers too",
      (await shown(other)).some(([q, a]) => q === marsh && a === `My words on: ${marsh}`),
    );
    while (await other.locator("#devotionInner .dv-focus > .dv-q [data-dv-skip]").count())
      await other.locator("#devotionInner .dv-focus > .dv-q [data-dv-skip]").first().click();
    check(
      "answering or skipping every question finishes it",
      (await other.getAttribute("#devotionBox", "data-status")) === "done",
    );
    check("rewritten: no page errors", ![...page.errors, ...other.errors].length);
    await other.context().close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close?.();
}
finish(stopped);
