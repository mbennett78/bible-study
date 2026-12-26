// Tap to talk: tap one big button, ask, and Buddy answers out loud. He notices when they've
// finished; and whatever goes wrong, the button comes back and says what to do.
// Run: node tests/e2e/talk.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch({ args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] });
let stopped = null;
try {
  await Promise.all([[390, 844, "phone"], [820, 1180, "iPad"]].map(async ([width, height, tag]) => {
    const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: true });
    await ctx.route(/js\/config\.js/, (r) => r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={talk:true};" }));
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Text</p>" } } }));
    await ctx.route(/js\/auth\.js/, async (r) => {
      const res = await r.fetch(), body = await res.text();
      r.fulfill({ response: res, body: body.replace("export async function wordsFrom(audio) {", "export async function wordsFrom(audio) {\n  if (window.__words) return window.__words(audio);") });
    });
    await ctx.addInitScript(() => {
      localStorage.setItem("bible-study:v1", JSON.stringify({ apiBibleKey: "k", nasbBibleId: "x", setup: { done: true }, tourSeen: true, buddyMet: true, name: "Ann", buddyName: "Buddy" }));
      window.__said = [];
      Object.defineProperty(window, "speechSynthesis", { configurable: true, value: { speak: (u) => { window.__said.push(u.text); setTimeout(() => u.onend && u.onend(), 50); }, cancel() {}, getVoices: () => [], addEventListener() {} } });
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
      // A pretend room: someone talks for as long as window.__talking is true.
      window.__talking = false; window.__tracks = [];
      navigator.mediaDevices.getUserMedia = async () => {
        if (window.__deny) throw new DOMException("no", "NotAllowedError");
        const c = new AudioContext(), o = c.createOscillator(), g = c.createGain(), d = c.createMediaStreamDestination();
        g.gain.value = 0; o.connect(g).connect(d); o.start();
        setInterval(() => { g.gain.value = window.__talking ? 0.4 : 0; }, 50);
        window.__tracks.push(...d.stream.getTracks());
        return d.stream;
      };
      window.__words = async (audio) => { window.__audio = { size: audio.size, type: audio.type }; await new Promise((r) => setTimeout(r, 400)); return { text: "Thank you, Buddy" }; };
    });
    const page = await ctx.newPage();
    const errs = []; page.on("pageerror", (e) => errs.push(e.message));
    await page.goto(site.url); await page.waitForTimeout(900);
    await page.tap(".buddy"); await page.waitForTimeout(700);
    const state = () => page.getAttribute("#talkBig", "data-state");
    const until = (s, ms = 8000) => page.waitForSelector(`#talkBig[data-state=${s}]`, { timeout: ms }).then(() => true, () => false);
    const shot = async (n) => { if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/talk-${tag}-${n}.png` }); };
    const box = await page.$eval("#talkBig", (b) => { const r = b.getBoundingClientRect(); return { w: r.width, h: r.height, bottom: r.bottom }; });
    check(`${tag}: one big button, whole on the screen`, box.h >= 64 && box.w >= 250 && box.bottom <= height && !(await page.isVisible("#partnerMic")), JSON.stringify(box));
    await shot("1-ready");
    await page.tap("#talkBig");
    check(`${tag}: it says it's listening`, await until("listening") && /I'm listening/.test(await page.textContent("#talkBig")) && /Ask your question/.test(await page.textContent("#talkSay")));
    await shot("2-listening");
    await page.evaluate(() => { window.__talking = true; }); await page.waitForTimeout(1200);
    await page.evaluate(() => { window.__talking = false; }); await page.waitForTimeout(1200);
    check(`${tag}: a short pause doesn't cut them off`, (await state()) === "listening");
    await page.evaluate(() => { window.__talking = true; }); await page.waitForTimeout(700);
    await page.evaluate(() => { window.__talking = false; });
    check(`${tag}: it notices when they've finished`, await until("working", 5000));
    check(`${tag}: the microphone is off again`, await page.evaluate(() => window.__tracks.every((t) => t.readyState === "ended")));
    await until("ready"); await page.waitForTimeout(200);
    const answer = await page.$$eval("#chatLog .chat-row.them .chat-bubble", (r) => r.at(-1).textContent);
    check(`${tag}: a real recording was sent`, await page.evaluate(() => window.__audio.size > 500 && /^audio\/(mp4|webm|ogg)$/.test(window.__audio.type)), JSON.stringify(await page.evaluate(() => window.__audio)));
    check(`${tag}: their words show, and he answers`, /Thank you, Buddy/.test(await page.textContent("#chatLog .chat-row.me")) && /welcome|Anytime/.test(answer), answer);
    check(`${tag}: out loud, without the speaker button being on`, /welcome|Anytime/.test(await page.evaluate(() => window.__said.at(-1))) && (await page.getAttribute("#partnerSpeak", "aria-pressed")) === "false");
    await shot("3-answer");
    // Typing a question stays quiet.
    await page.evaluate(() => { window.__said = []; });
    await page.fill("#partnerQ", "Thank you!"); await page.click("#partnerGo"); await page.waitForTimeout(200);
    check(`${tag}: a typed question is answered quietly`, !(await page.evaluate(() => window.__said.filter((t) => t.trim()).length)));
    // Tapping again means "I'm done".
    await page.tap("#talkBig"); await until("listening"); await page.evaluate(() => { window.__talking = true; }); await page.waitForTimeout(800);
    await page.tap("#talkBig");
    check(`${tag}: tapping again means "I'm done"`, await until("working", 1500)); await page.evaluate(() => { window.__talking = false; });
    await until("ready");
    // The words can't be had: the button comes back, with the big plain help.
    await page.evaluate(() => { window.__words = async () => ({ error: "busy" }); });
    await page.tap("#talkBig"); await until("listening"); await page.evaluate(() => { window.__talking = true; }); await page.waitForTimeout(600);
    await page.evaluate(() => { window.__talking = false; }); await until("working"); await until("ready"); await page.waitForTimeout(100);
    check(`${tag}: when it can't work, big plain help and the button is ready again`, await page.isVisible("#chatLog .kbd-open") && (await state()) === "ready");
    // Nobody speaks.
    await page.tap("#talkBig"); await until("listening");
    check(`${tag}: nobody speaks: it stops by itself and says so`, await until("ready", 14000) && /couldn't hear you/.test(await page.textContent("#chatLog .notice")));
    // Not allowed.
    await page.evaluate(() => { window.__deny = true; }); await page.tap("#talkBig"); await page.waitForTimeout(300);
    check(`${tag}: not allowed: says how to turn it on`, await page.$eval(".mic-sheet", (d) => d.open) && (await state()) === "ready");
    await page.click("#micOk"); await page.evaluate(() => { window.__deny = false; });
    // Closing the chat lets go of the microphone.
    await page.tap("#talkBig"); await until("listening"); await page.click("#chatSheetClose"); await page.waitForTimeout(200);
    check(`${tag}: closing the chat stops listening`, await page.evaluate(() => window.__tracks.every((t) => t.readyState === "ended")) && (await state()) === "ready");
    check(`${tag}: no page errors`, !errs.length, errs.join(" | "));
    await ctx.close();
  }));
  // Off until the family turns it on.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(/js\/config\.js/, (r) => r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }));
  const page = await ctx.newPage(); await page.goto(site.url); await page.waitForTimeout(600);
  check("off by default: no Tap to talk button", await page.$eval("#talkRow", (r) => r.hidden));
  await ctx.close();
} catch (e) { stopped = e; } finally {
  await browser.close();
  site.close();
  finish(stopped);
}
