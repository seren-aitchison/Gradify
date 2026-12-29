// Gradify Learn, parent view: one-time code, no account. Story and events, messages with the teacher, reports,
// memories, and home points and goals. Several children switch at the top.
import * as U from "./common.js";
import { ATTENDANCE, ICONS, summarize, trend, donutSvg, goalProgress, isQuiet, upcoming, total } from "./rules.js";
import { avatarSvg } from "./avatar.js";
import { askText, confirmDestructive } from "../ui/overlay.js";

const { esc, btn, ok, empty, wire } = U;
const KEY = "gradify.learn.parent";   // [{ token, child }]
const TABS = [["story", "Story and events"], ["messages", "Messages"], ["reports", "Reports"], ["memories", "Memories"], ["home", "Home points"]];
const state = { at: 0, from: "", to: "" };

export async function parent(root, [tab = "story", arg = ""], alive) {
  let kids = U.stored(KEY, []);
  const joinForm = (code = "") => `<form data-form="join" class="ln-row"><input name="code" maxlength="8" required value="${esc(code)}" placeholder="Family code" aria-label="Family code" autocapitalize="characters"><input name="name" maxlength="60" required placeholder="Your name, e.g. Jo (Sam's mum)" aria-label="Your name"><button class="btn btn-primary">Join</button></form>`;
  const join = async (f) => {
    const r = await U.anon("learn_parent", { p_token: "", p_action: "join", p: f });
    if (!ok(r)) return;
    const h = await U.anon("learn_parent", { p_token: r.token, p_action: "home", p: {} });
    kids = [...kids, { token: r.token, child: h.child || "My child" }]; U.store_(KEY, kids); state.at = kids.length - 1;
    location.hash = "#/parent/story";
  };
  if (tab === "join" || !kids.length) {
    root.innerHTML = `<section class="ln-card"><h1>Parent or carer</h1><p>Ask your child's teacher for a family code. No account needed, and nobody sees your phone number or email.</p>${joinForm(arg)}
      <p><a href="#/revision">Follow your child's own revision instead</a></p>
      <p class="ln-meta">By joining, you'll see your own child's points, attendance and approved work, and the class's posts.</p></section>`;
    return void wire(root, { forms: { join } });
  }
  state.at = Math.min(state.at, kids.length - 1);
  const token = kids[state.at].token;
  const P = (action, p = {}) => U.anon("learn_parent", { p_token: token, p_action: action, p });
  const h = await P("home");
  if (!alive()) return;
  const reload = () => parent(root, [tab], alive);
  const drop = () => { kids.splice(state.at, 1); state.at = 0; U.store_(KEY, kids); reload(); };
  if (!h?.ok) {
    root.innerHTML = `<section class="ln-card"><h1>${esc(kids[state.at].child)}</h1><p>${esc(U.why(h))}</p>${h?.reason === "missing" || h?.reason === "closed" ? btn("Remove from this device", "drop") : ""}</section>`;
    return void wire(root, { acts: { drop } });
  }
  const lang = U.stored("gradify.learn.lang", "en"), theme = h.theme || "monsters", quiet = isQuiet(h.quiet_from, h.quiet_to);
  const home = { skills: [], goals: [], log: [], ...h.home };
  const saveHome = async () => { if (ok(await P("home_save", { home }))) reload(); };
  const changes = { child: (v) => { state.at = Number(v); reload(); }, lang: (v) => { U.store_("gradify.learn.lang", v); U.translate(root, v); } };
  const acts = { media: (d, b) => U.showMedia(b, (id) => P("media", { id })) };
  const forms = { join };
  const show = (html) => {
    root.innerHTML = `<div class="ln-row ln-spread"><div class="ln-row">${avatarSvg(h.avatar, h.child, theme, 72)}<div><h1>${esc(h.child)}</h1><p class="ln-meta">${esc(h.class)}</p></div></div>
      <div class="ln-row">${kids.length > 1 ? `<label>Child <select data-change="child">${kids.map((k, i) => `<option value="${i}" ${i === state.at ? "selected" : ""}>${esc(k.child)}</option>`).join("")}</select></label>` : ""}${U.langPicker(lang)}</div></div>
      ${U.tabs(TABS.map(([id, l]) => [id, id === "messages" && h.unread ? `${l} (${h.unread})` : l]), tab, "parent")}${html}
      <details class="ln-card"><summary>Another child, or leave this class</summary>${joinForm()}<p>${btn(`Download ${esc(h.child)}'s data`, "export")} ${btn(`Stop following ${esc(h.child)}`, "leave")}</p></details>`;
    wire(root, { acts, forms, changes });
    if (lang !== "en") U.translate(root, lang);
  };
  acts.export = () => U.downloadData(token);
  acts.leave = async () => { if (await confirmDestructive({ title: `Stop following ${h.child}?`, body: "You'd need a new code from the teacher to come back.", confirm: "Leave" })) { if (ok(await P("leave"))) drop(); } };

  if (tab === "messages") {
    const r = await P("thread");
    if (!alive() || !ok(r)) return;
    forms.send = async (f) => { if (ok(await P("send", f), "Sent.")) reload(); };
    show(`${quiet ? `<p class="ln-note">It's outside the teacher's working hours (quiet from ${esc(h.quiet_from)} to ${esc(h.quiet_to)}). You can still send; expect a reply later.</p>` : ""}${U.threadHtml(r, false)}
      <form data-form="send" class="ln-card"><label class="ln-field">Message the teacher<textarea name="body" rows="2" maxlength="1500" required></textarea></label><button class="btn btn-primary btn-sm">Send</button></form>`);
  } else if (tab === "reports") {
    const range = { from: state.from, to: state.to }, sum = summarize(h.points, range), weeks = trend(h.points, U.today()), max = Math.max(1, ...weeks.map((w) => w.positive + w.needs));
    const att = h.attendance.filter((a) => (!state.from || a.day >= state.from) && (!state.to || a.day <= state.to));
    changes.from = (v) => { state.from = v; reload(); }; changes.to = (v) => { state.to = v; reload(); };
    acts.print = () => print();
    show(`<div class="ln-row"><label>From <input type="date" data-change="from" value="${state.from}"></label><label>To <input type="date" data-change="to" value="${state.to}"></label>${btn("Print", "print")}</div>
      <section class="ln-card ln-row">${donutSvg(sum.positive, sum.needs)}<div><h2>${sum.net} points</h2><ul class="ln-list">${sum.bySkill.map((k) => `<li><span>${esc(k.icon)} ${esc(k.label)}</span><b>${k.value > 0 ? "+" : ""}${k.value}</b></li>`).join("")}</ul></div></section>
      <section class="ln-card"><h2>Last 8 weeks</h2><div class="ln-bars">${weeks.map((w) => `<div title="Week from ${w.from}: ${w.positive} positive, ${w.needs} needs work"><i style="height:${(w.needs / max) * 100}px;background:#f97316"></i><i style="height:${(w.positive / max) * 100}px;background:#16a34a"></i><span>${w.from.slice(5)}</span></div>`).join("")}</div></section>
      <section class="ln-card"><h2>Attendance</h2><p>${Object.entries(ATTENDANCE).map(([k, l]) => `${l}: ${att.filter((a) => a.status === k).length}`).join(" · ")}</p><ul class="ln-list">${att.slice(0, 20).map((a) => `<li><span>${esc(a.day)}</span><b>${ATTENDANCE[a.status]}</b></li>`).join("")}</ul></section>`);
  } else if (tab === "memories") {
    const items = [...h.work.map((w) => ({ at: w.at, html: U.workCard(w) })), ...h.posts.filter((p) => p.media && !p.school).map((p) => ({ at: p.at, html: `<article class="ln-card"><p class="ln-meta">Class story · ${esc(U.when(p.at))}</p><p class="ln-pre" data-tr>${esc(p.body)}</p>${U.mediaButton(p.media)}</article>` }))].sort((a, b) => b.at.localeCompare(a.at));
    const months = new Map(); for (const x of items) { const m = new Date(x.at).toLocaleDateString(undefined, { month: "long", year: "numeric" }); months.set(m, [...(months.get(m) || []), x.html]); }
    acts.print = () => print();
    show(items.length ? `<p>${btn("Print or save as PDF", "print")}</p>${[...months].map(([m, list]) => `<h2>${esc(m)}</h2><div class="ln-grid">${list.join("")}</div>`).join("")}` : empty("Approved work and class photos collect here through the year."));
  } else if (tab === "home") {
    Object.assign(acts, {
      give: (d) => { const s = home.skills[d.i]; home.log = [{ label: s.label, icon: s.icon, value: s.value, at: new Date().toISOString() }, ...home.log].slice(0, 300); saveHome(); },
      unskill: (d) => { home.skills.splice(d.i, 1); saveHome(); }, ungoal: (d) => { home.goals.splice(d.i, 1); saveHome(); },
      undo: () => { home.log.shift(); saveHome(); },
      starter: () => { home.skills = [{ label: "Reading", icon: "📚", value: 1 }, { label: "Tidied up", icon: "🧹", value: 1 }, { label: "Bedtime routine", icon: "⏰", value: 1 }, { label: "Kind to family", icon: "💛", value: 1 }]; saveHome(); },
    });
    forms.homeskill = (f) => { if (home.skills.length >= 20) return U.toast("Twenty is the most."); home.skills.push({ label: f.label.slice(0, 40), icon: f.icon, value: Number(f.value) || 1 }); saveHome(); };
    forms.goal = (f) => { if (home.goals.length >= 10) return U.toast("Ten is the most."); home.goals.push({ reward: f.reward.slice(0, 60), target: Math.max(1, Number(f.target) || 10), since: new Date().toISOString() }); saveHome(); };
    show(`<section class="ln-card"><h2>${total(home.log)} home points</h2><div class="ln-row">${home.skills.map((s, i) => `<span class="ln-row">${btn(`${esc(s.icon)} ${esc(s.label)} ${s.value > 0 ? "+" : ""}${s.value}`, "give", `data-i="${i}"`)}${btn("×", "unskill", `data-i="${i}" aria-label="Remove ${esc(s.label)}"`)}</span>`).join("") || btn("Add starter routines", "starter")}</div>
        <form data-form="homeskill" class="ln-row"><select name="icon" aria-label="Icon">${ICONS.map((i) => `<option>${i}</option>`).join("")}</select><input name="label" maxlength="40" required placeholder="Routine or habit" aria-label="Routine or habit"><input type="number" name="value" value="1" min="-10" max="10" aria-label="Points"><button class="btn btn-ghost btn-sm">Add</button></form></section>
      <section class="ln-card"><h2>Reward goals</h2><ul class="ln-list">${home.goals.map((g, i) => { const p = goalProgress(g, home.log); return `<li><span>${esc(g.reward)} <progress max="${p.of}" value="${Math.max(0, p.done)}"></progress> ${p.done} of ${p.of}${p.done >= p.of ? " · Reached!" : ""}</span>${btn("Remove", "ungoal", `data-i="${i}"`)}</li>`; }).join("")}</ul>
        <form data-form="goal" class="ln-row"><input name="reward" maxlength="60" required placeholder="Reward, e.g. Film night" aria-label="Reward"><input type="number" name="target" min="1" max="1000" value="10" aria-label="Points needed"><button class="btn btn-primary btn-sm">Add goal</button></form></section>
      <section class="ln-card"><h2>At home, recently</h2>${home.log.length ? `<ul class="ln-list">${home.log.slice(0, 20).map((l) => `<li><span>${esc(l.icon)} ${esc(l.label)} <span class="ln-meta">${esc(U.when(l.at))}</span></span><b>${l.value > 0 ? "+" : ""}${l.value}</b></li>`).join("")}</ul>${btn("Undo the last one", "undo")}` : empty("Nothing yet.")}</section>`);
  } else {
    const next = upcoming(h.posts, U.today()), tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
    const respond = async (d, value = d.value) => { if (ok(await P("respond", { id: d.id, kind: d.kind, value }), d.kind === "report" ? "Reported to the teacher." : "")) reload(); };
    Object.assign(acts, {
      respond: (d) => respond(d, d.kind === "like" ? "" : d.value), ics: (d) => U.downloadEvent(h.posts, d.id),
      comment: async (d) => { const value = await askText({ title: "Comment", multiline: true, confirm: "Post" }); if (value) respond({ id: d.id, kind: "comment" }, value); },
    });
    show(`${next.filter((p) => p.data.date <= tomorrow).map((p) => `<p class="ln-note">Reminder: ${esc(p.body.slice(0, 80))} is ${p.data.date === U.today() ? "today" : "tomorrow"}.</p>`).join("")}
      ${next.length ? `<section class="ln-card"><h2>Coming up</h2><ul class="ln-list">${next.map((p) => `<li><span>${esc(p.data.date)} · <span data-tr>${esc(p.body.slice(0, 80))}</span></span>${btn("Add to calendar", "ics", `data-id="${p.id}"`)}</li>`).join("")}</ul></section>` : ""}
      ${U.feedHtml(h.posts, { canComment: h.comments })}`);
  }
}
