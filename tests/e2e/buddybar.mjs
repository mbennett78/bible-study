// The study buddy can be put anywhere, toolbars included. On the top bar, a phone's bottom buttons
// and the iPad's side menu he sits small where he's dropped, stays there, can be picked up again,
// and the buttons he sits on still work.
import { chromium, serve, check, finish } from "./harness.mjs";

const site = await serve();
const browser = await chromium.launch();

// Opens the app on one screen size, with the handful of things each check needs.
async function open(width, height, more = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: true });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  await ctx.route(/api\.bible/, (r) =>
    r.fulfill({ json: { data: { content: "<p>Text of the chapter. </p>".repeat(80) } } }),
  );
  await ctx.addInitScript((extra) => {
    if (localStorage.getItem("bible-study:v1")) return;
    localStorage.setItem(
      "bible-study:v1",
      JSON.stringify({
        apiBibleKey: "k",
        nasbBibleId: "x",
        setup: { done: true },
        buddyMet: true,
        newsOff: true,
        ...extra,
      }),
    );
  }, more);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(site.url);
  await page.waitForTimeout(900);
  const box = (q = ".buddy") =>
    page.$eval(q, (el) => {
      const r = el.getBoundingClientRect();
      return {
        l: r.left,
        r: r.right,
        t: r.top,
        b: r.bottom,
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
      };
    });
  // Drags him by the chest to a spot on the screen.
  const drag = async (x, y) => {
    const b = await box();
    await page.mouse.move(b.x, b.t + (b.b - b.t) * 0.55);
    await page.mouse.down();
    await page.mouse.move(x, y, { steps: 8 });
    await page.mouse.up();
    await page.waitForTimeout(300);
    return box();
  };
  const button = (view) => box(`.tabbar [data-view=${view}]`);
  const inside = (b, bar) =>
    b.l >= bar.l - 1 && b.r <= bar.r + 1 && b.t >= bar.t - 2 && b.b <= bar.b + 2 && b.l >= 0 && b.t >= 0;
  return { ctx, page, errors, box, drag, button, inside };
}

// Taps his feet, over the button named `view`, and says which page is showing after.
async function tapFeet(page, box) {
  const b = await box();
  await page.touchscreen.tap(b.x, b.b - 6);
  await page.waitForTimeout(400);
  return page.evaluate(() => document.body.dataset.view);
}

