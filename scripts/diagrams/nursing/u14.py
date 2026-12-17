"""Nursing school 14, public health."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u14")
ROSE_A = "0.3325*exp(-(x-5)^2/2.88)"
ROSE_B = "0.3325*exp(-(x-4.4)^2/2.88)"
B.mk("u14-05", "nurs-population-strategy", "graph", "The population strategy shifts the whole distribution",
     "A high-risk strategy treats only the people beyond the cut-off. A population measure, such as less salt in processed food, moves everyone a little, which shrinks the high-risk tail too: Rose's prevention paradox.",
     "Two bell-shaped curves of a risk factor across the population. The second is the same shape moved slightly to the left. A dashed line marks a high-risk cut-off; the shaded tail beyond it is much smaller after the shift.",
     ["The curve shows how a risk factor is spread across a whole population; a high-risk strategy treats only those beyond the cut-off.",
      "A population strategy moves the whole curve slightly lower, so each person's risk changes only a little.",
      "In this example the shift is half a standard deviation, and the share of the population beyond the cut-off falls from about 1.9% to about 0.5%.",
      "Rose's prevention paradox: a large number of people at small risk may give rise to more cases than the small number at high risk."],
     terms=["High-risk strategy", "Population strategy", "Rose's prevention paradox", "salt"],
     labelHalo=True, range={"x": [0, 10], "y": [0, 0.42]}, ticks=[[], []], height=[340, 320], xLabelBelow=True,
     axisLabels=["risk factor level across the population", "share of people"],
     curves=[{"expr": ROSE_A, "colour": "a1", "label": "before", "labelAt": [6.2, 0.31]},
             {"expr": ROSE_B, "colour": "good", "dash": "7 5", "label": "after a population measure", "labelAt": [0.3, 0.36]}],
     areas=[{"expr": ROSE_A, "from": 7.5, "to": 10, "colour": "bad", "opacity": 0.3}],
     marks=[{"x": 7.5, "to": 0.24, "label": "high-risk cut-off"}],
     arrows=[{"from": [5, 0.38], "to": [4.4, 0.38], "colour": "good"}],
     checks=[{"type": "area", "expr": ROSE_A, "from": 0, "to": 10, "value": 1, "tol": 0.01, "name": "the curve is a whole population (area 1)"},
             {"type": "max", "expr": ROSE_A, "domain": [0, 10], "x": 5, "y": 0.3325, "name": "before: the commonest level is 5"},
             {"type": "max", "expr": ROSE_B, "domain": [0, 10], "x": 4.4, "y": 0.3325, "name": "after: the same shape, half a standard deviation lower"},
             {"type": "tail", "a": ROSE_A, "b": ROSE_B, "from": 7.5, "to": 10, "factor": 3, "name": "more than three times as many people are beyond the cut-off before the shift"}])

B.mk("u14-06", "nurs-ottawa-charter", "radial", "The Ottawa Charter's five action areas",
     "Health promotion is more than advice to individuals: three of the five areas change policy, environments and communities. Practitioners advocate, enable and mediate across all five.",
     "Health promotion in the centre, with the three strategies advocate, enable and mediate, and five action areas around it: build healthy public policy, create supportive environments, strengthen community action, develop personal skills, and reorient health services.",
     ["Build healthy public policy.", "Create supportive environments.", "Strengthen community action.", "Develop personal skills.", "Reorient health services towards prevention.", "Strategies: advocate, enable and mediate."],
     terms=["Build healthy public policy", "Create supportive environments", "Strengthen community action", "Develop personal skills", "Reorient health services", "advocate", "enable", "mediate"],
     count=6, inward=False, centre={"label": "Health promotion", "note": "advocate, enable, mediate"},
     arms=[{"label": "Build healthy public policy", "dir": 0}, {"label": "Create supportive environments", "dir": 72},
           {"label": "Strengthen community action", "dir": 144}, {"label": "Develop personal skills", "dir": 216},
           {"label": "Reorient health services", "note": "towards prevention", "dir": 288}])

B.mk("u14-24", "nurs-behaviour-change-wheel", "blocks", "The Behaviour Change Wheel",
     "Read the wheel from the hub outwards: diagnose what has to change in capability, opportunity or motivation, then choose intervention functions that fit, and the policies that can deliver them.",
     "Three boxes, from the hub of the wheel outwards: COM-B at the hub (capability, opportunity, motivation); nine intervention functions; and seven policy categories in the outer ring.",
     ["The hub is the COM-B model: capability, opportunity and motivation produce behaviour.", "Around it, nine intervention functions: education, persuasion, incentivisation, coercion, training, restriction, environmental restructuring, modelling and enablement.",
      "The outer ring has seven policy categories: communication and marketing, guidelines, fiscal measures, regulation, legislation, environmental and social planning, and service provision.", "Michie and colleagues, 2011."],
     terms=["COM-B", "capability", "opportunity", "motivation", "Intervention functions", "education", "persuasion", "incentivisation", "coercion", "training", "restriction", "environmental restructuring", "modelling", "enablement",
            "Policy categories", "guidelines", "fiscal measures", "regulation", "legislation", "service provision"],
     cols=3, rows=1, cover=True, rowH=210, expect=["Hub: COM-B", "Middle ring: 9 intervention functions", "Outer ring: 7 policy categories"],
     blocks=[{"label": "Hub: COM-B", "col": 0, "row": 0, "note": "capability, opportunity and motivation produce behaviour", "colour": "a1"},
             {"label": "Middle ring: 9 intervention functions", "col": 1, "row": 0, "note": "education, persuasion, incentivisation, coercion, training, restriction, environmental restructuring, modelling, enablement", "colour": "a5"},
             {"label": "Outer ring: 7 policy categories", "col": 2, "row": 0, "note": "communication and marketing, guidelines, fiscal measures, regulation, legislation, environmental and social planning, service provision", "colour": "a4"}])

B.save()
