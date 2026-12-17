// Google Docs, Slides and Sheets by link (supabase/functions/drive-import). Only documents the owner has shared with
// "anyone with the link" can be read: Gradify never asks for a Google sign-in and never sees anyone's Drive.
// Plain JavaScript so Node tests it (tests/sources.test.mjs). Only docs.google.com export URLs for a validated id are
// ever fetched, so the function can't be pointed at anything else.
const KINDS = { document: "txt", presentation: "txt", spreadsheets: "csv" };
export const MAX_CHARS = 200_000;

/** { kind, id, gid? } for a Google Docs, Slides or Sheets link, else null */
export function driveRef(url) {
  let u; try { u = new URL(String(url || "").trim().startsWith("http") ? String(url).trim() : `https://${String(url || "").trim()}`); } catch { return null; }
  if (u.protocol !== "https:" || (u.hostname !== "docs.google.com" && u.hostname !== "drive.google.com")) return null;
  const m = u.pathname.match(/^\/(document|presentation|spreadsheets)\/d\/([\w-]{20,120})(?:\/|$)/);
  if (!m) return null;
  const gid = u.hash.match(/gid=(\d+)/)?.[1] || u.searchParams.get("gid") || null;
  return { kind: m[1], id: m[2], gid: m[1] === "spreadsheets" && gid && /^\d{1,12}$/.test(gid) ? gid : null };
}

export function exportUrl(ref) {
  const fmt = KINDS[ref.kind];
  return `https://docs.google.com/${ref.kind}/d/${ref.id}/export?format=${fmt}${ref.gid ? `&gid=${ref.gid}` : ""}`;
}

/** a spreadsheet's CSV as notes: one line per row, cells joined with " - " (question - answer reads well as cards) */
export function csvNotes(csv) {
  const rows = []; let row = [], cell = "", q = false;
  const s = String(csv || "");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && s[i + 1] === "\n") i++; row.push(cell); cell = ""; rows.push(row); row = []; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.map((r) => r.map((x) => x.trim()).filter(Boolean).join(" - ")).filter(Boolean).join("\n");
}

/** the title from the export's Content-Disposition, when there is one */
export function titleFrom(header, fallback) {
  const h = String(header || ""), m = h.match(/filename\*=UTF-8''([^;]+)/i) || h.match(/filename="([^"]+)"/i);
  let t = ""; try { t = m ? decodeURIComponent(m[1]) : ""; } catch { t = m ? m[1] : ""; }
  return t.replace(/\.(txt|csv)$/i, "").trim().slice(0, 120) || fallback;
}
