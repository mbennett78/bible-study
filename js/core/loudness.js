// Makes a recording quieter or louder. iPhones and iPads ignore the volume a web page asks for, so the
// sound itself is changed: the file is opened, every sample is turned down or up, and the result is
// played as a new sound file.

const RATE = 44100; // samples a second, a rate every browser can open
const KEEP = 3; // recordings kept open: this page, the next, and the one before
const opened = new Map(); // address -> its samples

// The samples of a recording, from its address.
function samplesOf(url) {
  if (!opened.has(url)) {
    const loading = fetch(url)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error("missing"))))
      .then((file) => new OfflineAudioContext(1, 1, RATE).decodeAudioData(file))
      .then((sound) => sound.getChannelData(0));
    loading.catch(() => opened.delete(url)); // so it can be tried again
    opened.set(url, loading);
    if (opened.size > KEEP) opened.delete(opened.keys().next().value);
  }
  return opened.get(url);
}

// Turns one sample up or down. The loudest peaks bend instead of crackling.
export function scaled(sample, gain) {
  const x = sample * gain;
  const size = Math.abs(x);
  return size <= 0.7 ? x : Math.sign(x) * (0.7 + 0.3 * Math.tanh((size - 0.7) / 0.3));
}

// Writes samples as a sound file (WAV, one channel, 16 bits each).
export function wavFile(samples, gain = 1, rate = RATE) {
  const wav = new DataView(new ArrayBuffer(44 + samples.length * 2));
  const word = (at, text) => [...text].forEach((c, i) => wav.setUint8(at + i, c.charCodeAt(0)));
  word(0, "RIFF");
  wav.setUint32(4, 36 + samples.length * 2, true);
  word(8, "WAVEfmt ");
  wav.setUint32(16, 16, true);
  wav.setUint16(20, 1, true); // plain samples
  wav.setUint16(22, 1, true); // one channel
  wav.setUint32(24, rate, true);
  wav.setUint32(28, rate * 2, true);
  wav.setUint16(32, 2, true);
  wav.setUint16(34, 16, true);
  word(36, "data");
  wav.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++)
    wav.setInt16(44 + i * 2, Math.round(scaled(samples[i], gain) * 32767), true);
  return wav.buffer;
}

// The address of a copy of the recording at this loudness. Let go of it with URL.revokeObjectURL.
export async function atLoudness(url, gain) {
  const samples = await samplesOf(url);
  return URL.createObjectURL(new Blob([wavFile(samples, gain)], { type: "audio/wav" }));
}
