"""Nursing u07: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u07")
B.reuse("u07-01", "nurs-nursing-process", "The nursing process")
B.reuse("u07-07", "nurs-ebp-steps", "Five steps of evidence-based practice")
B.reuse("u07-24", "nurs-delegation-checks", "Six checks before you delegate")
B.reuse("u07-25", "nurs-sbar", "SBAR: escalating clearly")
B.reuse("u07-23", "nurs-abcde", "The ABCDE approach")
B.mk("u07-05", "nurs-smart-goals", "blocks", "SMART goals",
     "A goal is an outcome for the person, not a task for the nurse. Writing it so it is specific, measurable, achievable, relevant and time-bound means everyone can tell at evaluation whether it was met.",
     "Five boxes, one for each letter of SMART, each with a short test and an example: specific, measurable, achievable, relevant and time-bound.",
     ["Specific: clear about what will change, such as walking to the bathroom rather than improving mobility.", "Measurable: you can observe or measure it, such as distance, a pain score, weight or frequency.",
      "Achievable: realistic for this person, given their condition and resources.", "Relevant: it matters to the person and addresses the problem.", "Time-bound: it has a date or timeframe for review."],
     terms=["Specific", "Measurable", "Achievable", "Relevant", "Time-bound", "pain score", "outcomes for the person"],
     cols=5, rows=1, cover=True, rowH=130, expect=["Specific", "Measurable", "Achievable", "Relevant", "Time-bound"],
     blocks=[{"label": "Specific", "col": 0, "row": 0, "note": "\"walk to the bathroom\", not \"improve mobility\"", "colour": "a1"},
             {"label": "Measurable", "col": 1, "row": 0, "note": "distance, pain score, weight, frequency", "colour": "a5"},
             {"label": "Achievable", "col": 2, "row": 0, "note": "realistic for this person and their resources", "colour": "a4"},
             {"label": "Relevant", "col": 3, "row": 0, "note": "matters to the person; addresses the problem", "colour": "a3"},
             {"label": "Time-bound", "col": 4, "row": 0, "note": "a date or timeframe for review", "colour": "a2"}])

B.mk("u07-15", "nurs-prevention-levels", "layers", "Levels of prevention",
     "Each level acts at a later point in the course of disease: stopping it starting, finding it early, then limiting its impact. Quaternary prevention protects people from unnecessary or harmful intervention.",
     "Four stacked layers from primary to quaternary prevention, each with examples: vaccination and smoking cessation; screening and blood pressure checks; rehabilitation and diabetic foot care; avoiding unnecessary intervention.",
     ["Primary: preventing disease before it occurs, such as vaccination, smoking cessation, a healthy diet and hand hygiene.", "Secondary: detecting disease early to treat it before it causes harm, such as screening programmes, blood pressure checks and NHS Health Checks.",
      "Tertiary: reducing the impact of established disease, such as rehabilitation, diabetic foot care and cardiac rehabilitation.", "Quaternary (in some frameworks): protecting people from unnecessary or harmful medical intervention."],
     terms=["Primary", "Secondary", "Tertiary", "quaternary", "vaccination", "smoking cessation", "screening programmes", "NHS Health Checks", "rehabilitation", "diabetic foot care"],
     shape="stack", count=4, expect=["Primary", "Secondary", "Tertiary", "Quaternary"], arrowLabel="later in the course of disease",
     items=[{"label": "Primary", "detail": "stop disease starting: vaccination, smoking cessation, hand hygiene", "colour": "good"},
            {"label": "Secondary", "detail": "find it early: screening, blood pressure checks, NHS Health Checks", "colour": "a1"},
            {"label": "Tertiary", "detail": "limit its impact: rehabilitation, diabetic foot care", "colour": "a5"},
            {"label": "Quaternary", "detail": "protect from unnecessary or harmful intervention", "colour": "a3"}])

B.save()
