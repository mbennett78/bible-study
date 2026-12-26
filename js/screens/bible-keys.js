// The family's Bible keys and versions (Settings, Account, Family tools): save the keys, check
// which versions they open, and choose which ones everyone sees. Only the organizer sees this.
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { FAMILY, listEnglishBibles, pickNasb, versionLoads, versionName } from "../core/text.js";
import { applyAppearance } from "./appearance.js";
import {
  MAX_EXTRA_BIBLES,
  checkPlanVersions,
  setPlanVersionsLoaded,
  syncVersionSwitch,
} from "./bible-versions.js";
import { applyInvite, readInviteCode } from "./invite.js";
import { saveForFamily } from "./organizer.js";
import { openChapter } from "./reader.js";

// Fills in what's saved, then makes each box and button work.
export function initBibleKeys() {
  // A family member's key says only "the family's key", so their boxes stay empty.
  $("#apiBibleKey").value = store.get("apiBibleKey") === FAMILY ? "" : store.get("apiBibleKey");
  $("#esvKey").value = store.get("esvKey") === FAMILY ? "" : store.get("esvKey");
  if (store.get("nasbBibleId")) {
    $("#nasbSelect").add(
      new Option(store.get("nasbLabel") || "Saved edition", store.get("nasbBibleId"), true, true),
    );
  }
  if (store.get("apiBibleKey")) keyStatus("Key saved on this device ✓");
  showExtras();
  initApiKey();
  initEsvKey();
  $("#nasbSelect").addEventListener("change", changeMainVersion);
  $("#loadVersions").addEventListener("click", loadVersions);
}

/* ---------- What the page says ---------- */

// The line under the keys that says how it's going.
const keyStatus = (text) => {
  $("#apiKeyStatus").textContent = text;
};

// The line that lists every version on the family's switch.
function showExtras() {
  const x = store.get("extraBibles") || [];
  $("#extraVersionsNow").textContent = x.length
    ? `On everyone's version switch: ${[store.get("nasbLabel") || "NASB", ...x.map((b) => b.label)].join(", ")}${store.get("esvKey") ? ", ESV" : ""}.`
    : "";
}

// Opens the chapter again when it's showing the main version, which has just changed.
function reopenMainVersion() {
  if (store.get("version") !== "NASB") return;
  const { book, chapter } = store.get("last");
  openChapter(book, chapter, { scroll: false });
}

/* ---------- The keys ---------- */

// Saves the API.Bible key. An invite code pasted into the same box works too.
function saveKey() {
  const inv = readInviteCode($("#apiBibleKey").value);
  if (inv) {
    applyInvite(inv);
    applyAppearance();
    return true;
  }
  const v = $("#apiBibleKey").value.trim();
  if (v === store.get("apiBibleKey")) return false;
  store.set("apiBibleKey", v);
  store.set("planCheckedAt", "");
  return true;
}

// The API.Bible key box and its Save button. Saving also checks which versions it opens.
function initApiKey() {
  const box = $("#apiBibleKey");
  box.addEventListener("change", saveKey);
  $("#saveApiKey").addEventListener("click", () => {
    if (!box.value.trim()) {
      keyStatus("Paste the key into the box first.");
      box.focus();
      return;
    }
    saveKey();
    keyStatus("Saved ✓ Checking which versions it opens…");
    $("#loadVersions").click();
  });
}

// The ESV key box and its Save button. The ESV comes from a different service.
function initEsvKey() {
  const box = $("#esvKey");
  const save = () => {
    store.set("esvKey", box.value.trim());
    syncVersionSwitch();
  };
  box.addEventListener("change", save);
  $("#saveEsvKey").addEventListener("click", async () => {
    save();
    keyStatus((box.value.trim() ? "ESV key saved ✓" : "ESV key removed.") + (await saveForFamily()));
  });
}

/* ---------- The versions ---------- */

// A different main version was picked from the list.
function changeMainVersion() {
  const sel = $("#nasbSelect");
  store.set("nasbBibleId", sel.value);
  store.set(
    "nasbLabel",
    sel.value
      ? sel.selectedOptions[0].dataset.label || sel.selectedOptions[0].textContent.split(" · ")[0]
      : "",
  );
  // The new main version can't also be an extra one.
  store.set(
    "extraBibles",
    (store.get("extraBibles") || []).filter((b) => b.id !== sel.value),
  );
  if (!$("#extraVersions").hidden) $("#loadVersions").click();
  showExtras();
  syncVersionSwitch();
  saveForFamily();
  reopenMainVersion();
}

// The very first time: the NASB 2020 is the family's main version when the plan has it.
function pickFirstVersion(bibles) {
  const current = store.get("nasbBibleId");
  const n = pickNasb(bibles);
  if (n && (!current || /2020/.test(versionName(n)))) {
    store.set("nasbBibleId", n.id);
    store.set("nasbLabel", versionName(n));
  }
  store.set("versionsDefaulted", true);
  showExtras();
  syncVersionSwitch();
  reopenMainVersion();
}

