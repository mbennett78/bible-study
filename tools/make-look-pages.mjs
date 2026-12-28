// Turns the header of each drawn look into a picture file, so the look can show softly on every
// page (styles/looks.css, "A look's painting carried onto every page"). Run it again when a drawn
// header changes, and then tools/make-look-edges.py.
// Run: node tools/make-look-pages.mjs     (writes PNGs; make-look-edges.py turns them into WebP)
import { mkdirSync } from "node:fs";
import { chromium, serve } from "../tests/e2e/harness.mjs";

const LOOKS = ["classic", "classic2", "easter", "fall", "christmas", "masculine", "animated", "nativity"];
const folder = new URL("../img/looks/pages/", import.meta.url).pathname;
mkdirSync(folder, { recursive: true });
const site = await serve();
const browser = await chromium.launch();

// One look: open the app in it, with still pictures, and photograph its header on its own.
async function photograph(look) {
  const ctx = await browser.newContext({
    viewport: { width: 720, height: 900 },
    deviceScaleFactor: 3,
    serviceWorkers: "block",
    reducedMotion: "reduce",
  });
  await ctx.route(/js\/config\.js/, (r) =>
    r.fulfill({ contentType: "text/javascript", body: "window.BIBLE_CONFIG={};" }),
  );
  const saved = {
    apiBibleKey: "k",
    nasbBibleId: "x",
    setup: { done: true },
    buddyMet: true,
    lookPicked: true,
  };
  await ctx.addInitScript((data) => localStorage.setItem("bible-study:v1", JSON.stringify(data)), {
    ...saved,
    style: look,
    graphics: "simple",
  });
  const page = await ctx.newPage();
  await page.goto(site.url);
  await page.waitForTimeout(900);
  await page.evaluate(async (style) => {
    const { seaScene } = await import("./js/art/art.js");
    document.head.insertAdjacentHTML(
      "beforeend",
      "<style>#photo > * { width: 720px !important; height: 340px; margin: 0; border-radius: 0; aspect-ratio: auto; display: block; } #photo ::after, #photo > ::after, #photo .nat-scene::after { display: none; }</style>",
    );
    document.body.insertAdjacentHTML(
      "beforeend",
      `<div id="photo" style="position:fixed;top:0;left:0;width:720px;z-index:99999">${seaScene(style)}</div>`,
    );
  }, look);
  await page.waitForTimeout(500);
  await page.locator("#photo").screenshot({ path: `${folder}${look}.png` });
  await ctx.close();
}

await Promise.all(LOOKS.map(photograph));
await browser.close();
site.close();
