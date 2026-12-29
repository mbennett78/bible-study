// The Lessons page and Present: a lesson is made from headings, passages, words, and copies of
// notes and videos, and never changes the originals; only the reference of a passage is saved; presenting shows the verses, opens a chapter in a split screen and
// keeps the place; and the toolbar shows the buttons someone chose.
// Run: node tests/e2e/teaching.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const verse = "Words of the passage. ";
const CHAPTER = Array.from(
  { length: 40 },
  (_, i) => `<p><span class="v" data-number="${i + 1}">${i + 1}</span>V${i + 1}. ${verse.repeat(6)}</p>`,
).join("");
const saved = {
  apiBibleKey: "k",
  nasbBibleId: "x",
  setup: { done: true },
  buddyMet: true,
  tourSeen: true,
  wordTipSeen: true,
  merryChristmas: true,
  lookPicked: true,
  newsOff: true,
  last: { book: "JHN", chapter: 3 },
  entries: {
    old: {
      kind: "note",
      title: "Sheep in Bible times",
      text: "They slept across the gate.\n[▭ Box 1]",
      pics: [{ t: "box", n: 1, tone: "key", text: "Key words" }],
      quotes: [{ ref: "PSA.23.1", text: "The LORD is my shepherd", note: "David wrote this" }],
      created: "2026-11-10T12:00:00Z",
    },
  },
};

