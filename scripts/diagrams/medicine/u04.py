"""Medicine school 4, respiratory medicine."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u04")

B.mk("u04-01", "med-vq-spectrum", "blocks", "Ventilation–perfusion matching",
     "Gas exchange works best when ventilation and perfusion are matched. Hypoxic pulmonary vasoconstriction diverts blood away from poorly ventilated lung.",
     "Three boxes. Dead space: ventilated but not perfused, as in pulmonary embolism. Matched: ventilation and perfusion balanced. Shunt: perfused but not ventilated, as in pneumonia or collapse. Beneath: CO₂ diffuses about 20 times more readily than oxygen, so mismatch lowers PaO₂ before PaCO₂ rises.",
     ["Dead space: ventilated, not perfused (PE).", "Shunt: perfused, not ventilated (pneumonia, collapse).", "CO₂ diffuses about 20 times more readily than O₂."],
     terms=["Dead space", "shunt", "pulmonary embolism", "pneumonia", "Hypoxic pulmonary vasoconstriction", "20 times"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Dead space", "col": 0, "row": 0, "note": "air, no blood: PE", "colour": "a1"},
             {"label": "Matched V/Q", "col": 1, "row": 0, "note": "efficient exchange", "colour": "good"},
             {"label": "Shunt", "col": 2, "row": 0, "note": "blood, no air: pneumonia, collapse", "colour": "bad"},
             {"label": "CO₂ diffuses ~20× faster than O₂: mismatch lowers PaO₂ first", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

B.mk("u04-01", "med-curve-shifts", "blocks", "What shifts the oxygen dissociation curve",
     "A right shift unloads oxygen in active tissues: the Bohr effect.",
     "Two columns. Right shift, oxygen released more easily: raised CO₂, acidosis, raised temperature, raised 2,3-DPG. Left shift, oxygen held more tightly: the opposite, fetal haemoglobin, carbon monoxide.",
     ["Right shift: CO₂, H⁺, temperature, 2,3-DPG.", "Left shift: fetal haemoglobin, carbon monoxide."],
     terms=["Right shift", "Left shift", "2,3-DPG", "Bohr effect", "fetal haemoglobin", "carbon monoxide"],
     cols=2, rows=2, cover=True, rowH=100, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Right shift", "col": 0, "row": 0, "note": "unloads O₂ (Bohr effect)", "colour": "a4"},
             {"label": "Left shift", "col": 1, "row": 0, "note": "holds O₂", "colour": "a1"},
             {"label": "↑ CO₂ · ↑ H⁺ · ↑ temperature · ↑ 2,3-DPG", "col": 0, "row": 1, "colour": "a4"},
             {"label": "the opposite · fetal Hb · carbon monoxide", "col": 1, "row": 1, "colour": "a1"}])

B.mk("u04-02", "med-spirometry-curves", "graph", "Volume–time spirometry: three patterns",
     "Obstruction shows as a low FEV₁/FVC ratio. Restriction shows as a small FVC with a normal or high ratio.",
     "Three volume–time curves over 6 seconds. Normal: FEV₁ 4.0 L, FVC 5.0 L, ratio 0.8. Obstructive: FEV₁ 1.8 L, FVC about 4 L, ratio about 0.45, a slow rise. Restrictive: FEV₁ 2.4 L, FVC 2.8 L, ratio about 0.86, small but fast.",
     ["FEV₁: volume in the first second.", "FVC: total volume.", "Obstructive: ratio below 0.7.", "Restrictive: low FVC, normal or high ratio."],
     terms=["FEV_{1}", "FVC", "Obstructive", "Restrictive", "0.7"],
     labelHalo=True, range={"x": [0, 6.2], "y": [0, 5.6]}, ticks=[[1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5]], grid=[1, 1], height=[340, 320], xLabelBelow=True,
     axisLabels=["time (s)", "volume exhaled (L)"],
     curves=[{"expr": "5*(1-exp(-1.609*x))", "colour": "good", "width": 3.2, "label": "normal 4.0/5.0 = 0.8", "labelAt": [2.4, 5.25]},
             {"expr": "4*(1-exp(-0.598*x))", "colour": "a4", "width": 3.2, "label": "obstructive 1.8/4.0 = 0.45", "labelAt": [2.6, 3.0]},
             {"expr": "2.8*(1-exp(-1.946*x))", "colour": "a1", "width": 3.2, "label": "restrictive 2.4/2.8 = 0.86", "labelAt": [2.6, 2.1]}],
     marks=[{"x": 1, "to": 4.6}],
     checks=[{"type": "value", "expr": "5*(1-exp(-1.609*x))", "x": 1, "between": [3.98, 4.02], "name": "normal FEV1 4.0 L"},
             {"type": "value", "expr": "4*(1-exp(-0.598*x))", "x": 1, "between": [1.78, 1.82], "name": "obstructive FEV1 1.8 L"},
             {"type": "value", "expr": "2.8*(1-exp(-1.946*x))", "x": 1, "between": [2.38, 2.42], "name": "restrictive FEV1 2.4 L"}])

B.mk("u04-02", "med-lft-tests", "blocks", "Beyond spirometry",
     "Peak flow variability, reversibility and FeNO support asthma; TLCO shows how well gas crosses into the blood.",
     "Four boxes: peak expiratory flow, serial variability in asthma; bronchodilator reversibility, a significant FEV₁ rise supports asthma; FeNO, a marker of type 2 airway inflammation; gas transfer (TLCO), reduced in emphysema, ILD, pulmonary vascular disease and anaemia.",
     ["PEF variability.", "Bronchodilator reversibility.", "FeNO: type 2 inflammation.", "TLCO: reduced in emphysema, ILD, pulmonary vascular disease, anaemia."],
     terms=["Peak expiratory flow", "Bronchodilator reversibility", "FeNO", "Gas transfer", "emphysema", "anaemia"],
     cols=4, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Peak flow", "col": 0, "row": 0, "note": "serial variability: asthma", "colour": "a1"},
             {"label": "Reversibility", "col": 1, "row": 0, "note": "FEV₁ rise after bronchodilator", "colour": "a3"},
             {"label": "FeNO", "col": 2, "row": 0, "note": "type 2 airway inflammation", "colour": "a5"},
             {"label": "TLCO", "col": 3, "row": 0, "note": "low: emphysema, ILD, vascular, anaemia", "colour": "a4"}])

B.mk("u04-03", "med-oxygen-targets", "blocks", "Prescribing oxygen to a target",
     "Oxygen is a drug: prescribe it with a target range and adjust to blood gases.",
     "Three boxes. Most acutely ill patients: 94–98%. At risk of hypercapnic failure (COPD, obesity hypoventilation, neuromuscular disease): 88–92%, guided by blood gases. Critical illness (cardiac arrest, shock): high-concentration oxygen at once and senior help.",
     ["Most acutely ill: 94–98%.", "At risk of hypercapnia: 88–92%.", "Critical illness: high-concentration oxygen immediately."],
     terms=["target saturation range", "94–98%", "88–92%", "hypercapnic", "high-concentration oxygen"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "94–98%", "col": 0, "row": 0, "note": "most acutely ill patients", "colour": "a1"},
             {"label": "88–92%", "col": 1, "row": 0, "note": "at risk of hypercapnia: COPD, obesity, neuromuscular", "colour": "a4"},
             {"label": "High concentration now", "col": 2, "row": 0, "note": "arrest, shock: then senior help", "colour": "bad"}])

B.mk("u04-03", "med-niv", "blocks", "When to use NIV in COPD",
     "NIV is for respiratory acidosis that persists despite optimal initial treatment.",
     "A chain of boxes: acute hypercapnic respiratory failure in COPD; optimal initial treatment (controlled oxygen, nebulisers, steroids, antibiotics); still acidotic with pH below 7.35 and PaCO₂ above 6.5 kPa; start NIV (BiPAP).",
     ["Optimal initial treatment first.", "pH < 7.35 and PaCO₂ > 6.5 kPa despite it: NIV."],
     terms=["NIV", "BiPAP", "pH below 7.35", "6.5 kPa", "optimal initial treatment"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Optimal initial treatment", "col": 0, "row": 0, "note": "controlled O₂, nebulisers, steroids", "colour": "a1"},
             {"label": "Still pH < 7.35, PaCO₂ > 6.5", "col": 1, "row": 0, "note": "persisting respiratory acidosis", "colour": "bad"},
             {"label": "Start NIV (BiPAP)", "col": 2, "row": 0, "colour": "a5"}])

B.mk("u04-04", "med-asthma-steps", "process", "Asthma treatment in adults (2024 guideline)",
     "SABA alone isn't recommended: overuse without inhaled steroid is linked to asthma deaths.",
     "A chain: as-needed low-dose ICS–formoterol (anti-inflammatory reliever); MART with ICS–formoterol; higher-dose MART; add other agents; specialist referral for biologics. Beneath: check technique, adherence and triggers, and give a personalised action plan.",
     ["As-needed low-dose ICS–formoterol (AIR).", "MART.", "Higher-dose MART, add-ons.", "Specialist: biologics.", "SABA alone isn't recommended."],
     terms=["Anti-inflammatory reliever", "ICS–formoterol", "MART", "biologics", "SABA alone", "personalised action plan"],
     kind="chain", end="every step: technique, adherence, triggers, action plan · never SABA alone",
     steps=[{"label": "AIR", "note": "as-needed low-dose ICS–formoterol"}, {"label": "MART", "note": "ICS–formoterol"}, {"label": "Higher-dose MART"},
            {"label": "Add-ons"}, {"label": "Specialist", "note": "biologics"}])

B.mk("u04-04", "med-acute-asthma", "blocks", "Grading acute asthma",
     "Any life-threatening feature demands immediate senior help. A silent chest is a late, ominous sign.",
     "Four boxes. Moderate: PEF 50–75%. Acute severe: PEF 33–50%, RR 25 or more, HR 110 or more, can't complete sentences. Life-threatening: PEF below 33%, SpO₂ below 92%, silent chest, cyanosis, poor effort, arrhythmia, exhaustion, altered consciousness, hypotension. Near-fatal: raised PaCO₂ or need for ventilation.",
     ["Moderate: PEF 50–75%.", "Acute severe: PEF 33–50%, RR ≥ 25, HR ≥ 110.", "Life-threatening: PEF < 33%, SpO₂ < 92%, silent chest.", "Near-fatal: raised PaCO₂."],
     terms=["Moderate", "Acute severe", "Life-threatening", "Near-fatal", "PEF 50–75%", "PEF 33–50%", "silent chest", "raised PaCO_{2}"],
     cols=4, rows=1, cover=True, rowH=160,
     blocks=[{"label": "Moderate", "col": 0, "row": 0, "note": "PEF 50–75%", "colour": "a3"},
             {"label": "Acute severe", "col": 1, "row": 0, "note": "PEF 33–50%; RR ≥ 25; HR ≥ 110; can't finish sentences", "colour": "a4"},
             {"label": "Life-threatening", "col": 2, "row": 0, "note": "PEF < 33%; SpO₂ < 92%; silent chest; cyanosis; exhaustion", "colour": "bad"},
             {"label": "Near-fatal", "col": 3, "row": 0, "note": "raised PaCO₂ or needs ventilation", "colour": "bad"}])

B.mk("u04-05", "med-copd-fundamentals", "blocks", "COPD management: fundamentals first",
     "Stopping smoking is the only intervention shown to slow the decline in lung function.",
     "Top row, fundamentals for everyone: stop smoking; influenza and pneumococcal vaccination; pulmonary rehabilitation. Bottom row: inhaled therapy; long-term oxygen if stable PaO₂ below 7.3 kPa, or below 8 with polycythaemia, oedema or pulmonary hypertension, in non-smokers.",
     ["Stop smoking.", "Vaccination.", "Pulmonary rehabilitation.", "Inhaled therapy.", "Long-term oxygen: PaO₂ < 7.3 kPa, or < 8 with complications."],
     terms=["stopping smoking", "pneumococcal vaccination", "pulmonary rehabilitation", "Long-term oxygen therapy", "7.3 kPa", "polycythaemia"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Stop smoking", "col": 0, "row": 0, "note": "slows lung decline", "colour": "good"},
             {"label": "Vaccinate", "col": 1, "row": 0, "note": "influenza, pneumococcal", "colour": "a1"},
             {"label": "Pulmonary rehab", "col": 2, "row": 0, "note": "if functionally limited", "colour": "a3"},
             {"label": "Inhaled therapy", "col": 0, "row": 1, "note": "SABA/SAMA, then LAMA + LABA or LABA + ICS", "colour": "a5"},
             {"label": "Long-term oxygen", "col": 1, "row": 1, "cs": 2, "note": "stable PaO₂ < 7.3 kPa, or < 8 with polycythaemia, oedema, pulmonary hypertension; non-smokers", "colour": "a4"}])

B.mk("u04-05", "med-copd-inhaler-tree", "decision-tree", "Choosing long-acting inhalers in COPD",
     "Asthmatic or steroid-responsive features point towards an inhaled corticosteroid.",
     "A decision tree after a short-acting bronchodilator. Are there asthmatic or steroid-responsive features (such as raised eosinophils, previous asthma, variability)? No: LAMA + LABA. Yes: LABA + ICS.",
     ["No asthmatic features: LAMA + LABA.", "Asthmatic or steroid-responsive features: LABA + ICS."],
     terms=["asthmatic or steroid-responsive features", "LAMA + LABA", "raised eosinophils"],
     start="q",
     nodes={"q": {"q": "Asthmatic or steroid-responsive features?", "yes": "ics", "no": "lama"},
            "ics": {"outcome": "LABA + ICS", "tone": "neutral"}, "lama": {"outcome": "LAMA + LABA", "tone": "good"}})

B.mk("u04-06", "med-bronchiectasis-cycle", "process", "The vicious cycle of bronchiectasis",
     "Airway clearance and targeted antibiotics try to break the cycle.",
     "A cycle: damaged, widened bronchi; poor mucus clearance; chronic infection; inflammation; further airway damage.",
     ["Permanently widened bronchi.", "Poor mucus clearance.", "Infection.", "Inflammation and more damage."],
     terms=["permanently widened bronchi", "clear mucus poorly", "infection and inflammation", "airway clearance"],
     kind="cycle",
     steps=[{"label": "Widened bronchi"}, {"label": "Poor clearance", "note": "mucus pools"}, {"label": "Infection", "note": "e.g. Pseudomonas"}, {"label": "Inflammation", "note": "more damage"}])

B.mk("u04-06", "med-cystic-fibrosis", "blocks", "Cystic fibrosis",
     "CFTR modulators have transformed lung function and survival for many people.",
     "Four boxes: genetics (autosomal recessive CFTR chloride channel, F508del, about 1 in 25 white Europeans carry one); effects (thick secretions in lungs, pancreas, liver, gut, reproductive tract); diagnosis (heel-prick immunoreactive trypsinogen, sweat chloride, genetics); treatment (airway clearance, antibiotics, pancreatic enzymes, CFTR modulators).",
     ["Autosomal recessive CFTR mutation; F508del.", "Thick secretions in many organs.", "Heel-prick screening, then sweat chloride.", "CFTR modulators such as elexacaftor–tezacaftor–ivacaftor."],
     terms=["CFTR", "F508del", "1 in 25", "heel-prick screening", "sweat chloride test", "CFTR modulators", "pancreatic enzyme replacement"],
     cols=2, rows=2, cover=True, rowH=104,
     blocks=[{"label": "Genetics", "col": 0, "row": 0, "note": "autosomal recessive CFTR; F508del; carriers ~1 in 25", "colour": "a1"},
             {"label": "Effects", "col": 1, "row": 0, "note": "thick secretions: lungs, pancreas, liver, gut, fertility", "colour": "a4"},
             {"label": "Diagnosis", "col": 0, "row": 1, "note": "heel prick (IRT) → sweat chloride → genetics", "colour": "a3"},
             {"label": "Treatment", "col": 1, "row": 1, "note": "clearance, antibiotics, enzymes, CFTR modulators", "colour": "good"}])

B.mk("u04-07", "med-cap-plan", "process", "Managing pneumonia in hospital",
     "Antibiotics within 4 hours of presentation; explain that the cough may last 6 weeks.",
     "A chain: score severity (CURB-65, with NEWS2 and saturations); chest X-ray, bloods, cultures and urinary antigens for moderate or high severity; antibiotics within 4 hours, chosen by severity and local guidance; oxygen to target, fluids, analgesia, sepsis pathway if needed; explain recovery and safety-net.",
     ["CURB-65.", "Chest X-ray, bloods, cultures.", "Antibiotics within 4 hours.", "Oxygen, fluids, analgesia.", "Safety-net: cough may last 6 weeks."],
     terms=["CURB-65", "Chest X-ray", "Antibiotics", "4 hours", "Oxygen", "6 weeks"],
     kind="chain",
     steps=[{"label": "Severity", "note": "CURB-65, NEWS2"}, {"label": "Investigate", "note": "CXR, bloods, cultures"}, {"label": "Antibiotics", "note": "within 4 h"},
            {"label": "Support", "note": "O₂, fluids, analgesia"}, {"label": "Explain", "note": "cough ~6 weeks; safety-net"}])

B.mk("u04-07", "med-cap-organisms", "blocks", "Organisms in community-acquired pneumonia",
     "Streptococcus pneumoniae is the commonest. In older people, confusion or falls may be the main sign.",
     "Six boxes: Streptococcus pneumoniae (most common); Haemophilus influenzae; Mycoplasma pneumoniae; Staphylococcus aureus after influenza; Legionella; viruses including influenza.",
     ["Streptococcus pneumoniae: most common.", "Haemophilus influenzae.", "Mycoplasma pneumoniae.", "Staphylococcus aureus after influenza.", "Legionella.", "Viruses."],
     terms=["Streptococcus pneumoniae", "Haemophilus influenzae", "Mycoplasma pneumoniae", "Staphylococcus aureus", "Legionella"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "S. pneumoniae", "col": 0, "row": 0, "note": "most common", "colour": "bad"}, {"label": "H. influenzae", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Mycoplasma", "col": 2, "row": 0, "colour": "a3"}, {"label": "S. aureus", "col": 0, "row": 1, "note": "after influenza", "colour": "a4"},
             {"label": "Legionella", "col": 1, "row": 1, "colour": "a5"}, {"label": "Viruses", "col": 2, "row": 1, "note": "influenza, SARS-CoV-2", "colour": "muted"}])

B.mk("u04-08", "med-tb-course", "process", "From exposure to active TB",
     "Most infected people control TB as latent infection: no symptoms and not infectious.",
     "A chain: airborne droplets from active pulmonary TB; infection; latent TB infection (no symptoms, not infectious); reactivation, more likely with HIV, diabetes, immunosuppression and biologics; active TB.",
     ["Airborne droplets.", "Latent TB infection: not infectious.", "Reactivation with HIV, diabetes, immunosuppression.", "Active TB."],
     terms=["airborne droplets", "latent TB infection", "HIV", "immunosuppression", "biologics"],
     kind="chain",
     steps=[{"label": "Droplets", "note": "from active pulmonary TB"}, {"label": "Infection"}, {"label": "Latent TB", "note": "no symptoms, not infectious"},
            {"label": "Reactivation", "note": "HIV, diabetes, biologics"}, {"label": "Active TB", "note": "cough > 3 weeks, sweats, weight loss"}])

B.mk("u04-08", "med-tb-ripe", "blocks", "Treating drug-sensitive TB",
     "Six months in total. Adherence is essential; directly observed therapy helps those at risk of not completing.",
     "A timeline: months 1–2, rifampicin, isoniazid, pyrazinamide and ethambutol; months 3–6, rifampicin and isoniazid. Beneath, key adverse effects: rifampicin, orange body fluids and enzyme induction (contraceptives fail); isoniazid, peripheral neuropathy (pyridoxine); pyrazinamide, liver toxicity; ethambutol, visual problems.",
     ["2 months RIPE.", "4 months RI.", "Rifampicin: orange fluids, enzyme induction.", "Isoniazid: neuropathy; pyridoxine."],
     terms=["rifampicin, isoniazid, pyrazinamide and ethambutol", "2 months", "4 more months", "orange body fluids", "peripheral neuropathy", "pyridoxine", "notifiable disease"],
     cols=6, rows=2, cover=True, rowH=100,
     blocks=[{"label": "RIPE · 2 months", "col": 0, "row": 0, "cs": 2, "note": "rifampicin, isoniazid, pyrazinamide, ethambutol", "colour": "a4"},
             {"label": "RI · 4 months", "col": 2, "row": 0, "cs": 4, "note": "rifampicin, isoniazid", "colour": "a1"},
             {"label": "Rifampicin", "col": 0, "row": 1, "cs": 2, "note": "orange fluids; enzyme inducer (pill fails)", "colour": "a3"},
             {"label": "Isoniazid", "col": 2, "row": 1, "cs": 2, "note": "neuropathy: give pyridoxine", "colour": "a5"},
             {"label": "Notifiable", "col": 4, "row": 1, "cs": 2, "note": "UKHSA contact tracing", "colour": "muted"}])

B.mk("u04-09", "med-lights", "blocks", "Light's criteria: exudate or transudate?",
     "Any one criterion makes the fluid an exudate.",
     "Three criteria, any one of which means exudate: fluid protein ÷ serum protein above 0.5; fluid LDH ÷ serum LDH above 0.6; fluid LDH above two-thirds of the upper limit of normal serum LDH. Beneath, two columns: transudates (heart failure, cirrhosis, nephrotic syndrome, hypoalbuminaemia) and exudates (pneumonia, malignancy, TB, PE, rheumatoid arthritis).",
     ["Protein ratio > 0.5.", "LDH ratio > 0.6.", "Fluid LDH > two-thirds upper limit of normal.", "Transudates: heart failure, cirrhosis, nephrotic.", "Exudates: pneumonia, malignancy, TB, PE."],
     terms=["Light's criteria", "above 0.5", "above 0.6", "two-thirds", "Transudates", "Exudates", "heart failure", "malignancy"],
     cols=6, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Protein ratio > 0.5", "col": 0, "row": 0, "cs": 2, "colour": "a4"}, {"label": "LDH ratio > 0.6", "col": 2, "row": 0, "cs": 2, "colour": "a4"},
             {"label": "LDH > ⅔ ULN", "col": 4, "row": 0, "cs": 2, "colour": "a4"},
             {"label": "None: transudate", "col": 0, "row": 1, "cs": 3, "note": "heart failure, cirrhosis, nephrotic, low albumin", "colour": "a1"},
             {"label": "Any one: exudate", "col": 3, "row": 1, "cs": 3, "note": "pneumonia, cancer, TB, PE, RA", "colour": "bad"}])

B.mk("u04-09", "med-effusion-drain", "blocks", "When an effusion needs a drain",
     "Infected effusions with a low pH, pus or organisms on Gram stain need drainage.",
     "Three boxes, any of which means a chest drain for a parapneumonic effusion: pleural fluid pH below 7.2; frank pus (empyema); positive Gram stain. Beneath: recurrent malignant effusions may need an indwelling pleural catheter or pleurodesis.",
     ["pH below 7.2.", "Frank pus: empyema.", "Positive Gram stain.", "Malignant effusions: indwelling catheter or pleurodesis."],
     terms=["pH below 7.2", "empyema", "Gram stain", "chest drain", "indwelling pleural catheter", "pleurodesis"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "pH < 7.2", "col": 0, "row": 0, "colour": "bad"}, {"label": "Pus (empyema)", "col": 1, "row": 0, "colour": "bad"}, {"label": "Gram stain +", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Recurrent malignant effusion: indwelling pleural catheter or pleurodesis", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

B.mk("u04-10", "med-pneumothorax-types", "blocks", "Types of pneumothorax",
     "Secondary pneumothorax is more dangerous because the lungs have less reserve.",
     "Four boxes: primary spontaneous (healthy lungs, tall young smokers); secondary spontaneous (COPD, CF, ILD); traumatic or iatrogenic; tension (air enters but can't leave, mediastinum pushed across, venous return impaired).",
     ["Primary spontaneous.", "Secondary spontaneous.", "Traumatic and iatrogenic.", "Tension: life-threatening."],
     terms=["Primary spontaneous", "Secondary spontaneous", "Traumatic", "iatrogenic", "Tension pneumothorax"],
     cols=4, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Primary", "col": 0, "row": 0, "note": "healthy lungs; tall, young, smokers", "colour": "a1"},
             {"label": "Secondary", "col": 1, "row": 0, "note": "COPD, CF, ILD: less reserve", "colour": "a4"},
             {"label": "Traumatic, iatrogenic", "col": 2, "row": 0, "note": "e.g. central line", "colour": "a3"},
             {"label": "Tension", "col": 3, "row": 0, "note": "one-way valve: shift, shock", "colour": "bad"}])

B.mk("u04-10", "med-pneumothorax-tree", "decision-tree", "Managing a pneumothorax (BTS 2023)",
     "Tension is a clinical diagnosis: decompress without waiting for an X-ray. Otherwise symptoms and risk guide management, not size alone.",
     "A decision tree. Free of signs of tension? No: emergency decompression, then a chest drain. Yes: primary with minimal symptoms? Yes: conservative management with follow-up. No: needle aspiration, ambulatory device or chest drain; secondary pneumothorax usually needs admission.",
     ["Tension: emergency decompression, then chest drain.", "Primary, minimal symptoms: conservative.", "Significant symptoms or secondary: aspiration, ambulatory device or drain."],
     terms=["emergency decompression", "conservative management", "needle aspiration", "ambulatory device", "chest drain", "Secondary"],
     start="t",
     nodes={"t": {"q": "Free of signs of tension?", "yes": "p", "no": "dec"},
            "dec": {"outcome": "Emergency decompression, then chest drain", "tone": "warn"},
            "p": {"q": "Primary, with minimal symptoms?", "yes": "con", "no": "int"},
            "con": {"outcome": "Conservative management, follow-up", "tone": "good"},
            "int": {"outcome": "Aspiration, ambulatory device or drain; admit if secondary", "tone": "neutral"}})

B.mk("u04-11", "med-ild-types", "radial", "Kinds of interstitial lung disease",
     "Remove exposures and culprit drugs; antifibrotics slow progressive fibrosis.",
     "Interstitial lung disease in the centre with six types: idiopathic pulmonary fibrosis; hypersensitivity pneumonitis (birds, mould); connective tissue disease (RA, systemic sclerosis, myositis); drug-induced (amiodarone, methotrexate, nitrofurantoin); occupational (asbestosis, silicosis); sarcoidosis.",
     ["IPF.", "Hypersensitivity pneumonitis.", "Connective tissue disease.", "Drug-induced: amiodarone, methotrexate, nitrofurantoin.", "Occupational: asbestosis, silicosis.", "Sarcoidosis."],
     terms=["Idiopathic pulmonary fibrosis", "Hypersensitivity pneumonitis", "Connective tissue disease", "amiodarone, methotrexate, nitrofurantoin", "asbestosis", "Sarcoidosis"],
     count=7, inward=False, centre={"label": "ILD"},
     arms=[{"label": "IPF", "note": "unknown cause, > 60", "dir": 0}, {"label": "Hypersensitivity", "note": "birds, mould", "dir": 60},
           {"label": "Connective tissue", "note": "RA, SSc, myositis", "dir": 120}, {"label": "Drugs", "note": "amiodarone, MTX, nitrofurantoin", "dir": 180},
           {"label": "Occupational", "note": "asbestos, silica", "dir": 240}, {"label": "Sarcoidosis", "dir": 300}])

B.mk("u04-11", "med-ipf", "blocks", "Idiopathic pulmonary fibrosis",
     "Median survival is about 3–5 years from diagnosis, though variable.",
     "Four boxes: who (over 60, more often men, ex-smokers); features (progressive breathlessness, dry cough, velcro crackles, clubbing); tests (restrictive spirometry, low TLCO, HRCT usual interstitial pneumonia pattern with honeycombing); treatment (pirfenidone or nintedanib, rehab, oxygen, palliative care, transplant for some).",
     ["Over 60, men, ex-smokers.", "Velcro crackles and clubbing.", "Restrictive spirometry, low TLCO, UIP on HRCT.", "Pirfenidone or nintedanib."],
     terms=["over 60", "velcro", "clubbing", "usual interstitial pneumonia", "honeycombing", "pirfenidone or nintedanib", "3–5 years"],
     cols=2, rows=2, cover=True, rowH=100,
     blocks=[{"label": "Who", "col": 0, "row": 0, "note": "over 60; men; ex-smokers", "colour": "muted"},
             {"label": "Features", "col": 1, "row": 0, "note": "breathless, dry cough, velcro crackles, clubbing", "colour": "a4"},
             {"label": "Tests", "col": 0, "row": 1, "note": "restrictive, low TLCO; HRCT UIP, honeycombing", "colour": "a1"},
             {"label": "Treatment", "col": 1, "row": 1, "note": "pirfenidone or nintedanib; rehab; palliative care", "colour": "a5"}])

B.mk("u04-12", "med-scadding", "blocks", "Scadding chest X-ray stages of sarcoidosis",
     "Many people with stage I disease or Löfgren syndrome improve without treatment.",
     "Five boxes: stage 0 normal; I bilateral hilar lymphadenopathy; II lymphadenopathy with lung infiltrates; III infiltrates without lymphadenopathy; IV fibrosis.",
     ["0: normal.", "I: bilateral hilar lymphadenopathy.", "II: plus infiltrates.", "III: infiltrates only.", "IV: fibrosis."],
     terms=["Scadding", "bilateral hilar lymphadenopathy", "infiltrates", "fibrosis"],
     cols=5, rows=1, cover=True, rowH=120,
     blocks=[{"label": "0", "col": 0, "row": 0, "note": "normal", "colour": "good"}, {"label": "I", "col": 1, "row": 0, "note": "BHL only", "colour": "a1"},
             {"label": "II", "col": 2, "row": 0, "note": "BHL + infiltrates", "colour": "a3"}, {"label": "III", "col": 3, "row": 0, "note": "infiltrates only", "colour": "a4"},
             {"label": "IV", "col": 4, "row": 0, "note": "fibrosis", "colour": "bad"}])

B.mk("u04-12", "med-sarcoid-organs", "radial", "Where sarcoidosis appears",
     "Non-caseating granulomas can form in almost any organ; treat organ-threatening disease with corticosteroids.",
     "Sarcoidosis in the centre with six organ systems: lungs (over 90%, hilar nodes); skin (erythema nodosum, lupus pernio); eyes (uveitis); heart (arrhythmia, heart block); nervous system; calcium (hypercalcaemia).",
     ["Lungs: over 90%.", "Skin: erythema nodosum, lupus pernio.", "Eyes: uveitis.", "Heart: arrhythmias, heart block.", "Nervous system.", "Hypercalcaemia."],
     terms=["non-caseating granulomas", "erythema nodosum", "lupus pernio", "uveitis", "heart block", "hypercalcaemia"],
     count=7, inward=False, centre={"label": "Sarcoidosis", "note": "non-caseating granulomas"},
     arms=[{"label": "Lungs", "note": "> 90%: hilar nodes", "dir": 0}, {"label": "Skin", "note": "erythema nodosum, lupus pernio", "dir": 60},
           {"label": "Eyes", "note": "uveitis", "dir": 120}, {"label": "Heart", "note": "arrhythmia, heart block", "dir": 180},
           {"label": "Nervous system", "dir": 240}, {"label": "Calcium", "note": "hypercalcaemia", "dir": 300}])

B.mk("u04-13", "med-pe-mechanism", "process", "How a pulmonary embolism kills",
     "In massive PE the right ventricle fails and the left ventricle can't fill, causing shock.",
     "A chain: thrombus from the leg veins lodges in the pulmonary arteries; dead space and V/Q mismatch cause hypoxaemia, often with low PaCO₂; pulmonary vascular resistance rises; the right ventricle strains and dilates; left ventricular filling falls; shock.",
     ["Dead space and V/Q mismatch: hypoxaemia.", "Raised pulmonary vascular resistance.", "Right ventricular strain.", "Reduced LV filling: shock."],
     terms=["Dead space", "pulmonary vascular resistance", "right ventricle", "shock", "deep veins"],
     kind="chain",
     steps=[{"label": "Clot lodges", "note": "from deep leg veins"}, {"label": "Dead space", "note": "hypoxaemia, low CO₂"}, {"label": "PVR rises"},
            {"label": "RV strain", "note": "dilates, fails"}, {"label": "LV underfilled"}, {"label": "Shock"}])

B.mk("u04-13", "med-pe-risk", "blocks", "Risk-stratifying a pulmonary embolism",
     "High-risk PE needs thrombolysis unless contraindicated; suitable low-risk patients can be treated as outpatients.",
     "Three boxes. High risk (massive): hypotension or shock, senior help and systemic thrombolysis. Intermediate: normal blood pressure but RV dysfunction or raised troponin, admit and monitor. Low risk: low PESI or simplified PESI, consider outpatient treatment.",
     ["High risk: shock, thrombolysis.", "Intermediate: RV dysfunction or raised troponin.", "Low: PESI, consider outpatient treatment."],
     terms=["High risk", "thrombolysis", "Intermediate risk", "troponin", "Low risk", "PESI", "outpatient treatment"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "High (massive)", "col": 0, "row": 0, "note": "shock: senior help, thrombolysis", "colour": "bad"},
             {"label": "Intermediate", "col": 1, "row": 0, "note": "BP normal; RV strain or troponin ↑: admit, monitor", "colour": "a4"},
             {"label": "Low", "col": 2, "row": 0, "note": "low PESI: consider outpatient care", "colour": "good"}])

B.mk("u04-14", "med-ph-groups", "blocks", "The five groups of pulmonary hypertension",
     "Defined as mean pulmonary arterial pressure above 20 mmHg at rest on right heart catheterisation. Left heart disease is the commonest cause.",
     "Five boxes: group 1, pulmonary arterial hypertension; group 2, left heart disease (most common); group 3, lung disease or hypoxia; group 4, chronic thromboembolic (CTEPH); group 5, unclear or multifactorial.",
     ["Group 1: PAH.", "Group 2: left heart disease.", "Group 3: lung disease or hypoxia.", "Group 4: CTEPH.", "Group 5: unclear."],
     terms=["Group 1", "Group 2", "Group 3", "Group 4", "Group 5", "20 mmHg", "CTEPH"],
     cols=5, rows=1, cover=True, rowH=130,
     blocks=[{"label": "1 · PAH", "col": 0, "row": 0, "note": "idiopathic, heritable, drugs, CTD", "colour": "a5"},
             {"label": "2 · Left heart", "col": 1, "row": 0, "note": "most common", "colour": "bad"},
             {"label": "3 · Lung, hypoxia", "col": 2, "row": 0, "note": "COPD, ILD, sleep", "colour": "a1"},
             {"label": "4 · CTEPH", "col": 3, "row": 0, "note": "after PE", "colour": "a4"},
             {"label": "5 · Unclear", "col": 4, "row": 0, "note": "multifactorial", "colour": "muted"}])

B.mk("u04-14", "med-ph-workup", "process", "Investigating pulmonary hypertension",
     "Echocardiography screens; right heart catheterisation confirms.",
     "A chain: suspicion (exertional breathlessness, syncope on exertion, loud P2, RV heave, raised JVP); echocardiography estimates pressure and RV function; right heart catheterisation confirms mean pressure above 20 mmHg; tests for the cause (lung function, CT, V/Q scan for CTEPH, sleep studies, autoimmune tests).",
     ["Echocardiography screens.", "Right heart catheterisation confirms.", "V/Q scan for CTEPH."],
     terms=["Echocardiography", "Right heart catheterisation", "V/Q scan", "sleep studies"],
     kind="chain",
     steps=[{"label": "Suspect", "note": "breathless, loud P2, RV heave"}, {"label": "Echo", "note": "screens"}, {"label": "Right heart cath", "note": "confirms > 20 mmHg"},
            {"label": "Find the cause", "note": "PFTs, CT, V/Q, sleep, autoimmune"}])

B.mk("u04-15", "med-lung-cancer-types", "blocks", "Types of lung cancer",
     "Adenocarcinoma is the commonest type, including in people who have never smoked.",
     "Two columns. Non-small cell lung cancer, about 85%: adenocarcinoma, squamous cell carcinoma, large cell. Small cell lung cancer, about 15%: strongly linked to smoking, fast-growing, often spread at diagnosis.",
     ["NSCLC about 85%: adenocarcinoma, squamous, large cell.", "SCLC about 15%: smoking, fast, often spread."],
     terms=["Non-small cell lung cancer", "about 85%", "adenocarcinoma", "squamous cell carcinoma", "Small cell lung cancer", "about 15%"],
     cols=3, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "NSCLC ~85%", "col": 0, "row": 0, "cs": 2, "colour": "a1"}, {"label": "SCLC ~15%", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Adenocarcinoma", "col": 0, "row": 1, "note": "commonest; never-smokers too", "colour": "a1"},
             {"label": "Squamous, large cell", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Smoking; fast; spread early", "col": 2, "row": 1, "colour": "bad"}])

B.mk("u04-15", "med-paraneoplastic", "blocks", "Paraneoplastic syndromes and emergencies in lung cancer",
     "SVCO and spinal cord compression need urgent action.",
     "Six boxes: SIADH and Cushing's (ectopic ACTH), mainly small cell; hypercalcaemia (PTHrP), mainly squamous; Lambert–Eaton, small cell; superior vena cava obstruction, facial swelling and distended neck veins; metastatic spinal cord compression, back pain with neurological signs.",
     ["SIADH, Cushing's: SCLC.", "Hypercalcaemia: squamous.", "Lambert–Eaton: SCLC.", "SVC obstruction.", "Metastatic spinal cord compression."],
     terms=["SIADH", "Cushing's syndrome", "Hypercalcaemia", "squamous cell carcinoma", "Lambert–Eaton", "Superior vena cava obstruction", "Metastatic spinal cord compression"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "SIADH, ectopic ACTH", "col": 0, "row": 0, "note": "small cell", "colour": "a1"}, {"label": "Hypercalcaemia", "col": 1, "row": 0, "note": "PTHrP: squamous", "colour": "a3"},
             {"label": "Lambert–Eaton", "col": 2, "row": 0, "note": "small cell", "colour": "a5"},
             {"label": "SVC obstruction", "col": 0, "row": 1, "cs": 2, "note": "facial swelling, distended neck veins: urgent", "colour": "bad"},
             {"label": "Spinal cord compression", "col": 2, "row": 1, "note": "emergency", "colour": "bad"}])

B.mk("u04-16", "med-osa-cycle", "process", "The cycle of obstructive sleep apnoea",
     "Repeated arousals all night cause unrefreshing sleep and daytime sleepiness.",
     "A cycle: falling asleep; the upper airway narrows or closes; apnoea or hypopnoea with oxygen falling; arousal; the airway reopens, then sleep again.",
     ["Upper airway closes in sleep.", "Apnoea or hypopnoea, oxygen falls.", "Arousal reopens the airway.", "Repeated all night."],
     terms=["upper airway", "apnoeas", "hypopnoeas", "arousals", "excessive daytime sleepiness"],
     kind="cycle",
     steps=[{"label": "Sleep"}, {"label": "Airway closes", "note": "or narrows"}, {"label": "Apnoea", "note": "O₂ falls"}, {"label": "Arousal", "note": "airway reopens"}])

B.mk("u04-16", "med-ahi", "blocks", "Grading sleep apnoea by the AHI",
     "CPAP treats moderate or severe OSA, and mild OSA that affects quality of life. Sleepy drivers must tell the DVLA.",
     "Three bands of the apnoea–hypopnoea index: 5–14 events an hour, mild; 15–29, moderate; 30 or more, severe. Beneath: Epworth score above 10 suggests excessive sleepiness; CPAP for moderate to severe.",
     ["AHI 5–14: mild.", "15–29: moderate.", "30 or more: severe.", "Epworth above 10.", "CPAP."],
     terms=["apnoea–hypopnoea index", "5–14", "15–29", "30 or more", "Epworth", "CPAP"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Mild", "col": 0, "row": 0, "note": "AHI 5–14/h", "colour": "a3"}, {"label": "Moderate", "col": 1, "row": 0, "note": "15–29/h", "colour": "a4"},
             {"label": "Severe", "col": 2, "row": 0, "note": "≥ 30/h", "colour": "bad"},
             {"label": "Epworth > 10: sleepy · CPAP for moderate–severe · DVLA if sleepy", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

B.reuse("u04-01", "bio-oxygen-dissociation", "The oxygen dissociation curve and the Bohr shift")
B.reuse("u04-01", "bio-alveolus-al", "Gas exchange in an alveolus")
B.reuse("u04-03", "med-resp-failure", "Type 1 and type 2 respiratory failure")
B.reuse("u04-03", "nurs-oxygen-devices", "Oxygen delivery devices")
B.reuse("u04-04", "nurs-inhaler-devices", "Inhaler devices")
B.reuse("u04-05", "nurs-copd-pathophysiology", "What COPD does to the lungs")
B.reuse("u04-05", "nurs-copd-rising-co2", "Rising CO2 on oxygen in COPD")
B.reuse("u04-07", "nurs-curb65", "CURB-65")
B.reuse("u04-09", "med-chest-patterns", "The classic chest signs")
B.reuse("u04-13", "med-vte-pathways", "Suspected DVT or PE pathways")
B.reuse("u04-15", "bio-gcse-smoking-scatter", "Smoking and lung cancer")
B.save()
