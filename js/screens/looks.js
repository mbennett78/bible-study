// The list of looks (themes), and choosing one.
import { seaScene } from "../art/art.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { BUTTON_COLORS, applyAppearance } from "./appearance.js";
import { setStyle } from "./seasonal-prayers.js";

// [value, name, short description, swatch colors]. The saved values ("classic", "masculine"...) are
// kept so nobody's choice changes; only the names do. Names say the kind first:
// Animated for drawn, moving scenes, Portrait for paintings, Classic for in between. Every look has
// gentle motion with Lively pictures (js/art/painting-motion.js for the painted ones).
export const LOOKS = [
  [
    "classic",
    "Animated: Crosses",
    "Soft sage, gray and white, with olive branches, three crosses on a hill, soft sun and clouds. Clouds drift and birds glide in Lively pictures.",
    ["#403e3b", "#ffffff", "#616b57"],
  ],
  [
    "classic2",
    "Animated: Fish Basket",
    "Navy, blues and warm browns: olive branches and the five loaves and two fish, softly glowing (John 6). Clouds drift in Lively pictures.",
    ["#1f2b42", "#dfe7f1", "#7a5a40"],
  ],
  [
    "seasons",
    "Seasonal Changes",
    "Warm, glowing painted scenes that change through the year: a New Year's dawn, a winter sunrise, angels, spring rain, Easter, gardens and flowers, Bible-times life, the Sea of Galilee, scrolls by lamplight, Psalm 23, the harvest and Advent. Lights glow and birds, petals or snow drift by in Lively pictures.",
    ["#3a2a20", "#fffaf2", "#e0a85a"],
  ],
  [
    "classic3",
    "Portrait: Holy Land",
    "Hand-colored Holy Land paintings by David Roberts (1839): Jerusalem, Mount Tabor and the Sea of Galilee, in stone, sand and sky colors. The painting changes with the passage you read. Birds and soft clouds pass in Lively pictures.",
    ["#4a3b2c", "#efe6d6", "#8aa0b0"],
  ],
  [
    "classic4",
    "Portrait: Mountain Lake",
    "Deep blue, with a calm painted landscape: snowy mountains, dark pines and a still lake at evening. Stars twinkle and mist drifts in Lively pictures.",
    ["#16233b", "#f4f6fa", "#c9a86a"],
  ],
  [
    "summit",
    "Portrait: Mountains",
    "Slate blue and ember orange, with mountain ridges at dusk, a lone hiker and trail-map lines. Mist drifts and stars twinkle in Lively pictures.",
    ["#1c2230", "#f6ebe4", "#c8622e"],
  ],
  [
    "golden",
    "Portrait: Purple Flowers",
    "A flower meadow at sunset in a black plum velvet border, with butter yellow and ivory. Petals drift and the sunset glows in Lively pictures.",
    ["#24101f", "#f8f1e0", "#c9b06c"],
  ],
  [
    "chapel",
    "Classic: Chapel",
    "Navy, sage and candlelight gold, with a painted chapel by a blue river at sunrise and a garden path. The river sparkles and the windows glow in Lively pictures.",
    ["#3c4a5e", "#f3ede2", "#d9a75a"],
  ],
  [
    "lighthouse",
    "Classic: Lighthouse",
    "Sea blue, brick red and sunset gold, with a painted lighthouse aglow over the waves and a cozy cottage. The lamp shines and the sea sparkles in Lively pictures.",
    ["#2f4f64", "#e8f0f4", "#e0b070"],
  ],
  [
    "peacocks",
    "Portrait: Peacocks",
    "Rich teal, emerald and antique gold, with elegant painted peacocks in a peaceful flowering garden. Petals drift and the evening light glows in Lively pictures.",
    ["#123d43", "#f7f3e8", "#c4a15e"],
  ],
  [
    "farms",
    "Portrait: Country Farms",
    "Warm earth and sage, with an old red barn, grazing cattle, country chickens and bluebonnets beneath an open sky. Birds pass and a few leaves fall in Lively pictures.",
    ["#403326", "#faf5e8", "#788465"],
  ],
  [
    "sunrise",
    "Portrait: Crosses",
    "Soft sunrise gold, olive and weathered wood, in a reverent painting of three crosses on a hill. Only the sunlight glows in Lively pictures.",
    ["#4c4a36", "#fbf6e8", "#c9a564"],
  ],
  [
    "woodland",
    "Classic: Woodland Trail",
    "Evergreen, slate and antique gold, with a painted trail and a clear creek beneath tall pines. The creek sparkles in Lively pictures.",
    ["#344d46", "#f5f5ed", "#c2a269"],
  ],
  [
    "roses",
    "Classic: Rose Courtyard",
    "Dusty rose, sage and cream, with a painted stone garden arch and climbing roses. A few petals drift down in Lively pictures.",
    ["#533b44", "#fbf5ef", "#a8788a"],
  ],
  [
    "nativity",
    "Nativity",
    "Navy night sky, desert browns and a star over Bethlehem. Good all year.",
    ["#1c2742", "#d8a94e", "#5b4636"],
  ],
  [
    "easter",
    "Easter",
    "Sunrise colors, lilies and the empty tomb. Birds fly at sunrise in Lively pictures.",
    ["#5e5578", "#f3d9b9", "#8a9a6e"],
  ],
  [
    "fall",
    "Thanksgiving",
    "The Lord's Supper in the upper room, with harvest wheat and prayers of thanks. Oil lamps flicker and birds fly past the windows in Lively pictures.",
    ["#6e3b22", "#d9a441", "#f4ecdc"],
  ],
  [
    "christmas",
    "Christmas",
    "A big nativity in red, green and gold, under the star.",
    ["#1f3a2e", "#7a3636", "#d4b062"],
  ],
  [
    "masculine",
    "Animated: Fishing Boat",
    "Warm browns, with boats and fish that move.",
    ["#3b2b20", "#efe3d0", "#b8875a"],
  ],
  [
    "animated",
    "Animated: For kids",
    "Bright colors, a friendly lamb, and pictures that change with the Bible story.",
    ["#3f6f7a", "#e9f4f6", "#e07a5f"],
  ],
];

