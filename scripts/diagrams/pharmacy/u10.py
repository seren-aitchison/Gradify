"""Pharmacy 10, CNS and mental health therapeutics."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u10")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def table(lesson, id, title, caption, alt, desc, terms, rows, colours=("a1", "a3", "a4", "a5", "a2", "muted")):
    """Two-column label | detail table, one row per pair."""
    blocks = []
    for r, (a, b) in enumerate(rows):
        c = colours[r % len(colours)]
        blocks += [{"label": a, "col": 0, "row": r, "colour": c}, {"label": b, "col": 1, "row": r, "colour": c}]
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
         cols=2, rows=len(rows), cover=True, rowH=54, narrowGrid=True, narrowRowH=66, blocks=blocks)


# u10-01
B.mk("u10-01", "pha-antidep-timeline", "process", "An antidepressant course",
     "Review within about 1 week for people under 25 or at higher suicide risk.",
     "A chain: start; review early (1 week if under 25 or higher risk, otherwise 2 to 4 weeks); effect begins at 2 to 4 weeks; remission; continue at least 6 months (about 2 years if high relapse risk); taper gradually.",
     ["Start.", "Early review.", "2–4 weeks to work.", "≥ 6 months after remission.", "Taper."],
     terms=["2 to 4 weeks", "within about 1 week for people under 25", "at least 6 months after remission", "2 years"],
     kind="chain", end="taper gradually",
     steps=[{"label": "Start"}, {"label": "Review", "note": "1 wk (<25) or 2–4 wk"}, {"label": "Works", "note": "2–4 weeks"}, {"label": "Remission"}, {"label": "Continue", "note": "≥ 6 months"}])

B.mk("u10-01", "pha-depression-overdose", "blocks", "Safer prescribing when suicide risk is high",
     "Refer urgently if there's immediate risk of harm.",
     "Three actions: ask about suicidal thoughts (risk can rise early, especially in young people); limit quantities supplied; choose drugs safer in overdose and avoid tricyclics.",
     ["Ask.", "Limit quantity.", "Avoid tricyclics."],
     terms=["suicidal thoughts", "Limit quantities", "avoid tricyclics", "immediate risk of harm"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Ask", "note": "suicidal thoughts", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Limit quantity", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Safer drug", "note": "avoid tricyclics", "col": 2, "row": 0, "colour": "a2"}])

# u10-02
table("u10-02", "pha-antidep-classes", "Antidepressant classes and their watch-points",
      "Citalopram and escitalopram have QT-related dose limits.",
      "Five classes. SSRIs (sertraline, citalopram, fluoxetine): GI upset, sexual dysfunction, bleeding, hyponatraemia. SNRIs (venlafaxine, duloxetine): blood pressure rises. Mirtazapine: sedation, weight gain. Tricyclics (amitriptyline): antimuscarinic, dangerous in overdose. MAOIs: tyramine, interactions; specialist.",
      ["SSRI.", "SNRI.", "Mirtazapine.", "Tricyclic.", "MAOI."],
      ["SSRIs", "SNRIs", "Mirtazapine", "Tricyclics", "MAOIs"],
      [("SSRI: sertraline", "GI, sexual, bleeding, Na⁺ ↓"), ("SNRI: venlafaxine", "Blood pressure ↑"), ("Mirtazapine", "Sedation, weight gain"),
       ("Tricyclic", "Antimuscarinic; overdose danger"), ("MAOI", "Tyramine; interactions")])

B.mk("u10-02", "pha-serotonin-syndrome", "radial", "Combinations that cause serotonin syndrome",
     "Stop the cause; urgent care if severe.",
     "Serotonin syndrome in the centre with five partners for a serotonergic antidepressant: tramadol; triptans; St John's wort; linezolid; MAOIs.",
     ["Tramadol.", "Triptans.", "St John's wort.", "Linezolid.", "MAOIs."],
     terms=["Serotonin syndrome", "tramadol", "triptans", "St John's wort", "linezolid"],
     count=6, inward=True, centre={"label": "Serotonin syndrome"},
     arms=spread([{"label": "Tramadol"}, {"label": "Triptans"}, {"label": "St John's wort"}, {"label": "Linezolid"}, {"label": "MAOIs"}]))

# u10-03
B.mk("u10-03", "pha-anxiety-steps", "process", "Stepped care for generalised anxiety",
     "Benzodiazepines only short term in a crisis, never for panic disorder.",
     "A chain: education and active monitoring; low-intensity psychological interventions; high-intensity CBT or applied relaxation, or a medicine (SSRI such as sertraline, or an SNRI); pregabalin if these aren't suitable.",
     ["Education.", "Low-intensity.", "CBT or SSRI.", "Pregabalin."],
     terms=["active monitoring", "low-intensity psychological interventions", "sertraline", "pregabalin if these aren't suitable"],
     kind="chain",
     steps=[{"label": "Education, monitor"}, {"label": "Low-intensity"}, {"label": "CBT or SSRI/SNRI"}, {"label": "Pregabalin", "note": "if unsuitable"}])

B.mk("u10-03", "pha-anxiety-cautions", "blocks", "Anxiety medicines: cautions",
     "Review long-term benzodiazepine users and support gradual reduction (NG215).",
     "Three cautions. SSRIs: can briefly worsen anxiety at the start; warn and start low. Pregabalin: Schedule 3 CD; misuse, dependence, respiratory depression with opioids. Benzodiazepines: tolerance and dependence; short term only.",
     ["SSRI: early worsening.", "Pregabalin: Schedule 3.", "Benzos: short term."],
     terms=["briefly increase anxiety", "Schedule 3 controlled drug", "tolerance and dependence", "NG215"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "SSRI", "note": "anxiety ↑ at first: start low", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Pregabalin", "note": "Sch 3; + opioid: breathing", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Benzodiazepine", "note": "weeks only; taper", "col": 2, "row": 0, "colour": "a3"}])

# u10-04
B.mk("u10-04", "pha-lithium-monitoring", "process", "Lithium monitoring",
     "Prescribe by brand; patient pack and record book.",
     "A chain: levels 12 hours after the dose; frequent checks after starting or changing; every 3 months in the first year; then at least every 6 months; renal and thyroid function, calcium and weight every 6 months.",
     ["12-hour level.", "Frequent at first.", "3-monthly, year 1.", "6-monthly.", "Kidney, thyroid, Ca."],
     terms=["12 hours after the dose", "every 3 months in the first year", "every 6 months", "Renal and thyroid function (and calcium)"],
     kind="chain", end="renal, thyroid, calcium every 6 months",
     steps=[{"label": "Level at 12 h"}, {"label": "Frequent", "note": "after changes"}, {"label": "3-monthly", "note": "first year"}, {"label": "≥ 6-monthly"}])

B.mk("u10-04", "pha-lithium-raisers", "radial", "What raises lithium levels",
     "Keep fluid and salt intake steady.",
     "Lithium toxicity in the centre with five causes: NSAIDs; ACE inhibitors and ARBs; diuretics, especially thiazides; dehydration; low salt intake.",
     ["NSAIDs.", "ACEi, ARB.", "Thiazides.", "Dehydration.", "Low salt."],
     terms=["NSAIDs, ACE inhibitors and ARBs, diuretics", "thiazides", "Dehydration and low salt intake"],
     count=6, inward=True, centre={"label": "Lithium ↑"},
     arms=spread([{"label": "NSAIDs"}, {"label": "ACEi, ARB"}, {"label": "Thiazides"}, {"label": "Dehydration"}, {"label": "Low salt"}]))

# u10-05
B.mk("u10-05", "pha-clozapine-fbc", "process", "Clozapine blood monitoring",
     "Registration with a monitoring service is required.",
     "A chain of full blood count frequency: weekly for 18 weeks; fortnightly to one year; then monthly. Missed doses over 48 hours: re-titrate.",
     ["Weekly 18 weeks.", "Fortnightly to 1 year.", "Monthly."],
     terms=["weekly for 18 weeks", "fortnightly to a year", "then monthly", "more than 48 hours"],
     kind="chain", end="missed > 48 h: re-titrate",
     steps=[{"label": "Weekly", "note": "18 weeks"}, {"label": "Fortnightly", "note": "to 1 year"}, {"label": "Monthly"}])

B.mk("u10-05", "pha-clozapine-dangers", "radial", "Clozapine's serious effects",
     "Report sore throat, fever, constipation or chest pain promptly.",
     "Clozapine in the centre with six serious effects: neutropenia and agranulocytosis; myocarditis (early); severe constipation and bowel obstruction (can be fatal); seizures; hypersalivation; weight gain and diabetes. Levels rise on stopping smoking.",
     ["Neutropenia.", "Myocarditis.", "Constipation.", "Seizures.", "Hypersalivation.", "Metabolic."],
     terms=["agranulocytosis", "myocarditis", "bowel obstruction", "hypersalivation", "stop smoking"],
     count=7, inward=False, centre={"label": "Clozapine"},
     arms=spread([{"label": "Neutropenia", "note": "FBC"}, {"label": "Myocarditis", "note": "early"}, {"label": "Constipation", "note": "can kill"},
                  {"label": "Seizures"}, {"label": "Hypersalivation"}, {"label": "Weight, diabetes"}]))

# u10-06
B.mk("u10-06", "pha-antipsychotic-gens", "blocks", "First- and second-generation antipsychotics",
     "Olanzapine is especially metabolic; risperidone raises prolactin.",
     "Two columns. First generation (haloperidol): more EPSEs and raised prolactin. Second generation (olanzapine, quetiapine, risperidone, aripiprazole): more metabolic effects (weight, diabetes, lipids). Both: sedation, postural hypotension, QT prolongation.",
     ["First: EPSE, prolactin.", "Second: metabolic.", "Both: QT, sedation."],
     terms=["First-generation", "Second-generation", "EPSEs", "metabolic effects", "QT prolongation"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "First generation", "col": 0, "row": 0, "colour": "a1"}, {"label": "Second generation", "col": 1, "row": 0, "colour": "a3"},
             {"label": "EPSEs, prolactin ↑", "col": 0, "row": 1, "colour": "a1"}, {"label": "Weight, glucose, lipids", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Both: sedation, postural hypotension, QT", "col": 0, "row": 2, "cs": 2, "colour": "muted"}])

B.mk("u10-06", "pha-antipsychotic-monitor", "blocks", "Antipsychotic physical health monitoring",
     "In older people with dementia, antipsychotics raise stroke and death risk.",
     "Measured at baseline, at 3 months, then yearly: weight and waist; blood pressure; glucose or HbA1c; lipids; prolactin and ECG where indicated.",
     ["Weight, waist.", "BP.", "Glucose.", "Lipids.", "Prolactin, ECG."],
     terms=["weight and waist", "glucose or HbA1c", "lipids", "baseline and 3 months, then yearly"],
     cols=5, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Weight, waist", "col": 0, "row": 0, "colour": "a1"},
             {"label": "BP", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Glucose", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Lipids", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Prolactin, ECG", "note": "if indicated", "col": 4, "row": 0, "colour": "a2"},
             {"label": "When: baseline → 3 months → yearly", "col": 0, "row": 1, "cs": 5, "colour": "muted"}])

# u10-07
B.mk("u10-07", "pha-adhd-choice", "blocks", "ADHD medicines by age",
     "Methylphenidate and lisdexamfetamine are Schedule 2 CDs.",
     "Two columns. Children: methylphenidate first; lisdexamfetamine if ineffective; atomoxetine or guanfacine as alternatives. Adults: lisdexamfetamine or methylphenidate first line.",
     ["Children: methylphenidate.", "Adults: either stimulant."],
     terms=["methylphenidate first line", "lisdexamfetamine", "atomoxetine or guanfacine", "Schedule 2"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Children", "col": 0, "row": 0, "colour": "a1"}, {"label": "Adults", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Methylphenidate → lisdexamfetamine → atomoxetine, guanfacine", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Lisdexamfetamine or methylphenidate", "col": 1, "row": 1, "colour": "a3"}])

B.mk("u10-07", "pha-adhd-monitor", "radial", "Monitoring ADHD medicines",
     "MR methylphenidate brands differ: prescribe and supply by brand.",
     "ADHD treatment in the centre with five checks: height and weight in children (appetite suppression); heart rate; blood pressure; sleep; mood.",
     ["Height, weight.", "Heart rate.", "BP.", "Sleep.", "Mood."],
     terms=["Height and weight", "heart rate and blood pressure", "sleep and mood", "by brand"],
     count=6, inward=True, centre={"label": "ADHD review"},
     arms=spread([{"label": "Height, weight"}, {"label": "Heart rate"}, {"label": "Blood pressure"}, {"label": "Sleep"}, {"label": "Mood"}]))

# u10-08
B.mk("u10-08", "pha-dementia-drugs", "blocks", "Dementia medicines",
     "Cholinesterase inhibitors: check pulse and ask about falls.",
     "Two groups. Donepezil, galantamine or rivastigmine: mild to moderate Alzheimer's; nausea, vivid dreams, bradycardia, fainting. Memantine: moderate if AChEIs not tolerated; severe; or added in moderate to severe.",
     ["AChEIs: mild–moderate.", "Memantine: moderate–severe."],
     terms=["Donepezil, galantamine or rivastigmine", "Memantine", "bradycardia", "vivid dreams"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Donepezil, galantamine, rivastigmine", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Memantine", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Mild–moderate; slow pulse, dreams", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Moderate–severe; add-on", "col": 1, "row": 1, "colour": "a3"}])

B.mk("u10-08", "pha-anticholinergic-burden", "radial", "Medicines that worsen confusion",
     "Review anticholinergics and sedatives in anyone with dementia.",
     "Confusion in the centre with four culprits: some bladder antimuscarinics; sedating antihistamines; tricyclics; sedatives.",
     ["Bladder drugs.", "Sedating antihistamines.", "Tricyclics.", "Sedatives."],
     terms=["anticholinergic medicines", "some bladder drugs", "sedating antihistamines", "tricyclics"],
     count=5, inward=True, centre={"label": "Confusion ↑"},
     arms=spread([{"label": "Bladder antimuscarinics"}, {"label": "Sedating antihistamines"}, {"label": "Tricyclics"}, {"label": "Sedatives"}], 45))

# u10-09
B.mk("u10-09", "pha-insomnia-options", "blocks", "Insomnia treatments",
     "Look for causes first: pain, mood, caffeine, alcohol, late-day medicines.",
     "Four options. Sleep hygiene and CBT-I: chronic insomnia. Z-drugs: severe short-term insomnia, days to 2 weeks at most. Melatonin MR: licensed 55 and over, short term. Daridorexant: long-term insomnia when CBT-I hasn't worked (NICE TA922).",
     ["CBT-I.", "Z-drugs ≤ 2 weeks.", "Melatonin 55+.", "Daridorexant."],
     terms=["CBT-I", "z-drugs", "2 weeks at most", "55 and over", "Daridorexant"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Sleep hygiene, CBT-I", "note": "chronic", "col": 0, "row": 0, "colour": "good"},
             {"label": "Z-drug", "note": "≤ 2 weeks: dependence, falls", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Melatonin MR", "note": "55+, short term", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Daridorexant", "note": "after CBT-I fails", "col": 1, "row": 1, "colour": "a3"}])

B.mk("u10-09", "pha-otc-sleep", "decision-tree", "Selling an OTC sleep aid",
     "Snoring and daytime sleepiness suggest sleep apnoea: refer.",
     "Snoring or daytime sleepiness? If yes, refer. If no, older person or driving? If yes, avoid sedating antihistamines. If no, occasional short-term use only.",
     ["Apnoea signs: refer.", "Older or driving: avoid.", "Else short term."],
     terms=["sleep apnoea", "promethazine or diphenhydramine", "avoid in older people", "occasional short-term use"],
     start="a", nodes={"a": {"q": "No snoring or daytime sleepiness?", "yes": "b", "no": "r"},
                       "b": {"q": "Younger adult, not driving?", "yes": "ok", "no": "av"},
                       "r": {"outcome": "Refer: sleep apnoea?", "tone": "warn"},
                       "av": {"outcome": "Avoid sedating antihistamine", "tone": "warn"},
                       "ok": {"outcome": "Occasional, short term", "tone": "good"}})

# u10-10
B.mk("u10-10", "pha-ost-missed", "decision-tree", "Missed OST doses",
     "Tolerance falls quickly when doses are missed.",
     "Has the person missed several consecutive doses (often 3)? If yes, contact the prescriber before supplying. If no, is the person intoxicated? If yes, don't give the dose now; if no, check identity and supervise.",
     ["3 missed: call prescriber.", "Intoxicated: withhold.", "Else supervise."],
     terms=["several consecutive days (often 3)", "contact the prescriber", "isn't intoxicated", "supervised consumption"],
     start="a", nodes={"a": {"q": "Fewer than 3 doses missed in a row?", "yes": "b", "no": "p"},
                       "b": {"q": "Sober and identity checked?", "yes": "g", "no": "w"},
                       "p": {"outcome": "Contact prescriber first", "tone": "warn"},
                       "w": {"outcome": "Withhold; seek advice", "tone": "warn"},
                       "g": {"outcome": "Supervised dose", "tone": "good"}})

B.mk("u10-10", "pha-harm-reduction", "radial", "Harm reduction services",
     "Treat people with respect: stigma deters people from care.",
     "Harm reduction in the centre with five services: needle and syringe programmes; blood-borne virus testing; take-home naloxone with training; supervised OST; alcohol brief advice (14 units a week) and thiamine.",
     ["Needle exchange.", "BBV testing.", "Naloxone.", "Supervised OST.", "Alcohol advice."],
     terms=["Needle and syringe programmes", "blood-borne virus testing", "take-home naloxone", "14 units a week", "thiamine"],
     count=6, centre={"label": "Harm reduction"},
     arms=spread([{"label": "Needle exchange"}, {"label": "BBV testing"}, {"label": "Naloxone"}, {"label": "Supervised OST"}, {"label": "Alcohol", "note": "≤ 14 units; thiamine"}]))

# u10-11
table("u10-11", "pha-epilepsy-first-line", "First-line antiseizure medicines by seizure type",
      "Valproate and topiramate carry MHRA pregnancy prevention requirements.",
      "Three seizure types. Focal: lamotrigine or levetiracetam. Generalised tonic-clonic: valproate for males and women who can't become pregnant; lamotrigine or levetiracetam for those who could. Absence: ethosuximide.",
      ["Focal.", "Tonic-clonic.", "Absence."],
      ["Focal seizures", "Generalised tonic-clonic seizures", "Absence seizures", "ethosuximide"],
      [("Focal", "Lamotrigine or levetiracetam"), ("Tonic-clonic: could be pregnant", "Lamotrigine or levetiracetam"),
       ("Tonic-clonic: males, others", "Sodium valproate"), ("Absence", "Ethosuximide")])

B.mk("u10-11", "pha-seizure-999", "radial", "When to call 999 for a seizure",
     "Give buccal midazolam if prescribed and trained.",
     "Call 999 in the centre with three triggers: seizure lasting 5 minutes or more; a first seizure; injury.",
     ["≥ 5 minutes.", "First seizure.", "Injured."],
     terms=["5 minutes or more", "first seizure", "injured", "buccal midazolam"],
     count=4, inward=True, centre={"label": "Call 999"},
     arms=spread([{"label": "≥ 5 minutes"}, {"label": "First seizure"}, {"label": "Injured"}], 90))

# u10-12
table("u10-12", "pha-aed-key-risks", "Key antiseizure drugs and their risks",
      "Don't stop suddenly; follow titration schedules exactly.",
      "Five drugs. Carbamazepine: enzyme inducer, hyponatraemia, rash (HLA-B*15:02), blood disorders. Phenytoin: non-linear kinetics, gum hypertrophy, levels. Lamotrigine: rash including SJS (slow titration); CHC lowers levels. Levetiracetam: mood and behaviour. Valproate: teratogenic, liver, pancreatitis, weight, tremor.",
      ["Carbamazepine.", "Phenytoin.", "Lamotrigine.", "Levetiracetam.", "Valproate."],
      ["Carbamazepine", "Phenytoin", "Lamotrigine", "Levetiracetam", "Sodium valproate", "HLA-B*15:02"],
      [("Carbamazepine", "Inducer; Na⁺ ↓; HLA-B*15:02 rash"), ("Phenytoin", "Non-linear; gums; levels"), ("Lamotrigine", "SJS: titrate slowly; CHC ↓ levels"),
       ("Levetiracetam", "Mood, behaviour"), ("Valproate", "Teratogenic; liver; pancreas")])

B.mk("u10-12", "pha-mhra-aed-categories", "blocks", "MHRA antiseizure product categories",
     "Check every new medicine for interactions, especially with enzyme inducers.",
     "Category 1 (carbamazepine, phenytoin, phenobarbital, primidone): keep on the same manufacturer's product. Category 2: clinical judgement.",
     ["Category 1: same product.", "Category 2: judgement."],
     terms=["category 1", "carbamazepine, phenytoin, phenobarbital, primidone", "category 2", "clinical judgement"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Category 1", "col": 0, "row": 0, "colour": "bad"}, {"label": "Category 2", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Same product: carbamazepine, phenytoin, phenobarbital, primidone", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Clinical judgement", "col": 1, "row": 1, "colour": "a3"}])

# u10-13
B.mk("u10-13", "pha-pd-time-critical", "process", "Parkinson's medicines are time-critical",
     "Never stop abruptly: risk of a neuroleptic malignant-like syndrome.",
     "A chain: a dose is due; give within 30 minutes of the scheduled time; if nil by mouth, use an alternative such as a rotigotine patch under specialist advice; never stop abruptly.",
     ["Due.", "Within 30 min.", "NBM: rotigotine.", "Never stop."],
     terms=["within 30 minutes", "Time-critical", "rotigotine patch", "never stop them abruptly"],
     kind="chain", end="never stop abruptly",
     steps=[{"label": "Dose due"}, {"label": "Give within 30 min"}, {"label": "Nil by mouth?", "note": "rotigotine, specialist"}])

B.mk("u10-13", "pha-pd-avoid", "blocks", "Parkinson's: what to avoid, and what to warn about",
     "Use domperidone for nausea where suitable, with its cardiac cautions.",
     "Avoid dopamine antagonists: metoclopramide, prochlorperazine, most antipsychotics. Warn about dopamine agonists (ropinirole, pramipexole, rotigotine): impulse control disorders and sudden sleep onset (driving).",
     ["Avoid metoclopramide, prochlorperazine.", "Agonists: impulse control, sleep attacks."],
     terms=["metoclopramide, prochlorperazine", "domperidone", "impulse control disorders", "sudden sleep onset"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Avoid", "col": 0, "row": 0, "colour": "bad"}, {"label": "Warn (agonists)", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Metoclopramide, prochlorperazine, most antipsychotics", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Impulse control; sudden sleep (driving)", "col": 1, "row": 1, "colour": "a3"}])

# u10-14
B.mk("u10-14", "pha-moh-thresholds", "blocks", "Medication overuse headache thresholds",
     "Managed by stopping the overused medicine, with support.",
     "Two thresholds. Triptans or opioids on 10 or more days a month. Simple analgesics on 15 or more days a month.",
     ["Triptans, opioids: ≥ 10 days.", "Simple analgesics: ≥ 15 days."],
     terms=["Medication overuse headache", "10 or more days a month", "15 or more days a month"],
     cols=2, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Triptans, opioids", "note": "≥ 10 days a month", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Simple analgesics", "note": "≥ 15 days a month", "col": 1, "row": 0, "colour": "a3"}])

B.mk("u10-14", "pha-migraine-plan", "blocks", "Migraine: acute and preventive",
     "Avoid opioids for migraine.",
     "Acute: a triptan with an NSAID or paracetamol, plus an antiemetic if needed; triptans contraindicated in coronary or cerebrovascular disease and uncontrolled hypertension. Prevention for frequent or disabling attacks: propranolol, amitriptyline, candesartan; topiramate only with pregnancy prevention; CGRP treatments via specialists.",
     ["Acute: triptan + NSAID.", "Prevent: propranolol, amitriptyline, candesartan."],
     terms=["A triptan with an NSAID or paracetamol", "propranolol, amitriptyline, candesartan", "topiramate", "CGRP"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Acute", "col": 0, "row": 0, "colour": "a1"}, {"label": "Prevention", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Triptan + NSAID or paracetamol ± antiemetic", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Propranolol, amitriptyline, candesartan", "col": 1, "row": 1, "colour": "a3"}])

# u10-15
B.mk("u10-15", "pha-ms-symptoms", "blocks", "MS symptom management",
     "DMTs are started and monitored by specialist services.",
     "Four symptoms. Spasticity: baclofen or gabapentin with physiotherapy. Fatigue: address sleep, mood and medicines. Bladder: antimuscarinics with care (cognition). Neuropathic pain: as for neuropathic pain.",
     ["Spasticity.", "Fatigue.", "Bladder.", "Pain."],
     terms=["Spasticity: baclofen or gabapentin", "Fatigue", "Bladder symptoms", "Neuropathic pain"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Spasticity", "note": "baclofen, gabapentin + physio", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Fatigue", "note": "sleep, mood, medicines", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Bladder", "note": "antimuscarinic: cognition", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Neuropathic pain", "col": 1, "row": 1, "colour": "a5"}])

B.mk("u10-15", "pha-dmt-checks", "radial", "People on disease-modifying therapy",
     "Check new medicines with the specialist team.",
     "A person on a DMT in the centre with four checks: infection screening; vaccination planning; blood monitoring; refer new infections promptly. Relapses: high-dose steroids after excluding infection.",
     ["Infection screen.", "Vaccines.", "Bloods.", "New infections."],
     terms=["infection screening", "vaccination planning", "blood monitoring", "refer new infections promptly"],
     count=5, inward=True, centre={"label": "On a DMT"},
     arms=spread([{"label": "Infection screen"}, {"label": "Vaccine plan"}, {"label": "Blood monitoring"}, {"label": "New infection?", "note": "refer"}], 45))

# u10-16
B.mk("u10-16", "pha-pain-types", "blocks", "Three kinds of pain",
     "Chronic pain lasts more than 3 months and needs a different approach.",
     "Three types. Nociceptive: tissue damage (injury, arthritis). Neuropathic: nerve damage (diabetic neuropathy, shingles, sciatica). Nociplastic: altered processing (fibromyalgia, chronic primary pain).",
     ["Nociceptive.", "Neuropathic.", "Nociplastic."],
     terms=["Nociceptive", "Neuropathic", "Nociplastic", "more than 3 months"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Nociceptive", "note": "injury, arthritis", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Neuropathic", "note": "neuropathy, shingles, sciatica", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Nociplastic", "note": "fibromyalgia", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u10-16", "pha-back-pain-flags", "radial", "Back pain red flags",
     "Saddle numbness with bladder or bowel change suggests cauda equina: emergency.",
     "Referral in the centre with five red flags: saddle numbness; bladder or bowel changes; fever; weight loss; history of cancer.",
     ["Saddle numbness.", "Bladder, bowel.", "Fever.", "Weight loss.", "Cancer."],
     terms=["saddle numbness", "bladder or bowel changes", "cauda equina", "history of cancer"],
     count=6, inward=True, centre={"label": "Refer"},
     arms=spread([{"label": "Saddle numbness"}, {"label": "Bladder, bowel change"}, {"label": "Fever"}, {"label": "Weight loss"}, {"label": "Cancer history"}]))

# u10-17
B.mk("u10-17", "pha-nsaid-avoid", "radial", "When to avoid an NSAID",
     "Lowest effective dose for the shortest time; topical NSAIDs carry less systemic risk.",
     "NSAID in the centre with four situations to avoid: heart failure; renal impairment; peptic ulcer; anticoagulants.",
     ["Heart failure.", "Renal impairment.", "Peptic ulcer.", "Anticoagulants."],
     terms=["avoid in heart failure, renal impairment, peptic ulcer, and with anticoagulants", "Topical NSAIDs"],
     count=5, inward=True, centre={"label": "Avoid NSAID"},
     arms=spread([{"label": "Heart failure"}, {"label": "Renal impairment"}, {"label": "Peptic ulcer"}, {"label": "Anticoagulant"}], 45))

B.mk("u10-17", "pha-chronic-primary-pain", "blocks", "Chronic primary pain (NICE NG193)",
     "The WHO ladder was designed for cancer pain, not chronic non-cancer pain.",
     "Two columns. Offer: exercise, psychological therapies, acupuncture; consider amitriptyline or duloxetine. Don't start: paracetamol, NSAIDs, opioids, gabapentinoids, benzodiazepines; review and reduce existing ones.",
     ["Offer: exercise, therapy.", "Don't start: analgesics."],
     terms=["Chronic primary pain", "exercise, psychological therapies and acupuncture", "Don't start paracetamol, NSAIDs, opioids"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Offer", "col": 0, "row": 0, "colour": "good"}, {"label": "Don't start", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Exercise, psychological therapy, acupuncture; amitriptyline or duloxetine", "col": 0, "row": 1, "colour": "good"},
             {"label": "Paracetamol, NSAIDs, opioids, gabapentinoids, benzodiazepines", "col": 1, "row": 1, "colour": "bad"}])

# u10-18
B.mk("u10-18", "pha-opioid-harms", "radial", "Opioid harms to counsel on",
     "It's an offence to drive impaired.",
     "Regular opioid in the centre with six harms: constipation (always co-prescribe a laxative); nausea; drowsiness; respiratory depression (worse with gabapentinoids, benzodiazepines, alcohol); dependence and tolerance; driving impairment.",
     ["Constipation.", "Nausea.", "Drowsiness.", "Respiratory depression.", "Dependence.", "Driving."],
     terms=["co-prescribe a laxative", "respiratory depression", "dependence and tolerance", "Drug driving"],
     count=7, inward=False, centre={"label": "Regular opioid"},
     arms=spread([{"label": "Constipation", "note": "laxative"}, {"label": "Nausea"}, {"label": "Drowsiness"}, {"label": "Breathing", "note": "+ sedatives"}, {"label": "Dependence"}, {"label": "Driving"}]))

B.mk("u10-18", "pha-opioids-aware", "process", "Opioids in chronic non-cancer pain",
     "Benefit is limited: agree goals and plan to taper.",
     "A chain: agree goals; low dose; review regularly; goals not met, taper gradually. Safe storage and take-home naloxone where at risk.",
     ["Goals.", "Low dose.", "Review.", "Taper if no benefit."],
     terms=["Opioids Aware", "agree goals", "plan to taper", "take-home naloxone"],
     kind="chain", end="safe storage; naloxone if at risk",
     steps=[{"label": "Agree goals"}, {"label": "Low dose"}, {"label": "Review"}, {"label": "Not meeting goals?", "note": "taper"}])

# u10-19
B.mk("u10-19", "pha-neuropathic-options", "blocks", "Neuropathic pain treatments (NICE CG173)",
     "If the first isn't effective or tolerated, switch to another.",
     "Offer a choice of four: amitriptyline; duloxetine; gabapentin; pregabalin. Special cases: carbamazepine for trigeminal neuralgia; capsaicin cream for localised pain; tramadol only for short-term rescue.",
     ["Amitriptyline.", "Duloxetine.", "Gabapentin.", "Pregabalin.", "Special cases."],
     terms=["amitriptyline, duloxetine, gabapentin or pregabalin", "trigeminal neuralgia", "Capsaicin cream", "Tramadol"],
     cols=4, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Amitriptyline", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Duloxetine", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Gabapentin", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Pregabalin", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Trigeminal neuralgia: carbamazepine", "col": 0, "row": 1, "cs": 2, "colour": "muted"},
             {"label": "Localised: capsaicin · rescue: tramadol", "col": 2, "row": 1, "cs": 2, "colour": "muted"}])

B.mk("u10-19", "pha-gabapentinoid-safety", "radial", "Gabapentinoid safety",
     "Benefit may take a few weeks of titration; sedation and dizziness are common early.",
     "Gabapentin and pregabalin in the centre with five points: Schedule 3 CDs; misuse and dependence; respiratory depression with opioids; reduce in renal impairment; taper when stopping.",
     ["Schedule 3.", "Misuse.", "With opioids.", "Renal dose.", "Taper."],
     terms=["Schedule 3 CDs", "misuse and dependence", "respiratory depression with opioids", "renal impairment", "taper when stopping"],
     count=6, centre={"label": "Gabapentinoids"},
     arms=spread([{"label": "Schedule 3 CD"}, {"label": "Misuse"}, {"label": "+ opioid", "note": "breathing"}, {"label": "Renal dose"}, {"label": "Taper to stop"}]))

# u10-20
table("u10-20", "pha-palliative-symptoms", "End-of-life symptoms and their medicines",
      "Anticipatory medicines are prescribed with clear doses, indications and maximum frequencies.",
      "Five symptoms. Pain and breathlessness: an opioid such as morphine. Nausea and vomiting: levomepromazine, haloperidol or cyclizine depending on cause. Agitation: midazolam. Respiratory secretions: hyoscine butylbromide or glycopyrronium.",
      ["Pain, breathlessness: morphine.", "Nausea.", "Agitation: midazolam.", "Secretions."],
      ["levomepromazine, haloperidol or cyclizine", "Agitation", "midazolam", "hyoscine butylbromide or glycopyrronium"],
      [("Pain, breathlessness", "Opioid, e.g. morphine"), ("Nausea, vomiting", "Levomepromazine, haloperidol, cyclizine"),
       ("Agitation", "Midazolam"), ("Secretions", "Hyoscine butylbromide, glycopyrronium")])

B.mk("u10-20", "pha-palliative-pharmacist", "radial", "The pharmacist in palliative care",
     "Many pharmacies stock a palliative care list.",
     "Palliative care pharmacy in the centre with four roles: anticipatory medicines available, including out of hours; syringe pump compatibility; renal dosing (opioid choice); family information and safe CD disposal after death.",
     ["Availability.", "Pump compatibility.", "Renal dosing.", "Family support."],
     terms=["out of hours", "syringe pump combinations", "opioid choice in renal impairment", "safe disposal of controlled drugs"],
     count=5, centre={"label": "Pharmacist"},
     arms=spread([{"label": "Stock, out of hours"}, {"label": "Pump compatibility"}, {"label": "Renal dosing"}, {"label": "Family, CD disposal"}], 45))

R = [("u10-01", "med-depression-severity", "Matching treatment to severity"),
     ("u10-02", "med-antidepressant-safety", "Starting and stopping antidepressants"),
     ("u10-02", "nurs-ssri-cautions", "SSRIs: what to watch"),
     ("u10-03", "med-anxiety-treatments", "First-line by disorder"),
     ("u10-04", "nurs-lithium-safety", "Lithium safety"),
     ("u10-04", "med-bipolar-safety", "Bipolar safety"),
     ("u10-05", "med-psychosis-pathway", "Treating schizophrenia"),
     ("u10-05", "nurs-clozapine-safety", "Clozapine safety"),
     ("u10-06", "nurs-antipsychotic-effects", "Antipsychotic side effects"),
     ("u10-08", "med-dementia-care", "Managing dementia"),
     ("u10-10", "med-opioid-care", "Treating opioid dependence"),
     ("u10-10", "med-withdrawal-timeline", "Alcohol withdrawal timeline"),
     ("u10-11", "nurs-status-epilepticus", "Status epilepticus"),
     ("u10-12", "med-phenytoin-curve", "Why phenytoin levels jump"),
     ("u10-13", "nurs-parkinsons-medicines", "Parkinson's medicines in hospital"),
     ("u10-14", "med-headache-flags", "Headache red flags"),
     ("u10-15", "med-ms-courses", "Patterns of MS"),
     ("u10-16", "nurs-socrates", "SOCRATES"),
     ("u10-17", "nurs-analgesic-ladder", "WHO analgesic ladder"),
     ("u10-18", "med-opioid-start", "Starting regular opioids"),
     ("u10-18", "pha-fentanyl-patch-heat", "Fentanyl patches and heat"),
     ("u10-20", "nurs-anticipatory-medicines", "Anticipatory medicines")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
