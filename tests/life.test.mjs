// Gradify Life (kit/life/): the one engine every area of a life feeds. docs/product/LIFEOS.md
import { test } from "node:test";
import assert from "node:assert/strict";
import { DOMAINS, TYPES, STATUS, domainOf, isSensitive } from "../kit/life/domains.js";
import { makeRecord, link, neighbourhood, filter, createRepo, memoryBackend, lifeBackend, KINDS } from "../kit/life/model.js";
import { parseCapture, parseDay, parseTime, parseDuration, parseAmount, scrub, describeCapture, filed } from "../kit/life/capture.js";
import { capacity, freeWindows, findSlot, rank, planItems, toBlockRow, dayKey, eventBlocks } from "../kit/life/schedule.js";
import { radar, collisions, briefing, cardSummary, balance, minutesByDomain, weeklyReview, forecast, consistency, resetPlan, timeline, ask, nextBirthday, returnOpen } from "../kit/life/intel.js";
import { evaluate, plan, makeRule, STARTER_RULES, tierOf } from "../kit/life/automation.js";
import { currentSeason, arrange, SEASONS, MODES } from "../kit/life/modes.js";
import { permsOf, aiMayRead, visible, inventory, exportBundle, receipt, verifyReceipt, SAFEGUARDS } from "../kit/life/privacy.js";
import { seal, open, passphraseProblem } from "../kit/life/vault.js";
import { STEPS, areasFrom, buildDashboard, linesFrom, BASIC, CONNECTIONS, RESET } from "../kit/life/onboarding.js";
import { parseIcs, parseVcf, parseCsv, fromBankCsv, fromTaskCsv, fromHealthCsv, fromEmail, classify, dedupe } from "../kit/life/ingest.js";
import { graphOf, layout, suggestLinks } from "../kit/life/graph.js";

const NOW = new Date(2026, 10, 30, 11, 0); // Monday 30 November 2026, 11:00 local
const rec = (o) => makeRecord(o, { now: +NOW });

test("twelve areas, each with an icon, a fixed hue and types the engine knows; status colours mean one thing", () => {
  assert.equal(DOMAINS.length, 12);
  for (const d of DOMAINS) { assert.ok(d.icon && /^[0-9a-f]{6}$/.test(d.hue), d.id); for (const t of d.types) assert.ok(TYPES[t], `${d.id}:${t}`); }
  assert.deepEqual(Object.keys(STATUS), ["ok", "caution", "critical", "info", "neutral"]);
  for (const t of Object.values(TYPES)) assert.ok(KINDS.includes(t.kind), t.type);
  assert.ok(isSensitive("health", "workout") && isSensitive("time", "bill") && !isSensitive("time", "task"));
});

test("records are checked: unknown types and areas fall back, text is capped, health and money are private", () => {
  const r = rec({ type: "nope", domain: "mars", title: "x".repeat(500), mins: "9999", amount: "abc" });
  assert.equal(r.type, "task"); assert.equal(r.domain, "time"); assert.equal(r.title.length, 200); assert.equal(r.mins, 1440); assert.equal(r.amount, null);
  assert.equal(rec({ type: "sleep", domain: "health", value: 7 }).private, true);
  assert.equal(rec({ type: "bill", domain: "finance" }).kind, "actionable");
  assert.equal(rec({ type: "trip" }).kind, "container");
});

test("links connect any two records, both ways, once per relation", () => {
  const trip = rec({ id: "trip", type: "trip", domain: "travel", title: "Sydney" });
  let flight = rec({ id: "fl", type: "booking", domain: "travel", title: "Flight" });
  flight = link(link(link(flight, "trip", "part_of"), "trip", "part_of"), "fl", "linked");
  assert.equal(flight.links.length, 1);
  const n = neighbourhood("trip", [trip, flight]);
  assert.equal(n.in.length, 1); assert.equal(n.related[0].id, "fl");
  assert.equal(filter([trip, flight], { q: "syd" }).length, 1);
});

test("the repository saves at once, undoes, archives, rolls back and keeps a history of who did what", () => {
  const repo = createRepo(memoryBackend(), { now: () => +NOW });
  const a = repo.save({ title: "Pay rent", type: "bill", domain: "finance", amount: 650 });
  repo.save({ ...a, amount: 700 }, { who: "rule" });
  assert.equal(repo.get(a.id).amount, 700);
  repo.undo(); assert.equal(repo.get(a.id).amount, 650);
  repo.archive(a.id); assert.equal(repo.list().length, 0); assert.equal(repo.list({ includeArchived: true }).length, 1);
  repo.restore(a.id); assert.equal(repo.list().length, 1);
  const h = repo.history(); assert.ok(h.some((x) => x.who === "rule"));
  assert.ok(repo.rollback(h.find((x) => x.what === "added"))); assert.equal(repo.get(a.id), null);
  repo.save({ title: "A", domain: "health", type: "workout" }); repo.save({ title: "B", domain: "home" });
  assert.equal(repo.eraseDomain("health"), 1); assert.equal(repo.all().length, 1);
});

test("the learner's record is the browser backend: kind life", () => {
  const m = new Map(), state = { list: (k) => [...m].filter(([x]) => x.startsWith(`${k}|`)).map(([x, value]) => ({ key: x.split("|")[1], value })), put: (k, key, v) => m.set(`${k}|${key}`, v), del: (k, key) => m.delete(`${k}|${key}`) };
  const repo = createRepo(lifeBackend(state));
  repo.save({ id: "x", title: "Hi" });
  assert.ok(m.has("life|x")); assert.equal(repo.all().length, 1);
});

test("capture: “birthday card for Sue, Friday 2pm” is Sue's birthday with a card to buy before it", () => {
  const p = parseCapture("birthday card for Sue, friday 2pm", { now: NOW });
  assert.equal(p.title, "Sue's birthday"); assert.equal(p.type, "event"); assert.equal(p.domain, "relationships");
  const at = new Date(p.anchor); assert.equal(at.getDay(), 5); assert.equal(at.getHours(), 14);
  assert.equal(p.prerequisites.length, 1);
  assert.match(p.prerequisites[0].title, /card for Sue/i);
  assert.equal(new Date(p.prerequisites[0].cutoff).getHours() * 60 + new Date(p.prerequisites[0].cutoff).getMinutes(), 13 * 60 + 30);
  assert.ok(p.prerequisites[0].place);
  assert.match(describeCapture(p), /1 thing to do before it/);
});

test("capture understands days, times, durations, money, areas, habits and flights", () => {
  assert.equal(parseDay("tomorrow", NOW).getDate(), 1);
  assert.equal(parseDay("3rd June", NOW).getFullYear(), 2027);
  assert.equal(parseDay("12/1", NOW).getMonth(), 0);
  assert.equal(parseTime("2:30pm"), 870); assert.equal(parseTime("14:00"), 840); assert.equal(parseTime("noon"), 720);
  assert.equal(parseDuration("1h30"), 90); assert.equal(parseDuration("45 mins"), 45);
  assert.equal(parseAmount("rent £1,250.50"), 1250.5);
  const bill = parseCapture("Pay council tax £142 by friday", { now: NOW });
  assert.equal(bill.type, "bill"); assert.equal(bill.domain, "finance"); assert.equal(bill.amount, 142); assert.ok(bill.due);
  assert.equal(parseCapture("stretch every day", { now: NOW }).recur, "daily");
  assert.equal(parseCapture("Revise organic chem 45m tomorrow #chem", { now: NOW }).domain, "education");
  assert.equal(parseCapture("flight to Sydney 12/1 18:00", { now: NOW }).prerequisites.length, 2);
  assert.equal(parseCapture("", {}), null);
  const pass = parseCapture("passport renewal by 3rd Feb", { now: NOW });
  assert.equal(pass.title, "Passport renewal"); assert.equal(pass.type, "document"); assert.equal(pass.domain, "travel");
});

test("scrub removes emails, phone numbers, card numbers and keys before any AI sees a line", () => {
  const s = scrub("mail a.b@c.com, call +44 7700 900123, card 4111 1111 1111 1111, key sk-abcdefghijklmnop");
  assert.doesNotMatch(s, /@|7700|4111|sk-/);
});

test("capacity and free time: poor sleep lowers it, the plan's gaps respect blocks and buffers", () => {
  assert.ok(capacity({ sleepHours: 5 }) < capacity({ sleepHours: 8 }));
  assert.equal(capacity({ energy: 5 }), 95);
  const key = dayKey(NOW), blocks = [{ day: key, start_min: 600, end_min: 720, cal: "study" }];
  const w = freeWindows(key, blocks, { wake: 480, sleep: 1320, buffer: 10 });
  assert.deepEqual(w[0], { start: 480, end: 590 }); assert.equal(w[1].start, 730);
});

test("findSlot never schedules past a cutoff, puts hard work at the learner's peak and skips busy time", () => {
  const key = dayKey(NOW), cutoff = new Date(NOW); cutoff.setHours(11, 50);
  assert.equal(findSlot({ mins: 60, from: NOW, cutoff, blocks: [], prefs: {} }), null);
  const s = findSlot({ mins: 30, from: NOW, blocks: [{ day: key, start_min: 660, end_min: 900, cal: "study" }], prefs: { buffer: 10 } });
  assert.equal(s.day, key); assert.ok(s.start_min >= 910);
  const tomorrow = new Date(NOW); tomorrow.setDate(31); tomorrow.setHours(6);
  const hard = findSlot({ mins: 60, from: tomorrow, load: "high", prefs: { peak: "evening" } });
  assert.ok(hard.start_min >= 18 * 60);
});

