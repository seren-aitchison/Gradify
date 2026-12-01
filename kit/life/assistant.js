// Gradify Life: the life assistant, as commands (docs/product/LIFEOS.md, "Life assistant").
//
// interpret(text) turns a line into what to do, on this device, without an AI:
//   "add buy milk tomorrow"            → capture          "log 5km run" / "log 7h sleep" → log a metric
//   "remind me to call mum at 6pm"     → reminder         "plan my week" / "reorganise my week" → plan
//   "schedule 2 hours for my dissertation" → schedule a block "start a focus session" / "focus on X" → focus
//   "create a goal to save £5,000"     → goal             "find my passport" → search
//   "build a shopping list for the week" → shopping from meals   "prepare for tomorrow" → prepare
//   "make a packing list for Sydney"   → checklist        "draft an email to Sue" → a draft only (you send it)
// Questions ("what's due this week?") go to ask() in kit/life/intel.js. Anything consequential is confirmed by the
// screen first; nothing here sends, pays or deletes. Pure (tests/life.test.mjs).
import { parseCapture, parseDuration } from "./capture.js";

export function interpret(raw, { now = new Date() } = {}) {
  const text = String(raw || "").trim(); if (!text) return null;
  const s = text.toLowerCase();
  let m;
  if (/^(plan|reorgani[sz]e|organi[sz]e|replan) (my |the )?(week|day)\b/.test(s)) return { intent: "plan", say: "Planning your week around what's fixed." };
  if ((m = s.match(/^(start|begin)( a)? focus( session)?(?: on (.+))?|^focus on (.+)/))) return { intent: "focus", target: m[4] || m[5] || null, say: "Opening Focus." };
  if ((m = text.match(/^log\s+(.+)/i))) {
    const t = m[1], n = Number((t.match(/(\d+(?:\.\d+)?)/) || [])[1]);
    if (/\bsleep|slept\b/i.test(t)) return { intent: "log", record: { type: "sleep", domain: "health", title: "Sleep", value: n || null, private: true }, say: `Logged ${n}h sleep.` };
    if (/\b(weigh|kg)\b/i.test(t)) return { intent: "log", record: { type: "weight", domain: "health", title: "Weight", value: n || null, private: true }, say: `Logged ${n}kg.` };
    if (/\bsteps?\b/i.test(t)) return { intent: "log", record: { type: "steps", domain: "health", title: "Steps", value: Number(String(t).replace(/,/g, "").match(/(\d+)/)?.[1]) || null, private: true }, say: "Logged your steps." };
    if (/\b(heart ?rate|bpm|pulse)\b/i.test(t)) return { intent: "log", record: { type: "heartrate", domain: "health", title: "Resting heart rate", value: n || null, private: true }, say: `Logged ${n} bpm.` };
    if (/\bwater\b/i.test(t)) return { intent: "log", record: { type: "water", domain: "health", title: "Water", value: n || 1, private: true }, say: `Logged ${n || 1} glass${(n || 1) === 1 ? "" : "es"} of water.` };
    if (/\b(coffee|tea|caffeine|espresso|energy drink)\b/i.test(t)) return { intent: "log", record: { type: "caffeine", domain: "health", title: "Caffeine", value: n || 1, private: true }, say: "Logged." };
    if (/\b(headache|migraine|pain|symptom|sick|nausea|cough)\b/i.test(t)) return { intent: "log", record: { type: "symptom", domain: "health", title: t.replace(/\b\d+\/?5?\b/, "").trim().replace(/^\w/, (c) => c.toUpperCase()), value: n && n <= 5 ? n : 3, private: true }, say: "Logged. If it worries you, call NHS 111." };
    if (/\b(mood|energy)\b/i.test(t)) return { intent: "log", record: { type: "mood", domain: "health", title: "Energy", value: Math.max(1, Math.min(5, n || 3)), private: true }, say: "Logged." };
    if (/£|\bspent|paid\b/i.test(t)) { const p = parseCapture(t, { now }); return { intent: "log", record: { type: "transaction", domain: "finance", title: t.replace(/£\s?[\d.,]+|\bspent|paid\b/gi, "").trim() || "Spending", amount: p?.amount ?? null, private: true }, say: "Logged the spending." }; }
    const mins = parseDuration(t);
    return { intent: "log", record: { type: "workout", domain: "health", title: t.replace(/^(a|an)\s+/i, ""), start: new Date(now).toISOString(), mins: mins || (/(\d+(?:\.\d+)?)\s?km/.test(t) ? Math.round(n * 6) : 30), status: "done", extra: { km: /km/.test(t) ? n : null } }, say: `Logged: ${t}.` };
  }
  if ((m = text.match(/^remind me (?:to )?(.+)/i))) { const p = parseCapture(m[1], { now }); return { intent: "remind", capture: m[1], parsed: p, say: `I'll remind you${p?.anchor ? ` ${new Date(p.anchor).toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" })}` : ""}.` }; }
  if ((m = text.match(/^schedule\s+(.+?)\s+for\s+(?:my\s+|the\s+)?(.+)/i)) && parseDuration(m[1])) return { intent: "schedule", record: { type: "task", title: m[2].replace(/^\w/, (c) => c.toUpperCase()), mins: parseDuration(m[1]), load: "high" }, say: `Finding ${m[1]} for ${m[2]}.` };
  if ((m = text.match(/^(create|set|add|make) (a |an )?goal (to |of )?(.+)/i))) { const p = parseCapture(m[4], { now }); return { intent: "goal", record: { type: "goal", domain: "goals", title: m[4].replace(/^\w/, (c) => c.toUpperCase()), target: p?.amount ?? null, value: p?.amount != null ? 0 : null, due: p?.anchor || null }, say: "Goal created. Add why it matters on its page." }; }
  if ((m = text.match(/^(make|create|start) (a |an )?(packing|check) ?list (for )?(.+)/i))) return { intent: "checklist", record: { type: "task", domain: /pack/i.test(m[3]) ? "travel" : "time", title: `${/pack/i.test(m[3]) ? "Pack for" : "Checklist:"} ${m[5]}`, extra: { checklist: /pack/i.test(m[3]) ? ["Passport and documents", "Chargers", "Medication", "Clothes", "Toiletries", "Travel insurance"].map((x) => ({ text: x, done: false })) : [] } }, say: "Checklist made." };
  if (/^(build|make|create) (a |the |my )?shopping list/.test(s)) return { intent: "shopping", say: "Adding this week's meal ingredients to the shopping list." };
  if ((m = s.match(/^prepare for (.+)/))) return { intent: "prepare", target: m[1], say: "Here's what's coming and what to get ready." };
  if ((m = text.match(/^draft (an? )?(email|message|text) to (.+?)(?: about (.+))?$/i))) return { intent: "draft", to: m[3], about: m[4] || "", consequential: true, say: "Here's a draft. Gradify never sends it: you do." };
  if ((m = s.match(/^(find|where('s| is)|show me) (my )?(.+)/)) && !/\?$/.test(s) && !/\b(due|free|spent|bills?)\b/.test(s)) return { intent: "search", q: m[4], say: `Searching for “${m[4]}”.` };
  if ((m = text.match(/^(add|new|capture|create)\s+(?:a\s+)?(?:task\s+)?(.+)/i))) return { intent: "capture", capture: m[2], say: "Added." };
  return { intent: "ask", q: text };
}

/** a draft message: a mailto: link the learner opens and sends themselves, never sent by Gradify */
export function draftMessage({ to = "", about = "", from = "" } = {}) {
  const subject = about ? about.replace(/^\w/, (c) => c.toUpperCase()) : "Catching up";
  const body = `Hi ${to.split(/\s+/)[0]},\n\n${about ? `About ${about}: ` : ""}\n\n${from ? `${from}` : ""}`;
  return { subject, body, href: `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
}

/** "prepare for tomorrow": what's in that window and what each needs */
export function prepare(records, { now = new Date(), target = "tomorrow" } = {}) {
  const start = new Date(now); start.setHours(0, 0, 0, 0);
  if (/tomorrow/.test(target)) start.setDate(start.getDate() + 1);
  const end = new Date(start); end.setDate(end.getDate() + (/week/.test(target) ? 7 : 1));
  const inWin = (d) => d && Date.parse(d) >= +start && Date.parse(d) < +end;
  const items = records.filter((r) => !r.archived && r.status !== "done" && (inWin(r.start) || inWin(r.due) || inWin(r.cutoff)));
  const byId = new Map(records.map((r) => [r.id, r]));
  return items.map((r) => ({ rec: r, needs: records.filter((x) => x.links.some((l) => l.to === r.id && l.rel === "prerequisite_for") && x.status !== "done"), docs: r.links.filter((l) => l.rel === "needs").map((l) => byId.get(l.to)).filter(Boolean), checklist: (r.extra?.checklist || []).filter((c) => !c.done) }));
}

/** ingredients from this week's meals (their recipes' notes, a line each) for the shopping list */
export function ingredientsFor(records, { now = new Date(), days = 7 } = {}) {
  const byId = new Map(records.map((r) => [r.id, r])), until = +new Date(now) + days * 864e5;
  const meals = records.filter((r) => r.type === "meal" && !r.archived && r.start && Date.parse(r.start) >= +new Date(now) - 864e5 && Date.parse(r.start) < until);
  const lines = [];
  for (const m of meals) { const recipe = m.links.map((l) => byId.get(l.to)).find((x) => x?.type === "recipe"); for (const l of String(recipe?.notes || m.notes || "").split("\n").map((x) => x.replace(/^[-•*]\s*/, "").trim()).filter(Boolean)) lines.push(l); }
  const have = new Set(records.filter((r) => r.type === "shopping" && r.status !== "done").map((r) => r.title.toLowerCase()));
  return [...new Set(lines.map((l) => l.toLowerCase()))].filter((l) => !have.has(l));
}
