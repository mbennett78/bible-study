// Changing the email someone signs in with, and deleting their account. Both ask for their password.
import {
  alertDevices,
  authEnabled,
  changeEmail,
  checkPassword,
  deleteMyAccount,
  deletedAccounts,
  finishEmailChange,
  linkArrival,
  signOut,
  signOutOtherDevices,
  soon,
} from "../core/auth.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import {
  backupIsLate,
  backupNow,
  renderAccount,
  setSignedInUser,
  setupAccountButton,
  signedInUser,
} from "./account.js";
import { savedNote } from "./settings-layout.js";
import { RESET_KEY, STARTER_KEY, flag } from "./sign-in.js";

const sheet = document.createElement("dialog");

// What to say when their password couldn't be checked, by checkPassword's answer.
export const NOT_CHECKED = {
  wrong: "That isn't the password you sign in with. Try again.",
  wait: "Too many tries just now. Please wait a minute and try again.",
  offline: "Couldn't connect. Check your internet and try again.",
  busy: "That didn't work just now. Please try again in a minute.",
};

// The organizer's account holds the family's Bible versions and tools, so it can't be deleted here.
export const isOrganizerAccount = (user) => user?.app_metadata?.role === "organizer";

// A password box with a Show button, the same in both windows.
const passwordBox = (id, label) =>
  `<input type="email" autocomplete="username" value="${esc(signedInUser?.email || "")}" hidden readonly>
  <label class="field">${label}<span class="pw-wrap"><input id="${id}" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false"><button type="button" class="pw-show" data-show="${id}" aria-label="Show password" aria-pressed="false">Show</button></span></label>`;

// Fills the window for the next step, and keeps the close button that popups.js added.
function fill(html) {
  const x = sheet.querySelector(".dlg-x-hold");
  sheet.innerHTML = html;
  if (x) sheet.prepend(x);
  const cancel = sheet.querySelector("[data-cancel]");
  if (cancel) cancel.onclick = () => sheet.close();
}

/* ---------- Change my email ---------- */

// The new address is remembered on this device until its link is tapped, so the app can finish the
// change even when the link opened in another browser.
const WAITING_KEY = "bible-study:new-email";

// The new address this person still has to confirm, or "".
export function emailWaiting(user) {
  try {
    const w = JSON.parse(localStorage.getItem(WAITING_KEY));
    return w && w.id === user?.id && w.email !== user.email ? w.email : "";
  } catch {
    return "";
  }
}

// Remembers the new address, or forgets it when it's empty.
function setWaiting(email) {
  try {
    if (email) localStorage.setItem(WAITING_KEY, JSON.stringify({ id: signedInUser.id, email }));
    else localStorage.removeItem(WAITING_KEY);
  } catch {
    /* storage blocked: they sign in again with the new email instead */
  }
}

// Step 1: the new email and their password.
export function askNewEmail() {
  fill(`<div class="wb-icon" aria-hidden="true">✉️</div>
    <h2>Change my email</h2>
    <p class="muted">You sign in with <strong>${esc(signedInUser.email || "")}</strong> now. Your notes, journal and place all stay.</p>
    <form id="emailForm" novalidate>
      <label class="field">New email<input id="newEmail" type="email" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="name@example.com"></label>
      ${passwordBox("emailPw", "Your password")}
      <button type="submit" class="big-btn" id="emailNext">Next</button>
    </form>
    <p class="setup-key-status" id="emailMsg" role="alert"></p>
    <button type="button" class="wb-new" data-cancel>Cancel</button>`);
  $("#emailForm").oninput = () => ($("#emailMsg").textContent = "");
  $("#emailForm").onsubmit = async (e) => {
    e.preventDefault();
    const email = $("#newEmail").value.trim().toLowerCase(),
      password = $("#emailPw").value,
      out = $("#emailMsg"),
      next = $("#emailNext");
    const problem = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? "That doesn't look like an email address. Check it and try again."
      : email === signedInUser.email
        ? "That's the email you already use."
        : !password
          ? "Type your password too."
          : "";
    if (problem) {
      out.textContent = problem;
      return;
    }
    next.disabled = true;
    out.textContent = "Checking…";
    const said = await checkPassword(password);
    if (!sheet.open || !next.isConnected) return; // they closed it while it was checking
    next.disabled = false;
    if (said === "ok") checkSpelling(email);
    else out.textContent = NOT_CHECKED[said];
  };
  sheet.showModal();
}

