"""Medicine school 7, neurology and psychiatry."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u07")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


# u07-01 Headache
B.mk("u07-01", "med-headache-types", "blocks", "Three primary headaches",
     "Side, character and pattern separate them: cluster headache comes in bouts with same-sided eye signs.",
     "Three columns. Tension-type: bilateral, pressing or tightening, mild to moderate, not worse with activity. Migraine: often unilateral and throbbing, with nausea, light and sound sensitivity, sometimes aura. Cluster: severe unilateral pain around the eye, tearing, red eye or nasal congestion on the same side, bouts lasting weeks.",
     ["Tension-type: bilateral, pressing.", "Migraine: throbbing, nausea, photophobia, aura.", "Cluster: severe, around one eye, autonomic signs, bouts."],
     terms=["Tension-type", "Migraine", "aura", "Cluster headache", "unilateral", "pressing or tightening"],
     cols=3, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=130,
     blocks=[{"label": "Tension-type", "col": 0, "row": 0, "colour": "a1"}, {"label": "Migraine", "col": 1, "row": 0, "colour": "a3"}, {"label": "Cluster", "col": 2, "row": 0, "colour": "a4"},
             {"label": "both sides, pressing", "note": "mild–moderate; activity no worse", "col": 0, "row": 1, "colour": "a1"},
             {"label": "one side, throbbing", "note": "nausea, light and sound; ± aura", "col": 1, "row": 1, "colour": "a3"},
             {"label": "around one eye, severe", "note": "tearing, red eye; bouts of weeks", "col": 2, "row": 1, "colour": "a4"}])

B.mk("u07-01", "med-headache-flags", "blocks", "Headache red flags and what they suggest",
     "Each red flag points to a specific dangerous cause and a specific urgency.",
     "Four rows pairing a feature with a diagnosis. Thunderclap headache peaking within a minute: subarachnoid haemorrhage. Fever, neck stiffness or rash: meningitis. Focal deficit, papilloedema, worse lying or coughing: raised intracranial pressure. Over 50 with jaw claudication or scalp tenderness: giant cell arteritis.",
     ["Thunderclap: subarachnoid haemorrhage.", "Fever, neck stiffness, rash: meningitis.", "Focal signs, papilloedema: raised ICP.", "Over 50, jaw claudication: giant cell arteritis."],
     terms=["Thunderclap headache", "subarachnoid haemorrhage", "neck stiffness", "meningitis", "papilloedema", "jaw claudication", "giant cell arteritis"],
     cols=2, rows=4, cover=True, rowH=64, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Thunderclap: peak within a minute", "col": 0, "row": 0, "colour": "muted"}, {"label": "Subarachnoid haemorrhage", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Fever, neck stiffness, rash", "col": 0, "row": 1, "colour": "muted"}, {"label": "Meningitis", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Focal deficit, papilloedema, worse lying", "col": 0, "row": 2, "colour": "muted"}, {"label": "Raised intracranial pressure", "col": 1, "row": 2, "colour": "bad"},
             {"label": "Over 50, jaw claudication, scalp tender", "col": 0, "row": 3, "colour": "muted"}, {"label": "Giant cell arteritis (sight risk)", "col": 1, "row": 3, "colour": "bad"}])

# u07-02 Stroke
B.mk("u07-02", "med-stroke-split", "blocks", "Ischaemic or haemorrhagic stroke",
     "Clinically they look alike; only imaging tells them apart, and thrombolysis would be disastrous in a bleed.",
     "Two boxes sized to their share: ischaemic stroke from a blocked artery, about 85%; haemorrhagic stroke from bleeding, about 15%. Below: CT straight away to tell them apart.",
     ["Ischaemic: about 85%, blocked artery.", "Haemorrhagic: bleeding.", "CT tells them apart."],
     terms=["ischaemic", "haemorrhagic", "brain imaging"],
     cols=7, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Ischaemic ≈85%", "note": "blocked artery", "col": 0, "row": 0, "cs": 6, "colour": "a1"},
             {"label": "Bleed", "note": "≈15%", "col": 6, "row": 0, "colour": "bad"},
             {"label": "Same symptoms: immediate CT decides treatment", "col": 0, "row": 1, "cs": 7, "colour": "muted"}])

B.mk("u07-02", "med-stroke-clock", "process", "The acute stroke pathway",
     "Time is brain: every step races the clock from symptom onset.",
     "A chain: recognise with FAST and call 999; immediate CT; thrombolysis for eligible ischaemic stroke within 4.5 hours; mechanical thrombectomy for large-vessel occlusion, usually within 6 hours, up to 24 hours in selected patients; specialist stroke unit with swallow screen and early rehabilitation.",
     ["FAST, 999.", "Immediate CT.", "Thrombolysis within 4.5 hours.", "Thrombectomy within 6 (up to 24) hours.", "Stroke unit."],
     terms=["FAST", "brain imaging", "Thrombolysis", "4.5 hours", "Mechanical thrombectomy", "specialist stroke unit", "swallow screening"],
     kind="chain",
     steps=[{"label": "FAST, 999"}, {"label": "CT now"}, {"label": "Thrombolysis", "note": "≤4.5 h, ischaemic"},
            {"label": "Thrombectomy", "note": "≤6 h (≤24 h selected)"}, {"label": "Stroke unit", "note": "swallow screen, rehab"}])

B.mk("u07-02", "med-tia-plan", "blocks", "After a TIA (NICE NG128)",
     "Risk scores such as ABCD2 no longer decide urgency: everyone is seen within 24 hours.",
     "Three boxes: start antiplatelet treatment immediately unless contraindicated; specialist assessment within 24 hours; secondary prevention with antiplatelet or anticoagulant for AF, blood pressure, statin, stopping smoking.",
     ["Antiplatelet now.", "Specialist within 24 hours.", "Secondary prevention."],
     terms=["transient ischaemic attack", "antiplatelet", "within 24 hours", "ABCD2", "statins"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Antiplatelet now", "note": "unless contraindicated", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Specialist ≤24 h", "note": "no ABCD2 triage", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Prevent recurrence", "note": "anticoagulate if AF; BP, statin, smoking", "col": 2, "row": 0, "colour": "a4"}])

# u07-03 Epilepsy
B.mk("u07-03", "med-first-seizure", "process", "Assessing a first seizure",
     "Syncope is the great mimic, so an ECG and a witness matter as much as the EEG.",
     "A chain: get a witness account and any video; check for a provoking cause such as low glucose, alcohol withdrawal or head injury; ECG to look for cardiac syncope; specialist review within 2 weeks.",
     ["Witness account or video.", "Look for provoking causes.", "ECG.", "Epilepsy specialist within 2 weeks."],
     terms=["witness account", "video", "ECG", "syncope", "2 weeks", "Provoked seizures"],
     kind="chain",
     steps=[{"label": "Witness, video"}, {"label": "Provoked?", "note": "glucose, alcohol, head injury"}, {"label": "ECG", "note": "exclude syncope"},
            {"label": "Specialist", "note": "within 2 weeks"}])

B.mk("u07-03", "med-seizure-firstaid", "blocks", "Seizure first aid",
     "Five minutes is the line: from then it is status epilepticus.",
     "Three boxes: during, keep safe, cushion the head, do not restrain or put anything in the mouth, time it; after, recovery position; call 999 if it lasts 5 minutes or more, repeats without recovery, or happens with injury or in water.",
     ["Keep safe, cushion head, time it.", "Recovery position after.", "999 at 5 minutes or repeated seizures."],
     terms=["cushion the head", "do not restrain", "Time the seizure", "recovery position", "5 minutes or more", "status epilepticus"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "During", "note": "keep safe, cushion head, nothing in mouth, time it", "col": 0, "row": 0, "colour": "a1"},
             {"label": "After", "note": "recovery position, stay", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Call 999", "note": "≥5 min, repeated, injury, in water", "col": 2, "row": 0, "colour": "bad"}])

# u07-04 MS
B.mk("u07-04", "med-ms-courses", "graph", "Patterns of multiple sclerosis over time",
     "Illustrative shapes. In relapsing–remitting MS each attack may leave a little residual disability; primary progressive worsens from the start.",
     "A graph of disability against years. A purple line spikes with relapses and recovers almost fully, stepping up slightly each time, then becomes a steady climb: relapsing–remitting turning secondary progressive. A dashed orange line climbs steadily from the start: primary progressive.",
     ["Relapsing–remitting: attacks and recovery.", "Secondary progressive: steady worsening after a relapsing phase.", "Primary progressive: worsening from the start."],
     terms=["Relapsing–remitting MS", "Secondary progressive", "Primary progressive"],
     labelHalo=True, range={"x": [0, 12], "y": [0, 10]}, ticks=[[2, 4, 6, 8, 10, 12], [2, 4, 6, 8]], grid=[2, 2], height=[300, 280], xLabelBelow=True,
     axisLabels=["years", "disability (illustrative)"],
     curves=[{"expr": "1+0.25*floor(x/2)+3*exp(-((x-1)^2)*6)+3*exp(-((x-3)^2)*6)+3*exp(-((x-5)^2)*6)", "domain": [0, 7], "colour": "a1", "width": 3, "label": "relapsing–remitting", "labelAt": [1.2, 5.2]},
             {"expr": "1.75+0.8*(x-7)", "domain": [7, 12], "colour": "a1", "width": 3, "label": "secondary progressive", "labelAt": [8.4, 6.6]},
             {"expr": "1+0.6*x", "domain": [0, 12], "colour": "a4", "width": 2.4, "dash": True, "label": "primary progressive", "labelAt": [10.4, 8.9]}],
     checks=[{"type": "value", "expr": "1+0.6*x", "x": 10, "between": [6.9, 7.1], "name": "PP at 10 years"}])

B.mk("u07-04", "med-ms-presentations", "radial", "How MS presents",
     "Plaques can be anywhere in the brain or cord, so symptoms vary, but these are classic.",
     "MS in the centre with five arms: optic neuritis (painful visual loss, pain on eye movement); sensory symptoms; weakness, ataxia and double vision; Lhermitte's sign (electric sensation on neck flexion); Uhthoff's phenomenon (worse with heat).",
     ["Optic neuritis.", "Numbness and tingling.", "Weakness, ataxia, double vision.", "Lhermitte's sign.", "Uhthoff's phenomenon."],
     terms=["Optic neuritis", "Sensory symptoms", "ataxia", "Lhermitte's sign", "Uhthoff's phenomenon"],
     count=6, centre={"label": "Multiple sclerosis", "note": "demyelinating plaques"},
     arms=spread([{"label": "Optic neuritis", "note": "painful visual loss"}, {"label": "Sensory", "note": "numbness, tingling"},
                  {"label": "Weakness, ataxia", "note": "double vision, bladder"}, {"label": "Lhermitte's", "note": "shock on neck flexion"},
                  {"label": "Uhthoff's", "note": "worse with heat"}]))

B.mk("u07-04", "med-mcdonald", "blocks", "The McDonald criteria: space and time",
     "One lesion once is not MS: the disease must be shown in more than one place and at more than one time.",
     "Two boxes joined by a plus. Dissemination in space: lesions in different parts of the central nervous system. Dissemination in time: lesions of different ages, or new lesions on follow-up MRI; oligoclonal bands in CSF can substitute. Together they support a diagnosis of MS.",
     ["Lesions in more than one place.", "Lesions at more than one time.", "Usually shown on MRI; CSF oligoclonal bands help."],
     terms=["McDonald criteria", "space", "time", "oligoclonal bands"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Space", "note": "lesions in different CNS areas", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Time", "note": "lesions of different ages (or CSF bands)", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Both → multiple sclerosis", "col": 0, "row": 1, "cs": 2, "colour": "a4"}])

# u07-05 Parkinson's
B.mk("u07-05", "med-parkinson-signs", "blocks", "The motor features of Parkinson's",
     "Bradykinesia is essential; at least one of the others is needed alongside it.",
     "A wide box for bradykinesia, essential, above three boxes: rest tremor (pill-rolling, one-sided at first); rigidity (cogwheel); postural instability (later).",
     ["Bradykinesia: essential.", "Plus rest tremor, rigidity or postural instability."],
     terms=["Bradykinesia", "Rest tremor", "pill-rolling", "Rigidity", "cogwheel", "Postural instability"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Bradykinesia", "note": "slow, shrinking movements: essential", "col": 0, "row": 0, "cs": 3, "colour": "a4"},
             {"label": "Rest tremor", "note": "pill-rolling, one side first", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Rigidity", "note": "cogwheel", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Postural instability", "note": "later", "col": 2, "row": 1, "colour": "a5"}])

B.mk("u07-05", "med-movement-disorders", "blocks", "Telling movement disorders apart",
     "Rest tremor that eases with movement suggests Parkinson's; action tremor eased by alcohol suggests essential tremor.",
     "Four boxes: Parkinson's disease, rest tremor with bradykinesia; essential tremor, action tremor of the hands, family history, better with alcohol; drug-induced parkinsonism, from dopamine-blocking medicines; Huntington's disease, inherited chorea with cognitive and psychiatric change.",
     ["Parkinson's: rest tremor, bradykinesia.", "Essential tremor: action tremor.", "Drug-induced: dopamine blockers.", "Huntington's: chorea."],
     terms=["Essential tremor", "action tremor", "Drug-induced parkinsonism", "dopamine-blocking", "Huntington's disease", "chorea"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Parkinson's", "note": "rest tremor + bradykinesia", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Essential tremor", "note": "action tremor; family history; eased by alcohol", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Drug-induced", "note": "dopamine-blocking medicines", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Huntington's", "note": "inherited chorea, cognitive decline", "col": 3, "row": 0, "colour": "a5"}])

# u07-06 Dementia
B.mk("u07-06", "med-dementia-workup", "process", "Assessing suspected dementia (NICE NG97)",
     "Blood tests look for reversible contributors, not for dementia itself.",
     "A chain: history from the person and someone who knows them well; cognitive testing with a validated tool; examination; blood tests to exclude reversible causes such as hypothyroidism and B12 deficiency, and consider depression; referral to a specialist diagnostic service.",
     ["History plus informant.", "Validated cognitive test.", "Examination.", "Bloods for reversible causes.", "Specialist referral."],
     terms=["someone who knows them well", "cognitive testing", "reversible causes", "hypothyroidism", "B12 deficiency"],
     kind="chain",
     steps=[{"label": "History", "note": "+ informant"}, {"label": "Cognitive test"}, {"label": "Examine"},
            {"label": "Bloods", "note": "thyroid, B12; depression?"}, {"label": "Specialist"}])

B.mk("u07-06", "med-dementia-care", "blocks", "Managing dementia",
     "In Lewy body dementia antipsychotics can cause severe, even fatal, reactions.",
     "Four boxes: acetylcholinesterase inhibitors for mild to moderate Alzheimer's and Lewy body dementia, memantine for some; non-drug approaches such as cognitive stimulation, carer support and advance care planning; avoid antipsychotics; assess capacity decision by decision under the Mental Capacity Act 2005.",
     ["Acetylcholinesterase inhibitors, memantine.", "Cognitive stimulation, carer support.", "Avoid antipsychotics.", "Capacity per decision."],
     terms=["Acetylcholinesterase inhibitors", "memantine", "cognitive stimulation", "antipsychotics", "Mental Capacity Act 2005"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "AChE inhibitors", "note": "Alzheimer's, Lewy body; memantine", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Non-drug", "note": "cognitive stimulation, carers, advance plans", "col": 1, "row": 0, "colour": "good"},
             {"label": "Avoid antipsychotics", "note": "dangerous in Lewy body", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Capacity", "note": "each decision, MCA 2005", "col": 3, "row": 0, "colour": "a4"}])

# u07-07 MND
B.mk("u07-07", "med-mnd-pattern", "blocks", "The MND signature",
     "A mix of upper and lower motor neurone signs, with normal sensation, should make you think of MND.",
     "Two boxes side by side: upper motor neurone signs (spasticity, brisk reflexes, upgoing plantars) and lower motor neurone signs (wasting, fasciculations, reduced tone and reflexes). A box beneath: no sensory loss.",
     ["UMN signs.", "LMN signs.", "In the same patient, with no sensory loss."],
     terms=["Upper motor neurone", "Lower motor neurone", "fasciculations", "mix of both", "no sensory loss"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Upper motor neurone", "note": "spasticity, brisk reflexes, upgoing plantars", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Lower motor neurone", "note": "wasting, fasciculations, low tone", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Both together + no sensory loss = think MND", "col": 0, "row": 1, "cs": 2, "colour": "a4"}])

B.mk("u07-07", "med-mnd-mdt", "radial", "MND care (NICE NG42)",
     "Riluzole extends life modestly; most benefit comes from coordinated support.",
     "A multidisciplinary team in the centre with five arms: riluzole; nutrition, often a gastrostomy; non-invasive ventilation for respiratory weakness; communication aids; physiotherapy and psychological support.",
     ["Riluzole.", "Nutrition and gastrostomy.", "Non-invasive ventilation.", "Communication aids.", "Physiotherapy and psychological support."],
     terms=["multidisciplinary team", "Riluzole", "gastrostomy", "non-invasive ventilation", "communication aids"],
     count=6, centre={"label": "MDT", "note": "coordinated care"},
     arms=spread([{"label": "Riluzole"}, {"label": "Gastrostomy", "note": "nutrition"}, {"label": "NIV", "note": "breathing"},
                  {"label": "Communication aids"}, {"label": "Physio, psychology"}]))

# u07-08 Neuropathy
B.mk("u07-08", "med-neuropathy-causes", "radial", "Causes of peripheral neuropathy",
     "Glucose, B12 and thyroid tests cover the common treatable causes.",
     "Peripheral neuropathy in the centre with five arms: diabetes, the commonest UK cause; alcohol and vitamin B12 deficiency; chemotherapy and other drugs; chronic kidney disease and hypothyroidism; inherited neuropathies.",
     ["Diabetes.", "Alcohol, B12 deficiency.", "Chemotherapy.", "CKD, hypothyroidism.", "Inherited."],
     terms=["Diabetes", "Alcohol", "vitamin B12", "Chemotherapy", "Chronic kidney disease", "inherited neuropathies"],
     count=6, centre={"label": "Neuropathy", "note": "glove and stocking"},
     arms=spread([{"label": "Diabetes", "note": "commonest"}, {"label": "Alcohol, B12"}, {"label": "Chemotherapy"},
                  {"label": "CKD, hypothyroid"}, {"label": "Inherited"}]))

B.mk("u07-08", "med-gbs", "process", "Guillain–Barré syndrome",
     "Monitor forced vital capacity: oxygen saturations fall late in neuromuscular respiratory failure.",
     "A chain: infection such as Campylobacter gastroenteritis; immune attack on peripheral nerves; rapidly ascending weakness from the legs with loss of reflexes; risk of respiratory failure, monitored with forced vital capacity.",
     ["Preceding infection.", "Immune attack on nerves.", "Ascending weakness, areflexia.", "Watch FVC for respiratory failure."],
     terms=["Guillain–Barré syndrome", "Campylobacter", "rapidly ascending weakness", "loss of reflexes", "respiratory failure", "forced vital capacity"],
     kind="chain",
     steps=[{"label": "Infection", "note": "e.g. Campylobacter"}, {"label": "Immune attack", "note": "peripheral nerves"},
            {"label": "Ascending weakness", "note": "reflexes lost"}, {"label": "Respiratory risk", "note": "monitor FVC"}])

# u07-09 Myasthenia and muscle
B.mk("u07-09", "med-fatigable", "graph", "Fatigable weakness in myasthenia gravis",
     "Illustrative. Repeated effort drains the reduced pool of working acetylcholine receptors; rest restores strength.",
     "A graph of strength against repeated movements. A normal muscle stays near full strength. In myasthenia, strength falls steadily with each repetition, then recovers after a rest.",
     ["Normal muscle holds its strength.", "Myasthenic muscle weakens with repetition.", "Rest restores strength."],
     terms=["fatigable weakness", "worsens with activity", "improves with rest"],
     labelHalo=True, range={"x": [0, 30], "y": [0, 110]}, ticks=[[5, 10, 15, 20, 25, 30], [25, 50, 75, 100]], grid=[5, 25], height=[280, 260], xLabelBelow=True,
     axisLabels=["repeated movements", "strength (% of first)"],
     curves=[{"expr": "100-0.15*x", "domain": [0, 30], "colour": "a1", "width": 2.4, "label": "normal", "labelAt": [3, 92]},
             {"expr": "100*exp(-0.08*x)", "domain": [0, 15], "colour": "a4", "width": 3, "label": "myasthenia", "labelAt": [9, 36]},
             {"expr": "95*exp(-0.08*(x-20))", "domain": [20, 30], "colour": "a4", "width": 3}],
     marks=[{"x": 17.5, "to": 105, "label": "rest"}],
     checks=[{"type": "value", "expr": "100*exp(-0.08*x)", "x": 10, "between": [44, 46], "name": "MG after 10"}])

B.mk("u07-09", "med-weakness-sites", "blocks", "Where the weakness comes from",
     "Creatine kinase is high when muscle itself is damaged, and normal in myasthenia.",
     "Three boxes. Neuromuscular junction, myasthenia gravis: acetylcholine receptor antibodies, fatigable ptosis and double vision, normal CK, check for thymoma. Muscle, Duchenne muscular dystrophy: X-linked, no dystrophin, calf enlargement, very high CK. Muscle, inflammatory myositis: proximal weakness, raised CK; dermatomyositis adds a rash and cancer link.",
     ["Myasthenia: junction; fatigable; thymoma.", "Duchenne: X-linked; very high CK.", "Myositis: proximal; raised CK."],
     terms=["acetylcholine receptor", "thymoma", "Duchenne muscular dystrophy", "dystrophin", "creatine kinase", "Inflammatory myositis", "dermatomyositis"],
     cols=3, rows=1, cover=True, rowH=160,
     blocks=[{"label": "Myasthenia gravis", "note": "junction: ACh receptor antibodies; fatigable ptosis; thymoma", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Duchenne", "note": "X-linked, no dystrophin; calves; CK very high", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Myositis", "note": "proximal weakness, CK raised; dermatomyositis rash", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u07-09", "med-mg-crisis", "radial", "Triggers of myasthenic crisis",
     "Check before prescribing: some antibiotics and magnesium worsen neuromuscular transmission.",
     "Myasthenic crisis, weakness of breathing or swallowing, in the centre, with arrows in from four triggers: infection; surgery; aminoglycoside antibiotics; magnesium.",
     ["Infection.", "Surgery.", "Aminoglycosides.", "Magnesium."],
     terms=["Myasthenic crisis", "infection", "surgery", "aminoglycosides", "magnesium"],
     count=5, centre={"label": "Myasthenic crisis", "note": "breathing, swallowing fail"},
     arms=spread([{"label": "Infection"}, {"label": "Surgery"}, {"label": "Aminoglycosides"}, {"label": "Magnesium"}], 45))

# u07-10 Meningitis
B.mk("u07-10", "med-meningitis-signs", "blocks", "Recognising meningitis and meningococcal disease",
     "Septicaemia can kill before meningeal signs appear: look for the rash, cold peripheries and shock.",
     "Three boxes. Meningitis: fever, headache, neck stiffness, photophobia, vomiting, drowsiness. Meningococcal septicaemia: non-blanching rash, cold hands and feet, limb pain, shock. Infants: irritability, poor feeding, bulging fontanelle.",
     ["Meningitis: neck stiffness, photophobia.", "Septicaemia: non-blanching rash, shock.", "Infants: bulging fontanelle, poor feeding."],
     terms=["neck stiffness", "photophobia", "Meningococcal septicaemia", "non-blanching rash", "bulging fontanelle"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Meningitis", "note": "fever, headache, neck stiffness, photophobia", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Septicaemia", "note": "non-blanching rash, cold hands, shock", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Infants", "note": "irritable, poor feeding, bulging fontanelle", "col": 2, "row": 0, "colour": "a3"}])

B.mk("u07-10", "med-meningitis-actions", "process", "Suspected bacterial meningitis (NICE NG240)",
     "Antibiotics are not delayed for a lumbar puncture or for transfer.",
     "A chain: recognise; urgent transfer to hospital; in the community, parenteral antibiotics if meningococcal disease is suspected and transfer would be delayed; in hospital, blood cultures and lumbar puncture when safe; antibiotics; for suspected herpes simplex encephalitis, intravenous antiviral promptly.",
     ["Recognise.", "Urgent transfer.", "Parenteral antibiotics if transfer delayed.", "Blood cultures, LP when safe."],
     terms=["urgent transfer to hospital", "parenteral antibiotics", "blood cultures", "lumbar puncture", "Herpes simplex encephalitis"],
     kind="chain",
     steps=[{"label": "Recognise"}, {"label": "Transfer urgently"}, {"label": "Antibiotics", "note": "don't wait if delayed"},
            {"label": "Cultures, LP", "note": "when safe"}],
     end="Encephalitis: start IV antiviral promptly")

B.mk("u07-10", "med-men-vaccines", "blocks", "Vaccines that prevent bacterial meningitis",
     "Freshers are offered MenACWY because close living raises carriage and spread.",
     "Four boxes: Hib; pneumococcal; MenB; MenACWY, offered to students starting university.",
     ["Hib.", "Pneumococcal.", "MenB.", "MenACWY for students."],
     terms=["Hib", "pneumococcus", "meningococcal groups B and ACWY", "MenACWY"],
     cols=4, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Hib", "col": 0, "row": 0, "colour": "a1"}, {"label": "Pneumococcal", "col": 1, "row": 0, "colour": "a3"},
             {"label": "MenB", "col": 2, "row": 0, "colour": "a4"}, {"label": "MenACWY", "note": "students starting university", "col": 3, "row": 0, "colour": "a5"}])

# u07-11 Cord compression and cauda equina
B.mk("u07-11", "med-cord-cauda", "blocks", "Cord compression or cauda equina?",
     "Both are emergencies needing MRI; the clue is cancer history and level versus saddle and bladder symptoms.",
     "Two columns. Metastatic spinal cord compression: known cancer (breast, lung, prostate); new spinal pain, often thoracic, worse at night or on coughing; then limb weakness, sensory change, bladder problems. Cauda equina syndrome: nerve roots below the cord, often a large disc prolapse; bilateral sciatica, saddle anaesthesia, bladder, bowel and sexual dysfunction.",
     ["Cord compression: cancer, spinal pain, then weakness.", "Cauda equina: disc prolapse, saddle anaesthesia, bladder."],
     terms=["breast, lung and prostate", "new spinal pain", "cauda equina", "disc prolapse", "Bilateral sciatica", "Saddle anaesthesia", "Bladder dysfunction"],
     cols=2, rows=3, cover=True, rowH=80, narrowGrid=True, narrowRowH=100,
     blocks=[{"label": "Metastatic cord compression", "col": 0, "row": 0, "colour": "a4"}, {"label": "Cauda equina syndrome", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Breast, lung, prostate cancer", "col": 0, "row": 1, "colour": "a4"}, {"label": "Large disc prolapse", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Spinal pain → weakness, sensory, bladder", "col": 0, "row": 2, "colour": "a4"}, {"label": "Bilateral sciatica, saddle numbness, bladder", "col": 1, "row": 2, "colour": "a1"}])

B.mk("u07-11", "med-spine-urgency", "process", "Acting on spinal red flags",
     "Outcome depends on function at treatment: act before walking or bladder control is lost.",
     "A chain: red flag symptoms; emergency MRI; specialist surgical or oncological assessment; treatment before loss of walking or bladder control. Alongside: safety-net every patient with back pain.",
     ["Red flags.", "Emergency MRI.", "Specialist assessment.", "Treat before function is lost."],
     terms=["emergency MRI", "safety-netting", "loss of walking or bladder control"],
     kind="chain",
     steps=[{"label": "Red flags"}, {"label": "Emergency MRI"}, {"label": "Surgeon or oncologist"}, {"label": "Treat early", "note": "before walking, bladder lost"}],
     end="Safety-net every back pain patient")

# u07-12 ICP and head injury
B.mk("u07-12", "med-gcs-worked", "blocks", "Scoring a GCS",
     "Example: opens eyes to voice (3), confused (4), localises pain (5) gives GCS 12, written E3 V4 M5.",
     "Three columns. Eye opening scored 1–4, spontaneous 4. Verbal 1–5, orientated 5. Motor 1–6, obeys commands 6. Example row: E3 + V4 + M5 = 12. Below: total 3 to 15; 8 or less, protect the airway.",
     ["Eyes 1–4, verbal 1–5, motor 1–6.", "Worked example E3 V4 M5 = 12.", "8 or less: protect the airway."],
     terms=["Eye opening", "Verbal response", "Motor response", "3 to 15", "8 or less"],
     cols=3, rows=3, cover=True, rowH=76, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Eyes 1–4", "note": "spontaneous = 4", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Verbal 1–5", "note": "orientated = 5", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Motor 1–6", "note": "obeys = 6", "col": 2, "row": 0, "colour": "a4"},
             {"label": "E3 to voice", "col": 0, "row": 1, "colour": "a1"}, {"label": "V4 confused", "col": 1, "row": 1, "colour": "a3"},
             {"label": "M5 localises", "col": 2, "row": 1, "colour": "a4"},
             {"label": "Total 12 of 15; at 8 or less, protect the airway", "col": 0, "row": 2, "cs": 3, "colour": "muted"}])

B.mk("u07-12", "med-cushing-triad", "radial", "Cushing's triad: a late sign of raised ICP",
     "By the time the triad appears, the brain may be about to herniate.",
     "Raised intracranial pressure in the centre with three outward arms: hypertension, bradycardia and irregular breathing. Earlier signs: headache, vomiting, falling consciousness, a dilating pupil.",
     ["Hypertension.", "Bradycardia.", "Irregular breathing."],
     terms=["Cushing's triad", "hypertension, bradycardia and irregular breathing", "brain herniation"],
     count=4, inward=False, centre={"label": "Raised ICP", "note": "late: impending herniation"},
     arms=spread([{"label": "Hypertension"}, {"label": "Bradycardia"}, {"label": "Irregular breathing"}]))

B.mk("u07-12", "med-ct-head", "blocks", "CT head within 1 hour after injury (NICE NG232)",
     "Anticoagulated patients need CT within 8 hours even without these features.",
     "Six boxes, any one of which means CT of the head within 1 hour in adults: GCS below 13 on initial assessment; GCS below 15 two hours after injury; suspected skull fracture; post-traumatic seizure; focal neurological deficit; more than one episode of vomiting.",
     ["GCS under 13, or under 15 at 2 hours.", "Skull fracture.", "Seizure.", "Focal deficit.", "Repeated vomiting."],
     terms=["within 1 hour", "GCS below 13", "skull fracture", "post-traumatic seizure", "focal neurological deficit", "more than one episode of vomiting", "anticoagulants"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "GCS <13", "note": "on first assessment", "col": 0, "row": 0, "colour": "bad"},
             {"label": "GCS <15", "note": "2 hours after injury", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Suspected skull fracture", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Post-traumatic seizure", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Focal deficit", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Vomiting more than once", "col": 2, "row": 1, "colour": "a4"}])

# u07-13 Psychiatric assessment
B.mk("u07-13", "med-psych-history", "blocks", "The psychiatric history",
     "Personal and social history explain why this person is unwell now.",
     "Eight boxes in order: presenting complaint; past psychiatric history including self-harm; medical history, medicines, alcohol and drugs; family history; personal history; social circumstances; forensic history; premorbid personality.",
     ["Presenting complaint, past psychiatric.", "Medical, drugs, alcohol.", "Family and personal history.", "Social, forensic, premorbid personality."],
     terms=["Presenting complaint", "Past psychiatric history", "Family history", "Personal history", "Social circumstances", "Forensic history", "premorbid personality"],
     cols=4, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Presenting complaint", "col": 0, "row": 0, "colour": "a1"}, {"label": "Past psychiatric", "note": "admissions, self-harm", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Medical, drugs, alcohol", "col": 2, "row": 0, "colour": "a3"}, {"label": "Family history", "col": 3, "row": 0, "colour": "a3"},
             {"label": "Personal history", "note": "childhood to work", "col": 0, "row": 1, "colour": "a4"}, {"label": "Social", "note": "housing, money, support", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Forensic", "col": 2, "row": 1, "colour": "a5"}, {"label": "Premorbid personality", "col": 3, "row": 1, "colour": "a5"}])

B.mk("u07-13", "med-risk-directions", "radial", "Three directions of risk",
     "Risk is assessed through needs and a safety plan, not a score.",
     "A person in the centre with three arms: risk to self (self-harm, suicide, self-neglect); risk to others; risk from others (vulnerability, exploitation).",
     ["To self.", "To others.", "From others."],
     terms=["risk to **self**", "risk to **others**", "risk **from others**", "safety planning"],
     count=4, inward=False, centre={"label": "Risk", "note": "needs-based"},
     arms=spread([{"label": "To self", "note": "self-harm, suicide, neglect"}, {"label": "To others"}, {"label": "From others", "note": "vulnerability, exploitation"}]))

# u07-14 Depression
B.mk("u07-14", "med-depression-severity", "blocks", "Matching treatment to severity (NICE NG222)",
     "For less severe depression, medication is not routinely first choice unless the person prefers it.",
     "Three columns. Less severe: guided self-help, group CBT, behavioural activation, group exercise, mindfulness, counselling. More severe: individual CBT or behavioural activation, antidepressant, or both. Severe, psychotic or high risk: urgent specialist referral; ECT may be considered.",
     ["Less severe: low-intensity therapies.", "More severe: individual therapy and/or antidepressant.", "Severe or psychotic: urgent specialist, consider ECT."],
     terms=["Less severe", "More severe", "behavioural activation", "antidepressant", "electroconvulsive therapy"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Less severe", "note": "guided self-help, group CBT, exercise", "col": 0, "row": 0, "colour": "good"},
             {"label": "More severe", "note": "individual CBT, antidepressant, or both", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Severe, psychotic, high risk", "note": "urgent specialist; ECT may be considered", "col": 2, "row": 0, "colour": "bad"}])

B.mk("u07-14", "med-antidepressant-safety", "radial", "Starting and stopping antidepressants safely",
     "Under 25s are reviewed early because suicidal thoughts may increase when treatment starts.",
     "An SSRI in the centre with three arms: under 25s, early review for suicidal thoughts; serotonin syndrome with other serotonergic drugs (agitation, tremor, fever, clonus); discontinuation symptoms, so taper gradually.",
     ["Under 25s: early review.", "Serotonin syndrome.", "Taper to avoid discontinuation symptoms."],
     terms=["under 25", "Serotonin syndrome", "clonus", "Discontinuation symptoms"],
     count=4, inward=False, centre={"label": "SSRI", "note": "usual first-line"},
     arms=spread([{"label": "Under 25s", "note": "review early"}, {"label": "Serotonin syndrome", "note": "agitation, fever, clonus"},
                  {"label": "Stopping", "note": "taper; discontinuation"}]))

# u07-15 Bipolar
B.mk("u07-15", "med-mood-course", "graph", "Bipolar I and bipolar II",
     "Illustrative. Both have depressive episodes, which are usually longer and more frequent than the highs.",
     "A graph of mood over time with bands. Above the normal range are hypomania and, higher still, mania; below is depression. The bipolar I line rises into mania and falls into depression. The bipolar II line rises only into hypomania and falls into depression.",
     ["Bipolar I: at least one manic episode.", "Bipolar II: hypomania and depression, no full mania."],
     terms=["Bipolar I", "Bipolar II", "Mania", "Hypomania", "Depressive episodes"],
     labelHalo=True, range={"x": [0, 12], "y": [-4, 4]}, ticks=[[2, 4, 6, 8, 10, 12], [-3, 0, 2, 3]], grid=[2, 1], height=[300, 280], xLabelBelow=True,
     axisLabels=["time (illustrative)", "mood"],
     curves=[{"expr": "3.4*sin(x*0.9)-0.5", "domain": [0, 12], "colour": "a4", "width": 3, "label": "bipolar I", "labelAt": [1.7, 3.6]},
             {"expr": "2.3*sin(x*0.9+1.5)-0.9", "domain": [0, 12], "colour": "a1", "width": 2.4, "dash": True, "label": "bipolar II", "labelAt": [3.6, -3.7]}],
     marks=[{"y": 2.5, "to": 12}, {"y": 1.3, "to": 12}, {"y": -1.3, "to": 12}],
     points=[{"x": 12, "y": 2.5, "label": "mania", "anchor": "end", "dy": -8, "colour": "muted"}, {"x": 12, "y": 1.3, "label": "hypomania", "anchor": "end", "dy": -8, "colour": "muted"}, {"x": 12, "y": -1.3, "label": "depression", "anchor": "end", "dy": 16, "colour": "muted"}],
     checks=[{"type": "value", "expr": "3.4*sin(x*0.9)-0.5", "x": 1.745, "between": [2.8, 3.0], "name": "BPI peak"}])

B.mk("u07-15", "med-bipolar-safety", "blocks", "Bipolar treatment safety",
     "Antidepressants alone can tip a person into mania.",
     "Three boxes. Lithium: narrow therapeutic range; monitor levels, kidney and thyroid; toxicity causes coarse tremor, vomiting, diarrhoea, confusion and ataxia; NSAIDs and dehydration raise levels. Valproate: not for women of childbearing potential unless strict conditions are met. Antidepressants: not alone.",
     ["Lithium: monitor levels, kidneys, thyroid; watch toxicity.", "Valproate: strict pregnancy rules.", "No antidepressant alone."],
     terms=["Lithium", "narrow therapeutic range", "coarse tremor", "NSAIDs", "Valproate", "childbearing potential", "Antidepressants should not be used alone"],
     cols=3, rows=1, cover=True, rowH=160,
     blocks=[{"label": "Lithium", "note": "levels, kidney, thyroid; toxicity: coarse tremor, vomiting, confusion", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Valproate", "note": "not in women who could become pregnant unless strict conditions met", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Antidepressant alone", "note": "may trigger mania", "col": 2, "row": 0, "colour": "muted"}])

# u07-16 Anxiety and OCD
B.mk("u07-16", "med-anxiety-treatments", "blocks", "First-line treatment by disorder",
     "Benzodiazepines are avoided except short-term in a crisis because of dependence.",
     "Three rows. GAD and panic (NICE CG113): stepped care, CBT, SSRI if needed. PTSD (NICE NG116): trauma-focused CBT or EMDR. OCD (NICE CG31): CBT with exposure and response prevention, plus SSRI if more severe.",
     ["GAD, panic: stepped care, CBT, SSRI.", "PTSD: trauma-focused CBT or EMDR.", "OCD: ERP, SSRI if severe."],
     terms=["GAD and panic", "stepped care", "PTSD", "EMDR", "OCD", "exposure and response prevention", "Benzodiazepines"],
     cols=2, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "GAD, panic", "col": 0, "row": 0, "colour": "a1"}, {"label": "Stepped care: CBT, then SSRI", "col": 1, "row": 0, "colour": "a1"},
             {"label": "PTSD", "col": 0, "row": 1, "colour": "a3"}, {"label": "Trauma-focused CBT or EMDR", "col": 1, "row": 1, "colour": "a3"},
             {"label": "OCD", "col": 0, "row": 2, "colour": "a4"}, {"label": "CBT with ERP; SSRI if severe", "col": 1, "row": 2, "colour": "a4"}])

# u07-17 Schizophrenia
B.mk("u07-17", "med-psychosis-pathway", "process", "Treating schizophrenia",
     "Clozapine is the only antipsychotic with good evidence in treatment-resistant illness, but needs blood monitoring.",
     "A chain: Early Intervention in Psychosis service; antipsychotic chosen with the person; CBT for psychosis and family intervention; if two antipsychotics have not worked, clozapine. Throughout: metabolic and movement monitoring.",
     ["Early Intervention in Psychosis.", "Shared choice of antipsychotic.", "CBTp and family intervention.", "Clozapine after two failed."],
     terms=["Early Intervention in Psychosis", "Antipsychotic medication", "CBT for psychosis", "family intervention", "Clozapine", "treatment-resistant schizophrenia"],
     kind="chain",
     steps=[{"label": "Early Intervention"}, {"label": "Antipsychotic", "note": "chosen together"}, {"label": "CBTp, family work"},
            {"label": "Clozapine", "note": "after 2 failed"}],
     end="Monitor weight, glucose, lipids, movement")

B.mk("u07-17", "med-symptom-domains", "blocks", "Three symptom domains of schizophrenia",
     "Negative and cognitive symptoms often disable more than hallucinations, and respond less to medication.",
     "Three boxes. Positive: hallucinations, delusions, disorganised thinking. Negative: reduced motivation, emotional flatness, withdrawal, poverty of speech. Cognitive: attention and memory problems.",
     ["Positive.", "Negative.", "Cognitive."],
     terms=["Positive", "Negative", "Cognitive", "hallucinations", "delusions", "emotional flatness"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Positive", "note": "hallucinations, delusions, disorganised thinking", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Negative", "note": "low motivation, flat affect, withdrawal", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Cognitive", "note": "attention, memory", "col": 2, "row": 0, "colour": "a3"}])

# u07-18 Self-harm
B.mk("u07-18", "med-risk-tools", "blocks", "Why NICE says no to suicide risk scales",
     "A 'low risk' score has falsely reassured clinicians; needs-based assessment does not.",
     "Two columns. Do not: use risk tools or scales to predict suicide or repeat self-harm, or to decide who gets care. Do: a psychosocial assessment of needs, circumstances and risks, with respect and compassion, and a safety plan.",
     ["Don't: predict or ration with scales.", "Do: psychosocial assessment and safety planning."],
     terms=["psychosocial assessment", "risk assessment tools or scales", "respect and compassion", "falsely reassure"],
     cols=2, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Don't", "note": "use scales to predict suicide or decide who gets care", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Do", "note": "psychosocial assessment of needs; compassion; safety plan", "col": 1, "row": 0, "colour": "good"}])

B.mk("u07-18", "med-paracetamol-od", "process", "Why paracetamol overdose needs hospital",
     "Looking well early proves nothing: liver damage shows days later.",
     "A chain: overdose taken; few early symptoms; timed blood levels in hospital; treatment according to national guidance; without it, risk of liver failure.",
     ["Few early symptoms.", "Timed blood levels.", "Treat per national guidance.", "Otherwise liver failure risk."],
     terms=["Paracetamol", "few early symptoms", "liver failure", "timed blood levels"],
     kind="chain",
     steps=[{"label": "Overdose"}, {"label": "Looks well", "note": "few early symptoms"}, {"label": "Timed levels"}, {"label": "Treat", "note": "national guidance"}],
     end="Untreated: liver failure days later")

# u07-19 Eating disorders
B.mk("u07-19", "med-ed-therapy", "blocks", "Psychological treatment for eating disorders (NICE NG69)",
     "Severe cases also need medical monitoring and safe refeeding.",
     "Three rows. Anorexia, adults: CBT-ED, MANTRA or SSCM. Anorexia, children and young people: family therapy. Bulimia and binge eating: guided self-help or CBT-ED.",
     ["Adult anorexia: CBT-ED, MANTRA, SSCM.", "Young people: family therapy.", "Bulimia, binge eating: guided self-help, CBT-ED."],
     terms=["CBT-ED", "MANTRA", "SSCM", "family therapy", "guided self-help"],
     cols=2, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "Anorexia, adults", "col": 0, "row": 0, "colour": "a1"}, {"label": "CBT-ED, MANTRA or SSCM", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Children, young people", "col": 0, "row": 1, "colour": "a3"}, {"label": "Family therapy", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Bulimia, binge eating", "col": 0, "row": 2, "colour": "a4"}, {"label": "Guided self-help or CBT-ED", "col": 1, "row": 2, "colour": "a4"}])

B.mk("u07-19", "med-meed-flags", "radial", "Medical red flags in eating disorders (MEED)",
     "Any of these can mean admission; a normal ECG or bloods do not exclude danger.",
     "Medical risk in the centre with five arms: very low BMI; rapid weight loss; low heart rate; low blood pressure; low temperature; electrolyte abnormalities.",
     ["Very low BMI, rapid weight loss.", "Low heart rate, blood pressure, temperature.", "Electrolyte problems."],
     terms=["MEED", "very low BMI", "rapid weight loss", "low heart rate", "low blood pressure", "low temperature"],
     count=7, centre={"label": "Medical risk", "note": "MEED red flags"},
     arms=spread([{"label": "Very low BMI"}, {"label": "Rapid weight loss"}, {"label": "Low heart rate"},
                  {"label": "Low blood pressure"}, {"label": "Low temperature"}, {"label": "Electrolytes"}]))

# u07-20 Alcohol and substances
B.mk("u07-20", "med-withdrawal-timeline", "process", "The timeline of alcohol withdrawal",
     "Medically assisted withdrawal is needed when seizures or delirium tremens are a risk.",
     "A chain: 6–12 hours after the last drink, tremor, sweating, anxiety, nausea; seizures may occur; 48–72 hours, delirium tremens with confusion, hallucinations and autonomic instability, which can be fatal.",
     ["6–12 hours: tremor, sweating, anxiety.", "Seizures possible.", "48–72 hours: delirium tremens."],
     terms=["6 to 12 hours", "tremor", "Seizures", "delirium tremens", "48 to 72 hours"],
     kind="chain",
     steps=[{"label": "Last drink"}, {"label": "6–12 h", "note": "tremor, sweats, anxiety"}, {"label": "Seizures", "note": "may occur"},
            {"label": "48–72 h", "note": "delirium tremens"}],
     end="Can be fatal: medically assisted withdrawal")

B.mk("u07-20", "med-wernicke", "process", "Wernicke's to Korsakoff's",
     "Give thiamine before glucose where possible; don't wait for all three features.",
     "A chain: thiamine deficiency; Wernicke's encephalopathy with confusion, ataxia and eye movement abnormalities, often not all three; emergency parenteral thiamine; untreated, Korsakoff syndrome with permanent memory loss.",
     ["Thiamine deficiency.", "Confusion, ataxia, eye signs.", "Parenteral thiamine now.", "Untreated: Korsakoff's."],
     terms=["Thiamine deficiency", "Wernicke's encephalopathy", "ataxia", "parenteral thiamine", "Korsakoff syndrome"],
     kind="chain",
     steps=[{"label": "Thiamine deficiency"}, {"label": "Wernicke's", "note": "confusion, ataxia, eye signs"},
            {"label": "IV/IM thiamine", "note": "before glucose"}, {"label": "Korsakoff's", "note": "if untreated"}])

B.mk("u07-20", "med-opioid-care", "radial", "Treating opioid dependence",
     "Substitution therapy cuts overdose deaths and infection, not just illicit use.",
     "Opioid dependence in the centre with four arms: opioid substitution therapy with methadone or buprenorphine; psychosocial support; naloxone supply; testing for blood-borne viruses.",
     ["Methadone or buprenorphine.", "Psychosocial support.", "Naloxone.", "Blood-borne virus testing."],
     terms=["opioid substitution therapy", "methadone or buprenorphine", "naloxone", "blood-borne viruses"],
     count=5, centre={"label": "Opioid dependence"},
     arms=spread([{"label": "Methadone, buprenorphine"}, {"label": "Psychosocial support"}, {"label": "Naloxone"}, {"label": "BBV testing"}], 45))

# u07-21 Personality disorders
B.mk("u07-21", "med-pd-compare", "blocks", "Borderline and antisocial personality disorder",
     "Medication is not recommended for borderline personality disorder itself.",
     "Two columns. Borderline: unstable relationships and self-image, fear of abandonment, impulsivity, self-harm, mood shifts, emptiness; treat with DBT or mentalisation-based therapy. Antisocial: disregard for others' rights, deceit, aggression, no remorse, childhood conduct disorder; group cognitive and behavioural interventions.",
     ["Borderline: instability, self-harm; DBT.", "Antisocial: disregard, aggression; group CBT-type work."],
     terms=["Borderline personality disorder", "fear of abandonment", "Antisocial personality disorder", "conduct disorder", "dialectical behaviour therapy", "mentalisation-based therapy"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=130,
     blocks=[{"label": "Borderline", "note": "unstable relationships, abandonment fear, self-harm, emptiness", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Antisocial", "note": "disregard for others, deceit, no remorse; conduct disorder", "col": 1, "row": 0, "colour": "a4"},
             {"label": "DBT, mentalisation-based therapy", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Group cognitive-behavioural work", "col": 1, "row": 1, "colour": "a4"}])

B.mk("u07-21", "med-icd11-pd", "process", "How ICD-11 classifies personality disorder",
     "ICD-11 replaced named types with a severity rating plus optional descriptors.",
     "A chain: decide whether personality disorder is present; rate severity as mild, moderate or severe; add optional trait domains; add a borderline pattern specifier if it applies.",
     ["Present?", "Severity: mild, moderate, severe.", "Optional trait domains.", "Borderline pattern specifier."],
     terms=["ICD-11", "severity", "trait domains", "borderline pat"],
     kind="chain",
     steps=[{"label": "Personality disorder?"}, {"label": "Severity", "note": "mild, moderate, severe"}, {"label": "Trait domains", "note": "optional"},
            {"label": "Borderline pattern", "note": "if present"}])

# u07-22 Delirium
B.mk("u07-22", "med-delirium-types", "blocks", "Three types of delirium",
     "Hypoactive delirium is the commonest to be missed: the quiet, sleepy patient.",
     "Three boxes: hyperactive, agitation, restlessness, hallucinations; hypoactive, withdrawn, sleepy, quiet, often missed; mixed, features of both. Above: core features are inattention, altered awareness, disorganised thinking and fluctuation.",
     ["Core: inattention, fluctuation.", "Hyperactive.", "Hypoactive: often missed.", "Mixed."],
     terms=["inattention", "fluctuation", "Hyperactive", "Hypoactive", "Mixed"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Acute inattention, altered awareness, disorganised thinking, fluctuating", "col": 0, "row": 0, "cs": 3, "colour": "muted"},
             {"label": "Hyperactive", "note": "agitated, restless", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Hypoactive", "note": "sleepy, quiet; often missed", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Mixed", "note": "both", "col": 2, "row": 1, "colour": "a3"}])

B.mk("u07-22", "med-delirium-causes", "radial", "Causes of delirium",
     "Usually several at once: look for all of them.",
     "Delirium in the centre with arrows in from eight causes: infection; medicines (opioids, anticholinergics, sedatives); dehydration and electrolytes; pain; constipation and urinary retention; hypoxia; alcohol withdrawal; surgery and unfamiliar surroundings.",
     ["Infection, medicines.", "Dehydration, electrolytes.", "Pain, constipation, retention.", "Hypoxia, alcohol withdrawal, surgery."],
     terms=["infection", "anticholinergics", "dehydration", "constipation", "urinary retention", "hypoxia", "alcohol withdrawal"],
     count=9, centre={"label": "Delirium", "note": "often several causes"},
     arms=spread([{"label": "Infection"}, {"label": "Medicines"}, {"label": "Dehydration, Na⁺"}, {"label": "Pain"},
                  {"label": "Constipation, retention"}, {"label": "Hypoxia"}, {"label": "Alcohol withdrawal"}, {"label": "Surgery, new place"}]))

# u07-23 CAMHS
B.mk("u07-23", "med-young-consent", "blocks", "Consent by age (England and Wales)",
     "Confidentiality is respected, but must be broken where there is serious risk.",
     "Two boxes. Ages 16 and 17: presumed to have capacity to consent. Under 16: may consent if Gillick competent, understanding fully what is proposed (Gillick v West Norfolk and Wisbech AHA, 1985).",
     ["16–17: capacity presumed.", "Under 16: Gillick competence."],
     terms=["16 and 17", "presumed to have capacity", "Gillick competent", "Gillick v West Norfolk"],
     cols=2, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Under 16", "note": "consent if Gillick competent", "col": 0, "row": 0, "colour": "a3"},
             {"label": "16 and 17", "note": "capacity presumed", "col": 1, "row": 0, "colour": "a1"}])

B.mk("u07-23", "med-child-mh", "blocks", "Mental health in children and young people",
     "About 1 in 5 aged 8 to 16 in England had a probable disorder in 2023.",
     "Three boxes: neurodevelopmental, ADHD and autism, needing specialist assessment; emotional, anxiety, depression, self-harm, eating disorders; behavioural, conduct and oppositional defiant disorder, with parenting programmes first-line.",
     ["Neurodevelopmental: ADHD, autism.", "Emotional: anxiety, depression, self-harm.", "Behavioural: parenting programmes first."],
     terms=["ADHD", "Autism", "Conduct disorder", "oppositional defiant disorder", "parenting programmes", "1 in 5"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Neurodevelopmental", "note": "ADHD, autism", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Emotional", "note": "anxiety, depression, self-harm, eating", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Behavioural", "note": "conduct, ODD: parenting programmes", "col": 2, "row": 0, "colour": "a4"}])

# u07-24 Mental health law
B.mk("u07-24", "med-mha-durations", "blocks", "Mental Health Act sections, by length",
     "Section 2 is for assessment, section 3 for treatment; holding powers buy time for a full assessment.",
     "Rows from shortest to longest: section 5(4), nurse's holding power, 6 hours; section 136, police to a place of safety, normally 24 hours; section 4, emergency admission, 72 hours; section 5(2), doctor's holding power, 72 hours; section 2, assessment, 28 days; section 3, treatment, 6 months renewable.",
     ["5(4): 6 hours.", "136: 24 hours.", "4 and 5(2): 72 hours.", "2: 28 days.", "3: 6 months."],
     terms=["Section 2", "Section 3", "Section 4", "Section 5(2)", "Section 5(4)", "Section 136", "28 days", "6 months"],
     cols=2, rows=6, cover=True, rowH=50, narrowGrid=True, narrowRowH=60,
     blocks=[{"label": "s5(4) nurse hold", "col": 0, "row": 0, "colour": "a1"}, {"label": "6 hours", "col": 1, "row": 0, "colour": "a1"},
             {"label": "s136 police", "col": 0, "row": 1, "colour": "a1"}, {"label": "24 hours", "col": 1, "row": 1, "colour": "a1"},
             {"label": "s4 emergency", "col": 0, "row": 2, "colour": "a3"}, {"label": "72 hours", "col": 1, "row": 2, "colour": "a3"},
             {"label": "s5(2) doctor hold", "col": 0, "row": 3, "colour": "a3"}, {"label": "72 hours", "col": 1, "row": 3, "colour": "a3"},
             {"label": "s2 assessment", "col": 0, "row": 4, "colour": "a4"}, {"label": "28 days", "col": 1, "row": 4, "colour": "a4"},
             {"label": "s3 treatment", "col": 0, "row": 5, "colour": "a5"}, {"label": "6 months, renewable", "col": 1, "row": 5, "colour": "a5"}])

B.mk("u07-24", "med-mha-safeguards", "radial", "Safeguards for detained patients",
     "Detention removes liberty, so the Act builds in checks.",
     "A detained patient in the centre with four arms: appeal to a Mental Health Tribunal; an independent mental health advocate; rights of the nearest relative; second opinions for certain treatments.",
     ["Tribunal appeal.", "Advocate.", "Nearest relative.", "Second opinions."],
     terms=["Mental Health Tribunal", "independent mental health advocate", "nearest relative", "Second opinions"],
     count=5, inward=False, centre={"label": "Detained patient"},
     arms=spread([{"label": "Tribunal appeal"}, {"label": "IMHA advocate"}, {"label": "Nearest relative"}, {"label": "Second opinion"}], 45))

R = [("u07-01", "nurs-neuro-red-flags", "Neurological red flags"),
     ("u07-02", "nurs-fast", "FAST: recognising a stroke"),
     ("u07-02", "nurs-af-stroke", "How atrial fibrillation causes stroke"),
     ("u07-03", "nurs-seizure-types", "Focal and generalised seizures"),
     ("u07-03", "nurs-status-epilepticus", "Treating status epilepticus"),
     ("u07-03", "nurs-antiepileptic-safety", "Antiepileptic safety"),
     ("u07-04", "bio-motor-neurone-al", "A myelinated motor neurone"),
     ("u07-05", "nurs-parkinsons-mechanism", "Why Parkinson's affects movement"),
     ("u07-05", "nurs-parkinsons-symptoms", "Motor and non-motor symptoms of Parkinson's"),
     ("u07-05", "nurs-parkinsons-medicines", "Parkinson's medicines in hospital"),
     ("u07-06", "nurs-dementia-types", "Types of dementia"),
     ("u07-06", "nurs-three-ds", "Dementia, delirium or depression?"),
     ("u07-07", "med-umn-lmn", "Upper and lower motor neurone signs"),
     ("u07-09", "bio-nmj-al", "A neuromuscular junction"),
     ("u07-10", "nurs-sepsis-six", "The Sepsis Six"),
     ("u07-12", "nurs-glasgow-coma-scale", "The Glasgow Coma Scale"),
     ("u07-13", "nurs-mse", "The mental state examination"),
     ("u07-14", "nurs-depression-symptoms", "Recognising depression"),
     ("u07-14", "nurs-stepped-care", "Stepped care for depression"),
     ("u07-15", "nurs-lithium-safety", "Lithium: a narrow therapeutic range"),
     ("u07-16", "nurs-anxiety-types", "Types of anxiety disorder"),
     ("u07-16", "nurs-ocd-cycle", "How OCD keeps itself going"),
     ("u07-16", "nurs-ptsd-clusters", "PTSD: four symptom clusters"),
     ("u07-17", "nurs-psychosis-symptoms", "Symptoms of psychosis"),
     ("u07-17", "nurs-antipsychotic-effects", "Antipsychotic side effects"),
     ("u07-17", "nurs-clozapine-safety", "Clozapine safety"),
     ("u07-18", "nurs-safety-plan", "A safety plan"),
     ("u07-18", "nurs-suicide-explore", "Exploring suicidal thoughts"),
     ("u07-19", "nurs-eating-disorder-types", "Types of eating disorder"),
     ("u07-19", "med-refeeding", "Refeeding syndrome"),
     ("u07-20", "nurs-alcohol-withdrawal", "Alcohol withdrawal"),
     ("u07-20", "nurs-alcohol-units", "Working out alcohol units"),
     ("u07-21", "nurs-pd-care", "Principles of care in personality disorder"),
     ("u07-22", "nurs-4at", "The 4AT delirium screen"),
     ("u07-22", "nurs-three-ds", "Dementia, delirium or depression?"),
     ("u07-23", "nurs-neurodev-conditions", "Neurodevelopmental conditions"),
     ("u07-23", "nurs-heeadsss", "HEEADSSS: a psychosocial assessment for young people"),
     ("u07-24", "nurs-mha-sections", "Main sections of the Mental Health Act 1983"),
     ("u07-24", "nurs-mca-principles", "The five principles of the Mental Capacity Act"),
     ("u07-24", "nurs-mca-or-mha", "Mental Capacity Act or Mental Health Act?")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
