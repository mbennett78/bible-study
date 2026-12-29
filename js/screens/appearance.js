// How the page looks: theme, contrast, text size and button color.
import { seasonOf, seasonSrc } from "../art/art.js";
import { store } from "../core/store.js";
import { updateMascot } from "./celebrations.js";
import { isStill, pictureMode } from "./looks.js";
import { FEATURES } from "./quick-menu.js";
import { applyToolbar } from "./toolbar.js";

const CONTRAST_VARS = ["--text", "--muted", "--line", "--verse"];

// Stronger contrast: darker words on a light page, or lighter words on a dark one.
function applyContrast() {
  const root = document.documentElement;
  CONTRAST_VARS.forEach((v) => root.style.removeProperty(v));
  root.toggleAttribute("data-contrast", Boolean(store.get("contrast")));
  if (!store.get("contrast")) return;
  const bg = getComputedStyle(root).getPropertyValue("--bg").trim();
  const m = bg.match(/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i);
  const dark = m
    ? parseInt(m[1], 16) * 0.3 + parseInt(m[2], 16) * 0.59 + parseInt(m[3], 16) * 0.11 < 128
    : false;
  const [t, mu, li] = dark ? ["#ffffff", "#e6e6e6", "#9a9a9a"] : ["#000000", "#1f1f1f", "#6b6b6b"];
  root.style.setProperty("--text", t);
  root.style.setProperty("--muted", mu);
  root.style.setProperty("--line", li);
  root.style.setProperty("--verse", mu);
}

// The big buttons' color (Continue My Bible, Read aloud, ...): the look's own, the header's
// color, or one of a few calm colors. All are dark enough for white words on them.
export const BUTTON_COLORS = [
  ["", "The look's own", ""],
  ["header", "Same as the top bar", "var(--page)"],
  ["sage", "Sage green", "#5f7a5a"],
  ["navy", "Navy", "#2f3f5c"],
  ["teal", "Teal", "#2f6468"],
  ["plum", "Plum", "#6a4a6e"],
  ["rust", "Rust", "#9a4f2e"],
  ["brown", "Dark chocolate", "#46342a"],
];

// Uses the button color they picked. With none picked, the look's own color stays.
function applyButtonColor() {
  const root = document.documentElement,
    c = (BUTTON_COLORS.find(([v]) => v && v === store.get("buttonColor")) || [])[2];
  root.style.removeProperty("--accent");
  root.style.removeProperty("--accent-soft");
  root.style.removeProperty("--button-art");
  root.style.setProperty("--look-accent", getComputedStyle(root).getPropertyValue("--accent").trim()); // for the "look's own" swatch
  if (!c) return;
  root.style.setProperty("--accent", c);
  root.style.setProperty("--button-art", "none"); // their color, without the look's own finish
  root.style.setProperty("--accent-soft", `color-mix(in srgb, ${c} 12%, #fffdf8)`);
}

// The look whose colors are on the page right now. The pictures at the top of each page use this,
// so they can never show one look's picture with another look's colors.
export const shownLook = () => document.documentElement.dataset.style || "classic";

// Puts every appearance choice on the page. Runs when the app opens and after any change.
//   1. Light or dark, word size, page width and button size.
//   2. Hide the parts they turned off.
//   3. The look, and whether its pictures move.
//   4. The season's painting, for the look that changes through the year.
//   5. The buttons on the toolbar.
//   6. The phone's status bar, contrast and button color, which depend on the look.
// The sign-in page names its own look; everywhere else it's the one this person has.
export function applyAppearance(style = store.get("style")) {
  const root = document.documentElement;
  const theme = store.get("theme");
  if (theme === "auto") delete root.dataset.theme;
  else root.dataset.theme = theme;
  root.style.setProperty("--reading-size", `${store.get("textSize")}px`);
  const width = store.get("pageWidth");
  root.dataset.pageWidth = ["narrow", "wide"].includes(width) ? width : "medium";
  root.style.fontSize = store.get("uiScale") > 100 ? `${store.get("uiScale")}%` : "";
  root.dataset.graphics = pictureMode(style);
  root.dataset.buddySize = store.get("buddySize") || "";

  const shown = store.get("show") || {};
  for (const f of FEATURES) document.body.classList.toggle(`hide-${f.id}`, shown[f.id] === false);

  const newLook = root.dataset.style !== style;
  root.dataset.style = style;
  if (isStill(style)) root.dataset.still = "1";
  else delete root.dataset.still;

  // Seasonal changes: the painting (and the header color) follow the time of year.
  if (style === "seasons") {
    root.dataset.season = seasonOf();
    // The full address, because a style file would look for the picture in its own folder.
    root.style.setProperty("--season-img", `url(${new URL(seasonSrc(), document.baseURI)})`);
  } else {
    delete root.dataset.season;
    root.style.removeProperty("--season-img");
  }

  // Match the phone's status bar and Safari's edges to this look's page color.
  const page = getComputedStyle(root).getPropertyValue("--page").trim();
  if (page)
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      m.content = page;
    });
  applyToolbar();
  applyContrast();
  applyButtonColor();
  updateMascot();
  // The For kids look has fewer parts, so the panel and the reading bar are drawn again.
  if (newLook) document.dispatchEvent(new Event("look-changed"));
}
