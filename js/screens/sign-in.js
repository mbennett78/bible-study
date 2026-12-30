// Signing in, joining with the family code, and choosing a new password.
import { seaScene } from "../art/art.js";
import { preloadChristmas } from "../art/christmas.js";
import { changePassword, emailSignInLink, joinFamily, signIn, verifyEmailCode } from "../core/auth.js";
import { $, esc } from "../core/dom.js";
import { christmasWeek, store } from "../core/store.js";
import { applyAppearance } from "./appearance.js";
import { setupSet } from "./setup.js";

export const standalone =
  window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

export const isApple =
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export const STARTER_KEY = "bible-study:pw-starter",
  RESET_KEY = "bible-study:pw-reset";

let STARTER_PASSWORD;

// Reads a yes-or-no value kept on this device, or sets it when "on" is given.
export const flag = (k, on) => {
  try {
    if (on === undefined) return localStorage.getItem(k) === "1";
    if (on) localStorage.setItem(k, "1");
    else localStorage.removeItem(k);
  } catch {
    return false;
  }
};

const GATE_HELLO = "Sign in with your email and password.";

// Shows the sign-in page and waits until someone is in. It has three forms:
//   1. Sign in with an email and password.
//   2. Join with the family code.
//   3. Forgot password: an email brings a link and a code.
export function showGate(note = "") {
  return new Promise((resolve) => {
    const gate = $("#gate"),
      form = $("#gateForm"),
      codeForm = $("#gateCodeForm"),
      err = $("#gateErr"),
      msg = $("#gateMsg");
    const look = store.signInLook();
    applyAppearance(look);
    $("#gateArt").innerHTML = seaScene(look);
    if (note) err.textContent = note;
    // Apple keeps the Home Screen icon's sign-in apart from Safari's, so signing in to one
    // doesn't sign in the other. Say so before anyone signs in twice.
    if (isApple) {
      $("#gateIconTip").hidden = false;
      $("#gateIconTip").innerHTML = standalone
        ? "Sign in here once and this icon remembers you, even if you already signed in with Safari."
        : "<strong>Want the icon on your Home Screen?</strong> Add it first (Share, then Add to Home Screen). Then open the icon and sign in there, just once. The icon and Safari each remember you separately.";
    }
    gate.hidden = false;
    if (christmasWeek()) preloadChristmas();
    const done = (user) => {
      gate.hidden = true;
      $("#gatePassword").value = $("#gateCode").value = "";
      resolve(user);
    };
    const busy = (btn, on, label) => {
      btn.disabled = on;
      btn.textContent = label;
    };
    // 1. Sign in
    form.onsubmit = async (e) => {
      e.preventDefault();
      const email = $("#gateEmail").value.trim().toLowerCase(),
        password = $("#gatePassword").value;
      if (!email || !password) return;
      err.textContent = "";
      const btn = form.querySelector("button[type=submit]");
      busy(btn, true, "Signing in…");
      try {
        const user = await signIn(email, password);
        // Signed in with the starter password: they'll be asked to choose their own.
        flag(STARTER_KEY, password.trim().toLowerCase() === STARTER_PASSWORD);
        done(user);
      } catch (x) {
        err.textContent = x.message;
      }
      busy(btn, false, "Sign in");
    };
    // 2. Join.
    // New here: the family code, their own email and their own password make the account.
    const joinForm = $("#gateJoinForm"),
      joinBtn = $("#gateJoin");
    const showJoin = (on) => {
      joinForm.hidden = !on;
      form.hidden = on;
      joinBtn.hidden = on;
      err.textContent = "";
      msg.textContent = on
        ? "Welcome! Type the family code you were given, then make your own account."
        : GATE_HELLO;
      if (on) $("#joinCode").focus();
    };
    joinBtn.onclick = () => showJoin(true);
    $("#joinBack").onclick = () => showJoin(false);
    joinForm.onsubmit = async (e) => {
      e.preventDefault();
      const email = $("#joinEmail").value.trim().toLowerCase(),
        password = $("#joinPassword").value,
        name = $("#joinName").value.trim();
      const problem = passwordProblem(password);
      if (problem) {
        err.textContent = problem;
        $("#joinPassword").focus();
        return;
      }
      err.textContent = "";
      const btn = joinForm.querySelector("button[type=submit]");
      busy(btn, true, "Setting up your account…");
      try {
        await joinFamily({ code: $("#joinCode").value, name, email, password });
        $("#gateEmail").value = email; // if signing in hiccups, they only need their new password
        try {
          const user = await signIn(email, password);
          flag(STARTER_KEY, false);
          $("#joinPassword").value = $("#joinCode").value = "";
          done(user);
        } catch {
          showJoin(false);
          msg.textContent =
            "Your account is ready. Sign in with your email and the password you just picked.";
        }
      } catch (x) {
        err.textContent = x.message;
      }
      busy(btn, false, "Join the family");
    };
    // 3. Forgot password: send the email, then check the code from it.
    $("#gateForgot").onclick = async () => {
      const email = $("#gateEmail").value.trim().toLowerCase();
      if (!email || !$("#gateEmail").checkValidity()) {
        err.textContent = "Type your email first, then tap Forgot your password.";
        $("#gateEmail").focus();
        return;
      }
      err.textContent = "";
      const btn = $("#gateForgot");
      busy(btn, true, "Sending…");
      try {
        await emailSignInLink(email);
        flag(RESET_KEY, true);
        msg.innerHTML = `We emailed <strong>${esc(email)}</strong>. Tap <strong>Sign in</strong> in that email: it opens Bible Study and asks you for a new password. Then come back here and sign in with it. If the email shows a 6-digit code instead, type it below. (It can take a minute to arrive. Check the junk folder too.)`;
        form.hidden = true;
        joinBtn.hidden = true;
        codeForm.hidden = false;
        $("#gateCode").focus();
      } catch (x) {
        err.textContent = x.message;
      }
      busy(btn, false, "Forgot your password?");
    };
    codeForm.onsubmit = async (e) => {
      e.preventDefault();
      const email = $("#gateEmail").value.trim().toLowerCase(),
        code = $("#gateCode").value.replace(/\D/g, "");
      if (code.length !== 6) {
        err.textContent = "The code is 6 numbers. Please check the email and type all six.";
        return;
      }
      err.textContent = "";
      const btn = codeForm.querySelector("button[type=submit]");
      busy(btn, true, "Checking…");
      try {
        const user = await verifyEmailCode(email, code);
        flag(RESET_KEY, true);
        done(user);
      } catch (x) {
        err.textContent = x.message;
      }
      busy(btn, false, "Sign in with the code");
    };
    $("#gateBack").onclick = () => {
      codeForm.hidden = true;
      form.hidden = false;
      joinBtn.hidden = false;
      err.textContent = "";
      msg.textContent = GATE_HELLO;
    };
  });
}

