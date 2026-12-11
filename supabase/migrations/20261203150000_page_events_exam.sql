-- Applied to production on 4 Dec 2026.
-- Exam practice usage (kit/core/analytics.js EXAM_EVENTS), as anonymous counts: exam practice opened from a lesson's
-- Practise menu, a mark scheme shown (an answer written or done on paper), a mark recorded, and AI marking asked for.
-- It shows whether exam practice is used before AI marking (which costs per answer) is switched on.
-- Only widens the allowed event names: no new columns, RLS unchanged. After applying it, set EXAM_LIVE to true.
alter table public.page_events drop constraint if exists page_events_event_check;
alter table public.page_events add constraint page_events_event_check check (event in (
  'view', 'lesson_complete', 'exam_finish', 'tutor',
  'autonext_on', 'autonext_off', 'autonext_go', 'autonext_stay', 'break_shown', 'break_taken', 'part2_open',
  'tool_use', 'quiz_finish', 'cta_click', 'share', 'print', 'export',
  'lcp_good', 'lcp_ni', 'lcp_poor', 'inp_good', 'inp_ni', 'inp_poor', 'cls_good', 'cls_ni', 'cls_poor',
  'plus_prompt', 'plus_click', 'pricing_view', 'checkout_start', 'checkout_success', 'checkout_cancel',
  'exam_practice_open', 'exam_scheme', 'exam_marked', 'exam_ai'
));

-- Exam practice, last 28 days, by site: how many mark schemes were shown, how many marks recorded, AI asked for
-- select site, event, count(*) from public.page_events where event like 'exam_%' and event <> 'exam_finish'
--  and day > current_date - 28 group by 1, 2 order by 1, 2;
