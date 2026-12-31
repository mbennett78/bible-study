// Read aloud, its controls, the sleep timer and drive mode.
import { chapterName } from "../core/books.js";
import { $, esc } from "../core/dom.js";
import { pathChapters } from "../core/paths.js";
import { Commands, Reader, canListen, canSpeak, listVoices, onApple } from "../core/speech.js";
import { store } from "../core/store.js";
import { esvAudioUrl } from "../core/text.js";
import { BEREAN, recordingUrl, verseStarts } from "../core/voices.js";
import { showVersion, syncVersionSwitch } from "./bible-versions.js";
import { chapterDone, toggleRead } from "./completed.js";
import { keepingVerse } from "./drawers.js";
import { showView } from "./navigation.js";
import { holdLine } from "./place.js";
import { neighbors, openChapter, setAutoplayNext } from "./reader.js";
import { pauseSermon } from "./sermon-player.js";
import { pathIndex } from "./study-paths.js";
import { markNum } from "./verse-tools.js";
import { verseAt } from "./word-study.js";

/* ---------- Read aloud & drive mode ---------- */
export const driveOn = () => store.get("modes").drive;
export let reader;

// The choice of Buddy's voice, in Settings. Voices arrive a moment after load on some devices.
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
      if (n) openAndRead(n);
    },
  ],
  [["pause", "wait"], () => reader.pause()],
  [["stop"], turnOff],
  [["play", "continue", "resume", "go on"], () => start()],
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
  $("#driveRef").textContent = chapterName(book, chapter);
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

/* ---------- Which voice, and what's on the page ---------- */
// Chapters are read only by the two natural voices, which read the Berean. Someone who reads another
// version chooses once: keep it on the page, or show the Berean while they listen. The ESV has a
// narrator of its own, for whoever has an ESV key.
let on = false; // someone started Read aloud and hasn't turned it off, since the app was opened
let listening = false; // the next chapter they open is read too; not after they pause
let endedAt = 0; // when the last chapter finished being read, or 0
const CARRY_ON_FOR = 10 * 60e3; // after a chapter ends, how long the next one still starts by itself

const byNarrator = () => store.get("version") === "ESV" && store.get("humanVoice") !== false;

// Gives the reader the recording of the chapter that was just opened, and updates the choices in More.
export function useVoice(book, chapter) {
  if (byNarrator()) reader.audioFor = () => esvAudioUrl(book, chapter);
  else Object.assign(reader, naturalVoice(book, chapter));
  syncChoices();
}

// The recording of a chapter, and when each verse starts in it.
function naturalVoice(book, chapter) {
  const voice = store.get("bibleVoice");
  return {
    audioFor: () => recordingUrl(voice, book, chapter),
    startsFor: () => verseStarts(voice, book, chapter),
  };
}

// Marks the choices in More, shows Stop while Read aloud is on, and says who is reading.
function syncChoices() {
  const mark = (sel, name, now) =>
    document
      .querySelectorAll(`${sel} button`)
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset[name] === now)));
  const natural = !byNarrator(),
    otherVersion = store.get("version") !== BEREAN;
  $("#voicePick").hidden = !natural;
  mark("#voicePick", "voice", store.get("bibleVoice"));
  $("#pagePick").hidden = !natural || !(otherVersion || store.get("ownVersion"));
  mark("#pagePick", "page", store.get("listenAs"));
  showControls();
  $("#hearing").hidden = !(on && natural);
  $("#hearing").textContent =
    `${otherVersion ? "Hearing the Berean. " : ""}While it reads, tap any verse to start there.`;
  $("#narrator").hidden = !on;
  $("#narrator").textContent = natural
    ? "Read from the Berean Standard Bible, in a natural voice made by a computer."
    : "Read by a recorded narrator. ESV audio © Crossway.";
}

