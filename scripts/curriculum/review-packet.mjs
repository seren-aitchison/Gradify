// A review packet for one framework's strong matcher proposals: one row per statement with the section it sits in, the
// proposed lesson, the matcher's evidence, and automatic flags. Read-only: it promotes nothing. An optional verdicts file
// (docs/spec-review/<framework>-verdicts.json) adds a reviewer's hand-checked sample and measures the flags against it.
//   node scripts/curriculum/review-packet.mjs <framework> [--verdicts file.json] [--queue file.json] [--out file.md]
// The statement text is the awarding body's and is local only, so the packet shows the section titles, never the text.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { loadIndex } from "./engine.mjs";
import { loadStore } from "../content/mapstore.mjs";

const root = new URL("../../", import.meta.url);
// words the matcher can match on in almost any physics lesson: a candidate matched only on these says little
export const GENERIC = new Set(["system", "energy", "object", "force", "forc", "motion", "circuit", "diagram", "wave", "wav", "field", "group", "model", "transfer", "property", "constant", "work", "speed", "radiation", "heat", "temperature", "pressure", "resistance", "current", "charge", "potential", "difference", "mas", "law"]);

const stems = (t) => new Set((t.toLowerCase().match(/[a-z]{4,}/g) || []).map((w) => w.slice(0, 5)));
/** how many word stems a lesson title shares with the statement's section titles */
export const titleOverlap = (lessonTitle, section) => { const b = stems(section.join(" ")); return [...stems(lessonTitle)].filter((x) => b.has(x)).length; };

export function flagsOf(c, nMatched = c.matched.length, lessonUses = 1) {
  const f = [];
  const specific = c.matched.filter((m) => !GENERIC.has(m));
  if (specific.length < 2) f.push("generic-terms");
  if (c.share < 0.45) f.push("low-share");
  if (lessonUses >= 5) f.push("lesson-reused");
  if (c.coverage !== "full") f.push("partial-only");
  return f;
}

