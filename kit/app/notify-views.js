// Notifications on screen: the settings panel (Intelligence and Settings), the gentle "turn on reminders" ask, and
// the summary the open app's reminders work from. Rules: kit/intel/nudges.js. Delivery: kit/core/push.js.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { complete } from "../core/complete.js";
import { haptic } from "../core/haptics.js";
import { KINDS, prefsOf, adminTasks } from "../intel/nudges.js";
import { rhythmMap, eveningMinute } from "../intel/rhythm.js";
import { status, enable, disable, savePrefs, startLocalReminders } from "../core/push.js";
import { dayKey, DAY } from "../intel/memory.js";
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** The summary nudges are decided from, built from the live model (same shape the server builds from rows). */
export function summaryOf(m) {
  const nowMin = new Date().getHours() * 60 + new Date().getMinutes(), tomorrow = dayKey(Date.now() + DAY);
  const todayBlocks = m.blocks.filter((b) => b.day === m.today && !b.done && (b.cal || "study") === "study");
  const studiedToday = m.events.some((e) => (e.event === "flashcard_answered" || e.event === "study_session") && dayKey(Date.parse(e.at)) === m.today);
  // the days with learning in the last 21: how long since the last one, and when the learner usually starts
  const active = (e) => /answered|session|block_done/.test(e.event);
  const days = new Set(m.events.filter(active).map((e) => dayKey(Date.parse(e.at))));
  let awayDays = null; for (let k = 0; k < 400; k++) if (days.has(dayKey(Date.now() - k * DAY))) { awayDays = k; break; }
  const firsts = {}; for (const e of m.events.filter(active)) { const t = new Date(Date.parse(e.at)), d = dayKey(t), mm = t.getHours() * 60 + t.getMinutes(); if (Date.now() - t < 21 * DAY) firsts[d] = Math.min(firsts[d] ?? 1440, mm); }
  const starts = Object.values(firsts).sort((a, b) => a - b);
  const examIn = m.profile?.exam_date ? Math.round((Date.parse(`${m.profile.exam_date}T12:00`) - Date.parse(`${m.today}T12:00`)) / DAY) : null;
  return { dueCards: m.preds.dueCards, top: m.prio.items[0] ? { title: m.prio.items[0].title, mins: m.prio.items[0].mins } : null, todayBlocks,
    nextSession: todayBlocks.filter((b) => b.start_min >= nowMin).sort((a, b) => a.start_min - b.start_min)[0] || null,
    fading: m.preds.forgetting.filter((f) => f.days <= 1).map((f) => ({ name: f.name, key: f.key })), studiedToday,
    days14: [...days].filter((d) => d > dayKey(Date.now() - 14 * DAY)).length, awayDays, usualMinute: starts.length >= 3 ? starts[Math.floor(starts.length / 2)] : null,
    examIn, minutes: m.dailyMinutes,
    deadlinesTomorrow: m.blocks.filter((b) => b.day === tomorrow && ["exam", "deadline", "ext-exam", "ext-deadline"].includes(b.cal)),
    // the Opportunity Window: Life Admin tasks at the learner's usual evening time, from the Rhythm Map when it's learned
    admin: adminTasks(m.learner?.admin, { today: m.today, evening: eveningMinute(rhythmMap({ reviews: m.reviews || [] })) }) };
}
export function startReminders(getModel, prefs) { startLocalReminders(async () => summaryOf(await getModel()), prefs); }

