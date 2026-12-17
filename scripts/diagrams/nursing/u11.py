"""Nursing school 11, children and young people."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u11")
B.mk("u11-17", "nurs-fever-traffic-light", "blocks", "NICE traffic light system for feverish children",
     "Features are sorted by risk across colour, activity, breathing, circulation and hydration, and other signs. Any red feature puts the child at high risk of serious illness, and a non-blanching rash in an unwell child is an emergency.",
     "Three columns: green for low risk, amber for intermediate risk, and red for high risk, which lists red features such as pale, mottled or blue skin, no response to social cues, a weak, high-pitched or continuous cry, grunting and very fast breathing.",
     ["NICE's traffic light system classifies features as green (low risk), amber (intermediate) or red (high risk).", "Features are grouped by colour, activity, respiratory, circulation and hydration, and other signs.",
      "Red features include pale, mottled or blue skin; no response to social cues; appearing ill to a professional; not waking or not staying awake; a weak, high-pitched or continuous cry; grunting; and very fast breathing or moderate to severe recession.",
      "A non-blanching rash in a febrile or unwell child is an emergency."],
     terms=["traffic light system", "green", "amber", "red", "low risk", "intermediate", "high risk", "mottled", "social cues", "high-pitched", "grunting", "recession", "non-blanching rash"],
     cols=3, rows=1, cover=True, rowH=170, expect=["Green: low risk", "Amber: intermediate risk", "Red: high risk"],
     blocks=[{"label": "Green: low risk", "col": 0, "row": 0, "note": "no amber or red features", "colour": "good"},
             {"label": "Amber: intermediate risk", "col": 1, "row": 0, "note": "needs a safety net or further assessment", "colour": "a3"},
             {"label": "Red: high risk", "col": 2, "row": 0, "note": "pale, mottled or blue; no response to social cues; weak, high-pitched cry; grunting; very fast breathing", "colour": "bad"}])

B.save()
