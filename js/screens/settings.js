// The Settings page.
import { setMyName } from "../core/auth.js";
import { $, esc } from "../core/dom.js";
import { canListen } from "../core/speech.js";
import { store } from "../core/store.js";
import { FAMILY, listEnglishBibles, pickNasb, versionLoads, versionName } from "../core/text.js";
import { applyAppearance } from "./appearance.js";
import {
  MAX_EXTRA_BIBLES,
  checkPlanVersions,
  setPlanVersionsLoaded,
  syncVersionSwitch,
} from "./bible-versions.js";
import { buddyName } from "./buddy-visits.js";
import { renderMargin } from "./drawers.js";
import { setFollowKey } from "./follow-along.js";
import { applyInvite, readInviteCode } from "./invite.js";
import {
  askProof,
  canProve,
  goodCode,
  journalLocked,
  lockProven,
  saveJournalCode,
  setJournalUnlocked,
  setLockProven,
  setPaintLock,
} from "./journal-lock.js";
import { renderJournal } from "./journal.js";
import { renderLookCard } from "./looks.js";
import { setBarsAway, showView } from "./navigation.js";
import { saveForFamily } from "./organizer.js";
import { keepingRecord, renderKnowledge } from "./quick-check.js";
import { reader, setDrive, setRate } from "./read-aloud.js";
import { openChapter, syncStudyWords } from "./reader.js";

/* ---------- Their birthday (month and day only, optional) ---------- */
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
export function birthdayPicker(id) {
  const [m, d] = (store.get("birthday") || "").split("-").map(Number);
  return `<span class="bday-row"><select id="${id}M" aria-label="Birthday month"><option value="">Month</option>${MONTHS.map((n, i) => `<option value="${i + 1}"${m === i + 1 ? " selected" : ""}>${n}</option>`).join("")}</select><select id="${id}D" aria-label="Birthday day"><option value="">Day</option>${Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}"${d === i + 1 ? " selected" : ""}>${i + 1}</option>`).join("")}</select></span>`;
}

export function wireBirthday(id, onSaved) {
  const save = () => {
    const m = Number($(`#${id}M`).value),
      d = Number($(`#${id}D`).value);
    const v = m && d ? `${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}` : "";
    if (!v && (m || d)) return; // wait for both
    store.set("birthday", v);
    onSaved?.(v);
  };
  $(`#${id}M`).addEventListener("change", save);
  $(`#${id}D`).addEventListener("change", save);
}