test("rank and plan: overdue and urgent first, a card bought before Friday's birthday, unplaceable work reported", () => {
  const card = rec({ id: "card", title: "Buy card", type: "errand", domain: "relationships", cutoff: new Date(2026, 11, 4, 13, 30).toISOString(), mins: 20, extra: { leadHours: 20 } });
  const old = rec({ id: "old", title: "Overdue form", due: new Date(2026, 10, 25).toISOString() });
  const r = rank([card, old], { now: NOW });
  assert.equal(r[0].rec.id, "old"); assert.ok(r[0].why.includes("overdue"));
  const { placed } = planItems([card], { now: NOW });
  const b = placed[0].block; assert.equal(b.cal, "life"); assert.ok(b.day <= "2026-12-04");
  assert.ok(new Date(`${b.day}T00:00`).getTime() + b.end_min * 6e4 <= Date.parse(card.cutoff));
  const tooBig = rec({ id: "big", title: "Huge", mins: 600, cutoff: new Date(2026, 10, 30, 13).toISOString() });
  assert.equal(planItems([tooBig], { now: NOW }).unplaced.length, 1);
  assert.deepEqual(Object.keys(toBlockRow({ ...b, extra: 1 })).sort(), ["auto", "cal", "day", "done", "end_min", "start_min", "title"]);
});

test("the radar: overdue first, then bills, renewals, expiries, birthdays and low stock by date", () => {
  const items = [
    rec({ type: "bill", domain: "finance", title: "Rent", amount: 650, due: new Date(2026, 11, 2).toISOString() }),
    rec({ type: "task", title: "Late", due: new Date(2026, 10, 20).toISOString() }),
    rec({ type: "subscription", domain: "finance", title: "Spotify", amount: 11.99, renews: new Date(2026, 11, 5).toISOString() }),
    rec({ type: "document", domain: "admin", title: "Passport", expires: new Date(2026, 11, 20).toISOString() }),
    rec({ type: "person", domain: "relationships", title: "Sue", birthday: "12-04" }),
    rec({ type: "item", domain: "home", title: "Toilet roll", stock: 0 }),
  ];
  const r = radar(items, { now: NOW });
  assert.equal(r[0].title, "Late"); assert.equal(r[0].status, "critical");
  for (const k of ["bill", "renewal", "expiry", "birthday", "stock"]) assert.ok(r.some((x) => x.kind === k), k);
  assert.equal(nextBirthday("12-04", NOW).getDate(), 4);
});

test("collisions: goals needing more hours than exist, money due beyond what's available, clashing events", () => {
  const goal = rec({ type: "goal", domain: "goals", title: "MSc applications", extra: { hoursPerWeek: 14 } });
  const bill = rec({ type: "bill", domain: "finance", title: "Insurance", amount: 950, due: new Date(2026, 11, 8).toISOString() });
  const a = rec({ type: "event", title: "Lecture", start: new Date(2026, 11, 1, 10).toISOString(), mins: 60 });
  const b = rec({ type: "event", title: "Dentist", start: new Date(2026, 11, 1, 10, 30).toISOString(), mins: 30 });
  const c = collisions({ records: [goal, bill, a, b], freeHoursWeek: 6, cash: 500, now: NOW });
  assert.deepEqual(c.map((x) => x.kind).sort(), ["cash_vs_calendar", "clash", "time_vs_goals"]);
  assert.ok(c.find((x) => x.kind === "time_vs_goals").estimate);
});

test("the briefing keeps facts apart from estimates and names three things for today", () => {
  const items = [rec({ title: "Report", priority: 1, due: new Date(2026, 10, 30, 17).toISOString() }), rec({ title: "Email tutor" }), rec({ type: "bill", domain: "finance", title: "Phone", amount: 20, due: new Date(2026, 11, 3).toISOString() })];
  const b = briefing({ records: items, blocks: [], now: NOW, freeMins: 200, sleepHours: 6 });
  assert.equal(b.daily3[0].title, "Report"); assert.equal(b.stats.length, 4);
  assert.ok(b.facts.length >= 2); assert.match(b.estimates[0], /Capacity today/);
  assert.ok(b.notice.some((n) => /free today: time for/.test(n)));
});

test("each area's card has a status, a metric and what's next", () => {
  const items = [rec({ type: "bill", domain: "finance", title: "Rent", amount: 650, due: new Date(2026, 11, 2).toISOString() })];
  const c = cardSummary("finance", items, { now: NOW });
  assert.equal(c.metric, "£650"); assert.equal(c.status, "caution"); assert.equal(c.next[0].title, "Rent");
  assert.equal(cardSummary("home", [], { now: NOW }).status, "neutral");
});

test("balance compares what you say matters with where time goes, without judging", () => {
  const b = balance({ stated: { health: 50, career: 50 }, minutes: { health: 60, career: 540 } });
  assert.equal(b.find((x) => x.domain === "health").word, "less than you'd like");
  assert.equal(b.find((x) => x.domain === "career").word, "more than you planned");
  const m = minutesByDomain([{ day: "2026-11-30", start_min: 600, end_min: 660, cal: "study" }, { day: "2026-11-30", start_min: 700, end_min: 730, cal: "life", life: "x" }], [rec({ id: "x", domain: "home" })]);
  assert.deepEqual(m, { education: 60, home: 30 });
});

test("weekly review, goal forecast, habit consistency and a guilt-free reset", () => {
  const old = makeRecord({ title: "Old thing" }, { now: +NOW - 20 * 864e5 });
  const done = makeRecord({ title: "Shipped", status: "done" }, { now: +NOW - 864e5 });
  const wr = weeklyReview([old, done], { now: NOW });
  assert.equal(wr.steps.length, 5); assert.deepEqual(wr.staleIds, [old.id]); assert.equal(wr.doneCount, 1);
  const goal = makeRecord({ type: "goal", title: "Save £1000", target: 1000, value: 400, due: new Date(2027, 2, 1).toISOString() }, { now: +NOW - 28 * 864e5 });
  const f = forecast(goal, { now: NOW }); assert.equal(f.pct, 40); assert.ok(f.weeksLeft > 0); assert.equal(f.onTrack, true); assert.ok(f.estimate);
  const habit = makeRecord({ type: "habit", title: "Walk", recur: "daily", log: [{ at: "2026-11-30T08:00:00.000Z", done: true }, { at: "2026-11-29T08:00:00.000Z", done: true }] }, { now: +NOW - 30 * 864e5 });
  const c = consistency(habit, { now: NOW, days: 14 }); assert.equal(c.due, 14); assert.equal(c.kept, 2);
  const fresh = makeRecord({ type: "habit", domain: "habits", title: "New one", recur: "daily" }, { now: +NOW });
  assert.equal(consistency(fresh, { now: NOW }).due, 0, "a habit made today isn't missed yet");
  assert.equal(cardSummary("habits", [fresh], { now: NOW }).metric, "New");
  const rp = resetPlan([old, done], { now: NOW }); assert.deepEqual(rp.archive, [old.id]);
});

test("the timeline and the local assistant answer from records only", () => {
  const items = [rec({ type: "memory", title: "Graduated", start: "2026-07-01T10:00:00.000Z" }), rec({ type: "bill", domain: "finance", title: "Laptop", amount: 900, due: new Date(2026, 11, 2).toISOString() }), rec({ title: "Quick call", mins: 10 })];
  assert.equal(timeline(items)[0].title, "Graduated");
  assert.match(ask("bills over £100", items, { now: NOW }).answer, /1 over £100/);
  assert.equal(ask("what can I do in 20 minutes", items, { now: NOW }).items[0].title, "Quick call");
  assert.match(ask("how much free time tomorrow", items, { now: NOW, freeTomorrow: 125 }).answer, /2h 5m/);
  assert.equal(ask("what's the weather", items), null);
});

test("automations: three tiers, nothing twice, money and messages always need a yes", () => {
  assert.equal(tierOf("shopping"), 1); assert.equal(tierOf("schedule"), 2); assert.equal(tierOf("pay"), 3); assert.equal(tierOf("message"), 3);
  assert.equal(makeRule({ on: "nonsense", then: { do: "task" } }), null);
  const rules = STARTER_RULES.map((r) => ({ ...r, enabled: true }));
  const items = [rec({ type: "person", domain: "relationships", title: "Sue", birthday: "12-04" }), rec({ type: "item", domain: "home", title: "Milk", stock: 0 })];
  const hits = evaluate(rules, items, { now: NOW });
  assert.ok(hits.find((h) => h.rule.id === "r-stock").tier === 1);
  const bday = hits.find((h) => h.rule.id === "r-birthday"); assert.equal(bday.title, "Card or message for Sue");
  assert.equal(plan(bday).saves[0].links[0].to, items[0].id);
  assert.equal(evaluate(rules, items, { now: NOW, fired: new Set(hits.map((h) => h.key)) }).length, 0);
  assert.ok(plan({ ...bday, action: "pay" }).needsConfirm);
  assert.equal(evaluate([{ ...STARTER_RULES[5], enabled: true }], [], { now: NOW, energy: 1 }).length, 1);
  const ev = rec({ type: "event", domain: "relationships", title: "Sue's birthday", start: new Date(2026, 11, 4, 14).toISOString() });
  assert.equal(evaluate([{ ...STARTER_RULES[0], enabled: true }], [ev], { now: NOW })[0].title, "Card or message for Sue's birthday");
});

