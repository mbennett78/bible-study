// First-time setup, and the one-time Christmas card.
import { seaScene } from "../art/art.js";
import { merryChristmasHtml } from "../art/christmas.js";
import { BUDDY_SVG } from "../buddy/buddy.js";
import { authEnabled, changePassword, setMyName } from "../core/auth.js";
import { $, esc } from "../core/dom.js";
import { PATH_BY_ID, PATH_ORDER } from "../core/paths.js";
import { christmasWeek, store } from "../core/store.js";
import { versionLoads } from "../core/text.js";
import { setupAccountButton, signedInUser } from "./account.js";
import { applyAppearance, shownLook } from "./appearance.js";
import { syncVersionSwitch, versionList } from "./bible-versions.js";
import { buddyName } from "./buddy-visits.js";
import { PATH_ICONS } from "./home.js";
import { applyInvite, readInviteCode } from "./invite.js";
import { GRAPHICS, LOOKS, LOOK_GROUPS, lookTilesHtml, wireLookTiles } from "./looks.js";
import { showView } from "./navigation.js";
import { setBuddyName } from "./quick-menu.js";
import { openChapter } from "./reader.js";
import { birthdayPicker, wireBirthday } from "./settings.js";
import { RESET_KEY, STARTER_KEY, flag, passwordProblem } from "./sign-in.js";
import { updatePathBits } from "./study-paths.js";
import { startTour } from "./tour.js";

/* ---------- First-time setup (and "Set up app" in Settings) ---------- */
// Shown once, the first time someone opens the app: name, their own password (in place of
// the starter one), the look, then the tour or "maybe later". After that it all lives in
// Settings and the ⋮ menu and never asks again.
export let SETUP_STEPS = [
  { id: "welcome", title: "Welcome", done: () => Boolean(store.get("name").trim()) },
  { id: "password", title: "Your own password", done: () => Boolean(store.get("setup")?.password) },
  { id: "look", title: "Bible Appearance", done: () => Boolean(store.get("setup")?.look) },
  { id: "key", title: "Your Bible key", done: () => Boolean(store.get("apiBibleKey")) },
  { id: "version", title: "Your Bible version", done: () => Boolean(store.get("setup")?.version) },
  { id: "tour", title: "A quick tour", done: () => Boolean(store.get("tourSeen")) },
];

let setupAt = 0;

// "new": nothing chosen yet on this device. "started": begun but not finished. "done": finished or put off.
export function setupState() {
  const su = store.get("setup") || {};
  if (su.done || su.skipped) return "done";
  return store.get("name").trim() || su.look || su.password ? "started" : "new";
}

// Remembers something about setup, such as a finished step.
export function setupSet(patch) {
  store.set("setup", { ...(store.get("setup") || {}), ...patch });
}

// The Bible key, step by step, with a small picture for each step. The pictures are
// simple drawings of what to look for, not pictures of API.Bible's own pages.
const KEY_PICS = {
  open: `<svg viewBox="32 0 80 80" aria-hidden="true"><rect x="38" y="4" width="44" height="72" rx="7" class="kg-phone"/><rect x="44" y="14" width="32" height="8" rx="4" class="kg-bar"/><text x="60" y="20.5" class="kg-t">api.bible</text><rect x="46" y="48" width="28" height="11" rx="5" class="kg-btn"/><text x="60" y="56" class="kg-t kg-on">Sign up</text></svg>`,
  account: `<svg viewBox="32 0 80 80" aria-hidden="true"><rect x="38" y="4" width="44" height="72" rx="7" class="kg-phone"/><rect x="44" y="16" width="32" height="7" rx="2" class="kg-field"/><rect x="44" y="27" width="32" height="7" rx="2" class="kg-field"/><text x="60" y="47" class="kg-t">Starter: free</text><rect x="46" y="54" width="28" height="11" rx="5" class="kg-btn"/><text x="60" y="62" class="kg-t kg-on">✓</text><text x="98" y="30" class="kg-big">✉️</text></svg>`,
  app: `<svg viewBox="32 0 80 80" aria-hidden="true"><rect x="38" y="4" width="44" height="72" rx="7" class="kg-phone"/><text x="60" y="20" class="kg-t">App name</text><rect x="44" y="24" width="32" height="8" rx="2" class="kg-field"/><text x="60" y="30" class="kg-t">Bible Study</text><text x="60" y="46" class="kg-t">Personal use</text><rect x="46" y="54" width="28" height="11" rx="5" class="kg-btn"/><text x="60" y="62" class="kg-t kg-on">Create</text></svg>`,
  copy: `<svg viewBox="32 0 80 80" aria-hidden="true"><rect x="38" y="4" width="44" height="72" rx="7" class="kg-phone"/><text x="60" y="22" class="kg-t">API key</text><rect x="43" y="27" width="34" height="9" rx="2" class="kg-key"/><text x="60" y="34" class="kg-t">a1b2c3d4…</text><rect x="48" y="44" width="24" height="10" rx="5" class="kg-btn"/><text x="60" y="51.5" class="kg-t kg-on">Copy</text><text x="98" y="48" class="kg-big">📋</text></svg>`,
};

