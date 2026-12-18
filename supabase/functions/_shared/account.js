// Deleting a learner's account (App Store guideline 5.1.1(v): an app that lets people make an account must let them delete it
// inside the app). The decision lives here, away from Deno, so tests/account-delete.test.mjs can run it.
// What goes: the sign-in itself. Every learner table references auth.users with ON DELETE CASCADE (cards, documents, plans,
// progress, notes, recordings' transcripts, classes joined, device and push tokens, subscriptions row ...), so deleting the
// user removes them in one step. What stays: rows other people share that merely name the creator (an institution's
// created_by), which are set to null by the database, and Stripe's own invoices, which tax law makes Stripe keep.
export const CONFIRM_WORD = "DELETE";
const ENDED = new Set(["canceled", "incomplete_expired"]);

/**
 * @param {object|null} user  the signed-in user ({ id })
 * @param {{ confirm?: string }} body
 * @param {{ subscriptionOf(id): Promise<{stripe_subscription_id?:string,status?:string}|null>, cancelSubscription(id: string): Promise<void>, deleteUser(id: string): Promise<void> }} deps
 * @returns {Promise<{ status: number, body: object }>}
 */
export async function deleteAccount(user, body, deps) {
  if (!user?.id) return { status: 401, body: { error: "Please sign in." } };
  if (body?.confirm !== CONFIRM_WORD) return { status: 400, body: { error: `Type ${CONFIRM_WORD} to confirm.` } };
  // if the subscription can't be looked up, delete nothing: guessing "none" could leave someone being charged for a deleted account
  let sub;
  try { sub = await deps.subscriptionOf(user.id); } catch { return { status: 502, body: { error: "Couldn't check your subscription, so nothing was deleted. Try again in a minute." } }; }
  // stop the billing first, so nobody is charged for an account that no longer exists; if Stripe can't be reached, delete nothing
  if (sub?.stripe_subscription_id && !ENDED.has(sub.status ?? "")) {
    try { await deps.cancelSubscription(sub.stripe_subscription_id); }
    catch (e) { if (e?.status !== 404) return { status: 502, body: { error: "Couldn't cancel your subscription, so nothing was deleted. Try again in a minute." } }; }
  }
  try { await deps.deleteUser(user.id); }
  catch { return { status: 500, body: { error: "Couldn't delete the account. Nothing else was changed; please try again." } }; }
  return { status: 200, body: { deleted: true } };
}
