// Read aloud, its controls, the sleep timer and drive mode.
import { BOOK_BY_ID } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { pathChapters } from "../core/paths.js";
import { Commands, Reader, canListen, canSpeak, listVoices, onApple } from "../core/speech.js";
import { store } from "../core/store.js";
import { BEREAN, isRecorded, recordingUrl, verseStarts } from "../core/voices.js";
import { syncVersionSwitch } from "./bible-versions.js";
import { chapterDone, toggleRead } from "./completed.js";
import { showView } from "./navigation.js";
import { holdLine } from "./place.js";
import { neighbors, openChapter, setAutoplayNext, setReadArmed } from "./reader.js";
import { pauseSermon } from "./sermon-player.js";
import { pathIndex } from "./study-paths.js";

/* ---------- Read aloud & drive mode ---------- */
export const driveOn = () => store.get("modes").drive;
export let reader;

// Reader voice choice, in Settings and on the Drive screen. Voices arrive a moment after load on some devices.
function fillVoices() {
  const voices = listVoices();
  document.querySelectorAll(".voice-select").forEach((sel) => {
    sel.innerHTML =
      `<option value="">Automatic</option>` +
      voices
        .map(
          (v) =>
            `<option value="${esc(v.name)}">${esc(v.name.replace(/\s*\(.*\)$/, ""))} (${esc(v.lang)})</option>`,
        )
        .join("");
    sel.value = voices.some((v) => v.name === store.get("voiceName")) ? store.get("voiceName") : "";
    sel.closest("label").hidden = !voices.length;
  });
}

let wakeLock = null;

// Keeps the screen on while a chapter is read aloud, where the device allows it.
async function keepAwake(on) {
  try {
    if (on && "wakeLock" in navigator) wakeLock = await navigator.wakeLock.request("screen");
    else {
      await wakeLock?.release();
      wakeLock = null;
    }
  } catch {
    /* not supported */
  }
}

// What someone can say while listening, and what each one does.
const commands = new Commands([
  [
    ["next"],
    () => {
      const n = nextTarget();
      if (n) {
        setAutoplayNext(true);
        openChapter(n.book, n.chapter);
      }
    },
  ],
  [["pause", "stop", "wait"], () => reader.pause()],
  [["play", "continue", "resume", "go on"], () => reader.play()],
  [["repeat", "again", "start over"], () => reader.restart()],
  [["back"], () => reader.back()],
  [
    ["mark", "read it", "done"],
    () => {
      const { book, chapter } = store.get("last");
      if (!chapterDone(book, chapter)) toggleRead();
    },
  ],
]);

// The chapter to read next: along their study, or simply the next one.
function nextTarget() {
  const { book, chapter } = store.get("last");
  const path = store.get("activePath");
  if (path) return pathChapters(path)[pathIndex(path, book, chapter) + 1] || null;
  return neighbors(book, chapter).next;
}

// Leaves drive mode and goes quiet.
function closeDrive() {
  $("#drive").hidden = true;
  document.body.classList.remove("drive-open");
  reader.pause();
  commands.stop();
  keepAwake(false);
}

// Keeps drive mode's big buttons and its words up to date.
export function updateDrive(state) {
  if ($("#drive").hidden) return;
  const { book, chapter } = store.get("last");
  $("#driveRef").textContent = `${BOOK_BY_ID[book].name} ${chapter}`;
  const playing = reader.playing;
  $("#drivePlay").textContent = playing ? "Pause" : "Play";
  if (state === "playing") $("#driveStatus").textContent = "Reading aloud…";
  else if (state === "ended") $("#driveStatus").textContent = "Finished this chapter";
  else if (state === "paused") $("#driveStatus").textContent = "Paused";
  const done = chapterDone(book, chapter);
  $("#driveMark").setAttribute("aria-pressed", String(done));
  $("#driveMark").textContent = done ? "✓ Completed" : "Mark completed";
  $("#driveListening").hidden = !(store.get("modes").voiceCommands && canListen);
  // The words, for a passenger reading along. Copied from the reader so no extra request is used.
  $("#driveText").innerHTML = $("#reader").innerHTML;
}

