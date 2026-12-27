// Locking the notes with the passcode: off until someone turns it on, then hidden everywhere
// notes show (Notes, chapters, the Journal page, Everything I've written, verse dots, printing)
// until the passcode is typed. Set SHOTS=folder to save pictures.
// Run: node tests/e2e/notes-lock.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const at = "2026-11-20T15:00:00.000Z";
const made = (kind, text, more = {}) => ({ kind, text, created: at, updated: at, ...more });
const quotes = [
  { ref: "JHN.3.16", text: "For God so loved the world", ver: "KJV", tag: "comment", note: "" },
];
const seed = {
  ...(process.env.SHOTS ? { style: "chapel", lookPicked: true } : {}),
  setup: { done: true, password: true },
  merryChristmas: true,
  name: "Ruth",
  owner: "ruth",
  last: { book: "JHN", chapter: 3 },
  entries: {
    e1: made("day", "The day we planted the oak."),
    e2: made("note", "Walnut thoughts on being born.", { title: "Purple quilt", ref: "JHN.3", quotes }),
    e3: made("class", "Read Ruth 1 before Sunday.", { title: "Gleaning lesson" }),
    e4: made("church", "The shepherd leaves the ninety-nine.", { title: "Lost sheep" }),
  },
  journal: { "JHN.3": { text: "An older chapter thought.", created: at, updated: at } },
};
// Words that only appear in the notes, and so must never show while they're locked
const NOTE_WORDS = /Walnut thoughts|Purple quilt|Gleaning|ninety-nine|Lost sheep|older chapter thought/;
let stopped = null;
try {
  for (const [name, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["iPad", { width: 1024, height: 1366 }],
  ]) {
    const fake = fakeSupabase([
      { id: "ruth", email: "ruth@example.com", password: "olive-tree-7", meta: { own_password: true } },
    ]);
    const { ctx, page } = await signInPage(browser, site.url, fake, {
      seed,
      viewport,
      ...(process.env.SHOTS ? { scale: 2 } : {}),
    });
    const says = (what, ok, more) => check(`${name}: ${what}`, ok, more);
    const text = (sel) => page.$eval(sel, (el) => el.textContent.replace(/\s+/g, " ").trim()).catch(() => "");
    const shot = async (file) => {
      if (!process.env.SHOTS) return;
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${process.env.SHOTS}/${file}-${name.toLowerCase()}.png` });
    };
    const go = async (view) => {
      await page.evaluate((v) => document.querySelector(`[data-view=${v}]`).click(), view);
      await page.waitForTimeout(400);
    };
    const lockCard = async () => {
      await go("settings");
      await page.evaluate(() => {
        for (let d = document.querySelector("#lockCard"); d; d = d.parentElement?.closest("details"))
          if (d.matches("details")) d.open = true;
        document.querySelector("#lockCard").scrollIntoView({ block: "start" });
        window.scrollBy(0, -130);
      });
      await page.waitForTimeout(200);
    };
    const pad = async (box, code) => {
      for (const d of code) await page.click(`${box} [data-kp="${d}"]`);
      // The right passcode opens it on the last digit; a wrong one waits for ✓.
      await page.waitForTimeout(150);
      if (await page.$(`${box} [data-kp="✓"]`)) await page.click(`${box} [data-kp="✓"]`);
      await page.waitForTimeout(300);
    };
    const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("bible-study:v1")));

    await page.goto(site.url);
    await page.waitForTimeout(800);
    await page.fill("#gateEmail", "ruth@example.com");
    await page.fill("#gatePassword", "olive-tree-7");
    await page.click("#gateForm button[type=submit]");
    await page.waitForTimeout(1200);

    // 1. Nothing is locked to begin with, and a passcode alone locks only the journal.
    await go("notes");
    says("notes start open", /Purple quilt/.test(await text("#notesList")));
    says("with no passcode there is no Lock button", !(await page.$("#notesLockSlot button")));
    await lockCard();
    says(
      "the switches start with the journal on and the notes off",
      (await page.isChecked("#lockJournal")) && !(await page.isChecked("#lockNotes")),
    );
    await page.fill("#lockCode", "2580");
    await page.click("#lockSet");
    await page.waitForTimeout(300);
    says(
      "the card says the journal is locked",
      /Your journal has a passcode/.test(await text("#lockStatus")),
    );
    says("the switches are put away until they show it's them", !(await page.isVisible("#lockNotes")));
    await go("notes");
    says("notes are still open", /Purple quilt/.test(await text("#notesList")));

    // 2. Turning on "Lock my notes" takes the passcode first, then counts right away.
    await lockCard();
    await page.click("#lockChange");
    await page.fill("#proofPw", "2580");
    await page.click("#proofGo");
    await page.waitForTimeout(300);
    says("the passcode shows as dots", (await page.getAttribute("#lockCode", "type")) === "password");
    await page.click("#lockNotes");
    await page.waitForTimeout(300);
    says(
      "the card says both are locked",
      /Your journal and notes have a passcode/.test(await text("#lockStatus")),
      await text("#lockStatus"),
    );
    await shot("settings");

    // 3. Locked: no words from a note anywhere.
    const body = () => page.evaluate(() => document.body.textContent);
    await go("notes");
    says("Notes shows the number pad", await page.isVisible("#notesList .keypad"));
    await page.evaluate(() => document.querySelector("[data-print-choose=journal]").click());
    for (const pick of ["both", "each"]) await page.click(`.print-chooser [data-value=${pick}]`);
    says(
      "choosing what to print shows nothing that's locked, and offers to unlock",
      !(await page.$(".print-chooser [data-each]")) &&
        (await page.isVisible(".print-chooser [data-unlock]")) &&
        (await page.isDisabled(".print-chooser [data-go]")),
    );
    await page.click(".print-chooser .ws-close");
    says(
      "searching, printing and adding are put away",
      !(await page.isVisible("#notesSearch")) &&
        !(await page.isVisible("#printNotes")) &&
        !(await page.isVisible("[data-new-note=note]")),
    );
    says("no note words are left on any page", !NOTE_WORDS.test(await body()));
    await shot("notes-locked");
    await page.click("#view-notes [data-written]");
    await page.waitForTimeout(200);
    says(
      "Everything I've written lists nothing",
      !(await page.$(".wr-row")) && /journal and notes are locked/.test(await text(".written-sheet")),
    );
    await page.fill("#wrFind", "Purple quilt");
    says("and its search finds nothing", !(await page.$(".wr-row")));
    await page.click(".written-sheet .ws-close");
    await go("read");
    await page.waitForTimeout(500);
    says("the chapter doesn't say how many notes there are", !(await page.isVisible("#myNotesHere")));
    await page.$eval("#noteTab", (b) => b.click());
    says(
      "＋ Note asks for the passcode, and lists nothing",
      (await page.isVisible(".written-sheet .keypad")) && !(await page.$(".written-sheet .wr-row, #wrText")),
    );
    await page.click(".written-sheet .ws-close");
    says("no dot on the verse", !(await page.$("#reader .has-mine")));
    says(
      "the chapter's own notes box is locked",
      /notes are locked/.test(await text("#journalInner")) && !(await page.$("#journalInner [data-entry]")),
    );
    says("Reference & Resources says Locked, with no count", !NOTE_WORDS.test(await body()));

    await page.evaluate(() => document.querySelector("#exportBtn").click());
    says("saving a backup file asks for the passcode", await page.isVisible(".proof-sheet #proofPw"));
    const file = page.waitForEvent("download", { timeout: 5000 }).catch(() => null);
    await page.fill("#proofPw", "2580");
    await page.click("#proofGo");
    says("and then saves it", Boolean(await file));

    // 4. Printing a chapter leaves the notes out.
    await page.evaluate(() => {
      window.print = () => {};
    });
    await page.evaluate(async () => {
      const { printNotes } = await import("./js/screens/printing.js");
      await printNotes("JHN", 3);
    });
    await page.waitForTimeout(300);
    says("printing a chapter leaves them out", !NOTE_WORDS.test(await body()));
    await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));

    // 5. A verse saved to the notes waits for the passcode, and isn't lost.
    await page.evaluate(async () => {
      const { openEntry } = await import("./js/screens/entry-editor.js");
      const box = document.querySelector("#journalBox");
      for (let d = box; d; d = d.parentElement?.closest("details")) if (d.matches("details")) d.open = true;
      openEntry(
        { kind: "note", ref: "JHN.3", addQuote: { ref: "JHN.3.17", text: "Not to condemn", ver: "KJV" } },
        document.querySelector("#chapterEntryHost"),
      );
    });
    says("adding a verse asks for the passcode", Boolean(await page.$("#chapterEntryHost .keypad")));
    const tap = (d) =>
      page.evaluate((k) => document.querySelector(`#chapterEntryHost [data-kp="${k}"]`).click(), d);
    for (const d of "2580") await tap(d);
    await page.waitForTimeout(500);
    says("then the note opens with the verse in it", /Not to condemn/.test(await text("#chapterEntryHost")));
    says("and the chapter's notes are back", /Purple quilt/.test(await text("#journalInner")));

    // 6. Unlocked, then locked again while writing: the words are kept, and out of sight.
    await go("notes");
    says("one passcode opened the Notes page too", /Purple quilt/.test(await text("#notesList")));
    await shot("notes-open");
    await page.click("[data-new-note=note]");
    await page.waitForTimeout(300);
    await page.fill("#entryRich", "Half a thought");
    await page.click("#notesLockSlot button");
    await page.waitForTimeout(300);
    says(
      "Lock puts it all away at once",
      (await page.isVisible("#notesList .keypad")) && !/Half a thought/.test(await body()),
    );
    says(
      "and what they were writing is saved",
      /Half a thought/.test(JSON.stringify((await saved()).entries)),
    );
    await pad("#notesList", "1111");
    says("a wrong passcode is explained", /doesn't match/.test(await text("#notesList")));

    // 7. No signal: the passcode still works. Forgotten: the app password does it.
    await page.context().setOffline(true);
    await pad("#notesList", "2580");
    says("the passcode works with no signal", /Half a thought/.test(await text("#notesList")));
    await page.context().setOffline(false);
    await page.click("#notesLockSlot button");
    await page.click("#notesList .kp-forgot");
    await page.fill("#proofPw", "olive-tree-7");
    await page.click("#proofGo");
    await page.waitForTimeout(700);
    says("a new passcode is typed as dots", (await page.getAttribute("#newCode", "type")) === "password");
    await shot("new-passcode");
    await page.fill("#newCode", "2580");
    await page.click("#newCodeForm button[type=submit]");
    await page.waitForTimeout(300);
    says(
      "the same passcode can be picked again, and notes open",
      /Purple quilt/.test(await text("#notesList")),
    );

    // 8. Notes locked alone: the journal stays open, without the notes in it.
    await lockCard();
    await page.click("#lockChange");
    await page.fill("#proofPw", "2580");
    await page.click("#proofGo");
    await page.waitForTimeout(300);
    await page.click("#lockJournal");
    await go("journal");
    const list = await text("#journalList");
    says(
      "notes locked alone: the journal shows only journal entries",
      /planted the oak/.test(list) && !NOTE_WORDS.test(list.replace("An older chapter thought.", "")),
    );
    says("with a way to unlock the notes", /notes are locked/.test(list));
    await page.click("#journalList .wr-locked");
    await pad("#journalList", "2580");
    says("which brings them back", /Lost sheep/.test(await text("#journalList")));

    // 9. After closing and opening the app, they're locked again.
    await page.reload();
    await page.waitForTimeout(1200);
    await go("notes");
    says("opening the app again locks them", await page.isVisible("#notesList .keypad"));
    says("no page errors", !page.errors.length, page.errors.join(" | "));
    await ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
