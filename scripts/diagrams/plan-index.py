"""Rewrite kit/diagrams/plans/<course>.mjs to collect every unit plan in kit/diagrams/plans/<course>/.
    python3 scripts/diagrams/plan-index.py medicine "Medicine" """
import os, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
course, name = sys.argv[1], sys.argv[2]
d = os.path.join(ROOT, "kit/diagrams/plans", course)
units = sorted(f[:-4] for f in os.listdir(d) if f.endswith(".mjs"))
out = [f"// The {course} diagram plan: one file per unit in kit/diagrams/plans/{course}/, written by",
       f"// scripts/diagrams/{course}/uNN.py (scripts/diagrams/specwriter.py); this index by scripts/diagrams/plan-index.py.",
       f"// Run: node scripts/diagrams/coverage.mjs {course}"]
out += [f'import {{ PLAN as {u.upper()} }} from "./{course}/{u}.mjs";' for u in units]
out += [f'export const NAME = "{name}";', "export const PLAN = [" + ", ".join(f"...{u.upper()}" for u in units) + "];", ""]
open(os.path.join(ROOT, "kit/diagrams/plans", f"{course}.mjs"), "w").write("\n".join(out))
