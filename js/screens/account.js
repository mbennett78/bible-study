// The person's account: backup, sign out and the button in the top corner.
import { alertsOff } from "../core/alerts.js";
import {
  authEnabled,
  changePassword,
  checkPassword,
  checkSignedIn,
  loadBackup,
  saveBackup,
  signOut,
  signOutOtherDevices,
  soon,
} from "../core/auth.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import {
  NOT_CHECKED,
  askDelete,
  askNewEmail,
  askSignOutAll,
  clearIfDeleted,
  emailWaiting,
  isOrganizerAccount,
} from "./account-changes.js";
import { applyAppearance } from "./appearance.js";
import { renderHome } from "./home.js";
import { journalLocked, lockNow, notesLocked, whatLocks } from "./journal-lock.js";
import { renderJournal } from "./journal.js";
import { renderMyStudy } from "./my-reading.js";
import { keepOldTab } from "./open-passages.js";
import { organizerGate } from "./organizer.js";
import { reader } from "./read-aloud.js";
import { openChapter } from "./reader.js";
import { STARTER_KEY, flag, passwordProblem } from "./sign-in.js";
import { updatePathBits } from "./study-paths.js";
import { applyVerseMarks } from "./verse-tools.js";

/* ---------- Family sign-in ---------- */
// When sign-in is on (js/config.js has the Supabase details), nobody gets past this
// screen until they sign in. A sign-in stays on the device until they sign out.
export let signedInUser = null;

/* ---------- Backup: reading, notes and journal, never the Bible keys ---------- */

let lastBackup = "";
let backupBusy = false;
let signInAsked = 0; // when Supabase was last asked if this sign-in still stands

// A new device whose backup couldn't be read at the start: the next one that arrives also brings
// back name, text size and other choices. Remembered in case the app closes before then.
const LATE_KEY = "bible-study:backup-late";
export const backupIsLate = (late) => {
  try {
    if (late) localStorage.setItem(LATE_KEY, signedInUser.id);
    else localStorage.removeItem(LATE_KEY);
  } catch {
    /* storage blocked */
  }
};

// True when this person's backup is still waiting to be read on this device.
function wasLate() {
  try {
    return localStorage.getItem(LATE_KEY) === signedInUser.id;
  } catch {
    return false;
  }
}

// First, at most once a minute, it asks whether they signed out on all their devices.
// Each backup then brings in what the person's other devices saved, so an iPhone and an
// iPad stay in step on their own: reading, journal, highlights and bookmarks.
//   1. Read the saved backup. If it can't be read, stop, so nothing is saved over it.
//   2. Add in anything new from it.
//   3. Save everything back.
export async function backupNow() {
  if (!signedInUser || backupBusy) return;
  backupBusy = true;
  if (Date.now() - signInAsked > 60000) {
    signInAsked = Date.now();
    await checkSignedIn();
  }
  try {
    const b = await loadBackup(); // throws if it can't be read, and then nothing is saved over it
    const settings = wasLate();
    if (b?.data && store.mergeFrom(b.data, { settings })) {
      if (settings) applyAppearance();
      afterSync();
    }
    if (settings) backupIsLate(false);
    if (await saveBackup(store.snapshot())) {
      lastBackup = new Date().toISOString();
      showBackupStatus();
    } else await clearIfDeleted();
  } catch {
    /* offline: next change tries again */
  }
  backupBusy = false;
}

// Shows what just arrived from another device, without interrupting anything:
//   1. The look they picked there.
//   2. The chapter they reached, unless they're reading here now.
//   3. The study, Home, reading and journal screens, whichever is open.
function afterSync() {
  try {
    if (document.documentElement.dataset.style !== store.get("style")) applyAppearance(); // a look picked on another device
    // Read further on another device: have that chapter ready, unless they're reading here now.
    const place = store.get("place"),
      here = store.get("last");
    if (
      place &&
      $("#view-read").hidden &&
      !reader.playing &&
      (place.book !== here.book || place.chapter !== here.chapter)
    ) {
      keepOldTab(place);
      openChapter(place.book, place.chapter, { scroll: false });
    }
    updatePathBits();
    if (!$("#view-home").hidden) renderHome();
    if (!$("#view-books").hidden) renderMyStudy();
    const { book, chapter } = store.get("last");
    if (!$("#view-read").hidden) {
      applyVerseMarks(book, chapter);
      if (!document.activeElement?.matches?.("textarea, input")) renderJournal();
    }
  } catch {
    /* the next screen change shows it */
  }
}

