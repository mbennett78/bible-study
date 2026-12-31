// Sound and speech: plays the recordings of the Bible's chapters, talks in the device's own voice (for
// Buddy, never for a chapter of the Bible), types what someone says, and listens for spoken commands.

export const canSpeak = "speechSynthesis" in window;
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = Boolean(Recognition);

// The pieces of a chapter on the page (its paragraphs, lines of poetry and headings), in order, with
// their words. "blocks" holds the pieces themselves, to highlight while they're read.
export function chunksFrom(readerEl) {
  const pick = (root) =>
    [...root.querySelectorAll("p, h2, h3, .s, .s1, .q1, .q2, .line")].filter((el) => !el.querySelector("p"));
  const notScripture = ".offline-note, .word-tip, .footnotes";
  const clone = readerEl.cloneNode(true);
  clone.querySelectorAll(`${notScripture}, .v, sup, .verse-num, .chapter-num`).forEach((n) => n.remove());
  const live = pick(readerEl).filter((el) => !el.closest(notScripture));
  const pieces = pick(clone)
    .map((el, i) => [el.textContent.replace(/\s+/g, " ").trim(), live[i]])
    .filter(([words]) => words);
  const chunks = pieces.map(([words]) => words);
  chunks.blocks = pieces.map(([, el]) => el);
  return chunks;
}

// English voices on this device, for the choice of Buddy's voice.
export function listVoices() {
  if (!canSpeak) return [];
  return speechSynthesis
    .getVoices()
    .filter((v) => v.lang.startsWith("en"))
    .map((v) => ({ name: v.name, lang: v.lang }));
}

// The voice to read with: the one they chose, or else the most natural one this device has.
function pickVoice(name) {
  const voices = speechSynthesis.getVoices().filter((v) => v.lang.startsWith("en"));
  if (name) {
    const chosen = voices.find((v) => v.name === name);
    if (chosen) return chosen;
  }
  const preferred = ["Samantha", "Karen", "Daniel", "Moira", "Google US English"];
  return (
    preferred.map((n) => voices.find((v) => v.name.includes(n))).find(Boolean) ||
    voices.find((v) => v.localService) ||
    voices[0] ||
    null
  );
}

/* ---------- The device's voice ---------- */

// iPhones and iPads (an iPad may call itself a Mac).
export const onApple =
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

// iPhones and iPads mute the reading voice in Silent Mode. Someone who taps Read aloud wants to
// hear it, so ask to be treated like a video, which plays either way. Older versions only switch
// over once a sound plays, so a blink of silence is played too.
export function openSpeaker() {
  if (!onApple) return;
  try {
    if (navigator.audioSession) {
      if (navigator.audioSession.type === "playback") return;
      navigator.audioSession.type = "playback";
    }
    new Audio(silentClip()).play()?.catch(() => {});
  } catch {
    /* the voice still reads when Silent Mode is off */
  }
}

// Hands the speaker back, so game sounds follow Silent Mode and the microphone can listen.
export function closeSpeaker() {
  if (navigator.audioSession?.type === "playback") navigator.audioSession.type = "auto";
}

// A twentieth of a second of silence, as a small sound file.
export function silentClip() {
  const size = 400;
  const wav = new DataView(new ArrayBuffer(44 + size));
  const word = (at, text) => [...text].forEach((c, i) => wav.setUint8(at + i, c.charCodeAt(0)));
  word(0, "RIFF");
  wav.setUint32(4, 36 + size, true);
  word(8, "WAVEfmt ");
  wav.setUint32(16, 16, true);
  wav.setUint16(20, 1, true); // plain samples
  wav.setUint16(22, 1, true); // one channel
  wav.setUint32(24, 8000, true); // samples a second
  wav.setUint32(28, 8000, true);
  wav.setUint16(32, 1, true);
  wav.setUint16(34, 8, true); // 8 bits each
  word(36, "data");
  wav.setUint32(40, size, true);
  for (let i = 0; i < size; i++) wav.setUint8(44 + i, 128); // 128 is silence
  return `data:audio/wav;base64,${btoa(String.fromCharCode(...new Uint8Array(wav.buffer)))}`;
}