/* ---------- Settings ---------- */
export function initSettings() {
  const apiKey = $("#apiBibleKey"),
    esvKey = $("#esvKey"),
    size = $("#textSize"),
    theme = $("#theme"),
    sel = $("#nasbSelect");
  $("#userName").value = store.get("name");
  const saveName = () => {
    const v = $("#userName").value.trim();
    store.set("name", v);
    setMyName(v);
    $("#userNameMsg").textContent = v ? `Saved ✓ Hi, ${v}!` : "Saved ✓";
  };
  $("#userName").addEventListener("change", saveName);
  $("#saveUserName").addEventListener("click", saveName);
  $("#userBirthday").innerHTML = birthdayPicker("setBday");
  wireBirthday("setBday", (v) => {
    $("#userNameMsg").textContent = v
      ? `Birthday saved ✓ ${buddyName()} will remember.`
      : "Birthday cleared ✓";
  });
  renderLookCard();
  $("#modePace").checked = store.get("yearPace");
  $("#modePace").addEventListener("change", (e) => {
    store.set("yearPace", e.target.checked);
    renderMargin();
  });
  // The saved passcode shows as dots (with Show to see it), so it's clear one is saved.
  const lockStatus = (saved = false) => {
    const has = Boolean(store.get("journalLock"));
    // With a family sign-in, a saved passcode stays out of sight until they show it's them.
    const shut = has && canProve() && !lockProven;
    $("#lockFields").hidden = shut;
    $("#lockChange").hidden = !shut;
    $("#lockCode").type = "password";
    $("#lockShow").textContent = "Show";
    $("#lockShow").setAttribute("aria-pressed", "false");
    $("#lockStatus").textContent = has
      ? `${saved ? "Saved ✓ " : "✓ "}Your journal has a passcode.`
      : "No passcode yet. Your journal is open to anyone using this device.";
    $("#lockStatus").classList.toggle("ok", has);
    $("#lockLabel").textContent = has ? "Your passcode" : "New passcode";
    $("#lockCode").value = has && !shut ? store.get("journalCode") || "" : "";
    $("#lockCode").placeholder = has ? "Saved (type a new one to change it)" : "4 to 8 digits";
    $("#lockShow").hidden = has && !store.get("journalCode") && !$("#lockCode").value;
    $("#lockSet").textContent = has ? "Save new passcode" : "Save passcode";
  };
  lockStatus();
  setPaintLock(lockStatus);
  $("#lockChange").addEventListener("click", () =>
    askProof({
      onDone: () => {
        setLockProven(true);
        lockStatus();
      },
    }),
  );
  $("#lockCode").addEventListener("input", () => {
    $("#lockShow").hidden = false;
  });
  $("#lockShow").addEventListener("click", () => {
    const show = $("#lockCode").type === "password";
    $("#lockCode").type = show ? "text" : "password";
    $("#lockShow").textContent = show ? "Hide" : "Show";
    $("#lockShow").setAttribute("aria-pressed", String(show));
  });
  $("#lockSet").addEventListener("click", async () => {
    const code = $("#lockCode").value.trim();
    if (!goodCode(code)) {
      $("#lockStatus").textContent = "Use 4 to 8 digits (numbers only).";
      $("#lockStatus").classList.remove("ok");
      return;
    }
    await saveJournalCode(code);
    setJournalUnlocked(false);
    setLockProven(false);
    lockStatus(true);
    renderJournal();
  });
  $("#lockClear").addEventListener("click", async () => {
    if (journalLocked() && !lockProven) {
      $("#lockStatus").textContent =
        "Unlock your journal first (open it under any chapter), then remove the passcode.";
      return;
    }
    await saveJournalCode("");
    setLockProven(false);
    lockStatus();
    $("#lockStatus").textContent = "Passcode removed. Your journal is open.";
    renderJournal();
  });
  const modes = store.get("modes");
  $("#modeDrive").checked = modes.drive;
  $("#modeVoice").checked = modes.voiceCommands;
  $("#modeVoice").disabled = !canListen;
  $("#voiceRate").value = store.get("voiceRate");
  $("#modeDrive").addEventListener("change", (e) => setDrive(e.target.checked));
  $("#modeVoice").addEventListener("change", (e) => store.setMode("voiceCommands", e.target.checked));
  $("#voiceRate").addEventListener("input", (e) => setRate(Number(e.target.value)));
  apiKey.value = store.get("apiBibleKey") === FAMILY ? "" : store.get("apiBibleKey");
  esvKey.value = store.get("esvKey") === FAMILY ? "" : store.get("esvKey");
  size.value = store.get("textSize");
  theme.value = store.get("theme");
  if (store.get("nasbBibleId")) {
    sel.add(new Option(store.get("nasbLabel") || "Saved edition", store.get("nasbBibleId"), true, true));
  }
  const keyStatus = (t) => {
    $("#apiKeyStatus").textContent = t;
  };
  const saveKey = () => {
    const inv = readInviteCode(apiKey.value);
    if (inv) {
      applyInvite(inv);
      applyAppearance();
      return true;
    }
    const v = apiKey.value.trim();
    if (v === store.get("apiBibleKey")) return false;
    store.set("apiBibleKey", v);
    store.set("planCheckedAt", "");
    return true;
  };
  apiKey.addEventListener("change", saveKey);
  $("#saveApiKey").addEventListener("click", () => {
    if (!apiKey.value.trim()) {
      keyStatus("Paste the key into the box first.");
      apiKey.focus();
      return;
    }
    saveKey();
    keyStatus("Saved ✓ Checking which versions it opens…");
    $("#loadVersions").click();
  });
  esvKey.addEventListener("change", () => {
    store.set("esvKey", esvKey.value.trim());
    syncVersionSwitch();
  });
  $("#saveEsvKey").addEventListener("click", async () => {
    store.set("esvKey", esvKey.value.trim());
    syncVersionSwitch();
    keyStatus((esvKey.value.trim() ? "ESV key saved ✓" : "ESV key removed.") + (await saveForFamily()));
  });
  if (store.get("apiBibleKey")) keyStatus("Key saved on this device ✓");
  const extrasNow = () => {
    const x = store.get("extraBibles") || [];
    $("#extraVersionsNow").textContent = x.length
      ? `On everyone's version switch: ${[store.get("nasbLabel") || "NASB", ...x.map((b) => b.label)].join(", ")}${store.get("esvKey") ? ", ESV" : ""}.`
      : "";
  };
  extrasNow();
  size.addEventListener("input", () => {
    store.set("textSize", Number(size.value));
    applyAppearance();
  });
  theme.addEventListener("change", () => {
    store.set("theme", theme.value);
    applyAppearance();
  });
  $("#pageWidth").value = store.get("pageWidth") || "medium";
  $("#pageWidth").addEventListener("change", () => {
    store.set("pageWidth", $("#pageWidth").value);
    applyAppearance();
  });
  $("#uiScale").value = String(store.get("uiScale") || 100);
  $("#uiScale").addEventListener("change", () => {
    store.set("uiScale", Number($("#uiScale").value));
    applyAppearance();
  });
  $("#contrastHigh").checked = Boolean(store.get("contrast"));
  $("#contrastHigh").addEventListener("change", () => {
    store.set("contrast", $("#contrastHigh").checked);
    applyAppearance();
  });
  $("#wordTap").checked = store.get("wordTap") !== false;
  $("#followNotes").checked = store.get("followNotes") !== false;
  $("#focusRead").checked = store.get("focusRead") !== false;
  $("#humanVoice").checked = store.get("humanVoice") !== false;
  $("#knowledgeRecord").checked = keepingRecord();
  $("#knowledgeRecord").addEventListener("change", (e) => {
    store.set("knowledgeRecord", e.target.checked);
    $("#clearKnowledge").hidden = !e.target.checked;
    renderKnowledge();
  });
  $("#clearKnowledge").hidden = !keepingRecord();
  $("#clearKnowledge").addEventListener("click", (e) => {
    const b = e.currentTarget;
    if (b.dataset.sure !== "1") {
      b.dataset.sure = "1";
      b.textContent = "Tap again to clear it";
      return;
    }
    store.clearKnowledge();
    b.dataset.sure = "";
    b.textContent = "Cleared ✓";
    renderKnowledge();
  });
  $("#humanVoice").addEventListener("change", (e) => {
    store.set("humanVoice", e.target.checked);
    const { book, chapter } = store.get("last");
    reader.stop();
    openChapter(book, chapter);
  });
  $("#focusRead").addEventListener("change", (e) => {
    store.set("focusRead", e.target.checked);
    if (!e.target.checked) setBarsAway(false);
  });
  $("#followNotes").addEventListener("change", (e) => {
    store.set("followNotes", e.target.checked);
    setFollowKey("");
  });
  $("#wordTap").addEventListener("change", () => {
    store.set("wordTap", $("#wordTap").checked);
    syncStudyWords();
  });
  $("#studyWords").checked = store.get("studyWords") !== false;
  $("#studyWords").addEventListener("change", () => {
    store.set("studyWords", $("#studyWords").checked);
    syncStudyWords();
  });
  $("#helperStyle").value = store.get("helperStyle") || "";
  $("#helperStyle").addEventListener("change", () => store.set("helperStyle", $("#helperStyle").value));
  sel.addEventListener("change", () => {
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
    extrasNow();
    syncVersionSwitch();
    saveForFamily();
    if (store.get("version") === "NASB") {
      const { book, chapter } = store.get("last");
      openChapter(book, chapter, { scroll: false });
    }
  });
  $("#loadVersions").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    const quiet = btn.dataset.quiet === "1";
    delete btn.dataset.quiet;
    setPlanVersionsLoaded(true);
    if (!apiKey.value.trim()) {
      keyStatus("Paste the API.Bible key into the box first, then tap Save.");
      return;
    }
    saveKey();
    btn.textContent = "Loading…";
    try {
      const bibles = await listEnglishBibles();
      const current = store.get("nasbBibleId");
      // First time: the NASB 2020 is the family's main version when the plan has it, and the
      // well-known versions are all turned on (each person can switch between them).
      let defaulted = false;
      if (!store.get("versionsDefaulted")) {
        defaulted = true;
        const n = pickNasb(bibles);
        if (n && (!current || /2020/.test(versionName(n)))) {
          store.set("nasbBibleId", n.id);
          store.set("nasbLabel", versionName(n));
        }
        store.set("versionsDefaulted", true);
        extrasNow();
        syncVersionSwitch();
        if (store.get("version") === "NASB") {
          const { book, chapter } = store.get("last");
          openChapter(book, chapter, { scroll: false });
        }
      }
      // Turn on every well-known version that really opens (tested one verse each).
      if (defaulted || !quiet) {
        keyStatus("Checking which versions open…");
        await checkPlanVersions(true);
        extrasNow();
      }
      const mainId = store.get("nasbBibleId");
      sel.innerHTML =
        `<option value="">Pick automatically</option>` +
        bibles
          .map(
            (b) =>
              `<option value="${esc(b.id)}" data-label="${esc(versionName(b))}"${b.id === mainId ? " selected" : ""}>${esc(versionName(b))} · ${esc(b.name)}</option>`,
          )
          .join("");
      const hasNkjv = bibles.some((b) => /NKJV|New King James/i.test(`${b.abbr} ${b.name}`));
      btn.textContent = "Check my plan again";
      const fam = quiet && !defaulted ? "" : await saveForFamily();
      if (quiet)
        keyStatus(
          `Key saved ✓ ${bibles.length} English version${bibles.length === 1 ? "" : "s"} on your plan. Pick the family's main version, and turn the others on or off below.`,
        );
      else
        keyStatus(
          `Saved ✓ Your key works and opens ${bibles.length} English version${bibles.length === 1 ? "" : "s"}${hasNkjv ? "" : " (the NKJV isn't on this plan)"}.${fam} Turn on the ones the family can pick from below.`,
        );
      const chosen = new Set((store.get("extraBibles") || []).map((b) => b.id));
      // The ones that are on come first, so the family's choices are easy to see.
      const others = bibles
        .filter((b) => b.id !== store.get("nasbBibleId"))
        .sort((a, b) => Number(chosen.has(b.id)) - Number(chosen.has(a.id)));
      $("#extraVersionList").innerHTML = others
        .map(
          (b) =>
            `<label class="switch-row"><span>${esc(versionName(b))}<small>${esc(b.name)}</small></span><input type="checkbox" role="switch" data-extra="${esc(b.id)}" data-label="${esc(versionName(b))}" ${chosen.has(b.id) ? "checked" : ""}></label>`,
        )
        .join("");
      $("#extraVersions").hidden = false;
      $("#extraVersionList")
        .querySelectorAll("[data-extra]")
        .forEach((i) =>
          i.addEventListener("change", async () => {
            let x = (store.get("extraBibles") || []).filter((b) => b.id !== i.dataset.extra);
            const off = new Set(store.get("versionsOff") || []);
            if (i.checked) {
              if (x.length >= MAX_EXTRA_BIBLES) {
                i.checked = false;
                $("#extraVersionsNow").textContent =
                  `Up to ${MAX_EXTRA_BIBLES} extra versions fit on the switch. Turn one off first.`;
                return;
              }
              $("#extraVersionsNow").textContent = `Checking that ${i.dataset.label} opens…`;
              const loads = await versionLoads(i.dataset.extra);
              if (!loads) {
                i.checked = false;
                $("#extraVersionsNow").textContent =
                  loads === false
                    ? `${i.dataset.label} is listed on your plan but doesn't open with this key, so it stays off.`
                    : "No connection right now. Try again in a moment.";
                return;
              }
              x = [
                ...(store.get("extraBibles") || []).filter((b) => b.id !== i.dataset.extra),
                { id: i.dataset.extra, label: i.dataset.label },
              ];
              off.delete(i.dataset.extra);
            } else off.add(i.dataset.extra);
            store.set("versionsOff", [...off]);
            store.set("extraBibles", x);
            extrasNow();
            syncVersionSwitch();
            saveForFamily().then((fam) => {
              if (fam) $("#extraVersionsNow").textContent += fam;
            });
          }),
        );
    } catch (err) {
      btn.textContent = "Check my plan for versions";
      keyStatus(
        `That key didn't work: ${String(err.message || "couldn't load the versions").replace(/\.+$/, "")}. Check that the whole key was pasted, then tap Save again.`,
      );
    }
  });
  $("#exportBtn").addEventListener("click", () => {
    const blob = new Blob([store.exportJSON()], { type: "application/json" });
    const a = Object.assign(document.createElement("a"), {
      href: URL.createObjectURL(blob),
      download: `bible-study-backup-${new Date().toISOString().slice(0, 10)}.json`,
    });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $("#importFile").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      store.importJSON(await file.text());
      applyAppearance();
      syncVersionSwitch();
      const { book, chapter } = store.get("last");
      openChapter(book, chapter);
      showView("read");
    } catch {
      e.target.parentElement.firstChild.textContent = "That file couldn't be read ";
    }
  });
}