// The "Last backup 9:15 AM" line under Account.
function showBackupStatus() {
  const el = $("#backupStatus");
  if (el)
    el.textContent = lastBackup
      ? `Last backup ${new Date(lastBackup).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}.`
      : "";
}

/* ---------- Settings, Account ---------- */

// Draws the Account part: who's signed in, bring in progress, change password or email, sign out,
// delete.
export function renderAccount() {
  const el = $("#accountBody");
  if (!el || !authEnabled) return;
  el.innerHTML = signedInUser
    ? `<p class="account-line">Signed in as <strong>${esc(signedInUser.email || "")}</strong></p>
       <p class="muted small-print">This device stays signed in until you tap Sign out. On a computer other people use, sign out when you finish.</p>
       <p class="muted small-print">Your reading, notes and journal are saved on this device and backed up to your account, so an update or a new phone never loses your place. <span id="backupStatus"></span></p>
       <button class="small" id="mergeBackup">Bring in progress from my other devices</button><p class="small-print" id="mergeMsg"></p>
       <details class="share-key"><summary>Change my password</summary>
         <label class="field">Password you use now<span class="pw-wrap"><input id="oldPassword" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false"><button type="button" class="pw-show" data-show="oldPassword" aria-label="Show password" aria-pressed="false">Show</button></span></label>
         <label class="field">New password<span class="pw-wrap"><input id="newPassword" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" data-lpignore="true" data-1p-ignore placeholder="At least 6 letters or numbers"><button type="button" class="pw-show" data-show="newPassword" aria-label="Hide password" aria-pressed="true">Hide</button></span></label>
         <button class="small" id="savePassword">Save new password</button><p class="small-print" id="pwMsg" role="status"></p>
         <button class="small" id="outOthers" hidden>Sign out my other devices</button>
         <p class="muted small-print">Forgot the one you use now? Sign out, then tap Forgot your password? on the sign-in screen.</p></details>
       <div class="acct-changes">
         <button class="small" id="changeEmail">Change my email</button>
         ${emailWaiting(signedInUser) ? `<p class="small-print">Waiting for you to tap the link we emailed to <strong>${esc(emailWaiting(signedInUser))}</strong>. Until then, keep signing in with ${esc(signedInUser.email || "your current email")}.</p>` : ""}
       </div>
       <div class="acct-out">
         <button class="small" id="signOutBtn">Sign out</button>
         <button class="small" id="signOutAll">Sign out on all devices</button>
       </div>
       ${isOrganizerAccount(signedInUser) ? "" : `<div class="acct-delete"><button class="quiet-link" id="deleteAccount">Delete my account</button></div>`}`
    : `<p class="muted small-print">Not signed in.</p>`;
  showBackupStatus();
  $("#mergeBackup")?.addEventListener("click", bringInProgress);
  $("#savePassword")?.addEventListener("click", saveNewPassword);
  $("#outOthers")?.addEventListener("click", signOutOthers);
  $("#changeEmail")?.addEventListener("click", askNewEmail);
  $("#signOutAll")?.addEventListener("click", askSignOutAll);
  $("#deleteAccount")?.addEventListener("click", askDelete);
  $("#signOutBtn")?.addEventListener("click", () => {
    if (confirm("Sign out of Bible Study on this device?")) signOutHere($("#signOutBtn"));
  });
  // Grown-up settings (Bible keys, invite links) live in a closed "Family tools" part,
  // so everyone else just signs in and reads.
  const org = $("#organizerBody");
  if (org && !org.dataset.ready) organizerGate(org);
}

