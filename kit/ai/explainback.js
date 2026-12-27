// Explain it back, the client side: asking the explain-back function, getting speech into text, and saving the cards the
// learner chooses. Nothing here writes what a learner knows: saved cards are ordinary new cards, and the learner's
// mastery moves only when they answer them (docs/architecture/LEARNER-INTELLIGENCE.md).
//
// Speech goes to text in this order, so the cost stays predictable:
//   1. the browser's own speech recognition, when it has it (kit/ai/voice.js LectureRecorder). No Gradify audio bill.
//      (Some browsers run it through their maker's service. The page says so.)
//   2. otherwise a short recording, turned into text by the EXISTING `transcribe` function, with its own plan, consent,
//      daily and monthly caps (kit/notes/audio.js). At most 3 minutes, which is two pieces.
//   3. or the learner types it. Always available.
// Only text ever reaches explain-back.
import { callFunction } from "../data/functions.js";

export const MAX_SPEECH_SECONDS = 180;
const KEY = "gradify.explain.ref";

export const MSG = {
  off: "Explain it back isn't switched on yet. You can still say it out loud to yourself, then check the lesson.",
  missing: "Explain it back isn't available yet. Everything else on Gradify works as normal.",
  plan: "Explain it back is part of Gradify Ultra.",
  short: "Say a bit more first. A few sentences is enough.",
  long: "That's longer than three minutes. Explain one idea at a time.",
  mic: "Allow the microphone to explain out loud, or type your explanation instead.",
};

/** What went wrong, as { kind, message }: off | missing | signin | plan | error. */
export function failure(err) {
  const message = err?.message || "Couldn't check that. Please try again.";
  if (err?.signin) return { kind: "signin", message };
  if (err?.reason === "feature_off" || err?.reason === "ai_off") return { kind: "off", message: err.reason === "ai_off" ? message : MSG.off };
  if (err?.status === 404) return { kind: "missing", message: MSG.missing };
  if (err?.reason === "not_in_plan" || err?.reason === "plan_required") return { kind: "plan", message: MSG.plan, upgrade: true };
  return { kind: "error", message, upgrade: Boolean(err?.upgrade) };
}

/** Ask for the comparison. Returns the result; throws an Error with { kind, message, upgrade }. */
export async function explainBack(store, payload, o = {}) {
  try { return (await callFunction(store, "explain-back", payload, { fallback: "Couldn't check that. Please try again.", ...o })).result; }
  catch (err) { throw Object.assign(new Error(failure(err).message), failure(err), { cause: err }); }
}

/** A lesson page hands its recap to the app through the tab, once. */
export const stashReference = (ref, s = globalThis.sessionStorage) => { try { s.setItem(KEY, JSON.stringify(ref)); return true; } catch { return false; } };
export function takeReference(s = globalThis.sessionStorage) {
  try { const v = JSON.parse(s.getItem(KEY) || "null"); return v && typeof v === "object" ? v : null; } catch { return null; }
}
export const clearReference = (s = globalThis.sessionStorage) => { try { s.removeItem(KEY); } catch { /* blocked */ } };

/** Record with the microphone when the browser has no speech recognition. stop() → a Blob of the recording. */
export async function startRecording(nav = globalThis.navigator, MR = globalThis.MediaRecorder) {
  if (!nav?.mediaDevices?.getUserMedia || !MR) throw new Error(MSG.mic);
  let stream; try { stream = await nav.mediaDevices.getUserMedia({ audio: true }); } catch { throw new Error(MSG.mic); }
  const rec = new MR(stream), chunks = [];
  rec.ondataavailable = (e) => { if (e.data?.size) chunks.push(e.data); };
  const done = new Promise((res) => { rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); res(new Blob(chunks, { type: rec.mimeType || "audio/webm" })); }; });
  rec.start();
  return { stop: () => { try { rec.stop(); } catch { /* already stopped */ } return done; } };
}

/** A recording → text, through the existing transcribe function (kit/notes/audio.js). */
export async function recordingToText(store, blob, { AUD, send = callFunction, onProgress = () => {}, signal = null } = {}) {
  AUD ??= await import("../notes/audio.js");
  const file = Object.assign(blob, { name: "your explanation" });
  const { samples, seconds } = await AUD.decode(file);
  if (seconds > MAX_SPEECH_SECONDS) throw new Error(MSG.long);
  return AUD.transcribe(samples, async (wav, secs) => (await send(store, "transcribe", { audio: await AUD.b64(wav), seconds: secs, language: "en" }, { fallback: "Couldn't turn that into text. You can type it instead." })).text || "", onProgress, signal);
}

/** Save the cards the learner ticked as a small deck of their own. They are new cards only: no review, no mastery. */
export async function saveCards(store, topic, cards) {
  if (!cards.length) return 0;
  const doc = await store.addDocument({ title: `Explain it back: ${String(topic).slice(0, 60)}`, site: null, file_name: null, pages: null, text: "" });
  await store.addCards(cards.map((k) => ({ document_id: doc.id, front: k.front, back: k.back, topic: String(topic).slice(0, 80), edited: true })));
  return cards.length;
}