/* ---------- Listen bar: read aloud, volume, speed, drive mode ---------- */
// Who is reading: the ESV's narrator, a natural voice, or the device's voice.
export function syncNarrator(src) {
  const el = $("#narrator");
  if (!el) return;
  el.hidden = !src;
  el.textContent =
    src === "recorded"
      ? store.get("version") === BEREAN
        ? "Read in a natural voice, made by a computer."
        : "Read by a recorded narrator. ESV audio © Crossway."
      : src === "device"
        ? "Read by this device's voice."
        : "";
}

// Makes the button say Read aloud, Loading or Pause.
export function syncPlayBtn(playing, loading = false) {
  const btn = $("#playBtn");
  btn.setAttribute("aria-pressed", String(playing));
  btn.querySelector("span").textContent = loading ? "Loading…" : playing ? "Pause" : "Read aloud";
  offerNext(null);
  if (!playing) soundHint(false);
  $("#playIcon").setAttribute("d", playing ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M8 5v14l11-7z");
}

/* ---------- The natural voices ---------- */

let readNext = null; // the chapter the button offers once this one has been read
// Offers the next chapter, on the Read aloud button and in a big button under the last verse. Null: offers nothing.
function offerNext(next) {
  readNext = next;
  $("#readOn").hidden = !next;
  if (!next) return;
  const words = `Read ${BOOK_BY_ID[next.book].name} ${next.chapter}`;
  $("#playBtn span").textContent = words;
  $("#readOn span").textContent = `${words} to me`;
  if (!$("#view-read").hidden) $("#readOn").scrollIntoView({ block: "center" });
}

const naturalOn = () => store.get("version") === BEREAN && isRecorded(store.get("last").book);

// Gives the reader the recording of the chapter that was just opened, and shows Male and Female in More.
export function useNaturalVoice(version, book, chapter) {
  $("#voicePick").hidden = !isRecorded(book);
  syncVoicePick();
  if (version !== BEREAN || !isRecorded(book)) return;
  const voice = store.get("bibleVoice");
  reader.audioFor = () => recordingUrl(voice, book, chapter);
  reader.startsFor = () => verseStarts(voice, book, chapter);
}

// Marks the chosen voice. In a version these voices don't read, neither one is marked.
function syncVoicePick() {
  document
    .querySelectorAll("#voicePick [data-voice]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(naturalOn() && b.dataset.voice === store.get("bibleVoice"))),
    );
}

// Male or Female was tapped in More.
function pickVoice(voice) {
  store.set("bibleVoice", voice);
  if (!naturalOn()) {
    offerBerean();
    return;
  }
  const { book, chapter } = store.get("last");
  syncVoicePick();
  reader.changeRecording(
    () => recordingUrl(voice, book, chapter),
    () => verseStarts(voice, book, chapter),
  );
}

// "Hear John 3 in a natural voice?" The voices read only the Berean, so a Yes switches to it.
const offer = document.createElement("dialog");
function offerBerean(ifNot = null) {
  const { book, chapter } = store.get("last");
  const mine = $("#myVersion")?.selectedOptions[0]?.textContent || "your version";
  store.set("bereanOffered", true);
  offer.innerHTML = `<h2>Hear ${esc(BOOK_BY_ID[book].name)} ${chapter} in a natural voice?</h2>
    <p>The natural voices read the Berean Standard Bible. You can go back to the ${esc(mine)} any time.</p>
    <button type="button" class="big-btn" data-yes>Yes, read me the Berean</button>
    <button type="button" class="wb-new" data-no>Not now</button>`;
  offer.querySelector("[data-yes]").addEventListener("click", () => {
    offer.close();
    store.set("version", BEREAN);
    syncVersionSwitch();
    openAndRead(book, chapter);
  });
  offer.querySelector("[data-no]").addEventListener("click", () => {
    offer.close();
    ifNot?.();
  });
  offer.showModal();
}

// Opens a chapter and starts reading it.
function openAndRead(book, chapter) {
  reader.readyPlayer();
  setReadArmed(true);
  setAutoplayNext(true);
  openChapter(book, chapter);
}

// The big button. It starts and pauses, and after a chapter in a natural voice it reads the next one.
function playTapped() {
  if (readNext) {
    openAndRead(readNext.book, readNext.chapter);
    return;
  }
  const start = () => {
    reader.toggle();
    setReadArmed(reader.playing);
  };
  const { book } = store.get("last");
  const askFirst =
    !reader.playing && !store.get("bereanOffered") && isRecorded(book) && !naturalOn() && !reader.audioFor;
  if (askFirst) offerBerean(start);
  else start();
}

// A plain hint under the button, for when nothing can be heard. On an iPhone or iPad it shows the
// first time someone listens after opening the app; anywhere, it shows if the voice won't start.
let hinted = false;
function soundHint(show, failed = false) {
  const el = $("#soundHint");
  el.hidden = !show;
  if (!show) return;
  const start = failed ? "The voice didn't start. Tap Read aloud again." : "Can't hear it?";
  el.textContent = onApple
    ? `${start} Turn up the sound with the side buttons, and check that Silent Mode is off.`
    : `${start} Check that this device's sound is turned up.`;
}

// Changes the reading speed everywhere it's shown.
export function setRate(r) {
  store.set("voiceRate", r);
  reader.setRate(r);
  $("#voiceRate").value = r;
  const opts = [...$("#quickRate").options].map((o) => Number(o.value));
  $("#quickRate").value = String(opts.reduce((a, b) => (Math.abs(b - r) < Math.abs(a - r) ? b : a)));
}

// Drive mode is one setting with three switches (reading page, Home, Settings).
export function setDrive(on) {
  store.setMode("drive", on);
  for (const sel of ["#modeDrive", "#driveQuick", "#homeDrive"]) {
    const el = $(sel);
    if (el) el.checked = on;
  }
  // "Keep reading": read aloud carries on into the next chapter. The old big-button Drive screen is retired.
  if (!$("#drive").hidden) closeDrive();
}

// Sleep timer and repeat, for listening at bedtime or on a long drive.
let sleepAt = 0,
  sleepTimer = 0;

// Says when the sleep timer will stop the reading.
function syncSleepNote() {
  const n = $("#sleepNote");
  if (!n) return;
  n.hidden = !sleepAt;
  n.textContent =
    sleepAt === "chapter"
      ? "Stops at the end of this chapter"
      : sleepAt
        ? `Stops at ${new Date(sleepAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`
        : "";
}

// Builds the reader and connects its controls. Runs once, when the app starts.
export function initReadAloud() {
  reader = new Reader({
    // Follow along: the paragraph being read is highlighted, so people who can't hear well can keep their place.
    onChunk(i) {
      document.querySelectorAll("#reader .speaking").forEach((el) => el.classList.remove("speaking"));
      const el = i >= 0 ? reader.blocks?.[i] : null;
      if (!el || !el.isConnected) return;
      el.classList.add("speaking");
      if (!$("#view-read").hidden) {
        const r = el.getBoundingClientRect();
        if (r.top < Math.max(90, holdLine()) || r.bottom > window.innerHeight - 140)
          el.scrollIntoView({
            block: "center",
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          });
      }
    },
    onSource(src) {
      syncNarrator(src);
      if (src === "device" && onApple && !hinted) {
        hinted = true;
        soundHint(true);
      }
    },
    onSilent() {
      soundHint(true, true);
    },
    onState(state) {
      if (state === "playing" || state === "loading") pauseSermon(); // one voice at a time
      $("#listenBtn").setAttribute("aria-pressed", String(state === "playing" || state === "loading"));
      syncPlayBtn(state === "playing" || state === "loading", state === "loading");
      updateDrive(state);
    },
    // A chapter ended: stop for the sleep timer, repeat it, or go on to the next.
    onEnd() {
      // Sleep timer set to "end of this chapter": stop here.
      if (sleepAt === "chapter") {
        sleepAt = 0;
        $("#sleepSel").value = "0";
        syncSleepNote();
        return;
      }
      // Repeat: read the same chapter again from the top.
      if ($("#repeatBtn")?.getAttribute("aria-pressed") === "true") {
        reader.index = 0;
        setTimeout(() => reader.play(), 900);
        return;
      }
      // In drive mode, keep going chapter after chapter (following the path if one is active).
      const next = nextTarget();
      if (!driveOn()) {
        // After a natural voice, the same button reads the next chapter: one easy tap.
        if (next && naturalOn() && reader.usingAudio) offerNext(next);
        return;
      }
      if (next) {
        setAutoplayNext(true);
        openChapter(next.book, next.chapter);
      }
    },
  });
  reader.rate = store.get("voiceRate");
  // The volume slider is hidden on an iPhone or iPad, so one set on another device is ignored there.
  reader.volume = onApple ? 1 : (store.get("voiceVolume") ?? 1);
  reader.voiceName = store.get("voiceName") || "";
  document.querySelectorAll(".voice-select").forEach((sel) =>
    sel.addEventListener("change", () => {
      store.set("voiceName", sel.value);
      reader.voiceName = sel.value;
      document.querySelectorAll(".voice-select").forEach((o) => {
        o.value = sel.value;
      });
      if (reader.playing) {
        reader.pause();
        reader.play();
      }
    }),
  );
  fillVoices();
  if (canSpeak) speechSynthesis.addEventListener?.("voiceschanged", fillVoices);
  $("#listenBtn").hidden = !canSpeak;
  $("#listenBtn").addEventListener("click", () => reader.toggle());
  $("#drivePlay").addEventListener("click", () => reader.toggle());
  $("#driveBack").addEventListener("click", () => reader.back());
  $("#driveNext").addEventListener("click", () => {
    const n = nextTarget();
    if (n) {
      setAutoplayNext(true);
      openChapter(n.book, n.chapter);
      updateDrive();
    }
  });
  $("#driveMark").addEventListener("click", toggleRead);
  $("#driveExit").addEventListener("click", () => setDrive(false));
  $("#driveHome").addEventListener("click", () => {
    setDrive(false);
    showView("home");
  });
  $("#driveSettings").addEventListener("click", () => {
    setDrive(false);
    showView("settings");
  });
  $("#playBtn").addEventListener("click", playTapped);
  $("#readOn").addEventListener("click", playTapped);
  document
    .querySelectorAll("#voicePick [data-voice]")
    .forEach((b) => b.addEventListener("click", () => pickVoice(b.dataset.voice)));
  offer.id = "bereanOffer";
  offer.className = "welcome-back";
  offer.setAttribute("aria-label", "Natural voices");
  document.body.append(offer);
  $("#quickRate").addEventListener("change", (e) => setRate(Number(e.target.value)));
  $("#sleepSel")?.addEventListener("change", (e) => {
    clearTimeout(sleepTimer);
    const v = e.target.value;
    sleepAt = v === "chapter" ? "chapter" : Number(v) ? Date.now() + Number(v) * 60e3 : 0;
    if (typeof sleepAt === "number" && sleepAt)
      sleepTimer = setTimeout(
        () => {
          if (reader.playing) reader.pause();
          sleepAt = 0;
          $("#sleepSel").value = "0";
          syncSleepNote();
        },
        Number(v) * 60e3,
      );
    syncSleepNote();
  });
  $("#repeatBtn")?.addEventListener("click", (e) => {
    const on = e.currentTarget.getAttribute("aria-pressed") !== "true";
    e.currentTarget.setAttribute("aria-pressed", String(on));
  });
  $("#driveQuick").addEventListener("change", (e) => {
    setDrive(e.target.checked);
    // Turning Read to me on starts reading this chapter now; off stops it.
    if (e.target.checked && canSpeak) {
      setReadArmed(true);
      if (!reader.playing) reader.play();
    } else {
      setReadArmed(false);
      reader.stop();
    }
  });
  {
    // iPhone and iPad ignore the volume a web page asks for, so point to the side buttons instead.
    $("#volumeCtl").hidden = onApple || !canSpeak;
    $("#volumeNote").hidden = !onApple || !canSpeak;
    $("#volume").value = store.get("voiceVolume") ?? 1;
    $("#volume").addEventListener("input", (e) => {
      reader.setVolume(Number(e.target.value));
      store.set("voiceVolume", reader.volume);
    });
  }
}
