// What Gradify Pro would do with the pack a learner has just made (docs/STRATEGY-BUILD-PLAN.md 1.6 and 1.7): the
// contextual Pro prompt, the reverse trial that it offers, and the exam-season prompt on Today.
//
// Rules from the strategy decisions, which the tests hold:
//   - shown at the moment of value (a pack of 3 or more checked cards), about that pack, never as a generic advert;
//   - honest: real dates from the learner's own cards and exam date, no invented readiness number, no fake urgency;
//   - the reverse trial is 7 days, no card, and ends by itself; the free plan is always named as staying;
//   - a "Not now" rests it for 7 days.
// Pure functions first; the page wiring is at the bottom.

export const TRIAL = 7;
const DAY = 864e5;
const iso = (d) => new Date(d).toISOString().slice(0, 10);
const nice = (d) => new Date(`${iso(d)}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
/** whole days from `from` to the date `to` (YYYY-MM-DD), by calendar day */
export const daysUntil = (to, from = new Date()) => (to ? Math.round((new Date(`${to}T12:00:00`) - new Date(`${iso(from)}T12:00:00`)) / DAY) : null);

/**
 * The plan Pro would make for this pack: new cards spread over daily sessions, each card coming back after 1, 3 and
 * 7 days (the spacing Smart Plan starts from), finishing before the exam when there is one.
 * @param {number} n cards in the pack  @param {{ examDate?: string|null, minutes?: number, today?: Date }} o
 */
export function packPlan(n, { examDate = null, minutes = 25, today = new Date() } = {}) {
  const left = daysUntil(examDate, today);
  const room = left && left > 0 ? left : null;
  // about 3 new cards per 10 minutes, at least 5 a day; squeezed so every card is met with a week to spare when it can be
  let perDay = Math.max(5, Math.round((minutes / 10) * 3));
  if (room && room > 8) perDay = Math.max(perDay, Math.ceil(n / Math.max(1, room - 7)));
  const learnDays = Math.max(1, Math.ceil(n / perDay));
  const start = new Date(`${iso(today)}T12:00:00`);
  const at = (k) => new Date(start.getTime() + k * DAY);
  const sessions = [...new Set(Array.from({ length: learnDays }, (_, i) => [i, i + 1, i + 3, i + 7]).flat())].sort((a, b) => a - b);
  const before = room ? sessions.filter((k) => k < room) : sessions;
  return {
    perDay, learnDays, sessions: before.length,
    first: before.slice(0, 3).map((k) => nice(at(k))),
    allMet: nice(at(learnDays - 1)),
    examIn: room, examDay: room ? nice(at(room)) : null,
    fits: !room || learnDays + 7 <= room,
  };
}

/** A timed test from this pack: up to 20 questions, about 45 seconds each. */
export function packExam(n) {
  const q = Math.min(20, Math.max(0, n));
  return { questions: q, minutes: Math.max(5, Math.ceil((q * 45) / 60)) };
}

/**
 * Whether to show the pack prompt, and which offer it carries.
 * @param {{ onSale: boolean, enforced: boolean, plan: string, cloud: boolean, cards: number, trialUsed?: boolean, trialEnds?: string|null, restedAt?: number, now?: number }} s
 * @returns {null | "trial" | "buy"}
 */
export function packOffer(s) {
  const now = s.now ?? Date.now();
  if (!s.onSale || !s.enforced || s.plan !== "free" || !s.cloud || s.cards < 3) return null;
  if (s.restedAt && now - s.restedAt < 7 * DAY) return null;
  return s.trialUsed ? "buy" : "trial";
}

/**
 * The exam-season line for Today: an exam between 1 day and 6 weeks away, for someone on Free, rested 7 days after
 * "Not now". It names the exam date from the learner's profile and says what the time is good for; it never counts
 * down to a sale (the count is to their own exam, which they set).
 */
export function examSeason(s) {
  const now = s.now ?? Date.now(), left = daysUntil(s.examDate, new Date(now));
  if (!s.onSale || !s.enforced || s.plan !== "free" || !s.cloud || left === null || left < 1 || left > 42) return null;
  if (s.restedAt && now - s.restedAt < 7 * DAY) return null;
  const weeks = Math.round(left / 7);
  const when = left < 10 ? `${left} day${left === 1 ? "" : "s"}` : `${weeks} week${weeks === 1 ? "" : "s"}`;
  // the date the learner gave (profiles.exam_date), named, so the line is about their exam and nobody else's
  const day = new Date(`${s.examDate}T12:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  return { left, day, title: `Your exam is in ${when}`, dateLine: `The exam date in your profile is ${day}.`, line: `That's time for ${Math.max(1, Math.floor(left / 7))} timed mock${left >= 14 ? "s" : ""} and a readiness forecast that tells you which topics to spend it on. Both are in Gradify Pro.`, offer: s.trialUsed ? "buy" : "trial" };
}

/** "Pro trial: 5 days left" while the reverse trial runs (whole days, rounding up; never shows 0). */
export function trialLine(ends, now = Date.now()) {
  if (!ends) return null;
  const ms = new Date(ends).getTime() - now;
  if (ms <= 0) return null;
  const d = Math.ceil(ms / DAY);
  return { days: d, line: d === 1 ? "Your Pro trial ends tomorrow. It goes back to Free on its own: nothing to cancel." : `Pro trial: ${d} days left. It goes back to Free on its own: nothing to cancel.` };
}