export function notifyPanelHtml(m) {
  const p = prefsOf(m.intel.notify), st = status();
  return `<article class="panel glass notify" id="notifications" data-pane="control">
    <div class="panel-head"><div><h3>${icon("bell")} Notifications</h3><p class="sub">One a day at most, never in your quiet hours. Ignoring one costs nothing.</p></div>
      <label class="switch"><input type="checkbox" id="n-on" role="switch" ${p.on && st.ok && st.granted ? "checked" : ""} ${st.ok ? "" : "disabled"}><span class="sw-track lg" aria-hidden="true"><span class="sw-knob"></span></span><span class="sr-only">Notifications</span></label></div>
    ${st.ok ? `<p class="small muted">${st.push ? (m.storeMode === "cloud" ? "They reach this device even when Gradify is closed." : "Sign in to get them when Gradify is closed; until then they arrive while it's open.") : "They arrive while Gradify is open or in the background. Notifications when it's closed switch on once push is set up."}</p>` : `<p class="notify-why">${esc(st.why)}</p>`}
    <form id="n-form" class="notify-form ${p.on ? "" : "off"}">
      <ul class="notify-kinds">${Object.entries(KINDS).map(([k, v]) => `<li><label><input type="checkbox" name="k-${k}" ${p.kinds[k] ? "checked" : ""}><span><b>${v.label}</b><em>${v.what}</em></span></label></li>`).join("")}</ul>
      <div class="i-two"><label><span>Morning Door</span><select name="doorMinute"><option value="" ${p.doorMinute == null ? "selected" : ""}>Learn my time</option>${[6, 7, 8, 9, 10, 12].map((h) => `<option value="${h * 60}" ${p.doorMinute === h * 60 ? "selected" : ""}>${hhmm(h * 60)}</option>`).join("")}</select></label></div>
      <p class="small muted">"Learn my time" sends it a few minutes before you usually start, once Gradify has seen a few days.</p>
      <div class="i-two"><label><span>Quiet from</span><input type="time" name="quietFrom" value="${hhmm(p.quietFrom)}" step="900"></label><label><span>until</span><input type="time" name="quietTo" value="${hhmm(p.quietTo)}" step="900"></label></div>
      <button class="cp-pill dark" type="submit">Save</button>
    </form>
  </article>`;
}

export function wireNotify(view, m, ctx) {
  const on = view.querySelector("#n-on"), form = view.querySelector("#n-form");
  if (!on) return;
  const read = () => { const f = new FormData(form), t = (v) => { const [h, mm] = String(v).split(":").map(Number); return h * 60 + mm; };
    return { ...prefsOf(m.intel.notify), doorMinute: f.get("doorMinute") ? Number(f.get("doorMinute")) : null, digestHour: f.get("doorMinute") ? Math.floor(Number(f.get("doorMinute")) / 60) : prefsOf(m.intel.notify).digestHour, cap: 1, quietFrom: t(f.get("quietFrom")), quietTo: t(f.get("quietTo")), kinds: Object.fromEntries(Object.keys(KINDS).map((k) => [k, f.get(`k-${k}`) === "on"])) }; };
  on.addEventListener("change", async () => {
    haptic("select");
    const prefs = { ...read(), on: on.checked };
    try {
      if (on.checked) { const r = await enable(ctx.store, prefs); await ctx.saveIntel({ notify: prefs }); complete("Notifications on", { sub: r.push ? "Even when Gradify is closed." : "While Gradify is open." }); }
      else { await disable(ctx.store); await ctx.saveIntel({ notify: prefs }); ctx.toast("Notifications off."); }
      ctx.rerender();
    } catch (e) { on.checked = false; ctx.toast(esc(e.message)); }
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const prefs = { ...read(), on: on.checked };
    await ctx.saveIntel({ notify: prefs }); await savePrefs(ctx.store, prefs);
    complete("Saved", { sub: "Your notifications follow these settings." });
  });
}

// the ask, on Today: once, when notifications would help and haven't been decided
export function notifyAskHtml(m) {
  const st = status(), p = prefsOf(m.intel.notify);
  if (!st.ok || p.on || st.granted === undefined || (typeof Notification !== "undefined" && Notification.permission !== "default") || m.intel.notifyAsked) return "";
  return `<article class="notify-ask"><span class="notify-ico" aria-hidden="true">${icon("bell")}</span><div><b>Want Gradify to remind you?</b><span>One message a morning with today's plan. Never more than one a day, and ignoring it costs nothing.</span></div>
    <div class="row-actions"><button type="button" class="cp-pill dark" data-n-yes>Turn on</button><button type="button" class="cp-pill" data-n-no>Not now</button></div></article>`;
}
export function wireNotifyAsk(view, m, ctx) {
  view.querySelector("[data-n-yes]")?.addEventListener("click", async () => {
    try { const prefs = { ...prefsOf(m.intel.notify), on: true }; const r = await enable(ctx.store, prefs); await ctx.saveIntel({ notify: prefs, notifyAsked: true }); complete("Notifications on", { sub: r.push ? "Even when Gradify is closed." : "While Gradify is open." }); ctx.rerender(); }
    catch (e) { await ctx.saveIntel({ notifyAsked: true }); ctx.toast(esc(e.message)); ctx.rerender(); }
  });
  view.querySelector("[data-n-no]")?.addEventListener("click", async () => { await ctx.saveIntel({ notifyAsked: true }); ctx.rerender(); });
}
