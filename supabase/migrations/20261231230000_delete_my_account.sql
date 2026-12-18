-- Account deletion without a service-role key (App Store guideline 5.1.1(v)). The delete-account Edge Function runs as the
-- signed-in learner: it cancels any Stripe subscription, then calls this, which deletes ONLY the caller's own sign-in.
-- Every learner table references auth.users with ON DELETE CASCADE, so their data goes with it in one step.
-- Run after 20261231220000_class_roster_purge.sql.

create or replace function public.delete_my_account() returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  delete from auth.users where id = uid;
  return jsonb_build_object('ok', found);
end $$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
