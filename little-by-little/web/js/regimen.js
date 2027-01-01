/* A personal regimen: long checklists in sections, each line with its own rhythm. The app ships with none.
   A list is loaded from a text file or pasted in, and stays on the device. Loaded after life.js. */
"use strict";

const RHYTHMS = [["day", "Every day"], ["alt", "Every other day"], ["week", "Each week"], ["weeks", "Every few weeks"], ["month", "Each month"], ["quarter", "Every 3 months"], ["half", "Every 6 months"], ["year", "Once a year"], ["period", "Around my period"], ["keep", "A rule to keep (no schedule)"]];
/* what a section's lines are when the words don't say */
const SECTION_RHYTHM = [[/period/i, "period"], [/workout|exercise|fitness/i, "alt"], [/accessor|jewel|underwear|bags|perfume|clothes|health|sensory|^nails|hair|work|mindset|stimulant|mannerism/i, "keep"]];

function rhythmOf(text, section) {
  const s = text.toLowerCase(), has = re => re.test(s);
  if (has(/week before/)) return ["period", 1];
  if (has(/^cycle off|if budget|showerhead|duvet|pillowcase|curtains|purifier|noise machine|\blamp\b|calendar|^curate/)) return ["keep", 1];
  if (has(/at (a |the )?dental clean/)) return ["half", 1];
  if (has(/medication/)) return ["day", 1];
  if (has(/every other day|every 2 days/)) return ["alt", 1];
  const w = s.match(/every (\d+)(?:\s*[–-]\s*\d+)? weeks/);
  if (w) return ["weeks", +w[1]];
  if (has(/\/fortnight|fortnightly/)) return ["weeks", 2];
  if (has(/every 3 months|quarterly/)) return ["quarter", 1];
  if (has(/every 6(–12)? months/)) return ["half", 1];
  if (has(/annual|yearly|once a year/)) return ["year", 1];
  if (has(/every month|once a month|1x month|monthly/)) return ["month", 1];
  const n = s.match(/(\d)(?:\s*[–-]\s*\d)?\s*x\s*(?:a |per )?(?:week|month)?/);
  if (has(/weekly|once a week|\dx(?: a)? week|\d[–-]\dx|times a week|\(sunday|sunday /)) return ["week", n && +n[1] < 7 ? +n[1] : 1];
  if (has(/daily|every ?day|a day|per day|each night|every night|every morning|nightly|before bed|\bam\b|\bpm\b|pill|morning and evening/)) return ["day", 1];
  if (has(/in the week before|days \d/)) return ["period", 1];
  const rule = SECTION_RHYTHM.find(r => r[0].test(section));
  return [rule ? rule[1] : "day", 1];
}

/* "### section" then "- [ ] line"; stars mark the tier, "**title:** note" and *(aside)* become the note */
function parseRegimen(text) {
  const sections = [];
  let cur = null;
  for (const raw of text.split(/\r?\n/)) {
    const head = raw.match(/^#{1,6}\s+(.*)/);
    if (head) { cur = { name: head[1].replace(/[*★]/g, "").trim(), items: [] }; sections.push(cur); continue; }
    const row = raw.match(/^\s*[-*•]\s*(?:\[[ xX]?\]\s*)?(.+)/);
    if (!row || /^-{3,}$/.test(raw.trim())) continue;
    let body = row[1].trim();
    if (!cur) { if (!/^\s*[-*•]\s*\[/.test(raw)) continue; cur = { name: "My list", items: [] }; sections.push(cur); }
    const tier = Math.min(4, Math.max(0, ...(body.match(/★+/g) || []).map(x => x.length)));
    let note = "";
    const bold = body.match(/^\*\*\s*(.+?)\*\*\s*(.*)$/);
    if (bold) { body = bold[1]; note = bold[2]; }
    body = body.replace(/\*\(([^)]*)\)\*/g, (_, a) => { note = (note ? note + " " : "") + a; return ""; });
    const clean = x => x.replace(/★+/g, "").replace(/\*/g, "").replace(/\(\s*\)/g, "").replace(/\s+\)/g, ")").replace(/\s+/g, " ").replace(/:\s*$/, "").trim();
    const t = clean(body); if (!t) continue;
    note = clean(note);
    const [every, times] = rhythmOf(`${t} ${note}`, cur.name);
    cur.items.push({ t, n: note, tier, every, times });
  }
  return sections.filter(s => s.items.length);
}

/* loading again adds what is new and keeps the ticks on what is already there */
function loadRegimen(text) {
  const found = parseRegimen(text);
  if (!found.length) return 0;
  let added = 0;
  found.forEach(s => {
    let sec = D().regimen.find(x => x.name.toLowerCase() === s.name.toLowerCase());
    if (!sec) D().regimen.push(sec = { id: uid(), name: s.name, items: [] });
    s.items.forEach(item => {
      if (sec.items.some(x => x.t === item.t && x.n === item.n)) return;
      sec.items.push({ id: uid(), log: [], ...item }); added++;
    });
  });
  return added;
}

/* ---------- when is a line done, and is it wanted today? ---------- */
const periodWindow = () => {
  const c = D().cycle; if (!c.last) return false;
  const day = ((daysBetween(c.last, today()) % c.length) + c.length) % c.length + 1;
  return day <= 5 || day > c.length - 7;
};
/* done enough, counting the ticks from `from` up to `to` */
function coveredBy(x, to) {
  const within = n => x.log.some(d => d <= to && daysBetween(d, today()) < n);
  switch (x.every) {
    case "alt": return within(2);
    case "week": return x.log.filter(d => d >= monday(today()) && d <= to).length >= (x.times || 1);
    case "weeks": return within(7 * (x.times || 3));
    case "month": return x.log.some(d => d <= to && monthKey(d) === monthKey(today()));
    case "quarter": return within(91);
    case "half": return within(182);
    case "year": return x.log.some(d => d <= to && d.slice(0, 4) === today().slice(0, 4));
    default: return x.log.includes(today()) && today() <= to;
  }
}
const ticked = x => x.log.includes(today());
/* wanted today: something with a rhythm that earlier days haven't already covered */
const wanted = x => x.every !== "keep" && (x.every !== "period" || periodWindow()) && (ticked(x) || !coveredBy(x, addDays(today(), -1)));

function regimenScreen() {
  const all = D().regimen;
  if (!all.length) return head("Your whole routine, one list", "My", "regimen") +
    card("solo", "", "", `<div class="empty"><p>Bring in a checklist: headings for the sections, one line for each thing. It stays on this device.</p><div class="chips"><button class="pill dark" data-a="regimen-file">Choose a file</button><button class="pill" data-a="regimen-paste">Paste it</button></div></div>`);
  const view = UI.regView || "today", tier = UI.regTier ?? "all", open = UI.regOpen || (UI.regOpen = {});
  const keep = x => (view !== "today" || wanted(x)) && (view !== "rules" || x.every === "keep") && (tier === "all" || x.tier === tier);
  const due = all.flatMap(s => s.items).filter(wanted), done = due.filter(ticked).length, p = due.length ? Math.round(done / due.length * 100) : 0;
  const sections = all.map(s => {
    const xs = s.items.filter(keep); if (!xs.length) return "";
    const n = xs.filter(ticked).length, on = !!open[s.id];
    const rows = on ? `<ul class="todo-list">${xs.map(x => `<li class="todo reg ${ticked(x) ? "done" : ""}"><button class="tick" style="--c:#d5537f" data-a="reg-tick" data-id="${x.id}" aria-pressed="${ticked(x)}" aria-label="${esc(x.t)}">${ticked(x) ? icon("check") : ""}</button><button class="label" data-a="reg-edit" data-id="${x.id}"><span>${x.tier ? `<i class="tier">${"★".repeat(x.tier)}</i> ` : ""}${esc(x.t)}</span>${x.n ? `<small>${esc(x.n)}</small>` : ""}</button>${view !== "today" && x.every !== "day" ? `<small class="often">${x.every === "week" ? `${x.times || 1}× week` : x.every === "keep" ? "rule" : RHYTHMS.find(r => r[0] === x.every)[1]}</small>` : ""}</li>`).join("")}</ul>` : "";
    return `<section class="card reg-sec"><button class="card-h reg-h" data-a="reg-open" data-id="${s.id}" aria-expanded="${on}"><h2>${ring(pct(n, xs.length), "", "dot-ring", "#9b86d6", "#ee6f9c")}${esc(s.name)}</h2><span>${n} of ${xs.length} ${on ? "▾" : "▸"}</span></button>${rows}</section>`;
  }).join("");
  return head("Little by little, not all at once", "My", "regimen", chipRow([["today", "Today"], ["all", "Everything"], ["rules", "Rules"]], view, "reg-view")) +
    chipRow([["all", "Every tier"], ["0", "Original"], ["1", "★"], ["2", "★★"], ["3", "★★★"], ["4", "★★★★"]], String(tier), "reg-tier") +
    card("reg-top", "Today", `${done} of ${due.length}`, `<p class="giant glow-text">${p}%</p>${bar(p, "#e0709a", "#9b86d6")}<div class="chips"><button class="link" data-a="regimen-file">Add from a file</button><button class="link" data-a="regimen-paste">Paste more</button></div>`) +
    (sections || card("solo", "", "", empty("Nothing waiting here. Lovely.")));
}
SCREENS.regimen = regimenScreen;

const regItem = id => { for (const s of D().regimen) { const x = s.items.find(i => i.id === id); if (x) return [x, s]; } return []; };
Object.assign(LIFE_ACTIONS, {
  "reg-view": el => { UI.regView = el.dataset.id; render(false); },
  "reg-tier": el => { UI.regTier = el.dataset.id === "all" ? "all" : +el.dataset.id; render(false); },
  "reg-open": el => { const o = UI.regOpen || (UI.regOpen = {}); o[el.dataset.id] = !o[el.dataset.id]; render(false); },
  "reg-tick": el => {
    const [x, s] = regItem(el.dataset.id), t = today(), ref = s.id + t;
    if (ticked(x)) x.log = x.log.filter(d => d !== t); else { x.log = [...x.log.slice(-59), t]; buzz("success"); }
    /* a whole section finished for the day is one little goal, not dozens */
    const rest = s.items.filter(wanted);
    unlog(ref); if (rest.length && rest.every(ticked)) { logGoal(`${s.name}, all done`, guessCat(s.name), ref); toast(`${s.name}: all done.`); }
    commit();
  },
  "reg-edit": el => {
    const [x, s] = regItem(el.dataset.id);
    form("Edit", [["t", "What", "text", x.t], ["n", "Note", "area", x.n], ["every", "How often", "select", x.every, RHYTHMS], ["times", "Times a week, or weeks apart", "number", x.times || 1]],
      v => { if (v.t) Object.assign(x, { t: v.t, n: v.n, every: v.every, times: clamp(+v.times || 1, 1, 26) }); },
      () => { remove(s.items, x); if (!s.items.length) remove(D().regimen, s); });
  },
  "regimen-file": () => $("#listfile").click(),
  "regimen-paste": () => openSheet("Paste your list", `<form data-f="regimen"><label>Headings start with ###, lines with - [ ]<textarea name="t" rows="10"></textarea></label><div class="actions"><button class="pill dark">Add it</button></div></form>`)
});
function addedRegimen(n) { toast(n ? `${n} added to your regimen.` : "Nothing new found in that."); }
LIFE_FORMS.regimen = v => { closeSheet(); addedRegimen(loadRegimen(v.t)); };
