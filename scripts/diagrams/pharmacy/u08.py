"""Pharmacy 8, respiratory therapeutics."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u08")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


# u08-01
B.mk("u08-01", "pha-air-mart", "process", "Asthma treatment from 12 years (NG245)",
     "SABA alone, without an inhaled corticosteroid, is no longer recommended.",
     "A chain: as-needed low-dose ICS/formoterol (AIR); low-dose MART (if highly symptomatic or with severe exacerbations); moderate-dose MART; still uncontrolled: check FeNO and eosinophils and refer for specialist care such as biologics.",
     ["AIR.", "Low-dose MART.", "Moderate-dose MART.", "Specialist."],
     terms=["AIR therapy", "low-dose MART", "moderate-dose MART", "biologics"],
     kind="chain", end="check adherence and technique before each step",
     steps=[{"label": "AIR", "note": "ICS/formoterol as needed"}, {"label": "Low-dose MART"}, {"label": "Moderate-dose MART"}, {"label": "Refer", "note": "FeNO, eosinophils"}])

B.mk("u08-01", "pha-poor-control", "blocks", "Signs of poor asthma control, and what to check",
     "More than 12 reliever inhalers a year is linked to asthma deaths.",
     "Signs: more reliever use than usual; night waking; limited activity; exacerbations needing oral steroids. Before stepping up check: adherence; inhaler technique; triggers; smoking; other conditions.",
     ["Reliever use ↑.", "Night waking.", "Check technique, adherence."],
     terms=["night waking", "more than 12 reliever inhalers a year", "National Review of Asthma Deaths", "inhaler technique"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Warning signs", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Check first", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Reliever use ↑ · night waking · limited activity · oral steroids · >12 relievers/year", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Adherence · technique · triggers · smoking · other conditions", "col": 1, "row": 1, "colour": "a1"}])

# u08-02
B.mk("u08-02", "pha-child-asthma-ages", "blocks", "Asthma treatment by age",
     "Share a written personalised action plan with the school.",
     "Three age bands. Under 5: trial of paediatric ICS, then review; refer if uncertain. 5 to 11: paediatric low-dose ICS with a SABA reliever; then MART (if the child can use the device) or add an LTRA; refer if uncontrolled. 12 and over: as adults.",
     ["Under 5: ICS trial.", "5–11: ICS + SABA, then MART or LTRA.", "12+: adult."],
     terms=["Under 5", "5 to 11", "12 and over", "LTRA"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Under 5", "note": "ICS trial, review; refer if unsure", "col": 0, "row": 0, "colour": "a1"},
             {"label": "5 to 11", "note": "low-dose ICS + SABA → MART or LTRA", "col": 1, "row": 0, "colour": "a3"},
             {"label": "12 and over", "note": "as adults: AIR, MART", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u08-02", "pha-child-inhaler-safety", "radial", "Children's inhalers: safety checks",
     "Montelukast: MHRA warning about neuropsychiatric effects.",
     "A child's asthma treatment in the centre with five checks: pMDI with a spacer (mask for the youngest); technique and which inhaler is which; height (high-dose ICS); montelukast sleep and mood changes; a written action plan shared with school.",
     ["Spacer.", "Technique.", "Height.", "Montelukast mood.", "Action plan."],
     terms=["spacer", "face mask", "growth", "montelukast", "personalised asthma action plan"],
     count=6, centre={"label": "Child with asthma"},
     arms=spread([{"label": "Spacer ± mask"}, {"label": "Which inhaler?"}, {"label": "Height", "note": "high-dose ICS"}, {"label": "Montelukast", "note": "sleep, mood"}, {"label": "Action plan", "note": "share with school"}]))

# u08-03
B.mk("u08-03", "pha-copd-inhaled", "decision-tree", "COPD inhaled treatment",
     "ICS raises pneumonia risk in COPD: use it for the right people and review.",
     "Asthmatic features? If yes, LABA plus ICS. If no, LAMA plus LABA. Still symptomatic or exacerbating on either? Triple therapy (LAMA, LABA, ICS), reviewed regularly.",
     ["Asthmatic features: LABA + ICS.", "Otherwise LAMA + LABA.", "Then triple."],
     terms=["asthmatic features", "LAMA plus a LABA", "LABA plus an ICS", "Triple therapy", "pneumonia"],
     start="a", nodes={"a": {"q": "Asthmatic features?", "yes": "b", "no": "ll"},
                       "b": {"q": "Controlled on LABA + ICS?", "yes": "ok", "no": "t"},
                       "ll": {"outcome": "LAMA + LABA (then triple)", "tone": "neutral"},
                       "ok": {"outcome": "Continue; review", "tone": "good"},
                       "t": {"outcome": "Triple therapy", "tone": "warn"}})

B.mk("u08-03", "pha-copd-foundations", "blocks", "COPD foundations, before any inhaler",
     "Stopping smoking is the single most effective intervention.",
     "Five foundations: stop smoking; pulmonary rehabilitation; vaccinations (influenza, pneumococcal); a self-management plan; optimise other conditions, with a short-acting bronchodilator for symptoms.",
     ["Stop smoking.", "Pulmonary rehab.", "Vaccines.", "Self-management.", "Comorbidities."],
     terms=["Stop smoking", "Pulmonary rehabilitation", "vaccinations", "self-management plan"],
     cols=5, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Stop smoking", "note": "most effective", "col": 0, "row": 0, "colour": "good"},
             {"label": "Pulmonary rehab", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Vaccines", "note": "flu, pneumococcal", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Self-management plan", "col": 3, "row": 0, "colour": "a4"},
             {"label": "SABA or SAMA", "note": "for symptoms", "col": 4, "row": 0, "colour": "a5"}])

# u08-04
B.mk("u08-04", "pha-pmdi-dpi-steps", "blocks", "pMDI and DPI technique side by side",
     "The breath is the opposite: slow and steady for a pMDI, quick and deep for a DPI.",
     "Two columns of steps. pMDI: shake; breathe out; seal lips; press and breathe in slowly over a few seconds; hold up to 10 seconds. DPI: load; breathe out away from the device; seal lips; breathe in quickly and deeply; hold. Don't shake a DPI or breathe into it.",
     ["pMDI: slow.", "DPI: fast.", "Both: hold breath."],
     terms=["shake, breathe out, seal lips", "breathe in quickly and deeply", "up to 10 seconds", "Don't shake or breathe into it"],
     cols=2, rows=5, cover=True, rowH=50, narrowGrid=True, narrowRowH=62,
     blocks=[{"label": "pMDI", "col": 0, "row": 0, "colour": "a1"}, {"label": "DPI", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Shake", "col": 0, "row": 1, "colour": "a1"}, {"label": "Load (don't shake)", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Breathe out, seal lips", "col": 0, "row": 2, "colour": "a1"}, {"label": "Breathe out away, seal lips", "col": 1, "row": 2, "colour": "a2"},
             {"label": "Press + slow, steady breath", "col": 0, "row": 3, "colour": "a1"}, {"label": "Quick, deep breath", "col": 1, "row": 3, "colour": "a2"},
             {"label": "Hold up to 10 s", "col": 0, "row": 4, "colour": "a1"}, {"label": "Hold", "col": 1, "row": 4, "colour": "a2"}])

B.mk("u08-04", "pha-device-choice", "radial", "Choosing an inhaler device",
     "pMDIs have a much larger carbon footprint than DPIs.",
     "Device choice in the centre with five factors: inspiratory flow; coordination; dexterity; one device type for all inhalers; carbon footprint. Prescribe by brand: devices aren't interchangeable.",
     ["Inspiratory flow.", "Coordination.", "Dexterity.", "One device type.", "Carbon."],
     terms=["inspiratory flow", "coordination", "dexterity", "Prescribe inhalers by brand", "carbon footprint"],
     count=6, inward=True, centre={"label": "Which device?"},
     arms=spread([{"label": "Inspiratory flow"}, {"label": "Coordination"}, {"label": "Dexterity"}, {"label": "Same type for all"}, {"label": "Carbon footprint"}]))

# u08-05
B.mk("u08-05", "pha-bronchodilator-table", "blocks", "Bronchodilators compared",
     "In asthma, a LABA must always be used with an inhaled corticosteroid.",
     "Four groups. SABA (salbutamol, terbutaline): quick relief; tremor, palpitations, low potassium. LABA (salmeterol, formoterol): formoterol's fast onset suits AIR and MART. SAMA and LAMA (ipratropium; tiotropium, umeclidinium, glycopyrronium): dry mouth, urinary retention, glaucoma; mainly COPD. Theophylline: narrow index, CYP1A2 interactions.",
     ["SABA.", "LABA.", "SAMA, LAMA.", "Theophylline."],
     terms=["SABAs", "LABAs", "SAMAs and LAMAs", "Theophylline", "formoterol has a fast onset"],
     cols=2, rows=4, cover=True, rowH=56, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "SABA: salbutamol", "col": 0, "row": 0, "colour": "a1"}, {"label": "Tremor, palpitations, K⁺ ↓", "col": 1, "row": 0, "colour": "a1"},
             {"label": "LABA: formoterol", "col": 0, "row": 1, "colour": "a3"}, {"label": "Fast onset: AIR, MART; always with ICS", "col": 1, "row": 1, "colour": "a3"},
             {"label": "LAMA: tiotropium", "col": 0, "row": 2, "colour": "a4"}, {"label": "Dry mouth, retention, glaucoma", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Theophylline", "col": 0, "row": 3, "colour": "a2"}, {"label": "Narrow index; CYP1A2", "col": 1, "row": 3, "colour": "a2"}])

B.mk("u08-05", "pha-theophylline-levels", "blocks", "What moves theophylline levels",
     "Narrow therapeutic index: monitor levels and toxicity.",
     "Two columns. Levels up: ciprofloxacin, clarithromycin (CYP1A2 inhibition); stopping smoking. Levels down: smoking (CYP1A2 induction).",
     ["Up: ciprofloxacin, clarithromycin, quitting.", "Down: smoking."],
     terms=["ciprofloxacin and clarithromycin raise levels", "smoking lowers them", "CYP1A2"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Level ↑ (toxicity)", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Level ↓", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Ciprofloxacin, clarithromycin; stopping smoking", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Smoking", "col": 1, "row": 1, "colour": "a1"}])

# u08-06
B.mk("u08-06", "pha-ics-adrs", "blocks", "ICS adverse effects: local and systemic",
     "Rinse the mouth and use a spacer; reduce to the lowest effective dose when controlled.",
     "Local: oral thrush, hoarseness. Systemic at higher doses: adrenal suppression; reduced growth in children; bone density loss; cataracts and glaucoma; pneumonia in COPD. High-dose users may need a steroid emergency card and sick-day advice.",
     ["Local: thrush, hoarseness.", "Systemic: adrenal, growth, bone, eyes, pneumonia."],
     terms=["oral thrush", "adrenal suppression", "steroid emergency card", "lowest effective dose"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Local", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Systemic (high doses)", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Thrush, hoarseness: rinse, spacer", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Adrenal, growth, bone, eyes, pneumonia: steroid card", "col": 1, "row": 1, "colour": "a2"}])

B.mk("u08-06", "pha-ics-bands", "blocks", "ICS dose bands",
     "Beclometasone products differ in potency (extra-fine is more potent): prescribe by brand.",
     "Three bands: low, moderate and high. Potency differs between drugs and devices, so check bands in the BNF and national guidance. Step down to the lowest effective dose after sustained control.",
     ["Low.", "Moderate.", "High.", "Step down."],
     terms=["low, moderate and high bands", "Beclometasone", "extra-fine particle", "prescribe by brand"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Low", "col": 0, "row": 0, "colour": "good"},
             {"label": "Moderate", "col": 1, "row": 0, "colour": "a3"},
             {"label": "High", "note": "steroid card?", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Bands differ by drug and device: check the BNF · extra-fine beclometasone is more potent", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

# u08-07
B.mk("u08-07", "pha-acute-asthma-tx", "process", "Treating acute asthma",
     "Follow up within 2 working days.",
     "A chain: salbutamol via spacer (repeated) or nebulised; oxygen to target saturations; oral prednisolone for at least 5 days; ipratropium for severe attacks in hospital; follow up within 2 working days (cause, technique, adherence, action plan).",
     ["Salbutamol.", "Oxygen.", "Prednisolone ≥ 5 days.", "Ipratropium if severe.", "Follow-up."],
     terms=["salbutamol via a spacer", "oral prednisolone for at least 5 days", "ipratropium", "within 2 working days"],
     kind="chain", end="follow up within 2 working days",
     steps=[{"label": "Salbutamol", "note": "spacer or neb"}, {"label": "Oxygen", "note": "to target"}, {"label": "Prednisolone", "note": "≥ 5 days"}, {"label": "Ipratropium", "note": "if severe"}])

B.mk("u08-07", "pha-copd-exac", "blocks", "COPD exacerbations",
     "Some people keep a rescue pack and tell their clinician when they start it.",
     "Three parts. Prednisolone: oral, 5 days. Antibiotics: when sputum is purulent or there are signs of infection (NICE NG114). Oxygen: lower target 88 to 92% in people at risk of hypercapnia.",
     ["Prednisolone 5 days.", "Antibiotic if purulent.", "O₂ target 88–92%."],
     terms=["oral prednisolone for 5 days", "purulent", "88 to 92%", "rescue pack"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Prednisolone", "note": "5 days", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Antibiotic", "note": "if purulent sputum", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Oxygen", "note": "target 88–92%", "col": 2, "row": 0, "colour": "a2"}])

# u08-08
B.mk("u08-08", "pha-rhinitis-steps", "decision-tree", "Treating allergic rhinitis",
     "Decongestant sprays for no more than 7 days: rebound congestion.",
     "Mild or intermittent symptoms? If yes, an oral second-generation antihistamine (cetirizine, loratadine, fexofenadine). If no (persistent or moderate to severe), a regular intranasal corticosteroid with correct technique; add an antihistamine if needed.",
     ["Mild: antihistamine.", "Persistent: nasal steroid."],
     terms=["second-generation antihistamine", "intranasal corticosteroid", "no more than 7", "rebound congestion"],
     start="a", nodes={"a": {"q": "Mild or intermittent?", "yes": "ah", "no": "ns"},
                       "ah": {"outcome": "Oral antihistamine", "tone": "good"},
                       "ns": {"outcome": "Regular nasal steroid ± antihistamine", "tone": "neutral"}})

B.mk("u08-08", "pha-rhinitis-refer", "radial", "When to refer rhinitis",
     "Check age limits of OTC products and decongestants with uncontrolled hypertension.",
     "Referral in the centre with five triggers: not controlled by treatment; one-sided symptoms or nosebleeds; nasal polyps; uncontrolled asthma; a contraindicating condition or medicine.",
     ["Uncontrolled.", "One-sided, nosebleeds.", "Polyps.", "Asthma.", "Contraindication."],
     terms=["one-sided symptoms or nosebleeds", "nasal polyps", "Uncontrolled asthma", "uncontrolled hypertension"],
     count=6, inward=True, centre={"label": "Refer"},
     arms=spread([{"label": "Uncontrolled"}, {"label": "One-sided", "note": "nosebleeds"}, {"label": "Nasal polyps"}, {"label": "Asthma uncontrolled"}, {"label": "Contraindication"}]))

# u08-09
B.mk("u08-09", "pha-autoinjector-rules", "blocks", "Adrenaline auto-injectors",
     "Symptoms can return: always call 999 after using one.",
     "Four rules: carry two at all times (MHRA); know how to use them; check expiry dates; after use, call 999 and say 'anaphylaxis' even if better.",
     ["Carry two.", "Know how.", "Check expiry.", "Call 999 after."],
     terms=["two auto-injectors at all times", "check expiry dates", "say \"anaphylaxis\""],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Carry two", "note": "always", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Know how", "note": "practise", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Check expiry", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Used one?", "note": "999: 'anaphylaxis'", "col": 1, "row": 1, "colour": "bad"}])

B.mk("u08-09", "pha-anaphylaxis-position", "decision-tree", "How to position someone in anaphylaxis",
     "Don't stand or walk: collapse can follow.",
     "Is breathing difficult? If yes, sit up. If no, lie flat with legs raised. Never stand or walk.",
     ["Breathing hard: sit up.", "Otherwise lie flat, legs up."],
     terms=["lie flat with legs raised", "sit up if breathing is difficult", "don't stand or walk"],
     start="a", nodes={"a": {"q": "Breathing difficult?", "yes": "s", "no": "l"},
                       "s": {"outcome": "Sit up", "tone": "neutral"},
                       "l": {"outcome": "Lie flat, legs raised", "tone": "good"}})

# u08-10
B.mk("u08-10", "pha-cough-refer", "radial", "Cough: when to refer",
     "NICE NG120: no antibiotic for most acute coughs.",
     "Referral in the centre with six triggers: cough over 3 weeks; coughing up blood; breathlessness or chest pain; unexplained weight loss; signs of pneumonia (high fever, fast breathing, confusion); children with breathing difficulty, high fever or poor feeding.",
     ["> 3 weeks.", "Blood.", "Breathless, chest pain.", "Weight loss.", "Pneumonia signs.", "Unwell child."],
     terms=["Cough over 3 weeks", "coughing up blood", "unexplained weight loss", "signs of pneumonia", "reduced feeding"],
     count=7, inward=True, centre={"label": "Refer"},
     arms=spread([{"label": "> 3 weeks"}, {"label": "Coughing blood"}, {"label": "Breathless, chest pain"}, {"label": "Weight loss"}, {"label": "Pneumonia signs"}, {"label": "Unwell child"}]))

B.mk("u08-10", "pha-cough-selfcare", "blocks", "Self-care and OTC cautions",
     "Codeine cough medicines are restricted and not for children.",
     "Self-care: honey (over 1 year), fluids, rest, paracetamol or ibuprofen. Expect a cough to last about 3 weeks, a cold 7 to 10 days. OTC cautions: decongestants with high blood pressure; sedating antihistamines in older people and drivers; codeine products restricted.",
     ["Honey, fluids, rest.", "Cough ~3 weeks.", "Decongestant: BP.", "Sedating: drivers."],
     terms=["Honey (for people over 1 year)", "about 3 weeks", "7 to 10 days", "Codeine-containing cough medicines"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Self-care", "note": "honey (> 1 year), fluids, rest", "col": 0, "row": 0, "colour": "good"},
             {"label": "How long", "note": "cough ~3 wk; cold 7–10 d", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Decongestants", "note": "not with high BP", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Sedating antihistamines", "note": "older people, drivers", "col": 1, "row": 1, "colour": "a3"}])

# u08-11
B.mk("u08-11", "pha-quit-options", "blocks", "Stop smoking treatments (NICE NG209)",
     "Very brief advice and referral to stop smoking services raise quit rates.",
     "Three options. Combination NRT: patch plus a fast-acting form; better than one product. Varenicline: start before the quit date; nausea, sleep disturbance; ask about mood. Nicotine e-cigarettes: with behavioural support. In pregnancy: NRT is an option; varenicline isn't recommended.",
     ["Combination NRT.", "Varenicline.", "E-cigarettes.", "Pregnancy: NRT."],
     terms=["Combination NRT", "Varenicline", "e-cigarettes", "varenicline isn't recommended"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Combination NRT", "note": "patch + fast form", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Varenicline", "note": "start before quit date", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Nicotine e-cigarette", "note": "+ support", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Pregnancy: NRT with support; not varenicline", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

B.mk("u08-11", "pha-quit-cyp1a2", "blocks", "Smoke, not nicotine, induces CYP1A2",
     "Monitor levels and adjust doses when someone stops smoking.",
     "Two columns. Tobacco smoke (hydrocarbons): induces CYP1A2, so clozapine, olanzapine and theophylline levels are lower. Nicotine replacement: doesn't induce CYP1A2. On quitting, levels of clozapine, olanzapine and theophylline can rise, sometimes to toxic levels.",
     ["Smoke induces.", "NRT doesn't.", "Quitting: levels rise."],
     terms=["Tobacco smoke induces CYP1A2", "clozapine, olanzapine and theophylline", "Nicotine replacement doesn't induce CYP1A2", "hydrocarbons"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Tobacco smoke", "note": "hydrocarbons", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Nicotine (NRT, vape)", "col": 1, "row": 0, "colour": "good"},
             {"label": "Induces CYP1A2", "col": 0, "row": 1, "colour": "a2"},
             {"label": "No induction: levels rise on quitting", "col": 1, "row": 1, "colour": "bad"}])

R = [("u08-01", "med-asthma-steps", "Asthma treatment in adults"),
     ("u08-02", "med-wheeze-or-asthma", "Viral-induced wheeze or asthma?"),
     ("u08-03", "med-copd-fundamentals", "COPD fundamentals"),
     ("u08-03", "med-copd-inhaler-tree", "Long-acting inhalers in COPD"),
     ("u08-04", "nurs-inhaler-devices", "Inhaler devices"),
     ("u08-07", "med-acute-asthma", "Grading acute asthma"),
     ("u08-07", "med-oxygen-targets", "Prescribing oxygen to a target"),
     ("u08-09", "med-anaphylaxis-steps", "Treating anaphylaxis"),
     ("u08-09", "med-paeds-adrenaline", "IM adrenaline doses"),
     ("u08-11", "med-vba", "Very brief advice"),
     ("u08-11", "nurs-quit-medicines", "Stop smoking medicines")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
