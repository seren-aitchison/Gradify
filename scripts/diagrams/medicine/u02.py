"""Medicine school 2, clinical method and reasoning: history, consultation, risk, bad news, examination, NEWS2,
reasoning, test interpretation, blood results, gases, ECGs, chest X-rays and presenting."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u02")

B.mk("u02-01", "med-exposure-calcs", "blocks", "Quantifying smoking and alcohol",
     "Record exposures as numbers, not adjectives: 'a heavy smoker' tells the next doctor nothing.",
     "Two columns. Pack-years = cigarettes per day ÷ 20 × years smoked: 30 a day for 40 years is 60 pack-years. Units = volume in mL × ABV % ÷ 1000: a 750 mL bottle of 13.5% wine is about 10 units. Beneath: low-risk guidance is no more than 14 units a week, spread over three or more days; screen with AUDIT-C.",
     ["Pack-years = (cigarettes per day ÷ 20) × years.", "30 a day for 40 years = 60 pack-years.", "Units = mL × ABV ÷ 1000.", "750 mL of 13.5% wine ≈ 10 units.", "No more than 14 units a week, over three or more days."],
     terms=["Pack-years", "ABV", "14 units a week", "three or more days", "AUDIT-C"],
     cols=2, rows=3, cover=True, rowH=80, narrowGrid=True, narrowRowH=96,
     blocks=[{"label": "Pack-years", "col": 0, "row": 0, "note": "cigarettes per day ÷ 20 × years", "colour": "a1"},
             {"label": "Units of alcohol", "col": 1, "row": 0, "note": "mL × ABV % ÷ 1000", "colour": "a4"},
             {"label": "30/day for 40 years = 60", "col": 0, "row": 1, "colour": "a1"},
             {"label": "750 mL wine at 13.5% ≈ 10", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Low risk: ≤ 14 units a week over 3+ days · screen with AUDIT-C", "col": 0, "row": 2, "cs": 2, "colour": "muted"}])

B.mk("u02-02", "med-calgary-cambridge", "blocks", "The Calgary–Cambridge guide",
     "Five tasks in sequence, held together by two threads that run through the whole consultation.",
     "Five tasks in a row: initiating the session; gathering information; physical examination; explanation and planning; closing the session. Beneath, spanning all five: providing structure (summarising, signposting) and building the relationship (non-verbal behaviour, empathy, involving the patient).",
     ["Initiating the session.", "Gathering information.", "Physical examination.", "Explanation and planning.", "Closing the session.", "Throughout: providing structure and building the relationship."],
     terms=["Initiating the session", "Gathering information", "Physical examination", "Explanation and planning", "Closing the session", "providing structure", "building the relationship"],
     cols=5, rows=3, cover=True, rowH=80,
     blocks=[{"label": "Initiating", "col": 0, "row": 0, "note": "rapport; all the reasons", "colour": "a1"},
             {"label": "Gathering information", "col": 1, "row": 0, "note": "story, then questions", "colour": "a1"},
             {"label": "Physical examination", "col": 2, "row": 0, "colour": "a1"},
             {"label": "Explanation, planning", "col": 3, "row": 0, "note": "chunk and check; shared", "colour": "a1"},
             {"label": "Closing", "col": 4, "row": 0, "note": "summary, safety-netting", "colour": "a1"},
             {"label": "Throughout: providing structure (summarising, signposting)", "col": 0, "row": 1, "cs": 5, "colour": "a3"},
             {"label": "Throughout: building the relationship (empathy, non-verbal, involving)", "col": 0, "row": 2, "cs": 5, "colour": "a5"}])

B.mk("u02-02", "med-neighbour", "process", "Neighbour's five checkpoints",
     "Safety-netting closes every consultation: what to expect, what should prompt help, how urgently and where.",
     "A chain of five checkpoints from The Inner Consultation: connecting; summarising; handing over; safety-netting; housekeeping, looking after your own state before the next patient.",
     ["Connecting.", "Summarising.", "Handing over.", "Safety-netting.", "Housekeeping."],
     terms=["connecting", "summarising", "handing over", "safety-netting", "housekeeping"],
     kind="chain",
     steps=[{"label": "Connecting", "note": "rapport"}, {"label": "Summarising", "note": "the patient's story"}, {"label": "Handing over", "note": "the plan, agreed"},
            {"label": "Safety-netting", "note": "if this, then that"}, {"label": "Housekeeping", "note": "your own state"}])

B.mk("u02-03", "med-risk-three-ways", "blocks", "One benefit, three ways of saying it",
     "Relative risk reductions sound large whatever the baseline. Always give the absolute figures as well.",
     "A medicine lowers the 5-year risk of stroke from 4% to 3%. Three boxes: absolute risk reduction 1 percentage point; relative risk reduction 25%; number needed to treat 100, so 99 of every 100 people get no stroke benefit but all are exposed to side effects.",
     ["Control 4%, treated 3%.", "ARR = 1 percentage point.", "RRR = 1 ÷ 4 = 25%.", "NNT = 1 ÷ 0.01 = 100."],
     terms=["ARR", "RRR", "NNT", "4% to 3%"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "5-year stroke risk: 4% untreated → 3% treated", "col": 0, "row": 0, "cs": 3, "colour": "muted"},
             {"label": "ARR = 1%", "col": 0, "row": 1, "note": "4% − 3%", "colour": "a1"},
             {"label": "RRR = 25%", "col": 1, "row": 1, "note": "1 ÷ 4: sounds bigger", "colour": "a4"},
             {"label": "NNT = 100", "col": 2, "row": 1, "note": "1 ÷ 0.01, for 5 years", "colour": "a5"}])

B.mk("u02-03", "med-sdm-talk", "process", "Three steps of shared decision-making",
     "Under Montgomery, patients must be told of material risks and reasonable alternatives, judged by what matters to them.",
     "A chain of three steps (Elwyn and colleagues): team talk, there is a choice and we'll make it together; option talk, the options including doing nothing, with pros and cons; decision talk, reaching a decision based on the patient's preferences.",
     ["Team talk.", "Option talk, including doing nothing.", "Decision talk.", "Montgomery: material risks and reasonable alternatives."],
     terms=["team talk", "option talk", "decision talk", "Montgomery", "material risks", "reasonable alternatives"],
     kind="chain", end="Montgomery: material risks and reasonable alternatives",
     steps=[{"label": "Team talk", "note": "there is a choice"}, {"label": "Option talk", "note": "options incl. doing nothing"}, {"label": "Decision talk", "note": "by the patient's values"}])

B.mk("u02-04", "med-collusion", "process", "When relatives ask you not to tell",
     "Relatives' requests are usually protective. Explore them, but the patient's right to information comes first.",
     "A chain: explore the relatives' fears; explain the patient's right to information and decisions; ask the patient how much they want to know; respect a patient's own choice not to know details; use clear words, not euphemisms.",
     ["Explore the relatives' fears.", "Explain the patient's right to information.", "Most people want to know.", "A patient may choose not to know details.", "Use clear words such as cancer and died."],
     terms=["collusion", "Explore their fears", "right to information", "most people want to know", "choose not to know", "euphemisms"],
     kind="chain",
     steps=[{"label": "Explore fears", "note": "usually protective"}, {"label": "Explain rights", "note": "information, decisions"},
            {"label": "Ask the patient", "note": "how much to know?"}, {"label": "Respect their wish", "note": "including not to know"}, {"label": "Clear words", "note": "'cancer', 'died'"}])

B.mk("u02-05", "med-before-exam", "blocks", "Before you touch the patient",
     "Offer a chaperone for every intimate examination and record the offer and the outcome.",
     "Five boxes: introduce yourself, confirm identity and gain consent; hand hygiene; offer a chaperone; position and exposure (45° for cardiovascular and respiratory, flat for the abdomen) with dignity; ask about pain first.",
     ["Introduce, identify, consent.", "Hand hygiene: five moments.", "Chaperone.", "Position and exposure.", "Pain."],
     terms=["Introduce", "consent", "Hand hygiene", "Chaperone", "Position and exposure", "45°", "Pain"],
     cols=5, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Introduce", "col": 0, "row": 0, "note": "name, role, identity, consent", "colour": "a1"},
             {"label": "Hand hygiene", "col": 1, "row": 0, "note": "the five moments", "colour": "good"},
             {"label": "Chaperone", "col": 2, "row": 0, "note": "offer; record it", "colour": "a5"},
             {"label": "Position, exposure", "col": 3, "row": 0, "note": "45° chest; flat abdomen; dignity", "colour": "a3"},
             {"label": "Pain", "col": 4, "row": 0, "note": "ask first; watch the face", "colour": "bad"}])

B.mk("u02-05", "med-exam-sequence", "process", "The order of a system examination",
     "Examination is targeted by the history: look for the signs that would confirm, refute or change management.",
     "A chain: from the end of the bed (general appearance); hands; face and neck; then the region itself by inspection, palpation, percussion and auscultation, comparing sides.",
     ["General appearance first.", "Hands, then face and neck.", "Inspection, palpation, percussion, auscultation."],
     terms=["inspection, palpation, percussion and auscultation", "hands", "Compare sides"],
     kind="chain", end="compare sides throughout",
     steps=[{"label": "End of the bed", "note": "general appearance"}, {"label": "Hands"}, {"label": "Face, neck"},
            {"label": "Inspect"}, {"label": "Palpate"}, {"label": "Percuss"}, {"label": "Auscultate"}])

B.mk("u02-06", "med-news2-worked", "blocks", "Scoring NEWS2: a worked example",
     "Each parameter is scored separately and added. Here a total of 7 calls for an emergency response.",
     "A 70-year-old: respiratory rate 24 scores 2; SpO₂ 95% on air scores 1; air scores 0; systolic 105 scores 1; pulse 112 scores 2; alert scores 0; temperature 38.4 °C scores 1. Total 7: emergency response.",
     ["RR 24: 2.", "SpO₂ 95% (scale 1): 1.", "Air: 0.", "Systolic 105: 1.", "Pulse 112: 2.", "Alert: 0.", "Temperature 38.4 °C: 1.", "Total 7: emergency response."],
     terms=["NEWS2", "RR 24", "SpO₂ 95%", "BP 105/60", "pulse 112", "alert", "38.4 °C", "7 or more"],
     cols=4, rows=3, cover=True, rowH=76,
     blocks=[{"label": "RR 24 → 2", "col": 0, "row": 0, "colour": "a4"}, {"label": "SpO₂ 95% → 1", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Air → 0", "col": 2, "row": 0, "colour": "good"}, {"label": "Systolic 105 → 1", "col": 3, "row": 0, "colour": "a3"},
             {"label": "Pulse 112 → 2", "col": 0, "row": 1, "colour": "a4"}, {"label": "Alert → 0", "col": 1, "row": 1, "colour": "good"},
             {"label": "Temp 38.4 °C → 1", "col": 2, "row": 1, "colour": "a3"}, {"label": "Total 7", "col": 3, "row": 1, "colour": "bad"},
             {"label": "7 or more: emergency response, critical care team, continuous monitoring", "col": 0, "row": 2, "cs": 4, "colour": "bad"}])

B.mk("u02-07", "med-auscultation-areas", "blocks", "Where to listen to the heart",
     "Laid out as you face the patient: their right is on your left. Time each sound against the carotid pulse.",
     "Four boxes arranged like the chest as you face the patient. Top left, aortic area: 2nd right intercostal space at the sternal edge. Top right, pulmonary area: 2nd left intercostal space. Bottom left, tricuspid area: 4th left intercostal space, lower left sternal edge. Bottom right, mitral area: the apex, normally 5th intercostal space, mid-clavicular line.",
     ["Aortic: 2nd right intercostal space.", "Pulmonary: 2nd left intercostal space.", "Tricuspid: 4th left intercostal space.", "Mitral: the apex, 5th intercostal space mid-clavicular line."],
     terms=["Aortic area", "Pulmonary area", "Tricuspid area", "Mitral area", "2nd right intercostal space", "apex beat", "5th intercostal space"],
     cols=2, rows=2, cover=True, rowH=100, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Aortic", "col": 0, "row": 0, "note": "2nd right ICS, sternal edge", "colour": "a1"},
             {"label": "Pulmonary", "col": 1, "row": 0, "note": "2nd left ICS", "colour": "a3"},
             {"label": "Tricuspid", "col": 0, "row": 1, "note": "4th left ICS, lower left sternal edge", "colour": "a5"},
             {"label": "Mitral", "col": 1, "row": 1, "note": "apex: 5th ICS, mid-clavicular", "colour": "a4"}])

B.mk("u02-07", "med-murmurs", "blocks", "Four common murmurs",
     "Describe a murmur by timing, site, radiation, character, loudness and manoeuvres; the peripheral signs show severity.",
     "A grid with systolic murmurs on the left and diastolic on the right. Aortic stenosis: ejection systolic, aortic area, radiates to carotids, slow-rising pulse. Mitral regurgitation: pansystolic at the apex, radiates to the axilla. Aortic regurgitation: early diastolic, lower left sternal edge, sitting forward in expiration, collapsing pulse. Mitral stenosis: mid-diastolic rumble at the apex, bell, left lateral, with AF and malar flush.",
     ["Aortic stenosis: ejection systolic to the carotids.", "Mitral regurgitation: pansystolic to the axilla.", "Aortic regurgitation: early diastolic, sitting forward.", "Mitral stenosis: mid-diastolic rumble, left lateral."],
     terms=["Aortic stenosis", "ejection systolic", "Mitral regurgitation", "pansystolic", "Aortic regurgitation", "early diastolic", "Mitral stenosis", "mid-diastolic"],
     cols=2, rows=3, cover=True, rowH=96, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Systolic", "col": 0, "row": 0, "colour": "a1"}, {"label": "Diastolic", "col": 1, "row": 0, "colour": "a5"},
             {"label": "Aortic stenosis", "col": 0, "row": 1, "note": "ejection systolic → carotids; slow-rising pulse", "colour": "a1"},
             {"label": "Aortic regurgitation", "col": 1, "row": 1, "note": "early diastolic, LLSE, sit forward; collapsing pulse", "colour": "a5"},
             {"label": "Mitral regurgitation", "col": 0, "row": 2, "note": "pansystolic at apex → axilla", "colour": "a1"},
             {"label": "Mitral stenosis", "col": 1, "row": 2, "note": "mid-diastolic rumble, apex, left lateral", "colour": "a5"}])

B.mk("u02-08", "med-chest-patterns", "blocks", "The classic chest signs",
     "Two signs separate most patterns: the percussion note and the trachea.",
     "A table with four rows and three columns (percussion, breath sounds, trachea). Consolidation: dull, bronchial with crackles, central. Pleural effusion: stony dull, reduced, away if large. Pneumothorax: hyper-resonant, reduced, away if tension. Lobar collapse: dull, reduced, towards.",
     ["Consolidation: dull, bronchial breathing, trachea central.", "Pleural effusion: stony dull, reduced breath sounds, trachea away if large.",
      "Pneumothorax: hyper-resonant, reduced, trachea away if tension.", "Lobar collapse: dull, reduced, trachea pulled towards."],
     terms=["Consolidation", "Pleural effusion", "Pneumothorax", "Lobar collapse", "stony dull", "hyper-resonant", "bronchial", "trachea"],
     cols=4, rows=5, cover=True, rowH=56, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"}, {"label": "Percussion", "col": 1, "row": 0, "colour": "muted"},
             {"label": "Breath sounds", "col": 2, "row": 0, "colour": "muted"}, {"label": "Trachea", "col": 3, "row": 0, "colour": "muted"},
             {"label": "Consolidation", "col": 0, "row": 1, "colour": "a1"}, {"label": "Dull", "col": 1, "row": 1, "colour": "a1"}, {"label": "Bronchial, crackles", "col": 2, "row": 1, "colour": "a1"}, {"label": "Central", "col": 3, "row": 1, "colour": "a1"},
             {"label": "Effusion", "col": 0, "row": 2, "colour": "a3"}, {"label": "Stony dull", "col": 1, "row": 2, "colour": "a3"}, {"label": "Reduced", "col": 2, "row": 2, "colour": "a3"}, {"label": "Away if large", "col": 3, "row": 2, "colour": "a3"},
             {"label": "Pneumothorax", "col": 0, "row": 3, "colour": "a4"}, {"label": "Hyper-resonant", "col": 1, "row": 3, "colour": "a4"}, {"label": "Reduced", "col": 2, "row": 3, "colour": "a4"}, {"label": "Away if tension", "col": 3, "row": 3, "colour": "a4"},
             {"label": "Collapse", "col": 0, "row": 4, "colour": "a5"}, {"label": "Dull", "col": 1, "row": 4, "colour": "a5"}, {"label": "Reduced", "col": 2, "row": 4, "colour": "a5"}, {"label": "Towards", "col": 3, "row": 4, "colour": "a5"}])

B.mk("u02-08", "med-resp-peripheral", "blocks", "Respiratory clues away from the chest",
     "Many respiratory diagnoses are suggested before you reach the chest.",
     "Four boxes: general (respiratory rate, accessory muscles, pursed lips, oxygen and inhalers); hands (clubbing, tar staining, CO₂ retention flap, β-agonist tremor); face and neck (central cyanosis, Horner's syndrome, raised JVP in cor pulmonale, lymph nodes); chest shape (barrel chest, scars, asymmetry).",
     ["General: rate, accessory muscles.", "Hands: clubbing, flap, tremor.", "Face and neck: cyanosis, Horner's syndrome, JVP.", "Chest: barrel chest, scars."],
     terms=["accessory muscles", "clubbing", "flapping tremor", "Horner's syndrome", "cor pulmonale", "barrel chest"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "General", "col": 0, "row": 0, "note": "rate, accessory muscles, pursed lips, inhalers", "colour": "a1"},
             {"label": "Hands", "col": 1, "row": 0, "note": "clubbing, tar, CO₂ flap, β-agonist tremor", "colour": "a3"},
             {"label": "Face and neck", "col": 2, "row": 0, "note": "cyanosis, Horner's, JVP, nodes", "colour": "a5"},
             {"label": "Chest", "col": 3, "row": 0, "note": "barrel chest, scars, asymmetry", "colour": "a4"}])

B.mk("u02-09", "med-spleen-kidney", "blocks", "Spleen or left kidney?",
     "Four signs separate them: the notch, getting above it, ballotability and the percussion note.",
     "A table comparing spleen and kidney: medial notch (spleen yes, kidney no); can you get above it (spleen no, kidney yes); movement and ballotability (spleen moves towards the right iliac fossa and isn't ballotable, kidney is ballotable); percussion (spleen dull, kidney often resonant from bowel gas).",
     ["The spleen has a notch.", "You can't get above the spleen.", "The kidney is ballotable.", "Percussion over the spleen is dull; over a kidney often resonant."],
     terms=["notch", "get above", "ballotable", "resonant", "right iliac fossa"],
     cols=3, rows=5, cover=True, rowH=56, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"}, {"label": "Spleen", "col": 1, "row": 0, "colour": "a4"}, {"label": "Left kidney", "col": 2, "row": 0, "colour": "a1"},
             {"label": "Notch", "col": 0, "row": 1, "colour": "muted"}, {"label": "Yes", "col": 1, "row": 1, "colour": "a4"}, {"label": "No", "col": 2, "row": 1, "colour": "a1"},
             {"label": "Get above it?", "col": 0, "row": 2, "colour": "muted"}, {"label": "No", "col": 1, "row": 2, "colour": "a4"}, {"label": "Yes", "col": 2, "row": 2, "colour": "a1"},
             {"label": "Ballotable?", "col": 0, "row": 3, "colour": "muted"}, {"label": "No; moves to RIF", "col": 1, "row": 3, "colour": "a4"}, {"label": "Yes", "col": 2, "row": 3, "colour": "a1"},
             {"label": "Percussion", "col": 0, "row": 4, "colour": "muted"}, {"label": "Dull", "col": 1, "row": 4, "colour": "a4"}, {"label": "Often resonant", "col": 2, "row": 4, "colour": "a1"}])

B.mk("u02-09", "med-liver-signs", "blocks", "Peripheral signs of liver disease",
     "Look at the hands, face and chest before you palpate the abdomen.",
     "Three columns. Hands: leukonychia, clubbing, palmar erythema, Dupuytren's contracture, asterixis. Face and eyes: jaundice, pallor, Kayser–Fleischer rings, xanthelasma. Chest and body: spider naevi (more than about five), gynaecomastia, loss of body hair, bruising, Virchow's node.",
     ["Hands: leukonychia, palmar erythema, asterixis.", "Face: jaundice, Kayser–Fleischer rings.", "Chest: spider naevi, gynaecomastia; Virchow's node."],
     terms=["leukonychia", "palmar erythema", "asterixis", "jaundice", "Kayser–Fleischer", "spider naevi", "gynaecomastia", "Virchow's node"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Hands", "col": 0, "row": 0, "note": "leukonychia, clubbing, palmar erythema, Dupuytren's, asterixis", "colour": "a1"},
             {"label": "Face, eyes", "col": 1, "row": 0, "note": "jaundice, pallor, Kayser–Fleischer rings, xanthelasma", "colour": "a3"},
             {"label": "Chest, body", "col": 2, "row": 0, "note": "spider naevi > 5, gynaecomastia, hair loss, Virchow's node", "colour": "a4"}])

B.mk("u02-10", "med-umn-lmn", "blocks", "Upper or lower motor neurone?",
     "Localise first, then think of causes. The pattern tells you where; the tempo tells you what.",
     "A table comparing upper and lower motor neurone lesions: tone (spastic or reduced); reflexes (brisk with clonus or reduced or absent); plantars (upgoing or downgoing); wasting and fasciculation (little, or present); weakness (pyramidal pattern, or in a root or nerve distribution).",
     ["UMN: spasticity, hyperreflexia, clonus, upgoing plantars, pyramidal weakness.", "LMN: wasting, fasciculation, reduced tone and reflexes, downgoing plantars."],
     terms=["Upper motor neurone", "Lower motor neurone", "spasticity", "hyperreflexia", "clonus", "upgoing plantars", "fasciculation", "pyramidal pattern"],
     cols=3, rows=6, cover=True, rowH=50, narrowGrid=True, narrowRowH=64,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"}, {"label": "Upper MN", "col": 1, "row": 0, "colour": "a1"}, {"label": "Lower MN", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Tone", "col": 0, "row": 1, "colour": "muted"}, {"label": "Spastic", "col": 1, "row": 1, "colour": "a1"}, {"label": "Reduced", "col": 2, "row": 1, "colour": "a4"},
             {"label": "Reflexes", "col": 0, "row": 2, "colour": "muted"}, {"label": "Brisk, clonus", "col": 1, "row": 2, "colour": "a1"}, {"label": "Reduced, absent", "col": 2, "row": 2, "colour": "a4"},
             {"label": "Plantars", "col": 0, "row": 3, "colour": "muted"}, {"label": "Upgoing", "col": 1, "row": 3, "colour": "a1"}, {"label": "Downgoing", "col": 2, "row": 3, "colour": "a4"},
             {"label": "Wasting", "col": 0, "row": 4, "colour": "muted"}, {"label": "Little", "col": 1, "row": 4, "colour": "a1"}, {"label": "Wasting, fasciculation", "col": 2, "row": 4, "colour": "a4"},
             {"label": "Weakness", "col": 0, "row": 5, "colour": "muted"}, {"label": "Pyramidal", "col": 1, "row": 5, "colour": "a1"}, {"label": "Root or nerve", "col": 2, "row": 5, "colour": "a4"}])

B.mk("u02-10", "med-mrc-power", "blocks", "The MRC power scale",
     "Grade 3 is the pivot: the limb moves against gravity but not against any resistance.",
     "Six boxes from 0 to 5: 0 no contraction; 1 a flicker; 2 movement with gravity eliminated; 3 against gravity; 4 against some resistance; 5 normal power.",
     ["0: no contraction.", "1: flicker.", "2: movement with gravity eliminated.", "3: against gravity.", "4: against some resistance.", "5: normal."],
     terms=["MRC scale", "flicker", "gravity eliminated", "against gravity", "against some resistance", "normal"],
     cols=6, rows=1, cover=True, rowH=120,
     blocks=[{"label": "0", "col": 0, "row": 0, "note": "no contraction", "colour": "bad"}, {"label": "1", "col": 1, "row": 0, "note": "flicker", "colour": "bad"},
             {"label": "2", "col": 2, "row": 0, "note": "gravity eliminated", "colour": "a4"}, {"label": "3", "col": 3, "row": 0, "note": "against gravity", "colour": "a3"},
             {"label": "4", "col": 4, "row": 0, "note": "some resistance", "colour": "a1"}, {"label": "5", "col": 5, "row": 0, "note": "normal", "colour": "good"}])

B.mk("u02-10", "med-tempo", "blocks", "The tempo suggests the pathology",
     "Once the site is known, the speed of onset narrows the cause.",
     "Three boxes along a timeline: minutes suggests a vascular cause such as stroke; hours to days suggests inflammation, infection or compression; weeks to months suggests tumour or degeneration.",
     ["Sudden, minutes: vascular.", "Hours to days: inflammation, infection, compression.", "Weeks to months: tumour or degeneration."],
     terms=["tempo", "vascular", "inflammation, infection or compression", "weeks to months", "tumour"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Minutes", "col": 0, "row": 0, "note": "vascular: stroke", "colour": "bad"},
             {"label": "Hours to days", "col": 1, "row": 0, "note": "inflammation, infection, compression", "colour": "a4"},
             {"label": "Weeks to months", "col": 2, "row": 0, "note": "tumour, degeneration", "colour": "a5"}])

B.mk("u02-11", "med-dual-process", "blocks", "Two modes of clinical reasoning",
     "Experts use both: fast pattern recognition, checked by slow analysis when the stakes or the uncertainty are high.",
     "Two columns. System 1: fast, intuitive pattern recognition matched to illness scripts; efficient but prone to bias. System 2: slow, deliberate, analytical; used to check, and when the pattern doesn't fit. Beneath: a problem representation, one sentence with abstract qualifiers, helps retrieve the right scripts.",
     ["System 1: fast, intuitive, illness scripts.", "System 2: slow, analytical.", "Problem representation: a one-sentence summary."],
     terms=["Dual-process theory", "System 1", "illness scripts", "System 2", "problem representation"],
     cols=2, rows=2, cover=True, rowH=100,
     blocks=[{"label": "System 1", "col": 0, "row": 0, "note": "fast pattern recognition: illness scripts", "colour": "a4"},
             {"label": "System 2", "col": 1, "row": 0, "note": "slow, deliberate, analytical", "colour": "a1"},
             {"label": "Problem representation: '67-year-old smoker, acute pleuritic pain, hypoxia, after a flight'", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

B.mk("u02-11", "med-biases", "radial", "Cognitive biases in diagnosis",
     "Premature closure is the commonest bias in error studies. The defence is to ask 'what else?' and include the can't-miss diagnoses.",
     "Diagnostic error in the centre with six biases: anchoring; premature closure; availability; confirmation bias; diagnostic momentum and framing; overconfidence and base-rate neglect.",
     ["Anchoring.", "Premature closure.", "Availability.", "Confirmation bias.", "Diagnostic momentum and framing.", "Overconfidence and base-rate neglect."],
     terms=["Anchoring", "Premature closure", "Availability", "Confirmation bias", "Diagnostic momentum", "base-rate neglect"],
     count=7, centre={"label": "Diagnostic error", "note": "ask 'what else?'"},
     arms=[{"label": "Anchoring", "note": "first impression sticks", "dir": 0}, {"label": "Premature closure", "note": "the commonest", "dir": 60},
           {"label": "Availability", "note": "the memorable case", "dir": 120}, {"label": "Confirmation", "note": "seek support, not tests", "dir": 180},
           {"label": "Momentum, framing", "note": "labels passed on", "dir": 240}, {"label": "Overconfidence", "note": "base-rate neglect", "dir": 300}])

B.mk("u02-12", "med-two-by-two", "blocks", "The 2×2 table",
     "Sensitivity and specificity are read down the columns; predictive values are read across the rows.",
     "A 2×2 table: columns disease present and absent; rows test positive and negative. Cells: true positive, false positive, false negative, true negative. Sensitivity = TP ÷ (TP + FN); specificity = TN ÷ (TN + FP); PPV = TP ÷ (TP + FP); NPV = TN ÷ (TN + FN).",
     ["Sensitivity = TP ÷ (TP + FN).", "Specificity = TN ÷ (TN + FP).", "PPV = TP ÷ (TP + FP).", "NPV = TN ÷ (TN + FN)."],
     terms=["Sensitivity", "Specificity", "PPV", "NPV", "TP", "FN", "FP", "TN"],
     cols=4, rows=4, cover=True, rowH=64, narrowGrid=True, narrowRowH=76,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"}, {"label": "Disease", "col": 1, "row": 0, "colour": "muted"}, {"label": "No disease", "col": 2, "row": 0, "colour": "muted"}, {"label": "", "col": 3, "row": 0, "colour": "muted"},
             {"label": "Test +", "col": 0, "row": 1, "colour": "muted"}, {"label": "TP", "col": 1, "row": 1, "colour": "good"}, {"label": "FP", "col": 2, "row": 1, "colour": "bad"}, {"label": "PPV = TP ÷ (TP+FP)", "col": 3, "row": 1, "colour": "a5"},
             {"label": "Test −", "col": 0, "row": 2, "colour": "muted"}, {"label": "FN", "col": 1, "row": 2, "colour": "bad"}, {"label": "TN", "col": 2, "row": 2, "colour": "good"}, {"label": "NPV = TN ÷ (TN+FN)", "col": 3, "row": 2, "colour": "a5"},
             {"label": "", "col": 0, "row": 3, "colour": "muted"}, {"label": "Sens = TP ÷ (TP+FN)", "col": 1, "row": 3, "colour": "a1"}, {"label": "Spec = TN ÷ (TN+FP)", "col": 2, "row": 3, "colour": "a1"}, {"label": "", "col": 3, "row": 3, "colour": "muted"}])

B.mk("u02-12", "med-ppv-prevalence", "graph", "The same test, different populations",
     "With sensitivity 90% and specificity 95%, a positive result means a 15% chance of disease at 1% prevalence but 89% at 30%.",
     "A curve of positive predictive value against prevalence for a test with sensitivity 90% and specificity 95%. It rises steeply at low prevalence: about 15% at 1%, about 50% at 5%, about 89% at 30%.",
     ["PPV depends on prevalence.", "At 1% prevalence, PPV ≈ 15%.", "At 30% prevalence, PPV ≈ 89%."],
     terms=["sensitivity 90%", "specificity 95%", "1%", "15%", "89%", "pre-test probability"],
     labelHalo=True, range={"x": [0, 50], "y": [0, 105]}, ticks=[[10, 20, 30, 40, 50], [25, 50, 75, 100]], grid=[10, 25], height=[330, 320], xLabelBelow=True,
     axisLabels=["prevalence (%)", "PPV (%)"],
     curves=[{"expr": "100*0.9*x/(0.9*x+0.05*(100-x))", "domain": [0.2, 50], "colour": "a1", "width": 3.2}],
     points=[{"x": 1, "y": 15.38, "label": "1%: PPV ≈ 15%", "dx": 12, "dy": 6}, {"x": 30, "y": 88.52, "label": "30%: ≈ 89%", "dx": 6, "dy": 20}],
     checks=[{"type": "value", "expr": "100*0.9*x/(0.9*x+0.05*(100-x))", "x": 1, "between": [15.3, 15.5], "name": "PPV about 15% at 1% prevalence"},
             {"type": "value", "expr": "100*0.9*x/(0.9*x+0.05*(100-x))", "x": 30, "between": [88.4, 88.6], "name": "PPV about 89% at 30% prevalence"}])

B.mk("u02-13", "med-anaemia-mcv", "blocks", "Anaemia sorted by MCV",
     "In an adult man or post-menopausal woman, iron deficiency means looking for gastrointestinal blood loss.",
     "Three columns. Microcytic, MCV under 80: iron deficiency, thalassaemia trait. Normocytic: acute blood loss, chronic disease, CKD, haemolysis, marrow infiltration. Macrocytic, MCV over 100: B12 or folate deficiency, alcohol, liver disease, hypothyroidism, reticulocytosis, drugs such as methotrexate, myelodysplasia.",
     ["Microcytic (MCV < 80): iron deficiency, thalassaemia trait.", "Normocytic: blood loss, chronic disease, CKD, haemolysis.", "Macrocytic (MCV > 100): B12 or folate, alcohol, liver, hypothyroidism, drugs."],
     terms=["Microcytic anaemia", "MCV under 80", "iron deficiency", "thalassaemia trait", "Normocytic anaemia", "Macrocytic anaemia", "folate", "methotrexate"],
     cols=3, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=140,
     blocks=[{"label": "Microcytic", "col": 0, "row": 0, "note": "MCV < 80 fL", "colour": "a1"}, {"label": "Normocytic", "col": 1, "row": 0, "note": "80–100 fL", "colour": "a3"},
             {"label": "Macrocytic", "col": 2, "row": 0, "note": "MCV > 100 fL", "colour": "a5"},
             {"label": "Iron deficiency (GI loss?) · thalassaemia trait", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Blood loss · chronic disease · CKD · haemolysis", "col": 1, "row": 1, "colour": "a3"},
             {"label": "B12, folate · alcohol, liver · thyroid · drugs", "col": 2, "row": 1, "colour": "a5"}])

B.mk("u02-13", "med-white-cells", "blocks", "Reading the white cell count",
     "Interpret each cell line against the patient and their previous values; a trend can matter more than one result.",
     "Four boxes: neutrophilia (bacterial infection, steroids, inflammation, necrosis); lymphocytosis (viral infection, chronic lymphocytic leukaemia); eosinophilia (allergy, asthma, parasites, drug reactions); neutropenia (chemotherapy and other drugs, viral infection, marrow failure).",
     ["Neutrophilia: bacterial infection, steroids.", "Lymphocytosis: viral infection, CLL.", "Eosinophilia: allergy, parasites, drug reactions.", "Neutropenia: chemotherapy."],
     terms=["neutrophilia", "lymphocytosis", "eosinophilia", "neutropenia", "chronic lymphocytic leukaemia", "parasites"],
     cols=4, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Neutrophilia", "col": 0, "row": 0, "note": "bacterial infection, steroids, necrosis", "colour": "a4"},
             {"label": "Lymphocytosis", "col": 1, "row": 0, "note": "viral infection, CLL", "colour": "a1"},
             {"label": "Eosinophilia", "col": 2, "row": 0, "note": "allergy, asthma, parasites, drugs", "colour": "a3"},
             {"label": "Neutropenia", "col": 3, "row": 0, "note": "chemotherapy, drugs, marrow failure", "colour": "bad"}])

B.mk("u02-14", "med-abg-system", "process", "A systematic blood gas",
     "Never interpret a PaO₂ without the FiO₂: a 'normal' PaO₂ on high-flow oxygen can hide severe lung disease.",
     "A chain of six steps: the patient and the inspired oxygen; oxygenation (PaO₂ against FiO₂: expected about 10 kPa less than the inspired percentage); pH; PaCO₂; bicarbonate and base excess; anion gap, lactate, glucose and electrolytes.",
     ["The patient and FiO₂.", "Oxygenation: expected PaO₂ about 10 kPa less than the inspired oxygen percentage.", "pH.", "PaCO₂.", "Bicarbonate and base excess.", "Anion gap, lactate, glucose, electrolytes."],
     terms=["FiO₂", "Oxygenation", "pH", "PaCO₂", "base excess", "Anion gap, lactate"],
     kind="chain",
     steps=[{"label": "Patient, FiO₂"}, {"label": "Oxygenation", "note": "PaO₂ ≈ FiO₂% − 10"}, {"label": "pH"}, {"label": "PaCO₂", "note": "ventilation"},
            {"label": "HCO₃⁻, BE", "note": "metabolic"}, {"label": "Gap, lactate", "note": "glucose, electrolytes"}])

B.mk("u02-14", "med-resp-failure", "blocks", "Type 1 and type 2 respiratory failure",
     "In type 2 failure, the pH and bicarbonate tell you whether the hypercapnia is acute, chronic or acute-on-chronic.",
     "Top: two types. Type 1, PaO₂ under 8 kPa with normal or low PaCO₂: gas exchange (pneumonia, PE, oedema, ARDS). Type 2, PaO₂ under 8 with PaCO₂ over 6.0: ventilation (COPD, neuromuscular, opioids). Bottom row, for type 2: acute (low pH, normal bicarbonate); chronic (near-normal pH, raised bicarbonate); acute-on-chronic (low pH, raised bicarbonate).",
     ["Type 1: PaO₂ < 8 kPa, PaCO₂ normal or low.", "Type 2: PaO₂ < 8 kPa, PaCO₂ > 6.0 kPa.", "Acute: low pH, normal bicarbonate.", "Chronic: near-normal pH, raised bicarbonate.", "Acute-on-chronic: low pH, raised bicarbonate."],
     terms=["Type 1", "Type 2", "under 8 kPa", "over 6.0 kPa", "Acute", "chronic", "acute-on-chronic"],
     cols=6, rows=2, cover=True, rowH=104,
     blocks=[{"label": "Type 1", "col": 0, "row": 0, "cs": 3, "note": "PaO₂ < 8, CO₂ normal/low: gas exchange (pneumonia, PE, ARDS)", "colour": "a1"},
             {"label": "Type 2", "col": 3, "row": 0, "cs": 3, "note": "PaO₂ < 8, CO₂ > 6.0: ventilation (COPD, neuromuscular, opioids)", "colour": "a4"},
             {"label": "Acute", "col": 0, "row": 1, "cs": 2, "note": "pH ↓, HCO₃⁻ normal", "colour": "bad"},
             {"label": "Chronic", "col": 2, "row": 1, "cs": 2, "note": "pH near normal, HCO₃⁻ ↑", "colour": "a3"},
             {"label": "Acute-on-chronic", "col": 4, "row": 1, "cs": 2, "note": "pH ↓, HCO₃⁻ ↑", "colour": "a5"}])

B.mk("u02-15", "med-ecg-territories", "blocks", "ECG leads and coronary territories",
     "ST elevation in II, III and aVF with reciprocal depression in I and aVL is an inferior STEMI, usually the right coronary artery.",
     "Four boxes: inferior, II, III, aVF, right coronary artery; anterior, V1–V4, left anterior descending (septal V1–V2); lateral, I, aVL, V5–V6, circumflex; posterior, ST depression with tall R in V1–V3, confirm with V7–V9.",
     ["Inferior: II, III, aVF; right coronary artery.", "Anterior: V1–V4; LAD.", "Lateral: I, aVL, V5–V6; circumflex.", "Posterior: ST depression and tall R in V1–V3; V7–V9."],
     terms=["Inferior", "II, III, aVF", "right coronary artery", "Anterior", "V1–V4", "left anterior descending", "Lateral", "circumflex", "Posterior", "V7–V9"],
     cols=2, rows=2, cover=True, rowH=100, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Inferior: II, III, aVF", "col": 0, "row": 0, "note": "right coronary artery", "colour": "a1"},
             {"label": "Anterior: V1–V4", "col": 1, "row": 0, "note": "LAD (septal V1–V2)", "colour": "bad"},
             {"label": "Lateral: I, aVL, V5–V6", "col": 0, "row": 1, "note": "circumflex, diagonals", "colour": "a3"},
             {"label": "Posterior", "col": 1, "row": 1, "note": "ST ↓, tall R in V1–V3; check V7–V9", "colour": "a5"}])

B.mk("u02-15", "med-ecg-intervals", "blocks", "The ECG intervals",
     "At 25 mm/s a small square is 0.04 s and a large square 0.2 s.",
     "Three boxes. PR 0.12–0.20 s (3–5 small squares): long in first-degree block, short in pre-excitation (WPW). QRS under 0.12 s: broad in bundle branch block, ventricular rhythm, hyperkalaemia, pacing. QTc: prolonged by drugs, low potassium, magnesium or calcium; risk of torsades de pointes.",
     ["PR 0.12–0.20 s.", "QRS under 0.12 s.", "QTc prolonged by drugs, hypokalaemia, hypomagnesaemia, hypocalcaemia."],
     terms=["PR interval", "0.12–0.20 s", "QRS duration", "under 0.12 s", "QTc", "torsades de pointes", "Wolff–Parkinson–White"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "PR 0.12–0.20 s", "col": 0, "row": 0, "note": "long: 1st-degree block · short: WPW", "colour": "a1"},
             {"label": "QRS < 0.12 s", "col": 1, "row": 0, "note": "broad: BBB, ventricular, hyperkalaemia, paced", "colour": "a3"},
             {"label": "QTc", "col": 2, "row": 0, "note": "long: drugs, low K⁺/Mg²⁺/Ca²⁺ → torsades", "colour": "bad"}])

B.mk("u02-15", "med-hyperk-ecg", "process", "ECG changes as potassium rises",
     "Any ECG change in hyperkalaemia mandates urgent treatment.",
     "A chain of worsening changes: peaked T waves; flattened P waves; long PR; broad QRS; sine-wave pattern; ventricular fibrillation or asystole.",
     ["Peaked T waves.", "Flattened P waves and long PR.", "Broad QRS.", "Sine-wave pattern.", "VF or asystole."],
     terms=["Hyperkalaemia", "peaked T waves", "flattened P waves", "broad QRS", "sine-wave", "asystole"],
     kind="chain",
     steps=[{"label": "Peaked T"}, {"label": "Flat P"}, {"label": "Long PR"}, {"label": "Broad QRS"}, {"label": "Sine wave"}, {"label": "VF, asystole"}])

B.mk("u02-16", "med-cxr-quality", "blocks", "Is the film adequate?",
     "Check the film before the lungs. On an AP film the heart looks larger, so size can't be judged.",
     "Five boxes: details (patient, date, previous films); projection (PA standing or AP portable); rotation (clavicle ends equidistant from the spinous processes); inspiration (5–6 anterior or 9–10 posterior ribs); penetration (vertebrae just visible behind the heart).",
     ["Details.", "Projection: PA or AP.", "Rotation.", "Inspiration: 5–6 anterior ribs.", "Penetration."],
     terms=["Details", "Projection", "Rotation", "Inspiration", "Penetration", "5–6 anterior ribs"],
     cols=5, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Details", "col": 0, "row": 0, "note": "patient, date, old films", "colour": "muted"},
             {"label": "Projection", "col": 1, "row": 0, "note": "PA, or AP: heart looks big", "colour": "a1"},
             {"label": "Rotation", "col": 2, "row": 0, "note": "clavicles equidistant", "colour": "a3"},
             {"label": "Inspiration", "col": 3, "row": 0, "note": "5–6 anterior ribs", "colour": "a5"},
             {"label": "Penetration", "col": 4, "row": 0, "note": "vertebrae behind heart", "colour": "a4"}])

B.mk("u02-16", "med-cxr-abcde", "process", "Reading a chest X-ray: ABCDE",
     "A routine prevents 'satisfaction of search', stopping after the first abnormality.",
     "A chain: airway (trachea, carina, bronchi); breathing (lung zones, pleura, costophrenic angles); circulation (cardiothoracic ratio under 0.5 on PA, mediastinum, hila); diaphragm (free gas beneath); everything else (bones, soft tissues, lines and tubes).",
     ["A: airway.", "B: breathing.", "C: circulation, CTR < 0.5.", "D: diaphragm, free gas.", "E: everything else, including lines and tubes."],
     terms=["Airway", "Breathing", "Circulation", "cardiothoracic ratio", "Diaphragm", "Everything else"],
     kind="chain",
     steps=[{"label": "Airway", "note": "trachea, carina"}, {"label": "Breathing", "note": "zones, pleura"}, {"label": "Circulation", "note": "CTR < 0.5 (PA)"},
            {"label": "Diaphragm", "note": "free gas?"}, {"label": "Everything else", "note": "bones, lines, tubes"}])

B.mk("u02-16", "med-cxr-findings", "blocks", "Common chest X-ray appearances",
     "Describe before you name: location, size, density, borders, then compare with old films.",
     "Six boxes: consolidation (airspace opacity, air bronchograms, silhouette sign); effusion (blunted angle, meniscus); pneumothorax (lung edge, no markings beyond); collapse (volume loss, shift towards, sail sign); pulmonary oedema (cardiomegaly, upper lobe diversion, Kerley B lines, bat's wing); free gas under the diaphragm (perforation).",
     ["Consolidation: air bronchograms, silhouette sign.", "Effusion: meniscus.", "Pneumothorax: lung edge.", "Collapse: sail sign.", "Pulmonary oedema: Kerley B lines.", "Free gas: perforated viscus."],
     terms=["Consolidation", "air bronchograms", "silhouette sign", "Pleural effusion", "meniscus", "Pneumothorax", "sail sign", "Kerley B", "Free gas under the diaphragm"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Consolidation", "col": 0, "row": 0, "note": "air bronchograms; silhouette sign", "colour": "a1"},
             {"label": "Effusion", "col": 1, "row": 0, "note": "blunted angle, meniscus", "colour": "a3"},
             {"label": "Pneumothorax", "col": 2, "row": 0, "note": "lung edge, no markings beyond", "colour": "a4"},
             {"label": "Collapse", "col": 0, "row": 1, "note": "shift towards; sail sign", "colour": "a5"},
             {"label": "Pulmonary oedema", "col": 1, "row": 1, "note": "upper lobe diversion, Kerley B, bat's wing", "colour": "a2"},
             {"label": "Free gas", "col": 2, "row": 1, "note": "under diaphragm: perforation", "colour": "bad"}])

B.mk("u02-17", "med-case-presentation", "process", "Presenting a patient",
     "A good presentation tells a story that leads to your assessment.",
     "A chain: opening summary sentence (age, background, problem, duration); relevant history with pertinent positives and negatives; examination findings; investigations; your assessment and differential; the plan.",
     ["Opening summary sentence.", "History with pertinent positives and negatives.", "Examination.", "Investigations.", "Assessment.", "Plan."],
     terms=["summary sentence", "pertinent positives and negatives", "examination", "assessment"],
     kind="chain",
     steps=[{"label": "Summary sentence", "note": "age, background, problem"}, {"label": "History", "note": "pertinent ± findings"},
            {"label": "Examination"}, {"label": "Investigations"}, {"label": "Assessment", "note": "differential"}, {"label": "Plan"}])

B.reuse("u02-01", "nurs-history-structure", "The structure of a history")
B.reuse("u02-01", "nurs-socrates", "SOCRATES")
B.reuse("u02-03", "nurs-relative-absolute", "Relative versus absolute risk")
B.reuse("u02-04", "nurs-spikes", "SPIKES")
B.reuse("u02-05", "nurs-five-moments", "The WHO five moments")
B.reuse("u02-06", "nurs-news2-parameters", "What NEWS2 scores")
B.reuse("u02-06", "nurs-news2-response", "NEWS2: from score to response")
B.reuse("u02-06", "nurs-news2-resp", "NEWS2 respiratory rate bands")
B.reuse("u02-15", "nurs-ecg-chest-leads", "Chest electrode positions")
B.reuse("u02-17", "nurs-sbar", "SBAR")
B.save()
