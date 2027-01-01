// Everything that pops up can be closed: a Close button that stays on the screen (small phones and
// large text too, even after scrolling to the end) in its top right corner, the Escape key, and a tap outside.
// Run: node tests/e2e/closing.mjs            SHOTS=folder saves a picture of each one, scrolled down.
import { chromium, serve, check, finish, fakeSupabase, signInPage } from "./harness.mjs";

const SHOTS = process.env.SHOTS,
  ONLY = process.env.ONLY;
const site = await serve();
const browser = await chromium.launch();
const words = "In the beginning was the Word, and the grace of God was with the people in the land";
const TEXT = Array.from(
  { length: 40 },
  (_, i) => `<p><span class="v" data-number="${i + 1}">${i + 1}</span>${words}.</p>`,
).join("");
const base = {
  apiBibleKey: "k",
  nasbBibleId: "x",
  setup: { done: true },
  buddyMet: true,
  name: "Ann",
  merryChristmas: true,
  last: { book: "JHN", chapter: 1, v: 1 },
  entries: {
    e1: {
      id: "e1",
      kind: "note",
      created: "2026-10-01T12:00:00Z",
      text: "A note about John 3:16 and Romans 8:28.",
    },
    e2: {
      id: "e2",
      kind: "lesson",
      created: "2026-11-01T12:00:00Z",
      title: "A lesson",
      text: `## Read\n\nJohn 3:16\n\n${"Words to teach from. ".repeat(80)}`,
    },
  },
};
const SIZES = [
  ["small phone, largest text", { width: 320, height: 568 }, { uiScale: 125, textSize: 36 }],
  ["phone", { width: 390, height: 844 }, {}],
  ["phone sideways", { width: 844, height: 390 }, {}],
  ["iPad", { width: 820, height: 1180 }, { uiScale: 112 }],
  ["computer", { width: 1280, height: 800 }, {}],
];
const view = async (p, v) => {
  await p.evaluate((x) => document.querySelector(`.tabbar [data-view=${x}]`).click(), v);
  await p.waitForTimeout(250);
};
const tap = (p, sel) => p.$eval(sel, (b) => b.click()); // straight to the button, wherever the page is scrolled
const verse = async (p) => {
  await view(p, "read");
  await p.waitForSelector("#reader .v");
  await tap(p, "#reader .v");
};
// name, how to open it, what appears, and anything it does differently on purpose.
const POPUPS = [
  ["book and chapter tiles", (p) => tap(p, "#refButton"), "#picker"],
  ["⋮ menu", (p) => tap(p, "#menuBtn"), "#quickMenu"],
  ["help", (p) => tap(p, "#helpBtn"), ".help-sheet"],
  ["my account", (p) => tap(p, "#acctBtn"), ".acct-sheet"],
  [
    "everything I've written",
    async (p) => {
      await view(p, "notes");
      await tap(p, "#view-notes [data-written]");
    },
    ".written-sheet",
  ],
  [
    "presenting a lesson",
    async (p) => {
      await view(p, "teaching");
      await tap(p, "[data-present]");
    },
    ".teach-sheet",
  ],
  [
    "adding to a lesson",
    async (p) => {
      await view(p, "teaching");
      await p.evaluate(() => document.querySelector("[data-lesson]")?.click()); // it stays open after
      await tap(p, "[data-add-content]");
    },
    ".add-sheet",
  ],
  ["find a verse", (p) => tap(p, "#findTop"), ".find-sheet"],
  [
    "Buddy's chat",
    async (p) => {
      await p.focus(".buddy:not(.buddy-inline)");
      await p.keyboard.press("Enter");
      await p.waitForTimeout(600);
    },
    "#chatSheet",
  ],
  [
    "quick check",
    async (p) => {
      await view(p, "read");
      await tap(p, "#triviaBtn");
    },
    "#trivia",
  ],
  [
    "Setting the stage",
    async (p) => {
      await view(p, "read");
      await tap(p, "[data-sheet=stage]");
    },
    ".study-sheet",
  ],
  [
    "Background",
    async (p) => {
      await view(p, "read");
      await tap(p, "[data-sheet=history]");
    },
    ".study-sheet",
  ],
  [
    "Cross-references",
    async (p) => {
      await view(p, "read");
      await tap(p, "[data-sheet=xref]");
    },
    ".study-sheet",
  ],
  [
    "When and where",
    async (p) => {
      await view(p, "read");
      await tap(p, "[data-sheet=where]");
    },
    ".study-sheet",
  ],
  ["a verse", verse, ".verse-sheet"],
  [
    "a word",
    async (p) => {
      await view(p, "read");
      await p.waitForSelector("#reader .v");
      await p.evaluate(() =>
        document.querySelector("#reader p:nth-of-type(3)").scrollIntoView({ block: "center" }),
      );
      await p.waitForTimeout(300);
      const at = await p.evaluate(() => {
        const n = [...document.querySelector("#reader .v").closest("#reader").querySelectorAll("p")]
          .map((x) => x.lastChild)
          .filter((x) => x?.nodeType === 3 && x.data.includes("of"));
        for (const t of n) {
          const r = document.createRange(),
            i = t.data.lastIndexOf(" of ") + 1;
          r.setStart(t, i);
          r.setEnd(t, i + 2);
          window.scrollBy(0, r.getBoundingClientRect().top - innerHeight / 2);
          const b = r.getBoundingClientRect(),
            x = b.x + b.width / 2,
            y = b.y + b.height / 2;
          if (document.elementFromPoint(x, y)?.closest("#reader")) return { x, y };
        }
      });
      await p.mouse.click(at.x, at.y);
    },
    ".word-sheet[aria-label='Word meaning']",
  ],
  [
    "learn by heart",
    async (p) => {
      await verse(p);
      await tap(p, "[data-act=heart]");
    },
    ".heart-sheet",
  ],
  [
    "verse picture",
    async (p) => {
      await verse(p);
      await tap(p, "[data-act=share]");
      await p.waitForTimeout(100);
      await tap(p, "[data-share=pic]");
    },
    ".versepic-sheet",
  ],
  [
    "choose what to print",
    async (p) => {
      await p.evaluate(() => document.querySelector("[data-print-choose=journal]").click());
    },
    ".print-chooser",
  ],
  [
    "see my journal",
    async (p) => {
      await view(p, "journal");
      await p.evaluate(() => document.querySelector("[data-see-journal]").click());
      await p.waitForTimeout(200);
    },
    ".journal-viewer",
  ],
  [
    "print or send",
    async (p) => {
      await view(p, "settings");
      await tap(p, "#printGuide");
    },
    ".send-sheet",
  ],
  [
    "look before printing",
    async (p) => {
      await view(p, "settings");
      await tap(p, "#printGuide");
      await tap(p, "[data-how=preview]");
    },
    ".print-preview-sheet",
  ],
  ["Bible Spin", (p) => tap(p, ".tabbar [data-open-games]"), "dialog.quest", { outside: false }], // fills the screen
  [
    "practice quiz",
    async (p) => {
      await tap(p, ".tabbar [data-open-games]");
      await p.$eval("[data-practice]", (b) => b.click());
    },
    "dialog.game",
  ],
  [
    "My Bible tab",
    async (p) => {
      await view(p, "read");
      await tap(p, "#booksTab");
    },
    "#margin",
    { panel: true },
  ],
  [
    "Reference & Resources tab",
    async (p) => {
      await view(p, "read");
      await tap(p, "#refEdge");
    },
    "#studyNotes",
    { panel: true },
  ],
  [
    "the tour",
    async (p) => {
      await view(p, "settings");
      await tap(p, "#view-settings [data-tour]");
    },
    ".tour-card",
    { outside: false },
  ], // people tap the things it points at
  [
    "a video tour",
    async (p) => {
      await view(p, "settings");
      await tap(p, "[data-film=main]");
    },
    ".film-sheet",
  ],
];
// Can someone see and press a Close button right now?
const closeSeen = (page, sel) =>
  page.evaluate((s) => {
    const el = document.querySelector(s);
    const isClose = (b) =>
      /^(close|skip tour|merry)/i.test(b.getAttribute("aria-label") || b.textContent.trim()) ||
      /[✕×]/.test(b.textContent);
    const list = [...el.querySelectorAll("button")].filter(isClose);
    const ok = list.filter((b) => {
      const r = b.getBoundingClientRect(),
        x = r.x + r.width / 2,
        y = r.y + r.height / 2;
      return (
        r.width >= 44 &&
        r.height >= 44 &&
        r.left >= -1 &&
        r.top >= -1 &&
        r.right <= innerWidth + 1 &&
        r.bottom <= innerHeight + 1 &&
        b.contains(document.elementFromPoint(x, y))
      );
    });
    const box = el.getBoundingClientRect();
    return {
      ok: ok.length > 0,
      corner: ok.some((b) => {
        const r = b.getBoundingClientRect();
        return Math.min(box.right, innerWidth) - r.right < 48 && r.top - Math.max(box.top, 0) < 72;
      }),
      why:
        list
          .map((b) => {
            const r = b.getBoundingClientRect();
            return `${(b.textContent.trim() || "?").slice(0, 14)} ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`;
          })
          .join("; ") || "no Close button",
    };
  }, sel);
