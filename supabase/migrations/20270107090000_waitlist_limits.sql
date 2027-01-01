-- The waitlist takes rows from anyone, signed out, so cap how big one can be (an email address is at most 254
-- characters). "not valid": applies to new rows only, so the migration can't fail on rows already there.
alter table public.waitlist
  add constraint waitlist_email_length check (char_length(email) <= 254) not valid,
  add constraint waitlist_site_length check (char_length(site) <= 120) not valid;
