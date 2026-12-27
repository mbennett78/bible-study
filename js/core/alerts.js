// Alerts about games, for people who ask for them: someone challenged you, your duel has a result,
// or your family game is over. They're off until a person turns them on, for each phone or tablet.
//
// How an alert travels: this device gets an address from its own alert service (Apple's, Google's,
// Mozilla's or Microsoft's), and Supabase keeps it. When something happens in a game, the app tells
// the game-alerts function (supabase/functions/game-alerts), which checks it and sends the words to
// that address. sw.js shows them. No phone numbers or emails are used.
import { alertDevices, authEnabled, gameAlerts } from "./auth.js";

const supported = () =>
  authEnabled && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

// On an iPhone or iPad, alerts only work in the app opened from its Home Screen icon.
const needsIcon = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    ? !(matchMedia("(display-mode: standalone)").matches || navigator.standalone === true)
    : false;

// The app's service worker, or null if it isn't there within a few seconds.
const worker = () =>
  Promise.race([navigator.serviceWorker.ready, new Promise((r) => setTimeout(() => r(null), 4000))]);

const currentDevice = async () => (await worker())?.pushManager.getSubscription() ?? null;

// "on", "off", "icon" (open it from the Home Screen first), "blocked" (turned off in the device's
// own settings) or "no" (this browser can't).
async function alertState() {
  if (authEnabled && needsIcon()) return "icon";
  if (!supported()) return "no";
  if (Notification.permission === "denied") return "blocked";
  try {
    return Notification.permission === "granted" && (await currentDevice()) ? "on" : "off";
  } catch {
    return "no";
  }
}

const bytes = (base64url) =>
  Uint8Array.from(atob(base64url.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

// Turns alerts on: ask the person's permission, get this device's address, and give it to Supabase.
// Asking comes first, because Apple only allows it straight after a tap. Answers with the new state,
// or "failed".
async function turnOn() {
  if ((await Notification.requestPermission()) !== "granted") return alertState();
  try {
    const answer = await gameAlerts({ action: "key" });
    if (!answer?.key) return "failed";
    const push = (await worker()).pushManager;
    const device = await push.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(answer.key) });
    const { endpoint, keys } = device.toJSON();
    const saved = await alertDevices.add({
      device: endpoint,
      device_key: keys.p256dh,
      device_auth: keys.auth,
    });
    if (saved.ok) return "on";
    await device.unsubscribe();
  } catch {
    /* no internet, or the alert service refused */
  }
  return "failed";
}

// Turns them off on this device. Also used when signing out, so the next person to use a shared
// tablet doesn't get someone else's alerts.
export async function alertsOff() {
  if (!supported()) return;
  try {
    const device = await currentDevice();
    if (!device) return;
    await alertDevices.remove(device.endpoint);
    await device.unsubscribe();
  } catch {
    /* offline: Supabase drops the address the next time an alert can't be delivered */
  }
}

// Lets the function know something happened: "duel" (a challenge), "duel-done" or "game". It works
// out who should hear and what to say, and sends each alert only once.
export function tellPlayers(kind, id) {
  gameAlerts({ action: "tell", kind, id });
}

const WORDS = {
  on: "This device will tell you.",
  off: "Off until you turn it on.",
  icon: "To turn this on, open the app from its icon on your Home Screen.",
  blocked: "Alerts for this app are turned off in this device's own settings.",
  failed: "That didn't work just now. Please try again in a minute.",
};

// Draws the switch into a box. Nothing is drawn where alerts can't work.
export async function drawAlertSwitch(box, state) {
  state ||= await alertState();
  if (state === "no") return;
  const fixed = state === "icon" || state === "blocked";
  box.innerHTML = `<div class="q-alerts"><label><span><b>🔔 Tell me when it's my turn</b><small role="status">${WORDS[state]}</small></span>
    ${fixed ? "" : `<input type="checkbox" role="switch"${state === "on" ? " checked" : ""}>`}</label></div>`;
  box.querySelector("input")?.addEventListener("change", async (e) => {
    e.target.disabled = true;
    if (e.target.checked) return drawAlertSwitch(box, await turnOn());
    await alertsOff();
    drawAlertSwitch(box, "off");
  });
}
