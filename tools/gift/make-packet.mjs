// Builds the Christmas gift packet: a printable setup page and an illustrated user guide.
// The words come from js/content/guide.js (the same guide that's in Settings), so paper and screen
// always agree. The pictures are fresh screenshots of the app.
// Run: node tools/gift/make-packet.mjs [out.pdf]
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium, serve } from "../../tests/e2e/harness.mjs";
import { GUIDE, SITE } from "../../js/content/guide.js";

const HERE = fileURLToPath(new URL(".", import.meta.url));
const OUT = process.argv[2] || `${HERE}gift-packet.pdf`;
const SHOTS = `${HERE}shots`;
mkdirSync(SHOTS, { recursive: true });

const iso = (d, h) => `2026-12-${String(d).padStart(2, "0")}T${String(h).padStart(2, "0")}:00:00`;
const SEED = {
  // Sage: the calm, light look, which prints well. Setup is finished so no checklist shows.
  apiBibleKey: "k",
  nasbBibleId: "x",
  setup: { done: true, look: true, version: true, password: true },
  tourSeen: true,
  newsOff: true,
  buddyMet: true,
  name: "Grandma",
  style: "sage",
  last: { book: "JHN", chapter: 3 },
  entries: {
    a: {
      kind: "church",
      title: "Joy to the world",
      speaker: "Christmas Sunday",
      passage: "Luke 2:8-20",
      text: "The shepherds went with haste. Do I hurry to Jesus like that?",
      created: iso(6, 11),
      updated: iso(6, 11),
    },
    b: {
      kind: "prayer",
      text: "Thank You for my family, every one of them.",
      created: iso(7, 8),
      updated: iso(7, 8),
    },
    c: {
      kind: "note",
      ref: "JHN.3",
      title: "God so loved the world",
      text: "Whoever means anyone. Nicodemus came at night, and Jesus still made time for him.",
      created: iso(7, 9),
      updated: iso(7, 9),
      quotes: [
        {
          ref: "JHN.3.16",
          ver: "NASB",
          tag: "comment",
          look: "sticky",
          text: "For God so loved the world, that He gave His only begotten Son, that whoever believes in Him shall not perish, but have eternal life.",
          note: "His love is for every one of us, the whole family.",
        },
      ],
    },
  },
};
const PASSAGE =
  '<p><span class="v" data-number="16">16</span>For God so loved the world, that He gave His only begotten Son, that whoever believes in Him shall not perish, but have eternal life. <span class="v" data-number="17">17</span>For God did not send the Son into the world to judge the world, but that the world might be saved through Him.</p>';

// Which screen illustrates each guide section.
const SHOW = {
  start: { view: "home", cap: "Home: open your Bible, with the verse of the day." },
  around: { view: "read", click: "#refButton", cap: "Tap the book name to go anywhere." },
  read: { view: "read", cap: "Read aloud, word meanings and study notes." },
  buddy: { view: "home", chat: true, cap: "Ask your buddy anything." },
  journal: {
    view: "notes",
    open: '[data-note="c"]',
    end: '[data-entry-id="c"] .np-acts',
    cap: "My notes: every note on one page, the way it prints. Tap one to change, delete or print it.",
  },
  study: { view: "path", cap: "Four ways through the Bible." },
  offline: {
    view: "journal",
    scroll: ".seg-journal, #diaryToday, #journalList",
    cap: "Your journal saves even with no signal.",
  },
  devices: {
    view: "settings",
    scroll: "#view-settings .settings-jump, #view-settings details.set-group",
    cap: "Settings: the user guide is right at the top.",
  },
};

const site = await serve();
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 390, height: 640 },
  deviceScaleFactor: 2,
  hasTouch: true,
});
await ctx.route(/js\/config\.js/, (r) =>
  r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
);
await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: PASSAGE } } }));
await ctx.addInitScript((s) => {
  if (!sessionStorage.getItem("seeded")) {
    localStorage.setItem("bible-study:v1", JSON.stringify(s));
    sessionStorage.setItem("seeded", "1");
  }
}, SEED);
const page = await ctx.newPage();
await page.goto(site.url);
await page.waitForTimeout(1200);
const go = (v) =>
  page.evaluate(
    (v) =>
      (
        document.querySelector(`.tabbar [data-view=${v}]`) || document.querySelector(`[data-view=${v}]`)
      )?.click(),
    v,
  );
