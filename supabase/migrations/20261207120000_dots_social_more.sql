-- Dots, together, part two (kit/game/stream.js, kit/app/stream.js): a post's strip shows the last 14 days of its habit
-- instead of 7 (bit 0 is the post's day, bit i the day i days before). Existing posts keep their 7 days, which are a
-- valid 14-day strip. No row changes.
alter table public.dot_posts drop constraint dot_posts_strip_check, add constraint dot_posts_strip_check check (strip between 1 and 16383);
