# Gradify Life: the build checklist

Every item from the original LifeOS brief (and the follow-up conversation it came with), one line each, with where it
lives. `[x]` built and tested; `[~]` built as far as the web can go, with the reason; `[n/a]` doesn't apply to
Gradify's stack, with the reason. The product description is docs/product/LIFEOS.md.

## Philosophy and architecture
- [x] You shouldn't have to manage your life to use the app: capture first, organise later, passive inference
- [x] Six layers: command centre, life domains, time & execution, intelligence, automation, personal database
- [x] Everything feeds everything: poor sleep lightens the plan; spending updates budget; a flight updates calendar, checklist and budget
- [x] One engine, not 12 mini-apps; five primitives + one link table (EAL)
- [x] Event-driven, one-way ingestion queue; only calendar and tasks two-way
- [x] Progressive disclosure: areas appear when data enters them

## 2. The Today command centre
- [x] Today: date, time, weather, location (opt-in), day progress
- [x] Daily briefing: what's happening, changes, priorities, warnings, "things you might not have noticed"
- [x] Next up: upcoming event, countdown, preparation needed
- [x] Daily 3
- [x] Time remaining: free vs committed
- [x] Life scorecard
- [x] Quick capture
- [x] Inbox
- [x] Habit progress
- [x] Energy (estimated or reported)
- [x] Deadline radar
- [x] Progress towards goals
- [x] Four functional zones (briefing, execution split, radar, quick pulse)
### Widget system
- [x] Drag-and-drop
- [x] Resizable (compact, standard, expanded)
- [x] Collapsible
- [x] Expandable into a full page
- [x] Configurable data source — each widget with a filter can show one area (customise → its area menu)
- [x] Filterable by timeframe — radar: 7, 14, 30 or 90 days ahead
- [x] Reorderable
- [x] Pin-able
- [x] Hide without deleting data
- [x] Conditional (travel widget only when travelling)
- [x] Live data where connected — clock and countdowns, weather (opt-in), calendars via Smart Plan; nothing else connects live (see Integrations)
- [x] Presets: Balanced, Focus, Wellness, Financial, Minimal, Custom

