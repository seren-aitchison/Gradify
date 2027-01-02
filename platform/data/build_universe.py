#!/usr/bin/env python3
"""Lays out the Gradify knowledge universe from the content API (kit/api/v1), so the browser only has to draw it.

Each course is a system placed on a galaxy arm next to the others in its field; its units orbit it. Lesson titles are
kept for search and deep links. Output is deterministic (CI rebuilds it and compares), so no dates and no randomness.
"""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
API = ROOT / "kit" / "api" / "v1"
OUT = Path(__file__).resolve().parents[1] / "public" / "data" / "universe.json"

FIELDS = [
    ("Science", "#4fd1a5", ["biology", "chemistry", "physics", "ecology", "psychology", "research"]),
    ("Numbers and machines", "#5aa9ff", ["maths", "computing", "engineering", "finance", "investing", "business"]),
    ("Health", "#ff6b8a", ["medicine", "nursing", "pharmacy", "dentistry", "veterinary", "health", "sport"]),
    ("Humanities", "#ffb454", ["history", "law", "literature", "sociology", "japanese", "spanish"]),
    ("Making and working", "#b48cff", ["art", "design", "music", "careers", "professional", "teaching"]),
    ("School and university", "#f2e36b", ["gcse", "primary", "university"]),
]


def main() -> None:
    catalogue = {c["slug"]: c for c in json.loads((API / "catalogue.json").read_text("utf-8"))["courses"]}
    listed = [slug for _, _, slugs in FIELDS for slug in slugs]
    missing = sorted(set(catalogue) - set(listed))
    if missing:
        raise SystemExit(f"Give these courses a field in build_universe.py: {', '.join(missing)}")

    courses = []
    for f, (_, _, slugs) in enumerate(FIELDS):
        here = [s for s in slugs if s in catalogue and catalogue[s]["page"]]
        for i, slug in enumerate(here):
            meta = catalogue[slug]
            detail = json.loads((API / "courses" / f"{slug}.json").read_text("utf-8"))
            # one spiral arm per field; further along the arm is further out and turned a little more
            radius = 14 + i * 7.5
            angle = f * math.tau / len(FIELDS) + i * 0.34
            units = []
            for u_index, unit in enumerate(detail["units"]):
                orbit = 2.2 + 0.28 * u_index
                a = u_index * 2.399963  # the golden angle keeps neighbours apart
                units.append({
                    "id": unit["id"],
                    "title": unit["title"],
                    "p": [round(orbit * math.cos(a), 3), round(0.55 * math.sin(u_index * 1.7), 3), round(orbit * math.sin(a), 3)],
                    "lessons": [[l["id"], l["title"]] for l in unit["lessons"]],
                })
            courses.append({
                "slug": slug,
                "name": meta["name"],
                "site": meta["site"],
                "page": meta["page"],
                "field": f,
                "p": [round(radius * math.cos(angle), 3), round(2.4 * math.sin(i * 1.3 + f), 3), round(radius * math.sin(angle), 3)],
                "units": units,
            })

    OUT.parent.mkdir(parents=True, exist_ok=True)
    data = {"fields": [{"name": n, "colour": c} for n, c, _ in FIELDS], "courses": courses}
    OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", "utf-8")
    lessons = sum(len(u["lessons"]) for c in courses for u in c["units"])
    print(f"universe.json: {len(courses)} courses, {sum(len(c['units']) for c in courses)} units, {lessons} lessons")


if __name__ == "__main__":
    main()
