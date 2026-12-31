// Which Bible versions are offered, and the version switch above the text.
import { authEnabled } from "../core/auth.js";
import { $, esc } from "../core/dom.js";
import { store } from "../core/store.js";
import { BEREAN } from "../core/voices.js";
import { FAMILY, listEnglishBibles, versionLoads, versionName } from "../core/text.js";
import { signedInUser } from "./account.js";
import { organizerHere, saveForFamily } from "./organizer.js";
import { goToVerse, verseInView } from "./passage-picker.js";
import { keepReading } from "./read-aloud.js";
import { openChapter } from "./reader.js";

export const MAX_EXTRA_BIBLES = 8; // extra versions on the reader's switch, beside the NASB and ESV
// The versions turned on for the family the first time the plan's list is loaded, best known first.
const FAVORITE_VERSIONS = [
  /NASB|New American Standard/i,
  /^KJV$|^King James/i,
  /^NIV|New International/i,
  /NKJV|New King James/i,
  /^NLT|New Living/i,
  /^CSB|Christian Standard/i,
  /^AMP|Amplified/i,
  /^ASV|American Standard Version/i,
  /^WEB|World English/i,
];

// Whoever looks after the keys sees every version on the plan in Settings without tapping
// anything: the list loads by itself, once per visit to the app.
let planVersionsLoaded = false;

export function loadPlanVersionsOnce() {
  const card = $("#bibleTextCard");
  if (planVersionsLoaded || !card || card.hidden || !store.get("apiBibleKey")) return;
  planVersionsLoaded = true;
  $("#loadVersions").dataset.quiet = "1";
  $("#loadVersions").click();
}

// The version switch at the top: NASB, any extra versions picked from the same API.Bible
// plan (Settings, Bible text), and the ESV when an ESV key is saved.
export function versionList() {
  const main = store.get("nasbLabel") || "NASB";
  const list = [["NASB", /^NASB \d{4}$/.test(main) ? main : main.replace(/\s.*$/, "")]];
  for (const b of store.get("extraBibles") || []) list.push([`B:${b.id}`, b.label]);
  if (store.get("esvKey")) list.push(["ESV", "ESV"]);
  if (!list.some(([, label]) => /BSB|Berean/i.test(label))) list.push([BEREAN, "Berean"]);
  return list;
}

// Every version list (the switch on the Read page and Settings, under Reading) shows the main
// version plus the well-known versions on the key's plan that really open: each one is tested
// with a single verse first, so nobody is offered a version that won't load. Checked once a
// week (and whenever the key or plan changes). Versions someone turned off stay off.
let planCheck = null; // the check that's running, so two never run at once

//   1. Skip it for family members, or when it was done this week.
//   2. Gather the versions already on, plus the well-known ones on the plan.
//   3. Try one verse of each, and keep those that open.
//   4. Save the list, and share it when this is the organizer.
export function checkPlanVersions(force = false) {
  if (!store.get("apiBibleKey") || !navigator.onLine) return Promise.resolve(false);
  // A family member's versions are the ones the organizer shared, already checked. Checking again
  // on every device would use up the family's monthly reads.
  if (store.get("apiBibleKey") === FAMILY) return Promise.resolve(false);
  const last = Date.parse(store.get("planCheckedAt") || "") || 0;
  if (!force && Date.now() - last < 7 * 864e5 && (store.get("extraBibles") || []).length)
    return Promise.resolve(false);
  planCheck ??= (async () => {
    let bibles;
    try {
      bibles = await listEnglishBibles();
    } catch {
      return false;
    }
    const main = store.get("nasbBibleId"),
      off = new Set(store.get("versionsOff") || []);
    const had = (store.get("extraBibles") || []).filter((b) => b.id !== main);
    // A family member follows what the organizer shared; the favorites are added only when
    // nothing was shared yet.
    const follow = authEnabled && signedInUser && !organizerHere && had.length;
    const picks = [];
    if (!follow)
      for (const re of FAVORITE_VERSIONS)
        for (const b of bibles)
          if (b.id !== main && !off.has(b.id) && (re.test(b.abbr) || re.test(b.name)) && !picks.includes(b))
            picks.push(b);
    const cand = [
      ...new Map(
        [...had, ...picks.map((b) => ({ id: b.id, label: versionName(b) }))].map((b) => [b.id, b]),
      ).values(),
    ];
    const ok = [],
      labels = new Set([store.get("nasbLabel") || "NASB"]);
    for (const b of cand) {
      if (ok.length >= MAX_EXTRA_BIBLES) break;
      if (labels.has(b.label)) continue;
      const loads = await versionLoads(b.id);
      if (loads === null) return false; // the signal dropped: try again another time
      if (loads) {
        ok.push(b);
        labels.add(b.label);
      }
    }
    store.set("extraBibles", ok);
    store.set("planCheckedAt", new Date().toISOString());
    syncVersionSwitch();
    if (organizerHere) saveForFamily();
    return true;
  })().finally(() => {
    planCheck = null;
  });
  return planCheck;
}

