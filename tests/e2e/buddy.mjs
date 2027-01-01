// The study buddy: sits small at the side, never covers the bottom buttons, stands up and
// opens the chat right where you are when tapped, can be dragged to the other side and
// remembers it, gets excited when asked, walks over now and then to say hi (and that can be
// turned off), reads answers aloud when that's on, and explains the microphone first.
// Run: node tests/e2e/buddy.mjs
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  for (const [w, h, tag] of [
    [390, 844, "phone"],
    [820, 1180, "iPad"],
  ]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) =>
      r.fulfill({
        json: {
          data: { content: '<p><span class="v" data-number="1">1</span>In the beginning was the Word.</p>' },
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
            name: "Mary",
            buddyMet: true,
            show: { buddyvisits: true },
            buddyName: "Buddy",
          }),
        );
      Math.random = () => 0.6; // his visit asks if they're wondering anything (not a game or a check-in)
      // Pretend speech so read-aloud can be checked.
      window.__said = [];
      Object.defineProperty(window, "speechSynthesis", {
        configurable: true,
        value: {
          speak: (u) => {
            window.__said.push(u.text);
            setTimeout(() => u.onend && u.onend(), 50);
          },
          cancel() {},
          getVoices: () => [],
          addEventListener() {},
        },
      });
      window.SpeechSynthesisUtterance = function (t) {
        this.text = t;
      };
    });
    const page = await ctx.newPage();
    await page.clock.install({ time: new Date("2026-10-20T14:00:00") });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(site.url);
    await page.waitForTimeout(900);
    const box = () =>
      page.$eval(".buddy", (b) => {
        const r = b.getBoundingClientRect();
        return {
          l: r.left,
          r: r.right,
          t: r.top,
          b: r.bottom,
          shown: getComputedStyle(b).display !== "none",
        };
      });
    const tabTop = await page.$eval(".tabbar", (t) => t.getBoundingClientRect().top);
    // On Home he has a seat on the Read the Bible card (buddybar.mjs checks it). This is his usual corner.
    await page.evaluate(() => document.querySelector(".tabbar [data-view=notes]").click());
    await page.waitForTimeout(700);
    let b = await box();
    check(`${tag}: buddy is showing`, b.shown);
    // Phones: above the bottom bar. iPad: the menu is a rail on the left, so he has the full height.
    const lastBtn = await page.$eval(
      ".tabbar",
      (t) => [...t.querySelectorAll("button")].pop().getBoundingClientRect().bottom,
    );
    const railR = await page.$eval(".tabbar", (t) => t.getBoundingClientRect().right);
    check(
      `${tag}: buddy never sits on the menu buttons`,
      tag === "phone" ? b.b <= tabTop : b.t >= lastBtn && b.b <= 1180,
      `${JSON.stringify(b)} vs ${tabTop}`,
    );
    if (tag === "iPad")
      check(
        "iPad: he rests in the side menu, off the page",
        b.r <= railR + 1,
        `${JSON.stringify(b)} rail ${railR}`,
      );
    check(
      `${tag}: buddy is easy to see but not in the way`,
      tag === "phone" ? b.r - b.l <= 100 && b.b - b.t >= 108 : b.r - b.l <= 90 && b.b - b.t >= 100,
      `${b.r - b.l}`,
    );
    // While reading he's small, at the right, so the Bible text keeps the whole width.
    await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
    await page.waitForTimeout(400);
    const small = await box();
    check(
      `${tag}: while reading he stays out of the text`,
      small.r - small.l <= 78 && small.l > (await page.evaluate(() => innerWidth)) * 0.4,
      JSON.stringify(small),
    );
    await page.evaluate(() => document.querySelector(".tabbar [data-view=home]").click());
    await page.waitForTimeout(400);
    check(
      `${tag}: he sits quietly until someone talks to him`,
      await page.$eval(".buddy", (el) => el.classList.contains("sitting")),
    );
    // Now and then he walks over to say hi.
    for (let i = 0; i < 300 && (await page.$eval(".buddy-say", (el) => el.hidden)); i++)
      await page.clock.runFor(2000);
    check(
      `${tag}: now and then he walks over and asks if they're wondering anything`,
      await page.$eval(".buddy-say", (el) => !el.hidden && el.textContent.length > 5),
      await page.$eval(".buddy-say", (el) => el.textContent),
    );
    check(
      `${tag}: they can answer him yes or not now`,
      (await page.$eval(".buddy-say .bs-yes", (b) => b.offsetParent !== null)) &&
        (await page.$eval(".buddy-say .bs-no", (b) => b.offsetParent !== null)),
    );
    await page.$eval(".buddy-say .bs-no", (b) => b.click());
    await page.clock.runFor(300);
    check(
      `${tag}: "not now" gets a cheerful okay`,
      /Okie|Sure thing|Okay|No problem/.test(await page.$eval(".buddy-say", (el) => el.textContent)) &&
        (await page.$eval(".buddy-say .bs-acts", (a) => a.hidden)),
      await page.$eval(".buddy-say", (el) => el.textContent),
    );
    await page.clock.runFor(4000);
    await page.waitForTimeout(200);
    check(
      `${tag}: then he goes back and the bubble goes away`,
      await page.$eval(".buddy-say", (el) => el.hidden),
    );
    // Tap him on Home: he stands up and the chat opens right here, without leaving the page.
    await page.tap(".buddy");
    await page.waitForTimeout(600);
    check(
      `${tag}: tapping him opens the chat right where you are`,
      (await page.$eval("#chatSheet", (d) => d.open)) &&
        (await page.$eval("#view-read", (v) => v.hidden)) &&
        Boolean(await page.$("#chatSheet #partnerQ")),
    );
    check(
      `${tag}: the tap that opened it doesn't press anything inside`,
      (await page.$$("dialog[open]")).length === 1,
    );
    check(
      `${tag}: he stands up while chatting`,
      await page.$eval(".buddy", (el) => !el.classList.contains("sitting")),
    );
    await page.$eval("#chatSheetClose", (b) => b.click());
    await page.waitForTimeout(300);
    check(
      `${tag}: closing puts the chat back under the chapter`,
      Boolean(await page.$("#partnerBox #partnerQ")),
    );
    // Drag him anywhere; he floats right there, and stays there after reopening.
    const s = await box();
    await page.mouse.move(s.l + 20, s.t + 30);
    await page.mouse.down();
    const railRight = tag === "phone" ? 0 : railR;
    const dy = s.t > 400 ? -170 : 230; // up from his corner, or down from his seat on Home
    await page.mouse.move(railRight + 140, s.t + dy, { steps: 8 });
    await page.mouse.up();
    await page.waitForTimeout(400);
    b = await box();
    const put = { l: railRight + 120, t: s.t + dy - 30 };
    check(
      `${tag}: he floats exactly where he's put, even mid-page`,
      Math.abs(b.l - put.l) < 4 && Math.abs(b.t - put.t) < 4,
      JSON.stringify({ b, put }),
    );
    check(`${tag}: dragging doesn't open anything`, !(await page.$("dialog[open]")));
    await page.reload();
    await page.waitForTimeout(900);
    b = await box();
    check(
      `${tag}: remembers where he was put`,
      Math.abs(b.l - put.l) < 6 && Math.abs(b.t - put.t) < 6,
      JSON.stringify({ b, put }),
    );
    // Ask something: he gets excited.
    await page.clock.runFor(1000);
    await page.tap(".buddy");
    await page.waitForTimeout(500);
    await page.fill("#partnerQ", "What does Word mean here?");
    await page.evaluate(() => {
      window.open = () => null;
    });
    await page.evaluate(() => {
      window.__waits = [];
      new MutationObserver((m) =>
        m.forEach((x) =>
          x.addedNodes.forEach((n) => n.classList?.contains("typing") && window.__waits.push(n.textContent)),
        ),
      ).observe(document.querySelector("#chatLog"), { childList: true });
    });
    await page.click("#partnerGo");
    await page.waitForTimeout(100);
    check(
      `${tag}: he gets excited when asked`,
      await page.$eval(".buddy", (el) => el.classList.contains("excited")),
    );
    check(
      `${tag}: he says he can find something`,
      /find|look|know where/i.test(await page.evaluate(() => window.__waits.join(" "))),
      await page.evaluate(() => window.__waits.join(" ")),
    );
    await page.clock.runFor(3000);
    await page.waitForTimeout(300);
    await page.fill("#partnerQ", "My grandma died last week. Where is she now?");
    await page.click("#partnerGo");
    await page.waitForTimeout(100);
    check(
      `${tag}: a sad question gets a caring face, not a happy hop`,
      (await page.$eval(
        ".buddy",
        (el) => el.classList.contains("caring") && !el.classList.contains("excited"),
      )) && (await page.$eval("#chatSheet .buddy-inline", (el) => el.classList.contains("caring"))),
    );
    // Tell him to do something and he really does it, right away, out where you can see him.
    await page.clock.runFor(9000);
    await page.waitForTimeout(200);
    const before = await page.$$eval("#chatLog .chat-row.them", (r) => r.length);
    await page.fill("#partnerQ", "Can you jump rope?");
    // If he was sitting he stands up first (about half a second), then starts.
    await page.click("#partnerGo");
    await page.clock.runFor(700);
    await page.waitForTimeout(100);
    check(
      `${tag}: asked to jump rope, he does it`,
      await page.$eval(".buddy", (el) => el.classList.contains("roping")),
    );
    const side = await page.$eval("#chatSheet", (d) => d.classList.contains("side"));
    const lastLine = () => page.$eval("#chatLog .chat-row.them:last-child", (r) => r.textContent);
    if (side)
      check(
        `${tag}: beside the chat, he does it there too`,
        (await page.$eval("#chatSheet", (d) => d.open)) &&
          (await page.$eval("#chatSheet .buddy-inline", (el) => el.classList.contains("roping"))),
      );
    else
      check(`${tag}: the chat steps aside so he can be seen`, await page.$eval("#chatSheet", (d) => !d.open));
    check(
      `${tag}: he says so, without asking the helper`,
      /rope|skip|feet/i.test(
        side ? await lastLine() : await page.$eval(".buddy-say", (el) => el.textContent),
      ) && (await page.$$eval("#chatLog .chat-row.them", (r) => r.length)) === before + 1,
    );
    await page.clock.runFor(5000);
    await page.waitForTimeout(100);
    check(`${tag}: then he stops`, await page.$eval(".buddy", (el) => !el.classList.contains("roping")));
    await page.clock.runFor(3000);
    if (!side) {
      await page.tap(".buddy");
      await page.waitForTimeout(500);
    }
    await page.fill("#partnerQ", "Buddy, dance!");
    await page.click("#partnerGo");
    await page.clock.runFor(400);
    await page.waitForTimeout(100);
    check(
      `${tag}: he dances when asked`,
      await page.$eval(".buddy", (el) => el.classList.contains("dancing")),
    );
    await page.clock.runFor(6000);
    if (!side) {
      await page.tap(".buddy");
      await page.waitForTimeout(500);
    }
    // The read-aloud switch beside the chat box.
    await page.click("#partnerSpeak");
    check(
      `${tag}: read answers aloud turns on`,
      (await page.getAttribute("#partnerSpeak", "aria-pressed")) === "true",
    );
    await page.reload();
    await page.waitForTimeout(800);
    check(
      `${tag}: read aloud stays on`,
      (await page.getAttribute("#partnerSpeak", "aria-pressed")) === "true",
    );
    // Can be turned off in the ⋮ menu.
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem("bible-study:v1"));
      s.show = { buddy: false };
      localStorage.setItem("bible-study:v1", JSON.stringify(s));
    });
    await page.reload();
    await page.waitForTimeout(800);
    check(`${tag}: can be turned off`, !(await box()).shown);
    await page.evaluate(() => document.querySelector(".tabbar [data-view=settings]").click());
    await page.waitForTimeout(300);
    check(
      `${tag}: Settings has his on and off switches`,
      (await page.$$("#buddyToggles input[type=checkbox]")).length >= 2 &&
        Boolean(await page.$("[data-buddy-feat=buddy]")) &&
        Boolean(await page.$("[data-buddy-feat=buddyvisits]")),
    );
    await page.evaluate((s) => {
      for (let d = document.querySelector(s); d; d = d.parentElement?.closest("details"))
        if (d.matches("details")) d.open = true;
    }, "#buddyNameInput");
    await page.waitForTimeout(100);
    await page.fill("#buddyNameInput", "Sparky");
    check(
      `${tag}: each person can name their buddy`,
      /Ask Sparky anything/.test(await page.textContent("#chatSheet h2")),
    );
    check(`${tag}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
  // The first time on Home he waves and says who he is: once ever, in his bubble, no window.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Text</p>" } } }));
    await ctx.addInitScript(() => {
      if (!localStorage.getItem("bible-study:v1"))
        localStorage.setItem(
          "bible-study:v1",
          JSON.stringify({
            apiBibleKey: "k",
            nasbBibleId: "x",
            setup: { done: true },
            newsOff: true,
            name: "Grandma",
            buddyName: "Pip",
          }),
        );
    });
    const page = await ctx.newPage();
    await page.clock.install({ time: new Date("2026-10-20T08:00:00") });
    await page.goto(site.url);
    await page.waitForTimeout(900);
    check(
      "opening: Home has no good morning, just the app",
      !/good (morning|afternoon|evening)|grandma/i.test(await page.textContent("#homeView")),
    );
    let waved = false;
    for (let i = 0; i < 20 && (await page.$eval(".buddy-say", (el) => el.hidden)); i++) {
      await page.clock.runFor(500);
      waved ||= await page.$eval(".buddy", (b) => b.classList.contains("waving"));
    }
    check(
      "meeting: he waves and says who he is",
      waved && /I'm Pip, your study buddy/.test(await page.textContent(".buddy-say")),
      await page.textContent(".buddy-say"),
    );
    const m = await page.$eval(".buddy-say", (el) => {
      const r = el.getBoundingClientRect();
      return { l: r.left, r: r.right, t: r.top };
    });
    check(
      "meeting: just a bubble, whole on the screen, nothing blocked",
      !(await page.$("dialog[open]")) && m.l >= 0 && m.r <= 390 && m.t >= 0,
      JSON.stringify(m),
    );
    const clear = () =>
      page.evaluate(() => {
        const b = document.querySelector(".buddy .buddy-body").getBoundingClientRect();
        return [
          ...document.querySelectorAll(
            "#homeBooks strong, #homeBooks small, #homeBooks svg, #resumeBtn strong, #resumeBtn small, .dy-text",
          ),
        ].every((t) => {
          const r = t.getBoundingClientRect();
          return r.right <= b.left || r.left >= b.right || r.bottom <= b.top || r.top >= b.bottom;
        });
      });
    check("phone: he isn't on top of Home's big buttons or the verse of the day", await clear());
    await page.clock.runFor(14000);
    check("meeting: the bubble goes away by itself", await page.$eval(".buddy-say", (el) => el.hidden));
    await page.reload();
    await page.waitForTimeout(500);
    let again = "";
    for (let i = 0; i < 60; i++) {
      await page.clock.runFor(1000);
      again += await page.$eval(".buddy-say", (el) => (el.hidden ? "" : el.textContent));
    }
    check(
      "meeting: once ever, and no hello by name when they come back",
      !/study buddy|good morning/i.test(again),
      again,
    );
    await ctx.close();
  }
  // They go to the Bible while he's still saying hello: his bubble gets out of the way.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Text</p>" } } }));
    await ctx.addInitScript(() =>
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({
          apiBibleKey: "k",
          nasbBibleId: "x",
          setup: { done: true },
          newsOff: true,
        }),
      ),
    );
    const page = await ctx.newPage();
    await page.goto(site.url);
    await page.waitForSelector(".buddy-say:not([hidden])", { timeout: 9000 });
    await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
    await page.waitForTimeout(700);
    check("meeting: never over the Bible text", await page.$eval(".buddy-say", (el) => el.hidden));
    await ctx.close();
  }
  // Sometimes he asks them to play Bible Spin with him.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Text</p>" } } }));
    await ctx.addInitScript(() => {
      Math.random = () => 0.1;
      if (!localStorage.getItem("bible-study:v1"))
        localStorage.setItem(
          "bible-study:v1",
          JSON.stringify({
            apiBibleKey: "k",
            nasbBibleId: "x",
            setup: { done: true },
            name: "Mary",
            buddyMet: true,
            show: { buddyvisits: true },
            buddyName: "Pip",
          }),
        );
    });
    const page = await ctx.newPage();
    await page.clock.install({ time: new Date("2026-10-20T14:00:00") });
    await page.goto(site.url);
    await page.waitForTimeout(900);
    for (let i = 0; i < 300 && (await page.$eval(".buddy-say", (el) => el.hidden)); i++)
      await page.clock.runFor(2000);
    check(
      "play: now and then he asks them to play Bible Spin",
      /Bible Spin|play|Spin/i.test(await page.textContent(".buddy-say .bs-words")) &&
        /Let's play/.test(await page.textContent(".buddy-say .bs-yes")),
    );
    await page.$eval(".buddy-say .bs-yes", (b) => b.click());
    await page.clock.runFor(1500);
    check(
      "play: yes takes them straight to choosing how tough he plays",
      (await page.$eval("dialog.quest", (d) => d.open)) &&
        Boolean(await page.$("dialog.quest [data-lv]")) &&
        /How tough should Pip be/.test(await page.textContent("dialog.quest")),
    );
    await ctx.close();
  }
  // His tricks, his nap when nobody's around, and his voice switch.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Text</p>" } } }));
    await ctx.addInitScript(() => {
      Math.random = () => 0.1;
      if (!localStorage.getItem("bible-study:v1"))
        localStorage.setItem(
          "bible-study:v1",
          JSON.stringify({
            apiBibleKey: "k",
            nasbBibleId: "x",
            setup: { done: true },
            name: "Mary",
            buddyMet: true,
            show: { buddyvisits: true },
            buddyName: "Buddy",
            buddyVisitLog: { day: new Date().toISOString().slice(0, 10), n: 9 },
          }),
        );
    });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(e.message));
    await page.clock.install({ time: new Date("2026-10-20T14:00:00") });
    await page.goto(site.url);
    await page.waitForTimeout(900);
    const seen = new Set();
    for (let i = 0; i < 40; i++) {
      await page.clock.runFor(5000);
      for (const c of await page.$eval(".buddy", (b) => [...b.classList])) seen.add(c);
      if (seen.has("sleeping")) break;
    }
    check(
      "tricks: he does things on his own (cartwheels, strolls, thinking, Yay!)",
      ["cartwheel", "strolling", "pondering", "yay", "reading"].some((c) => seen.has(c)),
      [...seen].join(" "),
    );
    for (let i = 0; i < 40 && !(await page.$eval(".buddy", (b) => b.classList.contains("sleeping"))); i++)
      await page.clock.runFor(5000);
    check(
      "nap: he lies down for a nap when nobody's been around",
      (await page.$eval(".buddy", (b) => b.classList.contains("sleeping"))) &&
        /z z z/.test(await page.textContent(".buddy-pop")),
    );
    await page.mouse.click(200, 200); // on the header picture, which opens nothing
    await page.clock.runFor(300);
    check(
      "nap: a tap anywhere wakes him up",
      !(await page.$eval(".buddy", (b) => b.classList.contains("sleeping"))),
    );
    await page.evaluate(() => document.querySelector(".tabbar [data-view=settings]").click());
    await page.clock.runFor(500);
    check(
      "voice: a switch to have him talk out loud, off to start",
      await page.$eval('[data-buddy-feat="buddyvoice"]', (i) => !i.checked),
    );
    await page.click('details[data-group="sg-buddy"] > summary');
    await page.clock.runFor(500);
    check(
      "name box: big and easy to type in",
      await page.$eval(
        "#buddyNameInput",
        (i) => i.getBoundingClientRect().height >= 48 && i.getBoundingClientRect().width >= 240,
      ),
    );
    await page.selectOption("#buddySize", "big");
    await page.clock.runFor(500);
    check(
      "size: he can be made bigger, and stays on the screen",
      await page.$eval(".buddy", (b) => {
        const r = b.getBoundingClientRect();
        return b.offsetWidth === 150 && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight;
      }),
    );
    check("tricks: no page errors", !errs.length, errs.join(" | "));
    await ctx.close();
  }
  // Time of day, check-ins, moods over his head, thank-yous and celebrations.
  {
    const setupStore = (extra = {}) =>
      JSON.stringify({
        apiBibleKey: "k",
        nasbBibleId: "x",
        setup: { done: true },
        name: "Mary",
        buddyMet: true,
        show: { buddyvisits: true },
        buddyName: "Buddy",
        last: { book: "JHN", chapter: 11 },
        ...extra,
      });
    const open = async (
      time,
      extra,
      html = '<p><span class="v" data-number="1">1</span>Jesus wept. They mourned with sorrow and tears and grief, weeping at the death.</p>',
    ) => {
      const ctx = await browser.newContext({ viewport: { width: 820, height: 1180 } });
      await ctx.route(/js\/config\.js/, (r) =>
        r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
      );
      await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: html } } }));
      await ctx.addInitScript((st) => {
        if (!localStorage.getItem("bible-study:v1")) localStorage.setItem("bible-study:v1", st);
      }, setupStore(extra));
      const page = await ctx.newPage();
      const errs = [];
      page.on("pageerror", (e) => errs.push(e.message));
      await page.clock.install({ time: new Date(time) });
      await page.goto(site.url);
      await page.waitForTimeout(900);
      return { ctx, page, errs };
    };
    let { ctx, page, errs } = await open("2026-10-20T08:00:00");
    let sun = "";
    for (let i = 0; i < 30 && !/☀️/.test(sun); i++) {
      await page.clock.runFor(2000);
      sun += await page.textContent(".buddy-pop");
    }
    check(
      "time: a little sun in the morning, and no words",
      /☀️/.test(sun) && (await page.$eval(".buddy-say", (el) => el.hidden)),
      sun,
    );
    // A sad chapter: a little cloud over his head.
    await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
    await page.clock.runFor(3500);
    check(
      "mood: a cloud over his head for a sad chapter",
      /☁️/.test(await page.textContent(".buddy-pop")) &&
        (await page.$eval(".buddy-pop", (p) => p.classList.contains("on"))),
      await page.textContent(".buddy-pop"),
    );
    // A thank-you: hearts.
    await page.evaluate(() => {
      document.querySelector("#partnerBox").open = true;
    });
    await page.clock.runFor(8000);
    await page.fill("#partnerQ", "Thank you!");
    await page.evaluate(() => document.querySelector("#partnerGo").click());
    await page.clock.runFor(300);
    check("thanks: a thank-you gets hearts", /💕/.test(await page.textContent(".buddy-pop")));
    check("moods: no page errors", !errs.length, errs.join(" | "));
    await ctx.close();
    ({ ctx, page, errs } = await open("2026-10-20T22:30:00"));
    await page.evaluate(() => document.querySelector(".tabbar [data-view=settings]").click());
    await page.clock.runFor(30000);
    for (let i = 0; i < 12 && !(await page.$eval(".buddy", (b) => b.classList.contains("sleeping"))); i++)
      await page.clock.runFor(10000);
    check(
      "time: late at night he falls asleep quickly",
      await page.$eval(".buddy", (b) => b.classList.contains("sleeping")),
    );
    await ctx.close();
    // A check-in, with his own answers.
    ({ ctx, page, errs } = await open(
      "2026-10-20T14:00:00",
      { show: { games: false, buddyvisits: true } },
      "<p>Text</p>",
    ));
    await page.evaluate(() => {
      Math.random = () => 0.05;
    });
    await page.evaluate(() => document.querySelector(".tabbar [data-view=settings]").click());
    for (let i = 0; i < 300 && (await page.$eval(".buddy-say", (el) => el.hidden)); i++)
      await page.clock.runFor(2000);
    const words = await page.textContent(".buddy-say .bs-words");
    check(
      "check-in: he gently asks how they're doing",
      /gotten out of the house/.test(words) &&
        /Yes, I did/.test(await page.textContent(".bs-yes")) &&
        /Not yet/.test(await page.textContent(".bs-no")),
      words,
    );
    await page.click(".bs-yes");
    await page.clock.runFor(300);
    check("check-in: he answers kindly", /Fresh air/.test(await page.textContent(".buddy-say")));
    // Typing somewhere: his bubble gets out of the way.
    await page.clock.runFor(4000);
    await page.evaluate(() => (window.__bud = 1));
    check("check-ins: no page errors", !errs.length, errs.join(" | "));
    await ctx.close();
    // Near Christmas he asks if they'd like the Christmas look, and takes "no" for an answer.
    ({ ctx, page, errs } = await open(
      "2026-12-08T14:00:00",
      { show: { games: false, buddyvisits: true } },
      "<p>Text</p>",
    ));
    await page.evaluate(() => document.querySelector(".tabbar [data-view=settings]").click());
    for (let i = 0; i < 300 && (await page.$eval(".buddy-say", (el) => el.hidden)); i++)
      await page.clock.runFor(2000);
    check(
      "season: near Christmas he offers the Christmas look",
      /Christmas/.test(await page.textContent(".buddy-say .bs-words")) &&
        /No thanks/.test(await page.textContent(".bs-no")),
    );
    await page.click(".bs-no");
    await page.clock.runFor(300);
    check(
      "season: no means no, and he won't ask again this year",
      /Okie/.test(await page.textContent(".buddy-say")) &&
        (await page.evaluate(
          () =>
            JSON.parse(localStorage.getItem("bible-study:v1")).seasonAsked["christmas-2026"] === true &&
            JSON.parse(localStorage.getItem("bible-study:v1")).style !== "christmas",
        )),
    );
    check("season: no page errors", !errs.length, errs.join(" | "));
    await ctx.close();
  }
  // While reading, his words never pop up over the Bible; they wait for another screen.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Text</p>" } } }));
    await ctx.addInitScript(() => {
      if (!localStorage.getItem("bible-study:v1"))
        localStorage.setItem(
          "bible-study:v1",
          JSON.stringify({
            apiBibleKey: "k",
            nasbBibleId: "x",
            setup: { done: true },
            name: "Mary",
            buddyMet: true,
            show: { buddyvisits: true },
            buddyName: "Buddy",
          }),
        );
    });
    const page = await ctx.newPage();
    await page.clock.install({ time: new Date("2026-10-20T14:00:00") });
    await page.goto(site.url);
    await page.waitForTimeout(900);
    await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
    let popped = false;
    for (let i = 0; i < 300 && !popped; i++) {
      await page.clock.runFor(2000);
      popped = !(await page.$eval(".buddy-say", (el) => el.hidden));
    }
    check("reading: his talk bubble never pops up over the Bible", !popped);
    await page.evaluate(() => document.querySelector(".tabbar [data-view=home]").click());
    for (let i = 0; i < 60 && !popped; i++) {
      await page.clock.runFor(2000);
      popped = !(await page.$eval(".buddy-say", (el) => el.hidden));
    }
    check("reading: he says hi once they're on another screen", popped);
    await ctx.close();
  }
  // Microphone: explained before the device asks, and a kind way back if it was refused.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Text</p>" } } }));
    await ctx.addInitScript(() => {
      if (!localStorage.getItem("bible-study:v1"))
        localStorage.setItem(
          "bible-study:v1",
          JSON.stringify({ apiBibleKey: "k", nasbBibleId: "x", setup: { done: true } }),
        );
      window.__starts = 0;
      window.SpeechRecognition = window.webkitSpeechRecognition = function () {
        this.start = () => {
          window.__starts++;
          setTimeout(() => this.onerror?.({ error: "not-allowed" }), 30);
        };
        this.stop = () => {};
      };
    });
    const page = await ctx.newPage();
    await page.goto(site.url);
    await page.waitForTimeout(800);
    await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
    await page.evaluate(() => {
      document.querySelector("#partnerBox").open = true;
    });
    await page.click("#partnerMic");
    await page.waitForTimeout(200);
    check(
      "mic: explained before the device asks",
      /will ask if Bible Study may use the microphone/.test(await page.textContent(".mic-sheet")) &&
        (await page.evaluate(() => window.__starts)) === 0,
    );
    await page.click("#micOk");
    await page.waitForTimeout(300);
    check(
      "mic: listening starts right after OK",
      (await page.evaluate(() => window.__starts)) === 1,
      String(await page.evaluate(() => window.__starts)),
    );
    check(
      "mic: refused shows how to turn it on, and that typing works",
      /Website Settings/.test(await page.textContent(".mic-sheet")) &&
        (await page.$eval(".mic-sheet", (d) => d.open)),
    );
    await ctx.close();
  }
  // Microphone: whatever the device does, it never stays stuck, and the words show up.
  for (const [w, h, tag] of [
    [390, 844, "phone"],
    [820, 1180, "iPad"],
  ]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true });
    await ctx.route(/js\/config\.js/, (r) =>
      r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
    );
    await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: "<p>Text</p>" } } }));
    await ctx.addInitScript(() => {
      localStorage.setItem(
        "bible-study:v1",
        JSON.stringify({
          apiBibleKey: "k",
          nasbBibleId: "x",
          setup: { done: true },
          buddyMet: true,
          micExplained: true,
          name: "Mary",
          buddyName: "Buddy",
        }),
      );
      window.__recs = [];
      window.__said = [];
      window.SpeechRecognition = window.webkitSpeechRecognition = function () {
        this.calls = [];
        this.start = () => this.calls.push("start");
        this.stop = () => this.calls.push("stop");
        this.abort = () => this.calls.push("abort");
        window.__recs.push(this);
      };
      Object.defineProperty(window, "speechSynthesis", {
        configurable: true,
        value: {
          speak: (u) => {
            window.__said.push(u.text);
            setTimeout(() => u.onend && u.onend(), 50);
          },
          cancel() {},
          getVoices: () => [],
          addEventListener() {},
        },
      });
      window.SpeechSynthesisUtterance = function (t) {
        this.text = t;
      };
      window.__hear = (...lines) =>
        window.__recs.at(-1).onresult({ results: lines.map((t) => [{ transcript: t }]) });
    });
    const page = await ctx.newPage();
    await page.clock.install({ time: new Date("2026-10-20T14:00:00") });
    const errs = [];
    page.on("pageerror", (e) => errs.push(e.message));
    await page.goto(site.url);
    await page.waitForTimeout(800);
    await page.tap(".buddy");
    await page.waitForTimeout(600);
    await page.clock.runFor(600);
    const red = () => page.$eval("#partnerMic", (b) => b.classList.contains("on"));
    const q = () => page.inputValue("#partnerQ");
    const calls = () => page.evaluate(() => window.__recs.at(-1).calls.join());
    // Starts, then nothing ever comes: no words, no error, no end (iPhone, from the Home Screen).
    await page.click("#partnerMic");
    check(`${tag} mic: red while listening`, await red());
    await page.evaluate(() => window.__recs.at(-1).onstart());
    await page.clock.runFor(8500);
    check(
      `${tag} mic: hears nothing, so it lets go by itself`,
      !(await red()) && /abort/.test(await calls()),
      await calls(),
    );
    check(
      `${tag} mic: says so kindly, with the keyboard's microphone as another way`,
      /couldn't hear you.*microphone.*on the keyboard/s.test(await page.textContent("#chatLog .notice")),
    );
    if (process.env.SHOT) {
      await page.waitForTimeout(200);
      await page.screenshot({ path: `${process.env.SHOT}/${tag}-help.png` });
    }
    await page.click("#chatLog .kbd-open");
    check(
      `${tag} mic: one big button puts them in the typing box`,
      await page.evaluate(() => document.activeElement.id === "partnerQ"),
    );
    await page.fill("#partnerQ", "typed");
    check(`${tag} mic: typing still works after that`, (await q()) === "typed");
    await page.click("#partnerMic");
    await page.clock.runFor(15500);
    check(`${tag} mic: never even starts, and still lets go`, !(await red()));
    check(`${tag} mic: only one note about it, not a pile`, (await page.$$("#chatLog .notice")).length === 1);
    // It works: words show as they're said, typing in the middle is kept, and it ends well.
    await page.fill("#partnerQ", "");
    await page.click("#partnerMic");
    await page.evaluate(() => {
      window.__recs.at(-1).onstart();
      window.__hear("who");
      window.__hear("who was");
    });
    check(`${tag} mic: words show while they're said, once each`, (await q()) === "who was", await q());
    await page.fill("#partnerQ", "Who was King");
    await page.evaluate(() => window.__hear("who was", "David"));
    check(`${tag} mic: typing in the middle is kept`, (await q()) === "Who was King David", await q());
    await page.click("#partnerMic");
    await page.evaluate(() => window.__hear("who was", "David's son"));
    check(
      `${tag} mic: stopping keeps the last words`,
      !(await red()) && (await q()) === "Who was King David's son",
      await q(),
    );
    await page.clock.runFor(3000);
    check(
      `${tag} mic: and the microphone is let go even if the device never says it ended`,
      /stop,abort/.test(await calls()),
      await calls(),
    );
    // Sending while it listens.
    await page.fill("#partnerQ", "");
    await page.click("#partnerMic");
    await page.evaluate(() => window.__hear("thank you"));
    await page.click("#partnerGo");
    await page.evaluate(() => window.__hear("thank you", "again"));
    check(
      `${tag} mic: sending stops it, and late words don't refill the box`,
      !(await red()) && (await q()) === "",
      await q(),
    );
    // The speaker button does something you can hear and see.
    await page.evaluate(() => {
      window.__said = [];
    });
    const newest = await page.$$eval(
      "#chatLog .chat-row.them:not(.notice) .chat-bubble",
      (r) => r.at(-1).textContent,
    );
    await page.click("#partnerSpeak");
    check(
      `${tag} speaker: reads his newest message right away`,
      (await page.evaluate(() => window.__said.join())) === newest,
      await page.evaluate(() => window.__said.join()),
    );
    check(
      `${tag} speaker: and says what it does`,
      /read my answers out loud/.test(await page.textContent("#chatLog .notice")),
    );
    if (process.env.SHOT) {
      await page.clock.runFor(800);
      await page.screenshot({ path: `${process.env.SHOT}/${tag}.png` });
    }
    await page.click("#partnerMic");
    check(`${tag} mic: works with read aloud on`, await red());
    await page.click("#chatSheetClose");
    await page.waitForTimeout(200);
    check(`${tag} mic: closing the chat stops it`, !(await red()));
    check(`${tag} mic: no page errors`, !errs.length, errs.join(" | "));
    await ctx.close();
  }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
