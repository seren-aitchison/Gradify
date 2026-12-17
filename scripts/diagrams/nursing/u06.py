"""Nursing school 6, clinical skills."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u06")

B.mk("u06-01", "nurs-five-moments", "radial", "The WHO five moments for hand hygiene",
     "Two moments protect the patient (before touching them, before a clean or aseptic procedure); three protect you and the environment (after body fluid exposure risk, after touching the patient, after touching their surroundings).",
     "The patient in the centre with five moments around them: before touching a patient, before a clean or aseptic procedure, after body fluid exposure risk, after touching a patient, after touching a patient's surroundings.",
     ["Moment 1: before touching a patient.", "Moment 2: before a clean or aseptic procedure.", "Moment 3: after body fluid exposure risk.", "Moment 4: after touching a patient.", "Moment 5: after touching a patient's surroundings."],
     terms=["Before touching a patient", "Before a clean or aseptic procedure", "After body fluid exposure risk", "After touching a patient", "After touching a patient's surroundings"],
     count=6, inward=False, centre={"label": "The patient", "note": "and their surroundings"},
     arms=[{"label": "1 Before touching a patient", "dir": 0}, {"label": "2 Before a clean or aseptic procedure", "dir": 72},
           {"label": "3 After body fluid exposure risk", "dir": 144}, {"label": "4 After touching a patient", "dir": 216},
           {"label": "5 After touching a patient's surroundings", "dir": 288}])

B.mk("u06-02", "nurs-sicps", "blocks", "The ten standard infection control precautions",
     "SICPs apply to every person, every time, because many infections can't be detected at the time of care. Transmission-based precautions are added on top when an infection is known or suspected; they never replace these.",
     "Ten boxes: patient placement, hand hygiene, respiratory and cough hygiene, PPE, care equipment, the care environment, linen, blood and body fluid spillages, waste disposal, and occupational safety.",
     ["Patient placement and assessment for infection risk.", "Hand hygiene.", "Respiratory and cough hygiene.", "Personal protective equipment.", "Safe management of care equipment.",
      "Safe management of the care environment.", "Safe management of linen.", "Safe management of blood and body fluid spillages.", "Safe disposal of waste, including sharps.", "Occupational safety."],
     terms=["Patient placement", "Hand hygiene", "Respiratory and cough hygiene", "Personal protective equipment", "care equipment", "care environment", "linen", "spillages", "disposal of waste", "Occupational safety"],
     cols=5, rows=2, cover=True, rowH=92,
     blocks=[{"label": "Patient placement", "col": 0, "row": 0, "note": "assess infection risk", "colour": "a1"}, {"label": "Hand hygiene", "col": 1, "row": 0, "note": "the five moments", "colour": "a1"},
             {"label": "Respiratory and cough hygiene", "col": 2, "row": 0, "note": "catch it, bin it, kill it", "colour": "a1"}, {"label": "PPE", "col": 3, "row": 0, "note": "chosen by risk", "colour": "a5"},
             {"label": "Care equipment", "col": 4, "row": 0, "note": "single use, or decontaminated", "colour": "a5"}, {"label": "Care environment", "col": 0, "row": 1, "note": "cleaning", "colour": "a4"},
             {"label": "Linen", "col": 1, "row": 1, "note": "safe handling", "colour": "a4"}, {"label": "Spillages", "col": 2, "row": 1, "note": "blood and body fluids", "colour": "a3"},
             {"label": "Waste", "col": 3, "row": 1, "note": "including sharps", "colour": "a3"}, {"label": "Occupational safety", "col": 4, "row": 1, "note": "e.g. sharps injuries", "colour": "a2"}])

B.mk("u06-04", "nurs-antt-choice", "decision-tree", "Standard or surgical ANTT?",
     "The choice follows a risk assessment of the procedure and how easily you can protect the key parts. Either way, the key parts and key sites are never touched.",
     "A decision: if the procedure is technically simple and short, with few key parts that can be protected easily, use standard ANTT with non-sterile gloves; if not, use surgical ANTT with sterile gloves and a critical aseptic field.",
     ["Is the procedure technically simple and short, with few key parts that can be protected easily?",
      "If yes: standard ANTT, for example IV drug administration or many simple dressings; non-sterile gloves are usually adequate.",
      "If no, because it is complex or long, with large key sites or many key parts: surgical ANTT, for example central line insertion, with sterile gloves."],
     terms=["Standard ANTT", "Surgical ANTT", "key parts", "key sites", "Non-sterile gloves", "Sterile gloves", "central line insertion", "IV drug administration"],
     start="q", nodes={"q": {"q": "Is the procedure technically simple and short, with few key parts that can be protected easily?", "yes": "std", "no": "surg"},
                       "surg": {"outcome": "Surgical ANTT: sterile gloves, critical aseptic field (e.g. central line insertion)", "tone": "warn"},
                       "std": {"outcome": "Standard ANTT: non-sterile gloves usually adequate (e.g. IV drug administration)", "tone": "good"}})

B.mk("u06-12", "nurs-nutrition-steps", "process", "Stepping up nutrition support",
     "Start with food and help to eat it, and move up a step only when the one below isn't enough. Anyone who has eaten little for days is at risk of refeeding syndrome when feeding restarts.",
     "A chain of five steps from screening to parenteral nutrition: screen with MUST, support eating with food first, oral nutritional supplements, enteral tube feeding when the gut works, and parenteral nutrition when it can't be used.",
     ["Screen on admission and regularly, for example with MUST.", "Food first: protected mealtimes, help with eating, fortified foods and snacks.", "Oral nutritional supplements when food first is not enough.",
      "Enteral tube feeding when the gut works but oral intake is insufficient or unsafe.", "Parenteral nutrition, intravenously, when the gut can't be used."],
     terms=["Screen", "MUST", "Food first", "Protected mealtimes", "Oral nutritional supplements", "Enteral tube feeding", "Parenteral nutrition", "refeeding syndrome"],
     kind="chain", expect=["Screen", "Food first", "Supplements", "Enteral feeding", "Parenteral nutrition"],
     steps=[{"label": "Screen", "note": "MUST on admission and regularly"}, {"label": "Food first", "note": "protected mealtimes, help, fortified food"},
            {"label": "Supplements", "note": "oral nutritional supplements"}, {"label": "Enteral feeding", "note": "the gut works, intake isn't enough"},
            {"label": "Parenteral nutrition", "note": "the gut can't be used"}],
     end="Watch for refeeding syndrome when feeding restarts")

B.mk("u06-14", "nurs-oxygen-devices", "blocks", "Oxygen delivery devices",
     "The device sets how much oxygen, and how precisely, the person receives. A Venturi mask delivers a fixed percentage, which matters for anyone at risk of hypercapnic respiratory failure.",
     "Four boxes from low to high concentration: nasal cannulae, simple face mask, Venturi mask (a fixed percentage) and reservoir (non-rebreathe) mask.",
     ["Nasal cannulae: low flows; comfortable; allow eating and talking.", "Simple face mask: medium concentrations.", "Venturi mask: a fixed oxygen percentage, for precise control.", "Reservoir (non-rebreathe) mask: high concentrations in critical illness."],
     terms=["Nasal cannulae", "Simple face mask", "Venturi masks", "fixed oxygen percentage", "Reservoir (non-rebreathe) mask", "high concentrations", "hypercapnic"],
     cols=4, rows=1, cover=True, rowH=112,
     blocks=[{"label": "Nasal cannulae", "col": 0, "row": 0, "note": "low flows; can eat and talk", "colour": "good"},
             {"label": "Simple face mask", "col": 1, "row": 0, "note": "medium concentrations", "colour": "a5"},
             {"label": "Venturi mask", "col": 2, "row": 0, "note": "a fixed percentage: precise control", "colour": "a1"},
             {"label": "Reservoir mask", "col": 3, "row": 0, "note": "non-rebreathe: high concentrations", "colour": "bad"}])

B.mk("u06-25", "nurs-chain-of-survival", "process", "The chain of survival",
     "Each link improves the chance of surviving a cardiac arrest. In hospital the first link matters most: most arrests follow deterioration that NEWS2 and escalation can catch.",
     "A chain of four links: early recognition and call for help, early CPR, early defibrillation and post-resuscitation care.",
     ["Early recognition and call for help, to prevent arrest where possible.", "Early CPR.", "Early defibrillation.", "Post-resuscitation care."],
     terms=["Early recognition", "call for help", "Early CPR", "Early defibrillation", "Post-resuscitation care", "NEWS2"],
     kind="chain", expect=["Early recognition", "Early CPR", "Early defibrillation", "Post-resuscitation care"],
     steps=[{"label": "Early recognition", "note": "and call for help: prevent arrest"}, {"label": "Early CPR", "note": "buys time"},
            {"label": "Early defibrillation", "note": "restarts the heart"}, {"label": "Post-resuscitation care", "note": "restores quality of life"}])

B.mk("u06-26", "nurs-adult-bls", "process", "Adult basic life support, in order",
     "Agonal gasps are not normal breathing: if breathing isn't normal, call and start compressions. Compress 5–6 cm deep at 100–120 a minute and attach an AED as soon as one arrives.",
     "Seven steps: safety, response, airway, breathing for no more than 10 seconds, call for help, 30 compressions to 2 breaths, and attach the AED.",
     ["Safety: make sure the environment is safe.", "Response: check for a response and shout for help.", "Airway: head tilt, chin lift.", "Breathing: look, listen and feel for no more than 10 seconds; agonal breathing is not normal.",
      "Call: 2222 in most UK hospitals, 999 in the community.", "Compressions: 30 compressions then 2 breaths, 5–6 cm deep at 100–120 per minute.", "AED: attach as soon as available and follow its prompts."],
     terms=["Safety", "Response", "Airway", "head tilt, chin lift", "Breathing", "10 seconds", "agonal breathing", "2222", "999", "30:2", "5–6 cm", "100–120 per minute", "AED"],
     kind="chain", expect=["Safety", "Response", "Airway", "Breathing", "Call", "Compressions", "AED"],
     steps=[{"label": "Safety", "note": "is the environment safe?"}, {"label": "Response", "note": "check, and shout for help"}, {"label": "Airway", "note": "head tilt, chin lift"},
            {"label": "Breathing", "note": "no more than 10 seconds; agonal gasps aren't normal"}, {"label": "Call", "note": "2222 in hospital, 999 outside"},
            {"label": "Compressions", "note": "30:2, 5–6 cm deep, 100–120 per minute"}, {"label": "AED", "note": "attach as soon as available, follow prompts"}])

B.mk("u06-32", "nurs-stoma-types", "blocks", "Three kinds of stoma",
     "Where the stoma comes from sets its output, and so what to watch for. A healthy stoma of any kind is moist and red or pink.",
     "Three boxes: colostomy from the colon, with formed or semi-formed stool; ileostomy from the ileum, with looser, more frequent output and a risk of dehydration; urostomy, draining urine continuously.",
     ["Colostomy: from the colon; output usually formed or semi-formed stool.", "Ileostomy: from the ileum; looser, more frequent output; risk of dehydration with high output.", "Urostomy (ileal conduit): drains urine continuously."],
     terms=["Colostomy", "colon", "formed or semi-formed", "Ileostomy", "ileum", "dehydration", "Urostomy", "ileal conduit", "urine continuously", "moist and red"],
     cols=3, rows=1, cover=True, rowH=110, expect=["Colostomy", "Ileostomy", "Urostomy"],
     blocks=[{"label": "Colostomy", "col": 0, "row": 0, "note": "from the colon: formed or semi-formed stool", "colour": "a3"},
             {"label": "Ileostomy", "col": 1, "row": 0, "note": "from the ileum: looser, more frequent; watch for dehydration", "colour": "a1"},
             {"label": "Urostomy", "col": 2, "row": 0, "note": "ileal conduit: drains urine continuously", "colour": "a4"}])

B.reuse("u06-07", "nurs-asskking", "the aSSKINg bundle")
B.save()
