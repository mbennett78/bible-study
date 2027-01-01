// Family tools. The organizer sees them all: the member list, the family code, the Bible versions and
// the looks. A coordinator the organizer chose sees the member list and the family code.
import { askFirst } from "./ask-first.js";
import { savedNote } from "./settings-layout.js";
import { authEnabled, familyAdmin, familyRole, setFamilyKey } from "../core/auth.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { FAMILY } from "../core/text.js";
import { loadPlanVersionsOnce } from "./bible-versions.js";
import { LOOKS, LOOK_GROUPS } from "./looks.js";

export let organizerHere = false; // true once this is known to be the organizer's account

/* ---------- Sharing the Bible versions ---------- */

// The organizer's keys and versions go to the family account the moment they're saved,
// so there's no separate "share" step. Family members never see the key itself.
// Answers with a few words to show beside Save, or "" when there's nothing to share.
export async function saveForFamily() {
  if (!authEnabled || !organizerHere || !store.get("apiBibleKey") || store.get("apiBibleKey") === FAMILY)
    return "";
  try {
    const shared = await setFamilyKey({
      k: store.get("apiBibleKey"),
      b: store.get("nasbBibleId") || "",
      l: store.get("nasbLabel") || "",
      x: store.get("extraBibles") || [],
      e: store.get("esvKey") || "",
    });
    store.set("familySyncedAt", new Date().toISOString());
    const m = $("#familyKeyMsg");
    if (m)
      m.textContent = `Saved for the whole family ✓ ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;
    if (store.get("esvKey") && shared && !shared.esv)
      return " Saved for the whole family ✓, except the ESV key: the family table needs its ESV column. Run the latest supabase-setup.sql in Supabase once, then tap Save again.";
    return " Saved for the whole family ✓";
  } catch (x) {
    return /row-level|policy|permission/i.test(x.message || "")
      ? " (Only the family organizer's account can save it for the family.)"
      : ` (Couldn't save it for the family: ${x.message})`;
  }
}

/* ---------- Opening the tools ---------- */

// Decides whether to show the organizer's tools.
//   1. Ask the account whether this is the organizer or a coordinator (marked "admin" in Supabase). For everyone else, hide them.
//   2. Draw the parts: the family, the family code and the looks count.
//   3. Move the Bible keys here from Reading.
//   4. Load the lists when the tools are opened, not before.
export async function organizerGate(org) {
  org.dataset.ready = "1";
  const role = await familyRole();
  if (role !== "organizer") {
    $("#organizerBox").hidden = role !== "admin";
    $("#bibleTextCard").hidden = true;
    if (role === "admin") showAdminTools(org);
    return;
  }
  organizerHere = true;
  // Everyday things first: the people, the code to join, then the Bible keys and look counts.
  org.innerHTML = `
      <details class="set-part" id="familyPanel" open><summary><h2>My family</h2><small>Who's in, passwords, helper use</small></summary>
        <div id="familyPanelBody"><p class="muted small-print">Loading…</p></div></details>
      <details class="set-part" id="familyCode"><summary><h2>Family code</h2><small>Invite someone new</small></summary>
        <p class="muted small-print">Give this code to anyone you want in the family. They tap "New here? Start with the family code" on the sign-in screen, then use their own email and password. They never see your Bible key.</p>
        <div id="familyCodeBody"><p class="muted small-print">Loading…</p></div></details>
      <details class="set-part" id="familyUsed"><summary><h2>Is the app being used?</h2><small>Family totals, no names</small></summary>
        <div id="familyUsedOut"></div></details>
      <details class="set-part" id="familyLooks"><summary><h2>Looks in use</h2><small>How many use each one</small></summary>
        <p class="muted small-print">Counts only: it never shows who uses which look.</p>
        <button class="small" id="familyLooksGo">Count the looks</button><div id="familyLooksOut"></div></details>`;
  // The Bible keys part moves here from Reading, with its "save for everyone" button.
  const keys = $("#bibleTextCard");
  keys.classList.remove("card");
  $("#familyCode").after(keys);
  keys.insertAdjacentHTML(
    "beforeend",
    `<div id="familyKeyCard"><h3>For the whole family</h3>
        <p class="muted small-print">Tapping Save, or turning a version on or off, saves it for the whole family by itself. Everyone's reading counts toward your 5,000 a month.</p>
        <p class="small-print" id="familyKeyMsg">${store.get("familySyncedAt") ? "Saved for the whole family ✓" : ""}</p>
        <button class="small" id="shareFamilyKey">Save for the family again</button></div>`,
  );
  $("#bibleTextCard").hidden = false;
  $("#organizerBox").hidden = false;
  $("#organizerBox").addEventListener("toggle", () => {
    if ($("#organizerBox").open) {
      renderFamilyCode();
      renderFamilyPanel();
      loadPlanVersionsOnce();
    }
  });
  if (!$("#view-settings").hidden) loadPlanVersionsOnce();
  $("#familyLooksGo").addEventListener("click", renderFamilyLooks);
  $("#familyUsed").addEventListener("toggle", (e) => {
    if (e.target.open) renderFamilyUsed();
  });
  $("#shareFamilyKey").addEventListener("click", async () => {
    const out = $("#familyKeyMsg");
    if (!store.get("apiBibleKey")) {
      out.textContent = "Add your API.Bible key under Bible text first.";
      return;
    }
    out.textContent = "Saving…";
    const said = await saveForFamily();
    if (!/✓/.test(said)) out.textContent = said.trim().replace(/^\(|\)$/g, "");
  });
}

// The smaller set of tools for a coordinator.
function showAdminTools(org) {
  org.innerHTML = `
      <p class="muted small-print">You can help people get in. The organizer looks after everything else.</p>
      <details class="set-part" id="familyPanel" open><summary><h2>My family</h2><small>Add someone, or help them sign in</small></summary>
        <div id="familyPanelBody"><p class="muted small-print">Loading…</p></div></details>
      <details class="set-part" id="familyCode"><summary><h2>Family code</h2><small>Invite someone new</small></summary>
        <div id="familyCodeBody"><p class="muted small-print">Loading…</p></div></details>`;
  $("#organizerBox").addEventListener("toggle", () => {
    if (!$("#organizerBox").open) return;
    renderFamilyCode();
    renderFamilyPanel();
  });
}

/* ---------- Looks in use ---------- */

// The parts of the app that are counted, in the order they're shown.
const USED = [
  ["week", "Opened it in the past week"],
  ["read", "Read the Bible"],
  ["studies", "Checked off a study chapter"],
  ["check", "Tried a Quick check"],
  ["games", "Played a game"],
  ["buddy", "Asked Buddy a question"],
  ["kids", "Use the For kids look"],
];

// How many people use each part, as family totals. Supabase does the counting and sends only the
// totals, with one or two people as "few", so nobody is singled out.
async function renderFamilyUsed() {
  const out = $("#familyUsedOut");
  out.innerHTML = `<p class="muted small-print">Counting…</p>`;
  const r = await familyAdmin("used");
  if (!r?.used) {
    // A family-admin from before this was added answers "who".
    out.innerHTML = `<p class="small-print">${esc(adminSays(r?.error === "who" ? { error: "action" } : r))}</p>`;
    return;
  }
  const words = (n) => (n === 0 ? "Nobody yet" : n === "few" ? "1 or 2 people" : `${n} people`);
  out.innerHTML = `<ul class="used-count">${USED.filter(([k]) => r.used[k] != null)
    .map(([k, label]) => `<li><span>${label}</span><strong>${esc(words(r.used[k]))}</strong></li>`)
    .join("")}</ul>
    <p class="muted small-print">Your organizer account isn't counted. This never shows who, and it leaves out journals, notes and prayers.</p>`;
}

// Family-level look counts: one bar per look, most used first. Counts come from everyone's
// own backup (the look they chose), added up inside Supabase; no names come back.
async function renderFamilyLooks() {
  const out = $("#familyLooksOut");
  out.innerHTML = `<p class="muted small-print">Counting…</p>`;
  const r = await familyAdmin("looks");
  if (!r || r.error || !r.looks) {
    const old = r?.error === "action";
    out.innerHTML = `<p class="small-print">${esc(old ? "Your family-admin function in Supabase is from before this feature. Paste the latest supabase/functions/family-admin/index.ts into it and tap Deploy (see docs/SETUP.md), then tap Count the looks again." : adminSays(r))}</p>`;
    return;
  }
  const rows = Object.entries(r.looks).sort((a, b) => b[1] - a[1]);
  const top = Math.max(1, ...rows.map(([, n]) => n));
  const name = (v) => (LOOKS.find(([k]) => k === v) || [v, v])[1];
  const unused = LOOK_GROUPS.flatMap(([, list]) => list)
    .filter(([k]) => !r.looks[k])
    .map(([, l]) => l);
  out.innerHTML = rows.length
    ? `<ul class="looks-count">${rows.map(([k, n]) => `<li><span>${esc(name(k))}</span><span class="bar"><span style="width:${Math.round((n / top) * 100)}%"></span></span><strong>${n}</strong></li>`).join("")}</ul>
    <p class="muted small-print">Counted ${r.counted} ${r.counted === 1 ? "person" : "people"} with a saved backup.${r.simple ? ` ${r.simple} use${r.simple === 1 ? "s" : ""} simple pictures.` : ""}${unused.length ? ` Not in use right now: ${esc(unused.join(", "))}.` : ""}</p>`
    : `<p class="muted small-print">No one has a saved backup yet, so there's nothing to count.</p>`;
}

/* ---------- What to say when something goes wrong ---------- */

// The family-admin function answers with a short word; these are the friendly versions.
const ADMIN_SAYS = {
  setup:
    "The family panel isn't switched on yet. In Supabase, add the Edge Function named family-admin (see docs/SETUP.md), then tap Try again.",
  not_allowed: "Only the family organizer can do that.",
  signin: "Please sign in again, then try once more.",
  gate: 'Supabase is stopping the family panel before it starts. In Supabase, open Edge Functions, then family-admin, then Details. Turn OFF "Verify JWT with legacy secret" (it may say "Enforce JWT verification"), tap Save changes, then tap Try again here. The panel still checks that it\'s you on every request.',
  busy: "The family panel ran into a problem inside Supabase. Please tap Try again in a minute.",
  offline: "Couldn't connect. Check the internet and try again.",
  email: "That email doesn't look right.",
  password: "Temporary passwords need at least 6 characters.",
  exists: "Someone with that email is already in the family.",
  self: "You can't remove your own account here.",
  protected: "Only the family organizer can change that account.",
  joinsetup:
    "The family code isn't switched on yet. In Supabase, open SQL Editor and run the newest supabase-setup.sql, then tap Try again.",
  code_short: "Please use at least 8 letters and numbers, so it can't be guessed.",
  action:
    "This needs the newest family-admin function. In Supabase, open Edge Functions, family-admin, and paste in the new code from supabase/functions/family-admin/index.ts, then Deploy.",
};
const adminSays = (r) => ADMIN_SAYS[r?.error] || "Something went wrong. Please try again in a minute.";

/* ---------- Family code ---------- */

// The family code: see it, send it, change it, or turn it off.
// A new one is suggested from these words, such as LAMP-0423-RIVER.
const CODE_WORDS = [
  "LAMP",
  "OLIVE",
  "PSALM",
  "MANNA",
  "SHEEP",
  "BREAD",
  "RIVER",
  "CEDAR",
  "GRACE",
  "ANGEL",
  "STARS",
  "WHEAT",
  "LILY",
  "ROCK",
  "DOVE",
  "HARP",
];
function newFamilyCode() {
  const n = crypto.getRandomValues(new Uint32Array(3));
  return `${CODE_WORDS[n[0] % CODE_WORDS.length]}-${String(n[1] % 10000).padStart(4, "0")}-${CODE_WORDS[n[2] % CODE_WORDS.length]}`;
}

// Saved without dashes; shown with one wherever letters and numbers meet, so it's easy to copy.
const showCode = (c) => String(c || "").replace(/([A-Z])(?=\d)|(\d)(?=[A-Z])/g, "$&-");

// Draws the code, with buttons to send it, change it or turn it off.
async function renderFamilyCode(res) {
  const body = $("#familyCodeBody");
  if (!body) return;
  const r = res || (await familyAdmin("code"));
  if (!r || r.error) {
    body.innerHTML = `<p class="small-print">${esc(adminSays(r))}</p><button class="small" id="codeRetry">Try again</button>`;
    $("#codeRetry").onclick = () => renderFamilyCode();
    return;
  }
  const url = `${location.origin}${location.pathname}`;
  body.innerHTML = `${
    r.code
      ? `<p class="fam-code" id="famCodeNow">${esc(showCode(r.code))}</p>
      <button class="small" id="codeSend">${navigator.share ? "Send it to someone" : "Copy a message with the code"}</button>`
      : `<p class="small-print">No code yet, so nobody new can join.</p>`
  }${organizerHere ? codeChanger(r.code) : `<p class="small-print" id="codeMsg" role="status"></p>`}`;
  $("#codeSend")?.addEventListener("click", (e) => sendFamilyCode(e.target, r.code, url));
  if (!organizerHere) return;
  const save = async (code) => {
    const out = $("#codeMsg");
    out.textContent = "Saving…";
    const said = await familyAdmin("code", { code });
    if (said?.error) {
      out.textContent = adminSays(said);
      return;
    }
    await renderFamilyCode(said);
    $("#codeMsg").textContent = said.code
      ? "Saved ✓ This is the code to give your family."
      : "The code is off ✓ Nobody new can join.";
  };
  $("#codeSave").onclick = () => {
    const v = $("#codeNew").value.trim();
    if (v) save(v);
    else $("#codeMsg").textContent = "Type the new code first.";
  };
  $("#codeOff")?.addEventListener("click", () => save(""));
}

// The part that changes the code or turns it off. Only the organizer gets it.
const codeChanger = (code) => `
    <label class="field">${code ? "Change the code" : "Your family code"}<input id="codeNew" type="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="40" value="${code ? "" : newFamilyCode()}" placeholder="At least 8 letters and numbers"></label>
    <div class="row"><button class="small" id="codeSave">Save this code</button>${code ? `<button class="small quiet-link" id="codeOff">Turn the code off</button>` : ""}</div>
    <p class="small-print" id="codeMsg" role="status"></p>
    <p class="muted small-print">Changing the code or turning it off doesn't affect anyone who already joined.</p>`;

// Sends an invitation with the code, or copies it where the device can't share.
async function sendFamilyCode(button, code, url) {
  const text = `Here is our family Bible study app: ${url}\nTap "New here? Start with the family code" and type ${showCode(code)}. Then use your own email and pick a password.`;
  if (navigator.share) {
    try {
      await navigator.share({ text });
    } catch {
      /* cancelled */
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied ✓";
  } catch {
    $("#codeMsg").textContent = text;
  }
}

/* ---------- My family ---------- */

// A date such as "Dec 26, 2026", or "never".
const when = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
    : "never";

// Draws the family list: who's in, the Bible helper allowance this month, and a form to add
// someone. Then it makes the buttons work.
async function renderFamilyPanel() {
  const body = $("#familyPanelBody");
  if (!body) return;
  const r = await familyAdmin("list");
  if (!r || r.error) {
    body.innerHTML = `<p class="small-print">${esc(adminSays(r))}</p>${r?.detail ? `<p class="muted small-print">Details: ${esc(r.detail)}</p>` : ""}<button class="small" id="famRetry">Try again</button>`;
    $("#famRetry").onclick = renderFamilyPanel;
    return;
  }
  const h = r.helper;
  const mayHelp = (p) => organizerHere || (!p.organizer && !p.admin); // a coordinator helps ordinary members
  const people = Array.isArray(r.people) ? r.people : [];
  // The family list still shows when the helper's usage can't be read.
  body.innerHTML = `${
    h
      ? `<div class="fam-helper"><h3>Bible helper this month</h3>
      <div class="bar"><span style="width:${h.pct}%"></span></div>
      <p><strong>${h.left.toLocaleString()}</strong> of ${h.limit.toLocaleString()} questions left · about $${(h.cents / 100).toFixed(2)} of $${(h.centsLimit / 100).toFixed(2)} used</p>
      <p class="muted small-print">Everyone is guaranteed ${h.perPerson} questions a month. It all starts fresh on ${esc(when(h.resets))}.</p></div>`
      : !organizerHere
        ? ""
        : `<p class="muted small-print">Bible helper use can't be counted yet${r.usageProblem ? ` (${esc(r.usageProblem)})` : ""}. The family list below still works.</p>`
  }
    <h3>Family members (${people.length})</h3>
    <p class="muted small-print">Someone forgot their password? They can tap "Forgot your password?" on the sign-in screen and we email them a link and code. Or tap New password here and tell them a temporary one.</p>
    <ul class="fam-list">${people
      .map(
        (p) => `<li data-id="${p.id}">
      <div class="fam-who"><strong>${esc(p.name || String(p.email || "").split("@")[0])}</strong>${p.organizer ? ` <span class="pc-badge">Organizer</span>` : p.admin ? ` <span class="pc-badge">Coordinator</span>` : ""}
        <small>${esc(p.email)} · last signed in ${esc(when(p.lastSignIn))}${typeof p.asked === "number" ? ` · ${p.asked} helper question${p.asked === 1 ? "" : "s"} this month` : ""}${p.tempPassword ? " · has a temporary password" : ""}</small></div>
      <div class="fam-acts">${mayHelp(p) ? `<button class="small" data-fam-pw>New password</button><button class="small" data-fam-email>New email</button>` : ""}${organizerHere && !p.organizer ? `<button class="small" data-fam-admin="${p.admin ? "stop" : "make"}">${p.admin ? "Stop being a coordinator" : "Make a coordinator"}</button><button class="small danger" data-fam-rm>Remove</button>` : ""}</div>
      <div class="fam-form" hidden></div></li>`,
      )
      .join("")}</ul>
    <details class="fam-add"><summary>Add a family member</summary>
      <label class="field">Name<input id="famName" type="text" autocomplete="off" maxlength="40"></label>
      <label class="field">Email<input id="famEmail" type="email" autocomplete="off"></label>
      <label class="field">Temporary password<input id="famPw" type="text" autocomplete="off" minlength="6"></label>
      <p class="muted small-print">Send them the app link and this password. They choose their own password the first time they sign in.</p>
      <button class="small" id="famAddGo">Add to the family</button><p class="small-print" id="famAddMsg"></p></details>`;
  const each = (part, act) =>
    body.querySelectorAll(part).forEach((b) => b.addEventListener("click", () => act(b.closest("li"))));
  each("[data-fam-pw]", newPasswordFor);
  each("[data-fam-email]", newEmailFor);
  each("[data-fam-rm]", removeFromFamily);
  each("[data-fam-admin]", changeAdmin);
  $("#famAddGo").addEventListener("click", addToFamily);
}

// Opens a small form under someone's name, with Save and Cancel. Save calls send(). When
// that works, it shows the words in done; otherwise it says what went wrong.
function openPersonForm(li, fields, send, done, go = "Save") {
  const f = li.querySelector(".fam-form");
  f.hidden = false;
  f.innerHTML = `${fields}
      <button class="small" data-go>${go}</button> <button class="quiet-link" data-cancel>Cancel</button><p class="small-print" data-msg></p>`;
  f.querySelector("[data-cancel]").onclick = () => {
    f.hidden = true;
  };
  f.querySelector("[data-go]").onclick = async () => {
    const out = f.querySelector("[data-msg]");
    out.textContent = "Saving…";
    const res = await send(f);
    out.textContent = res?.ok ? done : adminSays(res);
  };
}

// A temporary password for someone who forgot theirs.
function newPasswordFor(li) {
  openPersonForm(
    li,
    `<label class="field">New temporary password<input type="text" class="fam-newpw" autocomplete="off" minlength="6"></label>`,
    (f) => familyAdmin("password", { id: li.dataset.id, password: f.querySelector(".fam-newpw").value }),
    "Saved ✓ Tell them this password. They'll choose their own when they sign in.",
  );
}

// A new email for someone, on the same account.
function newEmailFor(li) {
  openPersonForm(
    li,
    `<label class="field">Their new email<input type="email" class="fam-newemail" autocomplete="off"></label>
      <p class="muted small-print">Same account: their notes, journal and place stay with them. They sign in with the new email from now on, with the same password.</p>`,
    async (f) => {
      const res = await familyAdmin("email", {
        id: li.dataset.id,
        email: f.querySelector(".fam-newemail").value,
      });
      if (res?.ok) setTimeout(renderFamilyPanel, 1800); // time to read the message first
      return res;
    },
    "Saved ✓ Tell them to sign in with the new email.",
  );
}

// Makes someone a coordinator, or stops it, after saying what that means.
function changeAdmin(li) {
  const who = esc(li.querySelector("strong").textContent),
    make = li.querySelector("[data-fam-admin]").dataset.famAdmin === "make";
  openPersonForm(
    li,
    make
      ? `<p><strong>Make ${who} a coordinator?</strong></p>
      <p class="small-print"><strong>They can:</strong> see everyone's name and email, see and send the family code, add someone, and give a regular member a new password or email.</p>
      <p class="small-print"><strong>They can't:</strong> change your account or another coordinator's, remove anyone, choose coordinators, change the family code, or see the Bible keys.</p>
      <p class="muted small-print">Choose someone you trust: a new password or email would let them into that person's account. You can stop it any time.</p>`
      : `<p><strong>Stop ${who} being a coordinator?</strong></p><p class="small-print">Family tools goes away for them. Their own reading, notes and journal stay.</p>`,
    async () => {
      const res = await familyAdmin("role", { id: li.dataset.id, admin: make });
      if (res?.ok) setTimeout(renderFamilyPanel, 1800); // time to read the message first
      return res;
    },
    make ? "Done ✓ They'll see Family tools the next time they open the app." : "Done ✓",
    make ? "Make a coordinator" : "Stop",
  );
}

// Removes someone, after asking to be sure.
async function removeFromFamily(li) {
  const who = li.querySelector("strong").textContent;
  const about = "They won't be able to sign in, and their saved backup is deleted. This can't be undone.";
  if (!(await askFirst(`Remove ${who} from the family?`, about, "Remove"))) return;
  const res = await familyAdmin("remove", { id: li.dataset.id });
  if (res?.ok) renderFamilyPanel();
  else savedNote(adminSays(res), 8000);
}

// Adds the person typed into the form.
async function addToFamily() {
  const out = $("#famAddMsg");
  out.textContent = "Adding…";
  const res = await familyAdmin("add", {
    name: $("#famName").value,
    email: $("#famEmail").value,
    password: $("#famPw").value,
  });
  if (res?.ok) {
    renderFamilyPanel();
  } else out.textContent = adminSays(res);
}
