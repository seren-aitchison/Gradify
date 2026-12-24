"""Write diagram specs for any course from a batch file (scripts/diagrams/<course>/uNN.py), and the matching plan rows.

    from specwriter import Batch
    B = Batch("nursing", "u01")
    B.mk("u01-06", "nurs-nmc-code-themes", "blocks", title, caption, alt, description, terms=[...], **renderer_data)
    B.skip("u01-02", "a history lesson: a timeline would only repeat the text")
    B.reuse("u02-03", "bio-negative-feedback", "what it shows")   # a diagram placed with `also`
    B.save()

Each mk() rewrites kit/diagrams/specs/<id>.json. The lesson is named by its permanent id; its title is looked up in
kit/courses/<course>/ids.js, so a renamed lesson cannot leave a diagram pointing nowhere. `terms` are words the
diagram uses that the lesson text must contain (the build checks them). save() writes kit/diagrams/plans/<course>/<unit>.mjs
with one row per lesson assessed, which kit/diagrams/plans/<course>.mjs collects."""
import json, os, re, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
SPECS = os.path.join(ROOT, "kit/diagrams/specs")
_RENDERERS = None


def renderer_names():
    """Every renderer the build knows (scripts/diagrams/renderer-names.mjs), loaded once per run."""
    global _RENDERERS
    if _RENDERERS is None:
        out = subprocess.run(["node", os.path.join(ROOT, "scripts/diagrams/renderer-names.mjs")], capture_output=True, text=True, check=True)
        _RENDERERS = frozenset(json.loads(out.stdout))
    return _RENDERERS


def check_renderer(id, renderer, title):
    """Refuse a spec whose renderer isn't a real one. The usual cause is a chart call with its renderer left out
    (B.mk(lesson, id, "Some title", ...)), which shifts every argument along one: the title lands in the renderer slot."""
    if renderer in renderer_names():
        return
    hint = ""
    if not re.fullmatch(r"[a-z0-9-]+", str(renderer)):
        hint = (f' "{renderer}" looks like a title, so the renderer argument is probably missing:'
                f' B.mk(lesson, "{id}", "barchart" or "graph" or …, "{renderer}", caption, …)')
    raise AssertionError(f"{id}: no renderer called {renderer!r}.{hint}")


def lesson_ids(course):
    src = open(os.path.join(ROOT, f"kit/courses/{course}/ids.js"), encoding="utf8").read()
    return {k: json.loads(f'"{v}"') for k, v in re.findall(r'"(u\d\d-\d\d)":\s*"((?:[^"\\]|\\.)*)"', src)}


class Batch:
    def __init__(self, course, unit):
        self.course, self.unit, self.ids, self.rows = course, unit, lesson_ids(course), []

    def mk(self, lesson, id, renderer, title, caption, alt, description=None, terms=(), shows=None, **body):
        assert lesson.startswith(self.unit), f"{lesson} is not in {self.unit}"
        check_renderer(id, renderer, title)
        assert description is not None, f"{id}: mk() needs lesson, id, renderer, title, caption, alt and description"
        spec = {"id": id, "renderer": renderer, "course": self.course, "unit": lesson[:3], "lesson": self.ids[lesson],
                "title": title, "caption": caption, "alt": alt, "description": list(description), "terms": list(terms)}
        clash = set(body) & set(spec)
        assert not clash, f"{id}: renderer data can't use the spec's own field names {sorted(clash)}"
        spec.update(body)
        path = os.path.join(SPECS, f"{id}.json")
        # keep a placement in other lessons and any recorded review when the spec is rewritten
        # an id is permanent and names one diagram: refuse to overwrite one written by another unit or course,
        # or one already made earlier in this batch
        assert not any(r[2] == id and r[1] != "reuse" for r in self.rows), f"{id} is made twice in {self.course} {self.unit}"
        if os.path.exists(path):
            old = json.load(open(path, encoding="utf8"))
            assert (old.get("course"), old.get("unit")) == (self.course, spec["unit"]), \
                f"{id} already belongs to {old.get('course')} {old.get('unit')} ({old.get('title')}): choose another id or reuse it"
            for k in ("also", "review"):
                if k in old and k not in spec:
                    spec[k] = old[k]
        with open(path, "w", encoding="utf8") as f:
            json.dump(spec, f, ensure_ascii=False, indent=1)
            f.write("\n")
        self.rows.append([lesson, renderer, id, shows or title])
        return spec

    def reuse(self, lesson, id, shows):
        self.rows.append([lesson, "reuse", id, shows])

    def skip(self, lesson, reason):
        self.rows.append([lesson, None, reason])

    def save(self):
        d = os.path.join(ROOT, "kit/diagrams/plans", self.course)
        os.makedirs(d, exist_ok=True)
        rows = sorted(self.rows, key=lambda r: r[0])
        with open(os.path.join(d, f"{self.unit}.mjs"), "w", encoding="utf8") as f:
            f.write(f"// {self.course} visual plan, {self.unit}: written by scripts/diagrams/{self.course}/{self.unit}.py (see kit/diagrams/plans/{self.course}.mjs).\n")
            f.write("export const PLAN = [\n")
            for r in rows:
                f.write(f"  {json.dumps(r, ensure_ascii=False)},\n")
            f.write("];\n")
        units = sorted(f[:-4] for f in os.listdir(d) if f.endswith(".mjs"))
        with open(os.path.join(ROOT, "kit/diagrams/plans", f"{self.course}.mjs"), "w", encoding="utf8") as f:
            f.write(f"// The {self.course} diagram plan: one file per unit in kit/diagrams/plans/{self.course}/, written by\n"
                    f"// scripts/diagrams/{self.course}/uNN.py (scripts/diagrams/specwriter.py). Rows: [lessonId, renderer, diagramId, what it shows],\n"
                    f"// [lessonId, \"reuse\", diagramId, what it shows] for a diagram placed from another course (spec.also), or\n"
                    f"// [lessonId, null, reason] for a lesson assessed without one. Run: node scripts/diagrams/coverage.mjs {self.course}\n")
            for u in units:
                f.write(f'import {{ PLAN as {u.upper()} }} from "./{self.course}/{u}.mjs";\n')
            f.write(f'export const NAME = "{self.course.capitalize()}";\n')
            f.write(f"export const PLAN = [{', '.join('...' + u.upper() for u in units)}];\n")
        print(f"{self.course} {self.unit}: {sum(1 for r in rows if r[1] not in (None, 'reuse'))} diagrams, "
              f"{sum(1 for r in rows if r[1] == 'reuse')} reused, {sum(1 for r in rows if r[1] is None)} assessed without one")
