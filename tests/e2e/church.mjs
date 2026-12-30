// Sermons: the family's private list, each person's own pick, and the organizer's form.
// Run: node tests/e2e/church.mjs
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

// A pretend YouTube player: it says it's playing, moves through its list, and pauses when told.
// The channel whose id starts with "NO" won't play its services anywhere but YouTube.
const YOUTUBE = `<!doctype html><body style="margin:0;display:grid;place-items:center;height:100vh;background:#223;color:#fff;font:20px sans-serif"><p id="p"></p><script>
  const list = new URLSearchParams(location.search).get("list"), send = (m) => parent.postMessage(JSON.stringify(m), "*");
  let at = 1; const show = (w) => { p.textContent = w + " " + list + " #" + at; };
  show("playing");
  addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.event === "listening") list.startsWith("UULVNO") ? send({ event: "onError", info: 150 }) : send({ event: "onStateChange", info: 1 });
    if (m.func === "nextVideo") at++;
    if (m.func === "previousVideo") at--;
    if (m.func === "pauseVideo") send({ event: "onStateChange", info: 2 });
    if (/Video$/.test(m.func)) show(m.func === "pauseVideo" ? "paused" : "playing");
  });
</script>`;
const NEW = "UCaaaaaaaaaaaaaaaaaaaaaa",
  NO = "UCNObbbbbbbbbbbbbbbbbbbb";

