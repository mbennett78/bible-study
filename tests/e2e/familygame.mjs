// The family game with a code, with three family members on their own devices against a pretend
// Supabase: the code, waiting together, the same questions, someone joining late, the scoreboard,
// the winner's cheer, and picking up where someone left off.
// Run: node tests/e2e/familygame.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const people = ["Pawpaw", "Grace", "Ben"].map((name) => ({
  id: name.toLowerCase(),
  email: `${name.toLowerCase()}@example.com`,
  password: "olive-tree-7",
  meta: { own_password: true },
}));
const fake = fakeSupabase(people);
const text = (page, sel = "dialog.quest .q-body") =>
  page.$eval(sel, (el) => el.textContent.replace(/\s+/g, " ").trim()).catch(() => "");
const shot = (page, name) =>
  process.env.SHOTS ? page.screenshot({ path: `${process.env.SHOTS}/${name}.png` }) : null; // pictures for the family
const tap = (page, sel) => page.click(`dialog.quest ${sel}`);
const sees = (page, words, timeout = 9000) =>
  page
    .waitForFunction(
      (w) => new RegExp(w).test(document.querySelector("dialog.quest .q-body")?.textContent),
      words,
      { timeout },
    )
    .then(
      () => true,
      () => false,
    );

async function open(name) {
  const seed = { setup: { done: true }, newsOff: true, name, graphics: "full", quest: { sound: false } };
  const { page } = await signInPage(browser, site.url, fake, {
    seed,
    viewport: { width: 390, height: 800 },
    scale: process.env.SHOTS ? 2 : 1,
  });
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await page.fill("#gateEmail", `${name.toLowerCase()}@example.com`);
  await page.fill("#gatePassword", "olive-tree-7");
  await page.click("#gateForm button[type=submit]");
  await page.waitForTimeout(1200);
  await page.click(".tabbar [data-open-games]");
  await page.waitForTimeout(500);
  await tap(page, "[data-group]");
  await page.waitForSelector("dialog.quest .q-codeform");
  return page;
}
async function joinWith(page, code) {
  await page.fill("#qCode", code);
  await tap(page, ".q-codeform button");
}
// Answers `count` questions, right for the first `right` of them. Gives back the questions seen.
async function answer(page, count, right) {
  const seen = [];
  for (let i = 0; i < count; i++) {
    await page.waitForSelector("dialog.quest .q-choice:not([disabled])", { timeout: 9000 });
    seen.push(
      await page.evaluate(async (good) => {
        const { TRIVIA } = await import("/js/games/trivia-bank.js");
        const q = TRIVIA.find((x) => x.q === document.querySelector(".q-card p").textContent);
        [...document.querySelectorAll(".q-choice")]
          .find((c) => (Number(c.dataset.k) === q.a) === good)
          .click();
        return q.id;
      }, i < right),
    );
    await page.waitForFunction(() => !document.querySelector("dialog.quest .q-choice[disabled]"), null, {
      timeout: 5000,
    });
  }
  return seen;
}

let stopped = null;
try {
  const [pawpaw, grace, ben] = [await open("Pawpaw"), await open("Grace"), await open("Ben")];

  await shot(pawpaw, "family-1-start");
  await tap(pawpaw, "[data-new]");
  const levels = await pawpaw.$$eval("dialog.quest [name=qLevel]", (all) =>
    all.map((x) => [x.value, x.checked]),
  );
  check(
    "three levels, with Medium picked",
    levels.join() === "easy,false,medium,true,hard,false",
    levels.join(),
  );
  await tap(pawpaw, ".q-levelpick label:nth-of-type(3)");
  await shot(pawpaw, "family-2-level");
  await tap(pawpaw, "[data-go]");
  check("the starter gets a four-digit code", await sees(pawpaw, "Game code4827"));

  await joinWith(grace, "1111");
  check("a wrong code says so kindly", await sees(grace, "No open game has that code"));
  await joinWith(grace, "4827");
  check("with the right code, Grace waits for Pawpaw", await sees(grace, "Waiting for Pawpaw to start"));
  check("Pawpaw sees Grace arrive", await sees(pawpaw, "Grace"));
  await shot(pawpaw, "family-3-waiting");
  await tap(pawpaw, "[data-go]");
  await pawpaw.waitForTimeout(200);
  check("a countdown before question 1", await sees(pawpaw, "Get ready"));

  const seconds = Number(await pawpaw.waitForSelector("dialog.quest .q-secs").then((el) => el.textContent()));
  check("45 seconds for each question", seconds > 40 && seconds <= 45, String(seconds));
  await shot(pawpaw, "family-4-question");
  const [his, hers] = await Promise.all([answer(pawpaw, 10, 9), answer(grace, 4, 4)]);
  check("both began with the same questions", his.slice(0, 4).join() === hers.join());
  check("a fast player isn't held up", await sees(pawpaw, "9 of 10 right"));
  check(
    "the scoreboard shows Grace still playing",
    await sees(pawpaw, "Grace\\s*on question 5"),
    await text(pawpaw),
  );

  await joinWith(ben, "4827");
  check("Ben can join after it started", await sees(ben, "This game has started"));
  await tap(ben, "[data-go]");
  const bens = await answer(ben, 10, 6);
  check("the late player gets the same questions", bens.join() === his.join());

  // Grace closes the window partway and comes back to where she was.
  await tap(grace, "[data-close]");
  await grace.click(".tabbar [data-open-games]");
  check("the first screen says a game is waiting", await sees(grace, "Family game\\s*1 to play"));
  await tap(grace, "[data-group]");
  await tap(grace, "[data-open]");
  check("she's still on question 5", await sees(grace, "question 5 of 10"));
  await shot(pawpaw, "family-5-scoreboard");
  await tap(grace, "[data-go]");
  await answer(grace, 6, 6);
  check("Grace got them all: she won", await sees(grace, "You won!"));
  check("with confetti", Boolean(await grace.$(".g-confetti")));
  await grace.waitForTimeout(350);
  await shot(grace, "family-6-winner");
  check("Pawpaw's screen names the winner by itself", await sees(pawpaw, "Grace won!"));
  check("Ben's place is right", /🥉 Ben \(you\)\s*6 right/.test(await text(ben)), await text(ben));

  await tap(pawpaw, "[data-end]");
  await pawpaw.waitForTimeout(500);
  check("the starter can end the game", !/Game code/.test(await text(pawpaw)));
  await tap(ben, "[data-again]");
  await ben.waitForSelector("#qCode");
  await joinWith(ben, "4827");
  check("nobody can join once it's over", await sees(ben, "No open game has that code"));
  check(
    "no page errors",
    [pawpaw, grace, ben].every((p) => !p.errors.length),
    JSON.stringify([pawpaw, grace, ben].map((p) => p.errors)),
  );
} catch (e) {
  stopped = e;
}
await browser.close();
site.close?.();
finish(stopped);
