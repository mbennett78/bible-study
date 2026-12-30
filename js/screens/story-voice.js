// Reads the kids' story books out loud. Each page has a recording (js/core/recordings.js). A page
// without one, or a device without a signal, uses the device's own voice. Children can turn it
// down or up themselves, and the book remembers.
import { atLoudness } from "../core/loudness.js";
import { storyRecording } from "../core/recordings.js";
import { closeSpeaker, openSpeaker, sayAloud, silentClip, stopSaying } from "../core/speech.js";
import { store } from "../core/store.js";
import { reader } from "./read-aloud.js";
import { pauseSermon } from "./sermon-player.js";

let audio = null;
let turn = 0; // goes up each time something new is read, so an old page can't answer for a new one
let busy = false; // reading now
let onChange = null; // hears true when reading starts and false when it stops
let onCut = null; // hears when something else stopped the reading, like a phone call
let playing = null; // the recording being played: { url, next, missing }
let copy = ""; // the quieter or louder copy being played, to let go of later
let loads = 0; // goes up each time a sound is asked for, so a slow one can't play late

/* ---------- Quieter and louder ---------- */

const STEPS = [0.12, 0.3, 0.6, 1, 1.8]; // times as loud as the recording
const level = () => Math.max(0, Math.min(STEPS.length - 1, store.get("storyVolume")));
export const storyLevel = () => ({ now: level() + 1, most: STEPS.length });

// One step quieter (-1) or louder (1). A page being read goes on from the same word.
export function changeLevel(by) {
  store.set("storyVolume", Math.max(0, Math.min(STEPS.length - 1, level() + by)));
  if (busy && playing) load(audio.currentTime || 0);
}

/* ---------- Male or female ---------- */

export const storyVoice = () => (store.get("storyVoice") === "male" ? "male" : "female");
export const setStoryVoice = (to) => store.set("storyVoice", to);

/* ---------- Playing ---------- */

// Plays the recording at the chosen loudness, from `from` seconds in.
async function load(from = 0) {
  const mine = ++loads;
  const { url, next, missing } = playing;
  const gain = STEPS[level()];
  let src = url;
  if (gain !== 1) {
    // An iPhone only lets a sound start inside a tap, and changing the loudness takes a moment. A
    // blink of silence, played now, keeps the way open.
    if (audio.paused) {
      audio.onended = audio.onerror = audio.onpause = null;
      audio.src = silentClip();
      audio.play()?.catch(() => {});
    }
    src = await atLoudness(url, gain).catch(() => url);
    if (mine !== loads) {
      if (src !== url) URL.revokeObjectURL(src);
      return;
    }
  }
  audio.onended = next;
  audio.onerror = missing;
  audio.onpause = () => {
    if (audio.ended || mine !== loads || !busy) return; // a phone call, or headphones taken off
    stopStory();
    onCut?.();
  };
  audio.onloadedmetadata = from ? () => (audio.currentTime = from) : null;
  audio.src = src;
  audio.volume = src === url ? Math.min(1, gain) : 1; // where the sound can't be changed, ask the device
  if (copy) URL.revokeObjectURL(copy);
  copy = src === url ? "" : src;
  audio.play().catch(() => mine === loads && missing());
}

// Plays one recording. `next` runs once when it ends, or `missing` once if it can't be played.
function play(words, next, missing) {
  let settled = false;
  const once = (then) => () => {
    if (settled) return;
    settled = true;
    playing = null;
    loads++;
    then();
  };
  audio ||= new Audio();
  playing = { url: storyRecording(words, storyVoice()), next: once(next), missing: once(missing) };
  load();
}

// Reads a few pieces, one after another, such as the book's name and then its first page.
export function readStory(pieces) {
  stopStory();
  const mine = turn;
  if (reader.playing) reader.pause(); // one voice at a time
  pauseSermon();
  stopSaying();
  openSpeaker();
  busy = true;
  onChange?.(true);
  const read = (i) => {
    if (mine !== turn) return;
    if (i >= pieces.length) {
      stopStory();
      return;
    }
    const next = () => read(i + 1);
    play(pieces[i], next, () => {
      if (mine !== turn) return;
      const volume = Math.min(1, STEPS[level()]);
      sayAloud(pieces[i], { voiceName: store.get("voiceName") || "", rate: 0.9, volume, onDone: next });
    });
  };
  read(0);
}

// Goes quiet.
export function stopStory() {
  const was = busy;
  turn++;
  loads++;
  playing = null;
  if (audio) {
    audio.onended = audio.onerror = audio.onpause = audio.onloadedmetadata = null;
    audio.pause();
  }
  if (was) {
    stopSaying();
    closeSpeaker();
  }
  busy = false;
  onChange?.(false);
}

export const storyReading = () => busy;

// Fetches the next page's recording early, so it starts the moment the page turns.
export function readyStory(words) {
  fetch(storyRecording(words, storyVoice())).catch(() => {});
}

// Tells the book when reading starts and stops (`tell`), and when something else cut it off (`cut`).
// It goes quiet when they leave the app.
export function whenReading(tell, cut) {
  onChange = tell;
  onCut = cut;
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden || !busy) return;
    stopStory();
    cut();
  });
}