// How to get a Bible key, step by step. Only for people who use the app without a family account.
export function keyGuideHtml(inSettings = false) {
  const steps = [
    [
      "open",
      "Open API.Bible",
      `Tap <a href="https://api.bible" target="_blank" rel="noopener"><b>api.bible</b></a> (it opens in a new tab; this app stays where it is). Tap <b>Sign up</b>.`,
    ],
    [
      "account",
      "Make your free account",
      "Pick the free <b>Starter</b> plan. Use your own email and a password you'll remember. Then open your email and tap the link to confirm.",
    ],
    [
      "app",
      "Tell it about the app",
      "If it asks you to make an app, call it <b>Bible Study</b> and choose <b>personal, non-commercial</b>. If it asks which Bibles, include <b>NASB</b>.",
    ],
    [
      "copy",
      "Copy your key",
      "Find <b>API key</b> (a long code of letters and numbers) and tap <b>Copy</b>, or press on it and choose Copy. Then come back to this app.",
    ],
  ];
  return `<ol class="key-steps">${steps.map(([pic, title, text], i) => `<li><div class="ks-pic">${KEY_PICS[pic]}</div><div><b class="ks-h">Step ${i + 1}: ${title}</b><p>${text}</p></div></li>`).join("")}
    <li><div class="ks-pic ks-last" aria-hidden="true">📋</div><div><b class="ks-h">Step 5: Paste it here</b><p>${inSettings ? "Press in the <b>API.Bible key</b> box above, choose <b>Paste</b>, then tap <b>Save</b>." : "Tap <b>📋 Paste</b> below (or press in the box and choose Paste). The app checks it and says <b>It works!</b>"}</p></div></li></ol>
    <p class="muted small-print">Free for personal use: 5,000 chapters a month, far more than one person reads.</p>`;
}

// Opens setup at a step.
export function openSetup(at = 0) {
  setupAt = at;
  if (!(store.get("setup") || {}).shown) setupSet({ shown: true });
  renderSetup();
  if (!$("#setup").open) $("#setup").showModal();
}

// Finishes setup, or skips it for now, and goes Home.
function closeSetup(finished) {
  if (finished) setupSet({ done: true, look: true });
  else setupSet({ skipped: true });
  $("#setup").close();
  renderSetupCard();
  showView("home");
  store.set("tourSeen", true); // the tour was offered in setup; it stays in the menu and ❓
  setupAccountButton();
}

// One dot for each step.
function renderSetupDots() {
  $("#setupDots").innerHTML = SETUP_STEPS.map(
    (s, i) => `<span class="${i === setupAt ? "on" : s.done() ? "done" : ""}"></span>`,
  ).join("");
}

