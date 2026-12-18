"""Pharmacy 6, pharmaceutical calculations."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u06")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def worked(lesson, id, title, caption, alt, desc, terms, steps, colours=("muted", "a1", "a3", "good")):
    """A left-to-right worked calculation: one block per step."""
    n = len(steps)
    blocks = []
    for i, (label, note) in enumerate(steps):
        c = colours[min(i, len(colours) - 1)] if i < n - 1 else "good"
        b = {"label": label, "col": i, "row": 0, "colour": c}
        if note:
            b["note"] = note
        blocks.append(b)
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
         cols=n, rows=1, cover=True, rowH=120, blocks=blocks)


# u06-01
B.mk("u06-01", "pha-mass-ladder", "process", "The mass ladder",
     "Each step is a factor of 1,000; two steps is 1,000,000.",
     "A chain of units, each 1,000 times smaller than the last: kilogram; gram; milligram; microgram; nanogram. Going down multiplies by 1,000; going up divides.",
     ["kg.", "g.", "mg.", "microgram.", "nanogram."],
     terms=["1 kilogram (kg) = 1,000 grams", "1 microgram = 1,000 nanograms", "factor of 1,000,000"],
     kind="chain", end="× 1,000 each step down",
     steps=[{"label": "kg"}, {"label": "g", "note": "× 1,000"}, {"label": "mg", "note": "× 1,000"}, {"label": "micrograms", "note": "× 1,000"}, {"label": "nanograms", "note": "× 1,000"}])

B.mk("u06-01", "pha-unit-writing", "blocks", "Writing doses safely",
     "500 micrograms is safer than 0.5 mg in many settings.",
     "Three rules with the error each prevents. Write micrograms, nanograms and units in full: µg is misread as mg, U as 0. Use a leading zero: .5 mg can be read as 5 mg; write 0.5 mg. Never a trailing zero: 5.0 mg can be read as 50 mg; write 5 mg.",
     ["Units in full.", "Leading zero.", "No trailing zero."],
     terms=["leading zero", "trailing zero", "in full", "500 micrograms is safer than 0.5 mg"],
     cols=3, rows=3, cover=True, rowH=56, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "Rule", "col": 0, "row": 0, "colour": "muted"}, {"label": "Unsafe", "col": 1, "row": 0, "colour": "bad"}, {"label": "Safe", "col": 2, "row": 0, "colour": "good"},
             {"label": "Leading zero", "col": 0, "row": 1, "colour": "muted"}, {"label": ".5 mg → read as 5", "col": 1, "row": 1, "colour": "bad"}, {"label": "0.5 mg", "col": 2, "row": 1, "colour": "good"},
             {"label": "No trailing zero", "col": 0, "row": 2, "colour": "muted"}, {"label": "5.0 mg → read as 50", "col": 1, "row": 2, "colour": "bad"}, {"label": "5 mg", "col": 2, "row": 2, "colour": "good"}])

# u06-02
B.mk("u06-02", "pha-rounding-rules", "blocks", "Rounding, worked",
     "Keep full precision through the working; round only the final answer.",
     "Three examples. 12.35 to one decimal place is 12.4 (second decimal 5, round up). 12.34 to one decimal place is 12.3. 0.004567 to two significant figures is 0.0046 (count from the first non-zero digit).",
     ["12.35 → 12.4.", "12.34 → 12.3.", "0.004567 → 0.0046."],
     terms=["12.35 becomes 12.4", "12.34 becomes 12.3", "0.004567", "0.0046"],
     cols=3, rows=2, cover=True, rowH=70,
     blocks=[{"label": "12.35", "note": "1 d.p.", "col": 0, "row": 0, "colour": "muted"},
             {"label": "12.34", "note": "1 d.p.", "col": 1, "row": 0, "colour": "muted"},
             {"label": "0.004567", "note": "2 s.f.", "col": 2, "row": 0, "colour": "muted"},
             {"label": "12.4", "col": 0, "row": 1, "colour": "a1"},
             {"label": "12.3", "col": 1, "row": 1, "colour": "a1"},
             {"label": "0.0046", "col": 2, "row": 1, "colour": "a1"}])

B.mk("u06-02", "pha-rounding-practice", "radial", "Rounding a real dose",
     "Never round a dose above a maximum.",
     "A calculated dose in the centre with four checks: can the device measure it (oral syringes in 0.1 or 0.2 mL; a 5 mL spoon can't measure 3.8 mL); does rounding take it above a maximum; is dose banding allowed under a local protocol; did you follow the precision asked for?",
     ["Measurable?", "Below maximum?", "Banding protocol?", "Precision asked?"],
     terms=["oral syringe", "Dose banding", "above a maximum", "to one decimal place"],
     count=5, inward=True, centre={"label": "Round it?"},
     arms=spread([{"label": "Measurable?", "note": "0.1 or 0.2 mL"}, {"label": "Under maximum?"}, {"label": "Banding protocol?"}, {"label": "Precision asked?"}], 45))

# u06-03
worked("u06-03", "pha-proportion-worked", "Proportion, worked: a suspension",
       "Want ÷ got × what it's in.",
       "Four steps for 400 mg from 250 mg in 5 mL: same units in the same positions; estimate (a bit less than twice 5 mL); calculate 400 × 5 ÷ 250; answer 8 mL, close to the estimate.",
       ["Line up.", "Estimate.", "Calculate.", "8 mL."],
       ["250 mg in 5 mL", "400 × 5 ÷ 250 = 8 mL", "what you want ÷ what you've got"],
       [("Have 250 mg in 5 mL", "want 400 mg"), ("Estimate", "under 10 mL"), ("400 ÷ 250 × 5", None), ("8 mL", "matches estimate")])

worked("u06-03", "pha-proportion-injection", "Proportion, worked: an injection",
       "Estimate first; if the answer is far off, recheck which number is on top.",
       "Four steps for 30 mg from 40 mg in 2 mL: identify; estimate three-quarters of 2 mL; calculate 30 ÷ 40 × 2; answer 1.5 mL.",
       ["40 mg in 2 mL.", "Three-quarters.", "30 ÷ 40 × 2.", "1.5 mL."],
       ["40 mg in 2 mL", "30 ÷ 40 × 2 = 1.5 mL", "three-quarters"],
       [("40 mg in 2 mL", "dose 30 mg"), ("Estimate", "¾ of 2 mL"), ("30 ÷ 40 × 2", None), ("1.5 mL", "matches")])

# u06-04
B.mk("u06-04", "pha-percent-types", "blocks", "Three kinds of percentage",
     "For w/v: multiply the percentage by 10 to get mg/mL.",
     "Three kinds. w/v: grams per 100 mL (solutions, injections); 1% = 10 mg/mL. w/w: grams per 100 g (creams, ointments). v/v: mL per 100 mL (liquids in liquids, such as ethanol).",
     ["w/v: g per 100 mL.", "w/w: g per 100 g.", "v/v: mL per 100 mL."],
     terms=["w/v", "w/w", "v/v", "1% w/v = 1 g in 100 mL = 10 mg/mL"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "w/v", "note": "g per 100 mL", "col": 0, "row": 0, "colour": "a1"},
             {"label": "w/w", "note": "g per 100 g", "col": 1, "row": 0, "colour": "a3"},
             {"label": "v/v", "note": "mL per 100 mL", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Solutions: 1% = 10 mg/mL", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Creams, ointments", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Ethanol mixtures", "col": 2, "row": 1, "colour": "a4"}])

B.mk("u06-04", "pha-percent-products", "blocks", "Percentages in real products",
     "Multiply the % w/v by 10 to get mg/mL, and by 10 again for g/L.",
     "Four products. Sodium chloride 0.9% w/v: 9 mg/mL, 9 g per litre. Glucose 5% w/v: 50 g per litre. Glucose 10%: 100 g per litre. Hydrocortisone 1% w/w: 1 g in 100 g, so a 30 g tube holds 300 mg.",
     ["NaCl 0.9%: 9 g/L.", "Glucose 5%: 50 g/L.", "Glucose 10%: 100 g/L.", "HC 1%: 300 mg in 30 g."],
     terms=["Sodium chloride 0.9% w/v contains 9 g per litre", "Glucose 5% w/v contains 50 g per litre", "300 mg"],
     cols=2, rows=4, cover=True, rowH=54, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "Sodium chloride 0.9% w/v", "col": 0, "row": 0, "colour": "a1"}, {"label": "9 mg/mL · 9 g/L", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Glucose 5% w/v", "col": 0, "row": 1, "colour": "a3"}, {"label": "50 g/L", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Glucose 10% w/v", "col": 0, "row": 2, "colour": "a3"}, {"label": "100 g/L", "col": 1, "row": 2, "colour": "a3"},
             {"label": "Hydrocortisone 1% w/w, 30 g", "col": 0, "row": 3, "colour": "a4"}, {"label": "0.3 g = 300 mg", "col": 1, "row": 3, "colour": "a4"}])

# u06-05
B.mk("u06-05", "pha-ratio-convert", "blocks", "Converting ratio strengths",
     "mg/mL = 1,000 ÷ ratio; % = 100 ÷ ratio.",
     "Three ratios converted. 1 in 1,000: 1 mg/mL, 0.1%. 1 in 5,000: 0.2 mg/mL, 0.02%. 1 in 10,000: 0.1 mg/mL (100 micrograms/mL), 0.01%.",
     ["1 in 1,000: 1 mg/mL.", "1 in 5,000: 0.2 mg/mL.", "1 in 10,000: 0.1 mg/mL."],
     terms=["1 in 1,000", "1 in 5,000", "1 in 10,000", "divide 1,000 by the ratio number"],
     cols=3, rows=4, cover=True, rowH=54, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "Ratio", "col": 0, "row": 0, "colour": "muted"}, {"label": "mg/mL (1,000 ÷)", "col": 1, "row": 0, "colour": "muted"}, {"label": "% (100 ÷)", "col": 2, "row": 0, "colour": "muted"},
             {"label": "1 in 1,000", "col": 0, "row": 1, "colour": "a1"}, {"label": "1", "col": 1, "row": 1, "colour": "a1"}, {"label": "0.1%", "col": 2, "row": 1, "colour": "a1"},
             {"label": "1 in 5,000", "col": 0, "row": 2, "colour": "a3"}, {"label": "0.2", "col": 1, "row": 2, "colour": "a3"}, {"label": "0.02%", "col": 2, "row": 2, "colour": "a3"},
             {"label": "1 in 10,000", "col": 0, "row": 3, "colour": "a4"}, {"label": "0.1 (100 micrograms)", "col": 1, "row": 3, "colour": "a4"}, {"label": "0.01%", "col": 2, "row": 3, "colour": "a4"}])

B.mk("u06-05", "pha-adrenaline-strengths", "blocks", "Two adrenaline strengths: a known hazard",
     "Mixing them up has caused serious harm: read the mg/mL label.",
     "Two products tenfold apart. 1 mg/mL (1 in 1,000): used for IM anaphylaxis. 100 micrograms/mL (1 in 10,000): ten times weaker, used for cardiac arrest. Also: ppm to percentage, divide by 10,000 (10 ppm = 0.001%).",
     ["1 mg/mL = 1 in 1,000.", "100 micrograms/mL = 1 in 10,000.", "Tenfold apart."],
     terms=["Adrenaline injection", "1 mg/mL (1 in 1,000)", "100 micrograms/mL (1 in 10,000)", "10 ppm is 0.001%"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "1 mg/mL", "note": "1 in 1,000", "col": 0, "row": 0, "colour": "a2"},
             {"label": "100 micrograms/mL", "note": "1 in 10,000", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Tenfold difference: check mg/mL every time", "col": 0, "row": 1, "cs": 2, "colour": "bad"}])

# u06-06
worked("u06-06", "pha-mmol-worked", "Millimoles, worked",
       "Each NaCl gives one sodium, so mmol NaCl = mmol Na⁺.",
       "Sodium in 1 litre of sodium chloride 0.9%: 9 g = 9,000 mg; Mr of NaCl 58.5; 9,000 ÷ 58.5 = 154 mmol of NaCl; so 154 mmol of sodium.",
       ["9,000 mg.", "Mr 58.5.", "154 mmol.", "154 mmol Na⁺."],
       ["mmol = mg ÷ Mr", "NaCl"],
       [("0.9% × 1 L", "9 g = 9,000 mg"), ("Mr NaCl", "58.5"), ("9,000 ÷ 58.5", "= 154 mmol"), ("154 mmol Na⁺", "per litre")])

B.mk("u06-06", "pha-meq-valency", "blocks", "mmol and mEq",
     "UK products are labelled in mmol; mEq appears in older and international sources.",
     "mEq = mmol × valency. Sodium and potassium (valency 1): 1 mmol = 1 mEq. Calcium and magnesium (valency 2): 1 mmol = 2 mEq. Calcium chloride gives two chloride ions per unit.",
     ["Na⁺, K⁺: 1 mmol = 1 mEq.", "Ca²⁺, Mg²⁺: 1 mmol = 2 mEq."],
     terms=["mEq = mmol × valency", "monovalent", "divalent", "CaCl₂"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Na⁺, K⁺", "note": "1 mmol = 1 mEq", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Ca²⁺, Mg²⁺", "note": "1 mmol = 2 mEq", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Concentrated potassium: restricted, high-risk; use ready-made infusions", "col": 0, "row": 1, "cs": 2, "colour": "bad"}])

# u06-07
worked("u06-07", "pha-dilution-worked", "Dilution, worked",
       "C1 × V1 = C2 × V2: the drug before equals the drug after.",
       "25 mL of 4% made up to 200 mL: C2 = C1 × V1 ÷ V2 = 4 × 25 ÷ 200 = 0.5%. Label with the final strength.",
       ["C1V1 = C2V2.", "4 × 25 ÷ 200.", "0.5%."],
       ["C1 × V1 = C2 × V2", "4 × 25 ÷ 200 = 0.5%"],
       [("25 mL of 4%", "to 200 mL"), ("C2 = C1V1 ÷ V2", None), ("4 × 25 ÷ 200", None), ("0.5%", "label final strength")])

B.mk("u06-07", "pha-serial-dilution", "process", "Successive dilutions multiply",
     "Make up 'to' a final volume, not 'with' a volume of diluent.",
     "A chain: a 1 in 50 stock; diluted 1 in 10 (1 part made up to 10 parts); gives 1 in 500 (50 × 10).",
     ["1 in 50.", "Dilute 1 in 10.", "1 in 500."],
     terms=["1 in 50", "1 in 500", "Successive dilutions multiply", "Make up \"to\" a final volume"],
     kind="chain", end="1 in 500",
     steps=[{"label": "Stock 1 in 50"}, {"label": "× 1 in 10", "note": "1 part to 10"}, {"label": "1 in 500", "note": "50 × 10"}])

# u06-08
B.mk("u06-08", "pha-alligation", "blocks", "Alligation, worked",
     "Check by recalculating: 15 + 5 = 20 g in 400 g = 5%.",
     "Make 400 g of 5% from 10% and 2%. Parts of 10% = 5 − 2 = 3; parts of 2% = 10 − 5 = 5; 8 parts in all. 10%: 3/8 × 400 = 150 g. 2%: 5/8 × 400 = 250 g.",
     ["Differences: 3 and 5.", "150 g of 10%.", "250 g of 2%.", "Check: 20 g in 400 g."],
     terms=["Alligation", "parts of 10% = 5 − 2 = 3", "150 g", "250 g", "20 g in 400 g"],
     cols=3, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "10%", "col": 0, "row": 0, "colour": "a2"}, {"label": "target 5%", "col": 1, "row": 0, "colour": "muted"}, {"label": "2%", "col": 2, "row": 0, "colour": "a1"},
             {"label": "5 − 2 = 3 parts", "col": 0, "row": 1, "colour": "a2"}, {"label": "8 parts", "col": 1, "row": 1, "colour": "muted"}, {"label": "10 − 5 = 5 parts", "col": 2, "row": 1, "colour": "a1"},
             {"label": "150 g", "col": 0, "row": 2, "colour": "a2"}, {"label": "check: 20 g in 400 g", "col": 1, "row": 2, "colour": "good"}, {"label": "250 g", "col": 2, "row": 2, "colour": "a1"}])

worked("u06-08", "pha-mixing-worked", "Diluting an ointment, worked",
       "Amount of drug in each part, add, divide by total.",
       "100 g of 4% ointment mixed with 300 g of plain base: drug 4 g; total 400 g; strength 4 ÷ 400 = 1%.",
       ["4 g drug.", "400 g total.", "1%."],
       ["100 g of 4% ointment", "300 g of plain base", "4 g in 400 g, which is 1%"],
       [("100 g of 4%", "= 4 g drug"), ("+ 300 g base", "0 g drug"), ("4 g in 400 g", None), ("1%", None)])

# u06-09
B.mk("u06-09", "pha-dose-checks", "radial", "Five checks on any dose",
     "More than four tablets per dose prompts a recheck.",
     "A dose in the centre with five checks: per dose or per day; against the BNF usual and maximum for indication, age, kidney function; a sensible number of tablets; measurable with the product; recorded with volume and strength so another person can check.",
     ["Per dose or per day.", "BNF range.", "Sensible tablets.", "Measurable.", "Recorded."],
     terms=["per dose or per day", "maximum doses in the current BNF", "More than four tablets", "measured"],
     count=6, inward=True, centre={"label": "Dose"},
     arms=spread([{"label": "Per dose or day?"}, {"label": "BNF range?"}, {"label": "≤ 4 tablets?"}, {"label": "Measurable?"}, {"label": "Recorded?"}]))

worked("u06-09", "pha-ampoule-worked", "Volume and ampoules, worked",
       "Record the dose, volume and product strength together.",
       "150 mg from 100 mg in 2 mL ampoules: volume 150 ÷ 100 × 2 = 3 mL; each ampoule holds 2 mL, so two ampoules, discarding 1 mL.",
       ["3 mL.", "Two ampoules.", "Discard 1 mL."],
       ["100 mg in 2 mL ampoules", "two ampoules", "Volume = dose ÷ concentration"],
       [("150 mg from 100 mg/2 mL", None), ("150 ÷ 100 × 2", "= 3 mL"), ("2 mL per ampoule", "need 2"), ("2 ampoules", "discard 1 mL")])

# u06-10
worked("u06-10", "pha-weight-dose-worked", "Weight-based dose, worked",
       "Illustrative numbers. Always check against the adult maximum.",
       "7 mg/kg for a 60 kg patient from a 40 mg/mL injection: dose 7 × 60 = 420 mg; volume 420 ÷ 40 = 10.5 mL; check against any maximum.",
       ["7 × 60 = 420 mg.", "420 ÷ 40 = 10.5 mL.", "Check maximum."],
       ["Dose = mg/kg × weight in kg", "volume = dose ÷ concentration", "maximum"],
       [("7 mg/kg × 60 kg", "= 420 mg"), ("÷ 40 mg/mL", "= 10.5 mL"), ("Below maximum?", "check BNF"), ("10.5 mL", None)])

B.mk("u06-10", "pha-ibw-devine", "blocks", "Ideal body weight (Devine), worked",
     "Which weight to use is drug-specific: follow the BNF, SPC or local guideline.",
     "Devine IBW: men 50 kg, women 45.5 kg, plus 2.3 kg per inch over 5 feet. Worked: a woman 5 feet 6 inches: 45.5 + 6 × 2.3 = 59.3 kg.",
     ["Men 50, women 45.5.", "+ 2.3 kg per inch.", "5′6″ woman: 59.3 kg."],
     terms=["Devine formula", "men 50 kg, women 45.5 kg", "2.3 kg for each inch over 5 feet"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Base", "note": "men 50 kg; women 45.5 kg", "col": 0, "row": 0, "colour": "muted"},
             {"label": "+ 2.3 kg per inch", "note": "over 5 feet", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Woman 5′6″", "note": "45.5 + 13.8 = 59.3 kg", "col": 2, "row": 0, "colour": "good"}])

# u06-11
worked("u06-11", "pha-bsa-worked", "BSA dose, worked",
       "Specialist calculation: chemotherapy is banded or capped and independently checked.",
       "Mosteller BSA for 160 cm and 57.6 kg: √(160 × 57.6 ÷ 3,600) = √2.56 = 1.6 m². Dose at 75 mg/m²: 75 × 1.6 = 120 mg.",
       ["√(h × w ÷ 3,600).", "1.6 m².", "× 75 mg/m².", "120 mg."],
       ["Mosteller", "75 mg/m²", "120 mg", "3,600"],
       [("160 cm, 57.6 kg", None), ("√(160 × 57.6 ÷ 3,600)", "= √2.56"), ("BSA 1.6 m²", "× 75 mg/m²"), ("120 mg", None)])

B.mk("u06-11", "pha-bsa-limits", "blocks", "Why BSA, and its limits",
     "A unit should use one formula consistently.",
     "Why: BSA tracks blood volume, metabolic rate and kidney function better than weight, so it's used for narrow-range drugs like cytotoxics. Limits: formulas differ (Mosteller, Du Bois, Haycock for children); in very obese patients some protocols cap BSA (for example at 2.0 m²).",
     ["Tracks physiology.", "Formulas differ.", "Caps in obesity."],
     terms=["cytotoxics", "Du Bois", "Haycock", "2.0 m²"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Why", "note": "tracks blood volume, metabolism", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Formulas differ", "note": "Mosteller, Du Bois, Haycock", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Obesity", "note": "cap, e.g. 2.0 m²", "col": 2, "row": 0, "colour": "a2"}])

# u06-12
B.mk("u06-12", "pha-child-dose-method", "process", "Working out a child's dose",
     "Don't scale adult doses by age (Young's or Clark's rule).",
     "A chain: current measured weight; BNFC dose for age band and indication (mg/kg or BSA); calculate; check it doesn't exceed the adult dose; choose a strength giving a sensible volume for an oral syringe; double-check decimals.",
     ["Measured weight.", "BNFC dose.", "Calculate.", "≤ adult dose.", "Measurable volume.", "Double-check."],
     terms=["BNFC", "Young's rule", "adult dose", "tenfold errors", "oral syringe"],
     kind="chain", end="double-check decimals: tenfold errors",
     steps=[{"label": "Measured weight"}, {"label": "BNFC dose", "note": "age band"}, {"label": "Calculate"}, {"label": "≤ adult dose?"}, {"label": "Sensible volume"}])

B.mk("u06-12", "pha-tenfold-error", "blocks", "How a tenfold error happens",
     "A misplaced decimal point changes a dose tenfold.",
     "Illustrative. Intended: 1.5 mL. Decimal missed: 15 mL, ten times too much. Decimal moved: 0.15 mL, ten times too little. Prevent: estimate first, double-check decimals, choose a strength giving a sensible volume.",
     ["Intended 1.5 mL.", "15 mL: ×10.", "0.15 mL: ÷10."],
     terms=["tenfold errors", "double-check decimals", "sensible volume"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "0.15 mL", "note": "÷ 10: underdose", "col": 0, "row": 0, "colour": "a2"},
             {"label": "1.5 mL", "note": "intended", "col": 1, "row": 0, "colour": "good"},
             {"label": "15 mL", "note": "× 10: overdose", "col": 2, "row": 0, "colour": "bad"}])

# u06-13
B.mk("u06-13", "pha-quantity-worked", "blocks", "Quantities to supply, worked",
     "For controlled drugs, write the quantity in words and figures.",
     "Three examples. Liquid: 5 mL four times a day for 7 days = 140 mL. Inhaler: 200 doses ÷ 4 puffs a day = 50 days. Reducing course: 4, 3, 2, 1 tablets daily for 3 days each = (4 + 3 + 2 + 1) × 3 = 30 tablets.",
     ["140 mL.", "50 days.", "30 tablets."],
     terms=["5 mL four times a day for 7 days is 140 mL", "200-dose inhaler", "(4 + 3 + 2 + 1) × 3 = 30 tablets"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "5 mL qds × 7 days", "col": 0, "row": 0, "colour": "muted"},
             {"label": "200-dose inhaler, 2 puffs bd", "col": 1, "row": 0, "colour": "muted"},
             {"label": "Reducing 4-3-2-1, 3 days each", "col": 2, "row": 0, "colour": "muted"},
             {"label": "5 × 4 × 7 = 140 mL", "col": 0, "row": 1, "colour": "a1"},
             {"label": "200 ÷ 4 = 50 days", "col": 1, "row": 1, "colour": "a3"},
             {"label": "10 × 3 = 30 tablets", "col": 2, "row": 1, "colour": "a4"}])

B.mk("u06-13", "pha-ftu", "blocks", "Fingertip units",
     "One FTU (about 0.5 g) covers about two adult palms.",
     "One fingertip unit: a line of cream from the tip to the first crease of an adult finger, about 0.5 g, covering about two adult palms. Worked: an area of 8 palms twice daily for 14 days needs 4 FTU × 2 × 14 × 0.5 g = 56 g.",
     ["1 FTU ≈ 0.5 g.", "Covers 2 palms.", "8 palms bd × 14 d = 56 g."],
     terms=["fingertip units", "about 0.5 g", "two adult palms"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "1 FTU", "note": "≈ 0.5 g", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Covers 2 palms", "col": 1, "row": 0, "colour": "a3"},
             {"label": "8 palms bd × 14 d", "note": "4 × 2 × 14 × 0.5 = 56 g", "col": 2, "row": 0, "colour": "good"}])

# u06-14
worked("u06-14", "pha-ml-hour-worked", "mL per hour, worked",
       "Check backwards: at 125 mL/hour, 1 litre takes 8 hours.",
       "Rate = volume ÷ time. 1 litre over 8 hours = 1,000 ÷ 8 = 125 mL/hour. 100 mL over 30 minutes = 200 mL/hour.",
       ["1,000 ÷ 8.", "125 mL/hour.", "100 mL in 30 min = 200 mL/h."],
       ["1 litre over 8 hours is 125 mL/hour", "100 mL over 30 minutes is 200 mL/hour"],
       [("1,000 mL", "over 8 h"), ("1,000 ÷ 8", None), ("125 mL/h", "check: × 8 = 1 L"), ("100 mL in 30 min", "= 200 mL/h")])

worked("u06-14", "pha-drops-worked", "Drops per minute, worked",
       "Pumps are preferred for medicines and for anyone at risk from fluid overload.",
       "Drops/minute = volume × drop factor ÷ minutes. 1,000 mL over 8 hours with a 20 drops/mL set: 1,000 × 20 ÷ 480 = 41.7, about 42 drops a minute.",
       ["1,000 × 20.", "÷ 480 minutes.", "≈ 42 drops/min."],
       ["Drops/minute = volume (mL) × drop factor ÷ time (minutes)", "41.7", "20 drops/mL"],
       [("1,000 mL, 8 h", "20 drops/mL set"), ("1,000 × 20", "= 20,000 drops"), ("÷ 480 min", "= 41.7"), ("≈ 42 drops/min", None)])

# u06-15
worked("u06-15", "pha-mg-hour-worked", "Dose rate from pump rate, worked",
       "Dose rate = concentration × pump rate; pump rate = dose rate ÷ concentration.",
       "50 mg in 50 mL is 1 mg/mL; at 4 mL/hour that delivers 4 mg/hour. To give 6 mg/hour, run at 6 mL/hour.",
       ["1 mg/mL.", "× 4 mL/h.", "4 mg/h."],
       ["50 mg in 50 mL (1 mg/mL) at 4 mL/hour gives 4 mg/hour", "Pump rate = dose rate ÷ concentration"],
       [("50 mg in 50 mL", "= 1 mg/mL"), ("× 4 mL/h", None), ("4 mg/h", None), ("6 mg/h needed?", "run 6 mL/h")])

B.mk("u06-15", "pha-mcg-kg-min-worked", "process", "Micrograms/kg/minute, checked backwards",
     "Standard concentrations reduce calculation errors.",
     "A chain for a 70 kg patient on 1,600 micrograms/mL at 13.1 mL/hour: 13.1 × 1,600 = 20,960 micrograms/hour; ÷ 60 = 349 micrograms/minute; ÷ 70 kg = 4.99 micrograms/kg/minute, matching a prescription of 5.",
     ["× concentration.", "÷ 60.", "÷ weight.", "≈ 5."],
     terms=["13.1 mL/hour × 1,600 micrograms/mL", "20,960 micrograms/hour", "4.99 micrograms/kg/minute"],
     kind="chain", end="matches 5 micrograms/kg/min",
     steps=[{"label": "13.1 mL/h", "note": "× 1,600 micrograms/mL"}, {"label": "20,960 /h", "note": "÷ 60"}, {"label": "349 /min", "note": "÷ 70 kg"}, {"label": "4.99", "note": "micrograms/kg/min"}])

# u06-16
worked("u06-16", "pha-displacement-injection", "Displacement in a powder vial, worked",
       "Use the displacement value for the product in your hand: brands differ.",
       "A 1 g vial with displacement 0.8 mL, to give 100 mg/mL: final volume 1,000 ÷ 100 = 10 mL; diluent = 10 − 0.8 = 9.2 mL.",
       ["Final volume 10 mL.", "− 0.8 mL.", "Add 9.2 mL."],
       ["displacement of 0.8 mL", "add 9.2 mL", "Diluent to add = final volume − displacement volume"],
       [("1 g → 100 mg/mL", None), ("Final volume", "1,000 ÷ 100 = 10 mL"), ("− displacement", "0.8 mL"), ("Add 9.2 mL", None)])

worked("u06-16", "pha-displacement-suppository", "Displacement in suppositories, worked",
       "Make a few extra to allow for losses.",
       "Ten 1 g suppositories each with 200 mg of drug, displacement value 1.5: total drug 2 g; it displaces 2 ÷ 1.5 = 1.33 g of base; base needed 10 − 1.33 = 8.67 g.",
       ["2 g drug.", "Displaces 1.33 g.", "8.67 g base."],
       ["displacement value 1.5", "2 ÷ 1.5 = 1.33 g", "8.67 g of base"],
       [("10 × 1 g mould", "= 10 g"), ("Drug 2 g", "÷ 1.5 = 1.33 g"), ("10 − 1.33", None), ("8.67 g base", None)])

# u06-17
B.mk("u06-17", "pha-cg-age", "graph", "How age changes creatinine clearance",
     "Illustrative: a man of 70 kg with creatinine 100 micromol/L. The same creatinine means less clearance with age.",
     "Cockcroft–Gault creatinine clearance against age for a 70 kg man with serum creatinine 100 micromol/L. It falls in a straight line from about 103 mL/min at 20 to about 52 mL/min at 80. For a woman (constant 1.04 not 1.23) each value is about 15% lower.",
     ["Falls with age.", "80 years: ≈ 52 mL/min.", "Women ≈ 15% lower."],
     terms=["Cockcroft-Gault", "1.23 for men and 1.04 for women", "(140 − age)"],
     labelHalo=True, range={"x": [20, 90], "y": [0, 120]}, ticks=[[20, 30, 40, 50, 60, 70, 80, 90], [30, 60, 90, 120]], grid=[10, 30], height=[300, 280], xLabelBelow=True,
     axisLabels=["age (years)", "CrCl (mL/min)"],
     curves=[{"expr": "(140-x)*70*1.23/100", "domain": [20, 90], "colour": "a1", "width": 3, "label": "man", "labelAt": [36, 101]},
             {"expr": "(140-x)*70*1.04/100", "domain": [20, 90], "colour": "a2", "width": 3, "label": "woman", "labelAt": [34, 62]}],
     points=[{"x": 80, "y": 51.7, "label": "80: 52", "anchor": "start", "dx": 6, "dy": -10, "colour": "a1"}],
     checks=[{"type": "value", "expr": "(140-x)*70*1.23/100", "x": 80, "between": [51.5, 51.8], "name": "age 80"}])

B.mk("u06-17", "pha-crcl-or-egfr", "decision-tree", "CrCl or eGFR?",
     "MHRA advice. Dosing thresholds in SPCs are usually CrCl.",
     "Is it a DOAC, or a renally cleared narrow-therapeutic-index drug, or is the patient older or at an extreme of weight? If yes, use Cockcroft–Gault CrCl. If no, eGFR is usually acceptable.",
     ["DOAC, NTI, older, extreme weight: CrCl.", "Otherwise eGFR."],
     terms=["direct oral anticoagulants", "extremes of body weight", "narrow therapeutic index", "eGFR is normalised to 1.73 m²"],
     start="a", nodes={"a": {"q": "DOAC, narrow-index renal drug, older or extreme weight?", "yes": "c", "no": "e"},
                       "c": {"outcome": "Use CrCl (Cockcroft–Gault)", "tone": "warn"},
                       "e": {"outcome": "eGFR usually acceptable", "tone": "good"}})

# u06-18
B.mk("u06-18", "pha-reduce-or-extend", "blocks", "Reduce the dose or extend the interval",
     "Loading doses usually stay the same; maintenance doses fall with clearance.",
     "Two strategies. Dose reduction: same interval, smaller doses; steadier levels. Interval extension: same dose, less often; higher peaks, useful where peaks matter (aminoglycosides).",
     ["Reduce: steadier.", "Extend: keeps peaks."],
     terms=["Dose reduction keeps levels steadier", "interval extension keeps peaks higher", "aminoglycosides"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Reduce dose", "note": "same interval", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Extend interval", "note": "same dose", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Steadier levels", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Higher peaks: aminoglycosides", "col": 1, "row": 1, "colour": "a3"}])

B.mk("u06-18", "pha-triple-whammy", "radial", "The 'triple whammy'",
     "Together these three raise the risk of acute kidney injury.",
     "Acute kidney injury in the centre with three drugs: an ACE inhibitor; a diuretic; an NSAID.",
     ["ACE inhibitor.", "Diuretic.", "NSAID."],
     terms=["an ACE inhibitor, a diuretic and an NSAID", "acute kidney injury"],
     count=4, inward=True, centre={"label": "AKI risk"},
     arms=spread([{"label": "ACE inhibitor"}, {"label": "Diuretic"}, {"label": "NSAID"}], 90))

# u06-19
worked("u06-19", "pha-tdm-adjust-worked", "Adjusting a dose from a level, worked",
       "For linear drugs only, and following the drug's TDM guidance.",
       "Steady-state level 5 mg/L on 200 mg daily; target 7.5 mg/L. New dose = 200 × 7.5 ÷ 5 = 300 mg daily.",
       ["Level 5 on 200 mg.", "Target 7.5.", "200 × 7.5 ÷ 5.", "300 mg."],
       ["200 × 7.5 ÷ 5 = 300 mg daily", "linear kinetics"],
       [("5 mg/L on 200 mg", None), ("Target 7.5 mg/L", None), ("200 × 7.5 ÷ 5", None), ("300 mg daily", None)])

B.mk("u06-19", "pha-pk-equations", "blocks", "The PK equations in one place",
     "Steady state and washout both take about 4 to 5 half-lives.",
     "Five equations: k = 0.693 ÷ t½; CL = k × Vd; loading dose = target × Vd ÷ F; maintenance rate = CL × target ÷ F; C = C₀ × e^(−kt).",
     ["k = 0.693 ÷ t½.", "CL = k × Vd.", "LD = C × Vd ÷ F.", "MD = CL × C ÷ F.", "C = C₀e^(−kt)."],
     terms=["k = 0.693 ÷ t½", "Clearance (CL) = k × Vd", "Loading dose", "Maintenance dose rate", "C = C₀ × e^(−kt)"],
     cols=2, rows=3, cover=True, rowH=70,
     blocks=[{"label": "k = 0.693 ÷ t½", "col": 0, "row": 0, "colour": "a1"},
             {"label": "CL = k × Vd", "col": 1, "row": 0, "colour": "a1"},
             {"label": "LD = target × Vd ÷ F", "col": 0, "row": 1, "colour": "a3"},
             {"label": "MD = CL × target ÷ F", "col": 1, "row": 1, "colour": "a3"},
             {"label": "C = C₀ × e^(−kt) · steady state in 4–5 half-lives", "col": 0, "row": 2, "cs": 2, "colour": "muted"}])

# u06-20
B.mk("u06-20", "pha-calc-method", "process", "A method for every calculation question",
     "Answers are numerical: units and decimal places matter.",
     "A chain: read the question twice (per dose or per day? mg or micrograms? which weight?); convert units first; estimate the answer's size; calculate with units at every step; check against the estimate; give the unit and precision asked.",
     ["Read twice.", "Convert.", "Estimate.", "Calculate.", "Check.", "Answer as asked."],
     terms=["Read the whole question twice", "Write the units at every step", "Estimate the answer's size", "unit and precision asked for"],
     kind="chain", end="unit and precision as asked",
     steps=[{"label": "Read twice"}, {"label": "Convert units"}, {"label": "Estimate"}, {"label": "Calculate"}, {"label": "Check"}])

B.mk("u06-20", "pha-calc-traps", "blocks", "Common traps in calculation questions",
     "Most wrong answers come from reading, not arithmetic.",
     "Four traps: per dose versus per day; mg versus micrograms (a factor of 1,000); which weight (actual, ideal, adjusted); decimal places asked for.",
     ["Per dose or day.", "mg or micrograms.", "Which weight.", "Precision."],
     terms=["per dose or per day", "mg or micrograms", "which weight", "decimal places"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Per dose or per day?", "note": "×4 error", "col": 0, "row": 0, "colour": "a2"},
             {"label": "mg or micrograms?", "note": "×1,000 error", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Which weight?", "note": "actual, ideal, adjusted", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Decimal places?", "note": "as asked", "col": 1, "row": 1, "colour": "a4"}])

R = [("u06-01", "nurs-insulin-units-error", "Why 'units' is always written in full"),
     ("u06-07", "chem-dilution", "Dilution keeps the moles"),
     ("u06-12", "med-paeds-rx-checks", "Prescribing for a child"),
     ("u06-14", "nurs-infusion-devices", "Infusion devices"),
     ("u06-17", "med-cockcroft-gault", "Cockcroft–Gault, worked"),
     ("u06-18", "med-renal-drug-groups", "Drugs and kidneys"),
     ("u06-18", "pha-load-maint-renal", "What renal impairment changes"),
     ("u06-19", "pha-loading-worked", "Loading and maintenance, worked"),
     ("u06-19", "pha-half-lives-left", "What's left after each half-life")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
