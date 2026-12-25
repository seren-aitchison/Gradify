import { native, printHtml } from "../native/bridge.js";
// "Print my planner pages": a small panel on the Plan screen. Reads the learner's own plan, builds the pages
// (kit/physical/inserts.js) and prints them from a hidden frame, so nothing leaves the browser. Beside it, only while
// PHYSICAL_INTEREST_ON is true, the "tell me if a planner or binder is made" form (no price, no pre-order, no date).
import { esc } from "../core/text.js";
import { exportRange } from "../intel/planner.js";
import { PAGE_KINDS, buildInserts, setupOf } from "./inserts.js";
import { PHYSICAL_INTEREST_ON } from "./flags.js";

/** The interest form's markup: empty while the flag is off. */
export const interestHtml = (on = PHYSICAL_INTEREST_ON) => (on ? `<form class="pp-interest" data-interest autocomplete="on"><p class="small">Would you want a physical Gradify planner or binder? Leave your email and we'll write once if one is made. There's no price, pre-order or date yet.</p><label class="sr-only" for="pp-email">Email</label><input id="pp-email" name="email" type="email" required maxlength="254" placeholder="you@example.com"><button type="submit" class="cp-pill">Tell me</button><output data-interest-out aria-live="polite"></output></form>` : "");

/**
 * Open the panel. ctx: { store, today, profile, subjects, sites (kit/core/sites.js list), extraDates, toast }
 * Reads the plan with store.listBlocks; a failed read says so and prints nothing.
 */
export function openPrintPanel(ctx) {
  const dlg = document.createElement("dialog");
  dlg.className = "pp-panel";
  dlg.setAttribute("aria-label", "Print my planner pages");
  const kinds = PAGE_KINDS.map(([id, l]) => `<label class="pc-chk"><input type="checkbox" name="page" value="${id}" ${id === "dividers" ? "" : "checked"}> ${esc(l)}</label>`).join("");
  dlg.innerHTML = `<form method="dialog" class="pp-form"><h3>Print my planner pages</h3>
    <p class="small">Made from your plan and your set-up, on this device. Print them, or save them as a PDF.</p>
    <fieldset><legend class="sr-only">Pages</legend>${kinds}</fieldset>
    <label>Page size <select name="size"><option value="A5">A5</option><option value="A4">A4</option></select></label>
    <label>Weeks <select name="weeks">${[1, 2, 4, 8, 12].map((n) => `<option ${n === 4 ? "selected" : ""}>${n}</option>`).join("")}</select></label>
    <label class="pc-chk"><input type="checkbox" name="cal"> Include sessions from my other calendar</label>
    <div class="pp-act"><button type="button" class="cp-pill" data-print>Print</button><button value="close" class="cp-pill">Close</button></div>
    <output data-pp-out aria-live="polite" class="small"></output>
    <p class="small"><a href="#/print" data-pp-more>Topic sheets and the Momentum tracker</a></p>${interestHtml()}</form>`;
  document.body.append(dlg);
  const say = (t) => { const o = dlg.querySelector("[data-pp-out]"); if (o) o.textContent = t; };
  dlg.addEventListener("close", () => dlg.remove());
  dlg.querySelector("[data-pp-more]")?.addEventListener("click", () => dlg.close());
  dlg.querySelector("[data-print]").addEventListener("click", async () => {
    const f = dlg.querySelector("form"), q = (n) => f.elements[n];
    const pages = [...dlg.querySelectorAll('input[name="page"]:checked')].map((x) => x.value);
    let blocks;
    try { blocks = await ctx.store.listBlocks(...exportRange(ctx.today)); } catch { say("Couldn't read your plan just now, so nothing was printed. Try again in a moment."); return; }
    const html = buildInserts({
      blocks, today: ctx.today, pages, size: q("size").value, weeks: Number(q("weeks").value), includeCalendar: q("cal").checked,
      setup: setupOf({ site: ctx.profile?.site, subjects: ctx.subjects }, ctx.sites), dates: ctx.extraDates || [],
    });
    if (native()) { printHtml(html, { title: "Planner pages" }); say("Your pages are ready: use Share or save to print or keep them as a file."); return; }
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true"); frame.style.cssText = "position:fixed;width:0;height:0;border:0";
    frame.srcdoc = html;
    frame.addEventListener("load", () => { try { frame.contentWindow.focus(); frame.contentWindow.print(); } finally { setTimeout(() => frame.remove(), 60000); } });
    document.body.append(frame);
    say("Your pages are ready: use the print window to print or save as a PDF.");
  });
  const form = dlg.querySelector("[data-interest]");
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const out = form.querySelector("[data-interest-out]");
    try { const { joinWaitlist, PLANNER_LIST } = await import("../data/waitlist.js"); out.textContent = await joinWaitlist(new FormData(form).get("email"), PLANNER_LIST); }
    catch (err) { out.textContent = err?.invalid ? err.message : "Couldn't save that just now. Try again in a moment."; }
  });
  dlg.showModal();
  return dlg;
}
