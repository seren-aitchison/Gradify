// Seating plans, as plain functions (tests/seating.test.mjs). A plan is { cols, rows, layout: "rows" | "pairs" | "tables",
// table_size: 3 | 4 | 6, blocked: [[x, y], …], seats: [{ id, x, y, pin? }, …] }. The desks follow from the layout:
//   rows    every cell is a desk
//   pairs   two desks side by side, then an aisle, across the room
//   tables  blocks of 3 (3 by 1), 4 (2 by 2) or 6 (3 by 2) desks with a gap between them
// Cells in `blocked` are switched off (a pillar, a different room shape).
const SHAPE = { 3: [3, 1], 4: [2, 2], 6: [3, 2] };
const blockedSet = (plan) => new Set((plan.blocked || []).map(([x, y]) => `${x},${y}`));

/** The desks of a plan, each with the table or pair it belongs to ("" for a row layout). */
export function slots(plan) {
  const out = [], off = blockedSet(plan), [w, h] = SHAPE[plan.table_size] || SHAPE[4];
  for (let y = 0; y < plan.rows; y++) for (let x = 0; x < plan.cols; x++) {
    if (off.has(`${x},${y}`)) continue;
    if (plan.layout === "pairs") { if (x % 3 === 2) continue; out.push({ x, y, table: `${y}:${Math.floor(x / 3)}` }); }
    else if (plan.layout === "tables") { if (x % (w + 1) >= w || y % (h + 1) >= h) continue; out.push({ x, y, table: `${Math.floor(x / (w + 1))},${Math.floor(y / (h + 1))}` }); }
    else out.push({ x, y, table: "" });
  }
  return out;
}
export const isDesk = (plan, x, y) => slots(plan).some((s) => s.x === x && s.y === y);

/** Seats still valid after the room changed: on a desk, inside the room, one student a seat. */
export function tidy(plan) {
  const desks = new Set(slots(plan).map((s) => `${s.x},${s.y}`)), seen = new Set(), ids = new Set();
  return (plan.seats || []).filter((s) => desks.has(`${s.x},${s.y}`) && !seen.has(`${s.x},${s.y}`) && !ids.has(s.id) && (seen.add(`${s.x},${s.y}`), ids.add(s.id), true));
}

/** Everyone not pinned is moved to a random free desk; pinned students stay where they are. Whoever doesn't fit is left out (and counted). */
export function randomise(plan, students, rand = Math.random) {
  const shuffled = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const kept = tidy(plan).filter((s) => s.pin), taken = new Set(kept.map((s) => `${s.x},${s.y}`)), placed = new Set(kept.map((s) => s.id));
  const free = shuffled(slots(plan).filter((s) => !taken.has(`${s.x},${s.y}`))), people = shuffled(students.filter((s) => !placed.has(s.id)));
  const seats = [...kept]; let left = 0;
  for (const p of people) { const d = free.shift(); if (!d) { left++; continue; } seats.push({ id: p.id, x: d.x, y: d.y }); }
  return { seats, left };
}

/** Who sits at each pair or table, for printing: [{ name: "Table 1", members: ["Ada", "Bo"] }] */
export function groupsOf(plan, nicks) {
  const by = new Map(), table = new Map(slots(plan).map((s) => [`${s.x},${s.y}`, s.table]));
  for (const s of tidy(plan)) { const t = table.get(`${s.x},${s.y}`); if (!t) continue; (by.get(t) || by.set(t, []).get(t)).push(nicks.get(s.id) || "?"); }
  return [...by.entries()].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true })).map(([, members], i) => ({ name: `${plan.layout === "pairs" ? "Pair" : "Table"} ${i + 1}`, members: members.sort() }));
}

/** The plan as a CSV: one row per student with their seat (row from the front, seat from the left), pinned, and note. */
export function seatingCsv(plan, students) {
  const q = (v) => { v = String(v ?? ""); if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`; return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
  const at = new Map(tidy(plan).map((s) => [s.id, s]));
  const rows = students.map((s) => { const a = at.get(s.id); return [s.nick, a ? a.y + 1 : "", a ? a.x + 1 : "", a?.pin ? "pinned" : "", s.note || ""]; });
  return [["Student", "Row (from the front)", "Seat (from the left)", "Pinned", "Note"], ...rows].map((r) => r.map(q).join(",")).join("\r\n");
}