test("seasons and modes reorder the deck and quieten areas without hiding anything for good", () => {
  const s = rec({ type: "season", title: "Exams", start: "2026-11-01T00:00:00.000Z", end: "2027-01-20T00:00:00.000Z", extra: { season: "exams" } });
  const cs = currentSeason([s], NOW); assert.equal(cs.key, "exams");
  const a = arrange(["home", "education", "health", "finance"], { season: cs, urgent: ["finance"] });
  assert.equal(a.order[0], "finance"); assert.equal(a.order.at(-1), "home"); assert.ok(a.quiet.has("home")); assert.equal(a.order.length, 4);
  assert.ok(arrange(["health"], { season: SEASONS.recovery }).lighter);
  assert.ok(MODES.focus.mutes);
});

test("privacy: areas off by default, health and money never to an AI, exports and receipts that verify", async () => {
  const p = permsOf({ time: { on: true } });
  assert.equal(p.time.on, true); assert.equal(p.health.ai, false);
  const task = rec({ title: "x", domain: "time" }), sleep = rec({ type: "sleep", domain: "health" });
  assert.equal(aiMayRead(task, { perms: p, aiOn: true }), true);
  assert.equal(aiMayRead(task, { perms: p, aiOn: false }), false);
  assert.equal(aiMayRead(sleep, { perms: permsOf({ health: { on: true, ai: true } }), aiOn: true }), false);
  assert.equal(visible([task, sleep], p).length, 1);
  assert.equal(inventory([task], p).find((x) => x.domain === "time").count, 1);
  assert.equal(exportBundle({ records: [task] }).format, "gradify-life/1");
  const r = await receipt({ op: "erase", domain: "health", counts: { records: 3 }, now: NOW });
  assert.ok(await verifyReceipt(r));
  assert.equal(await verifyReceipt({ ...r, counts: { records: 4 } }), false);
  assert.ok(SAFEGUARDS.some((s) => /money/.test(s)));
});

test("the vault is AES-GCM encrypted with a passphrase; a wrong one opens nothing", async () => {
  assert.ok(passphraseProblem("short"));
  const sealed = await seal({ contacts: "Mum 07700" }, "correct horse battery staple", { iterations: 1000 });
  assert.doesNotMatch(JSON.stringify(sealed), /Mum/);
  assert.deepEqual(await open(sealed, "correct horse battery staple"), { contacts: "Mum 07700" });
  await assert.rejects(open(sealed, "wrong horse battery staple"), /Wrong passphrase/);
});

test("onboarding: seven skippable steps, the basics if nothing is chosen, a dashboard from the answers", () => {
  assert.equal(STEPS.length, 7); assert.equal(RESET.length, 8); assert.equal(CONNECTIONS.length, 7);
  assert.deepEqual(areasFrom([]), BASIC); assert.deepEqual(areasFrom(["finance", "nope"]), ["finance"]);
  const d = buildDashboard({ areas: ["finance", "health", "habits"], baseline: { overwhelm: "my finances and bills" } });
  assert.equal(d.order[0], "finance"); assert.ok(d.widgets.includes("money")); assert.equal(d.density, "comfortable");
  assert.deepEqual(linesFrom("Pass my driving test; save £2k"), ["Pass my driving test", "save £2k"]);
});

test("ingest: calendars, contacts, bank statements (with subscriptions), tasks, health and emails, on the device", () => {
  const ics = parseIcs("BEGIN:VCALENDAR\nBEGIN:VEVENT\nUID:1\nSUMMARY:Lecture\\, Bio\nDTSTART:20261201T100000Z\nDTEND:20261201T110000Z\nEND:VEVENT\nEND:VCALENDAR");
  assert.equal(ics[0].title, "Lecture, Bio"); assert.equal(ics[0].mins, 60);
  assert.equal(parseVcf("BEGIN:VCARD\nFN:Sue Smith\nBDAY:1990-12-04\nEND:VCARD")[0].birthday, "12-04");
  assert.deepEqual(parseCsv('a,b\n"x, y",2\n'), [{ a: "x, y", b: "2" }]);
  const bank = fromBankCsv(parseCsv("Date,Description,Amount\n01/09/2026,NETFLIX,-10.99\n01/10/2026,NETFLIX,-10.99\n31/10/2026,NETFLIX,-10.99\n05/10/2026,TESCO,-23.10"));
  assert.equal(bank.filter((r) => r.type === "transaction").length, 4);
  assert.equal(bank.find((r) => r.type === "subscription").title, "NETFLIX");
  assert.equal(fromTaskCsv(parseCsv("Content,Priority,Due Date\nWrite essay,4,2026-12-02"))[0].priority, 1);
  assert.equal(fromHealthCsv(parseCsv("Date,Sleep Hours,Steps\n2026-11-29,6.5,8000"))[0].value, 6.5);
  const mail = fromEmail("Subject: Your British Gas bill\nAmount due £84.20 by 14 December", { now: NOW })[0];
  assert.equal(mail.type, "bill"); assert.equal(mail.amount, 84.2);
  assert.equal(fromEmail("Subject: Booking confirmation\nFlight BA15 on 12/1 at 18:00, reference ABC123X", { now: NOW })[0].type, "booking");
  const c = classify([...bank, mail]); assert.ok(c.auto.length >= 4 && c.staged.length >= 1);
  assert.equal(dedupe([mail, mail], []).length, 1);
});

