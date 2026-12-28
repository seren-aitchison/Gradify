// Gradify Learn, "Follow revision": a parent enters the code their child made in the app (#/share-progress) and sees a
// summary of study activity. No account. Separate from a class: it works for a child revising on their own.
import * as U from "./common.js";

const { esc, btn, ok, empty, wire } = U;
const KEY = "gradify.learn.revision";

/** study days in a row, counting back from today (or yesterday, if today has nothing yet) */
export function streakOf(days, today) {
  const have = new Set(days.map((d) => d.day)), at = new Date(`${today}T12:00:00Z`);
  if (!have.has(today)) at.setUTCDate(at.getUTCDate() - 1);
  let n = 0;
  while (have.has(at.toISOString().slice(0, 10))) { n++; at.setUTCDate(at.getUTCDate() - 1); }
  return n;
}

export async function revision(root, _rest, alive) {
  const token = U.stored(KEY, "");
  const ask = (note = "") => {
    root.innerHTML = `<section class="ln-card"><h1>Follow your child's revision</h1>${note ? `<p class="ln-note">${esc(note)}</p>` : ""}<p>Ask your child to open <b>Share with a parent</b> in Gradify and give you the code.</p>
      <form data-form="join" class="ln-row"><input name="code" maxlength="10" required placeholder="10-letter code" aria-label="Code" autocapitalize="characters"><button class="btn btn-primary">Follow</button></form></section>`;
    wire(root, { forms: { join: async (f) => { const r = await U.anon("progress_view", { p_token: "", p_code: f.code }); if (ok(r)) { U.store_(KEY, r.token); revision(root, [], alive); } } } });
  };
  if (!token) return ask();
  const r = await U.anon("progress_view", { p_token: token });
  if (!alive()) return;
  if (!r?.ok) { if (r?.reason === "missing") U.store_(KEY, ""); return ask(r?.reason === "missing" ? "Sharing has stopped." : U.why(r)); }
  const today = U.today(), last = [...Array(14)].map((_, i) => new Date(Date.parse(`${today}T12:00:00Z`) - (13 - i) * 864e5).toISOString().slice(0, 10));
  const by = new Map(r.days.map((d) => [d.day, d])), max = Math.max(1, ...last.map((d) => by.get(d)?.actions || 0));
  const week = last.slice(7).filter((d) => by.has(d)).length, left = r.exam_date ? Math.ceil((Date.parse(r.exam_date) - Date.parse(today)) / 864e5) : null;
  root.innerHTML = `<h1>${esc(r.name)}</h1>
    <section class="ln-card"><p><b>${streakOf(r.days, today)}</b> days in a row · studied <b>${week}</b> of the last 7 days${left >= 0 && left !== null ? ` · exam in <b>${left}</b> days` : ""}</p>
      <div class="ln-bars">${last.map((d) => `<div title="${d}: ${by.get(d)?.actions || 0} study actions"><i style="height:${((by.get(d)?.actions || 0) / max) * 100}px;background:#16a34a"></i><span>${d.slice(8)}</span></div>`).join("")}</div></section>
    <section class="ln-card"><h2>Last 30 days, by subject</h2>${r.sites.length ? `<ul class="ln-list">${r.sites.map((s) => `<li><span>${esc(s.site)}</span><b>${s.actions}</b></li>`).join("")}</ul>` : empty("Nothing yet.")}</section>
    <p>${btn("Stop following on this device", "out")}</p>`;
  wire(root, { acts: { out: () => { U.store_(KEY, ""); revision(root, [], alive); } } });
}
