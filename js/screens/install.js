// Adding the app to the home screen.
import { $ } from "../core/dom.js";
import { isApple, standalone } from "./sign-in.js";
import { setUpdateReady } from "./updates.js";

const isAndroid = /Android/.test(navigator.userAgent);
let installEvent = null; // Chrome's own "add to home screen" question, kept until they tap the button

// Settings, This device: the steps for this kind of phone, or a button where Chrome offers one.
// Hidden once the app is on the home screen.
export function initInstall() {
  if (standalone) $("#installCard").hidden = true;
  else {
    $("#installIos").hidden = isAndroid;
    $("#installAndroid").hidden = isApple;
  }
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
