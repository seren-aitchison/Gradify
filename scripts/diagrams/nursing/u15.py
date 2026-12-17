"""Nursing u15: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u15")
B.reuse("u15-09", "nurs-pressure-ulcer-categories", "Pressure ulcer categories, by depth")
B.mk("u15-05", "nurs-4at", "blocks", "The 4AT delirium screen",
     "Four items, each starting with A, scored and added up to 12. A total of 4 or more suggests possible delirium. Alertness and acute change are each worth 4 on their own, so either alone reaches the threshold.",
     "Four boxes for the 4AT items with their scores: alertness (normal 0, clearly abnormal 4); AMT4 (no mistakes 0, one mistake 1, two or more 2); attention, months backwards (seven or more correct 0, starts but fewer than seven 1, untestable 2); acute change or fluctuating course (no 0, yes 4). Total 4 or more: possible delirium.",
     ["Alertness: normal scores 0; clearly abnormal (drowsy or agitated) scores 4.", "AMT4 (age, date of birth, place, year): no mistakes 0, one mistake 1, two or more or untestable 2.",
      "Attention (months of the year backwards): seven or more correct 0, starts but fewer than seven or refuses 1, untestable 2.", "Acute change or fluctuating course: no 0, yes 4.", "A total of 4 or more suggests possible delirium."],
     terms=["4AT", "Alertness", "AMT4", "age, date of birth, place, year", "Attention", "months of the year backwards", "Acute change", "fluctuating course", "4 or more"],
     cols=4, rows=1, cover=True, rowH=150, expect=["Alertness", "AMT4", "Attention", "Acute change"],
     blocks=[{"label": "Alertness", "col": 0, "row": 0, "note": "normal 0; clearly abnormal 4", "colour": "a1"},
             {"label": "AMT4", "col": 1, "row": 0, "note": "age, date of birth, place, year: 0 mistakes 0; 1 mistake 1; 2+ 2", "colour": "a5"},
             {"label": "Attention", "col": 2, "row": 0, "note": "months backwards: 7+ right 0; fewer 1; untestable 2", "colour": "a4"},
             {"label": "Acute change", "col": 3, "row": 0, "note": "or fluctuating course: no 0; yes 4", "colour": "bad"}])

B.save()