// Each person's own favorite version (Settings, under Reading), from the versions the family has.
function renderMyVersion() {
  const sel = $("#myVersion");
  if (!sel) return;
  const list = versionList(),
    cur = store.get("version");
  sel.innerHTML = list
    .map(([v, l]) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(l)}</option>`)
    .join("");
  sel.disabled = list.length < 2;
  $("#myVersionNote").textContent =
    list.length < 2
      ? "More versions appear here once the family organizer turns them on."
      : "You can also switch any time at the top of the Read page.";
}

// Draws the version switch at the top of the Read page, and the list in Settings.
export function syncVersionSwitch() {
  renderMyVersion();
  const list = versionList();
  if (!list.some(([v]) => v === store.get("version"))) store.set("version", "NASB");
  const cur = store.get("version");
  const el = document.querySelector(".version-switch");
  el.hidden = list.length < 2;
  // On phones the pill shows a short name ("NASB" for "NASB 2020") so it is never cut off; the list
  // still has the full names. Two versions that would look the same keep their full names.
  const shorten = (l) => l.replace(/\s*\(?(19|20)\d\d\)?$/, "") || l;
  const full = (list.find(([v]) => v === cur) || ["", ""])[1],
    short = shorten(full);
  const vsShort = list.filter(([, l]) => shorten(l) === short).length > 1 ? full : short;
  el.innerHTML =
    list.length > 1
      ? `<span class="vs-short" aria-hidden="true">${esc(vsShort)}</span><select aria-label="Bible version">${list.map(([v, l]) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`
      : list
          .map(([v, l]) => `<button data-version="${esc(v)}" aria-pressed="${v === cur}">${esc(l)}</button>`)
          .join("");
  const pick = (v) => {
    // They picked their own version while the page showed the Berean to go with the reading.
    if (store.get("ownVersion") && v !== BEREAN) store.set("listenAs", "mine");
    keepReading(() => showVersion(v));
  };
  el.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => pick(b.dataset.version)));
  el.querySelector("select")?.addEventListener("change", (e) => pick(e.target.value));
}

// Puts a version on the page. Mid-chapter, it keeps them on the verse they were reading.
export async function showVersion(v) {
  const verse = $("#view-read").hidden ? 0 : verseInView();
  store.set("version", v);
  store.set("ownVersion", "");
  syncVersionSwitch();
  const { book, chapter } = store.get("last");
  await openChapter(book, chapter, { scroll: false });
  if (verse > 1) goToVerse(verse);
}

// Called when the list was loaded with the button, so it doesn't load by itself again.
export const setPlanVersionsLoaded = (value) => {
  planVersionsLoaded = value;
};

// Settings, Reading: the list for picking their own version.
export function initBibleVersions() {
  document.addEventListener("look-changed", syncVersionSwitch); // the Kids' Bible keeps a version of its own
  $("#myVersion")?.addEventListener("change", (e) => {
    showVersion(e.target.value);
  });
}
