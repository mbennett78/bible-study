// The Settings page: fills in each choice and saves it the moment it changes.
// How the page folds into color buttons is in settings-layout.js, the looks are in looks.js, and
// the family's Bible keys are in bible-keys.js.
import { setMyName } from "../core/auth.js";
import { $ } from "../core/dom.js";
import { canListen } from "../core/speech.js";
import { store } from "../core/store.js";
import { applyAppearance } from "./appearance.js";
import { initBibleKeys } from "./bible-keys.js";
import { syncVersionSwitch } from "./bible-versions.js";
import { renderMargin } from "./drawers.js";
import { setFollowKey } from "./follow-along.js";
import {
  askProof,
  canProve,
  goodCode,
  journalLocked,
  lockNow,
  notesLocked,
  lockProven,
  saveJournalCode,
  setLockProven,
  setPaintLock,
  whatLocks,
} from "./journal-lock.js";
import { renderLookCard } from "./looks.js";
import { setBarsAway, showView } from "./navigation.js";
import { keepingRecord, renderKnowledge } from "./quick-check.js";
import { reader, setDrive, setRate } from "./read-aloud.js";
import { openChapter, syncStudyWords } from "./reader.js";

// Sets up the whole page, one part at a time.
export function initSettings() {
  initSizeAndColor();
  initName();
  initPasscode();
  initReading();
  initReadAloud();
  initQuickCheckRecord();
  initBibleKeys();
  initBackupFile();
}

/* ---------- Small helpers ---------- */

// An on/off switch: shows whether it's on, and calls save(true or false) when it's tapped.
function wireSwitch(id, on, save) {
  const box = $(id);
  box.checked = on;
  box.addEventListener("change", () => save(box.checked));
}

// A list or slider that changes how the page looks: saves and redraws when it changes.
function wireLook(id, key, { event = "change", read = (v) => v } = {}) {
  const field = $(id);
  field.addEventListener(event, () => {
    store.set(key, read(field.value));
    applyAppearance();
  });
}

/* ---------- Appearance ---------- */

// Text size, light or dark, page width, button size and stronger contrast.
function initSizeAndColor() {
  wireLook("#textSize", "textSize", { event: "input", read: Number });
  wireLook("#theme", "theme");
  wireLook("#pageWidth", "pageWidth");
  wireLook("#uiScale", "uiScale", { read: Number });
  wireSwitch("#contrastHigh", Boolean(store.get("contrast")), (on) => {
    store.set("contrast", on);
    applyAppearance();
  });
  showSavedLook();
}

// Shows the saved choices under Appearance, and draws the page with them.
export function showSavedLook() {
  $("#textSize").value = store.get("textSize");
  $("#theme").value = store.get("theme");
  $("#pageWidth").value = store.get("pageWidth") || "medium";
  $("#uiScale").value = String(store.get("uiScale") || 100);
  $("#contrastHigh").checked = Boolean(store.get("contrast"));
  $("#focusRead").checked = store.get("focusRead") !== false;
  applyAppearance();
  renderLookCard();
}

/* ---------- Account: name, and the privacy passcode ---------- */

// The person's name, saved here and with their account.
function initName() {
  $("#userName").value = store.get("name");
  const saveName = () => {
    const v = $("#userName").value.trim();
    store.set("name", v);
    setMyName(v);
    $("#userNameMsg").textContent = v ? `Saved ✓ Hi, ${v}!` : "Saved ✓";
  };
  $("#userName").addEventListener("change", saveName);
  $("#saveUserName").addEventListener("click", saveName);
}