const AFTER_CANCEL = 250; // Safari drops words spoken in the same moment as a cancel
const START_LIMIT = 2500; // how long the voice has to start before we try again
let saying = null; // the piece being said now (kept here, or Safari can lose it partway)
let cancelledAt = 0;

// Says one piece of text. Step by step:
//   1. Wait a moment if something was just cancelled; otherwise start inside the tap.
//   2. If the voice hasn't started in time, try once more.
//   3. Call done("ended"), done("error"), done("silent") if it never started, or
//      done("stopped") if the device or the app cut it off. It's called once.
function say(text, { voiceName = "", rate = 1, pitch = 1, volume = 1 }, done) {
  const job = { tries: 0, timer: 0 };
  saying = job;
  job.finish = (how) => {
    if (saying !== job) return;
    clearTimeout(job.timer);
    saying = null;
    done(how);
  };
  const begin = () => {
    const u = new SpeechSynthesisUtterance(text);
    const voice = pickVoice(voiceName);
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    }
    Object.assign(u, { rate, pitch, volume });
    job.u = u;
    const mine = (fn) => (e) => {
      if (saying === job && job.u === u) fn(e);
    };
    u.onstart = u.onboundary = mine(() => clearTimeout(job.timer));
    u.onend = mine(() => job.finish("ended"));
    u.onerror = mine((e) => {
      if (e.error === "interrupted" || e.error === "canceled") job.finish("stopped");
      else job.finish(e.error === "not-allowed" ? "silent" : "error");
    });
    if (speechSynthesis.paused) speechSynthesis.resume(); // can be left paused after leaving the app
    job.timer = setTimeout(late, START_LIMIT);
    speechSynthesis.speak(u);
  };
  const late = () => {
    job.u = null; // ignore anything the first try still sends
    cancelVoice();
    if (job.tries++) job.finish("silent");
    else job.timer = setTimeout(begin, AFTER_CANCEL);
  };
  const wait = cancelledAt + AFTER_CANCEL - Date.now();
  if (wait > 0) job.timer = setTimeout(begin, wait);
  else begin();
}

// Empties the device's queue, and remembers when.
function cancelVoice() {
  speechSynthesis.cancel();
  cancelledAt = Date.now();
}

// Stops anything being spoken, and hands the speaker back.
export function stopSaying() {
  if (!canSpeak) return;
  const busy = saying || speechSynthesis.speaking || speechSynthesis.pending;
  const job = saying;
  if (busy) cancelVoice();
  job?.finish("stopped");
  closeSpeaker();
}

