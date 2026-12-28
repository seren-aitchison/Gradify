// Share with a parent (#/share-progress): the learner makes a code; a parent or carer enters it in Gradify Learn and
// sees a summary of study activity and the exam date. Never answers, notes or messages. The learner can stop it.
import { esc } from "../core/text.js";
import { confirmDestructive } from "../ui/overlay.js";

export async function renderShareProgress(view, c) {
  const head = `<header class="sup-head"><h1 id="sp-h">Share with a parent</h1><p class="sup-sub">They see which days you studied, roughly how much, which subjects and your exam date. They never see your answers, notes, messages or health information.</p></header>`;
  const paint = (body) => { view.innerHTML = `<section class="sup" aria-labelledby="sp-h">${head}<div class="panel glass">${body}</div></section>`; };
  const db = c.store?.mode === "cloud" ? c.store.db : null;
  if (!db) return paint(`<p>Sign in to share your progress.</p><p><a class="btn btn-ghost btn-sm" href="#/account">Sign in</a></p>`);
  const call = async (action) => { const { data, error } = await db.rpc("progress_share", { p_action: action }); return error ? null : data; };
  const draw = async (code = "") => {
    const s = await call("status");
    if (!s?.ok) return paint(`<p role="status">Sharing isn't available yet. Try again later.</p>`);
    paint(`<p role="status">${s.following ? "A parent or carer is following your progress." : "Nobody is following your progress."}</p>
      ${code ? `<p>Give them this code. It works once, for 7 days:</p><p style="font:800 28px/1.2 var(--mono,monospace);letter-spacing:.08em">${esc(code)}</p><p class="sub">They go to Gradify Learn, choose Parent or carer, then "Follow revision".</p>` : ""}
      <div class="row-actions"><button type="button" class="btn btn-primary btn-sm" data-code>${s.following ? "Make a code for someone else" : "Make a code"}</button>${s.following || code ? `<button type="button" class="btn btn-ghost btn-sm danger" data-stop>Stop sharing</button>` : ""}</div>
      ${s.following ? `<p class="sub">One person can follow at a time: a new code replaces them when it's used.</p>` : ""}`);
    view.querySelector("[data-code]").addEventListener("click", async () => { const r = await call("code"); if (r?.ok) draw(r.code); });
    view.querySelector("[data-stop]")?.addEventListener("click", async () => { if (await confirmDestructive({ title: "Stop sharing?", body: "They won't see your progress any more.", confirm: "Stop sharing" })) { await call("stop"); draw(); } });
  };
  await draw();
}