// While Read aloud is on, the bar has Pause, Start over and Stop, and stays in view (styles/listen.css). The
// size of the words moves into More, to leave room.
function showControls() {
  $("#readOff").hidden = $("#readAgain").hidden = $("#sizeRow").hidden = !on;
  const size = $(".text-btns");
  if (on) $("#sizeRow").append(size);
  else if (size.parentElement.id === "sizeRow") $("#listenMore").before(size);
  document.body.classList.toggle("reads-aloud", on);
  noteHeight();
}

// Male or Female was tapped in More.
function pickVoice(voice) {
  store.set("bibleVoice", voice);
  const { book, chapter } = store.get("last");
  const { audioFor, startsFor } = naturalVoice(book, chapter);
  reader.changeRecording(audioFor, startsFor);
  syncChoices();
}

// My version or Berean was tapped in More. While Read aloud is on, the page changes right away.
function pickPage(page) {
  store.set("listenAs", page);
  const own = store.get("ownVersion");
  if (on && page === "berean" && !own) keepReading(showBerean);
  else if (page === "mine" && own) keepReading(() => showVersion(own));
  else syncChoices();
}

// Shows the Berean while they listen. Their own version is remembered, and comes back afterwards.
function showBerean() {
  const own = store.get("version");
  const shown = showVersion(BEREAN);
  store.set("ownVersion", own);
  return shown;
}

// Puts their own version back, once Read aloud is off. Opening a chapter calls this first.
export function backToOwnVersion() {
  const own = store.get("ownVersion");
  if (on || !own) return;
  store.set("ownVersion", "");
  store.set("version", own);
  syncVersionSwitch();
}

// Changes the page while a chapter is being read, and goes on reading from the same place.
export async function keepReading(change) {
  const at = reader.playing && !byNarrator() ? reader.audio?.currentTime : 0;
  const was = reader.playing;
  await change();
  if (was) reader.playFrom(byNarrator() ? 0 : at);
}

/* ---------- Starting and stopping ---------- */

// The one short question, before Read aloud starts in a version other than the Berean. It isn't asked
// again until they turn Read aloud off, and then their last choice comes first.
const ask = document.createElement("dialog");
function askHow(yes, no) {
  const ways = [
    ["mine", "Listen, keep my version"],
    ["berean", "Listen, show the Berean"],
  ];
  if (store.get("listenAs") === "berean") ways.reverse();
  ask.innerHTML = `<h2>Read aloud is in the Berean Bible</h2>
    ${ways.map(([page, words], i) => `<button type="button" class="${i ? "wb-new" : "big-btn"}" data-page="${page}">${words}</button>`).join("")}
    <button type="button" class="wb-new" data-no>No, thanks</button>`;
  let answered = false;
  ask.querySelectorAll("[data-page]").forEach((b) =>
    b.addEventListener("click", () => {
      answered = true;
      ask.close();
      store.set("listenAs", b.dataset.page);
      store.set("listenOn", true);
      yes();
    }),
  );
  ask.querySelector("[data-no]").addEventListener("click", () => ask.close());
  ask.onclose = () => {
    if (!answered) no?.();
  };
  ask.showModal();
}

// Starts reading, after the question if it's needed. "no" runs if they'd rather not.
function start(no) {
  const needsAnswer = !byNarrator() && store.get("version") !== BEREAN;
  if (needsAnswer && !store.get("listenOn")) {
    askHow(start, no);
    return;
  }
  on = listening = true;
  endedAt = 0;
  if (needsAnswer && store.get("listenAs") === "berean") {
    reader.readyPlayer();
    showBerean().then(() => reader.play());
  } else reader.play();
  syncChoices();
}

// Stop: Read aloud is off until they tap it again, and their own version is back on the page.
export function turnOff() {
  if (!on) return;
  on = listening = false;
  store.set("listenOn", false);
  reader.stop();
  reader.onState("paused");
  keepingVerse(syncChoices);
  const own = store.get("ownVersion");
  if (own) showVersion(own);
}