// Reads a chapter aloud by playing its recording, and says which part of the page is being read. The
// screen listens through onState, onChunk, onEnd and onFail.
export class Reader {
  constructor({ onState, onEnd, onChunk, onFail }) {
    this.onState = onState; // "loading", "playing", "paused" or "ended"
    this.onChunk = onChunk;
    this.onEnd = onEnd;
    this.onFail = onFail; // the recording couldn't be had, or wouldn't start
    this.chunks = [];
    this.index = 0;
    this.playing = false;
    this.rate = 1;
    this.volume = 1;
    this.audioFor = null; // gives the web address of the loaded chapter's recording
    this.startsFor = null; // resolves to when each verse of the recording starts, if that's known
    this.starts = null;
    this.audio = null;
    this.audioUrl = null;
    this.usingAudio = false;
  }
  // Gets a new chapter ready to read, and lets go of the last one.
  load(chunks, intro) {
    this.stop();
    if (this.audio) {
      this.audio.removeAttribute("src");
      this.audio.load();
    }
    if (this.audioUrl?.startsWith("blob:")) URL.revokeObjectURL(this.audioUrl);
    this.audioUrl = null;
    this.usingAudio = false;
    this.starts = this.startsFor = null;
    this.blocks = [null, ...chunks.blocks];
    this.chunks = [intro, ...chunks];
    this.index = 0;
    this.from = this.verse = 0;
    this.cum = this.firsts = null;
  }
  // Starts reading, or goes on from where it was paused.
  play() {
    if (!this.chunks.length || !this.audioFor) return;
    stopSaying(); // one voice at a time
    openSpeaker();
    if (this.usingAudio) this.#resumeAudio();
    else this.#startAudio();
  }
  // Starts this many seconds into the recording, for when the same chapter was put on the page again.
  playFrom(seconds) {
    this.from = seconds;
    this.play();
  }
  // Goes to the start of a verse, forward or back, and reads on from there.
  playVerse(verse) {
    this.verse = verse; // kept until the recording is ready to jump there
    this.index = Math.max(
      0,
      this.#firstVerses().findLastIndex((v) => v && v <= verse),
    );
    if (this.usingAudio && this.audio.duration) this.#goToVerse();
    this.onChunk?.(this.index, true); // they're looking at it, so the page stays still
  }
  // Jumps to the verse that was asked for. It's done at once when the verse times are here, so the tap
  // is answered right away.
  async #goToVerse() {
    if (!this.starts) await this.startsReady;
    const { verse } = this;
    this.verse = 0;
    if (!verse) return;
    // The page's version may number a verse the Berean leaves out; then it's the one before.
    const known = Object.keys(this.starts || {}).findLast((v) => v <= verse);
    this.audio.currentTime = known ? this.starts[known] : this.#timeAt(this.index);
  }
  // Finds the recording and plays it.
  async #startAudio() {
    this.playing = true;
    this.onState?.("loading");
    const wanted = this.audioFor;
    let url = null;
    try {
      url = await wanted();
    } catch {
      /* no signal */
    }
    if (this.audioFor !== wanted) return; // another chapter or voice was picked meanwhile
    if (!url) {
      this.#fail();
      return;
    }
    this.audioUrl = url;
    this.usingAudio = true;
    const { startsFor } = this;
    this.startsReady = startsFor?.().then((starts) => {
      if (this.startsFor === startsFor) this.starts = starts;
    });
    this.#makePlayer();
    this.audio.src = url;
    if (this.playing) this.#resumeAudio(); // else paused while it loaded; play() picks it up
  }
  // Stops and says so. The place is kept, and the next play() asks for the recording again.
  #fail() {
    this.usingAudio = false;
    if (!this.playing) return;
    this.pause();
    this.onFail?.();
  }
  // The one sound player, used for every chapter.
  #makePlayer() {
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.preload = "auto";
      this.audio.addEventListener("timeupdate", () => this.#followAudio());
      // The device paused it, for a phone call or a song: show that here too.
      this.audio.addEventListener("pause", () => {
        if (this.usingAudio && this.playing && this.audio.paused && !this.audio.ended) this.pause();
      });
      this.audio.addEventListener("ended", () => {
        if (!this.usingAudio) return;
        this.playing = false;
        closeSpeaker();
        this.onChunk?.(-1);
        this.onState?.("ended");
        this.onEnd?.();
      });
      this.audio.addEventListener("error", () => {
        if (this.usingAudio) this.#fail();
      });
    }
  }
  // iPhones and iPads let a player start only from a tap. When the chapter still has to load after the
  // tap, playing a blink of silence now lets the recording start by itself a moment later.
  readyPlayer() {
    this.usingAudio = false;
    this.#makePlayer();
    this.audio.src = silentClip();
    this.audio.play()?.catch(() => {});
  }
  // Reads the same chapter in another recorded voice, from about the same place.
  changeRecording(audioFor, startsFor) {
    const was = this.playing;
    if (was) this.pause();
    Object.assign(this, { audioFor, startsFor, starts: null, usingAudio: false });
    if (was) this.play();
  }
  // Plays the recording, starting from the part that's highlighted.
  #resumeAudio() {
    this.playing = true;
    this.onChunk?.(this.index);
    this.audio.playbackRate = this.rate;
    this.audio.volume = this.volume;
    // A recording that was just opened starts at the part they had reached, if there is one.
    const { index, from } = this;
    this.from = 0;
    if (this.audio.currentTime === 0) {
      const goThere = async () => {
        if (this.verse) {
          this.#goToVerse();
          return;
        }
        if (!index && !from) return;
        await this.startsReady;
        this.audio.currentTime = from || this.#timeAt(index);
      };
      if (this.audio.duration) goThere();
      else this.audio.addEventListener("loadedmetadata", goThere, { once: true });
    }
    this.audio
      .play()
      .then(() => this.onState?.("playing"))
      .catch((e) => {
        if (this.playing && e?.name !== "AbortError") this.#fail(); // else paused, or another chapter was opened
      });
  }
  // Without verse timings, the highlight follows by how far through the words it is.
  #weights() {
    if (!this.cum) {
      let t = 0;
      this.cum = this.chunks.map((c) => (t += (c || "").length));
    }
    return this.cum;
  }
  // About how many seconds into the recording a piece begins. A piece with no verse number, such as a
  // heading, counts with the verse before it.
  #timeAt(i) {
    if (this.starts) {
      const verse = this.#firstVerses()
        .slice(0, i + 1)
        .findLast((v) => this.starts[v] !== undefined);
      return this.starts[verse] ?? 0;
    }
    const w = this.#weights(),
      total = w[w.length - 1] || 1;
    return ((w[i - 1] || 0) / total) * (this.audio.duration || 0);
  }
  // The number of the first verse in each piece. The chapter's name and the headings have none.
  #firstVerses() {
    this.firsts ??= this.blocks.map(
      (el) => parseInt(el?.querySelector("[data-number]")?.dataset.number, 10) || null,
    );
    return this.firsts;
  }
  // Moves the highlight along as the recording plays. The page may show another version than the one being
  // read, with several verses in a paragraph, so the mark goes to the piece the verse is in.
  #followAudio() {
    if (!this.audio?.duration || !this.usingAudio || this.verse) return;
    let i;
    if (this.starts) {
      const now = this.audio.currentTime + 0.1;
      const verse = Number(Object.keys(this.starts).findLast((v) => this.starts[v] <= now));
      i = verse ? this.#firstVerses().findLastIndex((v) => v && v <= verse) : 0;
    } else {
      const w = this.#weights(),
        at = (this.audio.currentTime / this.audio.duration) * w[w.length - 1];
      i = w.findIndex((x) => x >= at);
    }
    i = Math.max(0, i);
    if (i === this.index) return;
    this.index = i;
    this.onChunk?.(i);
  }
  // Stops for now and remembers the place. The highlight goes, so it can't be mistaken for a mark
  // someone made; play() puts it back.
  pause() {
    this.playing = false;
    this.onChunk?.(-1);
    if (this.usingAudio) this.audio.pause();
    closeSpeaker();
    this.onState?.("paused");
  }
  setRate(r) {
    this.rate = r;
    if (this.audio) this.audio.playbackRate = r;
  }
  setVolume(v) {
    this.volume = v;
    if (this.audio) this.audio.volume = v;
  }
  restart() {
    this.stop();
    this.play();
  }
  // Goes back one piece, and keeps reading if it was already reading.
  back() {
    this.index = Math.max(0, this.index - 1);
    if (this.usingAudio) this.audio.currentTime = this.#timeAt(this.index);
    if (this.playing) this.onChunk?.(this.index);
  }
  // Stops completely, clears the highlight and goes back to the start of the chapter.
  stop() {
    this.playing = false;
    this.index = this.verse = 0;
    this.onChunk?.(-1);
    if (this.audio) {
      this.audio.pause();
      if (this.audio.duration) this.audio.currentTime = 0;
    }
    stopSaying();
  }
}

