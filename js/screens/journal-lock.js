// The optional passcode on the journal.
import { authEnabled, checkPassword } from "../core/auth.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { signedInUser } from "./account.js";
import { renderJournal } from "./journal.js";

// In Settings, the journal passcode can be seen, changed or removed only after they've typed it
// (or their app password). Leaving Settings, or the app, closes that again.
export let lockProven = false,
  paintLock = () => {};

// Hides the passcode again when someone leaves Settings.
export function closeLockCard() {
  if (lockProven) {
    lockProven = false;
    paintLock();
  }
}

let journalUnlocked = false;

// Scrambles a passcode in a way that can be checked but not read back.
async function hashCode(code) {
  const data = new TextEncoder().encode(`bible-study:${code}`);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Is there a passcode that hasn't been typed yet?
export const journalLocked = () => Boolean(store.get("journalLock")) && !journalUnlocked;

// The journal stays open until the person chooses to lock it again.
export function lockNowButton(rerender) {
  const b = Object.assign(document.createElement("button"), {
    type: "button",
    className: "small lock-now",
    textContent: "🔒 Lock my journal",
  });
  b.addEventListener("click", () => {
    journalUnlocked = false;
    rerender();
    if (rerender !== renderJournal) renderJournal();
  });
  return b;
}

// Unlocking: a big number pad on the screen, like a phone's lock screen, so nobody has to
// find the right keyboard. It opens as soon as the right passcode is tapped in.
export function unlockForm(onDone) {
  const wrap = Object.assign(document.createElement("div"), { className: "keypad-wrap" });
  wrap.innerHTML = `<p class="kp-title">🔒 Your journal is locked</p><p class="muted small-print">Tap your passcode.</p>
    <div class="kp-dots" aria-live="polite"></div>
    <div class="keypad">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "✓"].map((k) => `<button type="button" data-kp="${k}" aria-label="${k === "⌫" ? "Delete" : k === "✓" ? "Unlock" : k}">${k}</button>`).join("")}</div>
    <p class="kp-msg" role="alert"></p>
    ${canProve() ? `<button type="button" class="quiet-link kp-forgot">Forgot passcode?</button>` : ""}`;
  wrap.querySelector(".kp-forgot")?.addEventListener("click", () => askProof({ forgot: true, onDone }));
  let code = "";
  const dots = wrap.querySelector(".kp-dots"),
    msg = wrap.querySelector(".kp-msg");
  // One dot for each number typed so far
  const show = () => {
    dots.innerHTML = Array.from(
      { length: Math.max(4, code.length) },
      (_, i) => `<i class="${i < code.length ? "on" : ""}"></i>`,
    ).join("");
  };
  // Checks the passcode. "final" means they tapped ✓, so a wrong one says so.
  const tryIt = async (final) => {
    if (code.length >= 4 && (await hashCode(code)) === store.get("journalLock")) {
      journalUnlocked = true;
      onDone();
      return;
    }
    if (final) {
      msg.textContent = "That passcode doesn't match. Try again.";
      code = "";
      show();
      wrap.classList.remove("shake");
      void wrap.offsetWidth;
      wrap.classList.add("shake");
    }
  };
  wrap.querySelectorAll("[data-kp]").forEach((b) =>
    b.addEventListener("click", () => {
      const k = b.dataset.kp;
      msg.textContent = "";
      if (k === "⌫") code = code.slice(0, -1);
      else if (k === "✓") {
        tryIt(true);
        return;
      } else if (code.length < 8) code += k;
      show();
      tryIt(code.length === 8);
    }),
  );
  // A keyboard still works too, for anyone who has one.
  wrap.tabIndex = -1;
  wrap.addEventListener("keydown", (e) => {
    if (e.target.closest?.(".kp-forgot")) return;
    if (/^\d$/.test(e.key) && code.length < 8) {
      code += e.key;
      show();
      tryIt(code.length === 8);
    } else if (e.key === "Backspace") {
      code = code.slice(0, -1);
      show();
    } else if (e.key === "Enter") tryIt(true);
  });
  show();
  return wrap;
}

// Their app password can stand in for the journal passcode, so a forgotten passcode never needs
// anything new to remember. Only with a family sign-in; a copy without one has no app password.
export const canProve = () => Boolean(authEnabled && signedInUser);

const PROOF_SAYS = {
  wrong: "That isn't the password you sign in with. Try again.",
  wait: "Too many tries just now. Please wait a minute and try again.",
  offline:
    "This needs the internet, and we couldn't connect. Your journal is safe. Try again when you're back online.",
  busy: "That didn't work just now. Please try again in a minute.",
};

// A passcode is 4 to 8 numbers.
export const goodCode = (code) => /^\d{4,8}$/.test(code);

// Saves a new passcode, or turns the lock off when it's empty.
export async function saveJournalCode(code) {
  store.set("journalLock", code ? await hashCode(code) : "");
  store.set("journalCode", code); // so they can look it up in Settings (Show)
}

const proofSheet = document.createElement("dialog");

// forgot: from the lock screen, app password only, then pick a new passcode (or none).
// Otherwise from Settings: the passcode or the app password opens the passcode card.
export function askProof({ forgot = false, onDone }) {
  proofSheet.innerHTML = `<div class="wb-icon" aria-hidden="true">🔒</div>
    <h2>${forgot ? "Forgot your passcode?" : "Is it you?"}</h2>
    <p class="muted">${forgot ? "Type the password you use to sign in to this app. Then you can pick a new passcode. Everything in your journal stays just as it is." : "Type your journal passcode, or the password you use to sign in to this app."}</p>
    <form id="proofForm">
      <input type="email" autocomplete="username" value="${esc(signedInUser?.email || "")}" hidden readonly>
      <label class="field">${forgot ? "App password" : "Passcode or app password"}<span class="pw-wrap"><input id="proofPw" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false"><button type="button" class="pw-show" data-show="proofPw" aria-label="Show password" aria-pressed="false">Show</button></span></label>
      <button type="submit" class="big-btn" id="proofGo">Continue</button>
    </form>
    <p class="setup-key-status" id="proofMsg" role="alert"></p>
    <p class="muted small-print proof-help">Forgot your app password too? Sign out, then tap Forgot your password? on the sign-in screen and we'll email you.</p>
    <button type="button" class="wb-new" data-cancel>Cancel</button>`;
  proofSheet.querySelector("[data-cancel]").onclick = () => proofSheet.close();
  // Their passcode or app password was sent: check it, then go on.
  $("#proofForm").onsubmit = async (e) => {
    e.preventDefault();
    const v = $("#proofPw").value,
      out = $("#proofMsg"),
      go = $("#proofGo");
    if (!v) {
      out.textContent = "Type it in the box first.";
      return;
    }
    if (!forgot && goodCode(v) && (await hashCode(v)) === store.get("journalLock")) {
      proofSheet.close();
      onDone();
      return;
    }
    go.disabled = true;
    out.textContent = "Checking…";
    const said = await checkPassword(v);
    if (!proofSheet.open || !go.isConnected) return; // they closed it while it was checking
    go.disabled = false;
    if (said !== "ok") {
      out.textContent =
        forgot || said === "wait" || said === "busy"
          ? PROOF_SAYS[said]
          : said === "wrong"
            ? "That isn't your passcode or your app password. Try again."
            : "That isn't your passcode. Checking your app password needs the internet, and we couldn't connect.";
      return;
    }
    if (forgot) newCodeStep(onDone);
    else {
      proofSheet.close();
      onDone();
    }
  };
  proofSheet.showModal();
  $("#proofPw").focus();
}

// The old passcode stays until they've chosen, so closing this early changes nothing.
function newCodeStep(onDone) {
  const x = proofSheet.querySelector(".dlg-x-hold"); // the ✕ stays for this step too
  proofSheet.innerHTML = `<div class="wb-icon" aria-hidden="true">🔑</div>
    <h2>Pick a new passcode</h2>
    <p class="muted">Choose 4 to 8 numbers for your journal.</p>
    <form id="newCodeForm">
      <label class="field">New passcode<input id="newCode" type="text" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="4 to 8 numbers"></label>
      <button type="submit" class="big-btn">Save new passcode</button>
    </form>
    <p class="setup-key-status" id="newCodeMsg" role="alert"></p>
    <button type="button" class="wb-new" id="noCode">Leave my journal unlocked</button>`;
  const finish = async (code) => {
    await saveJournalCode(code);
    journalUnlocked = true;
    paintLock();
    proofSheet.close();
    onDone();
  };
  $("#newCodeForm").onsubmit = (e) => {
    e.preventDefault();
    const code = $("#newCode").value.trim();
    if (!goodCode(code)) {
      $("#newCodeMsg").textContent = "Use 4 to 8 numbers.";
      return;
    }
    finish(code);
  };
  if (x) proofSheet.prepend(x);
  $("#noCode").onclick = () => finish("");
  $("#newCode").focus();
}

// Other screens can't change this file's own values, so they use these.
export const setLockProven = (value) => {
  lockProven = value;
};

export const setPaintLock = (value) => {
  paintLock = value;
};

export const setJournalUnlocked = (value) => {
  journalUnlocked = value;
};

// Adds the passcode window to the page. Runs once, when the app starts.
export function initJournalLock() {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") closeLockCard();
  });
  proofSheet.className = "welcome-back pw-sheet proof-sheet";
  proofSheet.setAttribute("aria-label", "Journal passcode");
  document.body.append(proofSheet);
}
