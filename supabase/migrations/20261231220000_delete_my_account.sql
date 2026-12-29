-- Delete my account (App Store guideline 5.1.1(v)): a signed-in learner can delete their OWN sign-in, and the cascade removes
-- everything that references it (cards, documents, plans, progress, notes, classes joined, device tokens, subscriptions row ...).
-- It is a function, not a service-role call, so the delete-account Edge Function stays a signed-in-learner function
-- (tests/secrets.test.mjs) and the only thing it can ever delete is the caller's own row.
create or replace function public.delete_my_account()
returns void
language plpgsql volatile security definer set search_path = public
as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Sign in first.' using errcode = '28000'; end if;
  delete from auth.users where id = uid;
end;
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
