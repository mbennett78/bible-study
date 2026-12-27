// When the month's questions run low or run out, Buddy says so once and answers from the app's
// own notes, on phones and iPads. When he has no saved answer he says that instead of guessing.
// Set SHOTS=folder to save pictures.
// Run: node tests/e2e/buddybank.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
const mary = { id: "mary", email: "mary@example.com", password: "grace-2026", meta: { own_password: true } };
let month = "fine"; // "low", "used" or "offline"
const family = {
  helper: (route, { json, body }) => {
    if (month === "offline") return route.abort();
    const used = month === "used";
    const standing = { warn: month !== "fine", mine: 12, per_person: 100 };
    if (body.status) return json(200, { status: { ok: !used, why: used ? "monthly" : "", ...standing } });
    return used ? json(429, { error: "monthly" }) : json(200, { text: "A live answer.", ...standing });
  },
};
const seed = {
  setup: { done: true, password: true },
  merryChristmas: true,
  name: "Mary",
  owner: "mary",
  last: { book: "JHN", chapter: 3 },
  ...(process.env.SHOTS ? { style: "nativity", lookPicked: true } : {}),
};

// Opens the app signed in, with Buddy's chat open.
async function openChat(viewport) {
  const { ctx, page } = await signInPage(browser, site.url, fakeSupabase([mary], family), {
    seed,
    viewport,
    ...(process.env.SHOTS ? { scale: 2 } : {}),
  });
  await page.goto(site.url);
  await page.waitForTimeout(800);
  await page.fill("#gateEmail", mary.email);
  await page.fill("#gatePassword", mary.password);
  await page.click("#gateForm button[type=submit]");
  await page.waitForTimeout(1200);
  await page.click(".buddy:not(.buddy-inline)");
  await page.waitForTimeout(700);
  return { ctx, page };
}
const notices = (page) => page.$$eval("#chatLog .notice .chat-bubble", (r) => r.map((x) => x.textContent));

// Asks him something and gives back his newest bubble.
async function ask(page, q) {
  await page.fill("#partnerQ", q);
  await page.click("#partnerGo");
  await page.waitForFunction(
    () => !document.querySelector("#chatLog .typing") && !document.querySelector("#partnerGo").disabled,
  );
  await page.waitForTimeout(150);
  return page.$$eval("#chatLog .chat-row.them:not(.notice)", (r) => r.at(-1).textContent);
}
const shot = async (page, name) => {
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${name}.png` });
};

let stopped = null;
try {
  for (const [device, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["iPad", { width: 1024, height: 768 }],
  ]) {
    // Running low: one short line, and live answers go on
    month = "low";
    let { ctx, page } = await openChat(viewport);
    let said = await notices(page);
    check(
      `${device}: running low, he says so once with the day it starts fresh`,
      said.length === 1 && /close to this month's question limit.*fresh on \w+ 1\./.test(said[0]),
      said.join(" | "),
    );
    check(`${device}: live answers go on`, /A live answer/.test(await ask(page, "What is grace like?")));
    await shot(page, `${device}-1-low`);

    // Used up in the middle of a chat: he says so, then answers from what he has
    month = "used";
    const verse = await ask(page, "What does John 3:16 mean?");
    said = await notices(page);
    check(
      `${device}: used up, he says his answers are limited until the 1st`,
      said.length === 2 && /limited until \w+ 1\./.test(said[1]),
      said.join(" | "),
    );
    check(`${device}: a verse is answered from its notes`, /On John 3:16/.test(verse), verse);
    await shot(page, `${device}-2-used-up`);
    const who = await ask(page, "Who was Moses' brother?");
    check(`${device}: a common question comes with its passage`, /Aaron[^]*Exodus 4:14/.test(who), who);
    const none = await ask(page, "How do I bake bread?");
    check(
      `${device}: with no saved answer he says so and doesn't guess`,
      /don't have a saved answer[^]*again on \w+ 1/.test(none),
      none,
    );
    check(`${device}: he explains the limit only once`, (await notices(page)).length === 2);
    await shot(page, `${device}-3-answers`);
    check(
      `${device}: nothing runs off the side of the chat`,
      await page.$eval("#chatLog", (el) => el.scrollWidth <= el.clientWidth + 1),
    );
    await page.click("#chatLog .chat-refs .ref-link");
    await page.waitForTimeout(500);
    check(`${device}: a passage button opens the passage`, (await page.$$("dialog[open]")).length === 2);
    await shot(page, `${device}-4-passage`);
    check(`${device}: no page errors`, !page.errors.length, page.errors.join(" | "));
    await ctx.close();

    // Opened when it's already used up: the notice comes first
    ({ ctx, page } = await openChat(viewport));
    said = await notices(page);
    check(
      `${device}: already used up, he says so when the chat opens`,
      said.length === 1 && /limited until/.test(said[0]),
      said.join(" | "),
    );

    // Someone in danger is cared for, and with no internet he still helps
    check(`${device}: someone in danger is pointed to 988`, /988/.test(await ask(page, "I want to die")));
    month = "offline";
    const place = await ask(page, "Where is Nineveh?");
    said = await notices(page);
    check(
      `${device}: with no internet he uses his saved answers`,
      /Iraq/.test(place) && /can't connect/.test(said.at(-1)),
      `${place} | ${said.join(" | ")}`,
    );
    month = "fine";
    check(`${device}: he goes back to live answers`, /A live answer/.test(await ask(page, "Hello there?")));
    await ctx.close();
  }
} catch (e) {
  stopped = e;
  console.log(e.stack?.split("\n").slice(0, 8).join("\n"));
}
await browser.close();
site.close();
finish(stopped);
