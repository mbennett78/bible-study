// Invite links for a brother or sister.
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { FAMILY } from "../core/text.js";
import { MAX_EXTRA_BIBLES } from "./bible-versions.js";
import { lookOptions } from "./looks.js";
import { SETUP_STEPS, keyGuideHtml, openSetup } from "./setup.js";

// API.Bible's terms don't allow sharing a key, so an invite never carries one. It sets
// up their name and look, and the app walks them through getting their own free key. Older
// links that did carry a key (version 1) still open.
const b64url = (str) =>
  btoa(String.fromCharCode(...new TextEncoder().encode(str)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

// Turns the letters in an invite link back into words.
const unb64url = (s) =>
  new TextDecoder().decode(
    Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)),
  );

// Packs an invite: who it's for, the look picked for them, and the Bible versions.
function makeInviteCode({ to = "", look = "" } = {}) {
  const d = {
    v: 2,
    b: store.get("nasbBibleId") || "",
    l: store.get("nasbLabel") || "",
    x: store.get("extraBibles") || [],
    from: store.get("name").trim(),
    to,
    look,
  };
  return "BSI1" + b64url(JSON.stringify(d));
}

// Unpacks an invite. Anything that isn't a real one gives null.
export function readInviteCode(code) {
  const m = String(code || "")
    .trim()
    .match(/BSI1([\w-]{20,})/);
  if (!m) return null;
  try {
    const d = JSON.parse(unb64url(m[1]));
    return d && (d.k || d.v >= 2) ? d : null;
  } catch {
    return null;
  }
}

// Uses an invite on this device.
export function applyInvite(d) {
  if (d.k) store.set("apiBibleKey", d.k);
  if (d.b) {
    store.set("nasbBibleId", d.b);
    store.set("nasbLabel", d.l || "NASB");
  }
  if (d.e && !store.get("esvKey")) store.set("esvKey", d.e);
  if (Array.isArray(d.x) && d.x.length && !(store.get("extraBibles") || []).length)
    store.set("extraBibles", d.x.filter((b) => b && b.id && b.label).slice(0, MAX_EXTRA_BIBLES));
  if (d.to && !store.get("name").trim()) store.set("name", d.to);
  // The invite's look is only a starting point: it never replaces one they chose.
  if (d.look && !(store.get("setup") || {}).look && !store.get("lookPicked")) store.set("style", d.look);
  const ki = $("#apiBibleKey");
  if (ki && d.k && d.k !== FAMILY) ki.value = d.k;
}

let joinedFrom = null;

// Shows the welcome message, with a Close button.
function showInvite(el) {
  const x = Object.assign(document.createElement("button"), {
    type: "button",
    className: "dlg-x",
    textContent: "✕",
  });
  x.setAttribute("aria-label", "Close");
  x.addEventListener("click", () => el.remove());
  el.prepend(x);
  ($("#setup").open ? $("#setup") : document.body).append(el);
}

