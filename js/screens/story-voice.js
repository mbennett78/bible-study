// Reads the kids' story books out loud. Each page has a recording (js/core/recordings.js). A page
// without one, or a device without a signal, uses the device's own voice.
import { storyRecording } from "../core/recordings.js";
import { closeSpeaker, openSpeaker, sayAloud, stopSaying } from "../core/speech.js";
import { store } from "../core/store.js";
import { reader } from "./read-aloud.js";
import { pauseSermon } from "./sermon-player.js";

let audio = null;
let turn = 0; // goes up each time something new is read, so an old page can't answer for a new one
let busy = false; // reading now
let onChange = null; // hears true when reading starts and false when it stops

// Plays one recording. `next` runs once when it ends, or `missing` once if it can't be played.
function play(words, next, missing) {
  let settled = false;
  const once = (then) => () => {
    if (settled) return;
    settled = true;
    then();
  };
  audio ||= new Audio();
  audio.onended = once(next);
  audio.onerror = once(missing);
  audio.onpause = () => audio.ended || settled || stopStory(); // a phone call, or headphones taken off
  audio.src = storyRecording(words);
  audio.play().catch(once(missing));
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
      sayAloud(pieces[i], { voiceName: store.get("voiceName") || "", rate: 0.9, onDone: next });
    });
  };
  read(0);
}

// Goes quiet.
export function stopStory() {
  const was = busy;
  turn++;
  if (audio) {
    audio.onended = audio.onerror = audio.onpause = null;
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
  fetch(storyRecording(words)).catch(() => {});
}

// Tells the book when reading starts and stops, and goes quiet when they leave the app.
export function whenReading(tell) {
  onChange = tell;
  document.addEventListener("visibilitychange", () => document.hidden && stopStory());
}
