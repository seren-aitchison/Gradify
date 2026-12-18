// School 15: Special Populations. UK, as at 2026.
// Format: kit/course/notes.js. Standard: docs/CURRICULUM_CONTENT_STANDARD.md
// EDUCATION ONLY. Use the BNF, BNF for Children, SPCs, UKTIS, LactMed/SPS and local guidance. Any dose is illustrative.
export default `
## Children and young people
S: Children aren't small adults: their bodies handle medicines differently and change rapidly as they grow. Safe paediatric practice means accurate weight-based doses, suitable formulations and involving the child and family.
O: Explain how pharmacokinetics differ in children
O: Apply safe practice to paediatric prescribing and supply
T: BNF for Children (BNFC) | The UK reference for paediatric medicines, doses and licensing
T: Off-label use | Using a licensed medicine outside its marketing authorisation, common in children
H: Differences in children
- **Absorption** varies with gastric pH and emptying; **distribution** differs with body water and fat; **metabolism** matures over the first years; **renal clearance** reaches adult levels in infancy.
- Doses are usually by weight or age bands, sometimes by body surface area; check the BNFC and never exceed the adult dose.
- Many medicines are used off-label because trials in children are limited.
D: pha-child-dose-method
D: nurs-children-differences
H: Safe practice
- Confirm weight (recent and in kg), check the calculation, and watch for tenfold errors.
- Choose suitable formulations: liquids (check strength and excipients such as alcohol, sugar and propylene glycol), dispersible tablets; supply oral syringes for accurate measuring.
- Involve the child and family; consider Gillick competence for young people.
- Refer unwell children with red flags (non-blanching rash, breathing difficulty, drowsiness, dehydration) for urgent assessment.
- Medicines to avoid: aspirin under 16 (Reye's syndrome, except specialist use), codeine under 12, and some OTC cough and cold medicines under 6.
D: pha-child-avoid
D: pha-tenfold-error
D: pha-child-safe-supply
K: Dose children by weight or age using the BNFC, check for tenfold errors, choose suitable formulations and avoid aspirin, codeine under 12 and some cough remedies.
!: Using a kitchen teaspoon to measure a child's antibiotic dose.
Q: Why is aspirin avoided in children under 16? | Because of the risk of Reye's syndrome.
Q: What is the commonest serious paediatric dosing error? | A tenfold error, often from misplaced decimal points.
SUM: Children's pharmacokinetics change with age.
SUM: Accurate doses and formulations keep children safe.
SRC: Joint Formulary Committee and RCPCH, BNF for Children | guidance | 2026 | https://bnfc.nice.org.uk/
SRC: MHRA, Drug Safety Update: codeine for analgesia, restricted use in children | guidance | 2013-07 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u15-01-q1@1: What is the UK reference for medicines in children? | BNF for Children | The Green Book | The Orange Guide | The MEP only | The Drug Tariff | The BNFC covers paediatric doses and licensing.
M2#pharmacy-u15-01-q2@2: Why are oral syringes supplied with children's liquids? | To measure small doses accurately | To make the medicine taste better | Because spoons are illegal | To increase the dose | To store the medicine | Household spoons vary in volume and cause errors.
M2#pharmacy-u15-01-q3@1: Which OTC medicine is avoided in children under 16? | Aspirin | Paracetamol | Ibuprofen in most children | Emollients | Saline drops | Aspirin is linked to Reye's syndrome in children.

## Neonates
S: Neonates, especially premature babies, are the most vulnerable patients. Immature organs, tiny doses and specialised formulations make neonatal pharmacy a high-risk specialist area.
O: Describe how neonatal physiology affects medicines
O: Identify common neonatal medicines and safety issues
T: Neonate | A baby in the first 28 days of life
T: Corrected gestational age | Age adjusted for prematurity, which affects dosing and development
H: Neonatal physiology
- Immature liver enzymes and kidneys mean slower clearance; doses and intervals depend on gestational and postnatal age.
- Higher body water changes distribution; thin skin increases absorption of topical products.
- Some drugs are dangerous: chloramphenicol (grey baby syndrome), and excipients such as benzyl alcohol.
H: Common medicines and safety
- **Vitamin K** at birth to prevent haemorrhagic disease of the newborn.
- **Antibiotics** for suspected early-onset infection (benzylpenicillin with gentamicin, with gentamicin level monitoring).
- **Caffeine citrate** for apnoea of prematurity: caffeine citrate and caffeine base doses differ, so check the product and units.
- Dose calculations involve very small volumes: double checks, standard concentrations and smart pumps reduce tenfold errors.
- Use neonatal formularies, the BNFC and local protocols.
D: pha-neonate-meds
D: pha-caffeine-salt
K: Neonates clear drugs slowly and need doses by gestational and postnatal age; use standard concentrations and double checks to avoid tenfold errors.
!: Confusing caffeine citrate with caffeine base when calculating a dose.
Q: Why is vitamin K given at birth? | To prevent haemorrhagic disease of the newborn.
Q: Which antibiotic causes grey baby syndrome? | Chloramphenicol.
SUM: Neonates have immature organs and handle drugs differently.
SUM: Tiny doses demand rigorous checks.
SRC: NICE NG195, Neonatal infection: antibiotics for prevention and treatment | guidance | 2024 | https://www.nice.org.uk/guidance/ng195
SRC: Joint Formulary Committee and RCPCH, BNF for Children: neonates | guidance | 2026 | https://bnfc.nice.org.uk/
M1#pharmacy-u15-02-q1@1: How long is the neonatal period? | The first 28 days of life | The first year | The first 6 months | The first 7 days only | Until walking | A neonate is a baby in the first 28 days of life.
M2#pharmacy-u15-02-q2@2: Why do neonates need longer dosing intervals for gentamicin? | Immature kidneys clear it more slowly | Neonates metabolise it more quickly | Neonates absorb it poorly from the gut | Neonates have a smaller volume of distribution | Neonates are less sensitive to ototoxicity | Reduced clearance causes accumulation and toxicity.
M3#pharmacy-u15-02-q3@2: Why are tenfold errors more likely in neonatal care? | Very small doses and volumes make decimal errors easy | Neonates need larger doses per kg than older children | Neonatal doses are calculated from body surface area | Standard concentrations aren't used in neonatal units | Neonates are weighed only once, at birth | Small volumes and decimals make errors common, so double checks are used.

## Pregnancy
S: Medicines in pregnancy can affect the fetus, but untreated illness also causes harm. Pharmacists balance risks using reliable information and support women to make informed choices.
O: Explain how medicines can affect the fetus at different stages
O: Advise on medicines in pregnancy using reliable sources
T: Teratogen | A substance causing birth defects
T: UKTIS | The UK Teratology Information Service, providing evidence on medicines and exposures in pregnancy
H: Risk by stage
- **First trimester** (organogenesis, especially weeks 3 to 8): highest risk of structural defects.
- **Second and third trimesters**: effects on growth and function (for example NSAIDs and the fetal kidneys and ductus arteriosus).
- **Near delivery**: effects on labour and the newborn (such as withdrawal or breathing problems).
D: pha-pregnancy-stages
H: Advice and key medicines
- Known teratogens: valproate, isotretinoin, warfarin, methotrexate, mycophenolate, ACE inhibitors (later pregnancy), some antiepileptics, retinoids.
- **Folic acid** before conception and in early pregnancy (higher doses for some women, such as those with diabetes, obesity or on antiepileptics, as specified in NICE guidance; check the BNF).
- **Safer choices** exist for many conditions: paracetamol for pain, some antihistamines, and specific antibiotics.
- Don't stop essential medicines (antiepileptics, antidepressants, asthma inhalers) suddenly: refer for specialist advice.
- Use UKTIS and Best Use of Medicines in Pregnancy (BUMPS) resources.
D: pha-pregnancy-dont-stop
D: med-teratogens
K: The first trimester carries the highest risk of defects; avoid known teratogens, give folic acid, and use UKTIS to support decisions; don't stop essential medicines suddenly.
!: Advising a pregnant woman to stop her antiepileptic immediately without specialist advice.
Q: When is the risk of structural birth defects highest? | In the first trimester, especially weeks 3 to 8.
Q: What is UKTIS? | The UK Teratology Information Service.
SUM: Medicine effects depend on pregnancy stage.
SUM: Balance treatment benefits against fetal risk using reliable information.
SRC: UK Teratology Information Service, Best Use of Medicines in Pregnancy (BUMPS) | guidance | 2026 | https://www.medicinesinpregnancy.org/
SRC: Joint Formulary Committee, British National Formulary: prescribing in pregnancy | guidance | 2026 | https://bnf.nice.org.uk/
M1#pharmacy-u15-03-q1@1: Which vitamin should be taken before and in early pregnancy? | Folic acid | Vitamin A | Vitamin K | Vitamin E | Vitamin C | Folic acid before conception and in early pregnancy reduces neural tube defects.
M2#pharmacy-u15-03-q2@2: Which painkiller is generally preferred in pregnancy? | Paracetamol | Ibuprofen in the third trimester | Codeine long term | Aspirin at high doses | Naproxen | Paracetamol is the preferred analgesic when needed.
M2#pharmacy-u15-03-q3@1: Why are NSAIDs avoided in the third trimester? | They can affect the fetal kidneys and ductus arteriosus | They can cause neural tube defects in the fetus | They can cause gestational diabetes in the mother | They can trigger premature labour and bleeding | They can cause fetal growth to slow in the womb | NSAIDs can cause premature closure of the ductus arteriosus.

## Breastfeeding
S: Most medicines are compatible with breastfeeding, and stopping breastfeeding unnecessarily has harms. Pharmacists help mothers continue safely by checking evidence and monitoring infants.
O: Explain factors affecting medicine transfer into breast milk
O: Advise on medicines during breastfeeding
T: Milk to plasma ratio | The ratio of drug concentration in milk to plasma, one indicator of transfer
T: Relative infant dose | The infant's dose from milk as a percentage of the mother's weight-adjusted dose
H: Transfer into milk
- Higher transfer: small, lipid-soluble, non-ionised, low protein-bound drugs with long half-lives.
- Infant factors: premature or ill infants are more vulnerable; risk falls as feeding reduces.
- Timing doses after feeds can reduce infant exposure.
D: pha-milk-transfer
H: Advice
- Most common medicines (paracetamol, ibuprofen, many antibiotics, most antidepressants such as sertraline) are compatible.
- Avoid or use with care: codeine (opioid toxicity in infants of ultrarapid metabolisers), high-dose aspirin, some cytotoxics, amiodarone, lithium (specialist advice).
- Monitor infants for drowsiness, poor feeding, rash or diarrhoea.
- Use SPS (Specialist Pharmacy Service) breastfeeding resources, the BNF, LactMed and UK Drugs in Lactation Advisory Service.
- Encourage mothers to tell every prescriber and pharmacist they're breastfeeding, and refer for specialist advice on long-term or high-risk medicines.
D: pha-bf-compatible
K: Most medicines are compatible with breastfeeding; avoid codeine; use specialist resources and monitor the infant.
!: Advising a mother to stop breastfeeding to take amoxicillin.
Q: Why is codeine avoided when breastfeeding? | Ultrarapid metabolisers can pass on enough morphine to harm the infant.
Q: Name a reliable source on medicines in breastfeeding. | For example the SPS breastfeeding resources or LactMed.
SUM: Most medicines are compatible with breastfeeding.
SUM: Use specialist resources and monitor the infant.
SRC: Specialist Pharmacy Service, Safety in breastfeeding | guidance | 2026 | https://www.sps.nhs.uk/
SRC: MHRA, Drug Safety Update: codeine, not to be used by breastfeeding mothers | guidance | 2013-07 | https://www.gov.uk/drug-safety-update
M1#pharmacy-u15-04-q1@1: Which analgesic is generally compatible with breastfeeding? | Paracetamol | Codeine | High-dose aspirin | Tramadol long term | Dihydrocodeine | Paracetamol passes into milk in small amounts.
M2#pharmacy-u15-04-q2@2: Which drug property increases transfer into breast milk? | High lipid solubility | High protein binding | Large molecular size | Short half-life | Ionisation | Lipid-soluble drugs cross into milk more readily.
M2#pharmacy-u15-04-q3@1: What should a mother on a new medicine watch for in her baby? | Drowsiness or poor feeding | Rapid weight gain | A raised temperature | Teething pain | Dry skin or eczema | These may signal drug effects in the infant.

## Older people
S: Older people take the most medicines and are most vulnerable to their harms. Age-related changes, multiple conditions and frailty make careful review essential.
O: Explain how ageing affects pharmacokinetics and pharmacodynamics
O: Identify high-risk medicines in older people
T: STOPP/START | Criteria listing potentially inappropriate medicines (STOPP) and potentially omitted medicines (START) in older people
T: Anticholinergic burden | The cumulative effect of medicines with anticholinergic activity, linked to confusion and falls
H: Changes with age
- Reduced kidney function (estimate with creatinine clearance for narrow-margin drugs), reduced liver metabolism, more body fat and less water.
- Increased sensitivity to sedatives, anticholinergics, opioids and antihypertensives.
- More conditions and medicines, so more interactions.
D: med-older-rx
D: pha-ageing-pk
H: High-risk medicines
- **Falls**: sedatives, antihypertensives, antipsychotics, opioids.
- **Confusion**: anticholinergics (oxybutynin, amitriptyline, chlorphenamine), benzodiazepines.
- **Bleeding**: NSAIDs, anticoagulants with antiplatelets.
- **AKI**: NSAIDs, ACE inhibitors and diuretics in dehydration.
- Use STOPP/START, anticholinergic burden scales and the BNF; involve the person in decisions about what matters to them.
- Start low and go slow with new medicines; review regularly, including after falls, confusion or hospital admissions.
D: pha-older-harms
K: Ageing reduces clearance and increases sensitivity; watch sedatives, anticholinergics, NSAIDs and antihypertensives, and use STOPP/START.
!: Recommending a sedating antihistamine for sleep to an 85-year-old with dementia.
Q: What does STOPP stand for? | Screening Tool of Older Persons' Prescriptions.
Q: Name two anticholinergic medicines that cause confusion. | For example oxybutynin and amitriptyline.
SUM: Older people are more sensitive to many medicines.
SUM: Use structured tools to review medicines.
SRC: O'Mahony D et al, STOPP/START criteria for potentially inappropriate prescribing in older people: version 3 | journal | 2023 | https://doi.org/10.1007/s41999-023-00777-y
SRC: NICE NG56, Multimorbidity: clinical assessment and management | guidance | 2016 | https://www.nice.org.uk/guidance/ng56
M1#pharmacy-u15-05-q1@1: Which medicine type increases confusion in older people? | Anticholinergics | Emollients | Vitamin D | Paracetamol at normal doses | Saline eye drops | Anticholinergics impair memory and cause confusion.
M2#pharmacy-u15-05-q2@2: Why may creatinine clearance be preferred to eGFR in older people? | eGFR can overestimate function in low body weight | eGFR underestimates function in older people | Creatinine clearance is always more accurate | eGFR can't be calculated for people over 80 | eGFR includes body weight, which is unreliable | Cockcroft-Gault accounts for weight and is used for narrow-margin drugs.
M3#pharmacy-u15-05-q3@2: Which combination raises the risk of falls in older people? | Zopiclone and an antihypertensive | Paracetamol and emollient | Vitamin D and calcium | Saline nasal spray and an eye lubricant | A statin and aspirin | Sedation plus low blood pressure increases falls.

## Prescribing in renal impairment
S: Kidney impairment causes many medicines to accumulate, and some worsen kidney function further. Adjusting doses and choosing safer drugs prevents harm.
O: Estimate kidney function and adjust medicines appropriately
O: Identify medicines to avoid or adjust in renal impairment
T: Cockcroft-Gault equation | A formula estimating creatinine clearance from age, weight, sex and serum creatinine
T: Renally cleared drug | A drug or active metabolite mainly excreted by the kidneys
H: Estimating function
- **eGFR** (CKD-EPI) for most drugs; **creatinine clearance** (Cockcroft-Gault) for narrow-margin drugs, older people, and extremes of weight, as the BNF advises.
- Use actual body weight unless the SPC or local guidance says otherwise.
D: pha-crcl-or-egfr
H: Adjusting medicines
- **Reduce dose or extend interval**: gentamicin, vancomycin, DOACs, low-molecular-weight heparins, many antibiotics, gabapentin and pregabalin.
- **Avoid or use with care**: metformin (review at reduced eGFR), NSAIDs, nitrofurantoin (reduced efficacy and toxicity), lithium, morphine (metabolites accumulate: oxycodone or alfentanil may be preferred in severe impairment), sulfonylureas (hypoglycaemia).
- Check the BNF renal impairment sections, SPC and the Renal Drug Database.
- Monitor kidney function and levels where needed; review when function changes.
D: pha-renal-adjust
D: pha-renal-accumulate
K: Estimate function properly (creatinine clearance for narrow-margin drugs), then reduce, extend or avoid renally cleared and nephrotoxic drugs using the BNF and SPC.
!: Continuing morphine at the usual dose in someone with severe kidney impairment.
Q: Which equation estimates creatinine clearance? | Cockcroft-Gault.
Q: Why is morphine problematic in kidney impairment? | Its active metabolites accumulate, causing toxicity.
SUM: Kidney impairment requires dose adjustment for many drugs.
SUM: Use the right estimate of kidney function.
SRC: Joint Formulary Committee, British National Formulary: prescribing in renal impairment | guidance | 2026 | https://bnf.nice.org.uk/
SRC: Specialist Pharmacy Service, Using the Cockcroft-Gault equation to estimate creatinine clearance | guidance | 2024 | https://www.sps.nhs.uk/
NUM1#pharmacy-u15-06-q1@1: Using Cockcroft-Gault, estimate creatinine clearance (ml/min) for a 70-year-old man weighing 70 kg with serum creatinine 100 micromol/L. Use CrCl = (140 - age) x weight x 1.23 / creatinine. Illustrative calculation only. | 60.27 | 0.5 | ml/min | (140 - 70) x 70 x 1.23 / 100 = 60.27 ml/min.
M1#pharmacy-u15-06-q2@2: Which opioid's metabolites accumulate in kidney impairment? | Morphine | Alfentanil | Fentanyl patches in most cases | Buprenorphine in most cases | None | Morphine-6-glucuronide accumulates and causes toxicity.
M2#pharmacy-u15-06-q3@1: Which drug may need a reduced dose in kidney impairment? | Gabapentin | Paracetamol at normal doses | Emollient | Saline drops | Levothyroxine | Gabapentin is renally cleared and accumulates.

## Prescribing in hepatic impairment
S: Liver disease alters drug metabolism, protein binding and clotting, but there's no simple test to adjust doses. Choosing safer medicines and specialist advice keep people safe.
O: Explain why hepatic impairment complicates prescribing
O: Choose safer medicines for people with liver disease
T: First-pass metabolism | Metabolism of a drug by the liver before it reaches the circulation
T: Hepatotoxic | Able to cause liver damage
H: Why it's complicated
- No test reliably predicts drug handling in liver disease; Child-Pugh grades severity.
- Reduced first-pass metabolism increases bioavailability of high-extraction drugs (some opioids, beta-blockers).
- Low albumin, clotting problems, ascites, encephalopathy and kidney dysfunction add to risks.
D: pha-hepatic-pk-changes
H: Safer choices
- **Avoid**: NSAIDs (bleeding, renal failure, fluid retention), sedatives that precipitate encephalopathy, constipating drugs, hepatotoxic drugs.
- **Use with care**: opioids (lower doses, longer intervals), paracetamol (usually suitable, sometimes reduced dose in risk factors).
- Monitor clinical response and liver tests; involve hepatology teams.
- Check the BNF hepatic impairment section and SPC.
- Refer people with jaundice, confusion or bleeding urgently; these may signal decompensated liver disease.
D: pha-hepatic-refer
D: pha-hepatic-choices
K: No test guides dosing in liver disease; avoid NSAIDs, sedatives and constipating drugs, start opioids low, and use the BNF and specialist advice.
!: Prescribing naproxen to someone with cirrhosis and ascites.
Q: Why is liver disease harder to dose for than kidney disease? | There's no single test that predicts drug handling.
Q: Why avoid NSAIDs in cirrhosis? | They cause bleeding, kidney failure and fluid retention.
SUM: Liver disease changes drug handling unpredictably.
SUM: Choose safer medicines and seek advice.
SRC: Joint Formulary Committee, British National Formulary: prescribing in hepatic impairment | guidance | 2026 | https://bnf.nice.org.uk/
SRC: NICE NG50, Cirrhosis in over 16s: assessment and management | guidance | 2023 | https://www.nice.org.uk/guidance/ng50
M1#pharmacy-u15-07-q1@1: Which score grades chronic liver disease severity? | Child-Pugh | CHA2DS2-VASc | FeverPAIN | NEWS2 | Wells | Child-Pugh uses bilirubin, albumin, clotting, ascites and encephalopathy.
M2#pharmacy-u15-07-q2@2: Why can oral bioavailability increase in liver disease? | Reduced first-pass metabolism | Increased renal clearance | Faster gastric emptying | Lower body fat | Increased protein binding | Less of the drug is removed by the liver before reaching the circulation.
M2#pharmacy-u15-07-q3@1: Which medicine type can precipitate hepatic encephalopathy? | Sedatives | Emollients | Vitamin D | Saline drops | Topical antifungals | Reduced clearance and brain sensitivity cause confusion.

## Polypharmacy and deprescribing
S: Taking many medicines increases the risk of harm, interactions and burden. Structured medication review and deprescribing help people take only the medicines that benefit them.
O: Describe problematic polypharmacy and structured medication reviews
O: Apply a person-centred approach to deprescribing
T: Problematic polypharmacy | Multiple medicines where harms or burden outweigh benefits
T: Deprescribing | Planned, supervised reduction or stopping of medicines that may no longer help
H: Polypharmacy
- Appropriate polypharmacy treats multiple conditions well; problematic polypharmacy causes harm.
- Risk factors: older age, multimorbidity, frailty, multiple prescribers, hospital discharge.
- **Structured medication reviews** (SMRs) in primary care networks target people at highest risk.
H: Deprescribing
- Use a structured approach (such as the NHS Scotland 7 steps): aims, essential medicines, unnecessary medicines, effectiveness, safety, cost-effectiveness, adherence and the person's views.
- Prioritise medicines with high harm and low benefit (sedatives, anticholinergics, long-term PPIs without indication, preventive medicines with limited life expectancy).
- Taper medicines that cause withdrawal (benzodiazepines, antidepressants, opioids, beta-blockers, gabapentinoids).
- Agree decisions with the person; monitor and review after changes.
D: pha-taper-list
D: nurs-deprescribing
D: pha-seven-steps
K: Review polypharmacy with structured approaches, deprescribe high-harm, low-benefit medicines with the person, and taper those causing withdrawal.
!: Stopping a long-term benzodiazepine abruptly as part of a medication review.
Q: What is deprescribing? | The planned, supervised reduction or stopping of medicines that may no longer help.
Q: Name two medicines needing tapering when stopped. | For example benzodiazepines and antidepressants.
SUM: Problematic polypharmacy causes harm and burden.
SUM: Deprescribing is planned, shared and monitored.
SRC: Scottish Government, Polypharmacy guidance: realistic prescribing | guidance | 2018 | https://www.therapeutics.scot.nhs.uk/polypharmacy/
SRC: NICE NG5, Medicines optimisation: the safe and effective use of medicines | guidance | 2015 | https://www.nice.org.uk/guidance/ng5
M1#pharmacy-u15-08-q1@1: What makes polypharmacy problematic? | Harms or burden of the medicines outweigh their benefits | Taking more than two medicines | Any use of generic medicines | Taking medicines from more than one pharmacy | Using a dosette box | Appropriate polypharmacy can be beneficial; it's problematic when harms or burden outweigh benefits.
M2#pharmacy-u15-08-q2@2: Which medicine should be tapered rather than stopped abruptly? | A benzodiazepine | A topical emollient | A saline nasal spray | A multivitamin | A short course of antibiotics | Abrupt withdrawal can cause rebound and seizures.
M3#pharmacy-u15-08-q3@2: Which medicine is often a good candidate for deprescribing? | A long-term PPI without a current indication | Insulin in type 1 diabetes | Levothyroxine for hypothyroidism | An inhaled steroid in active asthma | Anticoagulation for AF with high stroke risk | PPIs started for short-term reasons are often continued unnecessarily.

## Frailty
S: Frailty is a state of reduced reserve, making people vulnerable to sudden decline from minor stresses. Medicines contribute to falls, confusion and hospital admission, so reviewing them is central to frailty care.
O: Describe frailty and how it is assessed
O: Adapt medicines management for people living with frailty
T: Frailty | A long-term condition of reduced physiological reserve, increasing vulnerability to minor stressors
T: Clinical Frailty Scale | A 9-point scale describing fitness to terminal illness, used to guide care
H: Recognising frailty
- Presentations: falls, immobility, delirium, incontinence, and sensitivity to medicines.
- Tools: Clinical Frailty Scale, electronic frailty index in primary care.
D: nurs-clinical-frailty-scale
D: pha-frailty-presentations
H: Medicines in frailty
- Reassess goals: preventive medicines with long time to benefit (such as tight glucose or blood pressure targets) may cause more harm than good.
- Relax targets: avoid hypoglycaemia and low blood pressure.
- Review falls-risk and anticholinergic medicines.
- Simplify regimens and formulations; check swallowing and dexterity.
- Use tools such as STOPPFrail, comprehensive geriatric assessment and the BNF; plan together with the person and carers.
- Monitor for sudden changes (falls, confusion, not eating or drinking) that may signal medicine harm or acute illness, and refer promptly.
D: pha-frailty-meds
K: Frailty increases sensitivity to medicines; relax targets, stop medicines with little remaining benefit, and reduce falls and confusion risks.
!: Keeping a frail 90-year-old on intensive glucose targets that cause hypoglycaemia.
Q: Name a tool to assess frailty. | For example the Clinical Frailty Scale.
Q: Why are treatment targets relaxed in frailty? | To avoid harms such as hypoglycaemia and falls.
SUM: Frailty changes the balance of benefit and harm.
SUM: Review and simplify medicines with the person.
SRC: British Geriatrics Society, Fit for Frailty | guidance | 2014 | https://www.bgs.org.uk/
SRC: NHS England, Toolkit for general practice in supporting older people living with frailty | guidance | 2017 | https://www.england.nhs.uk/
M1#pharmacy-u15-09-q1@1: What is frailty? | Reduced physiological reserve making people vulnerable to minor stresses | The expected loss of function that happens to everyone after the age of 80 | Living with three or more long-term conditions at the same time | Reduced mobility and strength following a hip fracture or stroke | A loss of muscle mass that is caused by poor nutrition alone | Frailty is reduced reserve; it's common in older age but not inevitable.
M2#pharmacy-u15-09-q2@2: What medicines approach suits a person with severe frailty? | Relaxed targets and stopping low-benefit medicines | Tight targets for blood pressure and HbA1c | Adding a medicine for each new abnormal reading | Continuing every medicine to avoid any risk | Increasing preventive medicines to reduce events | Benefits of preventive medicines often fall in frailty.
M3#pharmacy-u15-09-q3@1: Which tool lists medicines to consider stopping in frail older people? | STOPPFrail | CHA2DS2-VASc | FeverPAIN | Wells score | QRISK3 | STOPPFrail identifies potentially inappropriate medicines near end of life.

## People with learning disabilities
S: People with learning disabilities have poorer health outcomes and are often overmedicated with psychotropic medicines. Reasonable adjustments and the STOMP programme support better, fairer care.
O: Make reasonable adjustments for people with learning disabilities
O: Explain the STOMP programme and why it matters
T: Reasonable adjustments | Changes to services that remove barriers for disabled people, required by the Equality Act 2010
T: STOMP | Stopping over-medication of people with a learning disability, autism or both
H: Reasonable adjustments
- Easy-read information, longer appointments, pictures, consistent staff, involving family and carers.
- Check communication needs and capacity (Mental Capacity Act 2005); support supported decision-making.
- Recognise diagnostic overshadowing: attributing symptoms to the learning disability rather than illness.
- Annual health checks and the LeDeR programme highlight avoidable deaths.
D: nurs-avoidable-deaths
D: pha-ld-adjustments
H: STOMP
- Psychotropic medicines (antipsychotics, antidepressants, sedatives) are often used to manage behaviour without a diagnosed mental illness.
- STOMP encourages regular review, non-drug approaches (positive behaviour support), and reducing or stopping where appropriate.
- Monitor physical health effects (weight, diabetes, movement disorders); check the BNF and SPC.
- Pharmacists review and support reductions with specialists.
D: pha-stomp
K: Make reasonable adjustments, avoid diagnostic overshadowing, and support STOMP reviews of psychotropic medicines.
!: Assuming a person with learning disabilities is agitated because of their disability when they have untreated pain.
Q: What does STOMP stand for? | Stopping over-medication of people with a learning disability, autism or both.
Q: What is diagnostic overshadowing? | Attributing symptoms to a disability rather than illness.
SUM: Reasonable adjustments improve care and outcomes.
SUM: STOMP reduces inappropriate psychotropic use.
SRC: NHS England, STOMP: stopping over-medication of people with a learning disability, autism or both | guidance | 2016 | https://www.england.nhs.uk/learning-disabilities/improving-health/stomp/
SRC: King's College London, LeDeR: learning from lives and deaths of people with a learning disability and autistic people | report | 2024 | https://www.kcl.ac.uk/research/leder
M1#pharmacy-u15-10-q1@1: Which Act requires reasonable adjustments? | Equality Act 2010 | Medicines Act 1968 | Misuse of Drugs Act 1971 | Health Act 2006 | Poisons Act 1972 | The Equality Act 2010 requires reasonable adjustments.
M2#pharmacy-u15-10-q2@2: What does STOMP aim to reduce? | Inappropriate use of psychotropic medicines | Use of positive behaviour support plans | Uptake of annual health checks | Use of easy-read information materials | Use of antiepileptic medicines in epilepsy | Psychotropics are often used for behaviour without a mental illness.
M2#pharmacy-u15-10-q3@1: Which adjustment helps someone with a learning disability understand their medicines? | Easy-read information with pictures | Detailed written leaflets to take away | A full explanation using correct terms | Speaking only to the support worker | Shorter appointments to keep focus | Accessible formats improve understanding.

## Swallowing difficulties and covert administration
S: Many people struggle to swallow tablets, and some lack capacity to agree to medicines. Pharmacists advise on safe alternatives and on the legal and practical rules for covert administration.
O: Advise on alternatives for people with swallowing difficulties
O: Describe the legal and practical requirements for covert administration
T: Dysphagia | Difficulty swallowing, which affects medicines as well as food
T: Covert administration | Giving medicines hidden in food or drink without the person's knowledge
H: Swallowing difficulties
- Review whether each medicine is needed; consider licensed liquids, dispersible tablets, patches, or different routes.
- Crushing or opening capsules makes use unlicensed and may be unsafe: modified-release, enteric-coated and cytotoxic products, and drugs with narrow therapeutic ranges, usually mustn't be crushed.
- Check with references (the NEWT Guidelines, SPS) and the SPC; involve speech and language therapists, who may recommend thickened fluids (which can affect some medicines).
- Enteral tube administration needs specific advice.
D: pha-dont-crush
H: Covert administration
- Only for people who lack capacity to decide (Mental Capacity Act 2005) and when it's in their best interests.
- Requires a best interests meeting (prescriber, care staff, family), documentation, and pharmacist advice on how to give each medicine safely.
- Never for people with capacity who refuse: they have the right to refuse.
- Review regularly; follow NICE SC1 and local policy.
D: med-capacity-tree
D: nurs-covert-meds
D: pha-covert-tree
K: Find safe alternatives for dysphagia, don't crush modified-release or enteric-coated forms, and use covert administration only after a capacity assessment and best interests decision.
!: Crushing a modified-release tablet into a yoghurt.
Q: When can covert administration be used? | Only for people lacking capacity, after a best interests decision.
Q: Why mustn't modified-release tablets be crushed? | Crushing releases the full dose at once, risking toxicity.
SUM: Safe alternatives exist for many people with dysphagia.
SUM: Covert administration has strict legal and practical requirements.
SRC: NICE SC1, Managing medicines in care homes | guidance | 2014 | https://www.nice.org.uk/guidance/sc1
SRC: NEWT Guidelines, Guidance for the administration of medication to patients with enteral feeding tubes or swallowing difficulties | secondary | 2026 | https://www.newtguidelines.com/
M1#pharmacy-u15-11-q1@1: What is dysphagia? | Difficulty swallowing | Difficulty speaking | Indigestion | Low mood | Poor eyesight | Dysphagia affects swallowing medicines and food.
M2#pharmacy-u15-11-q2@2: What must happen before covert administration? | A capacity assessment and best interests decision | A pharmacist's signature on the care plan only | Agreement from the family on the person's behalf | A Court of Protection order in every case | The care home manager's written authorisation | The Mental Capacity Act sets the process.
M2#pharmacy-u15-11-q3@1: Which formulation should usually not be crushed? | Modified-release tablets | Plain paracetamol tablets | Dispersible aspirin | Effervescent tablets | Licensed liquids | Crushing destroys the release mechanism and can deliver the whole dose at once.

## Care homes
S: Care home residents are frail, take many medicines and depend on others to give them. Pharmacists improve safety through medication reviews, supply systems and support for care staff.
O: Describe medicines management challenges in care homes
O: Explain the pharmacist's role in care home medicines safety
T: Medication administration record (MAR) | The record of each dose given, refused or omitted
T: Homely remedy | An OTC medicine kept by a care home for minor ailments under an agreed protocol
H: Challenges
- High rates of errors in prescribing, monitoring, dispensing and administration (shown by the CHUMS study).
- Transfers between hospital and care home cause discrepancies.
- Antipsychotic use in dementia, falls and swallowing problems.
D: pha-care-home-errors
H: Pharmacist roles and good practice
- **Structured medication reviews** in care homes (as part of the Enhanced Health in Care Homes framework).
- Clear ordering, supply and MAR processes (paper or electronic); safe storage and controlled drug procedures.
- **Homely remedies** with written protocols agreed by a GP or pharmacist.
- Training care staff; covert administration processes; medicines reconciliation at transfer.
- Follow NICE SC1 and CQC guidance; check the BNF for interactions and monitoring.
- Monitor high-risk medicines (anticoagulants, insulin, antipsychotics) and refer residents with signs of adverse effects.
D: nurs-ehch
D: pha-care-home-roles
K: Care homes have high error rates; pharmacists support SMRs, safe ordering and MARs, homely remedy protocols and staff training.
!: Accepting a hospital discharge letter without reconciling it against the care home MAR.
Q: What is a MAR chart? | The record of each dose given, refused or omitted.
Q: What is a homely remedy? | An OTC medicine kept by a care home under an agreed protocol.
SUM: Care home residents are vulnerable to medication errors.
SUM: Pharmacists strengthen systems and reviews.
SRC: NICE SC1, Managing medicines in care homes | guidance | 2014 | https://www.nice.org.uk/guidance/sc1
SRC: Barber ND et al, Care homes' use of medicines study (CHUMS) | journal | 2009 | https://doi.org/10.1136/qshc.2009.034231
M1#pharmacy-u15-12-q1@1: What does a MAR chart record? | Each dose given, refused or omitted | Each medicine ordered from the pharmacy | The stock of medicines held in the home | The times residents choose to get up | Each change to the resident's care plan | The MAR is the administration record for each dose given, refused or omitted.
M2#pharmacy-u15-12-q2@2: What is required for a care home to keep homely remedies? | A written protocol agreed with a GP or pharmacist | A separate homely remedies licence from the CQC | A prescription for each resident, renewed monthly | A controlled drugs register for the remedies | Agreement from each resident's next of kin | Protocols define which products, doses and when to refer.
M3#pharmacy-u15-12-q3@2: What should happen when a resident returns from hospital? | Medicines reconciliation against the discharge information and MAR | Restart all of the resident's previous medicines automatically | Wait for the next monthly cycle to update the MAR chart | Use only the medicines sent with the resident from hospital | Ask the resident which medicines they were given in hospital | Transfers cause discrepancies that reconciliation catches.
`;
