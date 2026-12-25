// Past papers: the official places to download them, a timed sitting, and the marks you got, kept on this device. Gradify does
// not copy the boards' papers (they are theirs); it links to each board's own page and keeps your results so you can see them
// move. Pure functions, tested in Node (tests/papers.test.mjs).
export const BOARDS = [
  { id: "aqa", name: "AQA", url: "https://www.aqa.org.uk/find-past-papers-and-mark-schemes" },
  { id: "edexcel", name: "Edexcel (Pearson)", url: "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html" },
  { id: "ocr", name: "OCR", url: "https://www.ocr.org.uk/qualifications/past-paper-finder/" },
  { id: "eduqas", name: "Eduqas and WJEC", url: "https://www.eduqas.co.uk/" },
];
export const LENGTHS = [30, 45, 60, 90, 120];

/** a result with a percentage, or null when the marks make no sense */
export function cleanResult(raw = {}, now = Date.now()) {
  const subject = String(raw.subject ?? "").trim().slice(0, 60), got = Number(raw.got), total = Number(raw.total);
  if (!subject || !Number.isFinite(got) || !Number.isFinite(total) || total <= 0 || got < 0 || got > total) return null;
  const minutes = Number.isFinite(Number(raw.minutes)) && Number(raw.minutes) >= 0 ? Math.round(Number(raw.minutes)) : null;
  return { subject, name: String(raw.name ?? "").trim().slice(0, 80), got, total, pct: Math.round((got / total) * 100), minutes, at: Number(raw.at) || now };
}
export const addResult = (list, raw, now = Date.now()) => { const r = cleanResult(raw, now); return r ? [...list, r].slice(-300) : list; };

/** per subject: how many papers, the latest percentage, your best, the average and whether the last one was up or down */
export function summary(list) {
  const by = new Map();
  for (const r of [...list].sort((a, b) => a.at - b.at)) by.set(r.subject, [...(by.get(r.subject) ?? []), r]);
  return [...by].map(([subject, rs]) => {
    const last = rs.at(-1), prev = rs.at(-2);
    return { subject, count: rs.length, last: last.pct, best: Math.max(...rs.map((r) => r.pct)), avg: Math.round(rs.reduce((a, r) => a + r.pct, 0) / rs.length), trend: prev ? (last.pct > prev.pct ? "up" : last.pct < prev.pct ? "down" : "same") : null, results: rs };
  }).sort((a, b) => b.results.at(-1).at - a.results.at(-1).at);
}
/** mm:ss, or h:mm:ss over an hour */
export const clock = (secs) => { const s = Math.max(0, Math.round(secs)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60, p = (n) => String(n).padStart(2, "0"); return h ? `${h}:${p(m)}:${p(r)}` : `${p(m)}:${p(r)}`; };
