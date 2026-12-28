// What an upload really is, worked out on the server: nothing the browser says about size or length is trusted.
export const WAV_RATE = 16000;
const text = (b, at, n) => String.fromCharCode(...b.subarray(at, at + n));

/** The length in seconds of a WAV as Gradify's recorder writes it (16 kHz, mono, 16-bit PCM, a 44-byte header:
 *  kit/notes/audio.js), or null for anything else. A lower sample rate would pack hours into a "2 minute" piece. Counted
 *  from the bytes actually sent, not the header's own length field. */
export function wavSeconds(b) {
  if (!b || b.length <= 44 || text(b, 0, 4) !== "RIFF" || text(b, 8, 8) !== "WAVEfmt " || text(b, 36, 4) !== "data") return null;
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  if (v.getUint32(16, true) !== 16 || v.getUint16(20, true) !== 1 || v.getUint16(22, true) !== 1 || v.getUint32(24, true) !== WAV_RATE
    || v.getUint32(28, true) !== WAV_RATE * 2 || v.getUint16(32, true) !== 2 || v.getUint16(34, true) !== 16) return null;
  return Math.max(1, Math.ceil((b.length - 44) / (WAV_RATE * 2)));
}

export const MAX_PDF_PAGES = 100;
/** The pages a PDF (base64) declares. 0 when they're packed where they can't be counted without unpacking it. */
export function pdfPages(base64) {
  try { return (atob(base64).match(/\/Type\s*\/Page(?![a-zA-Z])/g) ?? []).length; } catch { return 0; }
}
/** Input tokens to set aside for attached files before the model reads them: generous, since the real cost replaces it. */
export const attachmentTokens = ({ pdfBase64 = "", images = 0 } = {}) =>
  (pdfBase64 ? Math.max(Math.ceil(pdfBase64.length / 40), pdfPages(pdfBase64) * 3000) : 0) + images * 5000;