for (const [id, s] of Object.entries(SHOW)) {
  await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));
  await go(s.view);
  await page.waitForTimeout(1100);
  await page.evaluate(() => window.scrollTo(0, 0));
  if (s.scroll)
    await page.evaluate((q) => {
      const el = document.querySelector(q);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 70);
    }, s.scroll);
  if (s.click) {
    await page.click(s.click);
    await page.waitForTimeout(700);
  }
  if (s.open) {
    await page.click(s.open);
    await page.waitForTimeout(700);
  }
  if (s.focus)
    await page.evaluate((q) => {
      const el = document.querySelector(q);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 90);
    }, s.focus);
  if (s.end)
    await page.evaluate((q) => {
      const el = document.querySelector(q);
      if (el) window.scrollTo(0, el.getBoundingClientRect().bottom + scrollY - innerHeight + 80);
    }, s.end);
  if (s.chat) {
    await page.tap(".buddy");
    await page.waitForTimeout(500);
    await page.fill("#partnerQ", "Where is text size?");
    await page.click("#partnerGo");
    await page.waitForTimeout(600);
  }
  await page.screenshot({ path: `${SHOTS}/${id}.png` });
  if (s.chat) await page.$eval("#chatSheetClose", (b) => b.click());
}
// A page of looks to choose from, led by the two painted looks, Chapel and Lighthouse.
const LOOK_SHOTS = [
  [
    "chapel",
    "Classic: Chapel",
    "A painted chapel by a blue river at sunrise. Navy, sage and candlelight gold.",
  ],
  ["lighthouse", "Classic: Lighthouse", "A painted lighthouse aglow over the waves, with a cozy cottage."],
  [
    "classic4",
    "Portrait: Mountain Lake",
    "Deep blue, with snowy mountains, dark pines and a still lake at evening.",
  ],
  ["golden", "Portrait: Purple Flowers", "A flower meadow at sunset in a deep plum border."],
];
for (const [style] of LOOK_SHOTS) {
  await page.evaluate((st) => {
    const s = JSON.parse(localStorage.getItem("bible-study:v1"));
    s.style = st;
    localStorage.setItem("bible-study:v1", JSON.stringify(s));
  }, style);
  await page.reload();
  await page.waitForTimeout(1600);
  await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));
  await go("home");
  await page.waitForTimeout(900);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `${SHOTS}/look-${style}.png` });
}
await ctx.close();

const esc = (t) =>
  String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const img = (id) => `<img src="file://${SHOTS}/${id}.png" alt="">`;
