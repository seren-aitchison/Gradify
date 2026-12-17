"""Nursing school 12, mental health."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u12")
B.mk("u12-17", "nurs-cycle-of-change", "process", "The cycle of change",
     "People move through these stages, often more than once. Relapse is a common part of recovery, not a failure; match support to the stage the person is in, using motivational interviewing.",
     "A cycle of six stages: precontemplation, contemplation, preparation, action, maintenance and relapse, which leads back round the cycle.",
     ["Precontemplation: not yet considering change.", "Contemplation: weighing up change.", "Preparation: planning to change.", "Action: making the change.", "Maintenance: sustaining it.", "Relapse: a common part of recovery, not a failure; the cycle starts again."],
     terms=["Precontemplation", "contemplation", "preparation", "action", "maintenance", "relapse", "motivational interviewing"],
     kind="cycle", loop=True, centre="match support to the stage", expect=["Precontemplation", "Contemplation", "Preparation", "Action", "Maintenance", "Relapse"],
     steps=[{"label": "Precontemplation", "note": "not yet considering change"}, {"label": "Contemplation", "note": "weighing it up"},
            {"label": "Preparation", "note": "planning"}, {"label": "Action", "note": "making the change"},
            {"label": "Maintenance", "note": "sustaining it"}, {"label": "Relapse", "note": "part of recovery, not failure"}])

B.save()
