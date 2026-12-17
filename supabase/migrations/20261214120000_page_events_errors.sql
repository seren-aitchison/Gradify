-- Production errors and missing pages (kit/core/analytics.js ERROR_EVENTS), as anonymous counts like every other row:
--   js_error   path = "<page>|<bundle file>:<line>:<column>|<error type>", e.g. "/app.html|c-AB12CD34.js:1:20456|TypeError".
--              Never the error's message (it can hold what a learner typed). The bundle's source map (published beside
--              it, scripts/build-site.mjs) turns the line and column back into the source file.
--   not_found  path = the address that doesn't exist (404.html), so broken links from other sites can be redirected.
-- Only widens the allowed event names: no new columns, RLS unchanged. After applying it, set ERRORS_LIVE to true.
alter table public.page_events drop constraint if exists page_events_event_check;
alter table public.page_events add constraint page_events_event_check check (event in (
  'view', 'lesson_complete', 'exam_finish', 'tutor',
  'autonext_on', 'autonext_off', 'autonext_go', 'autonext_stay', 'break_shown', 'break_taken', 'part2_open',
  'tool_use', 'quiz_finish', 'cta_click', 'share', 'print', 'export',
  'lcp_good', 'lcp_ni', 'lcp_poor', 'inp_good', 'inp_ni', 'inp_poor', 'cls_good', 'cls_ni', 'cls_poor',
  'plus_prompt', 'plus_click', 'pricing_view', 'checkout_start', 'checkout_success', 'checkout_cancel',
  'exam_practice_open', 'exam_scheme', 'exam_marked', 'exam_ai',
  'js_error', 'not_found'
));

-- Errors, last 7 days: where, and how often
-- select path, count(*) from public.page_events where event = 'js_error' and day > current_date - 7 group by 1 order by 2 desc;
-- Missing pages, last 28 days: the addresses people (or links) asked for
-- select path, count(*) from public.page_events where event = 'not_found' and day > current_date - 28 group by 1 order by 2 desc;