const html = `<!doctype html><html><head><meta charset="utf-8"><title>Family Bible Study</title><style>
@page { size: Letter; margin: 0.55in 0.55in 0.75in;
  @bottom-center { content: "Family Bible Study · " counter(page); font: 9pt Georgia, serif; color: #8a7a60; } }
@page cover { @bottom-center { content: none; } }
@page setup { @bottom-center { content: "Need help? Tap ? at the top of any screen, or ask your study buddy."; font: 9pt Georgia, serif; color: #8a7a60; } }
* { box-sizing: border-box; }
body { margin: 0; font: 12.5pt/1.5 Georgia, "Times New Roman", serif; color: #2a2620; }
h1, h2, h3 { font-family: Georgia, serif; font-weight: normal; margin: 0; }
.page { page-break-after: always; break-after: page; position: relative; }
.page:last-child { page-break-after: auto; }
.cover { page: cover; height: 9.6in; }
.setup { page: setup; }
.cover { text-align: center; padding-top: 1.1in; border: 2px solid #b8955a; border-radius: 10px; }
.cover .orn { color: #b8955a; font-size: 28pt; }
.cover h1 { font-size: 34pt; margin: .2in 0 .1in; }
.cover .sub { font-style: italic; font-size: 14pt; color: #6b5d48; }
.cover .to { margin: .7in auto 0; width: 4.6in; text-align: left; font-size: 13pt; }
.cover .to p { border-bottom: 1px solid #cdbb98; padding: .18in 0 .04in; margin: 0; }
.cover blockquote { margin: .8in auto 0; width: 5in; font-style: italic; color: #4c4335; }
.cover cite { display: block; font-style: normal; font-size: 10pt; letter-spacing: .08em; text-transform: uppercase; color: #8a7a60; margin-top: .08in; }
.kicker { font: 600 9.5pt Arial, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #9a7b45; }
.setup h1 { font-size: 24pt; margin: .04in 0 .14in; }
.steps { counter-reset: s; list-style: none; padding: 0; margin: 0; }
.steps li { counter-increment: s; position: relative; padding: .1in 0 .1in .55in; border-bottom: 1px solid #eadfca; }
.steps li::before { content: counter(s); position: absolute; left: 0; top: .1in; width: .38in; height: .38in; border-radius: 50%; background: #9a7b45; color: #fff; font: 700 13pt/.38in Arial, sans-serif; text-align: center; }
.steps b { font-family: Arial, sans-serif; }
.blank { display: inline-block; min-width: 3in; border-bottom: 1px solid #555; }
.note { margin-top: .16in; padding: .12in .16in; background: #f6f0e4; border-radius: 8px; font-size: 11.5pt; }
.sec { display: grid; grid-template-columns: 1.85in 1fr; gap: .28in; align-items: start; margin-bottom: .24in; }
.sec figure { margin: 0; break-inside: avoid; page-break-inside: avoid; }
.sec h2, .sec li { break-inside: avoid; page-break-inside: avoid; }
.sec h2 { break-after: avoid; page-break-after: avoid; }
.sec img { width: 1.85in; border-radius: 14px; border: 1px solid #ccc; display: block; }
.sec figcaption { font-size: 9.5pt; color: #6b5d48; text-align: center; margin-top: .05in; font-style: italic; }
.sec h2 { font-size: 18pt; margin: 0 0 .06in; }
.sec ul { margin: 0; padding-left: .2in; }
.sec li { margin: 0 0 .04in; font-size: 10.8pt; line-height: 1.38; }
.looks h1 { font-size: 24pt; margin: .04in 0 .06in; }
.looks .lead { margin: 0 0 .2in; color: #4c4335; }
.lgrid { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: .2in; }
.lgrid figure { margin: 0; break-inside: avoid; }
.setup .note { padding: .1in .15in; margin-top: .1in; } .setup ol.steps li { padding-top: .07in; padding-bottom: .07in; }
.lgrid img { width: 100%; border-radius: 12px; border: 1px solid #ccc; display: block; }
.lgrid b { display: block; margin-top: .08in; font-size: 12.5pt; }
.lgrid span { display: block; font-size: 9.5pt; line-height: 1.35; color: #6b5d48; }
</style></head><body>
<section class="page cover">
  <div class="orn">❦</div>
  <h1>Family Bible Study</h1>
  <p class="sub">A Christmas gift, with love</p>
  <div class="to"><p>For: </p><p>From: </p><p>Christmas 2026</p></div>
  <blockquote>“Thy word is a lamp unto my feet, and a light unto my path.”<cite>Psalm 119:105</cite></blockquote>
</section>
<section class="page setup">
  <p class="kicker">Start here</p>
  <h1>Setting up, in five minutes</h1>
  <ol class="steps">
    <li>On an iPhone or iPad, open <b>Safari</b>. On a computer, open any web browser. Go to ${SITE ? `<b>https://${esc(SITE)}</b>` : `<span class="blank"></span>`}</li>
    <li>Tap <b>New here? Start with the family code</b> and type this code:
      <p style="margin:.12in 0 0">Family code: <span class="blank"></span></p>
      <p style="margin:.1in 0 0">Then type your name and your own email, and pick your own password. Next time, just sign in with your email and password.</p></li>
    <li>Make it an app on your Home Screen: tap the <b>three lines ☰</b> (or <b>three dots •••</b>) beside the web address at the bottom of Safari, then <b>Share</b>, then <b>View More</b>, then <b>Add to Home Screen</b>, then <b>Add</b>. If you already see a <b>Share</b> button (a square with an arrow), start there. On an iPad, Share is at the top.</li>
    <li>A short welcome helps you pick a look and a Bible version. It only happens once. Then tap <b>Read the Bible</b> on Home to start. Change anything later in Settings (the ⚙️ at the top on a phone), where the user guide sits right at the top.</li>
    <li>The first time you tap a 🎤 microphone button, your device asks to use the microphone. Tap <b>Allow</b>. It asks only once, and it's the only permission the app ever asks for.</li>
  </ol>
  <div class="note"><b>Good to know.</b> You never need a Bible key; your family sign-in brings everything with it. Sign in on another phone, iPad or computer and your reading, journal and notes follow you. Forgot your password? On the sign-in screen, type your email and tap “Forgot your password?” We email you a way back in, and you pick a new one.</div>
  <div class="note"><b>Your study buddy.</b> Tap the little stick figure at the side of the screen and ask him anything: a Bible question, a word in Hebrew or Greek, or everyday things like homework or a recipe. He answers in full and keeps it family-friendly. Drag him anywhere on the screen, and he stays there.</div>
  <div class="note"><b>No signal?</b> Chapters you read recently stay on your device, and your notes and journal save right away. They catch up on their own when the signal comes back.</div>
  <div class="note"><b>Nothing to buy, ever.</b> The app never sells anything and never asks for a card.</div>
</section>
<section class="page guide"><p class="kicker">The user guide</p>
${GUIDE.map(
  (g) => `<div class="sec"><figure>${img(g.id)}<figcaption>${esc(SHOW[g.id].cap)}</figcaption></figure>
  <div><h2>${g.icon} ${esc(g.title)}</h2><ul>${g.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div></div>`,
).join("")}
</section>
<section class="page looks"><p class="kicker">Make it yours</p>
  <h1>Pick a look you love</h1>
  <p class="lead">In Settings, under <b>Buddy and Bible Appearance</b>, tap a look and the whole app changes. Change it as often as you like; your reading and notes stay just as they are. Here are four of the calm ones, and there are more.</p>
  <div class="lgrid">${LOOK_SHOTS.map(([st, name, d]) => `<figure><img src="file://${SHOTS}/look-${st}.png" alt=""><b>${esc(name)}</b><span>${esc(d)}</span></figure>`).join("")}</div>
  <div class="note"><b>Also in the list:</b> Animated (Crosses, Fish Basket, Fishing Boat, Spring Garden, and For kids with storybook pictures), Portrait (Holy Land and Mountains), and Seasonal (Seasonal Changes, Easter, Thanksgiving, Nativity and Christmas).</div>
</section>
</body></html>`;
writeFileSync(`${HERE}gift-packet.html`, html);
const pdfPage = await browser.newPage();
await pdfPage.goto(`file://${HERE}gift-packet.html`);
await pdfPage.waitForTimeout(500);
await pdfPage.pdf({ path: OUT, format: "Letter", printBackground: true });
await browser.close();
site.close();
console.log(`Saved ${OUT}`);