// Talk instead of type: fills a text box from the microphone until stopped.
//   before(): may show an explanation first; return false to cancel (runs before the
//             device's own microphone question).
//   onStart(): just before listening starts (quiet anything that's talking).
//   onError(kind): "denied" (microphone not allowed), "nomic", "silent" (it listened but
//             never heard anything), or "other".
//   live: show the words while they're being said, not only at the end of each sentence.
// iPhones and iPads can start listening and then never send a word, an error or an end,
// mostly when the app is opened from the Home Screen (WebKit bugs 225298 and 321436). So
// nothing here waits on the device: every wait has a time limit, after which the microphone
// lets go by itself. Returns { stop, cancel }; cancel also ignores words still on their way.
const LISTEN_LIMITS = { ask: 15e3, hear: 8e3, speech: 15e3, quiet: 20e3, finish: 2500 };

// Types what someone says into a box. Step by step:
//   1. A tap on the microphone button starts listening (after an explanation, the first time).
//   2. Words appear in the box as the device works them out.
//   3. A second tap, or a long quiet spell, stops it.
//   4. If nothing is heard or the microphone is blocked, onError is told why.
// Returns stop() and cancel(), or null when this device can't listen.
export function dictateInto(field, button, { before, onStart, onError, live = false, limits = {} } = {}) {
  if (!canListen) return null;
  const wait = { ...LISTEN_LIMITS, ...limits };
  let now = null; // the listening going on now
  let asking = false; // the explanation is showing
  const show = (on) => {
    button.classList.toggle("on", on);
    button.setAttribute("aria-pressed", String(on));
  };
  // Lets go of a session for good: nothing it sends later counts.
  const drop = (s) => {
    clearTimeout(s.timer);
    s.over = true;
    if (now === s) {
      now = null;
      show(false);
    }
    try {
      s.rec.abort();
    } catch {
      /* already stopped */
    }
  };
  const fail = (s, kind) => {
    if (s.over) return;
    const mine = now === s;
    drop(s);
    if (mine && kind) onError?.(kind);
  };
  // Starts the countdown again. When it runs out, listening ends.
  const arm = (s, ms) => {
    clearTimeout(s.timer);
    s.timer = setTimeout(() => fail(s, s.heard ? "" : "silent"), ms);
  };
  // Stop listening, but keep the last words the device is still working out.
  const stop = () => {
    const s = now;
    if (!s) return;
    now = null;
    show(false);
    clearTimeout(s.timer);
    s.timer = setTimeout(() => drop(s), wait.finish);
    try {
      s.rec.stop();
    } catch {
      drop(s);
    }
  };
  let last = null;
  const cancel = () => {
    if (last && !last.over) drop(last);
  };
  // Puts words in the box and lets the rest of the page know they changed.
  const put = (text) => {
    field.value = text;
    writing = true;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    writing = false;
  };
  let writing = false;
  const join = (a, b) => (a && !/\s$/.test(a) ? `${a} ${b}` : a + b);
  // Typing while it listens: keep what they typed, and add the next words after it.
  field.addEventListener("input", () => {
    if (!writing && last && !last.over) {
      last.base = field.value;
      last.from = last.count;
    }
  });
  // Begins a new round of listening.
  const begin = () => {
    cancel();
    onStart?.();
    let rec;
    try {
      rec = new Recognition();
    } catch {
      onError?.("other");
      return;
    }
    const s = { rec, base: field.value, from: 0, count: 0, heard: false, over: false, timer: 0 };
    rec.lang = "en-US";
    rec.continuous = true;
    rec.interimResults = live;
    rec.onstart = rec.onaudiostart = () => {
      if (now === s && !s.heard) arm(s, wait.hear);
    };
    rec.onspeechstart = () => {
      if (now === s && !s.heard) arm(s, wait.speech);
    };
    rec.onresult = (ev) => {
      if (s.over) return;
      s.count = ev.results.length;
      const said = live
        ? [...ev.results]
            .slice(s.from)
            .map((r) => r[0].transcript.trim())
            .filter(Boolean)
            .join(" ")
        : ev.results[ev.results.length - 1][0].transcript.trim();
      if (!said) return;
      s.heard = true;
      if (now === s) arm(s, wait.quiet);
      put(join(live ? s.base : field.value, said));
    };
    rec.onend = () => fail(s, s.heard ? "" : "silent");
    rec.onerror = (ev) =>
      fail(
        s,
        ev.error === "not-allowed" || ev.error === "service-not-allowed"
          ? "denied"
          : ev.error === "audio-capture"
            ? "nomic"
            : s.heard
              ? ""
              : ev.error === "no-speech" || ev.error === "aborted"
                ? "silent"
                : "other",
      );
    now = last = s;
    show(true);
    arm(s, wait.ask); // the device may be asking to use the microphone
    try {
      rec.start();
    } catch {
      fail(s, "other");
    }
  };
  button.addEventListener("click", async (e) => {
    e.preventDefault();
    if (now) {
      stop();
      return;
    }
    if (!before) {
      begin();
      return;
    }
    if (asking) return;
    asking = true;
    let ok = false;
    try {
      ok = await before();
    } finally {
      asking = false;
    }
    if (ok) begin();
  });
  // Leaving the app lets go of the microphone too.
  window.addEventListener("pagehide", cancel);
  return { stop, cancel };
}

