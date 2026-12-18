#!/usr/bin/env bash
# Build the Z-Anatomy muscle layer for both models (CC BY-SA 4.0, see kit/vendor/anatomy/ATTRIBUTION.md) into
# <work dir>/zmuscles-male.glb and (warped onto the female body) zmuscles-female.glb, then run scripts/build-anatomy-smooth.sh with the same work dir to bake it into
# kit/vendor/anatomy/anatomy-male-smooth.glb. Needs Blender's Python module (pip install bpy==5.3.0 on Python 3.13),
# numpy, scipy and npx; about 12 GB of memory.
#   scripts/build-anatomy-zmuscles.sh <work dir>
set -euo pipefail
here=$(cd "$(dirname "$0")/.." && pwd); work=${1:?work dir}; py=${BLENDER_PY:-python3}; mkdir -p "$work"
[ -d "$work/za-repo" ] || git clone --depth 1 https://github.com/Z-Anatomy/Models-of-human-anatomy "$work/za-repo"
[ -f "$work/za/Z-Anatomy/Startup.blend" ] || unzip -q -o "$work/za-repo/Z-Anatomy.zip" -d "$work/za"
"$py" -I "$here/scripts/blender/build-muscles.py" "$work/za/Z-Anatomy/Startup.blend" "$here/kit/vendor/anatomy/anatomy-male.glb" "$work/zmuscles-raw.glb" "$work/zmuscles-report.json"
python3 -I "$here/scripts/fuller-zmuscles.py" "$work/zmuscles-raw.glb" "$work/zmuscles-base.glb"
python3 -I "$here/scripts/fuller-zmuscles.py" "$work/zmuscles-raw.glb" "$work/zmuscles-male.glb" 1.0 --male
# the female: the same muscles, warped onto the female model (Z-Anatomy has no female muscle set)
npx --yes gltfpack@1.3.0 -i "$here/kit/vendor/anatomy/anatomy-male.glb" -o "$work/plain-male.glb" -noq -kn 2>/dev/null
npx --yes gltfpack@1.3.0 -i "$here/kit/vendor/anatomy/anatomy-female.glb" -o "$work/plain-female.glb" -noq -kn 2>/dev/null
python3 -I "$here/scripts/warp-zmuscles-female.py" "$work/plain-male.glb" "$work/plain-female.glb" "$work/zmuscles-base.glb" "$work/zmuscles-female.glb"
# the male head: a scanned male head (Lee Perry-Smith, CC BY 3.0) fitted to the male skull
python3 -I "$here/scripts/make-male-head-scan.py" "$work/plain-male.glb" "$here/scripts/vendor/LeePerrySmith.glb" "$work/head-male.glb"
