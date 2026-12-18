// The seating-plan editor on a class page (kit/data/seating.js has the rules, tests/seating.test.mjs). Drag a student onto a
// desk (or choose a student, then a desk), several saved plans per class, room size and layout, desks you can switch off,
// pinned students, a private note per student, random seating that keeps pins, print and CSV.
import { esc } from "../core/text.js";
import { slots, tidy, randomise, groupsOf, seatingCsv } from "../data/seating.js";

const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs) ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const blank = (n = 1) => ({ id: null, name: `Plan ${n}`, cols: 10, rows: 6, layout: "rows", table_size: 4, blocked: [], seats: [] });

export async function seatingEditor(host, api, classId, askOk = async () => true) {
  if (!host) return;
  const data = await api.seatingList(classId);
  if (!data?.ok) { host.textContent = "Couldn't open the seating plans."; return; }
  const students = data.students, byId = new Map(students.map((s) => [s.id, s])), nicks = new Map(students.map((s) => [s.id, s.nick]));
  let plans = data.plans, plan = structuredClone(plans[0] || blank(1)), pick = null, editDesks = false, msg = "", dirty = false;
  const seatAt = (x, y) => plan.seats.find((s) => s.x === x && s.y === y);
  const draw = () => {
    plan.seats = tidy(plan);
    const desks = new Map(slots(plan).map((s) => [`${s.x},${s.y}`, s])), seated = new Set(plan.seats.map((s) => s.id)), loose = students.filter((s) => !seated.has(s.id));
    const sel = pick?.type === "seat" ? plan.seats.find((s) => s.id === pick.id) : null, tableHue = (t) => { let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
    host.innerHTML = `<form data-sp-room class="cl-inline"><label class="field" style="flex:1 1 150px"><span>Plan</span><select name="plan">${plans.map((p) => `<option value="${esc(p.id)}"${p.id === plan.id ? " selected" : ""}>${esc(p.name)}</option>`).join("")}${plan.id ? "" : `<option selected>${esc(plan.name)} (unsaved)</option>`}</select></label>
      <label class="field" style="flex:1 1 120px"><span>Name</span><input name="name" maxlength="40" value="${esc(plan.name)}"></label>
      <label class="field" style="flex:0 1 70px"><span>Seats across</span><input name="cols" type="number" min="2" max="16" value="${plan.cols}"></label>
      <label class="field" style="flex:0 1 70px"><span>Rows</span><input name="rows" type="number" min="1" max="12" value="${plan.rows}"></label>
      <label class="field" style="flex:1 1 130px"><span>Layout</span><select name="layout"><option value="rows"${plan.layout === "rows" ? " selected" : ""}>Rows</option><option value="pairs"${plan.layout === "pairs" ? " selected" : ""}>Pairs</option><option value="tables"${plan.layout === "tables" ? " selected" : ""}>Tables</option></select></label>
      ${plan.layout === "tables" ? `<label class="field" style="flex:0 1 100px"><span>Table of</span><select name="ts">${[3, 4, 6].map((n) => `<option${n === plan.table_size ? " selected" : ""}>${n}</option>`).join("")}</select></label>` : ""}</form>
      <p>${btn("Random seating", "data-sp-random")} ${btn("Clear unpinned", "data-sp-clear")} ${btn(editDesks ? "Done editing desks" : "Edit desks", `data-sp-desks aria-pressed="${editDesks}"`)} ${btn("New plan", "data-sp-new")} ${btn("Save a copy", "data-sp-copy")} ${plan.id ? btn("Delete this plan", "data-sp-del") : ""} ${btn("Save plan", "data-sp-save", true)}</p>
      <p class="sub" aria-live="polite">${esc(msg || (editDesks ? "Choose a desk to switch it off or on (an aisle, a pillar)." : "Drag a name onto a desk, or choose a name, then a desk. Choose a seated name to pin it, move it, or add a note."))}${dirty ? " Unsaved changes." : ""}</p>
      <p class="lg-chips" style="justify-content:flex-start" data-sp-loose>${loose.map((s) => `<button type="button" draggable="true" class="cl-chip${pick?.id === s.id ? " ok" : ""}" data-sp-stu="${esc(s.id)}" aria-pressed="${pick?.id === s.id}">${esc(s.nick)}</button>`).join("") || `<span class="sub">Everyone has a seat.</span>`}</p>
      <div class="cl-seats" role="grid" aria-label="Seating plan" style="display:grid;grid-template-columns:repeat(${plan.cols},minmax(0,1fr));gap:4px;margin:8px 0"><div style="grid-column:1/-1;text-align:center;font-size:12px;opacity:.6">Front of the room</div>
      ${Array.from({ length: plan.rows * plan.cols }, (_, n) => { const x = n % plan.cols, y = Math.floor(n / plan.cols), d = desks.get(`${x},${y}`), s = d && seatAt(x, y), nick = s && nicks.get(s.id);
        if (!d) return editDesks ? `<button type="button" role="gridcell" data-sp-cell="${x},${y}" aria-label="Row ${y + 1}, seat ${x + 1}: no desk. Choose to add one" style="min-height:44px;border-radius:10px;border:1px dashed var(--line,rgba(127,127,127,.4));background:transparent;color:inherit;opacity:.5">+</button>` : `<span role="presentation" style="min-height:44px"></span>`;
        const hue = d.table ? tableHue(d.table) : null;
        return `<button type="button" role="gridcell" data-sp-cell="${x},${y}"${s ? ` draggable="true" data-sp-seated="${esc(s.id)}"` : ""} aria-label="Row ${y + 1}, seat ${x + 1}${s ? `: ${esc(nick)}${s.pin ? ", pinned" : ""}` : ", empty"}" style="min-height:44px;padding:2px;border-radius:10px;border:${sel && sel.id === s?.id ? "2px solid var(--accent,#4641ff)" : "1px solid var(--line,rgba(127,127,127,.3))"};background:${s ? "color-mix(in oklab,var(--accent,#4641ff) 14%,var(--panel,#fff))" : hue != null ? `hsl(${hue} 60% 60% / .12)` : "transparent"};color:inherit;font:inherit;font-size:12px;overflow:hidden;text-overflow:ellipsis">${s ? `${s.pin ? "📌 " : ""}${esc(nick)}` : ""}</button>`; }).join("")}</div>
      ${sel ? `<form data-sp-note class="cl-inline"><b>${esc(nicks.get(sel.id))}</b> ${btn(sel.pin ? "Unpin" : "Pin to this seat", "data-sp-pin")} ${btn("Remove from seat", "data-sp-unseat")}<label class="field"><span>Private note (a seating need or preference)</span><input name="n" maxlength="200" value="${esc(byId.get(sel.id)?.note || "")}"></label>${btn("Save note", 'type="submit"')}</form>` : ""}
      <p>${btn("Print the plan", "data-sp-print")} ${btn("Download (CSV)", "data-sp-csv")}</p>`;
  };
  const touch = (m = "") => { dirty = true; msg = m; draw(); };
  const place = (id, x, y) => {   // move or seat a student; whoever was there goes back to the list; a pinned seat is never taken
    const there = seatAt(x, y); if (there && there.pin) { msg = `${nicks.get(there.id)} is pinned to that seat. Unpin first.`; draw(); return; }
    const mine = plan.seats.find((s) => s.id === id); if (mine?.pin) { msg = `${nicks.get(id)} is pinned. Unpin first to move them.`; draw(); return; }
    plan.seats = plan.seats.filter((s) => s.id !== id && !(s.x === x && s.y === y)); plan.seats.push({ id, x, y }); pick = { type: "seat", id }; touch();
  };
  const room = (f) => { plan.name = f.name.value.trim() || plan.name; plan.cols = Math.max(2, Math.min(16, Number(f.cols.value) || plan.cols)); plan.rows = Math.max(1, Math.min(12, Number(f.rows.value) || plan.rows)); plan.layout = f.layout.value; if (f.ts) plan.table_size = Number(f.ts.value); plan.blocked = plan.blocked.filter(([x, y]) => x < plan.cols && y < plan.rows); };
  const save = async (asCopy = false) => {
    const body = asCopy || !plan.id ? null : plan.id, name = asCopy ? `${plan.name} (copy)`.slice(0, 40) : plan.name;
    const r = await api.seatingSave(classId, body, name, plan.cols, plan.rows, plan.layout, plan.table_size, plan.blocked, plan.seats);
    if (!r?.ok) { msg = r?.reason === "limit" ? "That's 10 plans: delete one first." : "Couldn't save that plan. Check the room size and seats."; draw(); return; }
    const fresh = await api.seatingList(classId); plans = fresh.plans || plans; plan = structuredClone(plans.find((p) => p.id === r.id) || plan); dirty = false; msg = "Saved."; draw();
  };
  host.onchange = (e) => {
    const f = e.target.closest("[data-sp-room]"); if (!f) return;
    if (e.target.name === "plan") { const p = plans.find((x) => x.id === e.target.value); if (p) { plan = structuredClone(p); pick = null; dirty = false; msg = ""; draw(); } return; }
    const before = plan.seats.length; room(f); const lost = before - tidy(plan).length; plan.seats = tidy(plan);
    touch(lost ? `${lost} student${lost === 1 ? "" : "s"} lost a desk in the new layout and went back to the list.` : "");
  };
  host.onsubmit = async (e) => {
    const f = e.target.closest("[data-sp-note]"); if (!f) return; e.preventDefault();
    const r = await api.seatNote(pick.id, f.n.value); if (r?.ok) { byId.get(pick.id).note = f.n.value.trim() || null; msg = "Note saved."; } else msg = "Couldn't save the note."; draw();
  };
  host.onclick = async (e) => {
    const t = (sel) => e.target.closest(sel);
    if (t("[data-sp-room]")) return;
    if (t("[data-sp-save]")) return save(false);
    if (t("[data-sp-copy]")) return save(true);
    if (t("[data-sp-new]")) { plan = blank(plans.length + 1); plan.seats = []; pick = null; dirty = true; msg = "A new, empty plan. Save it when you're ready."; return draw(); }
    if (t("[data-sp-del]")) { if (await askOk("Delete this plan?", `"${plan.name}" is removed. Your other plans stay.`, "Delete")) { await api.seatingDelete(plan.id); const fresh = await api.seatingList(classId); plans = fresh.plans || []; plan = structuredClone(plans[0] || blank(1)); pick = null; dirty = false; msg = "Deleted."; draw(); } return; }
    if (t("[data-sp-random]")) { const r = randomise(plan, students); plan.seats = r.seats; pick = null; return touch(r.left ? `${r.left} student${r.left === 1 ? "" : "s"} didn't fit: add desks or rows.` : "Shuffled. Pinned students stayed put."); }
    if (t("[data-sp-clear]")) { plan.seats = plan.seats.filter((s) => s.pin); pick = null; return touch(); }
    if (t("[data-sp-desks]")) { editDesks = !editDesks; pick = null; msg = ""; return draw(); }
    if (t("[data-sp-pin]")) { const s = plan.seats.find((x) => x.id === pick?.id); if (s) { s.pin = !s.pin; if (!s.pin) delete s.pin; touch(); } return; }
    if (t("[data-sp-unseat]")) { plan.seats = plan.seats.filter((x) => x.id !== pick?.id || x.pin); pick = null; return touch(); }
    const stu = t("[data-sp-stu]"); if (stu) { pick = pick?.id === stu.dataset.spStu ? null : { type: "student", id: stu.dataset.spStu }; msg = ""; return draw(); }
    const cell = t("[data-sp-cell]");
    if (cell) {
      const [x, y] = cell.dataset.spCell.split(",").map(Number);
      if (editDesks) { const k = plan.blocked.findIndex(([bx, by]) => bx === x && by === y); const on = slots(plan).some((s) => s.x === x && s.y === y); if (on) plan.blocked.push([x, y]); else if (k >= 0) plan.blocked.splice(k, 1); else { msg = "That cell is an aisle in this layout."; return draw(); } return touch(); }
      const here = seatAt(x, y);
      if (pick?.type === "student") return place(pick.id, x, y);
      if (pick?.type === "seat" && !here) return place(pick.id, x, y);
      if (here) { pick = { type: "seat", id: here.id }; msg = ""; return draw(); }
      return;
    }
    if (t("[data-sp-csv]")) return import("../ui/quick-actions.js").then(({ download }) => download(`gradify-seating-${plan.name.replace(/[^\w-]+/g, "-")}.csv`, `\ufeff${seatingCsv(plan, students)}`, "text/csv"));
    if (t("[data-sp-print]")) {
      const w = window.open("", "_blank"); if (!w) return; const at = new Map(plan.seats.map((s) => [`${s.x},${s.y}`, s])), desks = new Map(slots(plan).map((s) => [`${s.x},${s.y}`, s])), groups = plan.layout === "rows" ? [] : groupsOf(plan, nicks);
      w.document.write(`<!doctype html><title>Seating: ${esc(plan.name)}</title><body style="font:14px system-ui;margin:16px"><h2>${esc(plan.name)}</h2><p style="text-align:center">Front of the room</p><table style="border-collapse:collapse;width:100%;table-layout:fixed">${Array.from({ length: plan.rows }, (_, y) => `<tr>${Array.from({ length: plan.cols }, (_, x) => { const s = at.get(`${x},${y}`); return desks.has(`${x},${y}`) ? `<td style="border:1px solid #888;height:48px;text-align:center">${s ? `${s.pin ? "📌 " : ""}${esc(nicks.get(s.id) || "")}` : ""}</td>` : `<td style="height:48px"></td>`; }).join("")}</tr>`).join("")}</table>${groups.length ? `<h3>${plan.layout === "pairs" ? "Pairs" : "Tables"}</h3><ul>${groups.map((g) => `<li><b>${esc(g.name)}:</b> ${g.members.map(esc).join(", ")}</li>`).join("")}</ul>` : ""}`); w.document.close(); w.print();
    }
  };
  // drag and drop: a name, or a seated name, onto a desk; drop on the list to unseat
  host.ondragstart = (e) => { const s = e.target.closest("[data-sp-stu],[data-sp-seated]"); if (!s) return; e.dataTransfer.setData("text/plain", s.dataset.spStu || s.dataset.spSeated); e.dataTransfer.effectAllowed = "move"; };
  host.ondragover = (e) => { if (e.target.closest("[data-sp-cell],[data-sp-loose]")) e.preventDefault(); };
  host.ondrop = (e) => {
    const id = e.dataTransfer.getData("text/plain"); if (!byId.has(id)) return;
    const cell = e.target.closest("[data-sp-cell]"), loose = e.target.closest("[data-sp-loose]");
    if (cell && !editDesks) { e.preventDefault(); const [x, y] = cell.dataset.spCell.split(",").map(Number); if (slots(plan).some((s) => s.x === x && s.y === y)) place(id, x, y); }
    else if (loose) { e.preventDefault(); const s = plan.seats.find((x) => x.id === id); if (s && !s.pin) { plan.seats = plan.seats.filter((x) => x.id !== id); pick = null; touch(); } }
  };
  draw();
}
