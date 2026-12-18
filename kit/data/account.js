// Deleting the account from inside the app (App Store guideline 5.1.1(v)); the server side is supabase/functions/delete-account.
import { callFunction } from "./functions.js";

/** Cancel any subscription and delete the account and everything in it. Resolves when it's gone; throws a message to show otherwise. */
export async function deleteMyAccount(store, { fetch: f } = {}) {
  await callFunction(store, "delete-account", { confirm: "DELETE" }, { fallback: "Couldn't delete the account just now. Nothing was changed; please try again in a minute.", ...(f ? { fetch: f } : {}) });
  globalThis.gradifyConsent?.event("account_deleted", {});
}