// Choosing a new password after "Forgot your password?", or replacing the starter password
// when first-time setup is already done on this device.
const pwSheet = document.createElement("dialog");

// Asks for a new password, after a reset or a temporary one.
export function askNewPassword(reason) {
  pwSheet.innerHTML = `<div class="wb-icon" aria-hidden="true">🔑</div>
    <h2>Choose a new password</h2>
    <p class="muted">${reason === "reset" ? "You're signed in from the email. Now choose a new password you'll remember." : "You signed in with the starter password. Please choose your own."}</p>
    <label class="field">New password<span class="pw-wrap"><input id="pwNew" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" data-lpignore="true" data-1p-ignore placeholder="At least 6 letters or numbers"><button type="button" class="pw-show" data-show="pwNew" aria-label="Hide password" aria-pressed="true">Hide</button></span></label>
    <button type="button" class="big-btn" id="pwSave">Save my password</button>
    <p class="setup-key-status" id="pwSheetMsg" role="status"></p>
    <button type="button" class="wb-new" id="pwLater">Not now</button>`;
  pwSheet.showModal();
  $("#pwLater").onclick = () => pwSheet.close();
  $("#pwSave").onclick = async () => {
    const out = $("#pwSheetMsg"),
      problem = passwordProblem($("#pwNew").value);
    if (problem) {
      out.textContent = problem;
      return;
    }
    $("#pwSave").disabled = true;
    out.textContent = "Saving…";
    try {
      await changePassword($("#pwNew").value);
      flag(STARTER_KEY, false);
      flag(RESET_KEY, false);
      setupSet({ password: true });
      out.textContent = "Saved ✓ Use this password next time you sign in.";
      setTimeout(() => pwSheet.close(), 1400);
    } catch (x) {
      out.textContent = x.message;
      $("#pwSave").disabled = false;
    }
  };
}

// The same rules everywhere a password is chosen.
export function passwordProblem(a, b) {
  if (!a.trim()) return "Type the password you'd like in the box first.";
  if (a.length < 6) return "Please use at least 6 letters or numbers.";
  if (b !== undefined && a !== b) return "Those two don't match. Please type them again.";
  if (a.trim().toLowerCase() === STARTER_PASSWORD)
    return "Please choose something different from the starter password.";
  return "";
}

// Gets the sign-in windows ready. Runs once, when the app starts.
export function initSignIn() {
  // Everyone stays signed in until they tap Sign out. There used to be a
  // "Keep me signed in" switch; its old setting is cleared so nobody is asked every time.
  try {
    localStorage.removeItem("bible-study:sign-out-on-close");
  } catch {
    /* storage blocked */
  }
  // A first password that has to be replaced: the one in js/config.js if a family set one, or else the
  // app's own name, which anyone could guess.
  const appName = $("meta[name=apple-mobile-web-app-title]").content.replace(/\s/g, "");
  STARTER_PASSWORD = String((window.BIBLE_CONFIG || {}).starterPassword || appName).toLowerCase();
  // "Show" buttons beside password boxes, for anyone who finds the dots hard to check.
  document.addEventListener("click", (e) => {
    const b = e.target.closest?.(".pw-show");
    if (!b) return;
    const input = document.getElementById(b.dataset.show),
      on = input.type === "password";
    input.type = on ? "text" : "password";
    b.textContent = on ? "Hide" : "Show";
    b.setAttribute("aria-pressed", String(on));
    b.setAttribute("aria-label", on ? "Hide password" : "Show password");
  });
  pwSheet.className = "welcome-back pw-sheet";
  pwSheet.setAttribute("aria-label", "Choose a new password");
  document.body.append(pwSheet);
}