test("the knowledge graph lays out the same way every time and suggests links", () => {
  const sue = rec({ id: "sue", type: "person", title: "Sue Smith", domain: "relationships" });
  const lunch = rec({ id: "lunch", type: "event", title: "Lunch with Sue", tags: ["fun"] });
  const film = rec({ id: "film", type: "event", title: "Cinema", tags: ["fun"], links: [{ to: "sue", rel: "with" }] });
  const g = graphOf([sue, lunch, film]); assert.ok(g.nodes.length >= 2); assert.equal(g.edges.length, 1);
  assert.deepEqual(layout(g), layout(g));
  const s = suggestLinks([sue, lunch, film]);
  assert.ok(s.some((x) => x.from === "lunch" && x.to === "sue")); assert.ok(s.some((x) => /#fun/.test(x.because)));
});

test("every area has a domain record shape the add form can draw", () => {
  for (const d of DOMAINS) assert.ok(domainOf(d.id).types.every((t) => Array.isArray(TYPES[t].fields)));
});

// ---------- round two: encryption, views, search, widgets, analytics, assistant, rules, notices ----------
import { createKeyring, unlockKeyring, sealRecord, openRecord, secureBackend, changePassphrase, shredArea, pad, unpad } from "../kit/life/crypto.js";
import { taskView, search, parseQuery, bulk, TASK_VIEWS, makeView } from "../kit/life/views.js";
import { WIDGETS, PRESETS, normaliseLayout, visibleWidgets, moveWidget, nudge, cycleSize, patchWidget } from "../kit/life/widgets.js";
import { timeByArea, completion, money, wellbeing, busyWeeks, goalIntelligence, habitIntelligence, household, patterns, plannedVsActual } from "../kit/life/analytics.js";
import { interpret, draftMessage, prepare, ingredientsFor } from "../kit/life/assistant.js";
import { ruleFromText, ruleTier } from "../kit/life/automation.js";
import { notices, toIcs } from "../kit/life/notices.js";

test("private records are end-to-end encrypted: padded, bound to their id, per-area keys, recovery code, shredding", async () => {
  const { keyring, recovery } = await createKeyring("correct horse battery staple", { iterations: 1000 });
  const s = await unlockKeyring(keyring, "correct horse battery staple");
  const r = rec({ id: "s1", type: "sleep", domain: "health", value: 6 });
  const sealed = await sealRecord(s, r);
  assert.doesNotMatch(JSON.stringify(sealed), /health|sleep/i);
  assert.equal(sealed._enc.ct.length, (await sealRecord(s, rec({ id: "s2", type: "sleep", domain: "health", value: 7, notes: "a bit longer" }))) ._enc.ct.length, "padding hides length");
  assert.deepEqual((await openRecord(s, sealed)).value, 6);
  await assert.rejects(openRecord(s, { ...sealed, id: "other" }), "a ciphertext moved to another record fails");
  await assert.rejects(unlockKeyring(keyring, "wrong passphrase here"), /Wrong passphrase/);
  const viaRecovery = await unlockKeyring(keyring, recovery, { recovery: true });
  assert.equal((await openRecord(viaRecovery, sealed)).value, 6);
  const kr2 = await changePassphrase(s, "a brand new passphrase", { iterations: 1000 });
  assert.equal((await openRecord(await unlockKeyring(kr2, "a brand new passphrase"), sealed)).value, 6);
  const { keyring: kr3 } = shredArea(kr2, "health");
  await assert.rejects(openRecord(await unlockKeyring(kr3, "a brand new passphrase"), sealed), /No key/);
  assert.deepEqual([...unpad(pad(new Uint8Array([1, 2, 3])))], [1, 2, 3]);
});

test("the secure backend keeps private records sealed at rest and readable only while unlocked", async () => {
  const inner = memoryBackend(), sb = secureBackend(inner);
  const { keyring } = await createKeyring("correct horse battery staple", { iterations: 1000 });
  const repo = createRepo(sb);
  repo.save({ id: "plain", title: "Buy milk", domain: "home" });
  inner.put("old", rec({ id: "old", type: "bill", domain: "finance", title: "Rent", amount: 650 })); // private, from before
  await sb.unlock(await unlockKeyring(keyring, "correct horse battery staple"));
  repo.save({ id: "p", title: "Therapy", type: "appointment", domain: "health" });
  await sb.flush();
  assert.ok(inner.list().find((e) => e.key === "p").value._enc); assert.ok(inner.list().find((e) => e.key === "old").value._enc);
  assert.equal(inner.list().find((e) => e.key === "plain").value.title, "Buy milk");
  assert.equal(repo.get("p").title, "Therapy");
  sb.lock(); assert.equal(repo.get("p"), null); assert.equal(sb.lockedCount(), 2); assert.equal(repo.get("plain").title, "Buy milk");
  assert.throws(() => repo.save({ id: "q", title: "x", type: "sleep", domain: "health" }), /Unlock/);
});

test("task views, plain-language search, bulk changes and saved views", () => {
  const items = [rec({ id: "a", title: "Essay", due: new Date(2026, 10, 30, 17).toISOString(), priority: 1, load: "high", extra: { context: "computer" } }),
    rec({ id: "b", title: "Old form", due: new Date(2026, 10, 20).toISOString() }), rec({ id: "c", title: "Idea", status: "inbox" }),
    rec({ id: "d", type: "bill", domain: "finance", title: "Insurance", amount: 320, due: new Date(2026, 11, 3).toISOString() }),
    rec({ id: "e", type: "person", domain: "relationships", title: "Sam", extra: { lastContact: new Date(2026, 7, 1).toISOString() } }),
    rec({ id: "f", type: "note", title: "Sydney flats", notes: "Bondi or Newtown" }), rec({ id: "g", type: "project", title: "Portfolio", status: "done" })];
  assert.equal(TASK_VIEWS.length, 14);
  assert.ok(taskView(items, "today", { now: NOW })[0].items.some((r) => r.id === "a"));
  assert.equal(taskView(items, "overdue", { now: NOW })[0].items[0].id, "b");
  assert.equal(taskView(items, "kanban", { now: NOW }).length, 4);
  assert.equal(taskView(items, "context", { now: NOW }).find((g) => g.key === "computer").items[0].id, "a");
  assert.equal(taskView(items, "calendar", { now: NOW }).length, 7);
  assert.deepEqual(search("bills over £100", items, { now: NOW }).items.map((r) => r.id), ["d"]);
  assert.deepEqual(search("notes about Sydney", items, { now: NOW }).items.map((r) => r.id), ["f"]);
  assert.deepEqual(search("people I haven't contacted in 2 months", items, { now: NOW }).items.map((r) => r.id), ["e"]);
  assert.deepEqual(search("completed projects this year", items, { now: NOW }).items.map((r) => r.id), ["g"]);
  assert.ok(search("tasks due this week", items, { now: NOW }).items.some((r) => r.id === "a"));
  const nextWed = rec({ id: "w", title: "Next Wednesday", due: new Date(2026, 11, 9, 12).toISOString() });
  const nw = search("tasks due next week", [...items, nextWed], { now: NOW }).items.map((r) => r.id);
  assert.ok(nw.includes("w") && !nw.includes("a"), "next week is the Monday-to-Sunday after this one");
  assert.deepEqual(search("#project", [rec({ id: "tg", title: "Tagged", tags: ["project"] }), rec({ id: "pj", type: "project", title: "A project" })], { now: NOW }).items.map((r) => r.id), ["tg"]);
  assert.equal(parseQuery("in:health #sleep").tag, "sleep");
  // relative to a deadline still ahead (whatever today's real date): two days after it
  // a fixed clock, and calendar days (a daylight-saving day is 23 or 25 hours)
  const ahead = rec({ id: "ah", title: "Ahead", due: new Date(2026, 11, 10, 17).toISOString() });
  const want = new Date(2026, 11, 10, 17); want.setDate(want.getDate() + 2);
  const changed = bulk([ahead], ["ah"], "snooze", 2, { now: NOW }); assert.equal(Date.parse(changed[0].due), +want);
  assert.equal(bulk(items, ["c"], "area", "home")[0].domain, "home");
  assert.equal(makeView({ name: "Work", view: "context" }).view, "context");
});

test("widgets: presets, safe layouts, reorder, resize, pin, hide and situational widgets", () => {
  assert.deepEqual(Object.keys(PRESETS), ["balanced", "focus", "wellness", "financial", "minimal"]);
  let l = normaliseLayout([{ id: "nope" }, { id: "radar", size: "giant" }]);
  assert.equal(l[0].id, "radar"); assert.equal(l[0].size, "standard"); assert.equal(l.length, Object.keys(WIDGETS).length);
  l = normaliseLayout(null, "balanced");
  assert.ok(!visibleWidgets(l).some((w) => w.id === "trip")); assert.ok(visibleWidgets(l, { situations: { trip: true } }).some((w) => w.id === "trip"));
  l = patchWidget(l, "deck", { pinned: true }); assert.equal(visibleWidgets(l)[0].id, "deck");
  l = moveWidget(l, "radar", 0); assert.equal(l[0].id, "radar"); l = nudge(l, "radar", 1); assert.equal(l[1].id, "radar");
  assert.equal(cycleSize(l, "radar").find((w) => w.id === "radar").size, "expanded");
  assert.equal(patchWidget(l, "deck", { size: "compact" }).find((w) => w.id === "deck").size, "standard", "a size it doesn't come in is refused");
});

test("analytics: time, completion, money, wellbeing, busy weeks, goals, habits, household and patterns", () => {
  const tx = [10, 12, 11, 9, 10, 13, 12, 10, 11, 250].map((a, i) => makeRecord({ type: "transaction", domain: "finance", title: i === 9 ? "Laptop" : "Tesco", amount: a, tags: i < 9 ? ["groceries"] : [] }, { now: +NOW - (9 - i) * 2 * 864e5 }));
  const m = money([...tx, rec({ type: "account", domain: "finance", title: "Current", amount: 1000 }), rec({ type: "subscription", domain: "finance", title: "Gym", amount: 30, recur: "monthly", extra: { lastUsed: "2026-08-01T00:00:00.000Z", previousAmount: 25 } })], { now: NOW });
  assert.ok(m.unusual.some((r) => r.title === "Laptop")); assert.equal(m.waste.length, 1); assert.equal(m.rises.length, 1); assert.equal(m.monthlySubs, 30); assert.ok(m.essential.essential > 0);
  const sleep = [5, 5.5, 6, 5, 5.5].map((v, i) => makeRecord({ type: "sleep", domain: "health", value: v }, { now: +NOW - i * 864e5 }));
  const moods = [4, 4, 2, 2].map((v, i) => makeRecord({ type: "mood", domain: "health", value: v }, { now: +NOW - (3 - i) * 4 * 864e5 }));
  const w = wellbeing([...sleep, ...moods], { now: NOW }); assert.equal(w.moodTrend, "falling"); assert.ok(w.sleepDebt > 5); assert.equal(w.burnout, true);
  const bw = busyWeeks([{ day: dayKey(NOW), start_min: 480, end_min: 1100, cal: "study" }], {}, { now: NOW }); assert.equal(bw.length, 4); assert.equal(bw[0].overloadedDays.length, 1);
  const goal = rec({ id: "g", type: "goal", domain: "goals", title: "Run 10k" });
  assert.equal(goalIntelligence([goal], { now: NOW }).noActions.length, 1);
  const habit = makeRecord({ type: "habit", domain: "habits", title: "Read", recur: "daily" }, { now: +NOW - 20 * 864e5 });
  assert.equal(habitIntelligence([habit], { now: NOW })[0].abandoned, true);
  const boiler = rec({ type: "item", domain: "home", title: "Boiler", extra: { serviceEvery: 365, serviced: "2025-12-01T00:00:00.000Z" } });
  assert.equal(household([boiler], { now: NOW }).service.length, 1);
  assert.ok(household(tx, { now: NOW }).restock.some((x) => x.title === "tesco"));
  assert.ok(Array.isArray(patterns([...sleep, ...moods], [], { now: NOW })));
  assert.equal(timeByArea([{ day: dayKey(NOW), start_min: 600, end_min: 660, cal: "study" }], [], { now: NOW }).at(-1).areas.education, 60);
  assert.equal(completion([], { now: NOW }).rate, null); assert.match(plannedVsActual([]).line, /Focus/);
});

test("the assistant turns commands into actions, and only drafts messages", () => {
  assert.equal(interpret("plan my week").intent, "plan");
  assert.equal(interpret("log 5km run", { now: NOW }).record.type, "workout");
  assert.equal(interpret("log 7.5h sleep").record.value, 7.5);
  assert.equal(interpret("remind me to call mum at 6pm", { now: NOW }).intent, "remind");
  const sch = interpret("schedule 2 hours for my dissertation"); assert.equal(sch.record.mins, 120); assert.equal(sch.record.title, "Dissertation");
  assert.equal(interpret("create a goal to save £5,000 by June", { now: NOW }).record.target, 5000);
  assert.equal(interpret("find my passport").q, "passport");
  assert.equal(interpret("start a focus session").intent, "focus");
  assert.equal(interpret("what's due this week?").intent, "ask");
  const d = interpret("draft an email to Sue about Friday"); assert.equal(d.intent, "draft"); assert.ok(d.consequential);
  assert.match(draftMessage({ to: "Sue", about: "Friday" }).href, /^mailto:/);
  const ev = rec({ id: "ev", type: "event", title: "Interview", start: new Date(2026, 11, 1, 10).toISOString() });
  const prep = rec({ id: "pp", title: "Prepare", links: [{ to: "ev", rel: "prerequisite_for" }] });
  assert.equal(prepare([ev, prep], { now: NOW })[0].needs[0].id, "pp");
  const recipe = rec({ id: "rc", type: "recipe", title: "Chilli", notes: "- beans\n- rice" });
  assert.deepEqual(ingredientsFor([recipe, rec({ type: "meal", title: "Chilli", start: new Date(2026, 11, 1, 19).toISOString(), links: [{ to: "rc", rel: "linked" }] })], { now: NOW }), ["beans", "rice"]);
});

test("rules from a sentence, scheduled rules and multi-step rules", () => {
  const r = ruleFromText("When a birthday is 7 days away, create a task to buy a card for {title}");
  assert.equal(r.on, "birthday_soon"); assert.equal(r.then.do, "task"); assert.equal(r.when.days, 7);
  const s = ruleFromText("Every Sunday at 6pm start my weekly review"); assert.equal(s.on, "schedule"); assert.equal(s.when.dow, 0); assert.equal(s.when.at, 1080); assert.equal(s.then.do, "review");
  assert.equal(ruleFromText("hello there"), null);
  const sunday = new Date(2026, 11, 6, 19); // a Sunday, 19:00
  assert.equal(evaluate([{ ...s, enabled: true }], [], { now: sunday }).length, 1);
  assert.equal(evaluate([{ ...s, enabled: true }], [], { now: NOW }).length, 0);
  const multi = makeRule({ on: "overdue", then: { do: "snooze", steps: [{ do: "snooze" }, { do: "message" }] }, enabled: true });
  assert.equal(ruleTier(multi), 3);
  const hits = evaluate([multi], [rec({ title: "Late", due: new Date(2026, 10, 1).toISOString() })], { now: NOW });
  assert.ok(plan(hits[0]).needsConfirm);
});

test("notifications respect areas, mode, quiet hours and a cap; Life exports as a calendar", () => {
  const items = [rec({ id: "x", title: "Late", due: new Date(2026, 10, 25).toISOString() }), rec({ id: "y", type: "bill", domain: "finance", title: "Rent", amount: 650, due: new Date(2026, 11, 1).toISOString() }), rec({ id: "z", title: "Call", extra: { remindAt: new Date(2026, 10, 30, 10).toISOString() } })];
  const n = notices(items, { now: NOW, prefs: { mode: "all" } }); assert.ok(n.some((x) => x.title === "Call")); assert.ok(n.every((x) => x.key && x.href));
  assert.equal(notices(items, { now: NOW, prefs: { mode: "all", areas: { finance: false } } }).some((x) => x.title === "Rent"), false);
  assert.equal(notices(items, { now: NOW, prefs: { mode: "digest" } }).length, 1);
  assert.equal(notices(items, { now: NOW, prefs: { mode: "off" } }).length, 0);
  assert.ok(notices(items, { now: NOW, prefs: { mode: "all", cap: 1 } }).length === 1);
  const ics = toIcs([rec({ title: "Dentist, check-up", start: new Date(2026, 11, 2, 15).toISOString(), mins: 30 })], { now: NOW });
  assert.match(ics, /BEGIN:VEVENT[\s\S]*SUMMARY:Dentist\\, check-up/);
});

import { rulesFrom, layoutFrom, commitmentsFrom } from "../kit/life/onboarding.js";
test("setup answers become rules, a layout and weekly commitments", () => {
  assert.deepEqual(rulesFrom("pay my bills, birthdays, and stop me forgetting things"), ["r-birthday", "r-bill", "r-overdue"]);
  const l = layoutFrom({ widgets: ["briefing", "next", "radar", "deck", "money"] });
  assert.equal(l.find((w) => w.id === "money").hidden, false); assert.equal(l.find((w) => w.id === "habits").hidden, true);
  const ev = commitmentsFrom("lectures Mon-Fri 9-5; football Wed 6pm", { now: NOW });
  assert.equal(ev.filter((e) => e.title === "Lectures").length, 5); assert.equal(ev.find((e) => e.title === "Football").mins, 60);
  assert.equal(new Date(ev.find((e) => e.title === "Football").start).getHours(), 18); assert.equal(ev[0].domain, "education");
});

test("with encryption on, the history of a private record is sealed too, and concurrent new-area keys don't clash", async () => {
  const inner = memoryBackend(), sb = secureBackend(inner, { shouldSeal: (v) => Boolean(v?.private || v?.before?.private) });
  const { keyring } = await createKeyring("correct horse battery staple", { iterations: 1000 });
  const s = await unlockKeyring(keyring, "correct horse battery staple"); await sb.unlock(s);
  const repo = createRepo(sb);
  repo.save({ id: "m1", title: "Therapy", type: "appointment", domain: "health", private: true });
  repo.save({ id: "m2", title: "Debt plan", type: "budget", domain: "finance", private: true });
  await sb.flush();
  assert.doesNotMatch(JSON.stringify(inner.list()), /Therapy|Debt plan/);
  assert.ok(repo.history().some((h) => h.title === "Therapy"));
  assert.equal(new Set(Object.values(s.kr.areas).map((a) => a.id)).size, Object.keys(s.kr.areas).length);
  const again = await unlockKeyring(s.kr, "correct horse battery staple"), sb2 = secureBackend(inner); await sb2.unlock(again);
  assert.equal(createRepo(sb2).get("m2").title, "Debt plan");
});

import { budgets, emergencyFund, netWorth, debtPayoff, payoffPlan, splitBalances, meterUsage, rooms, intake, travelBlocks, travelClashes, leaveBy, TEMPLATES, fromTemplate, toTemplate, widgetRecords, connectorHealth, logImport } from "../kit/life/depth.js";
test("money in depth: budgets with rollover, emergency fund, net worth, debt payoff and the avalanche", () => {
  const last = new Date(2026, 9, 10).getTime(), now = +NOW;
  const recs = [rec({ id: "b", type: "budget", domain: "finance", title: "Groceries", amount: 200, extra: { rollover: true } }),
    makeRecord({ type: "transaction", domain: "finance", title: "Tesco groceries", amount: 150 }, { now: last }),
    makeRecord({ type: "transaction", domain: "finance", title: "Tesco groceries", amount: 120 }, { now: now - 864e5 }),
    rec({ type: "account", domain: "finance", title: "Emergency savings", amount: 1500, tags: ["emergency"] }), rec({ type: "account", domain: "finance", title: "Current", amount: 500 }),
    rec({ id: "c", type: "debt", domain: "finance", title: "Credit card", amount: 1000, extra: { rate: 24, payment: 100 } }), rec({ id: "l", type: "debt", domain: "finance", title: "Loan", amount: 2000, extra: { rate: 5, payment: 100 } })];
  const [b] = budgets(recs, { now: NOW }); assert.equal(b.rolled, 50); assert.equal(b.limit, 250); assert.equal(b.spent, 120); assert.equal(b.left, 130);
  assert.ok(emergencyFund(recs, { now: NOW }).months > 0);
  assert.deepEqual(netWorth(recs), { assets: 2000, debts: 3000, net: -1000 });
  const p = debtPayoff(recs.find((r) => r.id === "c")); assert.equal(p.months, 12); assert.ok(p.interest > 100 && p.interest < 140);
  assert.equal(debtPayoff({ amount: 1000, extra: { rate: 24, payment: 10 } }).months, null);
  const plan = payoffPlan(recs, { extra: 50 }); assert.equal(plan.order[0].id, "c"); assert.ok(plan.months > 0 && plan.order[0].clearedIn < plan.order[1].clearedIn);
});
test("shared costs settle in the fewest payments", () => {
  const s = splitBalances([{ who: "Ana", amount: 90 }, { who: "Ben", amount: 30 }], ["Ana", "Ben", "Cat"]);
  assert.deepEqual(s.balances, { Ana: 50, Ben: -10, Cat: -40 });
  assert.deepEqual(s.payments, [{ from: "Cat", to: "Ana", amount: 40 }, { from: "Ben", to: "Ana", amount: 10 }]);
  assert.deepEqual(splitBalances([{ who: "Ana", amount: 20, for: ["Ben"] }]).payments, [{ from: "Ben", to: "Ana", amount: 20 }]);
});
test("home and health in depth: meter usage, rooms, water and caffeine", () => {
  const m = [0, 10, 20].map((d, i) => rec({ type: "meter", domain: "home", title: "Electric", value: [1000, 1080, 1180][i], start: new Date(2026, 10, 1 + d).toISOString(), extra: { utility: "Electricity" } }));
  const u = meterUsage(m)[0]; assert.equal(u.perDay, 10); assert.equal(u.change, 25);
  const rm = rooms([rec({ type: "item", title: "Sofa", amount: 400, extra: { room: "Lounge" } }), rec({ type: "item", title: "Kettle" })]);
  assert.deepEqual(rm.map((x) => [x.room, x.value]), [["Lounge", 400], ["Not in a room yet", 0]]);
  const w = intake([1, 2, 1].map((v) => makeRecord({ type: "water", domain: "health", value: v }, { now: +NOW })), "water", { now: NOW }); assert.equal(w.today, 4); assert.equal(w.week.length, 7);
});
test("travel time: busy before and after events, clashes, when to leave", () => {
  const a = rec({ id: "a", type: "appointment", title: "Dentist", start: new Date(2026, 11, 1, 10).toISOString(), mins: 30, extra: { travel: 20 } });
  const b = rec({ id: "b", type: "event", title: "Lunch", start: new Date(2026, 11, 1, 10, 45).toISOString(), extra: { travel: 15 } });
  const tb = travelBlocks([a]); assert.equal(tb.length, 2); assert.equal(tb[0].start_min, 580); assert.equal(tb[1].start_min, 630); assert.equal(tb[1].end_min, 650);
  assert.equal(travelClashes([a, b])[0].status, "caution");
  assert.equal(new Date(leaveBy(a)).getMinutes(), 40);
});
test("templates, widget data sources and connection health", () => {
  const t = fromTemplate(TEMPLATES.find((x) => x.id === "t-move"), { now: NOW }); assert.equal(t.type, "project"); assert.ok(t.extra.checklist.every((c) => !c.done));
  const mine = toTemplate(rec({ title: "Gym bag", extra: { checklist: [{ text: "Towel", done: true }] } }), "Gym"); assert.equal(fromTemplate(mine).extra.checklist[0].done, false);
  const recs = [rec({ domain: "home", title: "Soon", due: new Date(2026, 11, 2).toISOString() }), rec({ domain: "home", title: "Later", due: new Date(2027, 2, 1).toISOString() }), rec({ domain: "time", title: "Other" })];
  assert.deepEqual(widgetRecords(recs, { area: "home", days: 7, now: NOW }).map((r) => r.title), ["Soon"]);
  const log = logImport({}, "bank", { found: 10, added: 8 });
  assert.equal(connectorHealth(log, { now: new Date() })[0].status, "ok");
  assert.equal(connectorHealth(logImport({}, "bank", { found: 0, added: 0, error: "No date column" }))[0].status, "critical");
});
test("health logging commands and delivery emails", () => {
  assert.equal(interpret("log 8,000 steps").record.value, 8000);
  assert.equal(interpret("log resting heart rate 62").record.type, "heartrate");
  assert.equal(interpret("log 2 glasses of water").record.value, 2);
  assert.equal(interpret("log headache 4").record.type, "symptom");
  const [o] = fromEmail("Subject: Your order has been dispatched\nOn its way with DPD. Tracking number: 15501234567890. Arriving Thursday. Return within 30 days.", { now: NOW });
  assert.equal(o.type, "order"); assert.equal(o.extra.carrier, "DPD"); assert.equal(o.extra.tracking, "15501234567890"); assert.ok(o.extra.returnBy);
  const r = radar([rec({ id: "o", type: "order", title: "Shoes", extra: { returnBy: new Date(2026, 11, 3).toISOString() } })], { now: NOW });
  assert.ok(r.some((x) => x.kind === "return"));
});
test("a return window closes at the end of its last local day, for the radar and the Deliveries widget alike", () => {
  const o = rec({ id: "o", type: "order", title: "Shoes", status: "done", extra: { returnBy: new Date(2026, 11, 3, 18).toISOString() } });
  assert.equal(returnOpen(o, new Date(2026, 11, 3, 23, 59).getTime()), true, "the last day itself");
  assert.equal(returnOpen(o, new Date(2026, 11, 4, 9).getTime()), false, "the next morning, though under 24 hours later");
  assert.equal(radar([o], { now: new Date(2026, 11, 4, 9).getTime() }).some((x) => x.kind === "return"), false);
  assert.equal(returnOpen({ ...o, extra: { ...o.extra, returned: true } }, new Date(2026, 11, 2).getTime()), false);
});
test("filing a fallback task later keeps the time it was captured for, not a re-read of \"Friday\"", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date(2026, 11, 4, 18) });   // the system clock says Friday too
  const thu = new Date(2026, 11, 3, 10), fri3 = new Date(2026, 11, 4, 15).toISOString();
  const r = rec({ id: "t", type: "task", domain: "time", title: "dentist appointment", notes: "dentist appointment Friday 3pm", due: fri3, created: thu.getTime() });
  const fri = new Date(2026, 11, 4, 18).getTime();                      // filed on the Friday itself
  const f = filed(r, "health", { now: fri });
  assert.equal(f.type, "appointment"); assert.equal(f.start, fri3, "the saved time, though filed on a later day"); assert.equal(f.due, null);
  const nothingSaved = filed({ ...r, due: null }, "health", { now: fri });
  assert.equal(nothingSaved.start, fri3, "with nothing saved, the words are read as of when they were captured");
  const moved = new Date(2026, 11, 5, 10).toISOString();                 // the saved time was changed to Saturday 10:00
  assert.equal(filed({ ...r, due: moved }, "health", { now: fri }).start, moved, "the saved time wins over the words");
  assert.equal(filed(rec({ id: "u", type: "task", domain: "time", title: "renew passport", due: fri3 }), "admin").due, fri3, "a task stays a task with its due");
});
test("capture finds a place in an event (and leaves times alone)", () => {
  const p = parseCapture("Dinner with Sam friday 7pm at Dishoom Kings Cross", { now: NOW });
  assert.equal(p.place, "Dishoom Kings Cross"); assert.equal(p.title, "Dinner with Sam");
  assert.equal(parseCapture("meet Jo at 9 tomorrow", { now: NOW }).place, undefined);
});
test("imports: time zones, repeats, signed statements, sleep minutes, stable duplicates, returns after delivery", () => {
  const tz = parseIcs("BEGIN:VEVENT\nDTSTART;TZID=America/New_York:20261201T100000\nDTEND;TZID=America/New_York:20261201T110000\nSUMMARY:NY call\nEND:VEVENT");
  assert.equal(tz[0].start, "2026-12-01T15:00:00.000Z");
  const rep = parseIcs("BEGIN:VEVENT\nDTSTART:20261201T090000Z\nDTEND:20261201T100000Z\nRRULE:FREQ=DAILY;COUNT=3\nUID:x1\nSUMMARY:Standup\nEND:VEVENT");
  assert.equal(rep.length, 3); assert.equal(rep[2].start, "2026-12-03T09:00:00.000Z");
  const wk = parseIcs("BEGIN:VEVENT\nDTSTART:20261130T090000Z\nRRULE:FREQ=WEEKLY;BYDAY=MO,WE;COUNT=4\nUID:x2\nSUMMARY:Lecture\nEND:VEVENT");
  assert.deepEqual(wk.map((e) => e.start.slice(0, 10)), ["2026-11-30", "2026-12-02", "2026-12-07", "2026-12-09"]);
  const bank = fromBankCsv(parseCsv("Date,Description,Amount\n01/11/2026,Salary,2000\n02/11/2026,Tesco,-23.10"));
  assert.deepEqual(bank.map((r) => r.title), ["Tesco"]);
  const split = fromBankCsv(parseCsv("Date,Description,Paid out,Paid in\n01/11/2026,Salary,,2000\n02/11/2026,Tesco,23.10,"));
  assert.deepEqual(split.map((r) => r.amount), [23.1]);
  assert.equal(fromHealthCsv(parseCsv("Date,Minutes Asleep\n01/11/2026,420"))[0].value, 7);
  const vcf = "BEGIN:VCARD\nFN:Sue Smith\nBDAY:1990-12-04\nEND:VCARD";
  const repo = createRepo(memoryBackend()); for (const r of dedupe(parseVcf(vcf), repo.all())) repo.save(r);
  assert.equal(dedupe(parseVcf(vcf), repo.all()).length, 0, "the same contacts file twice adds nothing");
  const [o] = fromEmail("Subject: Dispatched\nOn its way. Arriving Thursday. Return within 30 days of delivery.", { now: NOW });
  assert.equal(new Date(o.extra.returnBy).toDateString(), new Date(2027, 0, 2).toDateString());
  assert.equal(parseAmount("Pay rent £1250"), 1250);
});