const toEnd = (page, sel) =>
  page.evaluate((s) => {
    const el = document.querySelector(s);
    [el, ...el.querySelectorAll("*")].forEach((x) => {
      if (x.scrollHeight > x.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(x).overflowY))
        x.scrollTop = 1e6;
    });
  }, sel);
const isOpen = (page, sel) =>
  page.evaluate((s) => {
    const e = document.querySelector(s);
    return Boolean(e && (e.tagName === "DIALOG" ? e.open : e.getClientRects().length));
  }, sel);
// A spot outside it, on the dimmed part of the screen.
const outside = (page, sel) =>
  page.evaluate((s) => {
    const r = document.querySelector(s).getBoundingClientRect();
    const spots = [
      [r.left - 12, innerHeight / 2],
      [r.left - 12, innerHeight * 0.8],
      [innerWidth / 2, r.top - 12],
      [r.right + 12, innerHeight / 2],
      [innerWidth / 2, r.bottom + 12],
    ];
    return (
      spots.find(
        ([x, y]) =>
          x > 1 &&
          y > 1 &&
          x < innerWidth - 1 &&
          y < innerHeight - 1 &&
          !document.elementFromPoint(x, y)?.closest(".pull-tabs, .tabbar, .ref-drawer"),
      ) || null
    );
  }, sel);
