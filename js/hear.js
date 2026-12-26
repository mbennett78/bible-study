// One tap to talk: records a short question, notices when the person has finished, and hands
// back the recording. It uses the plain microphone (not Apple's speech listening, which can go
// silent in an app opened from the Home Screen), so it works the same everywhere.
// Nothing is kept: the recording lives in memory until its words come back.
const now = () => performance.now();
export const canRecord = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
export const HEAR_LIMITS = { begin: 12e3, pause: 2500, longest: 45e3, close: 3000 };
const TYPES = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg"];

// recordQuestion({ onListening }) → { done, finish, cancel }
//   done: resolves to { audio } or { error: "denied" | "nomic" | "silent" | "other" | "canceled" }
//   finish(): they tapped to say they're done.
export function recordQuestion({ onListening, limits = {} } = {}) {
  const wait = { ...HEAR_LIMITS, ...limits };
  let stream = null, rec = null, sound = null, tick = 0, guard = 0, over = false, heard = false, meter = false, settle;
  const done = new Promise((r) => { settle = r; });
  const end = (result) => {
    if (over) return;
    over = true;
    clearInterval(tick); clearTimeout(guard);
    try { if (rec?.state !== "inactive") rec?.stop(); } catch { /* already stopped */ }
    stream?.getTracks().forEach((t) => t.stop()); // the microphone light goes off
    sound?.close?.().catch(() => {});
    settle(result);
  };
  // Without a sound meter we can't tell if anything was said, so the words decide.
  const finish = () => {
    if (over) return;
    if (!rec || rec.state === "inactive") { end({ error: "canceled" }); return; }
    if (meter && !heard) { end({ error: "silent" }); return; }
    clearInterval(tick);
    guard = setTimeout(() => end({ error: "other" }), wait.close); // the last piece never came
    try { rec.stop(); } catch { end({ error: "other" }); }
  };
  // Made during the tap, or Apple keeps it asleep.
  try { sound = new (window.AudioContext || window.webkitAudioContext)(); sound.resume?.().catch(() => {}); } catch { sound = null; }
  (async () => {
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch (e) {
      end({ error: /NotAllowed|Security/.test(e?.name) ? "denied" : /NotFound|Overconstrained/.test(e?.name) ? "nomic" : "other" }); return;
    }
    if (over) { stream.getTracks().forEach((t) => t.stop()); return; }
    try {
      const mimeType = TYPES.find((t) => MediaRecorder.isTypeSupported(t)), parts = [];
      rec = new MediaRecorder(stream, { ...(mimeType ? { mimeType } : {}), audioBitsPerSecond: 48000 });
      rec.ondataavailable = (e) => { if (e.data?.size) parts.push(e.data); };
      rec.onerror = () => end({ error: "other" });
      rec.onstop = () => { const audio = new Blob(parts, { type: (rec.mimeType || mimeType || "audio/mp4").split(";")[0] }); end(audio.size ? { audio } : { error: "other" }); };
      rec.start(1000);
    } catch { end({ error: "other" }); return; }
    onListening?.();
    let hearing = null;
    try { const a = sound.createAnalyser(); a.fftSize = 1024; sound.createMediaStreamSource(stream).connect(a); hearing = a; } catch { /* no meter: they tap when done */ }
    const data = new Float32Array(1024), started = now();
    let floor = 0.01, lastLoud = 0, loudFor = 0;
    tick = setInterval(() => {
      const t = now();
      if (hearing && sound.state === "running") {
        meter = true;
        hearing.getFloatTimeDomainData(data);
        const level = Math.sqrt(data.reduce((s, x) => s + x * x, 0) / data.length);
        const loud = level > Math.max(0.012, floor * 2.5);
        if (!loud) floor = floor * 0.95 + level * 0.05; // how noisy the room is
        loudFor = loud ? loudFor + 1 : 0;
        if (loudFor >= 2) { heard = true; lastLoud = t; }
        if (heard && t - lastLoud > wait.pause) { finish(); return; }
        if (!heard && t - started > wait.begin) { end({ error: "silent" }); return; }
      }
      if (t - started > wait.longest) finish();
    }, 100);
  })();
  return { done, finish, cancel: () => end({ error: "canceled" }) };
}