## 3. What it tracks (twelve areas)
### I. Time, calendar & productivity
- [x] Events, schedules, appointments, travel time, deadlines, tasks, estimated vs actual duration
- [x] Free time, deep work, focus sessions, breaks, recurring commitments, overdue/rescheduled/cancelled
- [x] Planned vs actual time, weekly allocation, uncommitted time
- [x] Calendar intelligence: suggest slots, no double booking, travel buffers, overloaded days, fixed/flexible/optional, re-plan on change, unrealistic schedules — travel time each way on events: kept free by the planner, "leave by", and clashes when two events are too close to travel between
- [x] Widgets: timeline, next event, countdown, free-time finder, allocation, planned vs actual, overbooking alert, focus tracker
### II. Tasks, projects & execution
- [x] Task fields: description, category, project, priority, deadline, start, estimate, actual, status, subtasks, dependencies, recurrence, context, energy, location, tags, notes, reminders, scheduling, history, delegation, source
- [x] Projects: objective, milestones, tasks, timeline, progress, budget, documents, contacts, risks, dependencies, notes, next action, deadline, status, archive
- [x] Views: Today, Upcoming 7/14/30, Overdue, Inbox, Kanban, List, Timeline, Calendar, by priority, context, energy, area
- [x] Task intelligence: urgent, important, postpone, delegate, automate, too long, blocking, fits today, matches energy
- [x] "What should I do next?"
### III. Health, fitness & wellness
- [x] Physical: weight, measurements, heart rate, activity, steps, workouts, recovery, appointments, symptoms, medication + adherence, allergies, conditions, records (optional, private) — heart rate, steps, symptoms, allergies and conditions, weight, workouts, medication, appointments
- [x] Sleep: duration, bedtime/wake, consistency, quality, debt, trends, sleep vs performance
- [x] Fitness: plans, history, records, rest days, consistency
- [x] Nutrition: food log, water, caffeine, meal plans, preferences, allergies — water and caffeine counters, meals, recipes, shopping from meals
- [x] Mental wellbeing: mood, stress, energy, journaling, gratitude, burnout indicators (never shaming)
### IV. Finances & wealth
- [x] Accounts, income, expenses, recurring, subscriptions, bills, essential vs discretionary
- [x] Budgets: monthly/category, remaining, rollover, savings allocation, annual expenses, emergency fund — per-budget spending this month, roll-over, projection; emergency fund in months
- [x] Planning: net worth, cashflow, savings rate, debt payoff, goals, forecasts — net worth, debt payoff per debt, the avalanche order for several, savings rate, end-of-month forecast
- [x] Bills & subscriptions: provider, amount, date, frequency, renewal, cancellation deadline, price increase
- [x] Intelligence: shortfalls, unusual transactions, subscription waste, end-of-month forecast, payment increases
### V. Career, education & development
- [x] Career: roles, skills, portfolio, CVs, applications, interviews, follow-ups, achievements
- [x] Job search tracker with stages, follow-up dates, outcome, feedback
- [x] Education: Gradify itself (courses, revision, deadlines, exams) linked in
- [x] Learning system: skill tree, levels, practice hours, reading list, spaced repetition (Gradify)
### VI. Relationships (personal CRM, human not sales)
- [x] People: relationship, birthday, important dates, last contact, frequency, memories, interests, gift ideas, conversation reminders
- [x] Social plans, RSVP, shared expenses — RSVP on events; shared costs split and settled in the fewest payments
- [x] No scores, no ranking, user-controlled reminders
### VII. Home
- [x] Property details, room inventory, appliances, manuals, warranties, serial numbers, repairs, maintenance, utilities, meter readings — rooms and their items with value, meter readings and usage per day, appliances, warranties, servicing
- [x] Cleaning routines, maintenance schedules, warranty expiry, contractor contacts
- [x] Grocery list, pantry, supplies, shared chores
### VIII. Food, shopping & consumption
- [x] Shopping lists, wishlists, return deadlines, delivery tracking, recurring purchases — wishlist, orders with courier, tracking link, expected date and return-by on the radar; delivery emails read
- [x] Wardrobe: items, cost per wear, outfits, maintenance
- [x] Beauty & personal care: products, routines, expiry, replenishment — products with opened date and use-within months, restock
- [x] Recipes, meal plans, pantry, grocery list from meals
### IX. Goals & life planning
- [x] Goals: why it matters, target date, milestones, linked projects/tasks/habits, money and time needed, review schedule
- [x] Life vision: 1/3/5/10-year, bucket list, values
- [x] Milestone tracking and forecast
- [x] Goal intelligence: goals without actions, conflicting deadlines, feasibility, falling behind, no longer relevant
### X. Travel & experiences
- [x] Trips, bookings, references, insurance, passport expiry, visas, packing, budget, companions, itinerary, documents
- [x] Widgets: upcoming trip, countdown, packing checklist, itinerary, budget, document checklist
### XI. Digital life & admin
- [x] Documents with issuer, expiry, renewal, version
- [x] Digital housekeeping: backups, subscription reviews, account security reminders
- [x] Email intelligence: bills, receipts, bookings, deadlines, email-to-task
### XII. Routines, habits & systems
- [x] Habits: frequency, minimum viable version, consistency (not brittle streaks), skip rules, reminders
- [x] Routines: morning, evening, weekly reset, Sunday planning, monthly reset
- [x] Habit intelligence: consistency, patterns, abandonment, suggested adjustments

## 4. UX and navigation
- [x] Primary navigation: Life section in the sidebar; collapsible, context-aware
- [x] Command palette (⌘K) with Life actions: add task, schedule, plan my week, log a run, start focus, find
- [x] Global quick capture from anywhere (palette, share sheet, browser bookmarklet, voice, paste)
- [x] Universal search across every area, with filters and plain queries
- [x] Contextual navigation: every record links to every other
- [x] Mobile: bottom nav, swipe to complete/snooze, long-press edit, haptics, deep links, share-sheet capture, app shortcuts, offline

