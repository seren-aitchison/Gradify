# Online Safety Act 2023: Gradify's assessments (DRAFT)

**Status: draft for the owner to check, complete and sign.** Written on 17 December 2026 from what Gradify's code
does (the migrations in `supabase/migrations/`, `kit/app/community.js`, `kit/app/social-views.js`,
`community-policy.html`, `terms.html`). It isn't legal advice. Before relying on it, go through Ofcom's own
guidance and its free online tool ("Check how the Online Safety Act applies to you" and the risk assessment
guidance at ofcom.org.uk), and change anything here that doesn't match what you find.

Ofcom asks for a written record of each assessment: what was assessed, the evidence, the result, and who signed
it off and when. Keep this file (or a copy) as that record, and update it whenever a feature changes.

**Who is responsible:** Seren Aitchison, trading as Gradify (sole trader, UK).
**Service:** getgradify.com and its subject sites, and the Gradify app.

---

## 0. The quickest safe position

A switch now pauses every community feature at once (`supabase/migrations/20261231120000_community_switch.sql`).
Once that migration is applied in Supabase, closing it is one line in the SQL editor:

```sql
update public.community_switch set open = false, changed_at = now();
```

While it's closed, nobody can post, message, join a group, connect, or ask for a tutor or mentor, and the app
shows "Community is paused" instead of those screens. Content already posted isn't deleted; it simply stops
growing, and the app stops showing the screens where it appears.

**Recommendation:** close the switch until sections 2 and 3 are complete and signed, and the actions in section 4
marked "before reopening" are done. Gradify's study features don't depend on the community ones.

---

## 1. Is Gradify in scope?

**Yes, as a user-to-user service**, while the community features are open. Users can post content that other
users can see and contact each other:

| Feature | What other users can encounter | Who can use it |
|---|---|---|
| Subject chat rooms (`chat_messages`, room `subject:…`) | Messages from **strangers** in a public room per subject | Signed-in, community profile, ticked "over 13" |
| Study group chats (`group:…`) | Messages from group members (joined by code) | Same |
| Tutors and mentors (`help_requests`, `community_directory`) | A message to or from **someone you don't know**, from a directory | Same; the terms tell under-18s to involve a guardian before tutoring or payment |
| Connections, circles, follows | Display name and mask of people who both agreed | Same |
| Proof of Day posts and props (`proof_posts`, `props`) | A post with an optional **photo**, seen by connections for 48 hours | Ticked "16 or over" |
| Dots posts, stories, clubs, duels, kudos, pings | Habit posts to friends or "community" | Signed in |
| Public library (`library_submissions`) | Flashcard decks other learners made | **Checked by a moderator before publishing** |
| Shared study totals (`leaderboard`) | A group's or circle's total, and your own part | Members |

Gradify is not a search service and doesn't publish pornographic content, so those parts of the Act don't apply.

---

## 2. Children's access assessment

**Can children access the service?** Yes. Accounts are open from 13 (`community_profiles.over_13`), GCSE and
A-level courses are aimed at 14 to 18 year olds, and JuniorGradify is for younger children (without an account
and without community features). Age is self-declared by a tick box, which Ofcom doesn't treat as highly effective
age assurance.

**Is the service likely to attract a significant number of children?** Yes: it's a revision site for school exams.

**Result:** children can access Gradify and are likely to use it, so the **children's risk assessment (section 3b)
and the children's safety duties apply.**

Signed: ______________________ Date: ____________

---

## 3a. Illegal content risk assessment

Ofcom lists 17 kinds of priority illegal harm. Those that matter here, with Gradify's features:

| Harm | How it could happen on Gradify | Risk now | What's already in place |
|---|---|---|---|
| **Grooming / child sexual exploitation** | An adult contacts a child through a public subject chat or the tutor directory, then moves them elsewhere | **High** | Links, email addresses and phone numbers are blocked in chats and help requests (database triggers); "Don't arrange to meet anyone you only know from Gradify" in the terms; no private one-to-one chat outside groups and help requests |
| **Child sexual abuse material (CSAM)** | An image uploaded with a Proof of Day post | **Medium** (photos are seen only by connections, 48 hours, 16+) | Photos are shrunk and stripped of location data; posts can be shielded and reported; moderator function `moderate_proof_post` exists. **No hash matching against known CSAM** |
| **Harassment, threats, abuse, hate** | Messages in subject chats, group chats, help requests | **Medium** | Shield (hide a person for good), reports; a chat message is hidden after 3 reports. **No word filter; no tool to review chat reports** |
| **Encouraging or assisting suicide or self-harm** | Messages in chats | **Low to medium** | Community policy forbids it. **No signposting to support when it's reported** |
| **Fraud and financial scams** | Paid "tutoring" arranged through help requests | **Medium** | Contact details blocked; guardian advice for under-18s |
| **Terrorism, drugs, weapons, extreme pornography, intimate image abuse, others** | Not a likely use of a revision community | **Low** | Policy forbids anything illegal; reports and shields |

**Overall:** high for grooming because strangers (adults and children) can meet in public subject chats and through
the tutor directory, and medium for the rest.

Signed: ______________________ Date: ____________

## 3b. Children's risk assessment

Content harmful to children (primary priority: pornography, suicide, self-harm, eating disorders; priority:
bullying, abuse, hate, violence, dangerous stunts, harmful substances):

| Risk to children | Feature | Level | In place | Gap |
|---|---|---|---|---|
| Contact from adults they don't know | Subject chats, tutor and mentor directory | **High** | Contact-detail blocking, no DMs to strangers outside help requests | No age separation between adults and children; no extra checks for tutors |
| Bullying | Group chats, props, Dots | Medium | Shields, reports, "no mocking" rule, props for effort only, no like or follower counts | No review of chat reports |
| Self-harm / eating disorder content | Chats, photos | Low to medium | Community policy | No word or image screening; no support signposting |
| Sexual content or nudity in photos | Proof of Day | Low to medium | 16+ tick box, 48-hour visibility, connections only | No image screening |

Signed: ______________________ Date: ____________

---

## 4. Actions

**Before reopening the community features:**
1. **Apply the switch migration** in Supabase, and close it.
2. **Separate adults from under-18s** in subject chats and the tutor and mentor directory: an under-18 shouldn't be
   offered as a match for, or be reachable by, an adult they don't know. This needs an age band on the community
   profile (asked at sign-up, as `over_13` is now).
3. **A report review screen** for chat messages, like the library's moderation, so a person looks at each report
   rather than relying on 3 reports hiding it.
4. **Signposting:** when something is reported as self-harm or a safety worry, show Childline (0800 1111) and
   Samaritans (116 123) to the person reporting.
5. **Photos:** either remove photos from Proof of Day, or check them before they're shown (manual approval is
   enough at Gradify's size). Ask Ofcom's tool whether hash matching applies to Gradify; at its current size it
   may not, but record the answer.
6. **A named contact for complaints** about content, in the terms (the Act requires an easy way to report content
   and complain): `hello@getgradify.com`, with a promise of how quickly you'll respond.

**Soon after:**
7. Add a short "Safety" section to the terms that matches these duties (how to report, what you do, how to appeal).
8. Keep a simple log of reports and what you did about them.
9. Review this assessment whenever a community feature is added or changed, and at least once a year.
