-- Manual invoicing for schools. A school admin asks for seats (with a purchase-order number and billing details);
-- someone in billing_admins (added in the SQL editor, like library moderators) issues an invoice by hand with the
-- amount and payment instructions, and marks it paid when the money arrives. Paying activates the seats.
-- No card details are taken or stored anywhere, and Gradify does not set prices in code.
alter table public.schools add column if not exists seats int;
alter table public.schools add column if not exists licence_until date;
alter table public.schools add constraint schools_seats_ck check (seats is null or seats between 1 and 2000);

create table if not exists public.billing_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);
alter table public.billing_admins enable row level security;
revoke all on table public.billing_admins from anon;
revoke all on table public.billing_admins from authenticated;

create table if not exists public.school_orders (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  requested_by uuid not null default auth.uid() references auth.users (id) on delete set null,
  seats int not null check (seats between 1 and 2000),
  months int not null default 12 check (months between 1 and 36),
  po_number text check (po_number is null or char_length(po_number) <= 40),
  bill_name text not null check (char_length(bill_name) between 2 and 120),
  bill_address text not null check (char_length(bill_address) between 5 and 400),
  bill_email text not null check (char_length(bill_email) between 5 and 120 and bill_email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  status text not null default 'requested' check (status in ('requested', 'invoiced', 'paid', 'cancelled')),
  amount_pence int check (amount_pence is null or amount_pence >= 0),
  invoice_no text unique,
  pay_text text check (pay_text is null or char_length(pay_text) <= 600),
  issued_at date,
  due_at date,
  paid_at date,
  created_at timestamptz not null default now()
);
create index if not exists school_orders_school_idx on public.school_orders (school_id, created_at desc);
alter table public.school_orders enable row level security;
revoke all on table public.school_orders from anon;
revoke all on table public.school_orders from authenticated;

create or replace function public.billing_is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.billing_admins b where b.user_id = auth.uid())
$$;

-- How many people a school may have: its paid seats while the licence runs, otherwise 5.
create or replace function public.school_cap(p_school uuid) returns int language sql stable security definer set search_path = public as $$
  select case when s.licence_until >= current_date and s.seats is not null then s.seats else 5 end from public.schools s where s.id = p_school
$$;