// The order people see everywhere they choose a look: by kind, A to Z, then the
// seasonal ones together at the end, in the order they come in the year (Seasonal changes, which
// runs all year, first). Crosses, first in LOOKS, is the fallback.
const SEASONAL = ["seasons", "easter", "fall", "nativity", "christmas"];

// Sorts looks from A to Z.
const byName = (a, b) => a[1].localeCompare(b[1], "en", { numeric: true });

const KINDS = {
  Animated: "moving scenes",
  Classic: "a little of both",
  Portrait: "calm paintings",
  Seasonal: "through the year",
};

export const LOOK_GROUPS = [
  ...["Animated", "Classic", "Portrait"].map((kind) => [
    kind,
    LOOKS.filter(([, name]) => name.startsWith(`${kind}: `)).sort(byName),
  ]),
  ["Seasonal", SEASONAL.map((id) => LOOKS.find(([v]) => v === id))],
];

// The looks as a grouped drop-down list, with the current one chosen.
export const lookOptions = (cur) =>
  LOOK_GROUPS.map(
    ([g, list]) =>
      `<optgroup label="${g}">${list.map(([v, l]) => `<option value="${v}" ${cur === v ? "selected" : ""}>${esc(l)}</option>`).join("")}</optgroup>`,
  ).join("");

// Calm looks: no cartoons and no confetti, and motion only with Lively pictures (birds, breeze, candles). Nativity and Christmas follow the Pictures setting,
// so their star twinkles with Lively pictures and stays put with Still pictures.
export function isStill(style = store.get("style")) {
  return [
    "classic",
    "classic2",
    "classic3",
    "classic4",
    "golden",
    "summit",
    "chapel",
    "lighthouse",
    "peacocks",
    "farms",
    "sunrise",
    "woodland",
    "roses",
    "seasons",
    "easter",
    "fall",
  ].includes(style);
}

// The For kids look has its own, lighter app around the Bible text (js/screens/kids-look.js).
export const isKidsLook = () => store.get("style") === "animated";

// The only looks that move without being asked: Crosses, Fish Basket and For kids.
const STARTS_LIVELY = ["classic", "classic2", "animated"];

// Which pictures to show: "full" (lively), "still", "simple" or "none". What someone chose always wins,
// whatever look they change to. Until they choose, three looks move (STARTS_LIVELY) and every other look
// is "still": its pictures don't move, but Buddy and the games carry on as usual. ("simple" is
// Still chosen on purpose, which quiets those too.)
export function pictureMode(style = store.get("style")) {
  const chosen = store.get("graphics");
  if (chosen === "lively") return "full";
  if (chosen === "simple" || chosen === "none") return chosen;
  return STARTS_LIVELY.includes(style) ? "full" : "still";
}

// The Pictures button that is on right now (see GRAPHICS below).
export const pictureChoice = () => ({ full: "lively", still: "simple" })[pictureMode()] || pictureMode();

// True when someone chose less movement themselves: no confetti, and a quieter Buddy.
export const wantsCalm = () => ["simple", "none"].includes(store.get("graphics"));

// A drop-down of looks with a live picture of the chosen one right beside it, so people can
// see what they're picking (used in Settings).
function lookPickerHtml(id) {
  const cur = store.get("style");
  const [, , d, sw] = LOOKS.find(([v]) => v === cur) || LOOKS[0];
  return `<label class="field look-pick">Look<select id="${id}">${lookOptions(cur)}</select></label>
    <div class="look-preview" aria-live="polite">${seaScene(cur)}<p><span class="look-sw" aria-hidden="true">${sw.map((c) => `<i style="background:${c}"></i>`).join("")}</span>${esc(d)}</p></div>`;
}

