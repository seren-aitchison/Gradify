#!/usr/bin/env bash
# Test a commit the way CI does: a fresh clone (no ignored or untracked files, no local caches), npm ci, the full suite,
# then every freshness check in .github/workflows/ci.yml's test job. Catches what a run in the working tree hides,
# such as a generated file that is only up to date locally.
#   scripts/content/clean-test.sh [commit]   (default HEAD; commit first: the clone sees only committed work)
set -euo pipefail
repo=$(git rev-parse --show-toplevel); rev=$(git -C "$repo" rev-parse "${1:-HEAD}")
dir=$(mktemp -d "${TMPDIR:-/tmp}/gradify-clean-XXXXXX"); trap 'rm -rf "$dir"' EXIT
git clone -q --no-hardlinks "$repo" "$dir" && git -C "$dir" checkout -q "$rev"
cd "$dir"
npm ci --no-audit --no-fund --prefer-offline >/dev/null   # as CI does (a symlinked node_modules trips the site build)
step() { echo "→ $1"; shift; "$@" || { echo "✗ FAILED: $*"; exit 1; }; }
step "npm test" npm test --silent
step "sites audit" node scripts/audit-sites.mjs
step "QA audit" node scripts/qa-audit.mjs
step "site build check" node scripts/build-site.mjs --check
step "search pages up to date" node scripts/build-seo.mjs --check
step "generated files" bash -c 'node scripts/build-sitemap.mjs && node scripts/sync-kit.mjs && node scripts/ix-manifest.mjs && node scripts/build-api.mjs && git diff --exit-code --stat -- sitemap.xml sitemaps/ supabase/functions/_shared/ supabase/dashboard/ kit/course/ix-manifest.js kit/api/'
step "visual inventory" node scripts/visual/inventory.mjs --check
echo "✓ clean checkout of ${rev:0:9} passes"
