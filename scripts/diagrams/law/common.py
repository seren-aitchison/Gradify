"""Shared helpers for the law diagram batches (scripts/diagrams/law/uNN.py).

Each helper builds one kind of diagram and, unless given, writes its alt text and description from the same content
the picture draws, so the words a screen reader hears can't drift from the drawing."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

CS = ("a1", "a3", "a4", "a5", "a2", "muted")


def _d(s):
    s = s.strip()
    return s if s.endswith((".", "?", ")")) else s + "."


class Law:
    def __init__(self, unit):
        self.B = Batch("law", unit)

    def save(self):
        self.B.save()

    # two columns: a label and what it means
    def table(self, lesson, id, title, caption, terms, rows, alt=None, desc=None, head=None):
        blocks, r0 = [], 0
        if head:
            blocks += [{"label": head[0], "col": 0, "row": 0, "colour": "muted"}, {"label": head[1], "col": 1, "row": 0, "colour": "muted"}]
            r0 = 1
        for r, (a, b) in enumerate(rows):
            c = CS[r % len(CS)]
            blocks += [{"label": a, "col": 0, "row": r + r0, "colour": c}, {"label": b, "col": 1, "row": r + r0, "colour": c}]
        alt = alt or f"{title}. " + "; ".join(f"{a}: {b}" for a, b in rows) + "."
        desc = desc or [_d(f"{a}: {b}") for a, b in rows]
        self.B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
                  cols=2, rows=len(rows) + r0, cover=True, rowH=58, narrowGrid=True, narrowRowH=72, blocks=blocks)

    # three or more columns: a heading row, then one row per aspect
    def grid(self, lesson, id, title, caption, terms, head, rows, alt=None, desc=None, rowH=58):
        n = len(head)
        blocks = [{"label": h, "col": i, "row": 0, "colour": "muted" if i == 0 else CS[(i - 1) % len(CS)]} for i, h in enumerate(head) if h]
        for r, row in enumerate(rows):
            assert len(row) == n, f"{id}: row {row[0]} has {len(row)} cells, not {n}"
            blocks += [{"label": cell, "col": i, "row": r + 1, "colour": "muted" if i == 0 else CS[(i - 1) % len(CS)]} for i, cell in enumerate(row)]
        alt = alt or f"{title}. Columns: {', '.join(head[1:])}. " + " ".join(
            f"{row[0]}: " + "; ".join(f"{head[i]}, {row[i]}" for i in range(1, n)) + "." for row in rows)
        desc = desc or [_d(f"{row[0]}: " + "; ".join(f"{head[i]}: {row[i]}" for i in range(1, n))) for row in rows]
        self.B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
                  cols=n, rows=len(rows) + 1, cover=bool(head[0]), rowH=rowH, narrowGrid=True, narrowRowH=rowH + 16, blocks=blocks)

    # two lists side by side under their headings (for and against, strengths and weaknesses)
    def pair(self, lesson, id, title, caption, terms, heads, left, right):
        n = max(len(left), len(right))
        blocks = [{"label": heads[0], "col": 0, "row": 0, "colour": "a1"}, {"label": heads[1], "col": 1, "row": 0, "colour": "a3"}]
        blocks += [{"label": t, "col": 0, "row": i + 1, "colour": "muted"} for i, t in enumerate(left)]
        blocks += [{"label": t, "col": 1, "row": i + 1, "colour": "muted"} for i, t in enumerate(right)]
        alt = f"{title}. {heads[0]}: {'; '.join(left)}. {heads[1]}: {'; '.join(right)}."
        desc = [_d(f"{heads[0]}: {', '.join(left)}"), _d(f"{heads[1]}: {', '.join(right)}")]
        self.B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms, cols=2, rows=n + 1, cover=True, rowH=52,
                  narrowGrid=True, narrowRowH=64, blocks=blocks)

    # a row of boxes, each with an optional note
    def row(self, lesson, id, title, caption, terms, items, alt=None, desc=None, rowH=120):
        alt = alt or f"{title}. " + "; ".join(f"{l}: {n}" if n else l for l, n in items) + "."
        desc = desc or [_d(f"{l}: {n}" if n else l) for l, n in items]
        self.B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms, cols=len(items), rows=1, cover=True, rowH=rowH,
                  blocks=[{"label": l, **({"note": n} if n else {}), "col": i, "row": 0, "colour": CS[i % 6]} for i, (l, n) in enumerate(items)])

    # free layout: blocks given directly (label, col, row, cs, note, colour)
    def layout(self, lesson, id, title, caption, terms, cols, rows, blocks, alt, desc, rowH=70):
        self.B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms, cols=cols, rows=rows, cover=True, rowH=rowH,
                  narrowGrid=True, narrowRowH=rowH + 14, blocks=blocks)

    # steps in order, ending in a result
    def chain(self, lesson, id, title, caption, terms, steps, end, alt=None, desc=None):
        assert len(steps) >= 3, f"{id}: a chain needs at least three steps"
        alt = alt or f"{title}. " + " Then ".join(f"{l} ({n})" if n else l for l, n in steps) + f". Result: {end}."
        desc = desc or [_d(f"Step {i + 1}, {l}: {n}" if n else f"Step {i + 1}: {l}") for i, (l, n) in enumerate(steps)] + [_d(f"Result: {end}")]
        self.B.mk(lesson, id, "process", title, caption, alt, desc, terms=terms, kind="chain", end=end,
                  steps=[{"label": l, **({"note": n} if n else {})} for l, n in steps])

    # a centre and the things around it
    def radial(self, lesson, id, title, caption, terms, centre, arms, alt=None, desc=None, offset=45):
        alt = alt or f"{title}. Around {centre}: " + "; ".join(f"{l} ({n})" if n else l for l, n in arms) + "."
        desc = desc or [_d(f"{l}: {n}" if n else l) for l, n in arms]
        n = len(arms)
        self.B.mk(lesson, id, "radial", title, caption, alt, desc, terms=terms, count=n + 1, inward=True, centre={"label": centre},
                  arms=[{"label": l, **({"note": t} if t else {}), "dir": round(offset + i * 360 / n)} for i, (l, t) in enumerate(arms)])

    # an order of rank or authority, top first
    def stack(self, lesson, id, title, caption, terms, items, arrow, alt=None, desc=None):
        alt = alt or f"{title}, from the top: " + "; ".join(f"{l}, {d}" for l, d in items) + f". Arrow: {arrow}."
        desc = desc or [_d(f"{i + 1}. {l}: {d}") for i, (l, d) in enumerate(items)]
        self.B.mk(lesson, id, "layers", title, caption, alt, desc, terms=terms, shape="stack", count=len(items), arrowLabel=arrow,
                  expect=[l for l, _ in items], items=[{"label": l, "detail": d, "colour": CS[i % 6]} for i, (l, d) in enumerate(items)])

    # a legal test as yes/no questions; every "no" ends in an outcome
    def tree(self, lesson, id, title, caption, terms, nodes, alt=None, desc=None, start="q1"):
        def walk(k, path):
            n = nodes[k]
            if "outcome" in n:
                return [_d(f"{path}: {n['outcome']}" if path else n["outcome"])]
            return walk(n["yes"], f"{path}{'; ' if path else ''}{n['q']} Yes") + walk(n["no"], f"{path}{'; ' if path else ''}{n['q']} No")
        lines = walk(start, "")
        alt = alt or f"{title}: a decision tree. " + " ".join(lines)
        desc = desc or lines
        self.B.mk(lesson, id, "decision-tree", title, caption, alt, desc, terms=terms, start=start, nodes=nodes)

    def org(self, lesson, id, title, caption, terms, nodes, alt, desc):
        kids = {}
        for n in nodes:
            if n.get("parent"):
                kids.setdefault(n["parent"], []).append(n["id"])
        depth = {}
        def d(nid):
            p = next(n.get("parent") for n in nodes if n["id"] == nid)
            return 1 if not p else d(p) + 1
        levels = max(d(n["id"]) for n in nodes)
        self.B.mk(lesson, id, "orgchart", title, caption, alt, desc, terms=terms, nodes=nodes,
                  claims={"levels": levels, "spans": {k: len(v) for k, v in kids.items()}})


def Q(q, yes, no):
    return {"q": q, "yes": yes, "no": no}


def O(text, tone="good"):
    return {"outcome": text, "tone": tone}
