// What's switched on in the Career card. Everything here ships built and OFF; the owner switches each one on (see
// docs/strategy/BACKWARDS.md, "Career card"). No imports: the card registry reads this file before anything else loads.
//
// CAREER_LIVE         The Career card appears in the stack. The minutes (§9) say Career comes only after 100+ weekly
//                     active users have completed a pack, and the plan (D4) says to add it as its own card only if
//                     learners can tell it from Qualifications in one sentence ("Qualifications is the record; Career is
//                     the next move"). That's the owner's call, so it's off. #/career opens only with it on.
// EMPLOYER_FLOW_LIVE  Employers can publish skills profiles and learners can match and share against them (Reverse
//                     Verification). Needs migration 20261230130000_reverse_verification.sql, at least one employer the
//                     owner has verified, and a legal read of the employer terms. Off until then.
// The AI Interview Mirror has no flag of its own: it calls Gradify AI (mode "interview"), so it works only while the
// owner has switched Gradify AI on (public.ai_settings.enabled) and the 20261230120000_interview_mode.sql migration and
// the course-tutor function are deployed. Until then it says so and the rule-based practice still works.
export const CAREER_LIVE = false;
export const EMPLOYER_FLOW_LIVE = false;