create or replace function public.school_licence(p_school uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if public.school_role(p_school) is null then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return (select jsonb_build_object('ok', true, 'cap', public.school_cap(s.id), 'licensed', s.licence_until >= current_date, 'seats', s.seats, 'until', s.licence_until, 'used', (select count(*) from public.school_members m where m.school_id = s.id)) from public.schools s where s.id = p_school);
end $$;

create or replace function public.school_order_request(p_school uuid, p_seats int, p_months int, p_po text, p_name text, p_address text, p_email text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare id uuid;
begin
  if public.school_role(p_school) is distinct from 'admin' then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if p_seats not between 1 and 2000 or p_months not between 1 and 36 then return jsonb_build_object('ok', false, 'reason', 'range'); end if;
  if public.lib_clean(p_name, 120) is null or char_length(public.lib_clean(p_name, 120)) < 2 or char_length(trim(coalesce(p_address, ''))) < 5 or coalesce(p_email, '') !~ '^[^\s@]+@[^\s@]+\.[^\s@]+$' then return jsonb_build_object('ok', false, 'reason', 'details'); end if;
  if (select count(*) from public.school_orders where school_id = p_school and status in ('requested', 'invoiced')) >= 3 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.school_orders (school_id, seats, months, po_number, bill_name, bill_address, bill_email)
  values (p_school, p_seats, p_months, public.lib_clean(p_po, 40), public.lib_clean(p_name, 120), left(trim(regexp_replace(coalesce(p_address, ''), '[<>]', '', 'g')), 400), left(trim(p_email), 120)) returning school_orders.id into id;
  return jsonb_build_object('ok', true, 'id', id);
end $$;

create or replace function public.school_orders_list(p_school uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if public.school_role(p_school) is distinct from 'admin' then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'school', (select name from public.schools where id = p_school), 'items', coalesce((select jsonb_agg(jsonb_build_object('id', o.id, 'seats', o.seats, 'months', o.months, 'po', o.po_number, 'name', o.bill_name, 'address', o.bill_address, 'email', o.bill_email,
    'status', o.status, 'amount', o.amount_pence, 'invoice', o.invoice_no, 'pay', o.pay_text, 'issued', o.issued_at, 'due', o.due_at, 'paid', o.paid_at, 'created', o.created_at) order by o.created_at desc) from public.school_orders o where o.school_id = p_school), '[]'::jsonb));
end $$;

create or replace function public.school_order_cancel(p_order uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  update public.school_orders o set status = 'cancelled' where o.id = p_order and o.status in ('requested', 'invoiced') and public.school_role(o.school_id) = 'admin';
  return jsonb_build_object('ok', found);
end $$;

create or replace function public.billing_orders(p_status text) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.billing_is_admin() then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'items', coalesce((select jsonb_agg(jsonb_build_object('id', o.id, 'school', s.name, 'seats', o.seats, 'months', o.months, 'po', o.po_number, 'name', o.bill_name, 'address', o.bill_address, 'email', o.bill_email,
    'status', o.status, 'amount', o.amount_pence, 'invoice', o.invoice_no, 'issued', o.issued_at, 'due', o.due_at, 'paid', o.paid_at, 'created', o.created_at) order by o.created_at desc)
    from public.school_orders o join public.schools s on s.id = o.school_id where coalesce(p_status, '') = '' or o.status = p_status), '[]'::jsonb));
end $$;

create or replace function public.billing_issue(p_order uuid, p_amount_pence int, p_pay_text text, p_due_days int) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare no text; yr text := to_char(now(), 'YYYY');
begin
  if not public.billing_is_admin() then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if p_amount_pence is null or p_amount_pence < 0 or p_due_days not between 1 and 120 or public.lib_clean(p_pay_text, 600) is null then return jsonb_build_object('ok', false, 'reason', 'range'); end if;
  perform pg_advisory_xact_lock(90017);
  no := 'GR-' || yr || '-' || lpad(((select count(*) from public.school_orders where invoice_no like 'GR-' || yr || '-%') + 1)::text, 4, '0');
  update public.school_orders set status = 'invoiced', amount_pence = p_amount_pence, pay_text = left(trim(regexp_replace(p_pay_text, '[<>]', '', 'g')), 600), invoice_no = no, issued_at = current_date, due_at = current_date + p_due_days
  where id = p_order and status = 'requested';
  if not found then return jsonb_build_object('ok', false, 'reason', 'status'); end if;
  return jsonb_build_object('ok', true, 'invoice', no);
end $$;

create or replace function public.billing_mark_paid(p_order uuid, p_paid date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare o public.school_orders;
begin
  if not public.billing_is_admin() then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  select * into o from public.school_orders where id = p_order and status = 'invoiced' for update;
  if not found then return jsonb_build_object('ok', false, 'reason', 'status'); end if;
  update public.school_orders set status = 'paid', paid_at = coalesce(p_paid, current_date) where id = p_order;
  update public.schools set seats = o.seats, licence_until = (greatest(coalesce(licence_until, current_date), current_date) + make_interval(months => o.months))::date where id = o.school_id;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.billing_cancel(p_order uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.billing_is_admin() then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  update public.school_orders set status = 'cancelled' where id = p_order and status in ('requested', 'invoiced');
  return jsonb_build_object('ok', found);
end $$;

create or replace function public.school_invite(p_school uuid, p_role text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; i int;
begin
  if public.school_role(p_school) is distinct from 'admin' then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  delete from public.school_invites where expires_at < now();
  if (select count(*) from public.school_invites where school_id = p_school) >= 5 or (select count(*) from public.school_members where school_id = p_school) >= public.school_cap(p_school) then return jsonb_build_object('ok', false, 'reason', 'seats'); end if;
  loop c := ''; for i in 1..8 loop c := c || substr(alphabet, 1 + floor(random() * 32)::int, 1); end loop; exit when not exists (select 1 from public.school_invites where code = c); end loop;
  insert into public.school_invites (code, school_id, role) values (c, p_school, case when p_role = 'admin' then 'admin' else 'teacher' end);
  return jsonb_build_object('ok', true, 'code', c);
end $$;
create or replace function public.school_join(p_code text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare inv public.school_invites; s public.schools;
begin
  if auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  select * into inv from public.school_invites where code = upper(regexp_replace(coalesce(p_code, ''), '[\s-]', '', 'g')) and expires_at > now();
  if not found then return jsonb_build_object('ok', false, 'reason', 'invite'); end if;
  select * into s from public.schools where id = inv.school_id;
  if not exists (select 1 from public.school_members where school_id = s.id and user_id = auth.uid()) and (select count(*) from public.school_members where school_id = s.id) >= public.school_cap(s.id) then return jsonb_build_object('ok', false, 'reason', 'seats'); end if;
  insert into public.school_members (school_id, user_id, role) values (s.id, auth.uid(), inv.role)
  on conflict (school_id, user_id) do update set role = excluded.role where excluded.role = 'admin';
  delete from public.school_invites where code = inv.code;
  return jsonb_build_object('ok', true, 'id', s.id, 'name', s.name, 'role', public.school_role(s.id));
end $$;

revoke all on function public.billing_is_admin() from public, anon;
revoke all on function public.school_cap(uuid) from public, anon;
revoke all on function public.school_licence(uuid) from public, anon;
revoke all on function public.school_order_request(uuid, int, int, text, text, text, text) from public, anon;
revoke all on function public.school_orders_list(uuid) from public, anon;
revoke all on function public.school_order_cancel(uuid) from public, anon;
revoke all on function public.billing_orders(text) from public, anon;
revoke all on function public.billing_issue(uuid, int, text, int) from public, anon;
revoke all on function public.billing_mark_paid(uuid, date) from public, anon;
revoke all on function public.billing_cancel(uuid) from public, anon;
grant execute on function public.billing_is_admin() to authenticated;
grant execute on function public.school_licence(uuid) to authenticated;
grant execute on function public.school_order_request(uuid, int, int, text, text, text, text) to authenticated;
grant execute on function public.school_orders_list(uuid) to authenticated;
grant execute on function public.school_order_cancel(uuid) to authenticated;
grant execute on function public.billing_orders(text) to authenticated;
grant execute on function public.billing_issue(uuid, int, text, int) to authenticated;
grant execute on function public.billing_mark_paid(uuid, date) to authenticated;
grant execute on function public.billing_cancel(uuid) to authenticated;
