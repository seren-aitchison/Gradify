// Supabase Edge Function: delete-account
// POST { confirm: "DELETE" }  (signed in)  → { deleted: true }  Cancels any Stripe subscription, then deletes the sign-in;
// the database removes the learner's data with it (see ../_shared/account.js). Acts as the signed-in learner (no service role): the
// delete is public.delete_my_account() (migration 20261231220000), which can only delete the caller's own row. STRIPE_SECRET_KEY if anyone pays.
import { createClient } from "npm:@supabase/supabase-js@2.117.0";
import { stripe } from "../_shared/billing.js";
import { deleteAccount } from "../_shared/account.js";

const ALLOWED = (Deno.env.get("GRADIFY_ALLOWED_ORIGINS") ?? "https://getgradify.com,http://localhost:8080").split(",");
const cors = (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  return { "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0], "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
};
const json = (req: Request, body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "Use POST." }, 405);
  const url = Deno.env.get("SUPABASE_URL")!;
  const asUser = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
  const { data: { user } } = await asUser.auth.getUser();
  let body: { confirm?: string } = {};
  try { body = await req.json(); } catch { /* no body: the confirmation check refuses */ }
  const out = await deleteAccount(user, body, {
    async subscriptionOf(_id: string) { return (await asUser.from("subscriptions").select("stripe_subscription_id, status").maybeSingle()).data; },   // their own row, through row-level security
    async cancelSubscription(id: string) {
      const key = Deno.env.get("STRIPE_SECRET_KEY");
      if (!key) throw new Error("Stripe isn't configured");
      await stripe(key, "DELETE", `/subscriptions/${id}`);   // already gone: Stripe's 404 is passed on with .status, and account.js carries on
    },
    async deleteUser(_id: string) { const { error } = await asUser.rpc("delete_my_account"); if (error) throw error; },
  });
  return json(req, out.body, out.status);
});
