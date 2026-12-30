// Read-aloud with the device's built-in voice, plus optional spoken commands.
// Both run only while the app is open on screen: browsers stop them when the phone locks.

export const canSpeak = "speechSynthesis" in window;
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = Boolean(Recognition);

// Turn the reader's HTML into speakable chunks (one per verse or heading).
export function chunksFrom(readerEl) {
  const pick = (root) =>
    [...root.querySelectorAll("p, h2, h3, .s, .s1, .q1, .q2, .line")].filter((el) => !el.querySelector("p"));
  const notScripture = ".offline-note, .word-tip, .footnotes";
  const clone = readerEl.cloneNode(true);
  clone.querySelectorAll(`${notScripture}, .v, sup, .verse-num, .chapter-num`).forEach((n) => n.remove());
  const blocks = pick(clone),
    live = pick(readerEl).filter((el) => !el.closest(notScripture));
  const parts = (blocks.length ? blocks.map((b, i) => [b.textContent, i]) : [[clone.textContent, -1]])
    .map(([t, i]) => [t.replace(/\s+/g, " ").trim(), i])
    .filter(([t]) => t);
  // Split long paragraphs at sentence ends so iOS doesn't cut a long utterance short.
  const chunks = [],
    where = [];
  for (const [t, i] of parts)
    for (const piece of t.length < 280 ? [t] : t.match(/[^.!?;:]+[.!?;:"”’)]*\s*/g) || [t]) {
      chunks.push(piece);
      where.push(live[i] || null);
    }
  chunks.blocks = where; // the paragraph on screen for each chunk, to highlight while it's read
  return chunks;
}

// English voices on this device, for the "Reader voice" choice.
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

// Reads a chapter aloud, one piece at a time. It plays a recorded narrator when there is one, and
// otherwise uses the device's own voice. The screen listens through onState, onChunk and onEnd.
export class Reader {
  constructor({ onState, onEnd, onChunk, onSource, onSilent }) {
    this.onState = onState;
    this.onChunk = onChunk;
    this.onEnd = onEnd;
    this.chunks = [];
    this.index = 0;
    this.playing = false;
    this.rate = 1;
    this.volume = 1;
    this.voiceName = "";
    // A recorded narrator: audioFor() resolves to an audio URL for the loaded chapter, or null.
    // When it can't be had, the device voice reads instead.
    this.audioFor = null;
    this.startsFor = null; // resolves to when each verse of the recording starts, if that's known
    this.starts = null;
    this.audio = null;
    this.audioUrl = null;
    this.usingAudio = false;
    this.onSource = onSource; // called with "recorded" or "device"
    this.onSilent = onSilent; // called when the device's voice wouldn't start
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
    this.audioTried = false;
    this.usingAudio = false;
    this.starts = this.startsFor = null;
    this.blocks = intro ? [null, ...(chunks.blocks || [])] : chunks.blocks || [];
    this.chunks = intro ? [intro, ...chunks] : chunks;
    this.index = 0;
    this.cum = null;
  }
  // Starts reading: try the recording first, then fall back to the device's voice.
  play() {
    if (!this.chunks.length) return;
    stopSaying(); // one voice at a time
    openSpeaker();
    if (this.audioFor && !this.audioTried) {
      this.#startAudio();
      return;
    }
    if (this.usingAudio) {
      this.#resumeAudio();
      return;
    }
    if (!canSpeak) return;
    this.playing = true;
    this.onState?.("playing");
    this.onSource?.("device");
    this.#speakNext();
  }
  // Fetches the recording. If it can't be had, the device's voice reads instead.
  async #startAudio() {
    this.audioTried = true;
    this.playing = true;
    this.onState?.("loading");
    let url = null;
    try {
      url = await this.audioFor();
    } catch {
      url = null;
    }
    if (!url) {
      this.usingAudio = false;
      if (this.playing) {
        this.playing = false;
        this.play();
      }
      return;
    }
    this.audioUrl = url;
    this.usingAudio = true;
    const wanted = this.startsFor;
    this.startsReady = wanted?.().then((starts) => {
      if (this.startsFor === wanted) this.starts = starts;
    });
    this.#makePlayer();
    this.audio.src = url;
    if (this.playing) this.#resumeAudio(); // else paused while it loaded; play() picks it up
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
        if (!this.usingAudio) return;
        this.usingAudio = false;
        if (this.playing) {
          this.playing = false;
          this.play();
        }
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
    Object.assign(this, { audioFor, startsFor, starts: null, audioTried: false, usingAudio: false });
    if (was) this.play();
  }
  // Plays the recording, starting from the part that's highlighted.
  #resumeAudio() {
    this.playing = true;
    this.onChunk?.(this.index);
    this.audio.playbackRate = this.rate;
    this.audio.volume = this.volume;
    // Start where the highlighted part is, roughly, after "back" or a chapter reload.
    if (this.index > 0 && this.audio.currentTime === 0) {
      const { index } = this;
      const goThere = async () => {
        await this.startsReady;
        this.audio.currentTime = this.#timeAt(index);
      };
      if (this.audio.duration) goThere();
      else this.audio.addEventListener("loadedmetadata", goThere, { once: true });
    }
    this.audio
      .play()
      .then(() => {
        this.onState?.("playing");
        this.onSource?.("recorded");
      })
      .catch((e) => {
        if (!this.playing || e?.name === "AbortError") return; // paused, or another chapter was opened
        this.usingAudio = false;
        this.playing = false;
        this.play();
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
  // About how many seconds into the recording a piece begins.
  #timeAt(i) {
    const start = this.starts?.[this.#verseOf(i)];
    if (start !== undefined) return start;
    if (this.starts) return 0;
    const w = this.#weights(),
      total = w[w.length - 1] || 1;
    return ((w[i - 1] || 0) / total) * (this.audio.duration || 0);
  }
  // The number of the verse a piece is in, as text. The chapter's name has none.
  #verseOf(i) {
    return this.blocks?.[i]?.querySelector("[data-number]")?.dataset.number;
  }
  // Moves the highlight along as the recording plays.
  #followAudio() {
    if (!this.audio?.duration || !this.usingAudio) return;
    if (this.starts) {
      const now = this.audio.currentTime + 0.1;
      const verse = Object.keys(this.starts).findLast((v) => this.starts[v] <= now);
      if (verse === this.#verseOf(this.index)) return;
      this.index = Math.max(0, verse ? this.chunks.findIndex((_, i) => this.#verseOf(i) === verse) : 0);
      this.onChunk?.(this.index);
      return;
    }
    const w = this.#weights(),
      total = w[w.length - 1] || 1;
    const at = (this.audio.currentTime / this.audio.duration) * total;
    const i = Math.max(
      0,
      w.findIndex((x) => x >= at),
    );
    if (i !== this.index) {
      this.index = i;
      this.onChunk?.(i);
    }
  }
  // Says one piece with the device's voice, then calls itself for the next until the chapter ends.
  #speakNext() {
    if (!this.playing) return;
    if (this.index >= this.chunks.length) {
      this.playing = false;
      closeSpeaker();
      this.onChunk?.(-1);
      this.onState?.("ended");
      this.onEnd?.();
      return;
    }
    this.onChunk?.(this.index);
    const { rate, volume, voiceName } = this;
    say(this.chunks[this.index], { rate, volume, voiceName }, (how) => {
      if (!this.playing) return;
      if (how === "ended" || how === "error") {
        this.index += 1;
        this.#speakNext();
        return;
      }
      // Cut off, or it never started: keep the place, and let the button say Read aloud again.
      this.pause();
      if (how === "silent") this.onSilent?.();
    });
  }
  // Stops for now and remembers the place. The highlight goes, so it can't be mistaken for a mark
  // someone made; play() puts it back.
  pause() {
    this.playing = false;
    this.onChunk?.(-1);
    if (this.usingAudio && this.audio) this.audio.pause();
    stopSaying(); // stopping, then starting again from the same piece, is more reliable than pause() on iOS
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
  toggle() {
    this.playing ? this.pause() : this.play();
  }
  restart() {
    this.stop();
    this.index = 0;
    if (this.audio && this.usingAudio) this.audio.currentTime = 0;
    this.play();
  }
  // Goes back one piece, and keeps reading if it was already reading.
  back() {
    const was = this.playing;
    if (this.usingAudio && this.audio) {
      this.index = Math.max(0, this.index - 1);
      this.audio.currentTime = this.#timeAt(this.index);
      if (was) this.onChunk?.(this.index);
      return;
    }
    this.stop();
    this.index = Math.max(0, this.index - 1);
    if (was) this.play();
  }
  // Stops completely and clears the highlight.
  stop() {
    this.playing = false;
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