// ---------- review fixes ----------
import { normaliseLayout as normLayout } from "../kit/life/widgets.js";
test("history: a shortened copy isn't rolled back over the full record; erasing an area takes its history too", () => {
  const repo = createRepo(memoryBackend());
  const r = repo.save({ id: "n", title: "Long", notes: "x".repeat(3000) });
  repo.save({ ...r, title: "Renamed" });
  const h = repo.history().find((x) => x.id === "n" && x.what === "changed");
  assert.equal(repo.rollback(h), false); assert.equal(repo.get("n").notes.length, 3000);
  repo.save({ id: "m", title: "Dentist", type: "appointment", domain: "health" });
  repo.eraseDomain("health");
  assert.ok(!repo.history().some((x) => x.id === "m"));
  assert.equal(repo.save({ id: "k", title: "Milk", type: "note" }).kind, "entity");
  assert.equal(repo.save({ id: "k", type: "shopping" }).kind, "actionable", "kind follows a new type");
  assert.equal(repo.save({ id: "k", domain: "health" }).private, true, "moving into a sensitive area makes it private");
  assert.ok(repo.save({ id: "k", status: "done" }).extra.doneAt);
});

test("the secure backend: no plaintext over a sealed record while locked, failed seals don't throw, half unlocks don't stick", async () => {
  const inner = memoryBackend(), sb = secureBackend(inner);
  const { keyring } = await createKeyring("correct horse battery staple", { iterations: 1000 });
  await sb.unlock(await unlockKeyring(keyring, "correct horse battery staple"));
  sb.put("p", rec({ id: "p", type: "sleep", domain: "health", value: 6, private: true })); await sb.flush();
  sb.lock();
  assert.throws(() => sb.put("p", rec({ id: "p", type: "sleep", domain: "health", value: 6, private: false })), /Unlock/);
  assert.ok(sb.keys().includes("p"), "sealed keys are listed for delete-all");
  await sb.unlock(await unlockKeyring(keyring, "correct horse battery staple"));
  // too big to seal is refused at once (nothing half-saved), and nothing is left failing in the background
  assert.throws(() => sb.put("big", rec({ id: "big", type: "sleep", domain: "health", private: true, notes: "y".repeat(3990), extra: { more: "z".repeat(12000) } })), /too long to encrypt/);
  assert.equal(await sb.flush(), 0); assert.equal(sb.failures().length, 0);
  // a seal that finishes after a newer write or a delete is dropped
  sb.put("o", rec({ id: "o", type: "sleep", domain: "health", private: true, notes: "x".repeat(5000) })); sb.del("o"); await sb.flush();
  assert.equal(inner.list().some((e) => e.key === "o"), false);
  const bad = memoryBackend(); bad.put("q", rec({ id: "q", type: "sleep", domain: "health", private: true, extra: { more: "z".repeat(13000) } }));
  const sb2 = secureBackend(bad); sb2.enable(true);
  // an old private record too big to seal doesn't block unlocking: it's left as it is and reported
  await sb2.unlock(await unlockKeyring(keyring, "correct horse battery staple"));
  assert.equal(sb2.isUnlocked(), true); assert.match(sb2.failures()[0].error, /too long to encrypt/);
  // locking straight after a save waits for its seal (nothing lost, nothing left in memory)
  sb2.put("late", rec({ id: "late", type: "sleep", domain: "health", private: true, value: 8 })); await sb2.lockWhenWritten();
  assert.ok(bad.list().find((e) => e.key === "late").value._enc); assert.equal(sb2.isUnlocked(), false);
});

