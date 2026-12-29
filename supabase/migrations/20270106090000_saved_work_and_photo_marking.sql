-- Two additions for exam practice. Run after 20270105090000_food_estimates_and_workout_circles.sql.
--
-- 1. Photo marking is a Gradify Ultra feature ('pro'). A feature is a row (20270101090000_ai_paid_only.sql): only 'pro'
--    has an allowance, so Free is answered "plan_required" and Gradify Pro ('plus') "not_in_plan" by the same claim as
--    every other AI feature (consent, age, caps, rate limits).
-- 2. answer_work: the drawings and photos a learner answered exam questions with, so they're in their account on every
--    device. Data URLs, like tool_images (20261118120000): the migration tool can't create a Storage bucket, and the
--    pictures are shrunk on the device first. Own rows only; removed with the account.
-- Written for the owner to review; nothing here runs until it is applied.

insert into public.ai_features (feature, label, ultra_only) values ('photomark', 'Marking handwritten and typed answers', true)
  on conflict (feature) do nothing;
insert into public.ai_modes (mode, feature) values ('photomark', 'photomark')
  on conflict (mode) do nothing;
-- 60 marked answers a month to start with
insert into public.ai_limits (feature, plan, per_period) values ('photomark', 'pro', 60)
  on conflict (feature, plan) do nothing;
insert into public.ai_feature_models (feature, model) values ('photomark', 'claude-opus-5-5')
  on conflict (feature) do nothing;

create table public.answer_work (
  id text not null check (length(id) between 4 and 64),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  question text not null check (length(question) <= 2000),
  subject text not null default '' check (length(subject) <= 60),
  href text not null default '' check (length(href) <= 300 and (href = '' or href like '/%')),
  image text not null check (length(image) <= 1400000 and image like 'data:image/%'),
  got smallint check (got between 0 and 60),
  marks smallint not null check (marks between 1 and 60),
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);
create index answer_work_user_created on public.answer_work (user_id, created_at desc);
alter table public.answer_work enable row level security;
create policy "own answer work" on public.answer_work for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "active device: add" on public.answer_work as restrictive for insert to authenticated with check (public.may_write());
create policy "active device: change" on public.answer_work as restrictive for update to authenticated using (public.may_write());
create policy "active device: remove" on public.answer_work as restrictive for delete to authenticated using (public.may_write());
revoke all on table public.answer_work from anon;