// Step 2: show the address in big letters first. A link sent to the wrong person would let them in.
function checkSpelling(email) {
  fill(`<div class="wb-icon" aria-hidden="true">🔎</div>
    <h2>Is this spelled right?</h2>
    <p class="email-big">${esc(email)}</p>
    <p class="muted">We'll send a link there. Whoever opens it can get into your account, so check every letter.</p>
    <button type="button" class="big-btn" id="emailSend">Yes, send the link</button>
    <p class="setup-key-status" id="emailMsg" role="alert"></p>
    <button type="button" class="wb-new" id="emailFix">Fix it</button>`);
  $("#emailFix").onclick = () => {
    sheet.close();
    askNewEmail();
    $("#newEmail").value = email;
  };
  $("#emailSend").onclick = async () => {
    const send = $("#emailSend"),
      out = $("#emailMsg");
    send.disabled = true;
    out.textContent = "Sending…";
    try {
      await changeEmail(email);
      setWaiting(email);
      renderAccount();
      if (send.isConnected) linkSent(email);
    } catch (x) {
      out.textContent = x.message;
      send.disabled = false;
    }
  };
}

// Step 3: the link is on its way.
function linkSent(email) {
  fill(`<div class="wb-icon" aria-hidden="true">📬</div>
    <h2>Check your new email</h2>
    <p>We sent a link to <strong>${esc(email)}</strong>. Tap it, then come back here.</p>
    <p class="muted small-print">It can take a minute. Look in the junk folder too. Until you tap it, nothing changes.</p>
    <button type="button" class="big-btn" id="emailDone">I tapped the link</button>
    <p class="setup-key-status" id="emailMsg" role="alert"></p>
    <button type="button" class="wb-new" data-cancel>Later</button>`);
  $("#emailDone").onclick = async () => {
    const out = $("#emailMsg");
    out.textContent = "Checking…";
    if (!(await checkWaiting()) && out.isConnected)
      out.textContent = "Not confirmed yet. Open the newest email from us and tap its link, then try again.";
  };
}

// Has the link been tapped? If so, finish on this device:
//   1. Sign out every other device, and remember the new email here.
//   2. Show it in Settings and the corner button, and say so.
let checking = null;
function checkWaiting() {
  const email = emailWaiting(signedInUser);
  if (!email) return Promise.resolve(false);
  return (checking ||= (async () => {
    const user = await finishEmailChange(email);
    if (!user || !signedInUser) return false;
    setWaiting("");
    setSignedInUser({ ...user, email });
    store.setOwnerEmail(email);
    renderAccount();
    setupAccountButton();
    emailChanged(email);
    return true;
  })().finally(() => (checking = null)));
}

// The good news, once the new email is confirmed.
function emailChanged(email) {
  const said = `Your email is changed ✓ Sign in with ${email} from now on.`;
  if (!sheet.open) {
    savedNote(said, 9000);
    return;
  }
  fill(`<div class="wb-icon" aria-hidden="true">✅</div>
    <h2>Your email is changed</h2>
    <p>Sign in with <strong>${esc(email)}</strong> from now on. Your password is the same.</p>
    <p class="muted small-print">Your other phones, tablets and computers will ask you to sign in again within the hour. If someone got into your old email, change your password now too.</p>
    <button type="button" class="big-btn" data-cancel>Done</button>`);
}

/* ---------- Sign out on all devices ---------- */

// Makes sure first, then signs out this device and every other one. Nothing they wrote is lost.
export function askSignOutAll() {
  fill(`<div class="wb-icon" aria-hidden="true">🔐</div>
    <h2>Sign out on all devices?</h2>
    <p>This signs you out here and on every other phone, tablet and computer. Everything you've written stays in your account.</p>
    <p class="muted small-print">Other devices sign out the next time the app is used there with internet, or within the hour if it's open now. If someone knows your password, change it first.</p>
    <button type="button" class="big-btn" id="allOut">Yes, sign out everywhere</button>
    <p class="setup-key-status" id="allOutMsg" role="alert"></p>
    <button type="button" class="wb-new" data-cancel>Stay signed in</button>`);
  $("#allOut").onclick = async () => {
    const go = $("#allOut"),
      out = $("#allOutMsg");
    go.disabled = true;
    out.textContent = "Saving and signing out…";
    try {
      await soon(backupNow(), 6000);
      await signOutOtherDevices(); // the others first: if it can't connect, nothing has changed
      await soon(alertDevices.remove(null), 4000).catch(() => {}); // no more game alerts on any of them
      await signOut();
      location.reload();
    } catch (x) {
      out.textContent = x.message;
      go.disabled = false;
    }
  };
  sheet.showModal();
}

