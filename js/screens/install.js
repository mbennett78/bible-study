// Adding the app to the home screen.
import { $ } from "../core/dom.js";
import { isApple, standalone } from "./sign-in.js";
import { setUpdateReady } from "./updates.js";

const isAndroid = /Android/.test(navigator.userAgent);
const isIPad = isApple && !/iPhone|iPod/.test(navigator.userAgent);

// True on a phone or tablet that has the app open in a browser, not from its own icon.
export const needsIcon = !standalone && (isApple || isAndroid);
let installEvent = null; // Chrome's own "add to home screen" question, kept until they tap the button

// Small drawings for the steps: what to look for, not pictures of Apple's or Google's own screens.
const phone = (inside) =>
  `<svg viewBox="32 0 56 80" aria-hidden="true"><rect x="38" y="4" width="44" height="72" rx="7" class="kg-phone"/>${inside}</svg>`;
const SHARE_BTN = `<rect x="46" y="50" width="28" height="18" rx="6" class="kg-btn"/><path class="kg-line" d="M57 58h-2v7h10v-7h-2M60 62v-9M57.500 55.500 60 53l2.500 2.500"/>`;
const ICON_PICS = {
  share: phone(SHARE_BTN),
  shareTop: phone(`<g transform="translate(0 -40)">${SHARE_BTN}</g>`), // an iPad has it at the top
  menu: phone(
    `<rect x="56" y="10" width="20" height="18" rx="6" class="kg-btn"/><g class="kg-dots"><circle cx="66" cy="14.500" r="1.400"/><circle cx="66" cy="19" r="1.400"/><circle cx="66" cy="23.500" r="1.400"/></g>`,
  ),
  add: phone(
    `<rect x="42" y="32" width="36" height="14" rx="4" class="kg-btn"/><text x="60" y="37.800" class="kg-t kg-on">Add to</text><text x="60" y="43.300" class="kg-t kg-on">Home Screen</text>`,
  ),
  open: phone(
    `<g class="kg-field"><rect x="43" y="12" width="9" height="9" rx="2.500"/><rect x="55.500" y="12" width="9" height="9" rx="2.500"/><rect x="68" y="12" width="9" height="9" rx="2.500"/></g><rect x="50" y="34" width="20" height="20" rx="5" class="kg-btn"/><path class="kg-line" d="M60 38v12M55.500 42h9"/><text x="60" y="61" class="kg-t">Bible</text>`,
  ),
};

// How to put the app on the Home Screen, for the kind of phone or tablet in hand.
// Used by the last step of first-time setup and by Settings, This device.
export function homeScreenSteps() {
  const steps = isAndroid
    ? [
        ["menu", "Open the menu", "In Chrome, tap the three dots <b>⋮</b> at the top."],
        ["add", "Add it", "Tap <b>Add to Home screen</b> or <b>Install app</b>."],
        ["open", "Use the icon from now on", "Open the app from its new icon."],
      ]
    : [
        [
          isIPad ? "shareTop" : "share",
          "Tap Share",
          "In Safari, it's a square with an arrow. If you don't see it, tap the three dots or lines by the web address first.",
        ],
        [
          "add",
          "Tap Add to Home Screen",
          "If you don't see it, scroll down or tap <b>View More</b>. Then tap <b>Add</b>.",
        ],
        [
          "open",
          "Use the icon from now on",
          "Open the app from its new icon and sign in there once. It remembers you after that.",
        ],
      ];
  return `<ol class="key-steps icon-steps">${steps.map(([pic, title, text], i) => `<li><div class="ks-pic">${ICON_PICS[pic]}</div><div><b class="ks-h">${i + 1}. ${title}</b><p>${text}</p></div></li>`).join("")}</ol>`;
}

// Settings, This device: the steps for this kind of phone, or a button where Chrome offers one.
// Hidden once the app is on the home screen.
export function initInstall() {
  if (standalone) $("#installCard").hidden = true;
  else if (needsIcon) $("#installSteps").innerHTML = homeScreenSteps();
  window.addEventListener("beforeinstallprompt", (e) => {
    // Chrome on Android offers this
    e.preventDefault();
    installEvent = e;
    $("#installBtn").hidden = false;
  });
  $("#installBtn").addEventListener("click", async () => {
    if (!installEvent) return;
    installEvent.prompt();
    await installEvent.userChoice;
    installEvent = null;
    $("#installBtn").hidden = true;
  });
  window.addEventListener("appinstalled", () => {
    $("#installCard").hidden = true;
  });

  watchForUpdates();
}

// Updates: check for a new version each time the app opens or comes back to the screen.
// A new version never interrupts anyone: it waits until the app is next opened fresh, or
// until nobody has touched it for 15 minutes (updates.js), and never
// while reading aloud, playing a game, writing, or in the middle of any open window.
// Saved reading, notes, journals and keys are kept (they live on the device, not in the update).
function watchForUpdates() {
  if (!("serviceWorker" in navigator)) return;
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker
    .register("sw.js", { updateViaCache: "none" })
    .then((reg) => {
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") reg.update().catch(() => {});
      });
    })
    .catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) return; // first install: nothing to refresh
    setUpdateReady(true);
    // No banner: updates arrive quietly, so nobody is overwhelmed with notes.
  });
}
