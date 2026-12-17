# Reads a WJEC/Eduqas calendar-grid timetable PDF (used by scripts/exams/eduqas-exams.mjs; needs pdfplumber): each day
# is a box in the middle (date) column, morning papers to its left, afternoon to its right. The boxes are edged with thin
# filled rectangles, which is how a paper is matched to its date. Prints one JSON row per paper: code, length, day, session.
import sys, json, re, pdfplumber
out = []
with pdfplumber.open(sys.argv[1]) as pdf:
    for pg in pdf.pages:
        words = pg.extract_words(keep_blank_chars=False, use_text_flow=False)
        dl = [w for w in words if re.fullmatch(r"(Monday|Tuesday|Wednesday|Thursday|Friday)", w["text"])]
        if not dl: continue
        cx0 = min(w["x0"] for w in dl) - 12; cx1 = max(w["x1"] for w in dl) + 12
        # horizontal rules crossing the date column
        ys = sorted({round(r["top"]) for r in pg.rects if r["bottom"] - r["top"] <= 2.5 and r["x0"] <= cx0 + 20 and r["x1"] >= cx1 - 20})
        ys = [y for i, y in enumerate(ys) if i == 0 or y - ys[i - 1] > 3]
        for a, b in zip(ys, ys[1:]):
            inside = [w for w in words if a < w["top"] < b]
            date = " ".join(w["text"] for w in sorted([w for w in inside if cx0 <= w["x0"] and w["x1"] <= cx1], key=lambda w: (round(w["top"]), w["x0"])))
            m = re.search(r"(\d{1,2}) (May|June)", date)
            if not m: continue
            for w in inside:
                if not re.fullmatch(r"[A-Z0-9]\d{3}[A-Z0-9]{3}-\d", w["text"]): continue
                side = "am" if w["x1"] < cx0 else "pm" if w["x0"] > cx1 else None
                if not side: continue
                same = sorted([v for v in inside if abs(v["top"] - w["top"]) < 3 and v is not w and ((v["x1"] < cx0) if side == "am" else (v["x0"] > cx1))], key=lambda v: v["x0"])
                text = " ".join(v["text"] for v in same)
                dur = re.search(r"(\d+h(?: \d+m)?|\d+m)$", text)
                out.append({"code": w["text"], "duration": dur.group(1) if dur else None, "day": int(m.group(1)), "month": m.group(2), "session": side})
print(json.dumps(out))