const site = await serve();
const browser = await chromium.launch();
let stopped = null;
try {
  const people = [
    {
      id: "ann",
      email: "ann@example.com",
      password: "river-stone",
      meta: { name: "Ann", own_password: true },
    },
    {
      id: "org",
      email: "org@example.com",
      password: "river-stone",
      meta: { name: "Org", own_password: true },
      app: { role: "organizer" },
    },
  ];
  const seed = { setup: { done: true }, buddyMet: true, lookPicked: true, style: "chapel" };
  const family = {
    churches: [
      {
        id: "z",
        name: "Zion Chapel",
        link: "https://www.youtube.com/@zion-example",
        when: "Sundays at 9 AM",
      },
      { id: "a", name: "Abbey <b>Road</b>", link: "javascript:alert(1)", when: "" },
    ],
  };
  // Signs someone in and opens Sermons from the main bar.
  const visit = async (email, fam, viewport = { width: 360, height: 740 }) => {
    const fake = fakeSupabase(people, fam);
    const { ctx, page } = await signInPage(browser, site.url, fake, {
      seed,
      viewport,
    });
    await ctx.route("https://www.youtube-nocookie.com/**", (r) =>
      r.fulfill({ contentType: "text/html", body: YOUTUBE }),
    );
    await page.goto(site.url);
    await page.waitForSelector("#gateEmail");
    await page.fill("#gateEmail", email);
    await page.fill("#gatePassword", "river-stone");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(900);
    await page.click(".tabbar [data-view=sermons]");
    await page.waitForTimeout(500);
    return { ctx, page };
  };
  const names = (page) => page.$$eval(".ch-list strong", (a) => a.map((x) => x.textContent));
  {
    const { ctx, page } = await visit("ann@example.com", family);
    check(
      "the family's churches show, A to Z",
      (await names(page)).join() === "Abbey <b>Road</b>,Zion Chapel",
    );
    check(
      "a church's link opens outside the app, and an unsafe link goes nowhere",
      (await page.$$eval(".ch-watch", (a) =>
        a.map((x) => `${x.getAttribute("href")}|${x.target}`).join(),
      )) === "|_blank,https://www.youtube.com/@zion-example|_blank",
    );
    check(
      "seven buttons fit the bar on a small phone, finger size, with no words cut off",
      await page.$$eval(
        ".tabbar button:not(.rail-only):not([hidden])",
        (a) =>
          a.length === 7 &&
          a.every(
            (x) =>
              x.offsetWidth >= 44 &&
              x.offsetHeight >= 44 &&
              x.scrollWidth <= x.clientWidth &&
              x.querySelector("span").scrollWidth <= x.clientWidth,
          ),
      ),
    );
    check("a family member can't change the list", !(await page.$(".ch-edit")));
    await page.click('[data-pick="z"]');
    check("the church they pick moves to the top", (await names(page))[0] === "Zion Chapel");
    check(
      "every button is finger size",
      await page.$$eval("#sundayPage :is(button, a)", (a) => a.every((x) => x.offsetHeight >= 48)),
    );
    await ctx.close();
  }
  {
    const { ctx, page } = await visit("org@example.com", family);
    await page.click(".ch-edit summary");
    await page.fill("#chName", "Hill Church");
    await page.fill("#chLink", "not a link");
    await page.click("#chAdd");
    check("a wrong web address is explained", /doesn't look right/.test(await page.textContent("#chMsg")));
    await page.fill("#chLink", "www.youtube.com/@hill-example");
    await page.click("#chAdd");
    await page.waitForTimeout(300);
    check(
      "the organizer can add a church for everyone",
      (await names(page)).includes("Hill Church") &&
        family.churches.at(-1).link === "https://www.youtube.com/@hill-example",
    );
    await page.click('[data-remove="a"]');
    await page.click(".ask-first [data-yes]");
    await page.waitForTimeout(300);
    check("and take one off", !family.churches.some((c) => c.id === "a") && family.churches.length === 2);
    await ctx.close();
  }
  const shown = (page) => page.frameLocator("#sermonPlayer iframe").locator("#p").textContent();
  const box = (page, sel) => page.locator(sel).boundingBox();
  const channels = {
    churches: [
      { id: "n", name: "New Hope", link: `https://www.youtube.com/channel/${NEW}`, when: "Sundays" },
      { id: "o", name: "Old Mill", link: `https://www.youtube.com/channel/${NO}`, when: "Wednesdays" },
      { id: "s", name: "Spring Hill", link: `https://www.youtube.com/channel/${NEW}`, first: "sermons" },
    ],
  };
  for (const [size, viewport] of [
    ["phone", { width: 390, height: 844 }],
    ["iPad", { width: 1180, height: 820 }],
  ]) {
    const { ctx, page } = await visit("ann@example.com", channels, viewport);
    const { sermonPlaying } = {
      sermonPlaying: () =>
        page.evaluate(() => import("/js/screens/sermon-player.js").then((m) => m.sermonPlaying())),
    };
    const down = await page.evaluate(() => {
      scrollTo(0, 90);
      return scrollY;
    });
    await page.$eval('[data-watch="s"]', (b) => b.click());
    await page.waitForTimeout(200);
    await page.$eval("#sermonPlayer [data-do=close]", (b) => b.click());
    check(
      `${size}: closing it goes back down to the church they picked`,
      (await page.evaluate(() => scrollY)) === down,
    );
    await page.click('[data-watch="n"]');
    await page.waitForTimeout(300);
    check(
      `${size}: a church plays its newest service inside the app`,
      (await shown(page)) === "playing UULVaaaaaaaaaaaaaaaaaaaaaa #1",
    );
    check(`${size}: the app knows it's playing`, await sermonPlaying());
    await page.click("[data-do=older]");
    await page.waitForTimeout(100);
    check(`${size}: older ones are a tap away`, (await shown(page)).endsWith("#2"));
    await page.click("[data-do=read]");
    await page.waitForTimeout(500);
    const small = await box(page, "#sermonPlayer .sm-screen");
    check(
      `${size}: it keeps playing in a small window over the Bible, no smaller than YouTube allows`,
      (await page.isVisible("#view-read")) &&
        (await shown(page)).endsWith("#2") &&
        small.width >= 200 &&
        small.height >= 200,
      JSON.stringify(small),
    );
    const all = await box(page, "#sermonPlayer");
    check(
      `${size}: and stays on the screen`,
      all.x >= 0 &&
        all.y >= 0 &&
        all.x + all.width <= viewport.width &&
        all.y + all.height <= viewport.height,
    );
    if (size === "iPad") {
      await page.mouse.move(all.x + 40, all.y + 20);
      await page.mouse.down();
      await page.mouse.move(300, 200, { steps: 4 });
      await page.mouse.up();
      const moved = await box(page, "#sermonPlayer");
      check(
        "iPad: its window can be dragged",
        Math.abs(moved.x - 260) < 3 && Math.abs(moved.y - 180) < 3,
        JSON.stringify(moved),
      );
    } else {
      const bar = await box(page, ".tabbar");
      check("phone: it sits just above the menu", Math.abs(all.y + all.height - bar.y) < 2);
    }
    await page.click("[data-do=fold]");
    await page.waitForTimeout(200);
    check(
      `${size}: hiding it pauses it`,
      (await shown(page)).startsWith("paused") && !(await sermonPlaying()),
    );
    await page.click("[data-do=close]");
    check(
      `${size}: closing it leaves the Bible open`,
      (await page.isVisible("#view-read")) &&
        !(await page.isVisible("#sermonPlayer")) &&
        !(await page.$("#sermonPlayer iframe")),
    );
    await page.click(".tabbar [data-view=sermons]");
    await page.waitForTimeout(400);
    await page.click('[data-watch="s"]');
    await page.waitForTimeout(200);
    check(`${size}: a church can start with its sermons`, (await shown(page)).includes("UULF"));
    await page.click('[data-watch="o"]');
    await page.waitForTimeout(500);
    check(`${size}: when one list can't play here, the other does`, (await shown(page)).includes("UULFNO"));
    await page.click('[data-list="services"]');
    await page.waitForTimeout(300);
    check(
      `${size}: and if neither can, it says so`,
      /can't play inside.*Watch it on YouTube/.test(await page.textContent(".sm-note")),
    );
    check(
      `${size}: the player's buttons are finger size`,
      await page.$$eval("#sermonPlayer :is(button, a)", (a) =>
        a.every((x) => !x.offsetHeight || x.offsetHeight >= 44),
      ),
    );
    await ctx.close();
  }
  {
    const six = ["Alder", "Birch", "Cedar", "Dogwood", "Elm", "Fir"].map((name) => ({
      id: name[0],
      name,
      link: "https://a.example",
    }));
    seed.myChurch = "D"; // starred back when there was only one star
    const { ctx, page } = await visit("ann@example.com", { churches: six });
    delete seed.myChurch;
    // The first letters in order, with "|" where the line is.
    const order = () =>
      page.$$eval("#sundayPage :is(.ch-list strong, .ch-line)", (a) =>
        a.map((x) => (x.matches("hr") ? "|" : x.textContent[0])).join(""),
      );
    check("a star from before still counts", (await order()) === "D|ABCEF", await order());
    for (const id of ["E", "B", "F"]) await page.click(`[data-pick="${id}"]`);
    check(
      "four can be starred, A to Z above the line, with the rest below it",
      (await order()) === "BDEF|AC",
      await order(),
    );
    await page.click('[data-pick="C"]');
    check(
      "a fifth is turned down kindly, right under the church they tapped",
      (await order()) === "BDEF|AC" &&
        /already have four/.test(await page.textContent('li:has([data-pick="C"]) .ch-full')),
    );
    await page.click('[data-pick="D"]');
    check("taking a star off moves it below the line", (await order()) === "BEF|ACD", await order());
    await page.click('[data-pick="A"]');
    check("and makes room for another", (await order()) === "ABEF|CD", await order());
    await page.reload();
    await page.waitForTimeout(900);
    await page.click(".tabbar [data-view=sermons]");
    await page.waitForTimeout(500);
    check("the stars are kept", (await order()) === "ABEF|CD", await order());
    for (const id of ["A", "B", "E", "F"]) await page.click(`[data-pick="${id}"]`);
    check("with no stars there's no line", (await order()) === "ABCDEF", await order());
    await ctx.close();
  }
  {
    const { ctx, page } = await visit("org@example.com", { noChurches: true });
    check(
      "before the table exists, the organizer is told what to do",
      /family-churches\.sql/.test(await page.textContent("#sundayPage")),
    );
    await ctx.close();
  }
} catch (e) {
  stopped = e;
}
await browser.close();
site.close();
finish(stopped);
