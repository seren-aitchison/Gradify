// "Class list to nicknames" (getgradify.com/tools/class-list-nicknames/, page written by scripts/seo/tools2.mjs): paste a
// class list exported from a school's MIS (SIMS, Arbor, ClassCharts, Google Classroom…) and get a list of nicknames to
// give out as join names, so no full name or email is typed into Gradify. Gradify classes need only a nickname.
//
// Unlike the other tools this one keeps nothing on the device, not even between visits: the pupil names are not saved.
//   parseNames(text)        { names: [{ first, last }…], skipped }  from one name per line, "Last, First", or a CSV with name columns
//   makeNicknames(names, o) [{ first, last, nick }…] first name + last initial, extended until each nickname is unique
//   toCsv(rows)             "Name,Nickname" text for the download
import { esc } from "./study-tools.js";

export const LIMITS = { names: 500, part: 40 };
const clean = (s) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, LIMITS.part);
function cells(line) {
  const out = []; let cur = "", q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') { if (q && line[i + 1] === '"') { cur += '"'; i++; } else q = !q; }
    else if ((c === "," || c === "\t") && !q) { out.push(cur); cur = ""; }
    else cur += c;
  }
  out.push(cur); return out.map((x) => x.trim());
}
const norm = (s) => s.toLowerCase().replace(/[^a-z]/g, "");

/** names from pasted text. Accepts "First Last", "Last, First" (quoted in a CSV), or a CSV with a header naming first and last name columns. */
export function parseNames(text) {
  const lines = String(text ?? "").split(/\r?\n/).filter((l) => l.trim()); const names = []; let skipped = 0;
  let fi = -1, li = -1, start = 0;
  if (lines.length) {
    const h = cells(lines[0]).map(norm);
    const f = h.findIndex((x) => ["firstname", "forename", "givenname", "legalforename", "preferredforename", "first"].includes(x));
    const l = h.findIndex((x) => ["lastname", "surname", "familyname", "legalsurname", "preferredsurname", "last"].includes(x));
    if (f >= 0 && l >= 0) { fi = f; li = l; start = 1; }
  }
  for (const raw of lines.slice(start)) {
    if (names.length >= LIMITS.names) { skipped++; continue; }
    let first = "", last = "";
    if (fi >= 0) { const c = cells(raw); first = clean(c[fi]); last = clean(c[li]); }
    else if (/^"[^"]*,[^"]*"$/.test(raw.trim())) { const [a, b] = raw.trim().slice(1, -1).split(","); last = clean(a); first = clean(b); }
    else if (raw.includes(",") && raw.split(",").length === 2) { const [a, b] = raw.split(","); last = clean(a); first = clean(b); }
    else { const w = clean(raw).split(" "); first = w[0]; last = w.slice(1).join(" "); }
    if (!first) { skipped++; continue; }
    names.push({ first, last });
  }
  return { names, skipped };
}

/** first name and last initial; if two collide, one more letter of the surname at a time, then a number. mode "first" gives first names only. */
export function makeNicknames(names, { mode = "initial" } = {}) {
  const used = new Map(), rows = [];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  for (const n of names) {
    const first = cap(n.first.split(" ")[0]), last = n.last.replace(/[^A-Za-z]/g, "");
    let k = mode === "first" || !last ? 0 : 1, nick = "";
    for (;;) {
      nick = k ? `${first} ${cap(last.slice(0, k))}` : first;
      if (!used.has(nick.toLowerCase())) break;
      if (k && k < last.length) k++; else if (!k && last) k = 1; else { let m = 2; while (used.has(`${nick} ${m}`.toLowerCase())) m++; nick = `${nick} ${m}`; break; }
    }
    used.set(nick.toLowerCase(), 1); rows.push({ ...n, nick });
  }
  return rows;
}

const csvCell = (s) => { let t = String(s); if (/^[=+\-@]/.test(t)) t = "'" + t; return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
/** "Name,Nickname" CSV. A cell that starts with = + - @ is prefixed so a spreadsheet won't run it as a formula. */
export function toCsv(rows) { return ["Name,Nickname", ...rows.map((r) => `${csvCell(`${r.first} ${r.last}`.trim())},${csvCell(r.nick)}`)].join("\r\n") + "\r\n"; }

// ---------- the page ----------
export function mount(root) {
  const out = root.querySelector(".result"), ta = root.querySelector("[name=names]"), mode = root.querySelector("[name=mode]"), btn = root.querySelector("[data-roster-download]"), msg = root.querySelector("[data-roster-msg]");
  let rows = [];
  const run = () => {
    const { names, skipped } = parseNames(ta.value); rows = makeNicknames(names, { mode: mode.value });
    if (btn) btn.disabled = !rows.length; if (msg) msg.textContent = "";
    if (!ta.value.trim()) { out.textContent = "Paste your class list above and the nicknames appear here."; return; }
    if (!rows.length) { out.innerHTML = "<p>No names found. Put one pupil on each line, or paste a CSV with First name and Last name columns.</p>"; return; }
    out.innerHTML = `<h3>${rows.length} nickname${rows.length === 1 ? "" : "s"}</h3>
      <table><thead><tr><th scope="col">Name</th><th scope="col">Nickname to join with</th></tr></thead><tbody>${rows.slice(0, 60).map((r) => `<tr><td>${esc(`${r.first} ${r.last}`.trim())}</td><td><b>${esc(r.nick)}</b></td></tr>`).join("")}</tbody></table>
      ${rows.length > 60 ? `<p class="small">Showing the first 60. The download has all ${rows.length}.</p>` : ""}${skipped ? `<p class="small">${skipped} line${skipped === 1 ? "" : "s"} skipped: empty, or past the ${LIMITS.names}-name limit.</p>` : ""}`;
  };
  root.addEventListener("input", run); root.addEventListener("change", run); run();
  btn?.addEventListener("click", () => {
    if (!rows.length) return;
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([toCsv(rows)], { type: "text/csv" })); a.download = "class-nicknames.csv"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    if (msg) msg.textContent = "Downloaded class-nicknames.csv. Keep it with your own records; it links names to nicknames.";
  });
  root.querySelector("[data-clear]")?.addEventListener("click", () => { ta.value = ""; run(); ta.focus(); });
}
