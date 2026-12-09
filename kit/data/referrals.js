// Referrals (docs/REFERRALS.md; supabase/migrations/20261203120000_referrals.sql and 20261220120000_referral_progress.sql).
// Each learner has a personal link; a new account that arrived through one records it server-side, once.
// The reward is progress-gated: a free month for both only after EACH has completed PACKS_NEEDED checked packs. The
// server counts the packs (public.checked_packs_completed, a security-definer function); this module never sends a
// count. Rewards are OFF: nothing here promises one until the owner chooses the reward and switches it on.
import { readReferral } from "../core/attribution.js";

export const REWARDS_ON = false;   // the owner switches this on with the reward terms (docs/REFERRALS.md), together with referral_settings.rewards_on
/** Checked packs each learner completes before a referral counts (referral_settings.packs_needed on the server). */
export const PACKS_NEEDED = 3;
export const linkFor = (code) => `https://getgradify.com/?ref=${encodeURIComponent(code)}&utm_source=referral&utm_medium=invite`;
const rpc = async (store, name, args) => { const { data, error } = await store.db.rpc(name, args); if (error) throw new Error(error.message); return data; };
export const myCode = (store) => rpc(store, "my_referral_code");
export const myStats = async (store) => (await rpc(store, "my_referral_stats"))?.[0] || { joined: 0, paying: 0, rewarded: 0 };

const NO_PROGRESS = { packs_done: 0, packs_needed: PACKS_NEEDED, friends_joined: 0, friends_met: 0, referred: false, rewards_on: false };
/** Ask the server to re-check this learner's referrals, then read their progress (counts only). */
export async function myProgress(store) {
  if (store?.mode !== "cloud" || !store.db) return NO_PROGRESS;
  await rpc(store, "refresh_referral_progress").catch(() => 0);
  return (await rpc(store, "my_referral_progress").catch(() => null))?.[0] || NO_PROGRESS;
}

/** One plain line about the learner's own progress, or null. Only with rewards on: before then nothing is promised.
 *  Compares only to what the learner has done; no deadline, no urgency. */
export function progressLine(p, rewardsOn = REWARDS_ON) {
  if (!rewardsOn || !p?.rewards_on) return null;
  const need = p.packs_needed || PACKS_NEEDED, done = Math.min(p.packs_done || 0, need);
  const mine = done >= need ? `You've completed ${need} checked packs.` : `You've completed ${done} of ${need} checked packs.`;
  const friends = p.friends_joined ? ` Friends who joined through your link: ${p.friends_joined}. You've both completed ${need} with ${p.friends_met} of them.` : "";
  return `${mine}${friends} A free month of Gradify Pro is for both of you once you've each completed ${need}.`;
}

/** After sign-in: a new account that came through a friend's link records it, once per browser and account. */
export async function claimIfReferred(store, user) {
  const code = readReferral(), key = `gradify.ref.claimed.${user?.id}`;
  if (!code || !store?.db || !user) return null;
  try { if (localStorage.getItem(key)) return null; } catch { return null; }
  try {
    const r = await rpc(store, "claim_referral", { p_code: code });
    try { localStorage.setItem(key, r); } catch { /* storage blocked */ }
    if (r === "recorded") globalThis.gradifyConsent?.event("referral_signup");
    return r;
  } catch { return null; }
}