test("the secure backend: a record too long to seal is reported as stored unencrypted, and clears once shortened", async () => {
  const { keyring } = await createKeyring("correct horse battery staple", { iterations: 1000 });
  const bad = memoryBackend(); bad.put("q", rec({ id: "q", title: "Long note", type: "sleep", domain: "health", private: true, extra: { more: "z".repeat(13000) } }));
  const sb = secureBackend(bad); sb.enable(true);
  await sb.unlock(await unlockKeyring(keyring, "correct horse battery staple"));
  assert.deepEqual(sb.failures().map((f) => [f.kind, f.title]), [["tooBig", "Long note"]]);
  assert.equal(await sb.flush(), 1, "a retry doesn't report it as saved");
  sb.put("q", rec({ id: "q", title: "Long note", type: "sleep", domain: "health", private: true, notes: "short now" }));
  assert.equal(await sb.flush(), 0); assert.equal(sb.failures().length, 0, "the warning goes once it's encrypted");
  assert.ok(bad.list().find((e) => e.key === "q").value._enc);
});

test("the secure backend: the too-long warning is rebuilt on unlock (another device may have fixed or deleted it)", async () => {
  const { keyring } = await createKeyring("correct horse battery staple", { iterations: 1000 });
  const inner = memoryBackend(); inner.put("q", rec({ id: "q", title: "Long", type: "sleep", domain: "health", private: true, extra: { more: "z".repeat(13000) } }));
  const sb = secureBackend(inner); sb.enable(true);
  await sb.unlock(await unlockKeyring(keyring, "correct horse battery staple"));
  assert.equal(sb.failures().length, 1);
  sb.lock(); inner.del("q");                                             // synced in: deleted on another device
  await sb.unlock(await unlockKeyring(keyring, "correct horse battery staple"));
  assert.equal(sb.failures().length, 0); assert.equal(await sb.flush(), 0);
});