## 5. Intelligence
- [x] Life assistant that answers and acts (with confirmation for consequential changes)
- [x] Proactive intelligence, limited so it never becomes stress
- [x] Forecast engine: time, money, goals, routines, projects
- [x] Analytics: time, money, goals, health, productivity, life balance (descriptive)
- [x] Constraint collision detection
- [x] Confidence and autonomy tiers (silent, staged, hard confirmation)

## 7. Non-negotiable UX features
- [x] Universal search, command palette, quick capture, contextual links, breadcrumbs, recent items, pinned items
- [x] Undo, autosave, bulk actions, keyboard shortcuts, custom/saved views, smart defaults, inline editing, progressive disclosure
- [x] Personalisation: dashboard, widget order and size, themes, dark/light, accent, compact/comfortable, font size, reduced motion, custom tags, favourite views
- [x] Organisation: tags, collections, archive, templates, filters, sorting, saved views, trash with recovery — built-in and your own templates (save any record as one)
- [x] Notification centre: snooze, done, dismiss, quiet hours, priorities, per-area controls, digest mode

## 8. Synchronisation
- [~] Calendar, email, health, banking, tasks, contacts, wearables, weather, maps, browser — partly: calendar (live), weather (live), maps (open any place in Apple or Google Maps), browser (bookmarklet, share target), and file imports for contacts, banks, tasks, health and wearables, plus pasted emails. Not built: live bank, email and health sign-in. Each needs the provider's approval (FCA registration for Open Banking, Google and Microsoft app verification, a native app for Apple Health) and a server to hold tokens, which Gradify deliberately doesn't keep (privacy.html, “No calendar links or sign-ins”)
- [x] Sync status, error reporting, duplicate detection, data provenance, permissions, import/export
- [x] Integration health panel — each connection's last import, what it added, and any error, in Life settings

## 9. Design system
- [x] Apple × Linear × fintech × productivity, not a generic AI dashboard
- [x] High contrast, elegant density, liquid surfaces, functional colour, consistent spacing, motion, haptics, clear type, minimal chrome, adaptive density, safe customisation
- [x] Palette: deep forest, teal, soft sage, warm white, charcoal, amber, red, blue, grey; a colour always means the same thing
- [x] Widget structure: header, title, metric, content, actions, footer; loading, empty, error states
- [x] One border radius, no excessive gradients, no unreadable grey text

## 10. Onboarding
- [x] Step 1: name, timezone, week start, working hours, sleep, notifications, areas, accessibility
- [x] Step 2: beautiful area selection (12 areas)
- [x] Step 3: integrations offered, never forced
- [x] Step 4: import tasks, calendars, notes, documents, habits, financial data, contacts, existing goals
- [x] Step 5: baseline questions (goals, priorities, overwhelm, improve, commitments, automatic)
- [x] Step 6: dashboard built from areas, connected data and priorities
- [x] Step 7: guided life reset: calendar, tasks, finances, goals, home, commitments, forgotten things, plan
- [x] Zero-config: one tap to start with the basics

## 11. Privacy, security and trust
### Privacy
- [x] Domain-specific permissions; optional health, financial and relationship tracking; explicit consent for sensitive areas
- [x] Private-by-default records; clear data usage; no unnecessary collection
- [x] Export all data; delete data; delete individual areas; receipts
- [x] Disable AI processing; disable integrations
- [x] Audit AI and automation actions; transparent recommendations
### Security
- [x] Encryption in transit and at rest
- [x] End-to-end encryption of private records (zero-knowledge), per-area keys, crypto-shredding, padding, AAD binding
- [x] Recovery key; passphrase change (key rotation); panic lock; auto-lock when idle
- [x] Secure authentication; multi-factor authentication (TOTP)
- [x] Session management; device management; sign out other devices
- [x] Biometric lock where supported
- [x] Sensitive-data access controls (locked until unlocked)
- [n/a] Secure OAuth token storage — no OAuth tokens are stored: Gradify takes no calendar, bank or email sign-ins (see privacy.html)
- [x] Data isolation (row-level security)
- [x] Backups and recovery (restore from an export)
- [x] Security monitoring
### AI safeguards
- [x] Ask before messages, money and deleting; never silently change commitments
- [x] Fact vs estimate; label suggestions; rollback; action history
### Legal (UK GDPR / Data (Use and Access) Act 2025)
- [x] Lawful basis and explicit Article 9 consent for health data
- [x] Explanations and human override for automated scheduling (Articles 22A–22D)
- [x] Export (Articles 15/20) and erasure (Article 17)
- [x] DPIA and privacy notice

