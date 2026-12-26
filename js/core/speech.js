// Read-aloud with the device's built-in voice, plus optional spoken commands.
// Both run only while the app is open on screen: browsers stop them when the phone locks.

export const canSpeak = "speechSynthesis" in window;
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = Boolean(Recognition);

// Turn the reader's HTML into speakable chunks (one per verse or heading).
export function chunksFrom(readerEl) {
  const pick = (root) =>
    [...root.querySelectorAll("p, h2, h3, .s, .s1, .q1, .q2, .line")].filter((el) => !el.querySelector("p"));
  const clone = readerEl.cloneNode(true);
  clone
    .querySelectorAll(".offline-note, .v, sup, .verse-num, .chapter-num, .footnotes")
    .forEach((n) => n.remove());
  const blocks = pick(clone),
    live = pick(readerEl);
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

// Reads a chapter aloud, one piece at a time. It plays a recorded narrator when there is one, and
// otherwise uses the device's own voice. The screen listens through onState, onChunk and onEnd.
export class Reader {
  constructor({ onState, onEnd, onChunk, onSource }) {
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
    this.audio = null;
    this.audioUrl = null;
    this.usingAudio = false;
    this.onSource = onSource; // called with "recorded" or "device"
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
    this.blocks = intro ? [null, ...(chunks.blocks || [])] : chunks.blocks || [];
    this.chunks = intro ? [intro, ...chunks] : chunks;
    this.index = 0;
    this.cum = null;
  }
  // Starts reading: try the recording first, then fall back to the device's voice.
  play() {
    if (!this.chunks.length) return;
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
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.preload = "auto";
      this.audio.addEventListener("timeupdate", () => this.#followAudio());
      this.audio.addEventListener("ended", () => {
        this.playing = false;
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
    this.audio.src = url;
    if (this.playing) this.#resumeAudio(); // else paused while it loaded; play() picks it up
  }
  // Plays the recording, starting from the part that's highlighted.
  #resumeAudio() {
    this.playing = true;
    this.audio.playbackRate = this.rate;
    this.audio.volume = this.volume;
    // Start where the highlighted part is, roughly, after "back" or a chapter reload.
    if (this.index > 0 && this.audio.duration && this.audio.currentTime === 0)
      this.audio.currentTime = this.#timeAt(this.index);
    this.audio
      .play()
      .then(() => {
        this.onState?.("playing");
        this.onSource?.("recorded");
      })
      .catch(() => {
        this.usingAudio = false;
        this.playing = false;
        this.play();
      });
  }
  // Recordings have no verse timings, so the highlight follows by how far through the words it is.
  #weights() {
    if (!this.cum) {
      let t = 0;
      this.cum = this.chunks.map((c) => (t += (c || "").length));
    }
    return this.cum;
  }
  // About how many seconds into the recording a piece begins.
  #timeAt(i) {
    const w = this.#weights(),
      total = w[w.length - 1] || 1;
    return ((w[i - 1] || 0) / total) * (this.audio.duration || 0);
  }
  // Moves the highlight along as the recording plays.
  #followAudio() {
    if (!this.audio?.duration) return;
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
      this.onState?.("ended");
      this.onEnd?.();
      return;
    }
    this.onChunk?.(this.index);
    const u = new SpeechSynthesisUtterance(this.chunks[this.index]);
    const voice = pickVoice(this.voiceName);
    if (voice) u.voice = voice;
    u.rate = this.rate;
    u.volume = this.volume;
    u.onend = () => {
      if (!this.playing) return;
      this.index += 1;
      this.#speakNext();
    };
    u.onerror = (e) => {
      if (e.error !== "interrupted" && e.error !== "canceled") {
        this.index += 1;
        this.#speakNext();
      }
    };
    speechSynthesis.speak(u);
  }
  // Stops for now and remembers the place.
  pause() {
    this.playing = false;
    if (this.usingAudio && this.audio) this.audio.pause();
    else if (canSpeak) speechSynthesis.cancel(); // cancel + resume-from-chunk is more reliable than pause() on iOS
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
      if (!was) this.onChunk?.(this.index);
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
    if (canSpeak) speechSynthesis.cancel();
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
export const LISTEN_LIMITS = { ask: 15e3, hear: 8e3, speech: 15e3, quiet: 20e3, finish: 2500 };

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
export function sayAloud(text, { voiceName = "", rate = 1, pitch = 1, onDone } = {}) {
  if (!canSpeak) {
    onDone?.();
    return;
  }
  voiceReady = true;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(voiceName);
  if (voice) u.voice = voice;
  u.rate = rate;
  u.pitch = pitch;
  u.onend = u.onerror = () => onDone?.();
  speechSynthesis.speak(u);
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

// Stops anything being spoken.
export function stopSaying() {
  if (canSpeak) speechSynthesis.cancel();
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