test("the secure backend: locking refuses new private changes, retries failed seals, and says how many were lost", async () => {
  const { keyring } = await createKeyring("correct horse battery staple", { iterations: 1000 });
  const inner = memoryBackend(), sb = secureBackend(inner);
  await sb.unlock(await unlockKeyring(keyring, "correct horse battery staple"));
  // a record whose seal always fails (it can be measured once, then won't serialise again)
  let calls = 0; const poison = { ...rec({ id: "x", type: "sleep", domain: "health", private: true }), extra: { toJSON() { if (calls++) throw new Error("boom"); return {}; } } };
  sb.put("ok", rec({ id: "ok", type: "sleep", domain: "health", private: true, value: 7 }));
  sb.put("x", poison);
  const locking = sb.lockWhenWritten();
  assert.throws(() => sb.put("new", rec({ id: "new", type: "sleep", domain: "health", private: true, value: 5 })), /locking/, "no new private change starts once locking has");
  assert.equal(await locking, 1, "the change that couldn't be encrypted is counted, not dropped silently");
  assert.ok(calls >= 3, "it was retried before locking");
  assert.equal(sb.isUnlocked(), false); assert.equal(sb.failures().length, 0, "nothing private kept in memory once locked");
  assert.ok(inner.list().find((e) => e.key === "ok").value._enc, "the good save was stored");
  assert.equal(inner.list().some((e) => e.key === "new" || e.key === "x"), false);
});

test("the secure backend: while locking, a plain copy can't replace a private record or its save under way", async () => {
  const { keyring } = await createKeyring("correct horse battery staple", { iterations: 1000 });
  const inner = memoryBackend(), sb = secureBackend(inner);
  await sb.unlock(await unlockKeyring(keyring, "correct horse battery staple"));
  sb.put("old", rec({ id: "old", type: "sleep", domain: "health", private: true, value: 6 })); await sb.flush();
  sb.put("fresh", rec({ id: "fresh", type: "sleep", domain: "health", private: true, value: 8 }));   // its seal still under way
  const locking = sb.lockWhenWritten();
  for (const k of ["old", "fresh"]) assert.throws(() => sb.put(k, rec({ id: k, type: "sleep", domain: "health", private: false, value: 1 })), /locking/, k);
  sb.put("other", rec({ id: "other", type: "shopping", domain: "home", title: "Milk" }));             // unrelated plain records still save
  assert.equal(await locking, 0);
  for (const k of ["old", "fresh"]) assert.ok(inner.list().find((e) => e.key === k).value._enc, `${k} is still ciphertext`);
});

test("the secure backend: locked or locking, no private record is listed, a too-long plain one included", async () => {
  const { keyring } = await createKeyring("correct horse battery staple", { iterations: 1000 });
  const inner = memoryBackend(); inner.put("q", rec({ id: "q", title: "Long", type: "sleep", domain: "health", private: true, extra: { more: "z".repeat(13000) } }));
  inner.put("pub", rec({ id: "pub", title: "Milk", type: "shopping", domain: "home" }));
  const sb = secureBackend(inner); sb.enable(true);
  assert.deepEqual(sb.list().map((e) => e.key), ["pub"], "locked: the plain private record isn't shown");
  await sb.unlock(await unlockKeyring(keyring, "correct horse battery staple"));
  sb.put("p", rec({ id: "p", type: "sleep", domain: "health", private: true, value: 7 }));
  assert.ok(sb.list().some((e) => e.key === "q") && sb.list().some((e) => e.key === "p"));
  const locking = sb.lockWhenWritten();
  assert.deepEqual(sb.list().map((e) => e.key), ["pub"], "from the moment locking is asked for");
  await locking;
  assert.deepEqual(sb.list().map((e) => e.key).sort(), ["pub"]);
});

test("the secure backend: a store that fails can't hang the lock", async () => {
  const { keyring } = await createKeyring("correct horse battery staple", { iterations: 1000 });
  const inner = memoryBackend(), put0 = inner.put; let refuse = false;
  inner.put = (k, v) => { if (refuse && v?._enc) throw new Error("storage full"); return put0(k, v); };
  const sb = secureBackend(inner);
  await sb.unlock(await unlockKeyring(keyring, "correct horse battery staple"));
  refuse = true; sb.put("p", rec({ id: "p", type: "sleep", domain: "health", private: true, value: 7 }));
  assert.equal(await sb.lockWhenWritten(), 1, "the failed store is counted");
  assert.equal(sb.isUnlocked(), false);
});

test("changing the passphrase survives a lock during the wait", async () => {
  const { keyring } = await createKeyring("correct horse battery staple", { iterations: 1000 });
  const s = await unlockKeyring(keyring, "correct horse battery staple");
  const sealed = await sealRecord(s, rec({ id: "m", type: "sleep", domain: "health", private: true, value: 6 }));
  const changing = changePassphrase(s, "a brand new passphrase", { iterations: 1000 });
  s.masterRaw.fill(0); // what a lock does to the session meanwhile
  const kr2 = await changing;
  const s2 = await unlockKeyring(kr2, "a brand new passphrase");
  assert.equal((await openRecord(s2, sealed)).value, 6, "the new passphrase opens the real master, not zeros");
});

test("a long event is busy on every day of the range it covers, overnight ones split at midnight", () => {
  const r = rec({ id: "c", kind: "temporal", type: "event", title: "Conference", start: new Date(2026, 11, 1, 9).toISOString(), end: new Date(2026, 11, 20, 17).toISOString() });
  const b = eventBlocks(r, new Date(2026, 11, 15), "2026-12-29");
  assert.deepEqual(b.map((x) => x.day), ["2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18", "2026-12-19", "2026-12-20"]);
  assert.equal(b[0].start_min, 0); assert.equal(b.at(-1).end_min, 17 * 60);
  const n = eventBlocks(rec({ id: "n", kind: "temporal", type: "event", title: "Night", start: new Date(2026, 11, 1, 23, 30).toISOString(), end: new Date(2026, 11, 2, 9, 30).toISOString() }), new Date(2026, 10, 25), "2026-12-29");
  assert.deepEqual(n.map((x) => [x.day, x.start_min, x.end_min]), [["2026-12-01", 1410, 1440], ["2026-12-02", 0, 570]]);
  assert.equal(new Set(b.map((x) => x.id)).size, b.length, "every block has its own id");
});

