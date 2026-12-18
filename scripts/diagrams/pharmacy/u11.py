"""Pharmacy 11, infection and antimicrobial stewardship."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u11")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def table(lesson, id, title, caption, alt, desc, terms, rows, colours=("a1", "a3", "a4", "a5", "a2", "muted")):
    blocks = []
    for r, (a, b) in enumerate(rows):
        c = colours[r % len(colours)]
        blocks += [{"label": a, "col": 0, "row": r, "colour": c}, {"label": b, "col": 1, "row": r, "colour": c}]
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
         cols=2, rows=len(rows), cover=True, rowH=54, narrowGrid=True, narrowRowH=66, blocks=blocks)


# u11-01
B.mk("u11-01", "pha-bug-groups", "blocks", "Four groups of bacteria",
     "Beta-lactams don't work on atypicals: they lack a typical cell wall.",
     "Four groups. Gram-positive: staphylococci (MRSA), streptococci, enterococci, clostridia. Gram-negative: E. coli and coliforms, Pseudomonas, Haemophilus, Neisseria. Atypical: Mycoplasma, Chlamydia, Legionella. Anaerobes: Bacteroides, Clostridioides; metronidazole.",
     ["Gram-positive.", "Gram-negative.", "Atypical.", "Anaerobes."],
     terms=["Gram-positive", "Gram-negative", "Atypical", "Anaerobes", "metronidazole"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Gram-positive", "note": "staph (MRSA), strep, enterococci", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Gram-negative", "note": "E. coli, Pseudomonas, Haemophilus", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Atypical", "note": "Mycoplasma, Chlamydia, Legionella", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Anaerobes", "note": "Bacteroides: metronidazole", "col": 1, "row": 1, "colour": "a4"}])

B.mk("u11-01", "pha-resistant-orgs", "blocks", "Resistant organisms to know",
     "Broad-spectrum antibiotics disrupt normal flora, allowing C. difficile and thrush.",
     "Four organisms: MRSA (meticillin-resistant Staphylococcus aureus); ESBL-producing coliforms (resistant to many beta-lactams); carbapenemase-producing Enterobacterales (CPE); vancomycin-resistant enterococci.",
     ["MRSA.", "ESBL.", "CPE.", "VRE."],
     terms=["MRSA", "ESBL-producing coliforms", "carbapenemase-producing Enterobacterales", "normal flora"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "MRSA", "note": "staph", "col": 0, "row": 0, "colour": "a1"},
             {"label": "ESBL", "note": "coliforms: many β-lactams", "col": 1, "row": 0, "colour": "a2"},
             {"label": "CPE", "note": "even carbapenems", "col": 2, "row": 0, "colour": "bad"},
             {"label": "VRE", "note": "enterococci", "col": 3, "row": 0, "colour": "a3"}])

# u11-02
table("u11-02", "pha-abx-watchpoints", "Antibiotic classes: the one thing to remember",
      "Quinolones: only when other antibiotics are inappropriate (MHRA).",
      "Eight classes. Penicillins: allergy. Cephalosporins and carbapenems: C. difficile; meropenem reserved. Macrolides: QT; clarithromycin inhibits CYP3A4. Tetracyclines: photosensitivity, chelation, not in pregnancy or under 12. Aminoglycosides: kidney and ear; levels. Vancomycin: IV levels; oral for C. difficile. Quinolones: tendon, nerve, psychiatric effects, aortic aneurysm. Trimethoprim: hyperkalaemia, not early pregnancy.",
      ["Penicillins: allergy.", "Macrolides: QT, CYP3A4.", "Tetracyclines: chelation.", "Aminoglycosides: levels.", "Quinolones: tendons."],
      ["Penicillins", "Macrolides", "Tetracyclines", "Aminoglycosides", "Quinolones", "Trimethoprim"],
      [("Penicillins", "Allergy"), ("Cephalosporins, carbapenems", "C. difficile; meropenem reserved"), ("Macrolides", "QT; clarithromycin ↓ CYP3A4"),
       ("Tetracyclines", "Sun, chelation; not < 12 or pregnant"), ("Aminoglycosides", "Kidney, ear: levels"), ("Vancomycin", "IV levels; oral for C. diff"),
       ("Quinolones", "Tendon, nerve, aorta: last resort"), ("Trimethoprim", "K⁺ ↑; not early pregnancy")])

B.mk("u11-02", "pha-abx-targets", "radial", "Where antibiotics act",
     "Mechanism explains spectrum and resistance.",
     "A bacterium in the centre with four targets: cell wall (beta-lactams, glycopeptides); protein synthesis (macrolides, tetracyclines, aminoglycosides, clindamycin); DNA (quinolones, metronidazole); folate (trimethoprim).",
     ["Cell wall.", "Protein synthesis.", "DNA.", "Folate."],
     terms=["Penicillins", "Macrolides", "Quinolones", "folate antagonist"],
     count=5, inward=True, centre={"label": "Bacterium"},
     arms=spread([{"label": "Cell wall", "note": "β-lactams, vancomycin"}, {"label": "Protein synthesis", "note": "macrolides, tetracyclines"},
                  {"label": "DNA", "note": "quinolones, metronidazole"}, {"label": "Folate", "note": "trimethoprim"}], 45))

# u11-03
B.mk("u11-03", "pha-resistance-mechanisms", "radial", "How bacteria resist",
     "Mutation and plasmid transfer spread these mechanisms.",
     "Resistance in the centre with four mechanisms: enzymes that destroy the drug (beta-lactamases); changed targets; efflux pumps; blocked entry.",
     ["Enzymes.", "Changed target.", "Efflux.", "Blocked entry."],
     terms=["beta-lactamases", "change targets", "pump drugs out", "block entry", "plasmids"],
     count=5, inward=True, centre={"label": "Resistance"},
     arms=spread([{"label": "Enzymes", "note": "β-lactamase"}, {"label": "Changed target"}, {"label": "Efflux pump"}, {"label": "Blocked entry"}], 45))

B.mk("u11-03", "pha-reduce-amr", "blocks", "Reducing antimicrobial resistance",
     "Antibiotics don't work for colds and most sore throats.",
     "Five actions: prescribe only when needed, narrowest spectrum, shortest effective duration; infection prevention (hand hygiene, vaccination, sanitation); surveillance and new drugs; the UK national action plan; public education.",
     ["Prescribe well.", "Prevent infection.", "Surveillance.", "Action plan.", "Educate."],
     terms=["narrowest effective spectrum", "shortest effective duration", "Infection prevention", "national action plan", "One Health"],
     cols=5, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Prescribe well", "note": "narrow, short", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Prevent", "note": "hands, vaccines", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Surveillance", "note": "new drugs", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Action plan", "note": "UK targets", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Educate", "note": "not for viruses", "col": 4, "row": 0, "colour": "a2"}])

# u11-04
B.mk("u11-04", "pha-start-smart-focus", "process", "Start smart, then focus",
     "At 48 to 72 hours: stop, switch, change, continue, or outpatient therapy.",
     "A chain: start smart (evidence of infection; cultures; local guidelines; document indication and duration); review at 48 to 72 hours; decide: stop, IV to oral, de-escalate, continue, or OPAT.",
     ["Start smart.", "Review 48–72 h.", "Decide."],
     terms=["Start smart", "Then focus", "48 to 72 hours", "de-escalate", "outpatient parenteral therapy"],
     kind="chain", end="stop · switch · change · continue · OPAT",
     steps=[{"label": "Start smart", "note": "cultures; document"}, {"label": "48–72 h review"}, {"label": "Decide", "note": "5 options"}])

B.mk("u11-04", "pha-community-abx-check", "radial", "Checking every antibiotic prescription",
     "Use the TARGET toolkit; back-up prescriptions where appropriate.",
     "An antibiotic prescription in the centre with four checks: dose; duration (query unusually long courses); allergy status; counselling (why antibiotics may not be needed, what to expect, when to seek help, return unused ones).",
     ["Dose.", "Duration.", "Allergy.", "Counselling."],
     terms=["dose, duration and allergy status", "unusually long courses", "TARGET toolkit", "back-up (delayed) prescriptions"],
     count=5, inward=True, centre={"label": "Antibiotic Rx"},
     arms=spread([{"label": "Dose"}, {"label": "Duration", "note": "query long"}, {"label": "Allergy"}, {"label": "Counsel", "note": "return unused"}], 45))

# u11-05
B.mk("u11-05", "pha-abx-choice-factors", "blocks", "Four questions before choosing",
     "Local guidance reflects local resistance.",
     "Infection: site, severity, likely organisms, are antibiotics needed? Local guidance. Patient: allergies, kidney and liver, pregnancy, age, interactions, swallowing, previous cultures. Drug: spectrum, penetration, route, dose, duration, cost.",
     ["Infection.", "Local guidance.", "Patient.", "Drug."],
     terms=["Infection", "Local guidance", "Patient factors", "Drug factors", "penetration to the site"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Infection", "note": "site, severity, organisms", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Local guidance", "note": "resistance patterns", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Patient", "note": "allergy, kidney, pregnancy", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Drug", "note": "spectrum, penetration, route", "col": 1, "row": 1, "colour": "a5"}])

B.mk("u11-05", "pha-allergy-history", "decision-tree", "Taking a penicillin allergy history",
     "Around 1 in 10 have a label; most aren't truly allergic.",
     "Was the reaction anaphylaxis or severe? If yes, avoid all penicillins and take care with other beta-lactams. If no, have penicillins been tolerated since? If yes, the label is likely wrong; if no, consider specialist de-labelling.",
     ["Severe: avoid all.", "Tolerated since: likely wrong.", "Else de-labelling."],
     terms=["1 in 10", "anaphylaxis or severe reactions", "de-labelling", "tolerated since"],
     start="a", nodes={"a": {"q": "Mild, non-severe reaction?", "yes": "b", "no": "sev"},
                       "b": {"q": "Penicillin tolerated since?", "yes": "wrong", "no": "del"},
                       "sev": {"outcome": "Avoid all penicillins", "tone": "warn"},
                       "wrong": {"outcome": "Label likely wrong", "tone": "good"},
                       "del": {"outcome": "Refer for de-labelling", "tone": "neutral"}})

# u11-06
table("u11-06", "pha-uti-groups", "Lower UTI treatment by group (NICE NG109)",
      "Pharmacy First in England treats uncomplicated UTI in women aged 16 to 64.",
      "Three groups. Non-pregnant women: nitrofurantoin (if eGFR adequate) or trimethoprim (low resistance risk) for 3 days. Men: 7 days and send a urine sample. Pregnancy: 7 days with culture; avoid trimethoprim in the first trimester and nitrofurantoin at term.",
      ["Women: 3 days.", "Men: 7 days.", "Pregnancy: 7 days, culture."],
      ["nitrofurantoin", "Men", "Pregnancy", "avoid trimethoprim in the first trimester and nitrofurantoin at term"],
      [("Women, not pregnant", "Nitrofurantoin or trimethoprim, 3 days"), ("Men", "7 days + urine sample"),
       ("Pregnant", "7 days + culture; avoid TMP 1st trimester, nitro at term")])

B.mk("u11-06", "pha-uti-refer", "radial", "UTI: when to refer",
     "Pyelonephritis needs different antibiotics and longer courses.",
     "Referral in the centre with six triggers: upper UTI signs (fever, loin pain, vomiting); sepsis; recurrent infections; men or children; haematuria without infection; failure to improve.",
     ["Upper UTI.", "Sepsis.", "Recurrent.", "Men, children.", "Haematuria.", "Not improving."],
     terms=["fever, loin pain, vomiting", "sepsis", "recurrent infections", "haematuria", "Pyelonephritis"],
     count=7, inward=True, centre={"label": "Refer"},
     arms=spread([{"label": "Loin pain, fever"}, {"label": "Sepsis"}, {"label": "Recurrent"}, {"label": "Men, children"}, {"label": "Haematuria"}, {"label": "Not improving"}]))

# u11-07
B.mk("u11-07", "pha-feverpain-action", "blocks", "FeverPAIN score to action",
     "Phenoxymethylpenicillin, or clarithromycin if allergic.",
     "Three bands. 0 to 1: no antibiotic. 2 to 3: consider no or back-up antibiotic. 4 to 5: consider immediate antibiotic.",
     ["0–1: none.", "2–3: back-up.", "4–5: immediate."],
     terms=["FeverPAIN 0 to 1 no antibiotic", "2 to 3", "4 to 5", "phenoxymethylpenicillin"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "0–1", "note": "no antibiotic", "col": 0, "row": 0, "colour": "good"},
             {"label": "2–3", "note": "none or back-up", "col": 1, "row": 0, "colour": "a3"},
             {"label": "4–5", "note": "consider immediate", "col": 2, "row": 0, "colour": "a2"}])

table("u11-07", "pha-rti-abx", "Other respiratory infections",
      "Self-care: paracetamol or ibuprofen, fluids, rest; refer breathing difficulty or confusion.",
      "Three infections. Sinusitis: usually viral; antibiotic only if more than 10 days or worsening, back-up approach. Otitis media: most resolve in 3 days; antibiotics for some children (under 2 with both ears). Community-acquired pneumonia: CRB-65; amoxicillin for 5 days if low severity; macrolide or doxycycline if allergic.",
      ["Sinusitis: > 10 days.", "Otitis media: 3 days.", "Pneumonia: amoxicillin 5 days."],
      ["Sinusitis", "Otitis media", "CRB-65", "amoxicillin first line"],
      [("Sinusitis", "Viral; antibiotic if > 10 days"), ("Otitis media", "Most settle in 3 days"), ("Pneumonia (low severity)", "Amoxicillin 5 days; CRB-65")])

# u11-08
table("u11-08", "pha-skin-infections", "Skin infection first lines",
      "Mark the edge of cellulitis to monitor spread.",
      "Three infections. Impetigo: hydrogen peroxide cream if localised; fusidic acid if unsuitable; oral flucloxacillin if widespread. Cellulitis: oral flucloxacillin (clarithromycin or doxycycline if allergic). Bites: co-amoxiclav; check tetanus and rabies risk.",
      ["Impetigo.", "Cellulitis.", "Bites."],
      ["Impetigo", "hydrogen peroxide cream", "Cellulitis", "co-amoxiclav", "tetanus"],
      [("Impetigo, localised", "Hydrogen peroxide cream"), ("Impetigo, widespread", "Oral flucloxacillin"),
       ("Cellulitis", "Flucloxacillin; mark the edge"), ("Animal or human bite", "Co-amoxiclav; tetanus, rabies")])

B.mk("u11-08", "pha-skin-urgent", "radial", "Skin infection: urgent referral",
     "Pain out of proportion suggests necrotising fasciitis.",
     "Urgent referral in the centre with five signs: spreading redness with fever; sepsis signs; pain out of proportion; infection near the eyes; immunocompromise.",
     ["Spreading + fever.", "Sepsis.", "Pain out of proportion.", "Near eyes.", "Immunocompromised."],
     terms=["Spreading redness with fever", "sepsis signs", "necrotising fasciitis", "near the eyes", "immunocompromised"],
     count=6, inward=True, centre={"label": "Urgent"},
     arms=spread([{"label": "Spreading + fever"}, {"label": "Sepsis signs"}, {"label": "Pain out of proportion"}, {"label": "Near the eyes"}, {"label": "Immunocompromised"}]))

# u11-09
B.mk("u11-09", "pha-sepsis-signs", "radial", "Recognising sepsis in the pharmacy",
     "Infection plus these signs: 999 or emergency care.",
     "Sepsis in the centre with eight adult signs: high or low temperature; fast breathing; fast heart rate; low blood pressure; new confusion; mottled or bluish skin; not passing urine; feeling very unwell.",
     ["Temperature.", "Fast breathing.", "Fast heart.", "Low BP.", "Confusion.", "Mottled skin.", "No urine.", "Very unwell."],
     terms=["fast breathing", "new confusion", "mottled or bluish skin", "not passing urine", "non-blanching rash"],
     count=9, inward=True, centre={"label": "Sepsis?", "note": "999"},
     arms=spread([{"label": "Temp high or low"}, {"label": "Fast breathing"}, {"label": "Fast pulse"}, {"label": "Low BP"},
                  {"label": "New confusion"}, {"label": "Mottled skin"}, {"label": "No urine"}, {"label": "Very unwell"}]))

B.mk("u11-09", "pha-sepsis-pharmacist", "blocks", "The pharmacist's part in sepsis",
     "High-risk adults: IV antibiotics within 1 hour.",
     "Three contributions: prompt antibiotic availability; correct doses (renal function, allergies, gentamicin and vancomycin levels); supporting the 48 to 72 hour review.",
     ["Availability.", "Correct dose.", "48–72 h review."],
     terms=["within 1 hour", "prompt antibiotic availability", "levels for gentamicin and vancomycin", "48 to 72 hour review"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Availability", "note": "within the hour", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Correct dose", "note": "renal, allergy, levels", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Review", "note": "48–72 hours", "col": 2, "row": 0, "colour": "a3"}])

# u11-10
B.mk("u11-10", "pha-cdiff-risks", "radial", "Risk factors for C. difficile",
     "Recurrence is common: seek advice quickly if diarrhoea returns.",
     "C. difficile in the centre with five risk factors: antibiotics, especially broad-spectrum; older age; hospital stays; proton pump inhibitors; immunosuppression.",
     ["Antibiotics.", "Older age.", "Hospital.", "PPIs.", "Immunosuppression."],
     terms=["broad-spectrum", "older age", "hospital stays", "proton pump inhibitors", "immunosuppression"],
     count=6, inward=True, centre={"label": "C. difficile"},
     arms=spread([{"label": "Antibiotics"}, {"label": "Older age"}, {"label": "Hospital stay"}, {"label": "PPIs"}, {"label": "Immunosuppression"}]))

B.mk("u11-10", "pha-cdiff-treat", "process", "Managing C. difficile",
     "Alcohol gel doesn't kill spores: soap and water.",
     "A chain: stop the causing antibiotic if possible; review PPIs; avoid loperamide and opioids; oral vancomycin for 10 days (fidaxomicin if ineffective); isolate, gloves and aprons, soap and water.",
     ["Stop antibiotic.", "Review PPI.", "No antimotility.", "Vancomycin 10 days.", "Isolate."],
     terms=["oral vancomycin for 10 days", "fidaxomicin", "loperamide", "alcohol gel doesn't kill spores"],
     kind="chain", end="soap and water: gel doesn't kill spores",
     steps=[{"label": "Stop culprit"}, {"label": "Review PPI"}, {"label": "No loperamide"}, {"label": "Oral vancomycin", "note": "10 days"}])

# u11-11
B.mk("u11-11", "pha-tb-regimen", "blocks", "Standard TB treatment: 2 + 4 months",
     "Treatment is free in the UK; contact tracing protects others.",
     "Two phases. Initial 2 months: rifampicin, isoniazid, pyrazinamide, ethambutol. Continuation 4 months: rifampicin and isoniazid. Total 6 months for drug-sensitive pulmonary TB.",
     ["2 months: RIPE.", "4 months: RI.", "6 months total."],
     terms=["rifampicin, isoniazid, pyrazinamide and ethambutol for 2 months", "4 more months", "6 months in total"],
     cols=6, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Months 1–2", "note": "R + I + P + E", "col": 0, "row": 0, "cs": 2, "colour": "a2"},
             {"label": "Months 3–6", "note": "R + I", "col": 2, "row": 0, "cs": 4, "colour": "a1"},
             {"label": "6 months in total for drug-sensitive pulmonary TB; longer for TB meningitis", "col": 0, "row": 1, "cs": 6, "colour": "muted"}])

table("u11-11", "pha-tb-adrs", "TB drugs: adverse effects",
      "Monitor liver function; report jaundice, nausea or vomiting.",
      "Four drugs. Rifampicin: orange-red body fluids (stains lenses); powerful enzyme inducer (contraception, warfarin, HIV drugs). Isoniazid: peripheral neuropathy (pyridoxine), hepatotoxicity. Pyrazinamide: hepatotoxicity, raised uric acid. Ethambutol: visual disturbance.",
      ["Rifampicin.", "Isoniazid.", "Pyrazinamide.", "Ethambutol."],
      ["Rifampicin", "Isoniazid", "Pyrazinamide", "Ethambutol", "pyridoxine"],
      [("Rifampicin", "Orange fluids; strong inducer"), ("Isoniazid", "Neuropathy (pyridoxine); liver"), ("Pyrazinamide", "Liver; uric acid ↑"), ("Ethambutol", "Vision: check, report")])

# u11-12
table("u11-12", "pha-fungal-treatments", "Common fungal infections and treatments",
      "Refer recurrent thrush, pregnancy (topical only), under 16s and over 60s.",
      "Four infections. Skin (athlete's foot, ringworm): topical terbinafine or azole. Vaginal candidiasis: clotrimazole pessary or cream, or oral fluconazole. Oral candidiasis: miconazole gel or nystatin; check ICS rinsing and dentures. Nails: confirm first; oral terbinafine most effective.",
      ["Skin.", "Vaginal.", "Oral.", "Nails."],
      ["athlete's foot", "Vaginal candidiasis", "Oral candidiasis", "Nail infections", "terbinafine"],
      [("Athlete's foot, ringworm", "Topical terbinafine or azole"), ("Vaginal thrush", "Clotrimazole, or oral fluconazole"),
       ("Oral thrush", "Miconazole gel or nystatin"), ("Nails", "Confirm; oral terbinafine")])

B.mk("u11-12", "pha-azole-interactions", "blocks", "Azole interactions",
     "Miconazole oral gel and warfarin: contraindicated or close INR monitoring.",
     "Three azoles. Miconazole oral gel: greatly increases warfarin's effect. Fluconazole: inhibits CYP2C9 and 3A4 (warfarin, some statins). Itraconazole: strong CYP3A4 inhibitor; can worsen heart failure.",
     ["Miconazole gel: warfarin.", "Fluconazole: 2C9, 3A4.", "Itraconazole: 3A4, HF."],
     terms=["Miconazole oral gel", "Fluconazole", "itraconazole", "CYP2C9 and 3A4"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Miconazole gel", "note": "warfarin effect ↑↑", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Fluconazole", "note": "CYP2C9 + 3A4", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Itraconazole", "note": "CYP3A4; heart failure", "col": 2, "row": 0, "colour": "a3"}])

# u11-13
table("u11-13", "pha-antiviral-windows", "Antivirals and their time windows",
      "Doses depend on indication and renal function.",
      "Three antivirals. Aciclovir or valaciclovir: herpes simplex and shingles; start within 72 hours of the rash; hydrate; renal dosing. Oseltamivir: influenza in at-risk groups, ideally within 48 hours. Nirmatrelvir with ritonavir: early COVID-19 in eligible high-risk people; check interactions.",
      ["Aciclovir: 72 h.", "Oseltamivir: 48 h.", "Nirmatrelvir/ritonavir: early."],
      ["within 72 hours of the rash", "Oseltamivir", "within 48 hours", "nirmatrelvir with ritonavir"],
      [("Aciclovir, valaciclovir", "Shingles: within 72 h of rash"), ("Oseltamivir", "Flu: ideally within 48 h"), ("Nirmatrelvir + ritonavir", "COVID: early; interactions")])

B.mk("u11-13", "pha-ritonavir-boost", "radial", "Ritonavir raises many drug levels",
     "Use an interaction checker (such as Liverpool's) and the SPC.",
     "Ritonavir, a strong CYP3A4 inhibitor, in the centre with four affected groups: some statins; DOACs; antiarrhythmics; sedatives.",
     ["Statins.", "DOACs.", "Antiarrhythmics.", "Sedatives."],
     terms=["Ritonavir is a strong CYP3A4 inhibitor", "some statins, DOACs, antiarrhythmics, sedatives", "Liverpool"],
     count=5, inward=False, centre={"label": "Ritonavir", "note": "CYP3A4 ↓↓"},
     arms=spread([{"label": "Some statins"}, {"label": "DOACs"}, {"label": "Antiarrhythmics"}, {"label": "Sedatives"}], 45))

# u11-14
B.mk("u11-14", "pha-prep-pep", "blocks", "PrEP, PEP and U=U",
     "Refer possible exposure to sexual health services quickly.",
     "Three ideas. PrEP: taken before exposure by people at risk. PEP: start as soon as possible, within 72 hours of exposure. U=U: undetectable viral load means HIV isn't transmitted sexually.",
     ["PrEP: before.", "PEP: within 72 h.", "U=U."],
     terms=["PrEP", "PEP", "within 72 hours of exposure", "U=U"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "PrEP", "note": "before exposure", "col": 0, "row": 0, "colour": "a1"},
             {"label": "PEP", "note": "ASAP, ≤ 72 hours", "col": 1, "row": 0, "colour": "a2"},
             {"label": "U=U", "note": "undetectable = untransmittable", "col": 2, "row": 0, "colour": "good"}])

B.mk("u11-14", "pha-hiv-pharmacy-role", "radial", "Pharmacy and HIV",
     "Missed doses risk resistance.",
     "HIV care in the centre with four roles: interactions (boosted regimens; antacids and supplements with some integrase inhibitors); adherence; confidentiality and non-judgemental care; testing and referral.",
     ["Interactions.", "Adherence.", "Confidentiality.", "Testing."],
     terms=["Interactions", "integrase inhibitors", "Adherence", "Confidentiality", "HIV testing"],
     count=5, centre={"label": "HIV care"},
     arms=spread([{"label": "Interactions", "note": "incl. antacids"}, {"label": "Adherence"}, {"label": "Confidentiality"}, {"label": "Testing, referral"}], 45))

# u11-15
B.mk("u11-15", "pha-hep-abc", "blocks", "Hepatitis A, B and C: what pharmacy does",
     "Screen for hepatitis B before immunosuppressive and some biological treatments.",
     "Three viruses. Hepatitis A: vaccine for travellers and at-risk groups. Hepatitis B: childhood vaccine; tenofovir or entecavir for chronic infection; reactivation risk with immunosuppression. Hepatitis C: DAAs cure most; check interactions; test people who have injected drugs or had UK transfusions before 1991.",
     ["A: vaccine.", "B: vaccine, antivirals, reactivation.", "C: DAAs cure."],
     terms=["Hepatitis A", "Hepatitis B", "tenofovir or entecavir", "DAA combinations cure most people", "before 1991"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Hepatitis A", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Hepatitis B", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Hepatitis C", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Travel vaccine", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Vaccine; screen before immunosuppression", "col": 1, "row": 1, "colour": "a3"},
             {"label": "DAAs cure; test; check interactions", "col": 2, "row": 1, "colour": "a2"}])

B.mk("u11-15", "pha-hcv-test-who", "radial", "Who should be offered hepatitis C testing",
     "Hepatitis C is often silent for years.",
     "Testing in the centre with three groups: anyone who has ever injected drugs; people who had transfusions before 1991 in the UK; people using needle exchange and OST services.",
     ["Ever injected.", "Transfusion before 1991.", "Needle exchange, OST."],
     terms=["ever injected drugs", "transfusions before 1991", "needle exchange and OST services"],
     count=4, inward=True, centre={"label": "Test for HCV"},
     arms=spread([{"label": "Ever injected"}, {"label": "UK transfusion < 1991"}, {"label": "Needle exchange, OST"}], 90))

# u11-16
B.mk("u11-16", "pha-live-vaccines", "blocks", "Live vaccines",
     "Generally contraindicated in pregnancy and significant immunosuppression.",
     "Six live vaccines: MMR; varicella; BCG; oral rotavirus; nasal influenza; yellow fever.",
     ["MMR.", "Varicella.", "BCG.", "Rotavirus.", "Nasal flu.", "Yellow fever."],
     terms=["Live vaccines", "MMR, varicella, BCG, oral rotavirus, nasal influenza and yellow fever", "immunosuppression"],
     cols=3, rows=3, cover=True, rowH=64,
     blocks=[{"label": "MMR", "col": 0, "row": 0, "colour": "a1"}, {"label": "Varicella", "col": 1, "row": 0, "colour": "a1"}, {"label": "BCG", "col": 2, "row": 0, "colour": "a1"},
             {"label": "Oral rotavirus", "col": 0, "row": 1, "colour": "a3"}, {"label": "Nasal flu", "col": 1, "row": 1, "colour": "a3"}, {"label": "Yellow fever", "col": 2, "row": 1, "colour": "a3"},
             {"label": "Avoid in pregnancy and significant immunosuppression", "col": 0, "row": 2, "cs": 3, "colour": "bad"}])

B.mk("u11-16", "pha-vaccine-safety", "radial", "Giving a vaccine safely",
     "The Green Book is the national reference.",
     "A vaccination in the centre with five requirements: valid consent; correct product and dose; record keeping; cold chain 2 to 8 °C with daily checks; anaphylaxis training and adrenaline available.",
     ["Consent.", "Right product.", "Records.", "Cold chain.", "Anaphylaxis ready."],
     terms=["Valid consent", "record keeping", "2 to 8°C", "adrenaline available", "Green Book"],
     count=6, inward=True, centre={"label": "Vaccinate"},
     arms=spread([{"label": "Consent"}, {"label": "Right product, dose"}, {"label": "Record"}, {"label": "Cold chain", "note": "2–8 °C"}, {"label": "Adrenaline ready"}]))

# u11-17
table("u11-17", "pha-antimalarial-timing", "Antimalarial start and stop times",
      "Fever up to a year after a malaria area needs urgent testing.",
      "Three antimalarials. Atovaquone-proguanil: start 1 to 2 days before, continue 7 days after. Doxycycline: 1 to 2 days before, 4 weeks after; photosensitivity. Mefloquine: 2 to 3 weeks before, 4 weeks after.",
      ["Atovaquone-proguanil: 1–2 d / 7 d.", "Doxycycline: 1–2 d / 4 wk.", "Mefloquine: 2–3 wk / 4 wk."],
      ["atovaquone-proguanil", "continue 7 days after", "doxycycline", "mefloquine"],
      [("Atovaquone-proguanil", "1–2 days before → 7 days after"), ("Doxycycline", "1–2 days before → 4 weeks after"), ("Mefloquine", "2–3 weeks before → 4 weeks after")])

B.mk("u11-17", "pha-travel-checklist", "radial", "Travel health checklist",
     "Refer complex travellers (pregnancy, immunosuppression) to a travel clinic.",
     "Travel advice in the centre with six items: malaria bite prevention (DEET, cover up, nets); chemoprophylaxis; vaccines (hepatitis A, typhoid; yellow fever at registered centres); food and water hygiene and oral rehydration; medicines in hand luggage with a prescription copy and CD rules; chronic conditions and time zones (insulin).",
     ["Bite prevention.", "Chemoprophylaxis.", "Vaccines.", "Diarrhoea.", "Medicines.", "Time zones."],
     terms=["DEET", "Chemoprophylaxis", "yellow fever", "oral rehydration", "hand luggage", "time zones"],
     count=7, centre={"label": "Before travel"},
     arms=spread([{"label": "Bites", "note": "DEET, nets"}, {"label": "Antimalarial"}, {"label": "Vaccines"}, {"label": "Food, water, ORS"}, {"label": "Medicines in hand luggage"}, {"label": "Time zones", "note": "insulin"}]))

R = [("u11-01", "bio-gram-walls", "Gram walls"),
     ("u11-01", "med-bacteria-id", "Identifying bacteria"),
     ("u11-02", "nurs-antibiotic-groups", "Antibiotic groups"),
     ("u11-03", "bio-resistance-selection", "Resistance selection"),
     ("u11-04", "nurs-abx-review", "48–72 hour review"),
     ("u11-05", "med-abx-choice", "Choosing an antibiotic"),
     ("u11-05", "med-penicillin-label", "Penicillin allergy label"),
     ("u11-06", "med-uti-tree", "Diagnosing UTI by group"),
     ("u11-06", "med-uti-pyelo", "Cystitis or pyelonephritis"),
     ("u11-07", "med-feverpain", "FeverPAIN, worked"),
     ("u11-09", "med-sepsis-hour", "The first hour"),
     ("u11-10", "nurs-cdiff-pathway", "How C. difficile develops"),
     ("u11-11", "med-tb-ripe", "Treating TB"),
     ("u11-12", "med-viral-fungal-skin", "Shingles, tinea, scabies"),
     ("u11-14", "med-hiv-prevention", "Treatment as prevention"),
     ("u11-15", "nurs-bbv-compare", "HBV, HCV, HIV compared"),
     ("u11-15", "med-hbv-serology", "Hepatitis B serology"),
     ("u11-16", "med-imms-timeline", "UK schedule"),
     ("u11-16", "med-vaccine-contra", "Vaccine contraindications"),
     ("u11-17", "med-travel-fever", "Fever after travel")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
