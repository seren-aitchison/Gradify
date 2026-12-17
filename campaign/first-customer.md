# First paying customer: scripts and checklist

Not published (`campaign/` is left out of the site). Everything here follows `docs/growth/outreach.md`: one person writes
to one person, each message says it comes from Gradify, one follow-up at most, nothing sent by a tool, no blanket
discounts, no claims of exam-board coverage or grades. Fill the [brackets] with something true and specific.

## Before you post anything (10 minutes)

1. Open `getgradify.com/pricing.html` signed out, then sign up with a fresh email, and pay the £10 yourself (docs/BILLING.md,
   "go-live checklist" steps 4 to 7). Refund it afterwards in Stripe.
2. Confirm the confirmation email arrives within a minute, on a phone, in the mail app. If it is slow or lands in spam,
   fix that before sending anyone to sign up (Supabase → Authentication → SMTP settings: use your own provider).
3. Put one link in your TikTok bio: `https://getgradify.com/` (or the exact lesson/tool page the video shows).

## TikTok caption and pinned comment

Caption: `Turn your own notes into flashcards that point back to the sentence they came from. Free. Link in bio. #gcse #alevel #revision`

Pinned comment: `It's Gradify, a website you can add to your Home Screen. Link in bio. The App Store version is coming.`

(Don't say "on the App Store" until `APP_STORE` in `gradify.config.js` is filled in.)

## DM to someone you know (student, parent, tutor)

> Hi [name], I'm building Gradify (getgradify.com), a revision site: you upload your notes and it makes flashcards that link
> back to the line they came from, and the courses and quizzes are free. Could you try it for 5 minutes and tell me the first
> thing that confused you? If it's useful, Gradify Pro is £10 a month (planning, exam prep, every device) and you can cancel any time.

## Email to a tutor or teacher (one at a time, from your Gradify mailbox)

**Subject:** A free revision tool for your [GCSE biology / A-level maths] students

> Hi [name],
>
> I run Gradify (getgradify.com), a revision site. I'm writing to you directly, not as part of a mailing: I saw [one specific
> thing about their site, class or channel].
>
> Students upload their own notes and get flashcards, each linked back to the sentence it came from so they can check it.
> The courses, lessons and quizzes are free, with 61 free tools including a revision timetable generator.
>
> If you'd like to try it with a student, I'm happy to set you up with a Pro account to look around. No obligation, and a
> reply of "not for me" is completely fine.
>
> [your name], Gradify

Follow up once after 10 days, then stop. Log each send in `docs/growth/outreach.md`.

## Do not

- Email students or parents you haven't dealt with before (UK PECR: individuals need consent). Teachers, tutors and
  schools at their work address are fine.
- Offer a blanket discount or a countdown (rules R64/P06). One free Pro account for a person giving feedback is fine.
- Say "App Store", "AI tutor" or "Gradify AI" (not on), or promise grades.
