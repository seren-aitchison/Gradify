# Built from the end backwards

Status notes for work done out of order from `docs/STRATEGY-BUILD-PLAN.md`. One section per task.

## Phase 6: Gradify Admin (institutions, minutes §11 and §12)

**Built (all switched off)**
- `admin.html` and `kit/institutions/admin-view.js`: the web-only portal. Card templates (name, deadline rule, completion record, audience label), groups (role, department, site, with a join code), assignment, a completion-only dashboard (name, card, status, time; CSV export) and the permission matrix.
- `kit/institutions/`: `rules.js` (once, yearly, every n months, with lead days), `grants.js` (the institution card as a grant: one card, four fields, revocable), `matrix.js` (institution vs partner vs self, per action), `dashboard.js` (re-projects to four fields plus the institution's own due date; no grades, no time on task), `ingest.js` (accepted institutional deadlines become plan blocks tagged with their source; only the institution can move them, the person's own blocks are never touched), `record.js` (the portable completion record, graded `self`), `invite.js`, `client.js`.
- The person's side: `kit/app/work-views.js` at `#/work` (accept, decline, mark done, stop them seeing it, leave, download records), the Work card (`kit/cards/compliance/`, tagged "Work", isolated from private cards).
- `supabase/migrations/20261218120000_institutions.sql`: tables with RLS, security-definer functions, and the second switch `institution_settings.enabled`. Real-Postgres tests in `tests/institutions-db.test.mjs` prove admins can read no person's table, can't see another institution, see only the four fields while a grant is live, and that the completion record outlives leaving.
- The plan's grants model: this implements the institution audience only (`institution_grants`, `kit/institutions/grants.js`), in its own names so it doesn't collide with batch 8's general grants. It follows the `{ card, audience, fields, expires }` shape.

**Flagged off**: `INSTITUTIONS_ON` in `kit/institutions/flag.js` and `institution_settings.enabled` in the database. No institution is named or seeded.

**Owner must**: see `docs/ACTIVATION.md`, "Gradify Admin". In short: legal review and privacy page, apply the migration, add the first institution by hand, flip both switches. Decide audit retention, whether to add institution co-signing (partner grade), and how invitations are pushed. Not built: Career, Reverse Verification, institution co-signature, a notification on invitation.