// Draws the current step and connects its buttons. Each step has its own part below.
export function renderSetup() {
  const step = SETUP_STEPS[setupAt];
  $("#setupStepLabel").textContent = `Step ${setupAt + 1} of ${SETUP_STEPS.length}`;
  renderSetupDots();
  $("#setupBack").style.visibility = setupAt ? "visible" : "hidden";
  $("#setupNext").textContent =
    setupAt === SETUP_STEPS.length - 1 ? (step.id === "tour" ? "Skip the tour for now" : "Finish") : "Next";
  const body = $("#setupBody");
  const chips = (list, cur, attr) =>
    `<div class="qm-chips">${list.map(([v, l]) => `<button ${attr}="${v}" aria-pressed="${cur === v}">${l}</button>`).join("")}</div>`;
  if (step.id === "welcome") {
    body.innerHTML = `${seaScene(shownLook())}<h2 class="setup-h">Welcome to your Bible study</h2>
      <p class="muted">A few quick steps make the app yours. This only happens the first time. You can change any of it later in Settings.</p>
      <label class="field">What should the app call you?<input id="setupName" type="text" autocomplete="given-name" value="${esc(store.get("name"))}" placeholder="Your first name"></label>
      <div class="setup-buddy"><span class="buddy buddy-inline" aria-hidden="true">${BUDDY_SVG}</span>
        <label class="field buddy-name-field">And what would you like to call your study buddy?<input id="setupBuddyName" type="text" autocomplete="off" maxlength="16" value="${esc(buddyName())}"></label></div>
      <p class="muted small-print">He's the little friend at the side of the screen. Tap him any time to ask a question.</p>
      <label class="field">Your birthday (optional, just the month and day, so ${esc(buddyName())} can wish you a happy birthday)${birthdayPicker("setupBday")}</label>`;
    $("#setupName").addEventListener("input", (e) => {
      store.set("name", e.target.value.trim());
      $("#userName").value = e.target.value.trim();
    });
    $("#setupName").addEventListener("change", (e) => setMyName(e.target.value));
    $("#setupBuddyName").addEventListener("input", (e) => setBuddyName(e.target.value));
    wireBirthday("setupBday", () => {
      $("#userBirthday").innerHTML = birthdayPicker("setBday");
      wireBirthday("setBday");
    });
  } else if (step.id === "look") {
    body.innerHTML = `<h2 class="setup-h">How should it look?</h2>
      <p class="muted small-print">${store.get("style") === "nativity" && !store.get("lookPicked") ? `Nativity is on for Christmas week. After that, yours changes to ${esc(LOOKS[0][1])}. Pick another now if you like, and it stays.` : store.get("lookPicked") ? "Your pick is saved." : `${esc(LOOKS[0][1])} is chosen for you. Pick another if you like.`} You can change it any time in Settings, under Appearance.</p>
      <h3 class="look-group">Look</h3>
      <p class="look-count"><strong>Tap the look you like.</strong> There are ${LOOKS.length}, in ${LOOK_GROUPS.length} groups:</p>
      <div class="look-jump">${LOOK_GROUPS.map(([g, list]) => `<button data-look-jump="${g}">${g} <small>${list.length}</small></button>`).join("")}</div>
      <div class="look-grid" id="setupLook">${lookTilesHtml()}</div>
      <h3 class="look-group">Moving pictures</h3>${chips(GRAPHICS, store.get("graphics") || "full", "data-s-gfx")}
      <p class="muted small-print">${esc(GRAPHICS.find(([v]) => v === (store.get("graphics") || "full"))[2])}</p>`;
    wireLookTiles(body, () => {
      setupSet({ look: true });
      renderSetup();
    });
    body.querySelectorAll("[data-s-gfx]").forEach((b) =>
      b.addEventListener("click", () => {
        store.set("graphics", b.dataset.sGfx);
        applyAppearance();
        setupSet({ look: true });
        renderSetup();
      }),
    );
  } else if (step.id === "key") {
    const has = Boolean(store.get("apiBibleKey"));
    body.innerHTML = `<h2 class="setup-h">Your own Bible key</h2>
      <p class="muted small-print">The Bible text comes from API.Bible, free for personal use. Each person gets their own key (a long code), because API.Bible's rules don't allow sharing one. It takes about 5 minutes, one step at a time.</p>
      ${has ? `<p class="setup-key-status">Key saved ✓</p>` : ""}
      <details class="key-guide" ${has ? "" : "open"}><summary>Show me how, step by step</summary>${keyGuideHtml()}</details>
      <label class="field">Paste your API.Bible key here<span class="key-row"><input id="setupKey" type="password" autocomplete="off" spellcheck="false" placeholder="Paste your key" value="${esc(store.get("apiBibleKey"))}"><button type="button" class="small" id="setupPaste">📋 Paste</button></span></label>
      <p class="setup-key-status" id="setupKeyStatus" role="status"></p>
      <p class="muted small-print">Don't have it yet? Tap Next. You can add it later in Settings, under Bible versions.</p>`;
    const saveKey = async (raw) => {
      const inv = readInviteCode(raw);
      if (inv) {
        applyInvite(inv);
        applyAppearance();
        raw = inv.k || "";
        $("#setupKey").value = raw;
      }
      const v = String(raw || "").trim();
      store.set("apiBibleKey", v);
      $("#apiBibleKey").value = v;
      const msg = $("#setupKeyStatus");
      if (!v) {
        msg.textContent = "";
        return;
      }
      msg.textContent = "Key saved ✓ Checking that it works…";
      const ok = store.get("nasbBibleId") ? await versionLoads(store.get("nasbBibleId")) : null;
      if (!msg.isConnected) return;
      msg.textContent =
        ok === false
          ? "That key didn't open the Bible. Copy the whole key again (it's long) and paste it here."
          : ok
            ? "It works! ✓ Tap Next."
            : "Key saved ✓ Tap Next.";
      const { book, chapter } = store.get("last");
      openChapter(book, chapter, { scroll: false });
    };
    $("#setupKey").addEventListener("change", (e) => saveKey(e.target.value));
    $("#setupPaste").addEventListener("click", async () => {
      try {
        const t = await navigator.clipboard.readText();
        if (t) {
          $("#setupKey").value = t.trim();
          saveKey(t);
        }
      } catch {
        $("#setupKey").focus();
        $("#setupKeyStatus").textContent = "Tap in the box, then tap Paste.";
      }
    });
  } else if (step.id === "version") {
    const list = versionList(),
      cur = store.get("version");
    setupSet({ version: true });
    body.innerHTML = `<h2 class="setup-h">Which Bible do you like to read?</h2>
      <p class="muted small-print">${list.length > 1 ? "The NASB is chosen for you. Pick your favorite. You can switch any time at the top of the Read page." : "The NASB is ready for you. If the family adds more versions, you can pick one in Settings, under You."}</p>
      <div class="setup-versions">${list.map(([v, l]) => `<button type="button" class="setup-path" data-s-ver="${esc(v)}" aria-pressed="${v === cur}"><span><strong>${esc(l)}</strong></span></button>`).join("")}</div>`;
    body.querySelectorAll("[data-s-ver]").forEach((b) =>
      b.addEventListener("click", () => {
        store.set("version", b.dataset.sVer);
        syncVersionSwitch();
        renderSetup();
      }),
    );
  } else if (step.id === "password") {
    body.innerHTML = `<h2 class="setup-h">Make your own password</h2>
      <p class="muted">You signed in with the starter password. Choose your own now, something you'll remember. If you ever forget it, tap "Forgot password?" on the sign-in screen and we'll email you a link.</p>
      <label class="field">New password<span class="pw-wrap"><input id="setupPw" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" data-lpignore="true" data-1p-ignore placeholder="At least 6 letters or numbers"><button type="button" class="pw-show" data-show="setupPw" aria-label="Hide password" aria-pressed="true">Hide</button></span></label>
      <button type="button" class="big-btn" id="setupPwSave">Save my password</button>
      <p class="setup-key-status" id="setupPwMsg" role="status">${store.get("setup")?.password ? "Your own password is saved ✓" : ""}</p>
      <p class="muted small-print">You'll stay signed in on this device. You can change your password any time in Settings, under Account.</p>`;
    $("#setupPwSave").addEventListener("click", async () => {
      const a = $("#setupPw").value,
        msg = $("#setupPwMsg"),
        problem = passwordProblem(a);
      if (problem) {
        msg.textContent = problem;
        return;
      }
      $("#setupPwSave").disabled = true;
      msg.textContent = "Saving…";
      try {
        await changePassword(a);
        setupSet({ password: true });
        flag(STARTER_KEY, false);
        flag(RESET_KEY, false);
        msg.textContent = "Your own password is saved ✓ Tap Next.";
        $("#setupPw").value = "";
        renderSetupDots();
      } catch (x) {
        msg.textContent = x.message || "That didn't save. Check your internet and try again.";
      }
      $("#setupPwSave").disabled = false;
    });
  } else if (step.id === "tour") {
    body.innerHTML = `<h2 class="setup-h">You're all set${store.get("name") ? `, ${esc(store.get("name"))}` : ""}!</h2>
      <p>Would you like a quick tour? It shows you where everything is: reading, versions, read-aloud, the study section, asking questions, your journal, signing in and out, and Settings.</p>
      <button type="button" class="big-btn" id="setupTour">🧭 Take the tour</button>
      <p class="muted small-print">Not now? You can take it any time: tap ❓ at the top, or open the ⋮ menu, or go to Settings.</p>`;
    $("#setupTour").addEventListener("click", () => {
      closeSetup(true);
      startTour();
    });
  } else if (step.id === "path") {
    const active = store.get("activePath");
    body.innerHTML = `<h2 class="setup-h">Choose your study path</h2>
      <p class="muted small-print">Each path covers the whole Bible in a different order. You can switch any time.</p>
      <div class="setup-paths">${PATH_ORDER.map((id) => `<button class="setup-path" data-study="${id}" data-s-path="${id}" aria-pressed="${active === id}"><span class="pc-icon">${PATH_ICONS[id]}</span><span><strong>${esc(PATH_BY_ID[id].name)}</strong><small>${esc(PATH_BY_ID[id].blurb)}</small></span></button>`).join("")}</div>`;
    body.querySelectorAll("[data-s-path]").forEach((b) =>
      b.addEventListener("click", () => {
        store.startPath(b.dataset.sPath);
        updatePathBits();
        renderSetup();
      }),
    );
  } else {
    body.innerHTML = signedInUser
      ? `<h2 class="setup-h">Your account</h2><p>You're signed in as <strong>${esc(signedInUser.email || "")}</strong>.</p>
        <p class="muted small-print">This device stays signed in. You can sign out any time in Settings, under Account. Tap Finish to start reading.</p>`
      : `<h2 class="setup-h">Your account</h2>
        <p class="muted">Family sign-in isn't switched on yet. Once it is, everyone signs in with their own email, and you'll see your account in Settings.</p>
        <p class="muted small-print">For now everything is saved on this device. Tap Finish to start reading.</p>`;
  }
}

