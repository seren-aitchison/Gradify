// The switch for Gradify Admin and institution cards (strategy minutes §12; docs/STRATEGY-BUILD-PLAN.md Phase 6).
// OFF. Nothing in the app, the card stack or admin.html does anything for an institution while this is false, and the
// database refuses too until the owner sets institution_settings.enabled (supabase/migrations/20261218120000_institutions.sql).
// Turning it on is the owner's decision: it needs the migration applied, a first institution added by hand, the privacy
// page updated, and the legal review in docs/ACTIVATION.md ("Gradify Admin"). Both switches must be on.
export const INSTITUTIONS_ON = false;
/** The flag, or a test's override. */
export const institutionsOn = (override) => (override === undefined ? INSTITUTIONS_ON : Boolean(override));
