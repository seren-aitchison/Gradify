// Recordings as sources for "Bring your notes": an audio or video file is decoded on this device, cut into pieces of at
// most 2 minutes (16 kHz mono WAV), and each piece is sent to the transcribe function (supabase/functions/transcribe).
// Only the sound is sent, and only for the length of the request. The pure parts (WAV encoding, cutting) are tested in
// tests/audio.test.mjs; decoding needs a browser.
export const PIECE_SECS = 120, RATE = 16000, MAX_MINUTES = 30;
export const isRecording = (file) => /^(audio|video)\//.test(file?.type || "") || /\.(mp3|m4a|wav|ogg|oga|opus|flac|aac|webm|mp4|mov|m4v)$/i.test(file?.name || "");

/** 16-bit PCM WAV bytes for mono samples (floats -1..1) at `rate` */
export function wavBytes(samples, rate = RATE) {
  const n = samples.length, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) { const s = Math.max(-1, Math.min(1, samples[i])); v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
  return new Uint8Array(buf);
}
/** [start, end) sample ranges for pieces of at most `secs` seconds */
export function pieces(total, rate = RATE, secs = PIECE_SECS) { const size = rate * secs, out = []; for (let s = 0; s < total; s += size) out.push([s, Math.min(total, s + size)]); return out; }
/** average the channels of decoded audio down to mono, and resample (linear) to `rate` */
export function toMono(channels, from, rate = RATE) {
  const len = channels[0].length, mono = new Float32Array(len);
  for (const ch of channels) for (let i = 0; i < len; i++) mono[i] += ch[i] / channels.length;
  if (from === rate) return mono;
  const k = from / rate, out = new Float32Array(Math.floor(len / k));
  for (let i = 0; i < out.length; i++) { const x = i * k, a = Math.floor(x), b = Math.min(len - 1, a + 1), f = x - a; out[i] = mono[a] * (1 - f) + mono[b] * f; }
  return out;
}
/** Decode a file in the browser → { samples, seconds }; throws a plain message when it can't. */
export async function decode(file) {
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext; if (!AC) throw new Error("This browser can't read recordings. Try Chrome, Edge or Safari.");
  const ctx = new AC();
  try {
    const buf = await ctx.decodeAudioData(await file.arrayBuffer()), samples = toMono(Array.from({ length: buf.numberOfChannels }, (_, i) => buf.getChannelData(i)), buf.sampleRate);
    return { samples, seconds: samples.length / RATE };
  } catch { throw new Error(`Couldn't read the sound in ${file.name}. Try an MP3, M4A, WAV or MP4 file.`); }
  finally { ctx.close?.(); }
}
/** Transcribe decoded samples piece by piece. `send(wavBlob, seconds)` → text. `onProgress(done, of)`. */
export async function transcribe(samples, send, onProgress = () => {}, signal = null) {
  const ps = pieces(samples.length), texts = [];
  for (let i = 0; i < ps.length; i++) {
    if (signal?.aborted) throw Object.assign(new Error("Cancelled."), { cancelled: true });
    onProgress(i, ps.length);
    const [a, b] = ps[i], wav = new Blob([wavBytes(samples.subarray(a, b))], { type: "audio/wav" });
    texts.push(await send(wav, Math.max(1, Math.ceil((b - a) / RATE))));
  }
  onProgress(ps.length, ps.length);
  return texts.join(" ").replace(/\s+/g, " ").trim();
}

/** a Blob as base64 (for the JSON the function takes) */
export async function b64(blob) { const buf = new Uint8Array(await blob.arrayBuffer()); let s = ""; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000)); return btoa(s); }