// Asks API.Bible which versions the key opens, and lists them.
//   1. Make sure there is a key, and save it.
//   2. The first time, pick a main version. The well-known versions are all turned on too.
//   3. Turn on every well-known version that really opens (tested one verse each).
//   4. Show the lists, share them with the family, and say how it went.
// "Quiet" means the page loaded the list by itself, so nothing is checked or shared again.
async function loadVersions() {
  const btn = $("#loadVersions");
  const quiet = btn.dataset.quiet === "1";
  delete btn.dataset.quiet;
  setPlanVersionsLoaded(true);
  if (!$("#apiBibleKey").value.trim()) {
    keyStatus("Paste the API.Bible key into the box first, then tap Save.");
    return;
  }
  saveKey();
  btn.textContent = "Loading…";
  try {
    const bibles = await listEnglishBibles();
    const firstTime = !store.get("versionsDefaulted");
    if (firstTime) pickFirstVersion(bibles);
    if (firstTime || !quiet) {
      keyStatus("Checking which versions open…");
      await checkPlanVersions(true);
      showExtras();
    }
    listMainVersions(bibles);
    btn.textContent = "Check my plan again";
    const fam = quiet && !firstTime ? "" : await saveForFamily();
    const count = `${bibles.length} English version${bibles.length === 1 ? "" : "s"}`;
    const hasNkjv = bibles.some((b) => /NKJV|New King James/i.test(`${b.abbr} ${b.name}`));
    keyStatus(
      quiet
        ? `Key saved ✓ ${count} on your plan. Pick the family's main version, and turn the others on or off below.`
        : `Saved ✓ Your key works and opens ${count}${hasNkjv ? "" : " (the NKJV isn't on this plan)"}.${fam} Turn on the ones the family can pick from below.`,
    );
    listExtraVersions(bibles);
  } catch (err) {
    btn.textContent = "Check my plan for versions";
    keyStatus(
      `That key didn't work: ${String(err.message || "couldn't load the versions").replace(/\.+$/, "")}. Check that the whole key was pasted, then tap Save again.`,
    );
  }
}

// The list for picking the family's main version.
function listMainVersions(bibles) {
  const mainId = store.get("nasbBibleId");
  $("#nasbSelect").innerHTML =
    `<option value="">Pick automatically</option>` +
    bibles
      .map(
        (b) =>
          `<option value="${esc(b.id)}" data-label="${esc(versionName(b))}"${b.id === mainId ? " selected" : ""}>${esc(versionName(b))} · ${esc(b.name)}</option>`,
      )
      .join("");
}

// An on/off switch for every other version. The ones that are on come first, so the family's
// choices are easy to see.
function listExtraVersions(bibles) {
  const chosen = new Set((store.get("extraBibles") || []).map((b) => b.id));
  const others = bibles
    .filter((b) => b.id !== store.get("nasbBibleId"))
    .sort((a, b) => Number(chosen.has(b.id)) - Number(chosen.has(a.id)));
  const list = $("#extraVersionList");
  list.innerHTML = others
    .map(
      (b) =>
        `<label class="switch-row"><span>${esc(versionName(b))}<small>${esc(b.name)}</small></span><input type="checkbox" role="switch" data-extra="${esc(b.id)}" data-label="${esc(versionName(b))}" ${chosen.has(b.id) ? "checked" : ""}></label>`,
    )
    .join("");
  $("#extraVersions").hidden = false;
  list
    .querySelectorAll("[data-extra]")
    .forEach((box) => box.addEventListener("change", () => toggleExtraVersion(box)));
}

// Turns one extra version on or off for the family. It has to open with this key first.
async function toggleExtraVersion(box) {
  const { extra: id, label } = box.dataset;
  const say = (text) => {
    $("#extraVersionsNow").textContent = text;
  };
  let extras = (store.get("extraBibles") || []).filter((b) => b.id !== id);
  const off = new Set(store.get("versionsOff") || []);
  if (box.checked) {
    if (extras.length >= MAX_EXTRA_BIBLES) {
      box.checked = false;
      say(`Up to ${MAX_EXTRA_BIBLES} extra versions fit on the switch. Turn one off first.`);
      return;
    }
    say(`Checking that ${label} opens…`);
    const loads = await versionLoads(id);
    if (!loads) {
      box.checked = false;
      say(
        loads === false
          ? `${label} is listed on your plan but doesn't open with this key, so it stays off.`
          : "No connection right now. Try again in a moment.",
      );
      return;
    }
    // Read the list again: another switch may have been tapped while this one was checked.
    extras = [...(store.get("extraBibles") || []).filter((b) => b.id !== id), { id, label }];
    off.delete(id);
  } else off.add(id);
  store.set("versionsOff", [...off]);
  store.set("extraBibles", extras);
  showExtras();
  syncVersionSwitch();
  const fam = await saveForFamily();
  if (fam) $("#extraVersionsNow").textContent += fam;
}
