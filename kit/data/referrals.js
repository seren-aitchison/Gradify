// Referrals (docs/REFERRALS.md; supabase/migrations/20261203120000_referrals.sql). Each learner has a personal link;
// a new account that arrived through one records it server-side, once. Rewards are OFF: nothing here promises one.
import { readReferral } from "../core/attribution.js";

export const REWARDS_ON = false;   // the owner switches this on with the reward terms (docs/REFERRALS.md)
export const linkFor = (code) => `https://getgradify.com/?ref=${encodeURIComponent(code)}&utm_source=referral&utm_medium=invite`;
const rpc = async (store, name, args) => { const { data, error } = await store.db.rpc(name, args); if (error) throw new Error(error.message); return data; };
export const myCode = (store) => rpc(store, "my_referral_code");
export const myStats = async (store) => (await rpc(store, "my_referral_stats"))?.[0] || { joined: 0, paying: 0, rewarded: 0 };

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
