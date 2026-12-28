// Photo marking in the browser (the page is kit/app/photomark-views.js, the function supabase/functions/photo-mark):
// shrinking a photo before it is sent, calling the function, and turning every way it can fail into a plain message.
// Pure helpers are tested in tests/photomark.test.mjs; shrinkPhoto needs a browser.
import { callFunction } from "../data/functions.js";
import { IMAGE_TYPES, LIMITS } from "../learning/photomark.js";

const FUNCTION = "photo-mark";
export const MSG = {
  off: "Photo marking isn't switched on yet. You can still check your answer against the mark scheme yourself, and everything else on Gradify works as normal.",
  missing: "Photo marking isn't available yet. Everything else on Gradify works as normal.",
  unreadable: "That didn't come back in a form we could use. Please try again.",
  badPhoto: "That file isn't a photo we can use. Try a JPEG, PNG or WebP picture.",
};

/** Shrink a photo so it's quick to send: longest side at most `max` pixels, as a JPEG. → { data (base64), type }. Browser only. */
export async function shrinkPhoto(file, { max = 1600, quality = 0.82 } = {}) {
  if (!file || !/^image\//.test(file.type || "")) throw new Error(MSG.badPhoto);
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: "from-image" }); } catch { throw new Error(MSG.badPhoto); }
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height)), w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(bmp, 0, 0, w, h); bmp.close?.();
  const url = cv.toDataURL("image/jpeg", quality), data = url.slice(url.indexOf(",") + 1);
  if (data.length > LIMITS.imageChars) throw new Error("That photo is too large. Try a smaller one.");
  return { data, type: "image/jpeg" };
}

/** What is wrong with a response, in words for the learner. `err` is what callFunction threw. */
export function failure(err) {
  if (err?.reason === "feature_off") return { kind: "off", message: MSG.off };
  // a function that isn't deployed answers 404 (Supabase: "Requested function was not found")
  if (err?.status === 404) return { kind: "missing", message: MSG.missing };
  if (err?.signin) return { kind: "signin", message: err.message };
  if (err?.reason === "ai_off") return { kind: "off", message: MSG.off };
  return { kind: "error", message: err?.message || "Photo marking isn't available right now.", upgrade: Boolean(err?.upgrade), status: err?.status ?? null };
}

/** Send the answer for marking. → { result, usage } or throws a learner-facing { kind, message } (see failure()). */
export async function markPhoto(store, { question, scheme, subject, level, images, answerText, site }, o = {}) {
  try {
    const out = await callFunction(store, FUNCTION, { question, scheme, subject, level, images, answerText, site }, { fallback: "Photo marking isn't available right now.", ...o });
    if (!out?.result || !Array.isArray(out.result.points)) throw Object.assign(new Error(MSG.unreadable), { status: 502 });
    return out;
  } catch (e) { throw Object.assign(new Error(failure(e).message), failure(e), { cause: e }); }
}
export { IMAGE_TYPES, LIMITS };