/* ---------- Delete my account ---------- */

// Explains what goes away, then asks for their password. Supabase checks it before deleting.
export function askDelete() {
  fill(`<div class="wb-icon" aria-hidden="true">🗑️</div>
    <h2>Delete my account?</h2>
    <p>This erases your account and everything in it, on all your devices: your notes, journal, highlights and reading progress. <strong>It can't be undone.</strong></p>
    <p class="muted small-print">Only want a new email? Use Change my email instead, and keep everything.</p>
    <button type="button" class="small" id="deleteCopy">Save a copy of my writing first</button>
    <form id="deleteForm">
      ${passwordBox("deletePw", "Type your password to delete")}
      <button type="submit" class="big-btn delete-btn" id="deleteGo">Delete my account for good</button>
    </form>
    <p class="setup-key-status" id="deleteMsg" role="alert"></p>
    <button type="button" class="wb-new" data-cancel>Keep my account</button>`);
  $("#deleteCopy").onclick = () => $("#exportBtn").click();
  $("#deleteForm").onsubmit = async (e) => {
    e.preventDefault();
    const password = $("#deletePw").value,
      go = $("#deleteGo"),
      out = $("#deleteMsg");
    if (!password) {
      out.textContent = "Type your password first.";
      return;
    }
    go.disabled = true;
    out.textContent = "Deleting…";
    try {
      accountGone(await deleteMyAccount(password));
    } catch (x) {
      out.textContent = x.message;
      go.disabled = false;
    }
  };
  sheet.showModal();
}

// The account is deleted: clear this person off the device, say so, then go to the sign-in page.
function accountGone(everywhere) {
  setWaiting("");
  backupIsLate(false);
  flag(STARTER_KEY, false);
  flag(RESET_KEY, false);
  const { id } = signedInUser;
  setSignedInUser(null); // so no backup is tried
  store.forgetPerson(id, { closing: true });
  sheet.addEventListener("close", () => location.reload(), { once: true });
  if (!sheet.open) {
    location.reload();
    return;
  }
  fill(`<div class="wb-icon" aria-hidden="true">👋</div>
    <h2>Your account is deleted</h2>
    <p>Everything in it is erased, here and in your backup. ${everywhere ? "Your other phones and tablets clear themselves the next time the app opens there with internet." : "If the app is on another phone or tablet, take it off there too."}</p>
    <p class="muted">You're always welcome back. Just join again with the family code.</p>
    <button type="button" class="big-btn" data-cancel>Done</button>`);
}

// Clears anyone from this device who deleted their account on another one. It asks about people who
// aren't signed in here. A plain sign-out, a lost connection, or the organizer removing someone never
// clears anything.
export async function clearDeletedPeople() {
  const others = store.people().filter((id) => id !== signedInUser?.id);
  for (const id of await deletedAccounts(others)) store.forgetPerson(id);
}

// Still signed in here, but the backup was refused: did they delete their account elsewhere?
export async function clearIfDeleted() {
  const id = signedInUser?.id;
  if (!id || !(await deletedAccounts([id])).length || signedInUser?.id !== id) return;
  setSignedInUser(null);
  store.forgetPerson(id, { closing: true });
  await signOut();
  location.reload();
}

// Adds the window to the page, and looks for a confirmed email when the app opens or comes back.
export function initAccountChanges() {
  sheet.className = "welcome-back pw-sheet account-sheet";
  sheet.setAttribute("aria-label", "My account");
  document.body.append(sheet);
  if (!authEnabled) return;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") checkWaiting();
  });
}

// Runs once the person is signed in.
export async function afterSignIn() {
  const finished = await checkWaiting();
  // The link opened here, but the change was started in the Home Screen icon or another browser.
  if (!finished && linkArrival === "newemail" && signedInUser)
    savedNote(`Your new email works ✓ Sign in with ${signedInUser.email} from now on.`, 9000);
}
