#!/usr/bin/env bash
# Build kit/vendor/anatomy/anatomy-{male,female}-smooth.glb: the standard models with every muscle (and the skin
# surface behind the head) under 24k triangles Loop-subdivided once. Needs python3 + numpy and npx.
#   scripts/build-anatomy-smooth.sh [work dir]
set -euo pipefail
here=$(cd "$(dirname "$0")/.." && pwd); work=${1:-$(mktemp -d)}; a="$here/kit/vendor/anatomy"
for s in male female; do
  npx --yes gltfpack@1.3.0 -i "$a/anatomy-$s.glb" -o "$work/plain-$s.glb" -noq -kn 2>/dev/null
  z=(); [ -f "$work/zmuscles-$s.glb" ] && z=(24000 "$work/zmuscles-$s.glb"); [ "$s" = male ] && [ -f "$work/head-male.glb" ] && z+=("$work/head-male.glb")
  python3 "$here/scripts/subdivide-anatomy.py" "$work/plain-$s.glb" "$a/catalog.json" "$work/sub-$s.glb" "${z[@]}"
  npx --yes gltfpack@1.3.0 -i "$work/sub-$s.glb" -o "$a/anatomy-$s-smooth.glb" -cc -kn -vpf -vn 10 -vc 8 2>/dev/null
  ls -la "$a/anatomy-$s-smooth.glb"
done