// "Bring in progress from my other devices". It only adds: nothing on this device is removed.
//   1. Bring back anything this device holds from an older account with the same email.
//   2. Add what the account's backup has, then save it all to the account.
async function bringInProgress() {
  const out = $("#mergeMsg");
  out.textContent = "Checking…";
  let b = null;
  try {
    b = await loadBackup();
  } catch {
    out.textContent = "Couldn't reach your account just now. Please try again in a minute.";
    return;
  }
  const older = store.bringFromOldAccount();
  if (!b?.data && !older) {
    out.textContent = "No other saved progress yet.";
    return;
  }
  if (b?.data) store.mergeFrom(b.data);
  if (older) applyAppearance();
  await backupNow();
  out.textContent =
    "Done ✓ Progress from your other devices is here too. Nothing on this device was removed.";
  updatePathBits();
  if (!$("#view-home").hidden) renderHome();
}

// "Change my password". The one they use now comes first, so someone who picks up an unlocked phone
// can't take over the account.
async function saveNewPassword() {
  const old = $("#oldPassword").value,
    v = $("#newPassword").value,
    out = $("#pwMsg"),
    problem = old ? passwordProblem(v) : "Type the password you use now first.";
  if (problem) {
    out.textContent = problem;
    return;
  }
  $("#savePassword").disabled = true;
  out.textContent = "Saving…";
  try {
    const said = await checkPassword(old);
    if (said !== "ok") throw new Error(NOT_CHECKED[said]);
    await changePassword(v);
    flag(STARTER_KEY, false);
    out.textContent =
      "Saved ✓ Use this password next time you sign in. Your other devices are still signed in. Worried someone else got in? Sign them out too.";
    $("#outOthers").hidden = false;
    $("#oldPassword").value = $("#newPassword").value = "";
  } catch (x) {
    out.textContent = x.message;
  }
  $("#savePassword").disabled = false;
}

// Offered after a new password: every device but this one has to sign in with it.
async function signOutOthers() {
  const btn = $("#outOthers"),
    out = $("#pwMsg");
  btn.disabled = true;
  try {
    await signOutOtherDevices();
    btn.hidden = true;
    out.textContent = "Done ✓ Your other devices will ask for the new password.";
  } catch (x) {
    out.textContent = x.message;
  }
  btn.disabled = false;
}

// Signs out: saves a last backup first (waiting no more than 6 seconds), then starts fresh.
async function signOutHere(btn) {
  btn.disabled = true;
  btn.textContent = "Saving and signing out…";
  try {
    await soon(backupNow(), 6000);
  } catch {
    /* still sign out */
  }
  await soon(alertsOff(), 4000).catch(() => {});
  await signOut();
  location.reload();
}

/* ---------- Account button in the top corner: who's signed in, sign out ---------- */
const acctSheet = document.createElement("dialog");

// Shows their first initial, and opens a small window with Sign out and Lock.
export function setupAccountButton() {
  const btn = $("#acctBtn");
  if (!authEnabled || !signedInUser) {
    btn.hidden = true;
    return;
  }
  const who = store.get("name") || signedInUser.email || "";
  $("#acctInitial").textContent = (who.trim()[0] || "👤").toUpperCase();
  btn.hidden = false;
  btn.onclick = () => {
    acctSheet.innerHTML = `<div class="wb-icon" aria-hidden="true">👤</div>
      <h2>${esc(store.get("name") || "My account")}</h2>
      <p class="muted">Signed in as ${esc(signedInUser.email || "")}</p>
      ${whatLocks() && !journalLocked() && !notesLocked() ? `<button type="button" class="wb-new" id="acctLock">🔒 Lock my ${whatLocks()}</button>` : ""}
      <button type="button" class="big-btn" id="acctOut">Sign out</button>
      <button type="button" class="wb-new" id="acctStay">Stay signed in</button>
      <p class="muted small-print">Your reading, notes and journal are saved to your account and come back when you sign in again.</p>`;
    acctSheet.showModal();
    $("#acctStay").addEventListener("click", () => acctSheet.close());
    $("#acctLock")?.addEventListener("click", () => {
      lockNow();
      acctSheet.close();
    });
    $("#acctOut").addEventListener("click", () => signOutHere($("#acctOut")));
  };
}

// Other files can read signedInUser but not change it, so sign-in.js uses this.
export const setSignedInUser = (value) => {
  signedInUser = value;
};

// Adds the window to the page, ready to open.
export function initAccount() {
  acctSheet.className = "welcome-back acct-sheet";
  acctSheet.setAttribute("aria-label", "My account");
  document.body.append(acctSheet);
}