## 12. Differentiating features
- [x] 1 Focus Mode
- [x] 2 Weekly Life Review
- [x] 3 Life Timeline
- [x] 4 Personal Knowledge Graph
- [x] 5 Journal & Reflection (incl. voice journaling)
- [x] 6 Life Inbox Zero (thoughts, emails, tasks, screenshots, receipts, reminders, ideas)
- [x] 7 Decision Log
- [x] 8 Life Seasons (and modes)
- [x] 9 Emergency & Important Information vault
- [x] 10 Life Balance & Reality Check
- [x] 11 Future Self
- [x] 12 Life Automation Builder
- [x] Graceful decay / "bankruptcy" reset
- [x] Shared contexts (household, partner) with private areas kept private

## 13. Master UX checklist
- [x] Personalised dashboard · Responsive · Custom widgets · Drag-and-drop · Resizing · Presets
- [x] Universal search · Command palette · Global quick capture · Contextual navigation
- [x] Calendar integration · Task engine · Goal engine · Project engine · Unified inbox · Life assistant
- [x] Proactive notifications · Analytics · Forecasting · Habit system · Routine system
- [~] Mobile widgets · Lock-screen widgets · Voice capture — partly: voice capture is built; home-screen and lock-screen widgets need a native app
- [~] Email intelligence · Financial integration · Health integration · Automation builder · Offline — partly: email, money and health come from pasted emails and file imports, not live connections
- [x] Life timeline · Knowledge graph · Decision log · Life seasons · Personal CRM · Household inventory
- [x] Travel planning · Wardrobe management · Meal planning · Emergency vault
- [x] Accessibility · Data export · Privacy controls · Undo/recovery · Autosave · Keyboard shortcuts · Saved views · Bulk actions · Notification controls

## 14. Build order
- [x] Phase 1 core: data model, preferences, areas, tasks, projects, goals, events, notes, tags, relationships, reminders, recurrence, search, inbox, capture, dashboard, widgets, calendar, notifications, autosave, archive, undo, responsive, privacy
- [x] Phase 2 modules: habits, routines, health, finances, home, shopping, relationships, career, learning, travel, digital admin
- [~] Phase 3 sync: calendar, email, health, banking, contacts, wearables, tasks, cloud documents, browser capture, external sync — partly: calendar sync, browser and share-sheet capture, file imports; live email, banking, health and wearable sync need provider approval and a native app
- [x] Phase 4 intelligence: assistant, briefing, weekly review, suggestions, scheduling, forecasting, analytics, goal prediction, patterns, contextual recommendations
- [x] Phase 5 automation: rule engine, trigger/action, AI workflow builder, scheduled automations, external actions, multi-step, permissions — external actions are drafts you confirm and send yourself (mailto), by design
- [~] Phase 6 advanced: graph, timeline, decision log, seasons, CRM, vault, household intelligence, advanced forecasting, offline-first, native mobile — partly: everything but native mobile apps

## The vision
- [x] Calendar knows commitments; tasks know goals; goals know projects; projects know deadlines; budget knows plans; routines adapt; assistant knows context; dashboard tells you what matters
- [x] The master blueprint: every page, widget, entity, interaction, path, integration and automation (docs/product/LIFEOS.md)

## From the Gemini follow-up (only what applies to Gradify's stack)
- [x] Card-deck UI for Gradify Life on iPhone, one card per area
- [x] "Birthday card for Sue, Friday 2pm": prerequisite, place, duration, lead time, cutoff
- [x] Capacity-aware auto-plan respecting fixed blocks
- [n/a] Next.js route adapters, release-gate CLI, GitHub Actions YAML generators: Gradify is a static vanilla-JS site
- [n/a] Supabase HMAC domain tokens per table: Life records live in the existing synced learner_state record, encrypted client-side instead