// Choosing from the drop-down changes the look right away.
function wireLookPicker(host, id, after) {
  host.querySelector(`#${id}`).addEventListener("change", (e) => {
    setStyle(e.target.value);
    const keep = document.activeElement === e.target;
    after();
    if (keep) document.getElementById(id)?.focus();
  });
}

// First-time setup shows every look at once as a button, so nobody has to find a closed list.
export function lookTilesHtml() {
  const cur = store.get("style");
  const [, name, d] = LOOKS.find(([v]) => v === cur) || LOOKS[0];
  return `<div class="look-preview" aria-live="polite">${seaScene(cur)}<p><span><strong>${esc(name)}.</strong> ${esc(d)}</span></p></div>
    ${LOOK_GROUPS.map(([g, list]) => `<h3 class="look-group" data-group="${g}">${g} <small>${KINDS[g]}</small></h3><div class="look-tiles" role="group" aria-label="${g} looks">${list.map(([v, l, , sw]) => `<button class="look-opt" data-look="${v}" aria-pressed="${cur === v}"><span class="look-sw" aria-hidden="true">${sw.map((c) => `<i style="background:${c}"></i>`).join("")}</span><strong>${esc(l)}</strong></button>`).join("")}</div>`).join("")}`;
}

// Connects the picture tiles for choosing a look during setup.
export function wireLookTiles(host, after) {
  host.querySelectorAll("[data-look-jump]").forEach((b) =>
    b.addEventListener("click", () =>
      host.querySelector(`[data-group="${b.dataset.lookJump}"]`).scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      }),
    ),
  );
  host.querySelectorAll("[data-look]").forEach((b) =>
    b.addEventListener("click", () => {
      const dlg = host.closest("dialog"),
        at = dlg.scrollTop,
        was = b.getBoundingClientRect().top;
      setStyle(b.dataset.look);
      after();
      // The page is drawn again: keep the button under the finger where it was.
      const now = document.querySelector(`#setupBody [data-look="${b.dataset.look}"]`);
      now.focus({ preventScroll: true });
      dlg.scrollTop = at;
      dlg.scrollTop += now.getBoundingClientRect().top - was;
    }),
  );
}

// Draws the Looks card in Settings.
export function renderLookCard() {
  const grid = $("#lookGrid");
  if (!grid) return;
  // On the Kids' Bible for a while, their own look is waiting, and there's nothing to pick here.
  if (store.kidsVisit())
    grid.innerHTML = `<p class="muted">You're on the Kids' Bible. To choose your own look, go back first: while reading, tap Kids at the top and pick Adult Bible.</p>`;
  else {
    grid.innerHTML = lookPickerHtml("lookSelect");
    wireLookPicker(grid, "lookSelect", renderLookCard);
  }
  const g = pictureChoice();
  $("#lookGraphics").innerHTML = GRAPHICS.map(
    ([v, l]) => `<button data-set-gfx="${v}" aria-pressed="${g === v}">${l}</button>`,
  ).join("");
  $("#lookGraphicsNote").textContent = GRAPHICS.find(([v]) => v === g)[2];
  $("#lookGraphics")
    .querySelectorAll("[data-set-gfx]")
    .forEach((b) =>
      b.addEventListener("click", () => {
        store.set("graphics", b.dataset.setGfx);
        applyAppearance();
        renderLookCard();
      }),
    );
  const bc = store.get("buttonColor") || "";
  $("#lookButtons").innerHTML = BUTTON_COLORS.map(
    ([v, l, c]) =>
      `<button data-set-btn="${v}" aria-pressed="${bc === v}"><i class="btn-sw" style="background:${c || "var(--look-accent, var(--accent))"}" aria-hidden="true"></i>${esc(l)}</button>`,
  ).join("");
  $("#lookButtons")
    .querySelectorAll("[data-set-btn]")
    .forEach((b) =>
      b.addEventListener("click", () => {
        store.set("buttonColor", b.dataset.setBtn);
        applyAppearance();
        renderLookCard();
      }),
    );
}

export const GRAPHICS = [
  [
    "lively",
    "Lively",
    "Gentle motion in every look: birds and doves in flight, branches and flowers in the breeze, fish swimming, twinkling stars. Plus friendly characters and confetti in the playful looks. For kids, Animated: Crosses and Fish Basket start this way.",
  ],
  [
    "simple",
    "Still",
    "The same scenes, maps and borders, drawn still and elegant: no cartoon faces, no motion and no confetti. A good fit for anyone who'd rather not have cartoons. Every other look starts with its pictures still.",
  ],
  ["none", "Text only", "Just the Bible text and tools, no pictures."],
];