try {
  for (const [size, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["iPad", { width: 1180, height: 820 }],
  ]) {
    const ctx = await browser.newContext({ viewport });
    let online = true;
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/i, (r) =>
      online
        ? r.fulfill({
            json: {
              data: /chapters/.test(r.request().url())
                ? { content: CHAPTER, copyright: "The publisher" }
                : [],
              meta: {},
            },
          })
        : r.abort(),
    );
    await ctx.addInitScript((s) => {
      if (window !== window.top) return; // not inside a video
      if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", JSON.stringify(s));
    }, saved);
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(site.url);
    await page.waitForTimeout(900);
    const say = (words) => `${size}: ${words}`;
    const tap = (sel) =>
      page
        .locator(sel)
        .first()
        .evaluate((b) => b.click());
    const entries = () =>
      page.evaluate(() =>
        Object.values(JSON.parse(localStorage.getItem("bible-study:v1")).entries).filter(
          (e) => e.kind === "lesson" && !e.deleted,
        ),
      );
    const note = () =>
      page.evaluate(() => {
        const { kind, title, text, pics, quotes } = JSON.parse(localStorage.getItem("bible-study:v1")).entries
          .old;
        return JSON.stringify({ kind, title, text, pics, quotes });
      });
    const shown = (sel) => page.locator(sel).first().isVisible();

    // The toolbar: Create lessons starts off, and is one switch away.
    check(say("Create lessons starts off"), !(await shown(".tabbar [data-view=teaching]")));
    await tap("#gearBtn");
    await tap('[data-toolbar="teaching"]');
    await tap('[data-toolbar="sermons"]');
    check(
      say("a switch adds one button and takes another away"),
      (await shown(".tabbar [data-view=teaching]")) && !(await shown(".tabbar [data-view=sermons]")),
    );
    check(
      say("Home and Read have no switch"),
      (await page.locator("[data-toolbar=home], [data-toolbar=read]").count()) === 0,
    );

    // Making a lesson
    await tap(".tabbar [data-view=teaching]");
    await tap("[data-new-lesson]");
    check(say("an empty lesson isn't saved"), (await entries()).length === 0);
    await page.fill("#lessonTitle", "The Good Shepherd");
    await tap('[data-add-part="heading"]');
    await page.keyboard.type("Opening");
    await tap('[data-add-part="passage"]');
    await page.keyboard.type("jn 10:11-13");
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => /V13\./.test(document.querySelector(".ls-words")?.textContent));
    check(
      say("a passage's name is tidied"),
      (await page.inputValue("[data-passage-box]")) === "John 10:11-13",
    );
    await tap('[data-add-part="words"]');
    await page.keyboard.type("He knows us. See Romans 8:28.");
    await page.waitForTimeout(600);
    let [e] = await entries();
    check(
      say("saved as plain text, with only the reference"),
      e.text === "## Opening\n\nJohn 10:11-13\n\nHe knows us. See Romans 8:28." &&
        !JSON.stringify(e).includes("Words of"),
      e.text,
    );
    await tap('[data-up="2"]');
    await page.waitForTimeout(500);
    [e] = await entries();
    check(say("▲ moves a part"), /He knows[^]*John 10/.test(e.text), e.text);
    await tap('[data-out="0"]');
    check(say("✕ takes a part out"), (await page.locator(".ls-part").count()) === 2);
    await tap(".ls-undo button");
    check(say("and Undo puts it back"), (await page.inputValue("[data-heading-box]")) === "Opening");
    const noteBefore = await note();
    await tap("[data-add-content]");
    await page.waitForSelector(".add-sheet [data-item]");
    await tap(".add-sheet [data-item]");
    await page.waitForTimeout(600);
    [e] = await entries();
    check(
      say("a note is copied in, with its verse and its picture"),
      /## Sheep in Bible times\n\nPsalm 23:1\n\nDavid wrote this[^]*\[▭ Box 1\]/.test(e.text) &&
        e.pics.length === 1,
      e.text,
    );
    check(say("the note itself is untouched"), (await note()) === noteBefore);

    // Everything else there is for the lesson's chapter
    for (const [shelf, wanted] of [
      ["devotional", /\*\*[^*]+\?\*\*/],
      ["study", /\*From: [^*]+\*/],
      ["videos", /\[▶ [^\]]+\]\(https:\/\/www\.youtube\.com\/watch\?v=/],
      ["songs", /\[▶ [^\]]+\]\([^)]+\)\s*$/],
    ]) {
      const before = (await entries())[0].text;
      await tap(`[data-shelf=${shelf}]`);
      await page.waitForFunction(
        (id) =>
          document.querySelector(`[data-shelf=${id}]`).getAttribute("aria-pressed") === "true" &&
          !document.querySelector(".add-sheet .is-added") &&
          document.querySelector(".add-sheet [data-item]"),
        shelf,
      );
      await tap(".add-sheet [data-item]");
      await page.waitForTimeout(600);
      const added = (await entries())[0].text.slice(before.length);
      check(say(`${shelf}: a copy is added`), wanted.test(added), added.slice(0, 300));
    }
    [e] = await entries();
    await tap(".add-sheet .ws-close");
    await tap("[data-all-lessons]");
    check(say("it's in the list"), /The Good Shepherd/.test(await page.textContent("#lessonList")));
    await tap("[data-lesson]");
    await page.waitForTimeout(200);
    check(say("opening it changes nothing"), (await entries())[0].text === e.text);

    // Lessons stay out of someone's own notes, and a note can be sent to one from there.
    await tap(".tabbar [data-view=notes]");
    check(
      say("a lesson isn't among the notes"),
      !/The Good Shepherd/.test(await page.textContent("#view-notes")),
    );
    await tap('[data-add-lesson="note:old"]');
    check(
      say("Add to a lesson offers this one"),
      /The Good Shepherd/.test(await page.textContent(".add-sheet")),
    );
    await tap('.add-sheet [data-to=""]');
    check(
      say("or a new one, leaving the note as it was"),
      (await entries()).length === 2 && (await note()) === noteBefore,
    );
    await tap("[data-open-lesson]");
    await page.waitForTimeout(200);
    check(say("which opens right there"), (await page.locator(".ls-part").count()) > 2);
    await tap("[data-all-lessons]");
    await page.locator("[data-lesson]", { hasText: "The Good Shepherd" }).evaluate((b) => b.click());

    // Presenting it
    await tap(".ls-top [data-present]");
    await page.waitForFunction(() =>
      /V13\./.test(document.querySelector(".teach-sheet .ls-words")?.textContent),
    );
    for (let i = 0; i < 4; i += 1) await tap('[data-size="1"]');
    await page.waitForTimeout(800); // every passage is ready
    online = false;
    // The words at the top of the notes, to see that the place is kept
    const atTop = () =>
      page.evaluate(() => {
        const stage = document.querySelector(".tc-stage"),
          top = stage.getBoundingClientRect().top;
        const p = [...stage.querySelectorAll("p, h4")].find(
          (x) => x.getBoundingClientRect().bottom > top + 2,
        );
        return p.textContent.slice(0, 30);
      });
    await page.$eval(".tc-stage", (s) => (s.scrollTop = 260));
    await page.waitForTimeout(400);
    const spot = await atTop();
    await tap('.tc-stage [data-peek^="JHN.10"]');
    await page.waitForTimeout(300);
    check(
      say("a passage opens at its verse, with the notes still showing, even with no internet"),
      (await shown(".tc-open")) &&
        (await shown(".tc-stage")) &&
        (await page.evaluate(() => {
          const box = document.querySelector(".tc-passage").getBoundingClientRect(),
            v = document.querySelector(".tc-passage .tc-wanted");
          return v.dataset.number === "11" && Math.abs(v.getBoundingClientRect().top - box.top) < 40;
        })),
    );
    check(
      say("the notes keep their place beside it"),
      (await atTop()) === spot,
      `${spot} / ${await atTop()}`,
    );
    await page.reload();
    await page.waitForTimeout(1500);
    check(say("after a restart, the class is still open"), await shown(".tc-open"));
    await tap(".tc-shut");
    await page.waitForTimeout(200);
    check(say("closing the passage is back on the same line"), (await atTop()) === spot, await atTop());
    await tap(".tc-video");
    check(
      say("a video plays beside the lesson"),
      /youtube/.test(await page.getAttribute(".tc-passage iframe", "src")) && (await shown(".tc-stage")),
    );
    await tap(".tc-shut");
    check(say("and stops when it's closed"), (await page.locator(".tc-passage iframe").count()) === 0);
    await tap("[data-look-up]");
    await page.fill(".tc-find input", "ps 23:4");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(300);
    check(say("another passage can be looked up"), /Psalm 23/.test(await page.textContent(".tc-bar h3")));
    await tap(".teach-sheet [data-edit]");
    await page.waitForTimeout(200);
    check(say("Edit goes to the lesson"), !(await shown(".teach-sheet")) && (await shown("#lessonTitle")));
    await page.reload();
    await page.waitForTimeout(900);
    check(say("once closed, it doesn't open again by itself"), !(await shown(".teach-sheet")));

    // Locked notes stay locked
    await page.evaluate(async () => {
      const { saveJournalCode, lockNow } = await import("./js/screens/journal-lock.js");
      const { store } = await import("./js/core/store.js");
      await saveJournalCode("1234");
      store.set("lockNotes", true);
      lockNow();
    });
    await tap(".tabbar [data-view=teaching]");
    check(
      say("locked notes ask for the passcode"),
      !/Good Shepherd/.test(await page.textContent("#teachingPage")),
    );
    check(say("no errors"), errors.length === 0, errors.join(" | "));
    await ctx.close();
  }
} finally {
  await browser.close();
  site.close?.();
}
finish();
