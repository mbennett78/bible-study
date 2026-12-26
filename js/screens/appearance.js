// How the page looks: theme, contrast, text size and button color.
import { seasonOf, seasonSrc } from "../art/art.js";
import { store } from "../core/store.js";
import { updateMascot } from "./celebrations.js";
import { isStill } from "./looks.js";
import { FEATURES } from "./quick-menu.js";

const CONTRAST_VARS = ["--text", "--muted", "--line", "--verse"];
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
function applyButtonColor() {
  const root = document.documentElement,
    c = (BUTTON_COLORS.find(([v]) => v && v === store.get("buttonColor")) || [])[2];
  root.style.removeProperty("--accent");
  root.style.removeProperty("--accent-soft");
  root.style.setProperty("--look-accent", getComputedStyle(root).getPropertyValue("--accent").trim()); // for the "look's own" swatch
  if (!c) return;
  root.style.setProperty("--accent", c);
  root.style.setProperty("--accent-soft", `color-mix(in srgb, ${c} 12%, #fffdf8)`);
}

// The look whose colors are on the page right now. The pictures at the top of each page use this,
// so they can never show one look's picture with another look's colors.
export const shownLook = () => document.documentElement.dataset.style || "sage";
export function applyAppearance() {
  const theme = store.get("theme");
  if (theme === "auto") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  document.documentElement.style.setProperty("--reading-size", `${store.get("textSize")}px`);
  document.documentElement.dataset.pageWidth = ["narrow", "wide"].includes(store.get("pageWidth"))
    ? store.get("pageWidth")
    : "medium";
  document.documentElement.style.fontSize = store.get("uiScale") > 100 ? `${store.get("uiScale")}%` : "";
  document.documentElement.dataset.graphics = store.get("graphics") || "full";
  const shown = store.get("show") || {};
  for (const f of FEATURES) document.body.classList.toggle(`hide-${f.id}`, shown[f.id] === false);
  const style = store.get("style");
  if (style === "sage") delete document.documentElement.dataset.style;
  else document.documentElement.dataset.style = style;
  if (isStill(style)) document.documentElement.dataset.still = "1";
  else delete document.documentElement.dataset.still;
  // Seasonal changes: the painting (and the header color) follow the time of year.
  if (style === "seasons") {
    document.documentElement.dataset.season = seasonOf();
    document.documentElement.style.setProperty("--season-img", `url(${seasonSrc()})`);
  } else {
    delete document.documentElement.dataset.season;
    document.documentElement.style.removeProperty("--season-img");
  }
  // Match the phone's status bar and Safari's edges to this look's page color.
  const page = getComputedStyle(document.documentElement).getPropertyValue("--page").trim();
  if (page)
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      m.content = page;
    });
  applyContrast();
  applyButtonColor();
  if (typeof updateMascot === "function") updateMascot();
}
