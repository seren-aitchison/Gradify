// Gradify Life (kit/life/): the one engine every area of a life feeds. docs/product/LIFEOS.md
import { test } from "node:test";
import assert from "node:assert/strict";
import { DOMAINS, TYPES, STATUS, domainOf, isSensitive } from "../kit/life/domains.js";
import { makeRecord, link, neighbourhood, filter, createRepo, memoryBackend, lifeBackend, KINDS } from "../kit/life/model.js";
import { parseCapture, parseDay, parseTime, parseDuration, parseAmount, scrub, describeCapture } from "../kit/life/capture.js";
import { capacity, freeWindows, findSlot, rank, planItems, toBlockRow, dayKey } from "../kit/life/schedule.js";
import { radar, collisions, briefing, cardSummary, balance, minutesByDomain, weeklyReview, forecast, consistency, resetPlan, timeline, ask, nextBirthday } from "../kit/life/intel.js";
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
  assert.ok(b.notice.some((n) => /gap today/.test(n)));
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
