// "Bring your notes" takes several sources at once: files (PDF, PowerPoint, text, photos of notes), YouTube videos,
// and anything typed. This is the part that needs no screen: what counts as what, the limits, and how the sources
// are joined into one set of notes. Photos and scanned PDFs go to Gradify AI as pictures (supabase/functions/study-pack
// reads up to 5 photos and one PDF); everything else is text.
export const LIMITS = { sources: 12, photos: 5, scannedPdfs: 1, photoMB: 5, fileMB: 20 };

/** "image" | "pdf" | "pptx" | "text" | "other" for a file (by its type, then its name) */
export function kindOf(file) {
  const n = String(file?.name || ""), t = String(file?.type || "");
  if (/^image\/(jpeg|png|webp)$/.test(t) || /\.(jpe?g|png|webp)$/i.test(n)) return "image";
  if (/\.(heic|heif|gif|bmp|tiff?)$/i.test(n) || /^image\//.test(t)) return "other";
  if (t === "application/pdf" || /\.pdf$/i.test(n)) return "pdf";
  if (/\.pptx$/i.test(n) || t.includes("presentationml")) return "pptx";
  if (/\.(txt|md|markdown)$/i.test(n) || t.startsWith("text/")) return "text";
  return "other";
}

/** Whether another source can be added to `have` (the sources so far). Returns "" when it can, else the reason. */
export function whyNot(have, add) {
  if (have.length >= LIMITS.sources) return `You can add up to ${LIMITS.sources} sources at a time. Make a pack from these first, then add the rest.`;
  if (add.kind === "image" && have.filter((s) => s.kind === "image").length >= LIMITS.photos) return `Gradify AI reads up to ${LIMITS.photos} photos at a time.`;
  if (add.scanned && have.some((s) => s.scanned)) return `Gradify AI reads one scanned PDF at a time. "${add.name}" can go in the next pack.`;
  if (have.some((s) => s.key && s.key === add.key)) return `"${add.name}" is already added.`;
  return "";
}

/** the notes as one text: one source alone is left as it is; several each get a heading so cards can say where they came from */
export function combine(sources, typed = "") {
  const parts = sources.filter((s) => s.text && s.text.trim()).map((s) => ({ name: s.name, text: s.text.trim() }));
  const mine = String(typed || "").trim();
  if (mine) parts.push({ name: "My own notes", text: mine });
  if (parts.length <= 1) return parts[0]?.text || "";
  return parts.map((p) => `## Source: ${p.name}\n\n${p.text}`).join("\n\n");
}

/** a YouTube transcript ({ title, segments: [{t, text}] }) as notes text */
export function transcriptText(d) { return (d?.segments || []).map((s) => String(s.text || "").trim()).filter(Boolean).join(" "); }

/** the photos and the scanned PDF to send with the text */
export function attachments(sources) {
  return { images: sources.filter((s) => s.image).map((s) => s.image), pdfBase64: sources.find((s) => s.pdf)?.pdf || null };
}

/** "2 files, 1 photo, 1 video" */
export function summary(sources) {
  const n = (k) => sources.filter((s) => s.kind === k).length, out = [];
  const files = sources.filter((s) => ["pdf", "pptx", "text"].includes(s.kind)).length;
  if (files) out.push(`${files} file${files === 1 ? "" : "s"}`);
  if (n("image")) out.push(`${n("image")} photo${n("image") === 1 ? "" : "s"}`);
  if (n("video")) out.push(`${n("video")} video${n("video") === 1 ? "" : "s"}`);
  if (n("audio")) out.push(`${n("audio")} recording${n("audio") === 1 ? "" : "s"}`);
  return out.join(", ");
}

/** a photo shrunk to fit (longest side 1600 px, JPEG) so a phone camera's 12 MB picture is sent as about 300 KB; browser only */
export async function fitImage(file, { max = 1600, quality = 0.85 } = {}) {
  const bmp = await createImageBitmap(file), k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas"); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
  cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
  const url = cv.toDataURL("image/jpeg", quality);
  return { type: "image/jpeg", data: url.slice(url.indexOf(",") + 1), url };
}

/** whether a link is a Google Docs, Slides or Sheets one (the server checks it properly) */
export const isGoogleLink = (url) => /^(https?:\/\/)?(docs|drive)\.google\.com\/(document|presentation|spreadsheets)\/d\//i.test(String(url || "").trim());

/** Does pasted text look like flashcards (a list of "term, tab, definition" or "term - definition" lines) rather than notes?
 *  True for at least four lines of which most split into two parts the same way, each part short. */
export function looksLikeCards(text) {
  const lines = String(text ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 4) return false;
  for (const sep of [/\t/, /\s[-–—]\s/, /;/]) {
    const ok = lines.filter((l) => { const p = l.split(sep); return p.length === 2 && p[0].trim() && p[1].trim() && p[0].length <= 80 && p[1].length <= 400; }).length;
    if (ok / lines.length >= 0.8) return true;
  }
  return false;
}
