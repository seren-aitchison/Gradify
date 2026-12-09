// Referrals (docs/REFERRALS.md; supabase/migrations/20261203120000_referrals.sql). Each learner has a personal link;
// a new account that arrived through one records it server-side, once. Rewards are OFF: nothing here promises one.
import { readReferral } from "../core/attribution.js";

export const REWARDS_ON = false;   // the owner switches this on with the reward terms (docs/REFERRALS.md)
export const linkFor = (code) => `https://getgradify.com/?ref=${encodeURIComponent(code)}&utm_source=referral&utm_medium=invite`;
const rpc = async (store, name, args) => { const { data, error } = await store.db.rpc(name, args); if (error) throw new Error(error.message); return data; };
export const myCode = (store) => rpc(store, "my_referral_code");
export const myStats = async (store) => (await rpc(store, "my_referral_stats"))?.[0] || { joined: 0, paying: 0, rewarded: 0 };

// The reward rule (supabase/migrations/20261211120100_referral_pack_gate.sql): both people complete 3 checked packs.
// It is enforced in the database; the browser only asks for progress counts.
export const PACKS_REQUIRED = 3;   // mirrors referral_settings.packs_required; the database is the authority
export const myProgress = async (store) => (await rpc(store, "my_referral_progress"))?.[0] || { my_packs: 0, needed: PACKS_REQUIRED, friends_met: 0, friends_joined: 0, i_was_referred: false, referrer_met: false };
/** Asks the server to check this learner's referrals; it only marks one eligible once the owner has turned rewards on server-side. */
export const settleMine = (store) => (REWARDS_ON ? rpc(store, "settle_my_referrals") : Promise.resolve(0));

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