// Welcomes someone who opened the app from an invite link.
export function inviteWelcome() {
  if (!joinedFrom) return;
  const standaloneNow = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const el = Object.assign(document.createElement("div"), { className: "invite-toast", role: "status" });
  if (!joinedFrom.k) {
    const hasKey = Boolean(store.get("apiBibleKey"));
    el.innerHTML = `<p><strong>Welcome${joinedFrom.to ? `, ${esc(joinedFrom.to)}` : ""}!</strong> ${joinedFrom.from ? `${esc(joinedFrom.from)} invited you to this Bible study app.` : "You've been invited to this Bible study app."}</p>
      ${hasKey ? "" : `<p class="small-print">One step left: get your own free Bible key from API.Bible. It takes about 5 minutes, and the steps are right below. (Each person has their own key: API.Bible's rules don't allow sharing one.)</p>`}
      <button class="small" id="inviteOk">${hasKey ? "OK" : "Show me the steps"}</button>`;
    showInvite(el);
    el.querySelector("#inviteOk").addEventListener("click", () => {
      el.remove();
      if (hasKey) return;
      // Straight to the Bible key step of setup, with the steps open.
      openSetup(
        Math.max(
          0,
          SETUP_STEPS.findIndex((st) => st.id === "key"),
        ),
      );
      const help = $("#setup").querySelector(".key-guide");
      if (help) {
        help.open = true;
        help.scrollIntoView({ block: "start" });
      }
    });
    return;
  }
  el.innerHTML = `<p><strong>You're all set${joinedFrom.to ? `, ${esc(joinedFrom.to)}` : ""}.</strong> ${joinedFrom.from ? esc(joinedFrom.from) + " shared" : "This invite shared"} a Bible key with you, so the Bible text is ready to read.</p>
    ${standaloneNow ? "" : `<p class="small-print">To keep it as an app: tap the Share button, then <strong>Add to Home Screen</strong>. If the Home Screen app asks for a key, paste this invite code into the key box: <button class="small" id="copyInvite">Copy invite code</button></p>`}
    <button class="small" id="inviteOk">OK</button>`;
  showInvite(el);
  el.querySelector("#inviteOk").addEventListener("click", () => el.remove());
  el.querySelector("#copyInvite")?.addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(joinedFrom.code);
      e.target.textContent = "Copied ✓";
    } catch {
      e.target.textContent = joinedFrom.code;
    }
  });
}

// Connects the "invite someone" form in Settings.
export function wireShareKey() {
  $("#keyHelpSteps").innerHTML = keyGuideHtml(true);
  // Every look can be picked for them, in the same order as Bible Appearance.
  $("#shareLook").innerHTML = `<option value="">Let them choose</option>${lookOptions("")}`;
  $("#shareKeyBtn").addEventListener("click", async () => {
    const out = $("#shareKeyOut");
    const to = $("#shareName").value.trim();
    const code = makeInviteCode({ to, look: $("#shareLook").value });
    const url = `${location.origin}${location.pathname}#join=${code}`;
    const text = `${to ? `${to}, here` : "Here"} is our Bible study app. Open this link on your iPhone or iPad. It sets things up for you and shows you how to get your own free Bible key (about 5 minutes).`;
    out.innerHTML = `<p class="small-print">Invite link ready. ${navigator.share ? "Pick Messages or Mail to send it." : "Copy it and send it by text or email."}</p>
      <div class="row"><button class="small" id="shareSend">${navigator.share ? "Send invite" : "Copy link"}</button><button class="small quiet-link" id="shareCopy">Copy link</button></div>`;
    const copy = async (btn) => {
      try {
        await navigator.clipboard.writeText(url);
        btn.textContent = "Copied ✓";
      } catch {
        out.insertAdjacentHTML("beforeend", `<p class="small-print share-url">${esc(url)}</p>`);
      }
    };
    $("#shareCopy").addEventListener("click", (e) => copy(e.target));
    $("#shareSend").addEventListener("click", async (e) => {
      if (navigator.share) {
        try {
          await navigator.share({ title: "Bible Study", text, url });
        } catch {
          /* cancelled */
        }
      } else copy(e.target);
    });
  });
}

// Checks whether the app was opened from an invite link. Runs once, when the app starts.
export function initInvite() {
  {
    // Opened from an invite link?
    const m = location.hash.match(/#join=(BSI1[\w-]+)/);
    if (m) {
      history.replaceState(null, "", location.pathname + location.search);
      const d = readInviteCode(m[1]);
      if (
        d &&
        (!d.k ||
          !store.get("apiBibleKey") ||
          store.get("apiBibleKey") === d.k ||
          confirm(
            "This invite has a different Bible key than the one on this device. Use the key from the invite?",
          ))
      ) {
        applyInvite(d);
        joinedFrom = { ...d, code: m[1] };
      }
    }
  }
}