// The "Set up app" list in Settings, with a check beside each finished step.
export function renderSetupCard() {
  const el = $("#setupCard");
  const left = SETUP_STEPS.filter((s) => !s.soon && !s.done());
  el.innerHTML = `<h2>Set up app</h2>
    <ul class="setup-list">${SETUP_STEPS.map((s, i) => `<li><button class="setup-row" data-s-open="${i}"><span class="st ${s.done() ? "done" : "none"}">${s.done() ? "✓" : "○"}</span>${esc(s.title)}${s.soon ? ` <small>coming soon</small>` : ""}<span class="go">›</span></button></li>`).join("")}</ul>
    <p class="muted small-print">${left.length ? `${left.length} step${left.length === 1 ? "" : "s"} left. Tap any step to finish or change it.` : "All set. Tap any step to change it."}</p>`;
  el.querySelectorAll("[data-s-open]").forEach((b) =>
    b.addEventListener("click", () => openSetup(Number(b.dataset.sOpen))),
  );
}

/* ---------- Merry Christmas, once ---------- */
// Only for someone signing in for the first time during Christmas week. It opens on top of
// first-time setup, so closing it (the button or Escape) leaves them right where setup starts.
export function merryChristmas() {
  if (!signedInUser || !christmasWeek() || store.get("merryChristmas")) return;
  store.set("merryChristmas", true);
  const d = Object.assign(document.createElement("dialog"), {
    id: "merryChristmas",
    innerHTML: merryChristmasHtml(),
  });
  d.setAttribute("aria-label", "Merry Christmas");
  d.querySelectorAll(".mx-go, .mx-x").forEach((b) => b.addEventListener("click", () => d.close()));
  d.addEventListener("close", () => d.remove());
  document.body.append(d);
  d.showModal();
}

// Other screens can't change this file's own values, so they use these.
export const setSETUP_STEPS = (value) => {
  SETUP_STEPS = value;
};

export const setSetupAt = (value) => {
  setupAt = value;
};

// Connects the Next, Back and Skip buttons. Runs once, when the app starts.
export function initSetup() {
  // With accounts, the Bible key comes from the family account (the organizer sets it in
  // Settings), so nobody is asked about keys during setup.
  SETUP_STEPS = SETUP_STEPS.filter((st) => (authEnabled ? st.id !== "key" : st.id !== "password"));
  $("#setupNext").addEventListener("click", () => {
    if (setupAt < SETUP_STEPS.length - 1) {
      setupAt += 1;
      renderSetup();
      $("#setup").scrollTop = 0;
    } else closeSetup(true);
  });
  $("#setupBack").addEventListener("click", () => {
    if (setupAt) {
      setupAt -= 1;
      renderSetup();
      $("#setup").scrollTop = 0;
    }
  });
  $("#setupLater").addEventListener("click", () => closeSetup(false));
  $("#setup").addEventListener("cancel", (e) => {
    e.preventDefault();
    closeSetup(false);
  });
}