test("automations: each occurrence fires once, added-record rules have a watermark", () => {
  const rule = makeRule({ on: "low_stock", then: { do: "shopping" }, enabled: true });
  const item = rec({ id: "i", type: "item", title: "Milk", stock: 0 });
  const [h1] = evaluate([rule], [item], { now: NOW });
  const again = evaluate([rule], [{ ...item, extra: { restockedAt: "2026-12-01T10:00:00.000Z" } }], { now: NOW, fired: new Set([h1.key]) });
  assert.equal(again.length, 1, "running out again after a restock is a new occurrence");
  const added = makeRule({ on: "added", then: { do: "tag", tag: "new" }, enabled: true, since: +NOW - 1000 });
  assert.equal(evaluate([added], [makeRecord({ title: "x" }, { now: +NOW })], { now: NOW }).length, 1);
  assert.equal(evaluate([added], [makeRecord({ title: "old" }, { now: +NOW - 864e5 })], { now: NOW }).length, 0);
});

test("dates and numbers from the review: overdue today, impossible dates, weekly habits, overlaps, money", () => {
  const r = radar([rec({ id: "a", title: "Was due", due: new Date(+NOW - 36e5).toISOString() })], { now: NOW });
  assert.equal(r[0].status, "critical");
  assert.equal(parseDay("31/02", NOW), null);
  const weekly = { recur: "weekly", created: +NOW - 30 * 864e5, log: [7, 14].map((d) => ({ at: new Date(+NOW - d * 864e5).toISOString(), done: true })) };
  assert.equal(consistency(weekly, { now: NOW }).pct, 100);
  assert.equal(consistency(weekly, { now: +NOW + 864e5 }).pct, 100, "a day later, still kept every week");
  const at = (h) => new Date(2026, 11, 1, h).toISOString();
  const cols = collisions({ records: [rec({ id: "A", type: "event", title: "A", start: at(9), end: at(17) }), rec({ id: "B", type: "event", title: "B", start: at(10), end: at(11) }), rec({ id: "C", type: "event", title: "C", start: at(12), end: at(13) })], now: NOW });
  assert.ok(cols.some((c) => /“A” and “C”/.test(c.headline)));
  const m = money([makeRecord({ type: "transaction", domain: "finance", title: "Salary", amount: 1000, extra: { income: true } }, { now: +NOW }), makeRecord({ type: "transaction", domain: "finance", title: "Tesco", amount: 100 }, { now: +NOW })], { now: NOW });
  assert.equal(m.spent, 100); assert.equal(m.savingsRate, 90);
  const c = completion([makeRecord({ title: "old", status: "done" }, { now: +NOW - 60 * 864e5 }), makeRecord({ title: "new" }, { now: +NOW })], { now: NOW });
  assert.ok(c.rate <= 100);
  assert.deepEqual(arrange(["travel", "education", "time"], { season: SEASONS.exams || Object.values(SEASONS)[0], mode: MODES.travel || MODES.normal }).order.length, 3);
  assert.equal(normLayout([{ id: "constructor" }]).some((w) => w.id === "constructor"), false);
});

test("receipts cover nested counts; weak passphrases are refused; debts that never clear say so", async () => {
  const r = await receipt({ op: "erase", domain: "x", counts: { records: { total: 3 } } });
  assert.equal(await verifyReceipt({ ...r, counts: { records: { total: 4 } } }), false);
  for (const p of ["abababababab", "qwertyuiop12", "aaaaaabbbbbb"]) assert.ok(passphraseProblem(p), p);
  assert.equal(passphraseProblem("correct horse battery staple"), null);
  assert.equal(debtPayoff({ amount: 1000, extra: { rate: 1, payment: 1 } }).months, null);
  assert.equal(payoffPlan([rec({ type: "debt", domain: "finance", title: "Card", amount: 500, extra: { rate: 20 } })]).interest, null);
});

import { travelBlocks as tb2 } from "../kit/life/depth.js";
import { commitmentsFrom as cf2 } from "../kit/life/onboarding.js";
import { parseCurrency } from "../kit/life/capture.js";
test("second review: repeats in their zone, exclusions after COUNT, same-day events, meridiems, weekdays, times, currency", () => {
  const ny = parseIcs("BEGIN:VEVENT\nDTSTART;TZID=America/New_York:20260301T090000\nRRULE:FREQ=WEEKLY;COUNT=2\nUID:z\nSUMMARY:W\nEND:VEVENT");
  assert.deepEqual(ny.map((e) => e.start), ["2026-03-01T14:00:00.000Z", "2026-03-08T13:00:00.000Z"], "09:00 New York both weeks, across DST");
  const ex = parseIcs("BEGIN:VEVENT\nDTSTART:20261201T090000Z\nRRULE:FREQ=DAILY;COUNT=2\nEXDATE:20261202T090000Z\nUID:e\nSUMMARY:E\nEND:VEVENT");
  assert.deepEqual(ex.map((e) => e.start), ["2026-12-01T09:00:00.000Z"]);
  const two = parseIcs("BEGIN:VEVENT\nDTSTART:20261201T090000Z\nSUMMARY:Standup\nEND:VEVENT\nBEGIN:VEVENT\nDTSTART:20261201T160000Z\nSUMMARY:Standup\nEND:VEVENT");
  assert.equal(dedupe(two, []).length, 2);
  assert.equal(fromHealthCsv(parseCsv("Date,Sleep Score\n01/11/2026,85")).length, 0);
  const w = cf2("Work Mon 9-5pm", { now: NOW })[0]; assert.equal(new Date(w.start).getHours(), 9); assert.equal(w.mins, 480);
  assert.equal(cf2("Monthly reporting at 6pm", { now: NOW }).length, 0);
  assert.equal(parseTime("at 25:00"), null); assert.equal(parseTime("11:90pm"), null); assert.equal(parseTime("14:00"), 840);
  assert.equal(parseCapture("flight Friday 2pm, bring gift", { now: NOW }).type, "booking");
  assert.equal(parseCapture("birthday card for Sue, Friday 2pm", { now: NOW }).type, "event");
  assert.equal(parseCurrency("Pay invoice $65"), "USD"); assert.equal(parseCurrency("£40"), "GBP");
});
test("second review: travel over midnight, snooze to tomorrow, tomorrow's search, planned dates in the calendar, history size", () => {
  const late = rec({ id: "l", type: "event", title: "Gig", start: new Date(2026, 11, 1, 22, 30).toISOString(), mins: 60, extra: { travel: 60 } });
  const parts = tb2([late]).filter((b) => b.title.startsWith("Travel from"));
  assert.deepEqual(parts.map((b) => [b.start_min, b.end_min]), [[1410, 1440], [0, 30]]);
  const far = rec({ id: "f", title: "Far", due: new Date(2026, 11, 20, 9).toISOString() });
  assert.equal(new Date(bulk([far], ["f"], "snoozeTo", 1, { now: NOW })[0].due).toDateString(), new Date(2026, 11, 1).toDateString(), "Tomorrow means tomorrow, not the day after its deadline");
  const today = rec({ id: "t", title: "Today", due: new Date(2026, 10, 30, 18).toISOString() }), tom = rec({ id: "m", title: "Tom", due: new Date(2026, 11, 1, 10).toISOString() });
  assert.deepEqual(search("tasks due tomorrow", [today, tom], { now: NOW }).items.map((r) => r.id), ["m"]);
  const planned = rec({ id: "p", title: "Planned", due: new Date(2026, 11, 10).toISOString(), extra: { block: { day: dayKey(new Date(2026, 11, 1)), start: 600, end: 660 } } });
  assert.ok(taskView([planned], "calendar", { now: NOW })[1].items.some((r) => r.id === "p"));
  const repo = createRepo(memoryBackend()); const big = repo.save({ id: "b", title: "Big", extra: { blob: "x".repeat(15000) } }); repo.save({ ...big, title: "Big 2" });
  const h = repo.history().find((x) => x.what === "changed"); assert.ok(JSON.stringify(h).length < 16000); assert.equal(repo.rollback(h), false);
});

test("follow-ups: purchase-relative returns, a receipt pasted twice, task statuses", () => {
  const [o] = fromEmail("Subject: Dispatched\nArriving Thursday. Return within 30 days after purchase.", { now: NOW });
  assert.equal(new Date(o.extra.returnBy).toDateString(), new Date(2026, 11, 30).toDateString());
  const mail = "Subject: Your receipt from Boots\nThanks for your order. You paid £12.50";
  const repo = createRepo(memoryBackend()); for (const r of dedupe(fromEmail(mail, { now: NOW }), repo.all())) repo.save(r);
  assert.equal(dedupe(fromEmail(mail, { now: NOW }), repo.all()).length, 0);
  const t = fromTaskCsv(parseCsv("Title,Status\nA,incomplete\nB,Complete\nC,done"));
  assert.deepEqual(t.map((x) => x.status), ["todo", "done", "done"]);
});
