# Gradify Learn: student, teacher or school, and parent

`/learn.html`, opened by the **Learn** card in the "Your Gradify" card stack, and from the app's Learn section.
It builds on teacher classes (`docs/CLASSES.md`).

| View | Who signs in | What's there |
|---|---|---|
| Student | Nobody: class code and nickname, or a personal login code or QR. Can be linked to a Google or email account | Gradling avatar, points and history, goals, news, activities, portfolio (photo, video, voice, drawing, journal) |
| Teacher or school | A Gradify account | Points for one, several, a group or the class; toolkit (timer and stopwatch, random, group maker, noise meter, directions, think pair share, today, music, big ideas); attendance; reports with CSV and print; rewards; activities and approval; messages (family, broadcast, staff room, scheduled, read receipts, quiet hours); class story, polls, events, sign-ups; co-teachers; school (directory, approval, school story, year rollover) |
| Parent or carer | Nobody: a one-time code for one child | Story and events, RSVP, sign-ups, comments to the teacher, messages, translation, reports with date filters, memories, home points and reward goals, several children |

## Switching it on (owner)

1. Run `supabase/migrations/20270103090000_gradify_learn.sql` (after the earlier ones). Until then the views say
   Gradify Learn isn't switched on; the classroom toolkit works without it.
2. **Before real schools use it:** it holds children's photos, recordings and family messages. Update the DPIA and the
   Online Safety Act assessment (`docs/compliance/`), and agree data protection terms with each school.
3. To pause every post, message and upload: `update public.learn_switch set open = false;`
4. "Log in with Google" for students needs the Google provider on in Supabase (`docs/SETUP.md`).

## Limits and differences

- **Translation** uses the browser's own translator (current Chrome and Edge). Elsewhere the original is shown.
- **No push notifications** for students or parents (they have no account). Unread counts and event reminders show when
  the page is open; calendar files carry a reminder for the day before. Quiet hours hide the teacher's unread counts
  and tell parents when to expect a reply.
- **Files are stored in the database**: photos are shrunk; videos and PDFs up to about 1.4 MB; voice up to a minute;
  about 60 MB a class. Longer video needs Supabase Storage.
- **Not built:** a paid one-to-one tutoring service. It needs vetted tutors, safeguarding checks and payments.
- **No paywall:** home points, extended reports, avatar parts, memories and several children are free to everyone.
- Native apps and app stores are unchanged by this: it's a web page, installable with the rest of the site.