let voiceReady = false; // a tap has already let the app talk

// Says one short piece of text aloud (an answer from the study buddy), in the chosen voice.
//   unasked: true when nobody tapped to hear it, so it stays quiet in Silent Mode.
export function sayAloud(
  text,
  { voiceName = "", rate = 1, pitch = 1, volume = 1, unasked = false, onDone } = {},
) {
  if (!canSpeak) {
    onDone?.();
    return;
  }
  voiceReady = true;
  stopSaying();
  if (!unasked) openSpeaker();
  say(text, { voiceName, rate, pitch, volume }, () => {
    closeSpeaker();
    onDone?.();
  });
}

// iPhones and iPads only let an app talk after a tap has started it once. Buddy's answers come
// a moment after the tap on Send, so a silent word said during that tap opens the way.
export function readyVoice() {
  if (!canSpeak || voiceReady) return;
  voiceReady = true;
  const u = new SpeechSynthesisUtterance(" ");
  u.volume = 0;
  speechSynthesis.speak(u);
}

// Listens for a few short commands. Pauses itself while the app is speaking
// so it doesn't hear its own voice.
export class Commands {
  constructor(handlers) {
    this.handlers = handlers;
    this.rec = null;
    this.wanted = false;
  }
  start() {
    if (!canListen || this.rec) return;
    this.wanted = true;
    const rec = new Recognition();
    rec.lang = "en-US";
    rec.continuous = true;
    rec.interimResults = false;
    rec.onresult = (e) => {
      const said = e.results[e.results.length - 1][0].transcript.toLowerCase();
      for (const [words, fn] of this.handlers) {
        if (words.some((w) => said.includes(w))) {
          fn();
          break;
        }
      }
    };
    rec.onend = () => {
      this.rec = null;
      if (this.wanted) setTimeout(() => this.start(), 400);
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") this.wanted = false;
    };
    try {
      rec.start();
      this.rec = rec;
    } catch {
      this.rec = null;
    }
  }
  stop() {
    this.wanted = false;
    try {
      this.rec?.stop();
    } catch {
      /* already stopped */
    }
    this.rec = null;
  }
}