const phone = async () => {
  const { ctx, page, errors, box, drag, button, inside } = await open(390, 844);
  const notes = await button("notes");
  let b = await drag(notes.x, notes.y);
  check("phone: he sits on the bottom buttons", inside(b, await box(".tabbar")), JSON.stringify(b));
  check("phone: right where he's dropped", Math.abs(b.x - notes.x) < 4, `${b.x} vs ${notes.x}`);
  check("phone: dropping him opens nothing", !(await page.$("dialog[open]")));
  await page.reload();
  await page.waitForTimeout(900);
  const again = await box();
  check("phone: he's still there next time", Math.abs(again.x - b.x) < 3 && Math.abs(again.y - b.y) < 3);
  check("phone: the button under him still works", (await tapFeet(page, box)) === "notes");
  const face = await box(".buddy .buddy-head");
  await page.touchscreen.tap(face.x, face.y);
  await page.waitForTimeout(500);
  check("phone: a tap on his face opens the chat", Boolean(await page.$("dialog[open]")));
  await page.evaluate(() => document.querySelector("dialog[open]")?.close());
  // Turned sideways he's still whole, and still on the buttons.
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(500);
  b = await box();
  check("phone sideways: still on the bottom buttons", inside(b, await box(".tabbar")), JSON.stringify(b));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(500);
  b = await drag(30, 28);
  check("phone: he sits on the top bar", inside(b, await box(".topbar")), JSON.stringify(b));
  b = await drag(200, 420);
  check("phone: picked up again, he goes back on the page at his own size", b.r - b.l > 60 && b.t > 200);
  check("phone: no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
};

const reading = async () => {
  const { ctx, page, errors, box, drag } = await open(390, 844);
  await page.click(".tabbar [data-view=read]");
  await page.waitForTimeout(900);
  await drag(200, 815);
  const seen = () => page.$eval(".buddy", (el) => getComputedStyle(el).opacity);
  check("reading: he's on the bottom buttons", (await seen()) === "1", await seen());
  await page.evaluate(() => document.body.classList.add("bars-away"));
  await page.waitForTimeout(500);
  check("reading: he stays when the buttons slide away", Number(await seen()) > 0.5, await seen());
  let b = await drag(300, 815);
  check("reading: and can still be moved there", b.b <= 844 && b.t >= 770 && Math.abs(b.x - 300) < 4);
  await page.evaluate(() => document.body.classList.remove("bars-away"));
  await page.waitForTimeout(500);
  b = await box();
  check("reading: in the same place when they're back", (await seen()) === "1" && Math.abs(b.x - 300) < 4);
  check("reading: no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
};

// The side margins, on a phone, a folding phone opened and closed, and an iPad: he goes all the way
// to the edge, small while someone reads, and stays there on other pages and next time.
const margins = async () => {
  for (const [tag, width, height] of [
    ["phone", 390, 844],
    ["foldable open", 626, 890],
    ["foldable closed", 430, 626],
    ["iPad", 774, 1080],
  ]) {
    const { ctx, page, errors, box, drag } = await open(width, height);
    await page.click(".tabbar [data-view=read]");
    await page.waitForTimeout(900);
    const y = height * 0.5;
    let b = await drag(width - 4, y);
    check(`${tag}: he sits in the right margin while reading`, b.r >= width - 1, JSON.stringify(b));
    check(`${tag}: small there, off the words`, b.r - b.l <= 60, `${b.r - b.l}`);
    // Put to rest while someone scrolls, he still doesn't fade into the border's picture.
    const front = await page.evaluate(
      ([x, y]) => {
        const el = document.querySelector(".buddy");
        el.classList.add("tucked");
        const look = getComputedStyle(el);
        const top = document.elementFromPoint(x, y)?.closest(".buddy") === el;
        const solid = look.opacity === "1" && look.filter.split("drop-shadow").length > 4;
        el.classList.remove("tucked");
        return { top, solid };
      },
      [b.x, b.y],
    );
    check(`${tag}: in front of the border, solid`, front.top && front.solid, JSON.stringify(front));
    await page.click(".tabbar [data-view=home]");
    await page.waitForTimeout(700);
    b = await box();
    check(`${tag}: still at the edge on Home`, b.r >= width - 1, JSON.stringify(b));
    await page.reload();
    await page.waitForTimeout(900);
    await page.click(".tabbar [data-view=read]");
    await page.waitForTimeout(700);
    b = await box();
    check(
      `${tag}: still in the margin next time`,
      b.r >= width - 1 && Math.abs(b.y - y) < 40,
      JSON.stringify(b),
    );
    if (width < 700) {
      b = await drag(4, y);
      check(`${tag}: and in the left margin`, b.l <= 1, JSON.stringify(b));
    }
    // Moved in the middle of reading his little book, he lands right away.
    await page.$eval(".buddy", (el) => el.classList.add("reading"));
    b = await drag(width - 4, height * 0.3);
    check(`${tag}: busy when he's moved, he still lands there`, Math.abs(b.y - height * 0.3) < 40, `${b.y}`);
    // Turned on its side, and when the phone is slow to say its new size.
    await page.setViewportSize({ width: height, height: width });
    await page.waitForTimeout(600);
    b = await box();
    check(`${tag}: turned, he's still at the edge`, b.r >= height - 1 && b.b <= width, JSON.stringify(b));
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(1200);
    await page.evaluate(() => {
      dispatchEvent(new Event("orientationchange"));
      setTimeout(() => (document.querySelector(".buddy").style.left = "120px"), 50);
    });
    await page.waitForTimeout(1500);
    b = await box();
    check(`${tag}: turned back, he settles at the edge`, b.r >= width - 1, JSON.stringify(b));
    await page.evaluate(() => document.body.classList.add("split-on"));
    b = await box();
    check(`${tag}: he stays in view in the split screen`, b.r - b.l > 40, JSON.stringify(b));
    check(`${tag}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
};

const tablet = async () => {
  for (const [tag, extra] of [
    ["iPad", {}],
    ["iPad, bigger Buddy", { buddySize: "big" }],
  ]) {
    const { ctx, page, errors, box, drag, button, inside } = await open(820, 1180, extra);
    const notes = await button("notes");
    let b = await drag(notes.x, notes.y);
    check(`${tag}: he sits on the side menu's buttons`, inside(b, await box(".tabbar")), JSON.stringify(b));
    check(`${tag}: right where he's dropped`, Math.abs(b.y - notes.y) < 4, `${b.y} vs ${notes.y}`);
    check(`${tag}: the button under him still works`, (await tapFeet(page, box)) === "notes");
    b = await drag(500, 28);
    check(`${tag}: he sits on the top bar`, inside(b, await box(".topbar")), JSON.stringify(b));
    // Folded or narrowed to a phone, the side menu is gone: he's still whole on the screen.
    await drag(46, 500);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);
    b = await box();
    check(`${tag}: on a narrow screen he's still in reach`, b.l >= 0 && b.r <= 390 && b.t >= 0 && b.b <= 844);
    check(`${tag}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
};

const computer = async () => {
  const { ctx, page, errors, box, drag } = await open(1280, 820);
  await page.click(".tabbar [data-view=read]");
  await page.waitForTimeout(900);
  await drag(1180, 400);
  const b = await box();
  const onTop = await page.evaluate(
    ([x, y]) => Boolean(document.elementFromPoint(x, y)?.closest(".buddy")),
    [b.x, b.y],
  );
  check("computer: put on the book list, he's in front of it and can be picked up", onTop, JSON.stringify(b));
  check("computer: no page errors", !errors.length, errors.join(" | "));
  await ctx.close();
};

// Until someone moves him, his seat on Home is the top right edge of the Read the Bible card, off its
// words and arrow. He scrolls with the card, and a place someone chose always wins.
const seat = async () => {
  for (const [tag, width, height, extra] of [
    ["small phone", 320, 568, {}],
    ["phone", 390, 844, {}],
    ["phone, bigger Buddy", 390, 844, { buddySize: "big" }],
    ["foldable open", 669, 951, {}],
    ["foldable sideways", 867, 669, {}],
    ["iPad", 774, 1080, {}],
    ["computer", 1440, 900, {}],
  ]) {
    const { ctx, page, errors, box, drag } = await open(width, height, extra);
    const sits = async () => {
      const b = await box(),
        legs = await box(".buddy .buddy-legs-sit"),
        card = await box("#homeBooks");
      return {
        ok: Math.abs(legs.b - card.t) < 9 && legs.r < card.r && legs.l > card.l && b.r <= width && b.l >= 0,
        legs,
        card,
      };
    };
    await page.evaluate(() => document.querySelector(".buddy").classList.add("sitting"));
    let now = await sits();
    check(`seat, ${tag}: on the edge of the Read the Bible card`, now.ok, JSON.stringify(now));
    for (const q of ["#homeBooks strong", "#homeBooks small", "#homeBooks svg path"]) {
      const t = await box(q);
      check(`seat, ${tag}: off ${q}`, now.legs.b <= t.t || now.legs.l >= t.r, JSON.stringify(t));
    }
    await page.evaluate(() => {
      document.body.style.paddingBottom = "900px";
      scrollTo(0, 150);
    });
    await page.waitForTimeout(1300);
    check(`seat, ${tag}: he scrolls with the card`, (await sits()).ok);
    await page.evaluate(() => scrollTo(0, 0));
    // Something above the card grows: he moves with it.
    await page.evaluate(() => (document.querySelector("#homeView").firstElementChild.style.height = "480px"));
    await page.waitForTimeout(700);
    check(`seat, ${tag}: and moves when the card does`, (await sits()).ok);
    await page.click(".tabbar [data-view=notes]");
    await page.waitForTimeout(700);
    const away = await box();
    check(`seat, ${tag}: on other pages he's at his usual side`, away.b <= height && away.y > height * 0.4);
    await page.click(".tabbar [data-view=home]");
    await page.waitForTimeout(700);
    check(`seat, ${tag}: back on Home, back in his seat`, (await sits()).ok);
    // A button turns up right where he sits: he scoots over along the card, off it.
    await page.evaluate(() => {
      const c = document.querySelector("#homeBooks").getBoundingClientRect();
      document
        .querySelector("#homeView")
        .insertAdjacentHTML(
          "beforeend",
          `<button id="inTheWay" style="position:fixed;width:60px;height:30px;padding:0;left:${c.right - 60}px;top:${c.top - 50}px">Hi</button>`,
        );
      dispatchEvent(new Event("resize"));
    });
    await page.waitForTimeout(1500);
    const way = await box("#inTheWay"),
      moved = await box();
    now = await sits();
    check(
      `seat, ${tag}: in the way of something, he scoots over`,
      now.ok && moved.r <= way.l,
      JSON.stringify(moved),
    );
    await page.evaluate(() => {
      document.querySelector("#inTheWay").remove();
      dispatchEvent(new Event("resize"));
    });
    await page.waitForTimeout(1500);
    const card = await box("#homeBooks"),
      him = await box();
    await page.touchscreen.tap(him.x, card.t + 12);
    await page.waitForTimeout(500);
    const opened = await page.evaluate(() => document.querySelector("dialog[open]")?.id || "");
    check(
      `seat, ${tag}: a tap on the card beside his feet opens the card`,
      opened === "picker",
      JSON.stringify({
        opened,
        him,
        card,
        hit: await page.evaluate(
          ([x, y]) => document.elementFromPoint(x, y)?.outerHTML.slice(0, 90),
          [him.x, card.t + 12],
        ),
      }),
    );
    await page.evaluate(() => document.querySelector("dialog[open]")?.close());
    await page.waitForTimeout(300);
    const put = await drag(width * 0.45, height * 0.6);
    await page.reload();
    await page.waitForTimeout(900);
    const again = await box();
    check(
      `seat, ${tag}: moved, he stays where he's put next time`,
      Math.abs(again.x - put.x) < 4 && Math.abs(again.y - put.y) < 4,
      `${JSON.stringify(put)} ${JSON.stringify(again)}`,
    );
    check(`seat, ${tag}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
};

// Until someone moves him, his place while reading is the top of the right margin: the empty end of the
// open passages row, then the same spot over the page's edge once the toolbars slide away.
const readingPlace = async () => {
  for (const [tag, width, height, extra] of [
    ["small phone", 320, 568, {}],
    ["phone", 390, 844, {}],
    ["phone, dark", 390, 844, { theme: "dark" }],
    ["foldable closed", 430, 626, {}],
    ["foldable open", 669, 951, { style: "woodland" }],
    ["foldable sideways", 867, 669, {}],
    ["phone sideways", 844, 390, {}],
    ["iPad", 774, 1080, {}],
    ["computer", 1440, 900, {}],
  ]) {
    const { ctx, page, errors, box, drag } = await open(width, height, extra);
    await page.click(".tabbar [data-view=read]");
    await page.waitForTimeout(1200);
    // What he'd be covering: buttons in the header, and the tabs at the side. And is he solid, and whole?
    const state = () =>
      page.evaluate(() => {
        const el = document.querySelector(".buddy"),
          b = el.getBoundingClientRect(),
          strip = document.querySelector("#passBar .pass-tabs").getBoundingClientRect();
        const over = [...document.querySelectorAll(".topbar :is(button, a, select, input), .pull-tabs > *")]
          .filter((t) => getComputedStyle(t).visibility === "visible" && getComputedStyle(t).opacity !== "0")
          .filter((t) => {
            const r = t.getBoundingClientRect(),
              right = t.closest(".pass-tabs") ? Math.min(r.right, strip.right) : r.right;
            return (
              r.width &&
              r.left < b.right - 3 &&
              right > b.left + 3 &&
              r.top < b.bottom - 3 &&
              r.bottom > b.top + 3
            );
          })
          .map((t) => t.textContent.trim() || t.ariaLabel);
        const whole = b.left >= 0 && b.top >= 0 && b.right <= innerWidth && b.bottom <= innerHeight;
        return {
          ok: whole && !over.length && getComputedStyle(el).opacity === "1" && el.matches(".on-read"),
          over,
          cls: el.className,
          x: b.x + b.width / 2,
          y: b.y + b.height / 2,
          w: b.width,
        };
      });
    const scroll = async (by) => {
      for (let i = 0; i < 12; i++) {
        await page.evaluate((n) => scrollBy(0, n), by);
        await page.waitForTimeout(30);
      }
      await page.waitForTimeout(700);
    };
    const first = await state();
    check(`reading place, ${tag}: whole, solid and off every button`, first.ok, JSON.stringify(first));
    if (width < 700) check(`reading place, ${tag}: at the top right`, first.x > width - 40 && first.y < 180);
    await scroll(60);
    const later = await state();
    check(`reading place, ${tag}: so he is after scrolling down`, later.ok, JSON.stringify(later));
    if (width < 700)
      check(
        `reading place, ${tag}: the same spot, a touch bigger`,
        Math.abs(later.x - first.x) < 20 && Math.abs(later.y - first.y) < 25 && later.w >= 64,
        JSON.stringify([first, later]),
      );
    await scroll(-20);
    const back = await state();
    check(`reading place, ${tag}: and when the toolbars come back`, back.ok, JSON.stringify(back));
    // Several passages open: he leaves the row to them.
    await page.evaluate(() => {
      const row = document.querySelector("#passBar .pass-tabs"),
        one = row.querySelector(".pt");
      for (let i = 0; i < 9; i++) row.append(one.cloneNode(true));
    });
    await page.waitForTimeout(700);
    const full = await state();
    check(
      `reading place, ${tag}: a full row is left to its passages`,
      !full.over.length,
      JSON.stringify(full),
    );
    await page.reload();
    await page.waitForTimeout(900);
    await page.click(".tabbar [data-view=read]");
    await page.waitForTimeout(900);
    // A tap on his face opens the chat, in words big enough to read.
    const face = await box(".buddy .buddy-head");
    await page.touchscreen.tap(face.x, face.y);
    await page.waitForTimeout(900);
    const chat = await box(".chat-sheet[open]").catch(() => null),
      words = await page
        .$eval(".chat-sheet[open] .chat-bubble", (e) => parseFloat(getComputedStyle(e).fontSize))
        .catch(() => 0);
    check(
      `reading place, ${tag}: a tap on his face opens the chat, easy to read`,
      chat && chat.l >= -1 && chat.r <= width + 1 && chat.t >= -1 && chat.b <= height + 1 && words >= 19,
      JSON.stringify([chat, words]),
    );
    await page.reload();
    await page.waitForTimeout(900);
    // On other pages his bubble is big enough to read, and whole on the screen.
    await page.evaluate(async () => {
      const { buddy } = await import("/js/screens/buddy-visits.js");
      buddy.ask(
        "Have you gotten outside today? A short walk can be a good time to think about what you read.",
        { label: "Yes, I have", line: "Good!" },
        { label: "Not yet", line: "Okie!" },
      );
    });
    await page.waitForTimeout(1500);
    const say = await box(".buddy-say"),
      size = await page.$eval(".buddy-say", (e) => parseFloat(getComputedStyle(e).fontSize));
    check(
      `reading place, ${tag}: his bubble is whole and easy to read`,
      say.l >= 0 && say.t >= 0 && say.r <= width && say.b <= height && say.r > say.l && size >= 19,
      JSON.stringify([say, size]),
    );
    await page.reload();
    await page.waitForTimeout(900);
    await page.click(".tabbar [data-view=read]");
    await page.waitForTimeout(900);
    // Moved, he stays there, closed and opened again too. Signing out sends him back to his usual place.
    const put = await drag(width * 0.4, height * 0.62);
    await page.reload();
    await page.waitForTimeout(900);
    await page.click(".tabbar [data-view=read]");
    await page.waitForTimeout(900);
    const again = await box();
    check(
      `reading place, ${tag}: moved, he stays where he's put`,
      Math.abs(again.x - put.x) < 4 && Math.abs(again.y - put.y) < 4,
      JSON.stringify([put, again]),
    );
    await page.evaluate(async () => (await import("/js/core/auth.js")).signOut());
    await page.reload();
    await page.waitForTimeout(900);
    await page.click(".tabbar [data-view=read]");
    await page.waitForTimeout(900);
    const home = await state();
    check(
      `reading place, ${tag}: signed out and in, he's back in his usual place`,
      home.ok,
      JSON.stringify(home),
    );
    check(`reading place, ${tag}: no page errors`, !errors.length, errors.join(" | "));
    await ctx.close();
  }
};

// On the Bible study page he's off the studies' names and the About button, in his usual place and
// when he was put at the edge on another page.
const studyPage = async () => {
  for (const [tag, width, height] of [
    ["small phone", 320, 568],
    ["phone", 390, 844],
    ["foldable open", 669, 951],
    ["foldable sideways", 867, 669],
    ["iPad", 774, 1080],
  ]) {
    const { ctx, page, errors, drag } = await open(width, height);
    // The words and small buttons under his drawing.
    const covered = () =>
      page.evaluate(() => {
        const him = [...document.querySelectorAll(".buddy .buddy-head, .buddy .buddy-bubble")]
          .filter((e) => getComputedStyle(e).display !== "none")
          .map((e) => e.getBoundingClientRect())
          .filter((r) => r.width);
        const under = [];
        const walk = document.createTreeWalker(document.querySelector("#view-path"), NodeFilter.SHOW_TEXT),
          range = document.createRange();
        while (walk.nextNode()) {
          if (!walk.currentNode.data.trim()) continue;
          range.selectNodeContents(walk.currentNode);
          for (const q of range.getClientRects())
            if (
              him.some(
                (h) => q.left < h.right && q.right > h.left && q.top < h.bottom - 2 && q.bottom > h.top + 2,
              )
            )
              under.push(walk.currentNode.data.trim().slice(0, 30));
        }
        return under;
      });
    await page.click(".tabbar [data-view=path]");
    await page.waitForTimeout(1200);
    let words = await covered();
    check(`Bible study, ${tag}: his usual place is off the words`, !words.length, words.join(" | "));
    await page.evaluate(() => scrollTo(0, 130));
    await page.waitForTimeout(1300);
    words = await covered();
    check(`Bible study, ${tag}: and after a little scrolling`, !words.length, words.join(" | "));
    await page.evaluate(() => scrollTo(0, 0));
    await page.evaluate(() => document.querySelector(".tabbar [data-view=home]").click());
    await page.waitForTimeout(900);
    await drag(width - 3, height * 0.34);
    await page.evaluate(() => document.querySelector(".tabbar [data-view=path]").click());
    await page.waitForTimeout(1200);
    words = await covered();
    check(`Bible study, ${tag}: put at the edge, he's off the words`, !words.length, words.join(" | "));
    check(`Bible study, ${tag}: no page errors`, !errors.length, errors.join(" | "));
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/study-${width}.png` });
    await ctx.close();
  }
};

await Promise.all([seat(), readingPlace(), studyPage(), phone(), reading(), margins(), tablet(), computer()]);
await browser.close();
site.close();
finish(null);
