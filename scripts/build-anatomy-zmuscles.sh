#!/usr/bin/env bash
# Build the Z-Anatomy muscle layer for the male model (CC BY-SA 4.0, see kit/vendor/anatomy/ATTRIBUTION.md) into
# <work dir>/zmuscles-male.glb, then run scripts/build-anatomy-smooth.sh with the same work dir to bake it into
# kit/vendor/anatomy/anatomy-male-smooth.glb. Needs Blender's Python module (pip install bpy==5.3.0 on Python 3.13),
# numpy, scipy and npx; about 12 GB of memory.
#   scripts/build-anatomy-zmuscles.sh <work dir>
set -euo pipefail
here=$(cd "$(dirname "$0")/.." && pwd); work=${1:?work dir}; py=${BLENDER_PY:-python3}; mkdir -p "$work"
[ -d "$work/za-repo" ] || git clone --depth 1 https://github.com/Z-Anatomy/Models-of-human-anatomy "$work/za-repo"
[ -f "$work/za/Z-Anatomy/Startup.blend" ] || unzip -q -o "$work/za-repo/Z-Anatomy.zip" -d "$work/za"
"$py" -I "$here/scripts/blender/build-muscles.py" "$work/za/Z-Anatomy/Startup.blend" "$here/kit/vendor/anatomy/anatomy-male.glb" "$work/zmuscles-male.glb" "$work/zmuscles-report.json"