/** The pack prompt's markup. deps: { icon, esc, price } */
export function packPreviewHtml({ n, title, offer, plan, exam, first }, { icon, esc, price }) {
  const p = plan, rows = [
    ["calendar", "Smart Plan dates", p.examIn
      ? `${p.fits ? "All" : "As many as fit of the"} ${n} cards met by ${esc(p.allMet)}, then ${p.sessions} short sessions before your exam on ${esc(p.examDay)}. First three: ${p.first.map(esc).join(", ")}.`
      : `All ${n} cards met by ${esc(p.allMet)}, in ${p.learnDays} day${p.learnDays === 1 ? "" : "s"}, each one back just before you'd forget it. First three sessions: ${p.first.map(esc).join(", ")}.`],
    ["trend", "Readiness", `How ready you are for “${esc(String(title).slice(0, 60))}”, card by card, from your first review on. It starts at 0 and only goes up when you've shown you know it.`],
    ["clock", "A timed test", `${exam.questions} questions from these cards in ${exam.minutes} minutes, marked as you go, whenever you want a dress rehearsal.`],
  ];
  return `<section class="panel glass pro-preview" aria-labelledby="pp-h">
    <span class="kicker lo-kicker">${icon("sparkles")}${first ? "Your first checked pack" : "What Pro adds to this pack"}</span>
    <h2 id="pp-h">${first ? "You've built your first checked pack. Want to see what Pro would add to it?" : `What Gradify Pro would do with these ${n} cards`}</h2>
    <ul class="pp-rows">${rows.map(([ic, h, t]) => `<li><span class="pp-ic">${icon(ic)}</span><span><b>${h}</b><span>${t}</span></span></li>`).join("")}</ul>
    <p class="sub pp-fine">${offer === "trial" ? `${TRIAL} days of Pro free. No card, and it goes back to Free on its own.` : `${esc(price)}, cancel any time.`} The free plan stays: your cards, reviews and courses are yours either way.</p>
    <div class="pp-actions"><button type="button" class="btn btn-primary pp-btn" data-pp="${offer}"><span>${offer === "trial" ? `Try ${TRIAL} days free` : "Get Gradify Pro"}</span></button><button type="button" class="btn btn-ghost pp-btn" data-pp="later"><span>Not now</span></button></div>
  </section>`;
}

/** The exam-season card for Today. */
export function examSeasonHtml(e, { icon, esc }) {
  return `<section class="panel glass pro-preview pp-season" aria-labelledby="pps-h">
    <span class="kicker lo-kicker">${icon("calendar")}Exam season</span>
    <h2 id="pps-h">${esc(e.title)}</h2>
    <p class="sub">${e.dateLine ? `${esc(e.dateLine)} ` : ""}${esc(e.line)}${e.offer === "trial" ? ` Try it for ${TRIAL} days, free, no card.` : ""}</p>
    <div class="pp-actions"><button type="button" class="btn btn-primary pp-btn" data-pp="${e.offer}"><span>${e.offer === "trial" ? `Try ${TRIAL} days free` : "See Gradify Pro"}</span></button><button type="button" class="btn btn-ghost pp-btn" data-pp="later"><span>Not now</span></button></div>
  </section>`;
}

/**
 * Wire a prompt's buttons. deps: { store, toast, esc, startCheckout, forgetAccess, onStarted, restKey, where }
 * "trial" asks the server (public.start_trial(), which checks it's earned and unused); "buy" opens Stripe Checkout.
 */
export function wireProPreview(root, d) {
  const box = root?.querySelector(".pro-preview"); if (!box) return;
  const ev = (name, p = {}) => { try { globalThis.gradifyConsent?.event(name, { where: d.where, ...p }); } catch { /* analytics off */ } };
  ev("upgrade_prompt_view");
  box.querySelector("[data-pp=later]")?.addEventListener("click", () => { try { localStorage.setItem(d.restKey, JSON.stringify(Date.now())); } catch { /* private mode */ } ev("upgrade_prompt_later"); box.remove(); });
  box.querySelector("[data-pp=trial]")?.addEventListener("click", async (e) => {
    const b = e.currentTarget; b.disabled = true; ev("upgrade_prompt_click", { offer: "trial" });
    try {
      const { data, error } = await d.store.db.rpc("start_trial");
      // the free week isn't set up on this server yet (migration not applied): offer Gradify Pro itself rather than a dead end
      if (error?.code === "PGRST202" || error?.code === "42883") { d.toast("Opening Stripe…"); await d.startCheckout(d.store, "plus", "month", "/pricing.html"); return; }
      if (error) throw error;
      if (!data?.started) { d.toast(data?.reason === "used" ? "You've already had your free week of Pro." : "The free week isn't available on this account."); b.disabled = false; return; }
      ev("pro_trial_started", { plan: "plus", trial: "reverse" });
      d.forgetAccess();
      d.toast(`Gradify Pro is on for ${TRIAL} days. No card, nothing to cancel.`);
      await d.onStarted?.();
    } catch (err) { b.disabled = false; d.toast(d.esc(err?.message || "That didn't work. Try again in a moment.")); }
  });
  box.querySelector("[data-pp=buy]")?.addEventListener("click", async (e) => {
    const b = e.currentTarget, label = b.querySelector("span"), was = label.textContent; ev("upgrade_prompt_click", { offer: "buy" });
    b.disabled = true; label.textContent = "Opening Stripe…";
    try { await d.startCheckout(d.store, "plus", "month", "/pricing.html"); } catch (err) { b.disabled = false; label.textContent = was; d.toast(d.esc(err.message)); }
  });
}
