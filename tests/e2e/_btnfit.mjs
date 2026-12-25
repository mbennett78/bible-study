// Audit: words that spill out of their button or run past the screen, on phones, at normal and
// Largest text. Letters are spaced a little wider to allow for the iPhone's wider font.
import { chromium, serve } from "./harness.mjs";
const site = await serve(); const browser = await chromium.launch(); const seen = new Set(); let boxes = 0;
for (const width of [320, 375, 430]) for (const uiScale of [100, 125]) {
  const ctx = await browser.newContext({ viewport: { width, height: 800 } });
  await ctx.route(/js\/config\.js/, (r) => r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }));
  await ctx.route(/api\.bible/, (r) => r.fulfill({ json: { data: { content: '<p><span data-number="1" class="v">1</span>In the beginning God created.</p>' } } }));
  await ctx.addInitScript((uiScale) => localStorage.setItem("bible-study:v1", JSON.stringify({ apiBibleKey: "k", nasbBibleId: "x", setup: { done: true }, tourSeen: true, name: "Melissa", activePath: "general", uiScale, last: { book: "GEN", chapter: 1 } })), uiScale);
  const page = await ctx.newPage(); page.on("pageerror", (e) => console.log("ERR", e.message));
  await page.goto(site.url); await page.waitForTimeout(900);
  await page.addStyleTag({ content: "button, .small, summary { letter-spacing: .035em !important; }" });
  const look = async (where) => {
    const r = await page.evaluate(() => [...document.querySelectorAll("button, .small, a.big-btn")].filter((b) => b.offsetParent && b.textContent.trim() && !b.closest("svg")).map((b) => {
      const box = b.getBoundingClientRect(), range = document.createRange(); let left = 0, right = 0, bottom = 0;
      const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { if (!w.currentNode.data.trim() || w.currentNode.parentElement.closest(".sr-only")) continue; range.selectNodeContents(w.currentNode); for (const q of range.getClientRects()) { if (!q.width) continue; left = Math.max(left, box.left - q.left); right = Math.max(right, q.right - box.right); bottom = Math.max(bottom, q.bottom - box.bottom); } }
      return { n: b.id || b.className || b.parentElement.className, t: b.textContent.trim().slice(0, 30), left: Math.round(left), right: Math.round(right), bottom: Math.round(bottom), off: Math.round(box.right - innerWidth), scroller: Boolean(b.closest(".pt-row, .settings-jump, .chips, .chat-ideas") || b.className === "chat-idea") };
    }));
    boxes += r.length;
    for (const x of r) if (x.left > 1 || x.right > 1 || x.bottom > 2 || (x.off > 1 && !x.scroller)) { const k = `${x.n} ${x.t}`; if (!seen.has(k)) { seen.add(k); console.log(width, uiScale, where, JSON.stringify(x)); } }
  };
  for (const v of ["home", "read", "journal", "notes", "path", "settings"]) {
    await page.evaluate((v) => document.querySelector(`.tabbar [data-view=${v}]`).click(), v); await page.waitForTimeout(400);
    await page.evaluate(() => document.querySelectorAll(".view:not([hidden]) details").forEach((d) => { d.open = true; })); await page.waitForTimeout(100);
    await look(v);
  }
  await page.evaluate(() => { document.querySelector(".tabbar [data-view=path]").click(); document.querySelector("#toMyBible").click(); }); await page.waitForTimeout(200);
  for (const s of ["progress", "history", "favorites"]) { await page.evaluate((s) => document.querySelector(`[data-seg=${s}]`).click(), s); await look(`mybible-${s}`); }
  for (const [name, sel] of [["books", "#refButton"], ["menu", "#menuBtn"], ["help", "#helpBtn"], ["find", "#findTop"], ["chat", ".buddy"], ["games", "[data-open-games]"]]) {
    await page.evaluate((s) => document.querySelector(s).click(), sel); await page.waitForTimeout(400); await look(name);
    await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close()));
  }
  await page.evaluate(() => document.querySelector(".tabbar [data-view=read]").click());
  for (const s of ["stage", "history", "xref", "where"]) { await page.evaluate((s) => document.querySelector(`[data-sheet=${s}]`).click(), s); await page.waitForTimeout(300); await look(`sheet-${s}`); await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close())); }
  await ctx.close();
}
await browser.close(); site.close(); console.log(`done: ${boxes} buttons looked at, ${seen.size} to fix`);