/** a lesson's level from its notes ("LV: Year 1 · Foundation"), or null. Year 1 to 3 is university study, not GCSE. */
const notes = {};
export function levelOf(slug, lessonId, lessonTitle) {
  const unit = lessonId.split("-")[0], f = new URL(`kit/courses/${slug}/notes/${unit}.js`, root);
  try { notes[f] ||= readFileSync(f, "utf8").split(/\n## /).slice(1); } catch { return null; }
  const b = notes[f].find((x) => x.split("\n")[0].trim() === lessonTitle);
  return b?.match(/^LV: (.*)$/m)?.[1] || null;
}

export async function packetFor(fw, { verdicts = null, courseSlug = null } = {}) {
  const index = loadIndex(fw), store = loadStore(fw), sec = Object.fromEntries(index.sections.map((s) => [s.ref, s.title]));
  const st = Object.fromEntries(index.statements.map((s) => [s.ref, s]));
  const slug = courseSlug || (await import(new URL("kit/curriculum/catalogue.js", root))).SPEC_ROWS.find((r) => r[0].startsWith(fw))?.[7] || (await import(new URL("kit/specs/index.js", root))).SPECS.find((v) => v.framework === fw)?.course;
  const course = (await import(new URL(`kit/courses/${slug}/course.js`, root))).default;
  const title = Object.fromEntries(course.units.flatMap((u) => u.lessons.map((l) => [l.id, l.title])));
  const rows = [], uses = {};
  for (const [ref, l] of Object.entries(store.links || {})) {
    if (l.status === "ai-confirmed" || l.status === "verified") continue;
    const cs = l.candidates?.length ? l.candidates : l.lessons || [], strong = cs.filter((c) => c.confidence === "strong");
    if (!strong.length) continue;
    rows.push({ ref, strong, section: (st[ref]?.topic || []).slice(-2).map((r) => (sec[r] || r).replace(/\s+/g, " ").trim()) });
    for (const c of strong) uses[c.id] = (uses[c.id] || 0) + 1;
  }
  for (const r of rows) { const c = r.strong[0]; r.lesson = c.id; r.lessonTitle = title[c.id] || "?"; r.level = levelOf(slug, c.id, r.lessonTitle); r.flags = flagsOf(c, c.matched.length, uses[c.id]); r.overlap = titleOverlap(r.lessonTitle, r.section); if (r.overlap === 0) r.flags.push("no-title-overlap"); else if (r.overlap >= 2) r.flags.push("title-overlap"); r.c = c; r.verdict = verdicts?.verdicts?.[r.ref] || null; }
  return { fw, rows, uses, title, slug };
}

export function markdown({ fw, rows, uses }, verdicts, queue = null) {
  const o = [`# Review packet: ${fw}`, "", `${rows.length} statements have a strong matcher proposal (${rows.reduce((a, r) => a + r.strong.length, 0)} strong candidates). Nothing here is a link, and nothing was promoted. The statement text is not in this checkout, so the packet shows each statement's reference and section titles.`, ""];
  const judged = rows.filter((r) => r.verdict), n = (v) => judged.filter((r) => r.verdict[0] === v).length;
  if (judged.length) {
    o.push(`## Hand-checked sample (${judged.length} proposals)`, "", `${verdicts.reviewedBy}, ${verdicts.reviewedOn}.`, "", `RIGHT ${n("RIGHT")}, WEAK ${n("WEAK")}, WRONG ${n("WRONG")}: ${(100 * n("RIGHT") / judged.length).toFixed(0)}% of the sample is a right match, and every one is a partial match at best.`, "");
    for (const f of ["generic-terms", "low-share", "lesson-reused", "no-title-overlap", "title-overlap"]) { const fl = judged.filter((r) => r.flags.includes(f)), bad = fl.filter((r) => r.verdict[0] !== "RIGHT").length; o.push(`- Flag \`${f}\`: ${fl.length} of the sample, ${fl.length - bad} right and ${bad} not.`); }
    const clean = judged.filter((r) => !r.flags.some((f) => !["partial-only", "title-overlap"].includes(f))); o.push("", "The sample is not random: it was picked from a skim of the whole list to show both good and bad matches, so its right-match share is not a precision estimate for all proposals. Use the flags as a triage order, not as a verdict.", "");
    o.push(`- No warning flag (only partial-only or title-overlap): ${clean.length} of the sample, ${clean.filter((r) => r.verdict[0] === "RIGHT").length} right.`, "");
    o.push("| Statement | Section | Proposed lesson | Verdict | Why |", "|---|---|---|---|---|", ...judged.map((r) => `| ${r.ref} | ${r.section.join(" > ")} | ${r.lesson} ${r.lessonTitle} | ${r.verdict[0]} | ${r.verdict[1]} |`), "");
  }
  if (queue) {
    const q = Object.entries(queue.queue), tc = (t) => q.filter(([, v]) => v.tag === t).length;
    o.push("## Review queue: the proposals that meet the triage filter", "", queue.note, "", `${queue.reviewedBy}, ${queue.reviewedOn}.`, "", Object.keys(queue.tags).map((t) => `${t} ${tc(t)}`).join(", ") + ".", "", ...Object.entries(queue.tags).map(([k, v]) => `- \`${k}\`: ${v}`), "", "| Statement | Proposed lesson | Level | Tag | Why | Better lesson | Hub |", "|---|---|---|---|---|---|---|", ...q.map(([ref, v]) => { const r = rows.find((x) => x.ref === ref); return `| ${ref} | ${v.lesson} ${r?.lessonTitle || ""} | ${r?.level || "?"} | ${v.tag} | ${v.why} | ${v.alternative || ""} | ${v.hub || ""} |`; }), "");
  }
  o.push("## All proposals", "", "| Statement | Section | Proposed lesson | Level | Matched on | Share | Flags |", "|---|---|---|---|---|---|---|", ...rows.map((r) => `| ${r.ref} | ${r.section.join(" > ")} | ${r.lesson} ${r.lessonTitle} | ${r.level || "?"} | ${r.c.matched.join(", ")} | ${r.c.share} | ${r.flags.join(", ")} |`));
  return o.join("\n") + "\n";
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a.splice(i, 2)[1] : null; };
  const vf = arg("--verdicts"), qf = arg("--queue"), out = arg("--out") || `docs/spec-review/${a[0]}-packet.md`;
  if (!a[0]) { console.log("usage: node scripts/curriculum/review-packet.mjs <framework> [--verdicts file.json] [--out file.md]"); process.exit(1); }
  const verdicts = vf && existsSync(new URL(vf, root)) ? JSON.parse(readFileSync(new URL(vf, root), "utf8")) : null;
  const queue = qf && existsSync(new URL(qf, root)) ? JSON.parse(readFileSync(new URL(qf, root), "utf8")) : null;
  const p = await packetFor(a[0], { verdicts });
  writeFileSync(new URL(out, root), markdown(p, verdicts, queue));
  console.log(`${p.rows.length} statements → ${out}`);
}