// The passcode, and what it locks.
//   1. Show whether there is one.
//   2. Change: ask them to show it's really them first.
//   3. Show or hide the digits.
//   4. Save a new passcode.
//   5. Remove it, once everything is unlocked.
//   6. Two switches: lock the journal, lock the notes.
function initPasscode() {
  // The saved passcode shows as dots (with Show to see it), so it's clear one is saved.
  const lockStatus = (saved = false) => {
    const has = Boolean(store.get("journalLock"));
    // With a family sign-in, a saved passcode stays out of sight until they show it's them.
    const shut = has && canProve() && !lockProven;
    $("#lockFields").hidden = shut;
    $("#lockChange").hidden = !shut;
    $("#lockJournal").checked = store.get("lockJournal") !== false;
    $("#lockNotes").checked = Boolean(store.get("lockNotes"));
    $("#lockCode").type = "password";
    $("#lockShow").textContent = "Show";
    $("#lockShow").setAttribute("aria-pressed", "false");
    $("#lockStatus").textContent = has
      ? `${saved ? "Saved ✓ " : "✓ "}${whatLocks() ? `Your ${whatLocks()} ${whatLocks() === "journal" ? "has" : "have"} a passcode.` : "You have a passcode, but it isn't locking anything."}`
      : "No passcode yet. Your journal and notes are open to anyone using this device.";
    $("#lockStatus").classList.toggle("ok", has);
    $("#lockLabel").textContent = has ? "Your passcode" : "New passcode";
    $("#lockCode").value = has && !shut ? store.get("journalCode") || "" : "";
    $("#lockCode").placeholder = has ? "Saved (type a new one to change it)" : "4 to 8 digits";
    $("#lockShow").hidden = has && !store.get("journalCode") && !$("#lockCode").value;
    $("#lockSet").textContent = has ? "Save new passcode" : "Save passcode";
    $("#lockClear").hidden = !has;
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
    lockNow();
    setLockProven(false);
    lockStatus(true);
  });

  $("#lockClear").addEventListener("click", async () => {
    if ((journalLocked() || notesLocked()) && !lockProven) {
      $("#lockStatus").textContent = `Unlock your ${whatLocks()} first, then remove the passcode.`;
      return;
    }
    await saveJournalCode("");
    setLockProven(false);
    lockStatus();
    $("#lockStatus").textContent = "Passcode removed. Your journal and notes are open.";
    lockNow(); // nothing is locked now, so this shows everything again
  });

  // What the passcode locks. A change counts right away.
  const lockSwitch = (id, key) =>
    wireSwitch(id, Boolean(store.get(key)), (on) => {
      store.set(key, on);
      lockNow();
      lockStatus();
    });
  lockSwitch("#lockJournal", "lockJournal");
  lockSwitch("#lockNotes", "lockNotes");
}

/* ---------- Reading ---------- */

// What happens while someone reads: tapping words, following along, and the reading plan's pace.
function initReading() {
  wireSwitch("#modePace", store.get("yearPace"), (on) => {
    store.set("yearPace", on);
    renderMargin();
  });
  wireSwitch("#wordTap", store.get("wordTap") !== false, (on) => {
    store.set("wordTap", on);
    syncStudyWords();
  });
  wireSwitch("#studyWords", store.get("studyWords") !== false, (on) => {
    store.set("studyWords", on);
    syncStudyWords();
  });
  wireSwitch("#followNotes", store.get("followNotes") !== false, (on) => {
    store.set("followNotes", on);
    setFollowKey("");
  });
  wireSwitch("#focusRead", store.get("focusRead") !== false, (on) => {
    store.set("focusRead", on);
    if (!on) setBarsAway(false);
  });
  $("#helperStyle").value = store.get("helperStyle") || "";
  $("#helperStyle").addEventListener("change", () => store.set("helperStyle", $("#helperStyle").value));
}

// Read aloud: hands-free driving, voice commands, speed, and the recorded human voice.
function initReadAloud() {
  const modes = store.get("modes");
  wireSwitch("#modeDrive", modes.drive, setDrive);
  wireSwitch("#modeVoice", modes.voiceCommands, (on) => store.setMode("voiceCommands", on));
  $("#modeVoice").disabled = !canListen;
  $("#voiceRate").value = store.get("voiceRate");
  $("#voiceRate").addEventListener("input", (e) => setRate(Number(e.target.value)));
  wireSwitch("#humanVoice", store.get("humanVoice") !== false, (on) => {
    store.set("humanVoice", on);
    // Open the chapter again so it uses the voice they picked.
    const { book, chapter } = store.get("last");
    reader.stop();
    openChapter(book, chapter);
  });
}

// Quick check: whether to keep a record of answers, and a button to clear it (tap twice).
function initQuickCheckRecord() {
  $("#clearKnowledge").hidden = !keepingRecord();
  wireSwitch("#knowledgeRecord", keepingRecord(), (on) => {
    store.set("knowledgeRecord", on);
    $("#clearKnowledge").hidden = !on;
    renderKnowledge();
  });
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
}

/* ---------- This device: a backup file ---------- */

// Save everything to a file, or bring a saved file back in. The file holds the journal and the
// notes in plain words, so while either is locked, saving it takes the passcode first.
function initBackupFile() {
  const saveFile = () => {
    const blob = new Blob([store.exportJSON()], { type: "application/json" });
    const a = Object.assign(document.createElement("a"), {
      href: URL.createObjectURL(blob),
      download: `bible-study-backup-${new Date().toISOString().slice(0, 10)}.json`,
    });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $("#exportBtn").addEventListener("click", () => {
    if (journalLocked() || notesLocked()) askProof({ onDone: saveFile });
    else saveFile();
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
