// Adding the app to the home screen.
import { $ } from "../core/dom.js";
import { isApple, standalone } from "./sign-in.js";
import { setUpdateReady } from "./updates.js";

/* ---------- Home-screen install ---------- */
const isAndroid = /Android/.test(navigator.userAgent);
let installEvent = null;

// Sets up this part of the page when the app opens. app.js calls these in order.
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

  // Updates: check for a new version each time the app opens or comes back to the screen.
  // A new version never interrupts anyone: it waits until the app is next opened fresh, or
  // until they come back after 15 minutes away (when the app goes to Home anyway), and never
  // while reading aloud, playing a game, writing, or in the middle of any open window.
  // Saved reading, notes, journals and keys are kept (they live on the device, not in the update).
  if ("serviceWorker" in navigator) {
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
}