// True when the chapter about to open should be read by itself: they're listening, on the Read page, and
// this is another chapter. Its sound player is made ready here, while the tap still counts.
export function carriesOn(book, chapter) {
  const last = store.get("last");
  const lapsed = endedAt && Date.now() - endedAt > CARRY_ON_FOR;
  if (!listening || lapsed || $("#view-read").hidden) return false;
  if (last.book === book && last.chapter === chapter) return false;
  reader.readyPlayer();
  return true;
}

// Opens a chapter and reads it.
function openAndRead({ book, chapter }) {
  reader.readyPlayer();
  setAutoplayNext(true);
  openChapter(book, chapter);
}

// Makes the button say Read aloud, Loading or Pause.
export function syncPlayBtn(playing, loading = false) {
  const btn = $("#playBtn");
  btn.setAttribute("aria-pressed", String(playing));
  btn.querySelector("span").textContent = loading ? "Loading…" : playing ? "Pause" : "Read aloud";
  offerNext(null);
  $("#soundHint").hidden = true;
  $("#playIcon").setAttribute("d", playing ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M8 5v14l11-7z");
}

let readNext = null; // the chapter the button offers once this one has been read
// Offers the next chapter, on the Read aloud button and in a big button under the last verse. Null: offers nothing.
function offerNext(next) {
  readNext = next;
  $("#readOn").hidden = !next;
  if (!next) return;
  $("#playBtn span").textContent = "Next chapter";
  $("#readOn span").textContent = `Read ${chapterName(next.book, next.chapter)} to me`;
  if (!$("#view-read").hidden) $("#readOn").scrollIntoView({ block: "center" });
}

// The big button. It starts and pauses, and once a chapter has been read it reads the next one.
function playTapped() {
  if (readNext) openAndRead(readNext);
  else if (reader.playing) reader.pause();
  else start();
}

// While a chapter is being read, a tap anywhere in a verse reads from there, forward or back. Paused or off,
// a tap opens the verse's or the word's window as always.
function verseTapped(e) {
  if (!reader.playing || byNarrator() || !window.getSelection().isCollapsed) return;
  if (
    e.target === e.currentTarget ||
    e.target.closest("button, a, summary, h2, h3, .s, .s1, .message, .word-tip")
  )
    return;
  const mark = e.target.closest(".v, .verse-num, .chapter-num, [data-number]");
  const verse = Number(mark ? markNum(mark) : verseAt(e.clientX, e.clientY));
  if (!verse) return;
  e.stopPropagation();
  reader.playVerse(verse);
}

// The bar's height while it stays in view, for the kids' picture that stays just under it.
const noteHeight = () =>
  document.body.style.setProperty("--listen-h", on ? `${$("#listenBar").offsetHeight}px` : "0px");

// The settings reach down to the bottom menu, or to the notes in a split screen, and scroll if that's short.
function fitChoices() {
  const menu = $(".tabbar").getBoundingClientRect(),
    notes = $(".split-pane")?.getBoundingClientRect(),
    below = document.body.matches(".split-on:not(.split-side)") && notes?.height;
  const floor = below ? notes.top : innerHeight - (menu.width > menu.height ? menu.height : 0);
  const room = Math.round(floor - $("#listenBar").getBoundingClientRect().bottom - 14);
  $("#listenChoices").style.setProperty("--room", `${Math.max(180, room)}px`);
}

// Opens or closes the settings under the bar.
function showChoices(open) {
  if (open) fitChoices();
  $("#listenChoices").hidden = !open;
  $("#listenMore").setAttribute("aria-expanded", String(open));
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
    onChunk(i, stay = false) {
      document.querySelectorAll("#reader .speaking").forEach((el) => el.classList.remove("speaking"));
      const el = i >= 0 ? reader.blocks?.[i] : null;
      if (!el || !el.isConnected) return;
      el.classList.add("speaking");
      if (!stay && !$("#view-read").hidden) {
        const r = el.getBoundingClientRect();
        if (r.top < Math.max(90, holdLine()) || r.bottom > window.innerHeight - 140)
          el.scrollIntoView({
            block: "center",
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          });
      }
    },
    onFail() {
      $("#soundHint").textContent =
        "The reading didn't load. Check your internet, then tap Read aloud to try again.";
      $("#soundHint").hidden = false;
    },
    onState(state) {
      listening = state !== "paused";
      endedAt = state === "ended" ? Date.now() : 0;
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
        listening = false;
        $("#sleepSel").value = "0";
        syncSleepNote();
        return;
      }
      // Repeat: read the same chapter again from the top.
      if ($("#repeatBtn").checked) {
        reader.index = 0;
        setTimeout(() => listening && reader.play(), 900);
        return;
      }
      // In drive mode, keep going chapter after chapter (following the path if one is active).
      const next = nextTarget();
      if (!driveOn()) {
        // The same button reads the next chapter: one easy tap.
        if (next) offerNext(next);
        return;
      }
      if (next) openAndRead(next);
    },
  });
  reader.rate = store.get("voiceRate");
  // The volume slider is hidden on an iPhone or iPad, so one set on another device is ignored there.
  reader.volume = onApple ? 1 : (store.get("voiceVolume") ?? 1);
  document.querySelectorAll(".voice-select").forEach((sel) =>
    sel.addEventListener("change", () => {
      store.set("voiceName", sel.value);
      document.querySelectorAll(".voice-select").forEach((o) => {
        o.value = sel.value;
      });
    }),
  );
  fillVoices();
  if (canSpeak) speechSynthesis.addEventListener?.("voiceschanged", fillVoices);
  $("#listenBtn").addEventListener("click", playTapped);
  $("#drivePlay").addEventListener("click", playTapped);
  $("#driveBack").addEventListener("click", () => reader.back());
  $("#driveNext").addEventListener("click", () => {
    const n = nextTarget();
    if (n) {
      openAndRead(n);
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
  $("#readOff").addEventListener("click", turnOff);
  $("#reader").addEventListener("click", verseTapped, { capture: true }); // before the windows hear it
  $("#readAgain").addEventListener("click", () => reader.restart());
  $("#listenMore").addEventListener("click", () => showChoices($("#listenChoices").hidden));
  $("#listenClose").addEventListener("click", () => {
    showChoices(false);
    $("#listenMore").focus();
  });
  new ResizeObserver(noteHeight).observe($("#listenBar"));
  $("#listenBar").addEventListener("transitionend", fitChoices); // the header came back or went away
  window.addEventListener("resize", fitChoices);
  // Escape, or a tap anywhere else, closes the settings too.
  document.addEventListener("keydown", (e) => e.key === "Escape" && showChoices(false));
  document.addEventListener(
    "click",
    (e) => {
      if (!e.target.closest("#listenBar, dialog")) showChoices(false);
    },
    { capture: true },
  );
  $("#voicePick").addEventListener(
    "click",
    (e) => e.target.dataset.voice && pickVoice(e.target.dataset.voice),
  );
  $("#pagePick").addEventListener("click", (e) => e.target.dataset.page && pickPage(e.target.dataset.page));
  ask.id = "listenAsk";
  ask.className = "welcome-back";
  ask.setAttribute("aria-label", "Read aloud");
  document.body.append(ask);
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
  $("#driveQuick").addEventListener("change", (e) => {
    setDrive(e.target.checked);
    // Turning Read to me on starts reading this chapter now; off stops it.
    if (!e.target.checked) turnOff();
    else if (!reader.playing) start(() => setDrive(false));
  });
  {
    // iPhone and iPad ignore the volume a web page asks for, so point to the side buttons instead.
    $("#volumeCtl").hidden = onApple;
    $("#volumeNote").hidden = !onApple;
    $("#volume").value = store.get("voiceVolume") ?? 1;
    $("#volume").addEventListener("input", (e) => {
      reader.setVolume(Number(e.target.value));
      store.set("voiceVolume", reader.volume);
    });
  }
}