const ann = () => [
  { id: "ann", email: "ann@example.com", password: "grace-2026", meta: { name: "Ann", own_password: true } },
];

let stopped = null;
try {
  await Promise.all(
    SIZES.map(async ([size, viewport, more]) => {
      // all sizes at once
      const { ctx, page } = await signInPage(browser, site.url, fakeSupabase(ann()), {
        seed: { ...base, ...more },
        viewport,
      });
      await ctx.route(/api\.bible|api\.esv\.org/, (r) => r.fulfill({ json: { data: { content: TEXT } } }));
      await page.goto(site.url);
      await page.waitForTimeout(500);
      await page.fill("#gateEmail", "ann@example.com");
      await page.fill("#gatePassword", "grace-2026");
      await page.click("#gateForm button[type=submit]");
      await page.waitForTimeout(1200);
      for (const [name, open, sel, how = {}] of POPUPS) {
        if (ONLY && !name.includes(ONLY)) continue;
        const say = (t) => `${size}: ${name}: ${t}`;
        try {
          await open(page);
          await page.waitForTimeout(450);
          // Wide screens keep these two beside the text, where their tab puts them away.
          if (
            how.panel &&
            !((await isOpen(page, `${sel}:not([hidden])`)) && (await page.$(".margin-scrim:not([hidden])")))
          ) {
            await page.evaluate(() => {
              if (!document.querySelector("#margin").hidden) document.querySelector("#booksTab").click();
            });
            continue;
          }
          if (!(await isOpen(page, sel))) {
            check(say("opens"), false);
            continue;
          }
          const top = await closeSeen(page, sel);
          await toEnd(page, sel);
          await page.waitForTimeout(120);
          const end = await closeSeen(page, sel);
          if (SHOTS)
            await page.screenshot({ path: `${SHOTS}/${size}-${name}.png`.replace(/[^\w/.-]+/g, "_") });
          check(say("Close is on the screen"), top.ok, top.why);
          check(say("Close is in the top right corner"), how.corner === false || top.corner, top.why);
          check(say("Close is still there after scrolling to the end"), end.ok, end.why);
          await page.keyboard.press("Escape");
          await page.waitForTimeout(250);
          const esc = !(await isOpen(page, sel));
          check(say("Escape closes it"), esc);
          if (how.outside !== false) {
            if (esc) {
              await open(page);
              await page.waitForTimeout(650);
            }
            const at = await outside(page, sel);
            if (at) {
              await page.mouse.click(...at);
              await page.waitForTimeout(250);
              check(say("a tap outside closes it"), !(await isOpen(page, sel)));
            }
          }
        } catch (e) {
          check(say("ran"), false, e.message.split("\n")[0]);
        }
        await page.evaluate(() => {
          document.querySelectorAll("dialog[open]").forEach((d) => d.close());
          const s = document.querySelector("#tourSkip");
          if (s.getClientRects().length) s.click();
          document.querySelector(".margin-scrim:not([hidden])")?.click();
        });
        await page.waitForTimeout(100);
      }
      // Settings and each of its pages: ✕ in the top right corner, there after scrolling too.
      if (!ONLY || "settings".includes(ONLY)) {
        const seen = async (name, sel) => {
          const top = await closeSeen(page, sel);
          await page.evaluate(() => window.scrollTo(0, 1e6));
          await page.waitForTimeout(250);
          const end = await closeSeen(page, sel);
          if (SHOTS)
            await page.screenshot({ path: `${SHOTS}/${size}-${name}.png`.replace(/[^\w/.-]+/g, "_") });
          check(`${size}: ${name}: ✕ is in the top right corner`, top.ok && top.corner, top.why);
          check(`${size}: ${name}: ✕ is still there after scrolling down`, end.ok && end.corner, end.why);
        };
        await view(page, "settings");
        await seen("Settings", ".topbar");
        const groups = await page.$$eval("#view-settings details.set-group", (ds) =>
          ds.filter((d) => d.getClientRects().length).map((d) => d.dataset.group),
        );
        for (const g of groups) {
          const box = `details[data-group="${g}"]`;
          await tap(page, `${box} > summary`);
          await page.waitForTimeout(300);
          await page.$$eval(`${box} > .set-part`, (parts) => parts.forEach((d) => (d.open = true)));
          await seen(`Settings, ${g}`, `${box} > .set-bar`);
          await tap(page, `${box} .set-x`);
          await page.waitForTimeout(150);
        }
      }
      check(`${size}: no page errors`, !page.errors.length, page.errors.join("; "));
      await ctx.close();
    }),
  );
  if (!ONLY) {
    // The small ones, on a small phone: Buddy's bubble, the note that follows along, an invite, Merry Christmas, and quizzes in progress.
    const viewport = { width: 320, height: 568 };
    const shot = (p, n) => SHOTS && p.screenshot({ path: `${SHOTS}/small-${n}.png` });
    const offline = async (hash = "") => {
      const ctx = await browser.newContext({ viewport });
      await ctx.route(/js\/config\.js/, (r) =>
        r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
      );
      await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: TEXT } } }));
      await ctx.addInitScript((s) => {
        if (!localStorage.getItem("bible-study:v1"))
          localStorage.setItem("bible-study:v1", JSON.stringify(s));
      }, base);
      const page = await ctx.newPage();
      await page.goto(site.url + hash);
      await page.waitForTimeout(800);
      return { ctx, page };
    };
    {
      const code = Buffer.from(JSON.stringify({ v: 2, from: "Mary", to: "Ann" })).toString("base64url");
      const { ctx, page } = await offline(`#join=BSI1${code}`);
      check("an invite has a Close button", (await closeSeen(page, ".invite-toast")).ok);
      await shot(page, "invite");
      await tap(page, ".invite-toast .dlg-x");
      check("and it closes", !(await page.$(".invite-toast")));
      await view(page, "read");
      await page.waitForTimeout(500);
      await page.evaluate(() => document.querySelector("#reader").scrollIntoView());
      await page.waitForTimeout(500);
      check("the study note that follows along has a Close button", (await closeSeen(page, "#follow")).ok);
      await shot(page, "follow");
      await tap(page, "#follow .fl-x");
      await page.waitForTimeout(150);
      check(
        "and it closes, and says how to bring it back",
        !(await isOpen(page, "#follow")) && /Settings/.test(await page.textContent(".saved-note")),
      );
      await tap(page, ".tabbar [data-open-games]");
      await tap(page, "[data-mode=solo]");
      await page.waitForTimeout(300);
      const lv = await page.$("[data-lv]");
      if (lv) await lv.click();
      await page.waitForTimeout(300);
      await page.keyboard.press("Escape");
      await page.waitForTimeout(200);
      check(
        "Escape in the middle of Bible Spin asks first",
        (await isOpen(page, ".ask-first")) && (await isOpen(page, "dialog.quest")),
      );
      check("and the question has an ✕ like every window", (await closeSeen(page, ".ask-first[open]")).ok);
      await page.keyboard.press("Escape");
      await page.waitForTimeout(200);
      check(
        "Escape again goes back to the game",
        !(await isOpen(page, ".ask-first")) && (await isOpen(page, "dialog.quest")),
      );
      await ctx.close();
    }
    {
      const ctx = await browser.newContext({ viewport });
      await ctx.route(/js\/config\.js/, (r) =>
        r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
      );
      await ctx.addInitScript(
        (d) => {
          window.__today = "2026-12-29T12:00:00";
          localStorage.setItem("bible-study:v1", JSON.stringify(d));
        },
        { uiScale: 125, name: "Ann", setup: { done: true, shown: true } },
      );
      const page = await ctx.newPage();
      await page.goto(site.url);
      await page.waitForTimeout(900);
      const seen = await closeSeen(page, "#tourOffer[open]");
      check("Welcome back has an ✕ in the top right corner", seen.ok && seen.corner);
      await page.click("#tourOffer .dlg-x");
      await page.waitForTimeout(200);
      check("and it closes, with nothing behind it", !(await page.$("dialog[open]")));
      await ctx.close();
    }
    {
      const fake = fakeSupabase(ann(), { ready: true });
      const { ctx, page } = await signInPage(browser, site.url, fake, { viewport });
      await ctx.addInitScript(() => {
        window.__today = "2026-12-25T12:00:00";
      });
      await page.goto(site.url);
      await page.waitForTimeout(500);
      await page.fill("#gateEmail", "ann@example.com");
      await page.fill("#gatePassword", "grace-2026");
      await page.click("#gateForm button[type=submit]");
      await page.waitForTimeout(1200);
      const x = await page.evaluate(() => {
        const r = document.querySelector(".mx-x").getBoundingClientRect();
        return r.width >= 44 && r.right <= innerWidth && r.top >= 0;
      });
      check("Merry Christmas has an ✕ on the screen", x);
      await shot(page, "christmas");
      await page.click(".mx-x");
      await page.waitForTimeout(200);
      check(
        "and it closes, with setup right behind it",
        !(await page.$("#merryChristmas")) && (await isOpen(page, "#setup")),
      );
      await toEnd(page, "#setup");
      check("setup can be left for later from anywhere in it", (await closeSeen(page, "#setup")).ok);
      await shot(page, "setup");
      await page.mouse.click(160, 4);
      await page.waitForTimeout(150);
      check("a tap outside doesn't throw setup away", await isOpen(page, "#setup"));
      await ctx.close();
    }
  }
  // With a clock at the top of the screen, no window reaches up under it, however long its words are.
  if (!ONLY)
    for (const [label, viewport, clock] of [
      ["phone", { width: 390, height: 844 }, 59],
      ["Duo, open", { width: 669, height: 951 }, 82],
      ["iPad sideways", { width: 1000, height: 700 }, 52],
    ]) {
      const page = await browser.newPage({ viewport });
      await page.addInitScript((s) => localStorage.setItem("bible-study:v1", JSON.stringify(s)), base);
      await page.goto(site.url);
      await page.waitForTimeout(1200);
      await page.addStyleTag({
        content: `:root { --top-clear: ${clock}px !important; } * { animation: none !important; transition: none !important; }`,
      });
      const under = await page.evaluate((line) => {
        const full = ".quest, .teach-sheet, .story-book"; // these fill the screen and clear it themselves
        return [...document.querySelectorAll("dialog:not([open])")]
          .filter((d) => d.isConnected && !d.matches(full))
          .map((d) => {
            const long = d.appendChild(document.createElement("div"));
            long.style.cssText = "height: 3000px; flex: none";
            d.showModal();
            const { top, bottom } = d.getBoundingClientRect();
            d.close();
            long.remove();
            return top < line || bottom > innerHeight + 1 ? d.id || d.className : "";
          })
          .filter(Boolean);
      }, clock);
      check(`${label}: every window stays below the clock`, !under.length, under.join());
      await page.close();
    }
} catch (e) {
  stopped = e;
} finally {
  await browser.close();
  site.close();
  finish(stopped);
}
