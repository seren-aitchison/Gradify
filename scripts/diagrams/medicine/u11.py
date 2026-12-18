"""Medicine school 11, obstetrics, gynaecology and paediatrics."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u11")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


# u11-01 Normal pregnancy
B.mk("u11-01", "med-pregnancy-physiology", "radial", "How pregnancy changes the body",
     "Each change explains a 'normal' result that would be abnormal outside pregnancy.",
     "Pregnancy in the centre with five arms. Cardiovascular: cardiac output up about 40%, blood pressure falls in the second trimester, dilutional anaemia. Respiratory: tidal volume up, mild respiratory alkalosis. Renal: GFR up about 50%, so creatinine falls. Haematological: prothrombotic, VTE risk. Metabolic: insulin resistance rises.",
     ["Cardiac output up 40%; dilutional anaemia.", "Mild respiratory alkalosis.", "GFR up 50%: creatinine falls.", "Prothrombotic.", "Insulin resistance."],
     terms=["cardiac output rises by about 40%", "physiological (dilutional) anaemia", "respiratory alkalosis", "serum creatinine falls", "prothrombotic", "insulin resistance"],
     count=6, inward=False, centre={"label": "Pregnancy"},
     arms=spread([{"label": "Cardiovascular", "note": "CO +40%; dilutional Hb"},
                  {"label": "Respiratory", "note": "mild resp. alkalosis"},
                  {"label": "Renal", "note": "GFR +50%; creatinine ↓"},
                  {"label": "Blood", "note": "prothrombotic: VTE"},
                  {"label": "Metabolic", "note": "insulin resistance"}]))

B.mk("u11-01", "med-antenatal-timeline", "process", "The antenatal schedule",
     "Dating by the 11 to 14 week scan is more reliable than the last menstrual period.",
     "A timeline: booking ideally by 10 weeks; dating scan and combined screening test at 11 to 14 weeks; anomaly scan at 18 to 20+6 weeks; symphysis–fundal height measured from 24 weeks; term at about 40 weeks (280 days from the last menstrual period).",
     ["Book by 10 weeks.", "Dating scan 11–14 weeks.", "Anomaly scan 18–20+6.", "SFH from 24 weeks.", "Term about 40 weeks."],
     terms=["dating scan", "anomaly scan", "symphysis–fundal height", "280 days", "combined test"],
     kind="chain", end="blood pressure and urine protein at every visit",
     steps=[{"label": "Booking", "note": "by 10 weeks"},
            {"label": "Dating scan", "note": "11–14 wk + combined test"},
            {"label": "Anomaly scan", "note": "18–20+6 wk"},
            {"label": "Fundal height", "note": "from 24 wk"},
            {"label": "Term", "note": "≈40 wk"}])

B.mk("u11-01", "med-antenatal-screening", "blocks", "What antenatal screening looks for",
     "Screening is offered, not imposed: each test needs informed choice.",
     "Four groups. Infections: HIV, hepatitis B, syphilis. Haemoglobinopathies: sickle cell and thalassaemia. Blood group and antibodies: RhD-negative women are offered anti-D prophylaxis. Chromosomal: the combined test for Down's, Edwards' and Patau's syndromes, then the anomaly scan.",
     ["Infections.", "Sickle cell and thalassaemia.", "Blood group: anti-D if RhD negative.", "Combined test, then anomaly scan."],
     terms=["HIV, hepatitis B, syphilis", "sickle cell and thalassaemia", "RhD negative", "anti-D", "Patau"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Infections", "note": "HIV, hepatitis B, syphilis", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Haemoglobinopathies", "note": "sickle cell, thalassaemia", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Blood group, antibodies", "note": "RhD negative: anti-D", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Combined test", "note": "Down's, Edwards', Patau's", "col": 1, "row": 1, "colour": "a4"}])

# u11-02 Early pregnancy bleeding
B.mk("u11-02", "med-miscarriage-types", "blocks", "Types of miscarriage",
     "The cervix and the scan, not the amount of bleeding, separate the types.",
     "Five types. Threatened: bleeding with a closed cervix, pregnancy may continue. Inevitable: cervix open. Incomplete: some tissue remains. Complete: uterus empty. Missed: no symptoms, but non-viable on scan.",
     ["Threatened: closed cervix.", "Inevitable: open cervix.", "Incomplete: tissue remains.", "Complete: empty.", "Missed: found on scan."],
     terms=["threatened", "inevitable", "incomplete", "complete", "missed", "closed cervix", "open cervix"],
     cols=5, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Threatened", "note": "bleeding, cervix closed", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Inevitable", "note": "cervix open", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Incomplete", "note": "tissue remains", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Complete", "note": "uterus empty", "col": 3, "row": 0, "colour": "muted"},
             {"label": "Missed", "note": "no symptoms; non-viable on scan", "col": 4, "row": 0, "colour": "a1"}])

B.mk("u11-02", "med-epau-tree", "decision-tree", "Pain or bleeding with a positive pregnancy test",
     "Simplified. An unstable woman goes to theatre before any scan.",
     "A decision tree. Haemodynamically stable? If not, resuscitate and operate. If so: is a pregnancy seen on transvaginal ultrasound? If not, it is a pregnancy of unknown location, followed with serum hCG 48 hours apart. If seen: is it inside the uterus? If not, ectopic pregnancy. If so, intrauterine: assess viability or miscarriage.",
     ["Unstable: resuscitate, theatre.", "Nothing seen: PUL, serial hCG.", "Outside uterus: ectopic.", "Inside: intrauterine."],
     terms=["haemodynamically unstable", "Transvaginal ultrasound", "pregnancy of unknown location", "serum hCG", "48 hours apart"],
     start="a",
     nodes={"a": {"q": "Haemodynamically stable?", "yes": "b", "no": "o1"},
            "b": {"q": "Pregnancy seen on transvaginal scan?", "yes": "c", "no": "o2"},
            "c": {"q": "Inside the uterus?", "yes": "o4", "no": "o3"},
            "o1": {"outcome": "Resuscitate; surgery", "tone": "warn"},
            "o2": {"outcome": "PUL: hCG 48 h apart", "tone": "neutral"},
            "o3": {"outcome": "Ectopic pregnancy", "tone": "warn"},
            "o4": {"outcome": "Intrauterine: viability or miscarriage care", "tone": "good"}})

B.mk("u11-02", "med-ectopic-options", "blocks", "Managing an ectopic pregnancy",
     "Methotrexate suits a stable woman with a low hCG and no fetal heartbeat; surgery when not.",
     "Three options. Expectant: stable, with a low and falling hCG. Medical: methotrexate if criteria are met. Surgical: salpingectomy, or salpingotomy. Anti-D is offered where indicated.",
     ["Expectant: low, falling hCG.", "Methotrexate if criteria met.", "Surgery: salpingectomy."],
     terms=["expectantly", "methotrexate", "salpingectomy", "salpingotomy", "low and falling hCG"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Expectant", "note": "stable; hCG low and falling", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Methotrexate", "note": "if criteria met", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Surgery", "note": "salpingectomy or salpingotomy", "col": 2, "row": 0, "colour": "a2"}])

# u11-03 Hypertension in pregnancy
B.mk("u11-03", "med-htn-pregnancy-types", "blocks", "Three hypertensive disorders of pregnancy",
     "20 weeks is the dividing line: before it, hypertension was probably there already.",
     "Chronic hypertension: before pregnancy or before 20 weeks. Gestational hypertension: new after 20 weeks, no significant proteinuria. Pre-eclampsia: new after 20 weeks with proteinuria or other maternal organ dysfunction or uteroplacental dysfunction such as fetal growth restriction.",
     ["Chronic: before 20 weeks.", "Gestational: after 20, no proteinuria.", "Pre-eclampsia: after 20, plus proteinuria or organ dysfunction."],
     terms=["Chronic hypertension", "Gestational hypertension", "Pre-eclampsia", "before 20 weeks", "after 20 weeks", "proteinuria"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Chronic", "note": "before pregnancy or <20 weeks", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Gestational", "note": "new >20 weeks; no proteinuria", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Pre-eclampsia", "note": "new >20 weeks + proteinuria or organ or placental dysfunction", "col": 2, "row": 0, "colour": "bad"}])

B.mk("u11-03", "med-severe-pet", "radial", "Severe pre-eclampsia: what to ask and look for",
     "Any of these needs same-day hospital assessment.",
     "Severe pre-eclampsia in the centre with six arms: severe headache; visual disturbance; epigastric or right upper quadrant pain; vomiting and sudden swelling; brisk reflexes or clonus; complications: eclampsia (seizures) and HELLP (haemolysis, elevated liver enzymes, low platelets).",
     ["Headache.", "Visual disturbance.", "Epigastric or RUQ pain.", "Clonus.", "Eclampsia and HELLP."],
     terms=["headache", "visual disturbance", "epigastric or right upper quadrant pain", "clonus", "Eclampsia", "HELLP syndrome"],
     count=7, centre={"label": "Severe disease"},
     arms=spread([{"label": "Severe headache"}, {"label": "Visual disturbance"}, {"label": "Epigastric / RUQ pain"},
                  {"label": "Vomiting, swelling"}, {"label": "Clonus", "note": "brisk reflexes"}, {"label": "Eclampsia, HELLP", "note": "complications"}]))

B.mk("u11-03", "med-pet-aspirin", "blocks", "Who takes aspirin to prevent pre-eclampsia",
     "Aspirin 75 to 150 mg nightly from 12 weeks until birth.",
     "Two routes to aspirin. One high-risk factor (previous hypertensive disease in pregnancy, chronic kidney disease, autoimmune disease, diabetes, chronic hypertension), or two or more moderate risk factors. Either way: aspirin 75 to 150 mg daily from 12 weeks until birth.",
     ["One high-risk factor, or two moderate.", "Aspirin 75–150 mg from 12 weeks."],
     terms=["aspirin 75 to 150 mg", "from 12 weeks", "two or more moderate risk factors", "chronic kidney disease"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "1 high-risk factor", "note": "previous HDP, CKD, autoimmune, diabetes, chronic HTN", "col": 0, "row": 0, "colour": "a2"},
             {"label": "or ≥2 moderate factors", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Aspirin 75–150 mg daily, from 12 weeks until birth", "col": 0, "row": 1, "cs": 2, "colour": "a1"}])

# u11-04 Diabetes in pregnancy
B.mk("u11-04", "med-gdm-numbers", "blocks", "GDM: diagnosis and targets",
     "Diagnosis uses the 75 g OGTT; treatment targets are tighter than the diagnostic cut-offs.",
     "A two-by-two table. Fasting glucose: diagnose GDM at 5.6 mmol/L or above; aim below 5.3 on treatment. After glucose or meals: diagnose at a 2-hour value of 7.8 or above; aim below 7.8 one hour after meals.",
     ["Diagnose: fasting ≥5.6 or 2 h ≥7.8.", "Treat to: fasting <5.3, 1 h after meals <7.8."],
     terms=["5.6 mmol/L or above", "7.8 mmol/L or above", "below 5.3 mmol/L", "oral glucose tolerance test"],
     cols=3, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Diagnose (OGTT)", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Target", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Fasting", "col": 0, "row": 1, "colour": "muted"},
             {"label": "≥5.6 mmol/L", "col": 1, "row": 1, "colour": "a2"},
             {"label": "<5.3 mmol/L", "col": 2, "row": 1, "colour": "a3"},
             {"label": "After", "col": 0, "row": 2, "colour": "muted"},
             {"label": "2 h ≥7.8", "col": 1, "row": 2, "colour": "a2"},
             {"label": "1 h after meal <7.8", "col": 2, "row": 2, "colour": "a3"}])

B.mk("u11-04", "med-gdm-ladder", "process", "Treating gestational diabetes",
     "Step up when targets are not met within one to two weeks.",
     "A chain: diet and exercise; then metformin; then insulin if targets are not met; fetal growth scans throughout; birth by 40+6 weeks for uncomplicated GDM.",
     ["Diet and exercise.", "Metformin.", "Insulin.", "Birth by 40+6 weeks."],
     terms=["diet and exercise", "metformin", "insulin", "40+6 weeks"],
     kind="chain", end="birth by 40+6 weeks if uncomplicated",
     steps=[{"label": "Diet, exercise"}, {"label": "Metformin"}, {"label": "Insulin", "note": "targets not met"}, {"label": "Growth scans"}])

B.mk("u11-04", "med-diabetes-fetal", "radial", "Why glucose matters for the baby",
     "Maternal glucose crosses the placenta; fetal insulin drives growth, then hypoglycaemia after birth.",
     "Diabetes in pregnancy in the centre with six arms: macrosomia; shoulder dystocia; polyhydramnios; pre-eclampsia; caesarean birth; neonatal hypoglycaemia. Pre-existing diabetes adds congenital anomalies, miscarriage and stillbirth.",
     ["Macrosomia.", "Shoulder dystocia.", "Polyhydramnios.", "Neonatal hypoglycaemia."],
     terms=["macrosomia", "shoulder dystocia", "polyhydramnios", "neonatal hypoglycaemia", "congenital anomalies"],
     count=7, inward=False, centre={"label": "Diabetes", "note": "in pregnancy"},
     arms=spread([{"label": "Macrosomia"}, {"label": "Shoulder dystocia"}, {"label": "Polyhydramnios"},
                  {"label": "Pre-eclampsia"}, {"label": "Neonatal hypo"}, {"label": "Anomalies", "note": "pre-existing"}]))

# u11-05 Labour
B.mk("u11-05", "med-labour-stages", "process", "The stages of labour",
     "Active management of the third stage with oxytocin reduces postpartum haemorrhage.",
     "A chain: latent first stage (contractions, cervix up to 4 cm); established first stage (4 cm to full dilatation, 10 cm); second stage (full dilatation to birth: passive then active pushing); third stage (birth to delivery of placenta and membranes).",
     ["Latent: to 4 cm.", "Established: 4 to 10 cm.", "Second: to birth.", "Third: placenta."],
     terms=["First stage", "Second stage", "Third stage", "latent", "established", "full dilatation", "Active management"],
     kind="chain",
     steps=[{"label": "Latent", "note": "to 4 cm"}, {"label": "Established", "note": "4 → 10 cm"},
            {"label": "Second stage", "note": "10 cm → baby"}, {"label": "Third stage", "note": "baby → placenta"}])

B.mk("u11-05", "med-partogram", "graph", "Spotting delay on the partogram",
     "Illustrative. NICE: suspect delay in a first labour if dilatation is under 2 cm in 4 hours.",
     "A graph of cervical dilatation (cm) against hours since 4 cm. A reference line rises at 0.5 cm per hour (2 cm in 4 hours). A slow labour rises at 0.3 cm per hour, reaching 5.2 cm at 4 hours: under 2 cm in 4 hours, so delay is suspected.",
     ["Plot dilatation over time.", "Under 2 cm in 4 hours: suspect delay.", "Options: amniotomy, oxytocin."],
     terms=["partogram", "less than 2 cm in 4 hours", "established"],
     labelHalo=True, range={"x": [0, 12], "y": [4, 10]}, ticks=[[2, 4, 6, 8, 10, 12], [4, 6, 8, 10]], grid=[2, 1], height=[300, 280], xLabelBelow=True,
     axisLabels=["hours since 4 cm", "cervix (cm)"],
     curves=[{"expr": "4+0.5*x", "domain": [0, 12], "colour": "a3", "width": 2, "label": "2 cm in 4 h", "labelAt": [8.5, 7.6]},
             {"expr": "4+0.3*x", "domain": [0, 12], "colour": "bad", "width": 3, "label": "slow labour", "labelAt": [10, 6.4]}],
     points=[{"x": 4, "y": 5.2, "label": "5.2 cm at 4 h: delay", "anchor": "start", "dx": 10, "dy": 18, "colour": "bad"}],
     checks=[{"type": "value", "expr": "4+0.5*x", "x": 4, "between": [5.99, 6.01], "name": "2 cm in 4 h"}])

B.mk("u11-05", "med-mechanism-birth", "process", "The mechanism of birth",
     "The head enters the pelvis transverse and leaves it anteroposterior.",
     "A chain of seven movements: engagement; descent; flexion; internal rotation; extension; restitution; external rotation.",
     ["Engagement.", "Descent.", "Flexion.", "Internal rotation.", "Extension.", "Restitution.", "External rotation."],
     terms=["engagement", "descent", "flexion", "internal rotation", "extension", "restitution", "external rotation"],
     kind="chain",
     steps=[{"label": "Engagement"}, {"label": "Descent"}, {"label": "Flexion"}, {"label": "Internal rotation"},
            {"label": "Extension"}, {"label": "Restitution"}, {"label": "External rotation"}])

# u11-06 Obstetric emergencies
B.mk("u11-06", "med-four-ts", "blocks", "The four Ts of postpartum haemorrhage",
     "Tone is by far the most common: rub up a contraction while treating.",
     "Four causes: tone (uterine atony, most common); trauma (tears); tissue (retained placenta); thrombin (clotting problems). Primary PPH is 500 mL or more within 24 hours; major PPH over 1,000 mL.",
     ["Tone.", "Trauma.", "Tissue.", "Thrombin."],
     terms=["four Ts", "tone", "trauma", "tissue", "thrombin", "uterine atony", "500 mL or more"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Tone", "note": "atony: most common", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Trauma", "note": "tears", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Tissue", "note": "retained placenta", "col": 2, "row": 0, "colour": "a1"},
             {"label": "Thrombin", "note": "clotting", "col": 3, "row": 0, "colour": "a4"}])

B.mk("u11-06", "med-pph-ladder", "process", "Uterotonics for atonic PPH, in order",
     "Check the contraindications as you go: ergometrine and hypertension, carboprost and asthma.",
     "A chain alongside ABC and large-bore access: uterine massage; oxytocin; ergometrine (avoid in hypertension); carboprost (avoid in asthma); misoprostol; tranexamic acid; theatre if bleeding continues.",
     ["Massage.", "Oxytocin.", "Ergometrine: not in hypertension.", "Carboprost: not in asthma.", "Misoprostol, TXA.", "Theatre."],
     terms=["uterine massage", "oxytocin", "ergometrine", "carboprost", "misoprostol", "tranexamic acid"],
     kind="chain", end="theatre if bleeding continues",
     steps=[{"label": "Massage"}, {"label": "Oxytocin"}, {"label": "Ergometrine", "note": "not if hypertensive"},
            {"label": "Carboprost", "note": "not if asthma"}, {"label": "Misoprostol, TXA"}])

B.mk("u11-06", "med-dystocia-prolapse", "blocks", "Shoulder dystocia and cord prolapse",
     "Both are timed emergencies: call for help first.",
     "Two columns. Shoulder dystocia: anterior shoulder behind the symphysis; call for help, McRoberts manoeuvre, suprapubic pressure, then internal manoeuvres; avoid excessive traction. Cord prolapse: cord below the presenting part; elevate the presenting part or fill the bladder, knee-chest or left lateral position, urgent birth, usually category 1 caesarean.",
     ["Dystocia: McRoberts, suprapubic pressure.", "Prolapse: lift presenting part, category 1 caesarean."],
     terms=["McRoberts manoeuvre", "suprapubic pressure", "Cord prolapse", "category 1 caesarean", "knee-chest"],
     cols=2, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Shoulder dystocia", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Cord prolapse", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Help → McRoberts", "note": "+ suprapubic pressure", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Lift presenting part", "note": "or fill bladder; knee-chest", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Internal manoeuvres", "note": "no excess traction", "col": 0, "row": 2, "colour": "a1"},
             {"label": "Category 1 caesarean", "col": 1, "row": 2, "colour": "a2"}])

# u11-07 Postnatal
B.mk("u11-07", "med-postnatal-timeline", "blocks", "The postnatal weeks",
     "Contraception is needed from day 21, even if breastfeeding and before periods return.",
     "A timeline: 0–24 hours, primary PPH; days 3–10, baby blues; day 21, contraception needed; about 6 weeks, the puerperium ends; 6–8 weeks, postnatal check; up to 12 weeks, secondary PPH possible.",
     ["Days 3–10: baby blues.", "Day 21: contraception.", "6 weeks: puerperium ends.", "6–8 weeks: check.", "To 12 weeks: secondary PPH."],
     terms=["day 21", "6 to 8 week postnatal check", "puerperium", "days 3 to 10", "12 weeks"],
     cols=5, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Days 3–10", "note": "baby blues", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Day 21", "note": "contraception needed", "col": 1, "row": 0, "colour": "a3"},
             {"label": "~6 weeks", "note": "puerperium ends", "col": 2, "row": 0, "colour": "a4"},
             {"label": "6–8 weeks", "note": "postnatal check", "col": 3, "row": 0, "colour": "a3"},
             {"label": "To 12 weeks", "note": "secondary PPH window", "col": 4, "row": 0, "colour": "a2"}])

B.mk("u11-07", "med-postnatal-complications", "radial", "What can go wrong after birth",
     "VTE risk peaks after birth, especially after caesarean.",
     "The postnatal woman in the centre with five arms: infection (endometritis, wound, mastitis, sepsis); venous thromboembolism; secondary PPH (retained tissue or infection); pelvic floor problems and incontinence; perinatal mental illness.",
     ["Infection.", "VTE.", "Secondary PPH.", "Pelvic floor.", "Mental health."],
     terms=["endometritis", "Venous thromboembolism", "Secondary PPH", "Pelvic floor", "mastitis"],
     count=6, inward=False, centre={"label": "After birth"},
     arms=spread([{"label": "Infection", "note": "endometritis, mastitis"}, {"label": "VTE", "note": "esp. after caesarean"},
                  {"label": "Secondary PPH", "note": "retained tissue"}, {"label": "Pelvic floor"}, {"label": "Mental health"}]))

B.mk("u11-07", "med-blues-vs-pnd", "blocks", "Baby blues or postnatal depression?",
     "Timing and duration separate them: blues pass within two weeks.",
     "Two columns. Baby blues: most women, tearful and low around days 3 to 10, resolves within two weeks, reassurance. Postnatal depression: about 1 in 10, persists, asked about low mood and loss of interest at contacts; psychological therapy, antidepressants where needed.",
     ["Blues: most women, gone in 2 weeks.", "PND: 1 in 10, persists, treat."],
     terms=["baby blues", "Postnatal depression", "1 in 10", "within two weeks", "loss of interest"],
     cols=2, rows=3, cover=True, rowH=64, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Baby blues", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Postnatal depression", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Most women", "note": "days 3–10", "col": 0, "row": 1, "colour": "a3"},
             {"label": "≈1 in 10", "note": "persists", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Resolves in 2 weeks", "col": 0, "row": 2, "colour": "a3"},
             {"label": "Therapy ± antidepressant", "col": 1, "row": 2, "colour": "a2"}])

# u11-08 Menstrual disorders
B.mk("u11-08", "med-amenorrhoea-tree", "decision-tree", "Absent periods",
     "Always exclude pregnancy first.",
     "A decision tree. Pregnancy test negative? If not, pregnancy. If negative: have periods ever started (by 15)? If not, primary amenorrhoea: assess. If they have, secondary amenorrhoea: consider low weight, exercise, stress, PCOS, hyperprolactinaemia, thyroid disease and premature ovarian insufficiency.",
     ["Pregnancy test first.", "Never started by 15: primary.", "Stopped: secondary causes."],
     terms=["Amenorrhoea", "pregnancy", "hyperprolactinaemia", "premature ovarian insufficiency"],
     start="a",
     nodes={"a": {"q": "Pregnancy test negative?", "yes": "b", "no": "o1"},
            "b": {"q": "Periods started by 15?", "yes": "o3", "no": "o2"},
            "o1": {"outcome": "Pregnant", "tone": "neutral"},
            "o2": {"outcome": "Primary: assess", "tone": "warn"},
            "o3": {"outcome": "Secondary: weight, stress, PCOS, prolactin, thyroid, POI", "tone": "warn"}})

B.mk("u11-08", "med-hmb", "blocks", "Heavy menstrual bleeding",
     "Defined by its effect on life, not a volume. LNG-IUS is first line without a significant structural cause.",
     "Causes in three groups: structural (fibroids, polyps, adenomyosis); bleeding disorders; endometrial hyperplasia or cancer. Check a full blood count. First line where no significant structural cause: the LNG-IUS.",
     ["Structural causes.", "Bleeding disorders.", "Hyperplasia or cancer.", "FBC; LNG-IUS first line."],
     terms=["Heavy menstrual bleeding", "fibroids", "adenomyosis", "bleeding disorders", "full blood count", "levonorgestrel intrauterine system"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Structural", "note": "fibroids, polyps, adenomyosis", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Bleeding disorder", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Hyperplasia / cancer", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Check FBC", "col": 0, "row": 1, "colour": "muted"},
             {"label": "LNG-IUS first line", "note": "if no significant structural cause", "col": 1, "row": 1, "cs": 2, "colour": "a3"}])

B.mk("u11-08", "med-rotterdam", "blocks", "PCOS: the Rotterdam criteria",
     "Two of three, after excluding other causes such as thyroid disease and hyperprolactinaemia.",
     "Three criteria: oligo- or anovulation; clinical or biochemical hyperandrogenism; polycystic ovaries on ultrasound. Two of the three make the diagnosis.",
     ["Anovulation.", "Hyperandrogenism.", "Polycystic ovaries.", "Two of three."],
     terms=["Rotterdam criteria", "anovulation", "hyperandrogenism", "polycystic ovaries"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Oligo- or anovulation", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Hyperandrogenism", "note": "clinical or biochemical", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Polycystic ovaries", "note": "on ultrasound", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Any 2 of 3, other causes excluded", "col": 0, "row": 1, "cs": 3, "colour": "a4"}])

# u11-09 Contraception
B.mk("u11-09", "med-ukmec", "blocks", "UKMEC categories",
     "Each method is graded separately for each condition.",
     "Four grades: 1, no restriction; 2, benefits generally outweigh risks; 3, risks generally outweigh benefits; 4, unacceptable health risk.",
     ["1: no restriction.", "2: benefits outweigh risks.", "3: risks outweigh benefits.", "4: unacceptable."],
     terms=["UKMEC", "no restriction", "unacceptable health risk"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "1", "note": "no restriction", "col": 0, "row": 0, "colour": "good"},
             {"label": "2", "note": "benefits generally outweigh risks", "col": 1, "row": 0, "colour": "a3"},
             {"label": "3", "note": "risks generally outweigh benefits", "col": 2, "row": 0, "colour": "a2"},
             {"label": "4", "note": "unacceptable risk", "col": 3, "row": 0, "colour": "bad"}])

B.mk("u11-09", "med-chc-ukmec4", "radial", "When combined hormonal contraception is UKMEC 4",
     "Oestrogen raises the risk of stroke and thrombosis; progestogen-only and copper methods remain options.",
     "Combined hormonal contraception (UKMEC 4) in the centre with four arms: migraine with aura; smoker aged 35 or over smoking 15 or more a day; history of VTE; some cardiovascular risks.",
     ["Migraine with aura.", "Heavy smoker 35+.", "Previous VTE.", "Cardiovascular risk."],
     terms=["migraine with aura", "15 or more cigarettes a day", "history of VTE", "stroke and thrombosis"],
     count=5, centre={"label": "No oestrogen", "note": "UKMEC 4"},
     arms=spread([{"label": "Migraine with aura"}, {"label": "Smoker ≥35", "note": "≥15 a day"}, {"label": "Previous VTE"}, {"label": "CV risk"}], 45))

B.mk("u11-09", "med-ec-windows", "blocks", "Emergency contraception: how long after?",
     "The copper IUD is the most effective, and also gives ongoing contraception.",
     "Three options by time window after unprotected intercourse: levonorgestrel, licensed up to 72 hours; ulipristal acetate, up to 120 hours; copper IUD, up to 5 days (or 5 days after the earliest likely ovulation), the most effective.",
     ["Levonorgestrel: 72 h.", "Ulipristal: 120 h.", "Copper IUD: 5 days, most effective."],
     terms=["levonorgestrel", "ulipristal acetate", "72 hours", "120 hours", "copper IUD"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Levonorgestrel", "note": "up to 72 h", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Ulipristal", "note": "up to 120 h", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Copper IUD", "note": "up to 5 days; most effective", "col": 2, "row": 0, "colour": "good"}])

# u11-10 Subfertility
B.mk("u11-10", "med-conception-curve", "graph", "How quickly couples conceive",
     "84% conceive within a year and 92% within two: why NICE assesses after one year.",
     "A rising curve of the percentage of couples who have conceived against months of trying. It reaches 84% at 12 months and 92% at 24 months, flattening out.",
     ["84% by 1 year.", "92% by 2 years.", "Assess after 1 year (earlier if 36+)."],
     terms=["84%", "92%", "1 year", "36 or over"],
     labelHalo=True, range={"x": [0, 24], "y": [0, 100]}, ticks=[[6, 12, 18, 24], [25, 50, 75, 100]], grid=[6, 25], height=[300, 280], xLabelBelow=True,
     axisLabels=["months trying", "% conceived"],
     curves=[{"expr": "92.84*(1-exp(-0.196*x))", "domain": [0, 24], "colour": "a1", "width": 3}],
     points=[{"x": 12, "y": 84, "label": "84% at 1 year", "anchor": "end", "dx": -8, "dy": -14, "colour": "a1"},
             {"x": 24, "y": 92, "label": "92% at 2 years", "anchor": "end", "dx": -8, "dy": 22, "colour": "a1"}],
     checks=[{"type": "value", "expr": "92.84*(1-exp(-0.196*x))", "x": 12, "between": [83, 85], "name": "84 at 12"},
             {"type": "value", "expr": "92.84*(1-exp(-0.196*x))", "x": 24, "between": [91, 93], "name": "92 at 24"}])

B.mk("u11-10", "med-subfertility-causes", "blocks", "Causes of subfertility",
     "Approximate NICE figures; they add to more than 100% because some couples have more than one cause.",
     "Five causes with approximate shares: male factor about 30%; unexplained about 25%; ovulatory disorders about 25%; tubal damage about 20%; uterine or peritoneal about 10%.",
     ["Male 30%.", "Unexplained 25%.", "Ovulatory 25%.", "Tubal 20%.", "Uterine 10%."],
     terms=["male factor", "unexplained", "ovulatory disorders", "tubal damage", "uterine or peritoneal"],
     cols=5, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Male", "note": "≈30%", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Unexplained", "note": "≈25%", "col": 1, "row": 0, "colour": "muted"},
             {"label": "Ovulatory", "note": "≈25%", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Tubal", "note": "≈20%", "col": 3, "row": 0, "colour": "a3"},
             {"label": "Uterine, peritoneal", "note": "≈10%", "col": 4, "row": 0, "colour": "a4"}])

B.mk("u11-10", "med-fertility-tests", "blocks", "Three questions, three tests",
     "Is she ovulating, are the tubes open, and is the sperm normal?",
     "Ovulation: mid-luteal (day 21 of a 28-day cycle) progesterone. Tubes: hysterosalpingography or HyCoSy; laparoscopy and dye if pelvic disease. Sperm: semen analysis, repeated if abnormal.",
     ["Day 21 progesterone.", "HSG or HyCoSy.", "Semen analysis."],
     terms=["progesterone", "hysterosalpingography", "laparoscopy and dye", "semen analysis", "Tubal patency"],
     cols=3, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Ovulating?", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Tubes open?", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Sperm normal?", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Day-21 progesterone", "col": 0, "row": 1, "colour": "a1"},
             {"label": "HSG / HyCoSy", "note": "laparoscopy if pelvic disease", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Semen analysis", "note": "repeat if abnormal", "col": 2, "row": 1, "colour": "a3"}])

# u11-11 Menopause
B.mk("u11-11", "med-menopause-defs", "blocks", "Perimenopause, menopause and POI",
     "Over 45 with typical symptoms: a clinical diagnosis, no FSH test needed.",
     "Three terms. Perimenopause: changing cycles and symptoms before the last period. Menopause: defined after 12 months without a period; average UK age 51. Premature ovarian insufficiency: before 40; raised FSH on two samples 4 to 6 weeks apart; hormone treatment until at least the usual age of menopause.",
     ["Perimenopause: the run-up.", "Menopause: 12 months, average 51.", "POI: before 40, two FSH levels."],
     terms=["Perimenopause", "12 months without a period", "51", "Premature ovarian insufficiency", "before 40", "4 to 6 weeks apart"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Perimenopause", "note": "changing cycles, symptoms", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Menopause", "note": "12 months no period; average 51", "col": 1, "row": 0, "colour": "a1"},
             {"label": "POI", "note": "<40; FSH raised twice, 4–6 wk apart", "col": 2, "row": 0, "colour": "a2"}])

B.mk("u11-11", "med-menopause-effects", "radial", "Effects of the menopause",
     "Short-term symptoms and long-term risks both come from falling oestrogen.",
     "Falling oestrogen in the centre with five arms: vasomotor (hot flushes, night sweats); mood, sleep and concentration; genitourinary syndrome of menopause; osteoporosis; cardiovascular risk.",
     ["Hot flushes.", "Mood and sleep.", "Genitourinary syndrome.", "Osteoporosis.", "Cardiovascular risk."],
     terms=["Vasomotor", "hot flushes", "Genitourinary syndrome of menopause", "osteoporosis", "cardiovascular risk"],
     count=6, inward=False, centre={"label": "Oestrogen ↓"},
     arms=spread([{"label": "Vasomotor", "note": "flushes, sweats"}, {"label": "Mood, sleep"}, {"label": "GSM", "note": "dryness, urinary"},
                  {"label": "Osteoporosis"}, {"label": "CV risk"}]))

B.mk("u11-11", "med-hrt-choice", "blocks", "Choosing HRT",
     "A uterus needs a progestogen; a clot risk favours the skin over the mouth.",
     "Two questions. Uterus present: oestrogen with a progestogen, to protect against endometrial hyperplasia and cancer. No uterus: oestrogen alone. Route: transdermal oestrogen does not increase VTE risk; oral oestrogen does.",
     ["Uterus: add progestogen.", "No uterus: oestrogen alone.", "Transdermal: no VTE rise."],
     terms=["oestrogen with a progestogen", "endometrial hyperplasia", "oestrogen alone", "Transdermal", "VTE risk"],
     cols=2, rows=2, cover=True, rowH=90, narrowGrid=True, narrowRowH=90,
     blocks=[{"label": "Uterus", "note": "oestrogen + progestogen", "col": 0, "row": 0, "colour": "a1"},
             {"label": "No uterus", "note": "oestrogen alone", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Transdermal", "note": "no rise in VTE", "col": 0, "row": 1, "colour": "good"},
             {"label": "Oral", "note": "raises VTE risk", "col": 1, "row": 1, "colour": "a2"}])

# u11-12 Gynae cancers
B.mk("u11-12", "med-cervical-screening", "process", "Cervical screening with HPV primary testing",
     "Testing for the virus first means most people need no cytology at all.",
     "A chain: invite people with a cervix aged 25 to 64; test the sample for high-risk HPV; HPV-positive samples go to cytology; abnormal cytology leads to colposcopy.",
     ["Invite 25–64.", "HPV test.", "HPV positive: cytology.", "Abnormal: colposcopy."],
     terms=["25 to 64", "HPV primary testing", "cytology", "colposcopy"],
     kind="chain", end="HPV vaccination at 12–13 prevents most cases",
     steps=[{"label": "Invite", "note": "aged 25–64"}, {"label": "HPV test"}, {"label": "Cytology", "note": "if HPV positive"}, {"label": "Colposcopy", "note": "if abnormal"}])

B.mk("u11-12", "med-gynae-cancer-clues", "blocks", "Three cancers, three clues",
     "Postmenopausal bleeding is endometrial cancer until proven otherwise.",
     "Three columns. Cervix: postcoital or intermenstrual bleeding; HPV 16 and 18. Endometrium: postmenopausal bleeding, transvaginal ultrasound for endometrial thickness. Ovary: persistent bloating and early satiety; CA125, ultrasound if 35 IU/mL or above.",
     ["Cervix: postcoital bleeding.", "Endometrium: postmenopausal bleeding.", "Ovary: bloating; CA125."],
     terms=["postcoital", "Postmenopausal bleeding", "bloating", "CA125", "35 IU/mL"],
     cols=3, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=90,
     blocks=[{"label": "Cervix", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Endometrium", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Ovary", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Postcoital, IMB", "note": "HPV 16, 18", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Postmenopausal bleed", "note": "TV ultrasound", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Bloating", "note": "CA125 ≥35 → US", "col": 2, "row": 1, "colour": "a3"}])

B.mk("u11-12", "med-unopposed-oestrogen", "radial", "Endometrial cancer: unopposed oestrogen",
     "Each risk factor means more oestrogen, or less progesterone, acting on the endometrium.",
     "Unopposed oestrogen in the centre with six arms: obesity; nulliparity; late menopause; PCOS; tamoxifen; and, separately, Lynch syndrome.",
     ["Obesity.", "Nulliparity.", "Late menopause.", "PCOS.", "Tamoxifen.", "Lynch syndrome."],
     terms=["unopposed oestrogen", "obesity", "nulliparity", "late menopause", "tamoxifen", "Lynch syndrome"],
     count=7, centre={"label": "Endometrial cancer"},
     arms=spread([{"label": "Obesity"}, {"label": "Nulliparity"}, {"label": "Late menopause"},
                  {"label": "PCOS"}, {"label": "Tamoxifen"}, {"label": "Lynch syndrome", "note": "genetic"}]))

# u11-13 STIs
B.mk("u11-13", "med-sti-treatment", "blocks", "Test and treat",
     "Culture gonorrhoea before treating: resistance is rising.",
     "Five rows. Chlamydia: NAAT; doxycycline 100 mg twice daily for 7 days. Gonorrhoea: culture for sensitivities; ceftriaxone 1 g IM. Syphilis: benzathine penicillin. Genital herpes: aciclovir. Trichomonas: metronidazole.",
     ["Chlamydia: doxycycline.", "Gonorrhoea: ceftriaxone.", "Syphilis: benzathine penicillin.", "Herpes: aciclovir.", "Trichomonas: metronidazole."],
     terms=["doxycycline 100 mg twice daily for 7 days", "ceftriaxone 1 g intramuscularly", "benzathine penicillin", "aciclovir", "metronidazole", "NAAT"],
     cols=2, rows=5, cover=True, rowH=56, narrowGrid=True, narrowRowH=64,
     blocks=[{"label": "Chlamydia", "note": "NAAT", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Doxycycline 7 days", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Gonorrhoea", "note": "culture first", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Ceftriaxone 1 g IM", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Syphilis", "col": 0, "row": 2, "colour": "a3"},
             {"label": "Benzathine penicillin", "col": 1, "row": 2, "colour": "a3"},
             {"label": "Genital herpes", "col": 0, "row": 3, "colour": "a4"},
             {"label": "Aciclovir", "col": 1, "row": 3, "colour": "a4"},
             {"label": "Trichomonas", "col": 0, "row": 4, "colour": "muted"},
             {"label": "Metronidazole", "col": 1, "row": 4, "colour": "muted"}])

B.mk("u11-13", "med-syphilis-stages", "process", "The stages of syphilis",
     "Secondary syphilis is the great mimic: a rash that includes the palms and soles.",
     "A chain: primary, a painless chancre; secondary, rash including palms and soles; latent, no symptoms; tertiary, heart and nervous system disease.",
     ["Primary: painless chancre.", "Secondary: rash on palms and soles.", "Latent.", "Tertiary: heart and nerves."],
     terms=["primary", "painless chancre", "palms and soles", "latent", "tertiary"],
     kind="chain",
     steps=[{"label": "Primary", "note": "painless chancre"}, {"label": "Secondary", "note": "rash, palms and soles"},
            {"label": "Latent", "note": "silent"}, {"label": "Tertiary", "note": "heart, nervous system"}])

B.mk("u11-13", "med-chlamydia-harms", "radial", "Why asymptomatic chlamydia matters",
     "Most infections cause no symptoms, so testing, not symptoms, finds them.",
     "Untreated chlamydia in the centre with four arms: pelvic inflammatory disease; ectopic pregnancy; tubal subfertility; epididymo-orchitis.",
     ["PID.", "Ectopic pregnancy.", "Tubal subfertility.", "Epididymo-orchitis."],
     terms=["asymptomatic", "pelvic inflammatory disease", "ectopic pregnancy", "tubal subfertility", "epididymo-orchitis"],
     count=5, inward=False, centre={"label": "Chlamydia", "note": "often silent"},
     arms=spread([{"label": "PID"}, {"label": "Ectopic"}, {"label": "Tubal subfertility"}, {"label": "Epididymo-orchitis"}], 45))

# u11-14 Development
B.mk("u11-14", "med-milestones", "blocks", "Milestones by domain",
     "Median ages: half of children have the skill by then. Limit ages are later.",
     "A table of four domains by three milestones. Gross motor: head control 3 months, sits 6–8 months, walks 12 months. Fine motor and vision: reaches 4–6 months, pincer 10–12 months, draws a circle 3 years. Speech and language: babbles 6 months, first words 12 months, two-word phrases 2 years. Social: smile 6 weeks, stranger awareness 8–10 months, plays alongside others 2 years.",
     ["Gross motor: walks at 12 months.", "Fine motor: pincer at 10–12 months.", "Speech: two words at 2 years.", "Social: smile at 6 weeks."],
     terms=["Gross motor", "Fine motor", "pincer grip", "two-word phrases", "social smile", "stranger awareness"],
     cols=5, rows=5, cover=True, rowH=54, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Gross motor", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Fine motor", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Speech", "col": 3, "row": 0, "colour": "a3"},
             {"label": "Social", "col": 4, "row": 0, "colour": "a4"},
             {"label": "≈3 m", "col": 0, "row": 1, "colour": "muted"},
             {"label": "Head control", "col": 1, "row": 1, "colour": "a1"},
             {"label": "", "col": 2, "row": 1, "colour": "muted"},
             {"label": "", "col": 3, "row": 1, "colour": "muted"},
             {"label": "Smile (6 wk)", "col": 4, "row": 1, "colour": "a4"},
             {"label": "≈6 m", "col": 0, "row": 2, "colour": "muted"},
             {"label": "Sits (6–8 m)", "col": 1, "row": 2, "colour": "a1"},
             {"label": "Reaches (4–6 m)", "col": 2, "row": 2, "colour": "a2"},
             {"label": "Babbles", "col": 3, "row": 2, "colour": "a3"},
             {"label": "", "col": 4, "row": 2, "colour": "muted"},
             {"label": "≈12 m", "col": 0, "row": 3, "colour": "muted"},
             {"label": "Walks", "col": 1, "row": 3, "colour": "a1"},
             {"label": "Pincer grip", "col": 2, "row": 3, "colour": "a2"},
             {"label": "First words", "col": 3, "row": 3, "colour": "a3"},
             {"label": "Stranger aware (8–10 m)", "col": 4, "row": 3, "colour": "a4"},
             {"label": "2–3 y", "col": 0, "row": 4, "colour": "muted"},
             {"label": "", "col": 1, "row": 4, "colour": "muted"},
             {"label": "Circle (3 y)", "col": 2, "row": 4, "colour": "a2"},
             {"label": "2-word phrases", "col": 3, "row": 4, "colour": "a3"},
             {"label": "Plays alongside", "col": 4, "row": 4, "colour": "a4"}])

B.mk("u11-14", "med-median-limit", "graph", "Median age and limit age",
     "Illustrative. Not walking by 18 months needs assessment even though many walk later than 12.",
     "An S-shaped curve of the percentage of children walking independently against age in months. Half walk by about 12 months (the median age). Almost all walk by 18 months (the limit age): not walking by then prompts assessment.",
     ["Median: half have the skill.", "Limit: almost all have it.", "Past the limit: assess."],
     terms=["Median ages", "limit ages", "not walking by 18 months"],
     labelHalo=True, range={"x": [6, 24], "y": [0, 100]}, ticks=[[6, 9, 12, 15, 18, 21, 24], [25, 50, 75, 100]], grid=[3, 25], height=[300, 280], xLabelBelow=True,
     axisLabels=["age (months)", "% walking"],
     curves=[{"expr": "100/(1+exp(-0.8*(x-12)))", "domain": [6, 24], "colour": "a1", "width": 3}],
     points=[{"x": 12, "y": 50, "label": "median 12 m", "anchor": "start", "dx": 10, "dy": 4, "colour": "a1"},
             {"x": 18, "y": 99.2, "label": "limit 18 m", "anchor": "start", "dx": 8, "dy": 20, "colour": "bad"}],
     checks=[{"type": "value", "expr": "100/(1+exp(-0.8*(x-12)))", "x": 12, "between": [49, 51], "name": "median"}])

B.mk("u11-14", "med-corrected-age", "blocks", "Correcting for prematurity, worked",
     "Correct until about 2 years by subtracting the weeks born early.",
     "A worked example. Born at 32 weeks: 8 weeks early. At 6 months (26 weeks) after birth, corrected age is 26 − 8 = 18 weeks, about 4 months. Judge milestones against 4 months, not 6.",
     ["Born 8 weeks early.", "Actual 6 months.", "Corrected about 4 months."],
     terms=["Correct for prematurity", "subtracting the weeks born early", "2 years"],
     cols=3, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Born at 32 weeks", "note": "8 weeks early", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Actual age 6 months", "note": "≈26 weeks", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Corrected ≈4 months", "note": "26 − 8 = 18 weeks", "col": 2, "row": 0, "colour": "good"}])

# u11-15 Sick child
B.mk("u11-15", "med-child-shock-order", "process", "Shock in children: early and late signs",
     "Hypotension is a late, pre-arrest sign: act on the earlier ones.",
     "A chain from early to late: tachycardia; prolonged capillary refill; reduced urine output; hypotension (late).",
     ["Tachycardia.", "Slow capillary refill.", "Less urine.", "Hypotension: late."],
     terms=["hypotension is a late sign", "tachycardia", "prolonged capillary refill", "reduced urine output"],
     kind="chain", end="hypotension = decompensation",
     steps=[{"label": "Tachycardia", "note": "early"}, {"label": "Capillary refill ↑"}, {"label": "Urine output ↓"}, {"label": "Hypotension", "note": "late"}])

B.mk("u11-15", "med-traffic-tree", "decision-tree", "Using the traffic light system",
     "Simplified from NICE NG143. Any infant under 3 months with 38 °C or higher is high risk.",
     "A decision tree for a feverish child under 5. No red features, and aged 3 months or over (or under 3 months without fever of 38 °C)? If not, red: urgent assessment. If so: no amber features? If there are, amber: face-to-face assessment and safety-netting. If not, green: home care with safety-netting.",
     ["Red or young infant with fever: urgent.", "Amber: assess, safety-net.", "Green: home, safety-net."],
     terms=["traffic light system", "Red", "Amber", "green features", "38 °C or higher"],
     start="a",
     nodes={"a": {"q": "No red features, and not <3 m with ≥38 °C?", "yes": "b", "no": "o1"},
            "b": {"q": "No amber features?", "yes": "o3", "no": "o2"},
            "o1": {"outcome": "Red: urgent", "tone": "warn"},
            "o2": {"outcome": "Amber: assess", "tone": "neutral"},
            "o3": {"outcome": "Green: home with safety-netting", "tone": "good"}})

B.mk("u11-15", "med-safety-net", "radial", "Safety-netting: come back if…",
     "Verbal and written advice, and how to seek help.",
     "Safety-netting in the centre with six arms: non-blanching rash; fits; breathing difficulty; drowsiness; reduced fluid intake or urine output; and how to seek help.",
     ["Non-blanching rash.", "Fits.", "Breathing difficulty.", "Drowsiness.", "Less fluid or urine."],
     terms=["safety-netting", "non-blanching rash", "fits", "breathing difficulty", "drowsiness"],
     count=6, inward=False, centre={"label": "Come back if"},
     arms=spread([{"label": "Non-blanching rash"}, {"label": "Fits"}, {"label": "Breathing difficulty"},
                  {"label": "Drowsy"}, {"label": "Less fluid, urine"}]))

# u11-16 Newborn
B.mk("u11-16", "med-nipe", "radial", "The NIPE: four targets",
     "Within 72 hours of birth and again at 6 to 8 weeks.",
     "Newborn examination in the centre with four arms: eyes (red reflex: cataract, retinoblastoma); heart (murmurs, congenital disease); hips (developmental dysplasia); testes (undescended).",
     ["Eyes: red reflex.", "Heart.", "Hips.", "Testes."],
     terms=["NIPE", "72 hours", "red reflex", "developmental dysplasia", "undescended"],
     count=5, centre={"label": "NIPE", "note": "72 h and 6–8 wk"},
     arms=spread([{"label": "Eyes", "note": "red reflex"}, {"label": "Heart", "note": "murmurs"}, {"label": "Hips", "note": "DDH"}, {"label": "Testes", "note": "undescended"}], 45))

B.mk("u11-16", "med-jaundice-timing", "blocks", "Neonatal jaundice: timing tells you",
     "Jaundice in the first 24 hours is never physiological.",
     "Three windows. Within 24 hours: pathological (for example haemolysis), urgent bilirubin. After 24 hours, settling by about 2 weeks: physiological. Beyond 14 days at term (21 preterm): prolonged, check conjugated bilirubin; pale stools and dark urine suggest biliary atresia.",
     ["<24 h: pathological.", "24 h–2 weeks: physiological.", ">14 days: conjugated bilirubin."],
     terms=["Jaundice within 24 hours", "physiological jaundice", "Prolonged jaundice", "conjugated bilirubin", "biliary atresia"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "< 24 hours", "note": "pathological: urgent bilirubin", "col": 0, "row": 0, "colour": "bad"},
             {"label": "24 h → 2 weeks", "note": "physiological", "col": 1, "row": 0, "colour": "good"},
             {"label": "> 14 days (21 preterm)", "note": "conjugated bilirubin; biliary atresia?", "col": 2, "row": 0, "colour": "a2"}])

B.mk("u11-16", "med-blood-spot", "radial", "The newborn blood spot test",
     "Taken ideally on day 5.",
     "Blood spot test in the centre with five arms: sickle cell disease; cystic fibrosis; congenital hypothyroidism; phenylketonuria; MCADD deficiency and other inherited metabolic diseases.",
     ["Sickle cell.", "Cystic fibrosis.", "Hypothyroidism.", "PKU.", "MCADD."],
     terms=["blood spot", "day 5", "cystic fibrosis", "congenital hypothyroidism", "phenylketonuria", "MCADD"],
     count=6, inward=False, centre={"label": "Blood spot", "note": "day 5"},
     arms=spread([{"label": "Sickle cell"}, {"label": "Cystic fibrosis"}, {"label": "Hypothyroidism"}, {"label": "PKU"}, {"label": "MCADD", "note": "+ other metabolic"}]))

# u11-17 Respiratory
B.mk("u11-17", "med-resp-red-flags", "radial", "Red flags in a breathless child",
     "Any of these means severe illness: senior review.",
     "A breathless child in the centre with seven arms: grunting; marked chest wall recession; tracheal tug; cyanosis; apnoea; exhaustion; inability to feed.",
     ["Grunting.", "Recession.", "Tracheal tug.", "Cyanosis.", "Apnoea.", "Exhaustion.", "Can't feed."],
     terms=["grunting", "chest wall recession", "tracheal tug", "cyanosis", "apnoea", "exhaustion", "inability to feed"],
     count=8, centre={"label": "Severe"},
     arms=spread([{"label": "Grunting"}, {"label": "Recession"}, {"label": "Tracheal tug"}, {"label": "Cyanosis"},
                  {"label": "Apnoea"}, {"label": "Exhaustion"}, {"label": "Can't feed"}]))

B.mk("u11-17", "med-wheeze-or-asthma", "blocks", "Viral-induced wheeze or asthma?",
     "Wheeze only with colds, in a preschool child, is not asthma.",
     "Two columns. Viral-induced wheeze: preschool, only with colds, well between. Asthma: recurrent wheeze, cough and breathlessness with several triggers, often atopy; over 5, confirm with objective tests.",
     ["Viral wheeze: only with colds.", "Asthma: multiple triggers, atopy, objective tests over 5."],
     terms=["Viral-induced wheeze", "only with colds", "atopy", "objective tests"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Viral-induced wheeze", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Asthma", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Preschool", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Recurrent, many triggers", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Only with colds", "col": 0, "row": 2, "colour": "a3"},
             {"label": "Atopy; tests if over 5", "col": 1, "row": 2, "colour": "a1"}])

B.mk("u11-17", "med-croup-steps", "process", "Treating croup",
     "One dose of oral dexamethasone for every child with croup.",
     "A chain: barking cough and stridor; oral dexamethasone 0.15 mg/kg; if severe, nebulised adrenaline; senior help.",
     ["Recognise: bark, stridor.", "Dexamethasone 0.15 mg/kg.", "Severe: nebulised adrenaline.", "Senior help."],
     terms=["barking cough", "stridor", "dexamethasone (0.15 mg/kg)", "nebulised adrenaline"],
     kind="chain",
     steps=[{"label": "Bark, stridor", "note": "6 m–3 y"}, {"label": "Dexamethasone", "note": "0.15 mg/kg oral"},
            {"label": "Severe?", "note": "nebulised adrenaline"}, {"label": "Senior help"}])

# u11-18 Infections and immunisation
B.mk("u11-18", "med-imms-timeline", "process", "The UK routine schedule, outline",
     "Always check the current Green Book: the schedule changes.",
     "A chain: 8 weeks, 6-in-1 (diphtheria, tetanus, pertussis, polio, Hib, hepatitis B), MenB and rotavirus; further doses in the first year; 1 year, MMR; early childhood, second MMR dose.",
     ["8 weeks: 6-in-1, MenB, rotavirus.", "More doses in year 1.", "1 year: MMR.", "Early childhood: MMR 2."],
     terms=["8 weeks", "6-in-1", "MenB", "rotavirus", "MMR", "Green Book"],
     kind="chain", end="check the current Green Book",
     steps=[{"label": "8 weeks", "note": "6-in-1, MenB, rotavirus"}, {"label": "First year", "note": "further doses"},
            {"label": "1 year", "note": "MMR"}, {"label": "Early childhood", "note": "MMR 2nd dose"}])

B.mk("u11-18", "med-childhood-rashes", "blocks", "Four childhood infections",
     "Measles and scarlet fever are notifiable.",
     "Four infections. Measles: fever, cough, coryza, conjunctivitis, Koplik spots, rash from behind the ears; notifiable. Scarlet fever: group A strep, sandpaper rash, strawberry tongue; penicillin V for 10 days; notifiable. Chickenpox: itchy vesicles in crops. Hand, foot and mouth: coxsackievirus, mouth ulcers, vesicles on hands and feet.",
     ["Measles: Koplik spots.", "Scarlet fever: sandpaper rash.", "Chickenpox: crops.", "HFMD: hands, feet, mouth."],
     terms=["Measles", "Koplik spots", "Scarlet fever", "sandpaper", "Chickenpox", "coxsackievirus", "penicillin V for 10 days"],
     cols=2, rows=2, cover=True, rowH=100,
     blocks=[{"label": "Measles", "note": "3 Cs, Koplik spots, rash behind ears; notifiable", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Scarlet fever", "note": "sandpaper rash, strawberry tongue; pen V 10 days", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Chickenpox", "note": "itchy vesicles in crops", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Hand, foot and mouth", "note": "coxsackie: ulcers, vesicles", "col": 1, "row": 1, "colour": "a1"}])

B.mk("u11-18", "med-kawasaki", "radial", "Kawasaki disease",
     "Fever for 5 days or more plus the features; untreated it risks coronary artery aneurysms.",
     "Fever for 5 days or more in the centre with five arms: bilateral conjunctival injection; red cracked lips and strawberry tongue; rash; cervical lymphadenopathy; changes in hands and feet, later peeling. Complication: coronary artery aneurysms.",
     ["Conjunctivae.", "Lips and tongue.", "Rash.", "Neck nodes.", "Hands and feet."],
     terms=["Kawasaki disease", "fever for 5 days or more", "conjunctival injection", "strawberry tongue", "cervical lymphadenopathy", "coronary artery aneurysms"],
     count=6, centre={"label": "Fever ≥5 days", "note": "risk: coronary aneurysm"},
     arms=spread([{"label": "Conjunctivae", "note": "bilateral"}, {"label": "Lips, tongue", "note": "cracked, strawberry"}, {"label": "Rash"},
                  {"label": "Neck nodes"}, {"label": "Hands, feet", "note": "later peeling"}]))

# u11-19 Growth
B.mk("u11-19", "med-centile-crossing", "graph", "Crossing centiles",
     "Illustrative curves. One measurement shows size; the trend shows growth.",
     "Three centile lines (9th, 50th, 91st) for weight against age to 24 months. A child born on the 50th centile tracks it to 6 months, then falls to below the 9th by 18 months: crossing two centile spaces, faltering growth.",
     ["Plot serial weights.", "Compare with centile lines.", "Falling two spaces from the middle: faltering growth."],
     terms=["growth charts", "serial measurements", "faltering growth", "centile spaces"],
     labelHalo=True, range={"x": [0, 24], "y": [2, 16]}, ticks=[[6, 12, 18, 24], [4, 8, 12, 16]], grid=[6, 2], height=[320, 300], xLabelBelow=True,
     axisLabels=["age (months)", "weight (kg)"],
     curves=[{"expr": "4.2+10*(1-exp(-x/7))", "domain": [0, 24], "colour": "a3", "width": 2, "label": "91st", "labelAt": [22, 14.6]},
             {"expr": "3.5+8.6*(1-exp(-x/7))", "domain": [0, 24], "colour": "a3", "width": 2, "label": "50th", "labelAt": [22, 12.4]},
             {"expr": "2.8+7.3*(1-exp(-x/7))", "domain": [0, 24], "colour": "a3", "width": 2, "label": "9th", "labelAt": [22, 9.2]}],
     points=[{"x": 0, "y": 3.5, "colour": "a1"}, {"x": 3, "y": 6.4, "colour": "a1"}, {"x": 6, "y": 8.0, "colour": "a1"},
             {"x": 9, "y": 8.4, "colour": "bad"}, {"x": 12, "y": 8.6, "colour": "bad"},
             {"x": 18, "y": 8.9, "label": "below 9th: faltering", "anchor": "start", "dx": 8, "dy": 18, "colour": "bad"}],
     checks=[{"type": "value", "expr": "2.8+7.3*(1-exp(-x/7))", "x": 18, "between": [9.1, 9.7], "name": "9th at 18"}])

B.mk("u11-19", "med-faltering-rule", "blocks", "NICE: how far is too far?",
     "Infants starting low have less room to fall before it matters.",
     "Faltering growth in infants: a fall across one or more centile spaces if birth weight was below the 9th centile; two or more if between the 9th and 91st; three or more if above the 91st; or any weight below the 2nd centile.",
     ["Birth weight <9th: 1 space.", "9th–91st: 2 spaces.", ">91st: 3 spaces.", "Or below the 2nd."],
     terms=["faltering growth", "below the 9th centile", "between the 9th and 91st", "above the 91st", "2nd centile"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Birth <9th", "note": "fall ≥1 space", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Birth 9th–91st", "note": "fall ≥2 spaces", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Birth >91st", "note": "fall ≥3 spaces", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Any", "note": "weight <2nd centile", "col": 3, "row": 0, "colour": "bad"}])

B.mk("u11-19", "med-short-stature", "blocks", "Short stature: normal variants and disease",
     "Slowing height velocity is more worrying than short height alone.",
     "Normal variants: familial (short parents, normal velocity) and constitutional delay (late puberty, catches up). Pathological: hypothyroidism, growth hormone deficiency, Turner syndrome, coeliac disease, chronic illness. Check velocity and mid-parental height.",
     ["Familial.", "Constitutional delay.", "Pathological: thyroid, GH, Turner, coeliac.", "Velocity matters most."],
     terms=["familial", "constitutional delay", "growth hormone deficiency", "Turner syndrome", "height velocity", "Mid-parental height"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Familial", "note": "matches parents", "col": 0, "row": 0, "colour": "good"},
             {"label": "Constitutional delay", "note": "late, catches up", "col": 1, "row": 0, "colour": "good"},
             {"label": "Pathological", "note": "thyroid, GH, Turner, coeliac, chronic", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Slowing velocity worries more than short height", "col": 0, "row": 1, "cs": 3, "colour": "a1"}])

# u11-20 Congenital heart disease
B.mk("u11-20", "med-chd-groups", "blocks", "Three groups of congenital heart disease",
     "VSD is the most common lesion; AVSD is common in Down syndrome.",
     "Three columns. Acyanotic left-to-right shunts: VSD, ASD, PDA, AVSD. Outflow obstruction: aortic and pulmonary stenosis, coarctation. Cyanotic right-to-left: tetralogy of Fallot, transposition of the great arteries.",
     ["Left-to-right: VSD, ASD, PDA.", "Obstruction: stenoses, coarctation.", "Cyanotic: Fallot, transposition."],
     terms=["left-to-right", "ventricular septal defect", "coarctation of the aorta", "right-to-left", "tetralogy of Fallot", "transposition of the great arteries"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "L → R shunt", "note": "VSD, ASD, PDA, AVSD; acyanotic", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Outflow obstruction", "note": "AS, PS, coarctation", "col": 1, "row": 0, "colour": "a3"},
             {"label": "R → L, cyanotic", "note": "Fallot, transposition", "col": 2, "row": 0, "colour": "a2"}])

B.mk("u11-20", "med-fallot", "radial", "Tetralogy of Fallot",
     "Four features from one developmental fault; it causes cyanotic spells.",
     "Tetralogy of Fallot in the centre with four arms: ventricular septal defect; pulmonary stenosis; overriding aorta; right ventricular hypertrophy.",
     ["VSD.", "Pulmonary stenosis.", "Overriding aorta.", "RV hypertrophy."],
     terms=["Tetralogy of Fallot", "pulmonary stenosis", "overriding aorta", "right ventricular hypertrophy"],
     count=5, centre={"label": "Fallot", "note": "cyanotic spells"},
     arms=spread([{"label": "VSD"}, {"label": "Pulmonary stenosis"}, {"label": "Overriding aorta"}, {"label": "RV hypertrophy"}], 45))

B.mk("u11-20", "med-murmur-innocent", "blocks", "Innocent or pathological murmur?",
     "A well child with a soft, short systolic murmur that changes with posture is usually fine.",
     "Two columns. Innocent: soft, systolic, short, left sternal edge, varies with posture, no thrill, normal heart sounds, well child. Pathological: diastolic or loud (grade 3 or more), thrill, symptoms such as breathlessness or poor feeding.",
     ["Innocent: soft, systolic, varies, well.", "Pathological: diastolic, loud, thrill, symptoms."],
     terms=["innocent", "soft, systolic, short", "varying with posture", "diastolic", "grade 3 or more", "thrill"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Innocent", "col": 0, "row": 0, "colour": "good"},
             {"label": "Pathological", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Soft, systolic, short", "col": 0, "row": 1, "colour": "good"},
             {"label": "Diastolic or grade ≥3", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Varies with posture", "col": 0, "row": 2, "colour": "good"},
             {"label": "Thrill, symptoms", "col": 1, "row": 2, "colour": "bad"}])

B.mk("u11-20", "med-duct-dependent", "process", "A duct-dependent lesion declares itself",
     "Prostaglandin E keeps the duct open until surgery.",
     "A chain: duct-dependent lesion such as transposition or severe coarctation; the ductus arteriosus closes in the first days; collapse or cyanosis; prostaglandin E reopens or keeps the duct open.",
     ["Duct-dependent lesion.", "Duct closes.", "Collapse or cyanosis.", "Prostaglandin E."],
     terms=["Duct-dependent lesions", "ductus arteriosus", "prostaglandin E", "collapse or cyanosis"],
     kind="chain", end="then definitive surgery",
     steps=[{"label": "Duct-dependent lesion", "note": "TGA, severe coarctation"}, {"label": "Duct closes", "note": "first days"},
            {"label": "Collapse / cyanosis"}, {"label": "Prostaglandin E", "note": "keeps duct open"}])

# u11-21 Safeguarding
B.mk("u11-21", "med-injury-concern", "radial", "Injuries that raise concern",
     "\"Those who don't cruise rarely bruise.\"",
     "Concern in the centre with six arms: an inconsistent or changing explanation; delay in seeking care; bruising in a non-mobile baby; patterned bruises or bruises on ears, neck or torso; posterior rib or metaphyseal fractures; burns from cigarettes or immersion, or a torn frenulum.",
     ["Inconsistent story.", "Delay.", "Bruise in a non-mobile baby.", "Pattern or site.", "Rib or metaphyseal fracture.", "Burns, torn frenulum."],
     terms=["inconsistent", "Delay in seeking care", "Bruising in a non-mobile baby", "Patterned bruises", "posterior rib or metaphyseal fractures", "torn frenulum"],
     count=7, centre={"label": "Concern"},
     arms=spread([{"label": "Story doesn't fit"}, {"label": "Delay"}, {"label": "Non-mobile bruise"},
                  {"label": "Pattern, site", "note": "ears, neck, torso"}, {"label": "Rib, metaphysis", "note": "fractures"}, {"label": "Burns, frenulum"}]))

B.mk("u11-21", "med-safeguard-steps", "process", "Acting on a concern",
     "The child's welfare is paramount (Children Act 1989).",
     "A chain: listen to the child; record accurately with body maps; discuss with a senior or the named safeguarding lead; refer to children's social care, or the police if the child is in immediate danger.",
     ["Listen.", "Record, body map.", "Discuss with named lead.", "Refer: social care or police."],
     terms=["paramount", "body maps", "named safeguarding lead", "children's social care", "immediate danger"],
     kind="chain", end="police if in immediate danger",
     steps=[{"label": "Listen"}, {"label": "Record", "note": "body map"}, {"label": "Discuss", "note": "named lead"}, {"label": "Refer", "note": "children's social care"}])

# u11-22 Paediatric emergencies
B.mk("u11-22", "med-apls-weight", "graph", "Estimating a child's weight (APLS)",
     "Use a measured weight when you can; the formula is for emergencies.",
     "Two straight lines of estimated weight against age. 1 to 5 years: (2 × age) + 8, from 10 kg at 1 year to 18 kg at 5. 6 to 12 years: (3 × age) + 7, from 25 kg at 6 to 43 kg at 12. Worked: a 4-year-old is about 16 kg.",
     ["1–5 years: 2 × age + 8.", "6–12 years: 3 × age + 7.", "4 years ≈ 16 kg."],
     terms=["(2 × age in years) + 8 kg", "(3 × age in years) + 7 kg", "APLS"],
     labelHalo=True, range={"x": [0, 12], "y": [0, 50]}, ticks=[[1, 2, 4, 6, 8, 10, 12], [10, 20, 30, 40, 50]], grid=[2, 10], height=[300, 280], xLabelBelow=True,
     axisLabels=["age (years)", "weight (kg)"],
     curves=[{"expr": "2*x+8", "domain": [1, 5], "colour": "a1", "width": 3, "label": "2 × age + 8", "labelAt": [2.2, 24]},
             {"expr": "3*x+7", "domain": [6, 12], "colour": "a2", "width": 3, "label": "3 × age + 7", "labelAt": [8.2, 42]}],
     points=[{"x": 4, "y": 16, "label": "4 y ≈ 16 kg", "anchor": "start", "dx": 10, "dy": 16, "colour": "a1"}],
     checks=[{"type": "value", "expr": "2*x+8", "x": 4, "between": [15.9, 16.1], "name": "16 kg"},
             {"type": "value", "expr": "3*x+7", "x": 10, "between": [36.9, 37.1], "name": "37 kg"}])

B.mk("u11-22", "med-paeds-adrenaline", "blocks", "IM adrenaline doses in anaphylaxis",
     "1 mg/mL (1:1000) into the anterolateral thigh; repeat after 5 minutes if needed.",
     "Three age bands: 6 months to 6 years, 150 micrograms (0.15 mL); 6 to 12 years, 300 micrograms (0.3 mL); over 12, 500 micrograms (0.5 mL).",
     ["6 m–6 y: 150 µg.", "6–12 y: 300 µg.", ">12: 500 µg."],
     terms=["intramuscular adrenaline", "150 micrograms", "300 micrograms", "500 micrograms", "1 mg/mL"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "6 months–6 years", "note": "150 µg = 0.15 mL", "col": 0, "row": 0, "colour": "a3"},
             {"label": "6–12 years", "note": "300 µg = 0.3 mL", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Over 12", "note": "500 µg = 0.5 mL", "col": 2, "row": 0, "colour": "a2"}])

B.mk("u11-22", "med-paeds-status", "process", "A seizure that won't stop",
     "Treat at 5 minutes; no more than two benzodiazepine doses.",
     "A chain: seizure lasting 5 minutes or more; buccal midazolam or IV lorazepam; a second dose; then a second-line drug: levetiracetam, phenytoin or phenobarbital.",
     ["5 minutes: treat.", "Midazolam or lorazepam.", "Second dose.", "Levetiracetam, phenytoin or phenobarbital."],
     terms=["5 minutes or more", "buccal midazolam", "IV lorazepam", "levetiracetam", "phenytoin", "phenobarbital"],
     kind="chain",
     steps=[{"label": "≥5 minutes"}, {"label": "Benzodiazepine", "note": "buccal midazolam / IV lorazepam"},
            {"label": "Second dose"}, {"label": "Second line", "note": "levetiracetam, phenytoin, phenobarbital"}])

B.mk("u11-22", "med-febrile-seizure", "blocks", "A simple febrile seizure",
     "Any feature outside these makes it complex: look harder for a cause.",
     "Simple febrile seizure: age about 6 months to 5 years, with fever; generalised; lasting under 15 minutes; not recurring within 24 hours.",
     ["6 months to 5 years.", "Generalised.", "Under 15 minutes.", "No repeat in 24 hours."],
     terms=["Febrile seizures", "6 months to 5 years", "generalised", "under 15 minutes", "within 24 hours"],
     cols=4, rows=1, cover=True, rowH=110,
     blocks=[{"label": "6 m–5 y", "note": "with fever", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Generalised", "col": 1, "row": 0, "colour": "a3"},
             {"label": "< 15 minutes", "col": 2, "row": 0, "colour": "a4"},
             {"label": "No repeat in 24 h", "col": 3, "row": 0, "colour": "a2"}])

R = [("u11-09", "nurs-contraception-methods", "Contraception, from most to least effective in typical use"),
     ("u11-09", "nurs-emergency-contraception", "Emergency contraception"),
     ("u11-10", "bio-gcse-ivf-steps", "In vitro fertilisation (IVF)"),
     ("u11-07", "nurs-maternal-warning-signs", "Warning signs in pregnancy and after birth"),
     ("u11-13", "nurs-sti-key", "Key sexually transmitted infections"),
     ("u11-14", "nurs-dev-red-flags", "Developmental red flags by age"),
     ("u11-15", "nurs-fever-traffic-light", "NICE traffic light system for feverish children"),
     ("u11-15", "nurs-children-differences", "Why children are different"),
     ("u11-15", "nurs-child-compensation", "How a sick child compensates, then collapses"),
     ("u11-15", "nurs-paeds-abcde", "ABCDE in children"),
     ("u11-16", "nurs-newborn-checks", "A newborn's first checks"),
     ("u11-17", "nurs-paeds-resp-compare", "Bronchiolitis, croup and acute asthma"),
     ("u11-18", "bio-herd-immunity", "How much immunity stops an outbreak?"),
     ("u11-18", "nurs-vaccine-types", "Types of vaccine"),
     ("u11-19", "nurs-growth-flags", "Growth patterns that need assessment"),
     ("u11-21", "nurs-child-abuse-categories", "Categories of child abuse"),
     ("u11-21", "nurs-child-protection-process", "The child protection process (England)"),
     ("u11-22", "nurs-paeds-bls", "Paediatric basic life support (healthcare staff)"),
     ("u11-22", "nurs-seizure-response", "During and after a seizure")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
